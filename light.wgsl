struct Env {vp:mat4x4f, light:mat4x4f, mirror:mat4x4f, eye:vec4f, sun:vec4f, foot:vec4f, env:vec4f,effects:vec4f, forward:vec4f, sky:vec4f, fog:vec4f, lamps:array<vec4f,110>,gridCenter:vec4f,climate:vec4f,breeze:vec4f}
@group(0) @binding(0) var<uniform> u:Env;
@group(0) @binding(1) var volume:texture_storage_3d<rgba16float,write>;
@group(0) @binding(2) var cover:texture_depth_2d;
@group(0) @binding(3) var sunZ:texture_depth_2d;
@group(0) @binding(5) var crownMap:texture_2d<f32>;
@group(0) @binding(4) var lightMap:texture_2d<f32>;
fn bounce(p:vec3f)->f32{
 let proj=u.light*vec4f(p,1.);
 let pix=vec2i((proj.xy*vec2f(.5,-.5)+.5)*vec2f(textureDimensions(sunZ)));
 return smoothstep(-.002,.0001,textureLoad(sunZ,pix,0)-proj.z);
}
// All 64 voxels in a tile share the same compact candidate mask.
var<workgroup> candidates:array<atomic<u32>,4>;
@compute @workgroup_size(4,4,4) fn lamps(@builtin(global_invocation_id) id:vec3u,@builtin(local_invocation_index) lane:u32){
 let p=((vec3f(id)+.5)/vec3f(160,48,160)-vec3f(.5,.24,.5))*vec3f(94,30,94)+u.gridCenter.xyz;
 var power=0.;
 for(var li=lane;li<101u;li+=64u){
   let lamp=u.lamps[li];if(lamp.w<=0.){continue;}
   let center=p+(1.5-vec3f(id%vec3u(4u)))*vec3f(.5875,.625,.5875);
   let off=max(vec3f(0.),abs(center-lamp.xyz)-vec3f(.882,.938,.882));
   if(dot(off,off)<max(9.,lamp.w*lamp.w)){atomicOr(&candidates[li>>5u],1u<<(li&31u));}
 }
 workgroupBarrier();
 for(var offset=0u;offset<4u;offset++){
 var bits=atomicLoad(&candidates[offset]);
 while(bits!=0u){
  let i=firstTrailingBit(bits)+offset*32u;bits=bits&(bits-1u);
  let l=u.lamps[i];let d=p-l.xyz;let r=dot(d,d);
  let range=max(9.,l.w*l.w);if(r>range){continue;}
  let att=1.-r/range;
  power+=att*att*(.61+.069*l.w)/(1.+r*1.27);
 }
 }
 let uv=(p.xz-vec2f(0,110))*vec2f(1,-1)/256.+.5;
 let roof=textureLoad(cover,vec2i(uv*2048.),0);
 let exposed=smoothstep(-.003,-.0001,roof-(.75-p.y/160.));
 let scattered=(bounce(p+vec3f(.6,1.7,.5))+bounce(p+vec3f(-1.,1.4,-.5))+bounce(p+vec3f(-.3,.8,1.4)))*.333;
 let tc=vec2i(uv*2048.);
 let datum=.75-p.y/160.;
 let sideLight=vec4f(textureLoad(cover,tc+vec2i(17,7),0),textureLoad(cover,tc-vec2i(17,7),0),textureLoad(cover,tc+vec2i(7,-17),0),textureLoad(cover,tc-vec2i(7,-17),0));
 // Approximate the first hemisphere moment of Irradiance.compute. Oriented
 // roof crossings and neighbouring crowns contribute independently of sun direction.
 let side=smoothstep(vec4f(-.012),vec4f(.001),sideLight-datum);
 let openness=dot(side,vec4f(.25));
 let tree=vec2i(uv*512.);
 let screen=vec4f(textureLoad(crownMap,tree+vec2i(5,2),0).r,textureLoad(crownMap,tree-vec2i(5,2),0).r,
     textureLoad(crownMap,tree+vec2i(2,-5),0).r,textureLoad(crownMap,tree-vec2i(2,-5),0).r);
 let hemi=side*(1.-.82*screen);
 let gap=dot(hemi,vec4f(.25));
 let axis=vec2f(.93,-.37)*(hemi.x-hemi.y)+vec2f(.37,.93)*(hemi.z-hemi.w);
 let crown=textureLoad(crownMap,vec2i(uv*512.),0).rg;
 let shade=crown.r*(1.-smoothstep(crown.g*64.-13.,crown.g*64.-7.,p.y));
 var indirect=u.sky.rgb*(.049+.108*openness)*(1.-exposed)*(.41+.59*u.sun.w)+(mix(vec3f(.013,.026,.044),vec3f(.091,.075,.049),u.sun.w)*scattered+vec3f(.009,.014,.023)*exposed);
 var moment=vec3f(0.);var sumY=.018;
 // Reflective shadow map. Match the volume to a fixed world lattice. Ignore offsets behind a blocker.
 if(all(abs(p-u.gridCenter.xyz)<vec3f(21.,8.,21.))&&u.sun.w>.025){
   let q=u.light*vec4f(p,1.);
   let xy=q.xy*vec2f(.5,-.5)+.5;
   var dir=vec2f(.951,.309);var sum=vec3f(0.);
   for(var j=0;j<32;j++){
    let radius=.26+.12*f32(j);
    let du=dir*(radius/82.);
    let uv=vec2i((xy+du)*vec2f(textureDimensions(sunZ)));
    let z=textureLoad(sunZ,uv,0);
    let dz=(q.z-z)*211.9;
    let mid=(q.z-textureLoad(sunZ,vec2i((xy+du*.5)*vec2f(textureDimensions(sunZ))),0))*211.9;
    let ds=radius*radius+dz*dz;
    let light=textureLoad(lightMap,uv,0).rgb;
    let link=smoothstep(-.4,.06,mid-.5*dz);
    let contribution=light*light*(max(0.,1.-ds*.043)*link*(.22*abs(dz)+.48*radius)*inverseSqrt(.003+ds)*radius/(.09+ds));
    sum+=contribution;
    let luminance=dot(contribution,vec3f(.23,.68,.09));
    moment+=vec3f(du.x*82.,-du.y*82.,-dz)*inverseSqrt(ds+.001)*luminance;
    sumY+=luminance;
    dir=vec2f(-.7374*dir.x-.6755*dir.y,.6755*dir.x-.7374*dir.y);
   }
   let delta=abs(p-u.gridCenter.xyz)/vec3f(21.,8.,21.);
   indirect+=min(vec3f(.25),sum*.283)*vec3f(1.,.91,.78)*u.sun.w*(1.-.71*u.foot.w)*(1.-smoothstep(.68,1.,max(delta.x,max(delta.y,delta.z))));
 }
 let solar=transpose(mat3x3f(u.light[0].xyz,u.light[1].xyz,u.light[2].xyz))*(vec3f(41.,41.,211.9)*(moment/sumY));
 let aperture=vec3f(axis.x,.33*(exposed*(1.-shade)-gap),axis.y);
 let localDirection=solar*.89+aperture*.46;
 textureStore(volume,id+vec3u(0,0,160),vec4f(localDirection,power));
 let leafBounce=mix(vec3f(.009,.023,.034),vec3f(.093,.14,.089),u.sun.w);
 indirect=indirect*(1.-.25*shade)+shade*leafBounce*(.43+.91*scattered)*(.45+.55*openness);
 indirect+=vec3f(.012,.024,.034)*gap*(.30+.70*shade)*(.84+.16*u.sun.w);
 textureStore(volume,id,vec4f(vec3f(7.64,4.27,2.06)*power*(1.35-.92*u.sun.w)+indirect,
     .68*exposed*(1.-.60*shade)+.32*gap));
}
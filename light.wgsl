struct Env {vp:mat4x4f, light:mat4x4f, mirror:mat4x4f, eye:vec4f, sun:vec4f, foot:vec4f, env:vec4f,effects:vec4f, forward:vec4f, sky:vec4f, fog:vec4f, lamps:array<vec4f,110>,gridCenter:vec4f,climate:vec4f,breeze:vec4f,nearCenter:vec4f,nearShift:vec4f}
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
 let aperture=vec3f(axis.x,.33*(exposed*(1.-shade)-gap),axis.y);
 let localDirection=aperture*.57;
 textureStore(volume,id+vec3u(0,0,160),vec4f(localDirection,power));
 let leafBounce=mix(vec3f(.009,.023,.034),vec3f(.121,.154,.102),u.sun.w);
 indirect=indirect*(1.-.25*shade)+shade*leafBounce*(.65+.94*scattered)*(.45+.55*openness);
 indirect+=vec3f(.012,.024,.034)*gap*(.30+.70*shade)*(.84+.16*u.sun.w);
 textureStore(volume,id,vec4f(vec3f(7.64,4.27,2.06)*power*(1.35-.92*u.sun.w)+indirect,
     .68*exposed*(1.-.60*shade)+.32*gap));
}
// Near irradiance and its first angular moment share the tail of the lamp volume.
// Reprojection is exact because translations are quantized to whole cells.
@group(0) @binding(6) var oldFlux:texture_3d<f32>;
@group(0) @binding(7) var staticZ:texture_depth_2d;
override taps:u32=64u;
@compute @workgroup_size(4,4,4)
fn nearField(@builtin(global_invocation_id) id:vec3u){
 let p=u.nearCenter.xyz+(vec3f(id)+.5-vec3f(32,16,32))*.375;
 let proj=u.light*vec4f(p,1.);
 let pix=proj.xy*vec2f(.5,-.5)+.5;
 let sz=vec2f(textureDimensions(sunZ));
 let weights=vec3f(.27,.64,.09);
 var dir=vec2f(1,0);var sum=vec3f(0);var incoming=vec3f(0);
 for(var j=0u;j<taps;j++){
   let radius=.091+3.405*f32(j)/f32(taps);
   let du=dir*radius/82.;
   let pos=vec2i((pix+du)*sz);
   // Colour and source depth come from the same static reflector. Moving
   // occluders can block incident light, but must not move a virtual source.
   let depth=textureLoad(staticZ,pos,0);
   let dz=(depth-proj.z)*211.9;
   let skyLight=smoothstep(-.28,.065,(textureLoad(sunZ,pos,0)-depth)*211.9);
   let mid=(textureLoad(sunZ,vec2i((pix+du*.5)*sz),0)-proj.z)*211.9-.5*dz;
   let gate=(textureLoad(sunZ,vec2i((pix+du*.79)*sz),0)-proj.z)*211.9-.79*dz;
   let vis=mix(.074,1.,smoothstep(-.52,-.109,min(mid,gate)));
   let ds=radius*radius+dz*dz;
   let inv=inverseSqrt(.001+ds);
   let val=textureLoad(lightMap,pos,0).rgb;
   let energy=val*val*(.122+.878*skyLight)*(vis*max(0.,dz*inv)*radius*max(0.,1.-ds/23.)/(.081+ds));
   sum+=energy;
   incoming+=vec3f(dir.x*radius,-dir.y*radius,dz)*inv*dot(energy,weights);
   dir=vec2f(-.73737*dir.x-.67549*dir.y,.67549*dir.x-.73737*dir.y);
 }
 var axis=transpose(mat3x3f(u.light[0].xyz,u.light[1].xyz,u.light[2].xyz))*(vec3f(41,41,211.9)*incoming)/max(.047,dot(sum,weights));
 var flux=min(sum*.114*(64./f32(taps)),vec3f(.298));
 let last=vec3i(id)+vec3i(round(u.nearShift.xyz));
 if(u.nearShift.w>.5&&all(last>=vec3i(0))&&all(last<vec3i(64,32,64))){
   let old=textureLoad(oldFlux,last,0).rgb;
   let prior=textureLoad(oldFlux,last+vec3i(64,0,0),0).rgb;
   let reuse=.82*(1.-smoothstep(.022,.19,length(old-flux)))*(1.-.51*min(1.,length(prior-axis)));
   flux=mix(flux,clamp(old,flux-.05,flux+.05),reuse);
   axis=mix(axis,prior,reuse);
 }
 let surface=1.-smoothstep(.22,.55,abs(textureLoad(staticZ,vec2i(pix*sz),0)-proj.z)*211.9);
 textureStore(volume,id+vec3u(0,0,320),vec4f(flux,surface));
 textureStore(volume,id+vec3u(64,0,320),vec4f(axis,1));
}
// Fibonacci directions and distances follow Irradiance.Resolve. The desktop
// lattice is local, so the ray stops when it leaves the 24 m cache.
const rays=array<vec3f,14>(vec3f(0.00000,0.92857,0.37115),
 vec3f(0.41785,0.78571,-0.45613),
 vec3f(-0.76305,0.64286,0.06697),
 vec3f(0.68728,0.50000,0.52692),
 vec3f(-0.16269,0.35714,-0.91977),
 vec3f(-0.52426,0.21429,0.82416),
 vec3f(0.96325,0.07143,-0.25894),
 vec3f(-0.88518,-0.07143,-0.45973),
 vec3f(0.33507,-0.21429,0.91750),
 vec3f(0.35639,-0.35714,-0.86338),
 vec3f(-0.78439,-0.50000,0.36706),
 vec3f(0.73088,-0.64286,0.22925),
 vec3f(-0.31017,-0.78571,-0.53521),
 vec3f(-0.07969,-0.92857,0.36250));
@compute @workgroup_size(4,4,4)
fn relay(@builtin(global_invocation_id) id:vec3u){
 let first=textureLoad(oldFlux,id,0);
 var second=vec3f(0.);
 for(var j=0;j<14;j++){
  let direction=rays[j]/.375;
  for(var k=1;k<8;k++){
    let q=vec3i(floor(vec3f(id)+.5+direction*(.42+.65*f32(k))));
    if(any(q<vec3i(0))||any(q>=vec3i(64,32,64))){break;}
    let source=textureLoad(oldFlux,q,0);
    if(source.a<.35){continue;}
    second+=source.rgb*(.126+.29*clamp(source.rgb*3.7,vec3f(0),vec3f(1)));break;
  }
 }
 textureStore(volume,id+vec3u(0,0,320),vec4f(min(vec3f(.39),first.rgb+second*(1.79/14.)),first.a));
}

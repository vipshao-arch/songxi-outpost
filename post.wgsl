struct Env {vp:mat4x4f, light:mat4x4f, mirror:mat4x4f, eye:vec4f, sun:vec4f, foot:vec4f, env:vec4f,effects:vec4f, forward:vec4f, sky:vec4f, fog:vec4f, lamps:array<vec4f,110>,gridCenter:vec4f,climate:vec4f,breeze:vec4f}
@group(0) @binding(0) var<uniform> u:Env;
@group(0) @binding(1) var sam:sampler;
@group(0) @binding(2) var hdr:texture_2d<f32>;
@group(0) @binding(3) var depth:texture_depth_2d;
@group(0) @binding(4) var glow:texture_2d<f32>;
@group(0) @binding(5) var prev:texture_2d<f32>;
@group(0) @binding(6) var<uniform> reproj:mat4x4f;
struct Out{@builtin(position) pos:vec4f,@location(0)uv:vec2f}
@vertex fn screen(@builtin(vertex_index)i:u32)->Out{
 let p=vec2f(f32((i<<1u)&2u),f32(i&2u));var o:Out;o.pos=vec4f(p*2.-1.,0,1);o.uv=vec2f(p.x,1.-p.y);return o;
}
fn hash(v:vec2f)->f32{return fract(52.982*fract(dot(v,vec2f(.06711056,.00583715))));}
fn rad(q:vec2f)->vec3f{return textureSampleLevel(hdr,sam,q,0).rgb;}
// The 16-tap bloom footprint is many full-resolution pixels wide. Filter before reconstruction.
@fragment fn diffuseGlow(a:Out)->@location(0) vec4f{
 var sum=vec3f(0.);let step=1./vec2f(textureDimensions(hdr));
 for(var i=0;i<16;i++){let f=f32(i)*2.4;
 sum+=textureSampleLevel(glow,sam,a.uv+vec2f(cos(f),sin(f))*step*(3.+f32(i*i)*.198),0).rgb;}
 return vec4f(sum*.022,1.);
}
@fragment fn bright(a:Out)->@location(0) vec4f{
 var c=vec3f(0);
 for(var i=0;i<4;i++){for(var j=0;j<4;j++){
 let col=rad(a.uv+(vec2f(f32(i),f32(j))-1.5)*2./vec2f(textureDimensions(hdr)));
 let knee=clamp(col-.50,vec3f(0),vec3f(.44));
 c+=min(vec3f(5),max(col-.72,knee*knee/.88));}}
 return vec4f(c/16.,1);
}
@group(0) @binding(7) var lightReturn:texture_2d<f32>;
@group(0) @binding(8) var medium:texture_2d<f32>;
@group(0) @binding(9) var shadowMap:texture_depth_2d;
@group(0) @binding(10) var<uniform> world:mat4x4f;
@group(0) @binding(11) var turbulence:texture_2d<f32>;
@group(0) @binding(12) var lanternField:texture_3d<f32>;
fn field(st:vec2f)->f32{return textureSampleLevel(turbulence,sam,fract(st*.69),2.).g;}
fn position(st:vec2f)->vec3f{
 let dim=vec2i(textureDimensions(depth));
 let z=textureLoad(depth,clamp(vec2i(st*vec2f(dim)),vec2i(0),dim-1),0);
 let wp=world*vec4f(2.*st.x-1.,1.-2.*st.y,z,1.);
 return wp.xyz/wp.w-u.eye.xyz;
}
fn closer(a:vec3f,b:vec3f)->vec3f{return select(b,a,dot(a,a)<dot(b,b));}
struct Transfer{@location(0)energy:vec4f,@location(1)fog:vec4f}
@fragment fn transport(a:Out)->Transfer{
 let size=vec2f(textureDimensions(hdr));let px=1./size;
 let uv=(floor(a.uv*size)+.5)*px;
 let p=position(uv);let dist=length(p);let dir=p/max(dist,.001);
 let z=dot(u.forward.xyz,p);
 let dx=closer(position(uv+vec2f(px.x,0))-p,p-position(uv-vec2f(px.x,0)));
 let dy=closer(position(uv+vec2f(0,px.y))-p,p-position(uv-vec2f(0,px.y)));
 var n=normalize(cross(dx,dy)+vec3f(1e-10));
 if(dot(n,p)>0.){n=-n;}
 let seed=hash(floor(a.pos.xy));var ring=vec2f(cos(seed*6.283),sin(seed*6.283));
 var energy=vec3f(0);var horizon=0.;
 if(z<45.){
  for(var k=0;k<16;k++){
    let f=(f32(k)+seed+.5)/16.5;
    let st=uv+ring*vec2f(size.y/size.x,1.)*(.073+2.96*f*f)/(1.202*max(z,1.9));
    ring=vec2f(-.737*ring.x-.676*ring.y,.676*ring.x-.737*ring.y);
    let v=position(st)-p;let ds=dot(v,v);
    if(ds>.00025&&ds<13.&&all(abs(st-.5)<vec2f(.5))){
     let edge=clamp((dot(v,n)-.014)*inverseSqrt(ds),0.,1.);
     let b=1.-abs(dot(u.forward.xyz,v))/(.18+sqrt(ds));
     energy+=min(rad(st),vec3f(2.18))*mix(.64,1.32,b)*edge*(1.-ds/13.)/(1.+.72*ds);
     horizon+=max(0.,edge-.07)*(1.-smoothstep(.08,1.12,ds));
    }
  }
 }
 let wet=u.foot.w;let day=u.sun.w;
 let isSky=textureLoad(depth,vec2i(uv*size),0)>.999998;
 let rayEnd=select(dist,252.,isSky);
 let d=min(rayEnd,186.);
 let valley=1.-smoothstep(12.,54.,u.eye.y+dir.y*rayEnd);
 var optical=0.;var shaft=0.;var mist=0.;var edgeEnergy=0.;var amberFog=0.;
 let lattice=u.gridCenter.xyz;
 let shadowOrigin=u.light*vec4f(u.eye.xyz,1.);
 let shadowRay=u.light*vec4f(dir,0.);
 let drift=u.eye.w*vec2f(.19,.07)*u.env.x;
 for(var j=0;j<14;j++){
  let f=(f32(j)+.38+.24*seed)/14.;let len=f*(.34+.66*f)*d;
  let delta=(.34+1.32*f)*d/14.;
  if(len<=2.7){
    // No extinction here, but the direct shaft can contribute.
    if(day<.01&&wet>.96){continue;}
  }
  let q=u.eye.xyz+len*dir;
  let at=(q.xz-drift)*.021+q.y*vec2f(.0047,-.0081);
  let mass=field(at*1.31);
  let edge=field(at*3.73+mass*.66+drift.y*.061);
  let cloud=mass*.63+edge*.37+.051*sin(q.y*.82+mass*8.2+dot(at,vec2f(3.7,2.1)));
  let creek=exp2(-.079*abs(q.x/1.2-34.-2.7*sin(.0625*q.z)));
  let slab=exp2(-abs(q.y+.33+1.46*creek-3.1*cloud)*(.95-.32*wet))*smoothstep(.31,.76,cloud);
  let saddle=exp2(-.34*abs(q.y-4.4-5.3*mass))*smoothstep(24.,68.,len);
  let ridge=exp2(-.173*abs(q.y-9.-23.*cloud))*smoothstep(48.,128.,len);
  let rho=.00107+wet*.0049+(.00148+.0047*wet)*exp2(-max(-2.8,q.y)*.197)+slab*(.006+.026*wet+.007*creek)+ridge*(.007+.016*wet)+saddle*smoothstep(.33,.69,edge+.24*mass)*(.005+.012*wet);
  let e=delta*smoothstep(2.7,10.,len)*rho;
  optical+=e;mist+=e*slab*exp(-optical);
  // Accumulate warm local illumination only in air reached before the visible surface.
  if(len<49. && q.y<11. && q.y> -9.){
    let coord=(q-lattice)/vec3f(94,30,94)+vec3f(.5,.24,.5);
    let light=textureSampleLevel(lanternField,sam,vec3f(coord.xy,clamp(coord.z,.003125,.996875)*(160./384.)),0).rgb;
    let flame=max(0.,light.r-1.54*light.b-.049);
    amberFog+=min(1.25,flame)*delta*exp(-optical)*(1.-smoothstep(.41,.50,max(abs(coord.x-.5),abs(coord.z-.5))));
  }
  if(len<59.){
   let map=shadowOrigin+shadowRay*len;
   let oc=textureLoad(shadowMap,vec2i((map.xy*vec2f(.5,-.5)+.5)*vec2f(textureDimensions(shadowMap))),0);
   let lit=smoothstep(-.001,.001,oc-map.z)*(1.-smoothstep(.82,1.,max(abs(map.x),abs(map.y))));
   shaft+=delta*lit*(1.-smoothstep(8.,52.,len))*(.50+.81*cloud)*exp(-optical);
   edgeEnergy+=e*lit*exp(-optical);
  }
 }
 let low=smoothstep(17.,75.,dist)*(1.-smoothstep(68.,144.,dist));let high=smoothstep(52.,216.,dist);
 let band=1.-smoothstep(.018,.61,dir.y);
 let veilDepth=smoothstep(26.,83.,dist)*(.25+.75*valley);
 optical+=.154*low*(.76+.28*wet)+high*(.458+.26*wet)+veilDepth*(.14+.11*wet)+max(rayEnd-186.,0.)*.00143;
 optical=optical*(.18+.82*band)+band*high*(.32+.55*wet);
 let waterMask=1.-smoothstep(.015,.04,abs(textureLoad(hdr,vec2i(uv*size),0).a-.55));
 optical*=clamp(1.+1.45*(u.climate.y-(.12+.36*wet)),.56,2.38);optical*=1.-.45*waterMask*(1.-smoothstep(.08,.56,-dir.y));
 let sun=max(0.,dot(dir,u.sun.xyz));
 let amber=mix(vec3f(.109,.21,.422),mix(vec3f(1.,.77,.54),vec3f(1.,.335,.103),u.lamps[109].z),day)*u.lamps[109].w;
 // Integrate the visible part of the sun through branches. Bounded to the solar lobe.
 var openSun=0.;
 if(sun>.55 && day>.04 && wet<.97){
   let sunClip=u.vp*vec4f(u.sun.xyz,0.);
   let axis=sunClip.xy/max(.025,sunClip.w)*vec2f(.5,-.5)+.5;
   for(var j=0;j<16;j++){
     let st=uv+(axis-uv)*((f32(j)+seed)*.052);
     if(any(abs(st-.5)>vec2f(.5))){break;}
     let zz=textureLoad(depth,min(vec2i(st*size),vec2i(size)-1),0);
     openSun+=smoothstep(20.,72.,.08001524/(1.0001905-zz));
   }
 }
 let backscatter=amber*pow(sun,6.)*(.002+.00214*openSun)*satD((dist-1.)*.115)*smoothstep(.55,.77,sun)*day*(1.-.87*wet);
 let beam=amber*((.069+.43*pow(sun,5.))*shaft*.0128+(.217+.20*sun*sun+.19*pow(sun,6.))*edgeEnergy)*(.18+.82*day)*(1.-.69*wet);
 let night=1.-day;
 let groundMist=(1.-smoothstep(.7,5.8,(u.eye.xyz+p).y))*smoothstep(12.,47.,dist)*(1.-smoothstep(54.,109.,dist));
 let air=u.fog.rgb*(.454+.31*high+.161*low+.34*mist+.32*night*groundMist+.14*night*smoothstep(23.,56.,dist))*mix(vec3f(.94,1.11,1.19),vec3f(1),max(day,.87*wet));
 // Preserve near-field separation. Increase the cool, low layer beyond the tree line.
 let distanceBand=smoothstep(13.,45.,dist);
 let tr=exp(-optical*(.762+.062*wet+.082*night+.135*night*distanceBand)*(1.-.11*wet*low));
 let horizonColor=u.fog.rgb*mix(vec3f(.67,.88,1.045),vec3f(.56,.74,.88),day)+amber*.054*pow(sun,7.);
 let scatter=mix(air*mix(vec3f(1.),vec3f(1.096,1.,.93),wet)*mix(vec3f(.903,1.06,1.018),vec3f(.755,1.069,1.14),.75*day+wet*.24),
    horizonColor,satD(.67*high+.16*low+.06*wet));
 let veil=vec3f(.048,.103,.127)*min(.29,mist)*(.45+.55*day);
 return Transfer(vec4f(energy/16.-(1.-exp(-horizon*.119*satD(1.-z/68.)))*rad(uv),z),vec4f(vec3f(1.,.544,.215)*amberFog*(.00132+.00214*wet+.00236*night)+beam+veil+(1.-tr)*scatter+backscatter,tr));
}
struct Final{@location(0) display:vec4f,@location(1) history:vec4f}
@fragment fn grade(a:Out)->Final{
 let uv=a.uv;let sz=vec2f(textureDimensions(hdr));let pc=vec2i(a.pos.xy);
 let z=textureLoad(depth,pc,0);let d=.08001524/(1.0001905-z);
 var c=rad(uv);let day=u.sun.w;let wet=u.foot.w;
 let step=vec2f(1)/sz;
 let small=vec2f(textureDimensions(medium));
 let ij=uv*small-.5;let fl=fract(ij);
 var sum=0.;var radiance=vec3f(0.);var fog=vec4f(0.);
 for(var i=0;i<4;i++){
  let delta=vec2f(f32(i&1),f32(i>>1));
  let pc2=clamp(vec2i(floor(ij)+delta),vec2i(0),vec2i(small)-1);
  let tap=textureLoad(lightReturn,pc2,0);let bil=1.-abs(fl-delta);
  let weight=(.012+bil.x*bil.y)/(1.+abs(d-tap.a)*39./max(d*.4,1.));
  radiance+=tap.rgb*weight;fog+=textureLoad(medium,pc2,0)*weight;sum+=weight;
 }
 fog/=sum;radiance/=sum;
 let leak=clamp(radiance*.94,-.68*c,min(vec3f(.106),c*.49+.009));
 c+=leak*(.59+.97*sqrt(clamp(c,vec3f(0),vec3f(1))))*(1.-smoothstep(21.,45.,d))*textureLoad(hdr,pc,0).a;
  let dir=vec2f(uv.x-.5,.5-uv.y)*vec2f(sz.x/sz.y,1.);
 if(z>.999998){
  let right=normalize(cross(vec3f(0,1,0),u.forward.xyz));let up=cross(u.forward.xyz,right);
  let ray=normalize(u.forward.xyz+1.202*(dir.x*right+dir.y*up));
  let altitude=clamp(ray.y,0.,1.);
  let dome=mix(mix(vec3f(.081,.112,.163),vec3f(.009,.019,.047),altitude),
     mix(vec3f(.491,.638,.751),vec3f(.061,.199,.383),sqrt(satD(altitude*1.36))),day);
  let shift=u.eye.w*vec2f(.016,.006)*u.env.x;
  let at=ray.xz/max(.09,ray.y+.185)*1.59;
  let body=field(at-shift);
  let cirrus=field(at*.477+.28*body-shift*.24);
  let cloud=smoothstep(.448,.772,body*.694+cirrus*.39+wet*.344);
  let white=mix(vec3f(.204,.262,.312),vec3f(.84,.884,.917),satD(2.3*(cirrus-body)+.63));
  c=mix(dome,white*(1.-.5*wet)*mix(vec3f(.085,.14,.22),vec3f(1.),day),cloud);
  let cosA=satD(dot(ray,u.sun.xyz));let off=distance(ray,u.sun.xyz);
  let starGrid=ray.xz/(1.13+ray.y)*680.;
  let stars=pow(hash(floor(starGrid)),156.)*(1.-smoothstep(.05,.34,length(fract(starGrid)-.5)));
  let clear=(1.-.93*cloud)*(1.-.87*wet)*smoothstep(.025,.32,altitude);
  c+=(stars*(1.-day)*altitude+mix(vec3f(.68,.85,1.),vec3f(1.,.83,.61),day)*
     ((1.91+4.39*day)*(1.-smoothstep(.035,.039,off))+.54*pow(cosA,116.)+.18*pow(cosA,12.)))*clear;
  c=mix(c,u.fog.rgb*vec3f(.58,.748,.868),(1.-smoothstep(.018,.61,altitude))*(.41+.31*wet));
 }
 // Preserve near-field contrast under storm clouds. The diffuse veil builds beyond the trees.
 let adaptation=(1.-day)*(1.-smoothstep(5.,22.,d));
 let source=dot(c,vec3f(.22,.71,.07));
 let dim=1.-smoothstep(.038,.24,source);
 let curtain=mix(.72,1.,smoothstep(3.,15.,d));
 c*=mix(vec3f(1),mix(vec3f(.774,.773,.84),vec3f(.693,.683,.69),wet),adaptation*dim);
 let mistSoft=smoothstep(7.,29.,d);
 c*=mix(vec3f(1.),vec3f(.998,.988,.984),day*(1.-wet));
 let upper=smoothstep(52.,216.,d);let middle=smoothstep(17.,75.,d)*(1.-smoothstep(68.,144.,d));
 c*=mix(vec3f(1),vec3f(.77,.89,.99),.46*middle+.68*upper);
 c=c*fog.a+fog.rgb*curtain*mix(vec3f(1.),vec3f(1.19,1.16,1.11),mistSoft*mix(.58,1.,day));
 c+=u.fog.rgb*(1.-day)*(.029+.012*wet)*smoothstep(18.,43.,d)*(1.-smoothstep(68.,120.,d));
 c*=mix(vec3f(.908,1.015,1.094),vec3f(1.),max(day,.83*wet));
 let coord=reproj*vec4f(2.*uv.x-1.,1.-2.*uv.y,z,1.);
 let prevUV=coord.xy/coord.w*vec2f(.5,-.5)+.5;
 let past=textureSampleLevel(prev,sam,prevUV,0);
 // Compare history against neighbours in the same scattering space as the centre.
 let localFog=c-rad(uv)*fog.a;
 let b=rad(uv+vec2f(step.x,0))*fog.a+localFog;let l=rad(uv-vec2f(step.x,0))*fog.a+localFog;
 let t=rad(uv-vec2f(0,step.y))*fog.a+localFog;let bot=rad(uv+vec2f(0,step.y))*fog.a+localFog;
 let mn=min(c,min(min(b,l),min(t,bot)));let mx=max(c,max(max(b,l),max(t,bot)));
 let stable=abs(past.a-d)<max(.08,.028*d)&&u.effects.w>.5&&all(abs(prevUV-.5)<vec2f(.5));
 let response=smoothstep(.035,.20,abs(dot(c-past.rgb,vec3f(.22,.70,.08))));
 let detail=(c*4.-b-l-t-bot);
 let smoothed=mix(c,clamp(past.rgb,mn-.004,mx+.004),select(0.,mix(select(.765,.58,step.y>1./1200.),.12,response),stable));
 var out:Final;out.history=vec4f(smoothed,d);
 c=smoothed;
 c+=textureSampleLevel(glow,sam,uv,0).rgb;
 c+=clamp(detail*select(.124,.186,step.y>1./1200.),vec3f(-.016),vec3f(.021));
 c=max(c-vec3f(.0049,.0053,.005),vec3f(.00005));c=mix(vec3f(dot(c,vec3f(.22,.71,.07))),c,1.012);c*=1.-.485*dot(uv-.5,uv-.5);
 c*=mix(vec3f(1.063,1.,.927),vec3f(1.046,1.,.945),day)*(.88+.21*smoothstep(.01,.26,dot(c,vec3f(.22,.7,.08))));
 // Soft shoulder in linear light. Interpolate tone curves, never display-space values.
 let x=c*exp2(u.climate.x)*(.657+.166*(1.-day)+.046*wet);
 let film=x*(2.51*x+.03)/(x*(2.43*x+.59)+.14);
 let mesopic=1.+(.34*(1.-day)+.12*wet)*dim;
 c=mix(c*(1.+c*.12)/(1.+c*.74),film*mesopic,.23+.047*day);
 // Match the black floor by ambient light. Keep atmospheric depth in the mid distance.
 let airLight=smoothstep(10.,32.,d);
 let toe=mix(.007,.002,day);
 let lift=mix(toe,mix(.034,.041,day),airLight);
 // Film response measured against the daytime canopy and wet road.
 // Keep distant in-scattering and legibility of blue-black shadows.
 let positive=max(vec3f(0),c);
 let energy=dot(positive,vec3f(.22,.70,.08));
 let local=1.-airLight;
 let shade=(1.-smoothstep(.011,.102,energy))*local;
 let responseRGB=vec3f(1.,1.,1.045+.048*airLight)
     *mix(1.,.657-.108*day-.193*wet,shade)
     *(1.+.12*airLight*smoothstep(.12,.36,energy));
 let print=pow(positive*responseRGB,vec3f(.514));
 out.display=vec4f(print+lift,1);return out;
}
fn satD(x:f32)->f32{return clamp(x,0.,1.);}
// Resolve occlusion at the emitter, then diffuse into the existing HDR bloom.
struct Halo{@builtin(position)pos:vec4f,@location(0)disc:vec2f,@location(1)power:f32}
@vertex fn haloVs(@builtin(instance_index)j:u32,@builtin(vertex_index)i:u32)->Halo{
 let l=u.lamps[j];let clip=u.vp*vec4f(l.xyz,1.);
 let offset=vec2f(f32(i&1u),f32(i>>1u))*2.-1.;
 if(clip.w<.18||clip.w>133.||any(abs(clip.xy)>vec2f(clip.w+3.))){return Halo(vec4f(2.,2.,0.,1.),offset,0.);}
 let dims=vec2i(textureDimensions(depth));let screen=(clip.xy/clip.w*vec2f(.5,-.5)+.5)*vec2f(dims);
 let w=clamp(.135*f32(dims.y)/clip.w,1.,.022*f32(dims.y));
 var visibility=0.;
 for(var m=0;m<9;m++){
  let d=vec2f(f32(m%3)-1.,f32(m/3)-1.);
  let z=textureLoad(depth,clamp(vec2i(screen+d*w),vec2i(0),dims-1),0);
  visibility+=smoothstep(-.86,-.24,.08/(1.00019-z)-clip.w)/9.;
 }
 let moisture=u.foot.w;
 let far=smoothstep(14.,54.,clip.w);
 let size=(1.39+.013*clip.w+.24*moisture)*(1.+.22*far*moisture);
 let pos=clip.xy+offset*size*vec2f(f32(dims.y)/f32(dims.x),1.);
 let power=visibility*exp(-clip.w*(.005+.006*moisture))*(1.+.12*far)*(.18+.91*(1.-u.sun.w))*(1.+.13*u.foot.w)*(.68+.036*l.w)*(.98+.023*sin(l.z*7.+u.eye.w*3.7))*(1.-smoothstep(72.,133.,clip.w));
 return Halo(vec4f(pos,clip.zw),offset,power);
}
@fragment fn haloFs(v:Halo)->@location(0)vec4f{
 let d=length(v.disc);
 let core=vec3f(1.,.799,.465)*(.324*exp(-27.*d)+.135*exp(-10.6*d));
 let haze=vec3f(.964,.593,.265)*(.046+.019*u.foot.w)*exp(-4.14*d);
 return vec4f(v.power*(core+haze)*(1.-smoothstep(.55,1.,d)),0.);
}
// A column recycles only at its upper and lower boundary. Rain is shaded after temporal resolve.
@group(0) @binding(13) var awning:texture_depth_2d;
struct Drop{@builtin(position) pos:vec4f,@location(0) uv:vec2f,@location(1) power:f32}
@vertex fn rainVs(@builtin(instance_index)id:u32,@builtin(vertex_index)corner:u32)->Drop{
 let seed=fract(vec3f(f32(id+17u))*vec3f(.754877666,.569840296,.369858));
 let k=fract(seed.x*37.73+seed.z*23.2+seed.y*51.813);
 let speed=10.8+k*5.8;
 let t=u.eye.w;
 let delta=(fract((seed*vec3f(38.,17.,38.)-vec3f(0,t*speed,0)-u.eye.xyz)/vec3f(38.,17.,38.))-.5)*vec3f(38.,17.,38.);
 var p=u.eye.xyz+delta;
 let push=u.breeze.xy*min(2.8,u.env.x)*(.09+.09*k);
 p+=vec3f(push.x,0.,push.y)*(-p.y);
 let roof=textureLoad(awning,vec2i(((p.xz-vec2f(0,110))*vec2f(1,-1)/256.+.5)*2048.),0);
 let clip=u.vp*vec4f(p,1.);
 let visible=smoothstep(.87,2.8,clip.w)*(1.-smoothstep(11.,18.5,length(delta)))*(1.-smoothstep(6.6,8.45,abs(delta.y)))*smoothstep(-.0002,.0006,roof-(.75-p.y/160.));
 if(visible<.001){return Drop(vec4f(-2.,0.,0.,1.),vec2f(0),0.);}
 let tail=u.vp*vec4f(push.x,-1.,push.y,0.);
 let screen=vec2f(textureDimensions(depth));
 let bend=normalize((tail.xy-clip.xy*tail.w/clip.w)*screen+vec2f(.00001));
 let uv=vec2f(f32(corner%2u)*2.-1.,f32(corner/2u));
 var pos=clip+(uv.y-.5)*tail*(.13+.17*k);
 pos=vec4f(pos.xy+uv.x*vec2f(bend.y,-bend.x)*pos.w/screen*(1.49+2.9/(1.+clip.w)),pos.zw);
 return Drop(pos,uv,visible*(.159+.36*k)*(.47+.53*u.foot.w));
}
@fragment fn rainFs(a:Drop)->@location(0)vec4f{
 let z=textureLoad(depth,vec2i(a.pos.xy),0);
 let front=smoothstep(-.03,.12,.08001524/(1.0001905-z)-1./a.pos.w);
 let fade=(1.-abs(a.uv.x))*smoothstep(0.,.32,a.uv.y)*(1.-smoothstep(.68,1.,a.uv.y));
 return vec4f(mix(vec3f(.52,.65,.78),vec3f(.84,.9,.94),u.sun.w),a.power*fade*front);
}
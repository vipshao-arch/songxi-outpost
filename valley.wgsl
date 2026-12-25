diagnostic(off, derivative_uniformity);
struct Env {
 vp:mat4x4f, light:mat4x4f, mirror:mat4x4f, eye:vec4f, sun:vec4f, foot:vec4f, env:vec4f, // wind, clip plane, is mirror, plane level
 effects:vec4f, forward:vec4f, sky:vec4f, fog:vec4f, lamps:array<vec4f,110>,gridCenter:vec4f,climate:vec4f,breeze:vec4f,nearCenter:vec4f,nearShift:vec4f
}
struct Obj { m:mat4x4f, n:mat3x4f }
struct Mat { tint:vec4f, opt:vec4f }
@group(0) @binding(0) var<uniform> u:Env;
@group(0) @binding(1) var<storage,read> objs:array<Obj>;
@group(0) @binding(2) var sam:sampler;
@group(0) @binding(3) var earth:texture_2d<f32>;
@group(0) @binding(4) var cliff:texture_2d<f32>;
@group(0) @binding(5) var sand:texture_2d<f32>;
@group(0) @binding(6) var mulch:texture_2d<f32>;
@group(0) @binding(7) var soilN:texture_2d<f32>;
@group(0) @binding(8) var trail:texture_2d_array<f32>;
@group(0) @binding(9) var trailN:texture_2d_array<f32>;
@group(1) @binding(0) var<uniform> mat:Mat;
@group(1) @binding(1) var base:texture_2d<f32>;
@group(1) @binding(2) var bump:texture_2d<f32>;
@group(1) @binding(3) var alpha:texture_2d<f32>;
@group(1) @binding(4) var orm:texture_2d<f32>;
@group(2) @binding(0) var shadows:texture_depth_2d;
@group(2) @binding(1) var comp:sampler_comparison;
@group(2) @binding(2) var refl:texture_2d<f32>;
@group(2) @binding(3) var grid:texture_3d<f32>;
@group(2) @binding(4) var clampSam:sampler;
@group(2) @binding(5) var surroundings:texture_cube_array<f32>;
@group(2) @binding(6) var dfg:texture_2d<f32>;
@group(2) @binding(7) var<uniform> bins:array<vec4u,128>;
@group(3) @binding(0) var scene:texture_2d<f32>;
@group(3) @binding(1) var depth:texture_depth_2d;
fn sat(x:f32)->f32{return clamp(x,0.,1.);}
fn hash(x:vec2f)->f32{let a=fract(vec3f(x.xyx)*vec3f(.1031,.103,.0973));let b=a+dot(a,a.yzx+33.33);return fract((b.x+b.y)*b.z);}
fn noise(x:vec2f)->f32{let p=floor(x);let a=fract(x);let s=a*a*(3.-2.*a);return mix(mix(hash(p),hash(p+vec2f(1,0)),s.x),mix(hash(p+vec2f(0,1)),hash(p+1.),s.x),s.y);}
struct In {@location(0) p:vec4f,@location(1)n:vec4f,@location(2) uv:vec2f,@location(3)c:vec4f,@location(4) id:u32}
struct Out {@builtin(position)pos:vec4f,@location(0)p:vec3f,@location(1)n:vec3f,@location(2)uv:vec2f,@location(3)c:vec4f}
override rigid:bool=false;
@vertex fn vs(v:In)->Out{
 let o=objs[v.id];var p=(o.m*vec4f(v.p.xyz,1)).xyz;let k=i32(mat.opt.x);
 let t=u.eye.w;let world=p.xz;var clothNormal=vec3f(0);
 if(!rigid){
 if(k==47){
  if(world.y>96.){p.x+=3.7;p.z-=2.42;}
  let delta=p.xz-u.foot.xz;
  let flight=1.-smoothstep(.4,2.75,length(delta));
  let cycle=t*.93+world.y*.28;
  p.x+=.24*sin(cycle*.48);
  p+=vec3f(.11*sin(cycle*1.7)+.016*sin(world.y*18.-t*14.),.023*sin(t*1.8+world.y),.46*sin(cycle));
  p+=vec3f(delta.x,-.07,delta.y)*flight*.42;
 }
 let banner=(k==14&&mat.tint.w>1.5)||(k==16&&mat.tint.w==6.);
 if(k==2||k==24||k==35||k==14||k==51||k==10||banner){
  let root=o.m[3].xyz+o.m[0].xyz*.5+o.m[2].xyz*.5; // anchored gust field
  let front=dot(root.xz,u.breeze.xy);
  let swell=smoothstep(.15,.91,.5+.32*sin(.31*front-1.58*t)+.24*sin(root.z*.26+.83*t));
  let gust=.20+mix(.51,1.27*swell+.28*sin(dot(world,vec2f(.18,-.22))-t*1.3+p.y*.42),u.breeze.z);
  let crown=(k==24&&mat.tint.w>4.5)||(k==2&&length(o.m[1].xyz)>2.8);
  let amp=select(select(select(.128,.074,k==24),.285,crown),.36,k==14||banner);
  let weight=select(select(smoothstep(.035,.88,v.p.y),sat(1.-v.p.y)*.13,k==14),sat((.96-v.p.y)*1.12),banner);
  let s=amp*weight*(gust+.31*sin(t*3.48+dot(world,vec2f(.77,.57))+p.y*1.93))*u.env.x;
  p+=vec3f(s*u.breeze.x,-abs(s)*.19,s*u.breeze.y);
  if(banner){
    let hang=weight*weight*(2.-weight);
    let fold=dot(root.xz,vec2f(.53,.31))+v.p.x*15.9+weight*5.8-3.82*t;
    let normal=normalize(o.m[2].xyz);
    let drive=min(1.7,u.env.x)*(.52+.48*swell);
    let pleat=(.048*sin(fold)+.021*sin(2.17*fold+weight*3.))*hang;
    p+=normal*(pleat*(.49+drive)) + vec3f(u.breeze.x,.34,u.breeze.y)*hang*drive*(.17+.08*sin(fold*.63));
    clothNormal=normalize(o.m[0].xyz+vec3f(.00001))*hang*.27*cos(fold)*(.49+drive);
  }
  let burst=u.lamps[108];let age=t-burst.z;
  if(age>=0.&&age<.82){
    let rush=mix(world,root.xz,select(.83,.13,crown||length(o.m[0].xyz)>5.))-burst.xy;
    if(dot(rush,rush)<196.){
    let r=length(rush);let radial=rush/(r+.15);let facing=vec2f(sin(burst.w),cos(burst.w));
    let front=r-8.3*age;
    let impulse=(1.-smoothstep(.13,.82,age))*exp(-.84*front*front)*(.43+.57*max(dot(radial,facing),0.));
    let push=(radial*.78+facing*.22)*weight*impulse*select(select(.58,.79,k==14||banner),.18,crown);
    p+=vec3f(push.x,-length(push)*.37,push.y);
    }
  }
 }
 }
 var a:Out;a.pos=u.vp*vec4f(p,1);a.p=p;a.n=normalize((o.n*v.n.xyz).xyz+clothNormal);a.uv=v.uv;a.c=v.c;if(k==15){a.c=vec4f(p-o.m[3].xyz,dot(o.m[3].xz,vec2f(.379,.291)));}if(k==28){a.c=vec4f(p-o.m[3].xyz,p.y-o.m[3].y);}if(k==8){a.c.a=o.n[0].w;}return a;
}
fn cut(k:i32,q:vec2f){
 if(k==2||k==34){if(textureSampleBias(alpha,sam,q,.25).r<.345){discard;}}
 if(k==10){let s=(q-vec2f(.16,.21))/vec2f(.29,.18);if(abs(s.y-.5)>sin(s.x*3.14159)*.425){discard;}}
}
@fragment fn flux(a:Out)->@location(0) vec4f{
 let k=i32(mat.opt.x);cut(k,a.uv);
 let uv=select(a.uv,a.p.xz*.18,k==1);
 var pigment=textureSampleLevel(base,sam,uv,3.).rgb;
 if(k==1){pigment=textureSampleLevel(base,sam,a.p.xz*.294,3.).rgb*.59;}
 if((k>=11&&k<=18)||k==22||k==35||k==43){pigment=a.c.rgb;}
 if(k==31){pigment*=.53;}
 if(k==12||k==16){pigment*=.22;}
 if(k==21){pigment*=.56;}
 let n=normalize(a.n);let nl=dot(n,u.sun.xyz);
 let lit=select(sat(nl),.52*abs(nl),k==2||k==24||k==35);
 var energy=min(vec3f(.56),pigment)*(.048+max(0.,n.y)*.117+vec3f(1.72,1.26,.751)*lit);
 if(k==15){energy=vec3f(1.,.502,.102);}
 return vec4f(sqrt(max(vec3f(0.),energy)),1.);
}
fn envLight(p:vec3f,r:vec3f,s:f32)->vec3f{
 let site=p/1.2;let toCreek=smoothstep(12.,36.,site.x);let towardCamp=smoothstep(31.,77.,site.z);
 let mip=max(.68,8.*s);var e=vec3f(0);
 if(toCreek<1.){
   if(towardCamp<1.){e=textureSampleLevel(surroundings,clampSam,r,0,mip).rgb*(1.-towardCamp);}
   if(towardCamp>0.){e+=textureSampleLevel(surroundings,clampSam,r,1,mip).rgb*towardCamp;}
 }
 if(toCreek>0.){e=mix(e,textureSampleLevel(surroundings,clampSam,r,2,mip).rgb,toCreek);}
 return min(e,vec3f(2.8))*mix(vec3f(.078,.164,.31),vec3f(.73,.83,.92),u.sun.w)*(1.-.39*u.foot.w);
}
fn highlight(n:vec3f,v:vec3f,l:vec3f,h:vec3f,rough:f32,f0:f32)->f32{
 let nv=max(.014,dot(n,v));let nl=sat(dot(n,l));let nh=sat(dot(n,h));
 let alpha2=pow(max(.265,rough),4.);let den=1.+nh*nh*(alpha2-1.);
 let mask=.5/max(.00001,nl*sqrt(nv*nv*(1.-alpha2)+alpha2)+nv*sqrt(nl*nl*(1.-alpha2)+alpha2));
 let F=mix(f0,1.,pow(1.-sat(dot(v,h)),5.));
 return min(1.4,nl*alpha2*mask*F/(3.14159*den*den));
}
@fragment fn shade(a:Out){cut(i32(mat.opt.x),a.uv);}
fn vis(p:vec3f,n:vec3f)->f32{
 let s=u.light*vec4f(p+n*.018,1);
 let v=s.xy*vec2f(.5,-.5)+.5;
 let edge=max(abs(s.x),abs(s.y));
 if(edge>=1.||s.z<=0.||s.z>=1.){return 1.;}
 let z=s.z-.00013;let step=1./vec2f(textureDimensions(shadows));
 var f=textureSampleCompareLevel(shadows,comp,v+step*vec2f(.85,-.38),z);
 f+=textureSampleCompareLevel(shadows,comp,v+step*vec2f(-.85,.38),z);
 f+=textureSampleCompareLevel(shadows,comp,v+step*vec2f(-.38,-.85),z);
 f+=textureSampleCompareLevel(shadows,comp,v+step*vec2f(.38,.85),z);
 return mix(.25*f,1.,smoothstep(.82,1.,edge));
}
fn atmo(c:vec3f,p:vec3f,d:f32)->vec3f{
 // Primary rays are integrated once in the aerial perspective pass.
 if(u.env.z<.5){return c;}
 let v=normalize(p-u.eye.xyz);
 let h=clamp(1.-.025*p.y,.48,1.22);
 let band=1.-smoothstep(.15,6.,p.y);
 let veil=.36+.57*smoothstep(12.,53.,d)+.46*band*noise(p.xz*.089+u.eye.w*.018);
 let haze=1.-exp(-max(0.,d-6.9)*u.fog.w*h*veil*(.72+.42*noise(p.xz*.06+u.eye.w*.011)));
 let glow=pow(sat(dot(v,u.sun.xyz)),6.)*u.sun.w;
 let mist=band*smoothstep(13.,44.,d)*(1.-smoothstep(50.,98.,d))*(.203+1.18*u.foot.w);
 return mix(c,u.fog.rgb*(1.+glow*.41+mist*noise(p.xz*.046+vec2f(.012,.003)*u.eye.w)),haze*select(.45,1.,u.env.z>.5));
}
// Clamp to the last texel centre of each half to prevent interpolation across fields.
fn fieldUV(q:vec3f,band:f32)->vec3f{return vec3f(q.xy,(clamp(q.z,.003125,.996875)*.5+band)*(320./384.));}
fn local(p:vec3f)->vec3f{
 let q=(p-u.gridCenter.xyz)/vec3f(94,30,94)+vec3f(.5,.24,.5);
 return textureSampleLevel(grid,clampSam,fieldUV(q,0.),0).rgb*(1.-smoothstep(.42,.5,max(abs(q.x-.5),abs(q.z-.5))));
}
fn mirrorUV(p:vec3f)->vec2f{
 let sc=u.mirror*vec4f(p,1);return sc.xy/sc.w*vec2f(.5,-.5)+.5;
}
fn ripples(p:vec2f,t:f32)->vec2f{
 let cell=floor(p);let h=hash(cell+23.64);
 let life=fract(t*1.52+h);
 let v=fract(p)-.3-.4*vec2f(h,hash(cell));
 let r=length(v);
 return v/(r+.002)*sin(77.*(r-life*.34))*pow(1.-life,2.)*(1.-smoothstep(0.,.13,abs(r-life*.34)));
}
fn skyAccess(p:vec3f)->f32 {
 let q=(p-u.gridCenter.xyz)/vec3f(94,30,94)+vec3f(.5,.24,.5);
 return textureSampleLevel(grid,clampSam,fieldUV(q,0.),0).a;
}
fn runoffHash(p:vec2f)->f32 {
 let a=fract(p.xyx*vec3f(.1031,.11369,.13787));let b=a+dot(a,a.yzx+19.19);return fract((b.x+b.y)*b.z);
}
fn runoff(p:vec2f)->f32 {
 let a=floor(p);let f=fract(p);let s=f*f*(3.-2.*f);
 return mix(mix(runoffHash(a),runoffHash(a+vec2f(1,0)),s.x),mix(runoffHash(a+vec2f(0,1)),runoffHash(a+1.),s.x),s.y);
}
fn catchment(p:vec2f)->f32 {
 let uv=vec2f(.851*p.x+.526*p.y,-.526*p.x+.851*p.y);
 let grain=runoff(uv*1.86);let twist=runoff(uv*.593+2.74);
 return .45*runoff(uv*vec2f(.249,.346)+twist*.362+3.67)+.32*runoff(uv*vec2f(.81,.48)+grain*.18)+.17*grain+.06*runoff(p*5.9);
}
fn relief(st:vec2f,dir:vec2f)->vec2f{
 let dx=dpdx(st);let dy=dpdy(st);
 var hit=0.;var a=1.-textureSampleGrad(bump,sam,st+.48*dir,dx,dy).a;
 for(var j=1;j<=9;j++){
  let z=f32(j)/9.;
  let b=1.-textureSampleGrad(bump,sam,st+(.48-z)*dir,dx,dy).a-z;
  if(b<=0.){hit=mix(hit,z,sat(a/max(.0001,a-b)));break;}
  hit=z;a=b;
 }
 return st+(.48-hit)*dir;
}

@fragment fn fs(a:Out,@builtin(front_facing)front:bool)->@location(0) vec4f{
 cut(i32(mat.opt.x),a.uv);return colorAt(a,front,false,false);
}
@fragment fn solid(a:Out,@builtin(front_facing)front:bool)->@location(0) vec4f{
 return colorAt(a,front,terrain,false);
}
@fragment fn mirrored(a:Out,@builtin(front_facing)front:bool)->@location(0) vec4f{
 let k=i32(mat.opt.x);let p=a.p;
 if(p.y<u.env.y+select(.012,.074,k==1)){discard;}
 cut(k,a.uv);
 // Pass/Rain's distant puddle pass avoids a second evaluation of complex relief.
 // A reflected road is filtered by the water. Never run the main
 // parallax and puddle receiver on the virtual side of the mirror.
 if(k==1){
   let road=smoothstep(.04,.36,a.c.r*a.c.g);
   let dirt=textureSampleBias(earth,sam,p.xz*.24,.36).rgb;
   let stone=textureSampleBias(base,sam,p.xz*.176,.36).rgb;
   let flat=mix(dirt,stone,road);
   let li=vis(p,normalize(a.n))*(.22+.78*sat(dot(normalize(a.n),u.sun.xyz)));
   let sun=mix(vec3f(.19,.28,.44),vec3f(3.4,2.97,2.32),u.sun.w)*(1.-.79*u.foot.w);
   return vec4f(atmo(flat*(.67*u.sky.rgb+local(p)+li*sun)*(.81-.28*u.foot.w),p,distance(p,u.eye.xyz)),1.);
 }
 if(u.env.z>1.5&&(k==11||k==22||k==25||k==28||k==24||k==4||k==3)&&dot(p-u.eye.xyz,p-u.eye.xyz)>81.){
   let ng=normalize(a.n);
   var pigment=textureSampleBias(base,sam,a.uv,.42).rgb;
   if(k==11||k==22){pigment=a.c.rgb*clamp(.37+dot(pigment,vec3f(1.1,2.4,.6)),.42,2.4);}
   let key=vis(p,ng)*sat(dot(ng,u.sun.xyz));
   let sun=mix(vec3f(.19,.28,.44),vec3f(3.4,2.97,2.32),u.sun.w)*(1.-.79*u.foot.w);
   let rgb=pigment*(.24*u.sky.rgb+.61*sun*key+local(p))*(1.-.22*u.foot.w);
   return vec4f(mix(rgb,vec3f(.31,.45,.57)*u.sky.rgb,1.-exp(-distance(p,u.eye.xyz)*.017)),1.);
 }
 if((k==1||k==24||k==2||k==51||k==35||k==23||k==4||k==28)&&distance(p,u.eye.xyz)>8.){
   var n=normalize(a.n);
   let leaf=k==24||k==2||k==35||k==51;
   if(leaf&&!front){n=-n;}
   let tint=select(vec3f(1),vec3f(.72,1.07,.68),leaf);
   var c=textureSampleBias(base,sam,select(a.uv,p.xz*.18,k==1),.38).rgb*tint;
   if(k==35||k==51){c=a.c.rgb;}
   let key=vis(p,n)*(.19+.81*abs(dot(n,u.sun.xyz)));
   let dir=mix(vec3f(.19,.28,.44),vec3f(3.4,2.97,2.32),u.sun.w)*(1.-u.foot.w*.73);
   return vec4f(atmo(c*(u.sky.rgb*.83+local(p)+key*dir)*(.87-.17*u.foot.w),p,distance(p,u.eye.xyz)),1);
 }
 return colorAt(a,front,false,true);
}
override terrain:bool=false;
override needles:bool=false;
override stone23:bool=false;
fn colorAt(a:Out,front:bool,isLand:bool,reflectedPass:bool)->vec4f{
 let k=select(select(select(i32(mat.opt.x),1,terrain),2,needles),23,stone23);let p=a.p;let t=u.eye.w;let day=u.sun.w;var wet=max(u.foot.w,smoothstep(.28,1.,u.climate.z));

 var n=normalize(a.n);let v=normalize(u.eye.xyz-p);let dist=distance(p,u.eye.xyz);
 let leaf=k==2||k==24||k==10||k==35||k==51;
 if((leaf||k==8)&&dot(n,v)<0.){n=-n;}
 if((k==24&&mat.tint.w>4.5)||k==2){n=normalize(n*.61+vec3f(.03,.63,.02)+.14*sin(p*3.07));}
 let l=u.sun.xyz;let h=normalize(v+l);let xz=p.xz/1.2;
 let q=(p.xz+p.y*vec2f(.46,.73));
 var uv=a.uv;if(k==28){uv*=vec2f(2.37,1.44);}var rough=.72;var ao=1.;var sheen=.0;var sub=0.;var pool=0.;
 var normalPower=1.03;var soilFeatures=vec3f(0);
 if(k==11||k==22||k==3||k==39||k==13||k==16){
  uv=select(select(p.xy,p.zy,abs(n.x)>abs(n.z)),p.xz,abs(n.y)>.67)*select(.44,.14,k==3);
 }
 // Pass/Rain 31/33: world-space cedar and independently offset bridge planks.
 let board=select(select(p.xy,p.zy,abs(n.x)>.705),p.xz,abs(n.y)>.69);
 let plank=floor((xz.x-27.)*2.);
 if(k==31){uv=board.yx*vec2f(.316,.482)+uv*.053+vec2f(.035,.004)*noise(board*.44);}
 if(k==33){uv=p.xz*vec2f(.214,.192);}
 if(k==39){uv=q*.416+a.c.rg*6.;}
 var albedo=vec3f(0);var slope=vec2f(0);
 if(k==33){
   // Different plank offsets must not enlarge the mip footprint at a joint.
   let st=uv+vec2f(hash(vec2f(plank,3)),hash(vec2f(plank,9)));
   let timber=textureSampleGrad(base,sam,st,dpdx(uv),dpdy(uv)).rgb;
   let arm=textureSampleGrad(orm,sam,st,dpdx(uv),dpdy(uv));
   let salt=noise(p.xz*.814+.31);
   let worn=smoothstep(.226,.639,salt*.64+noise(p.xz*2.381)*.35);
   let dye=hash(vec2f(plank,41));
   albedo=mix(vec3f(.77,.389,.20),vec3f(.93,.745,.507),worn)*dot(timber,vec3f(.299,.57,.131))*(.67+.38*dye);
   let bank=min(abs(xz.y-52.),min(abs(xz.y-96.),abs(xz.y-133.)));
   let staining=.29*smoothstep(1.67,2.72,bank)*smoothstep(.23,.71,salt);
   albedo=mix(albedo,textureSample(alpha,sam,p.xz*.396+p.y*.192).rgb*vec3f(.275,.334,.16),staining);
   rough=.59+.29*arm.g-.17*smoothstep(.171,.782,salt)*(.53+.47*dye);
   ao=arm.r;
   slope=(textureSampleGrad(bump,sam,st,dpdx(uv),dpdy(uv)).rg*2.-1.)*1.12;
   slope+=(textureSampleGrad(soilN,sam,st*2.03,dpdx(uv)*2.03,dpdy(uv)*2.03).rg*2.-1.)*.25;
 }else if(!isLand){albedo=textureSample(base,sam,uv).rgb;
 if(mat.opt.y>.5){slope=textureSample(bump,sam,uv).rg*2.-1.;}
 if(mat.opt.z>.5){let arm=textureSample(orm,sam,uv);rough=clamp(arm.g,.28,.94);ao=.45+.55*arm.r;}
 }
 if(isLand){
  let site=p/1.2;let s=p.xz;
  let wide=noise(s*.158+38.3);let freckle=noise(s*.423+1.27);let stain=.46*wide+.31*freckle+.23*noise(s*1.36);
  let dustMap=textureSample(earth,sam,s*.052).g;
  let mask=a.c.r*a.c.g;let paved=smoothstep(.015,.33,mask);
  let path=sat(mask+(.124-dustMap)*.7)*paved*smoothstep(-2.74,-2.23,site.y);
  var stoneUV=s*.176+vec2f(.007*sin(s.y*2.7+s.x),.008*sin(s.x*3.3+s.y))+.014*textureSample(earth,sam,s*.127).rg;
  var other=vec2f(-s.y,s.x)*.228+vec2f(.312,.81)+.009*textureSample(earth,sam,s*.137).rg;
  let dep=smoothstep(2.,8.,p.z)*smoothstep(.23,.71,path)*(1.-smoothstep(9.,18.,dist));
  let gap=min(abs(site.z-52.),min(abs(site.z-96.),abs(site.z-133.)));
  let crossing=smoothstep(2.6,5.3,abs(site.x))*(1.-smoothstep(2.58,3.61,gap+.48*(dustMap-.23)));
  var swap=smoothstep(.26,.73,crossing);
  if(dep>.001&&!reflectedPass){
   let ray=v.xz*.0068*dep/max(.16,v.y);
   if(swap<.999){stoneUV=relief(stoneUV,ray);}
   if(swap>.001){other=relief(other,vec2f(-ray.y,ray.x)*1.295);}
  }
  let stDx=dpdx(s)*.176;let stDy=dpdy(s)*.176;
  // Preserve exact blend boundaries. Outside the laid path the stone factor
  // is identically zero, so skip both 2K material sets including their normals.
  let odx=vec2f(-stDx.y,stDx.x)*1.295;let ody=vec2f(-stDy.y,stDy.x)*1.295;
  var ht=.45;var stoneN=vec2f(0);var arm=vec3f(1);var paving=vec3f(0);
  if(paved>0. && site.y> -2.74){
   if(swap<1.){
    let dn=textureSampleGrad(bump,sam,stoneUV,stDx,stDy);
    ht=dn.a;stoneN=dn.rg*2.-1.;
    arm=textureSampleGrad(orm,sam,stoneUV,stDx,stDy).rgb;
    paving=textureSampleGrad(base,sam,stoneUV,stDx,stDy).rgb;
   }
   if(swap>0.){
    let dn2=textureSampleGrad(bump,sam,other,vec2f(-stDx.y,stDx.x)*1.295,vec2f(-stDy.y,stDy.x)*1.295);
    if(swap<1.){swap=smoothstep(.26,.73,crossing+(dn2.a-ht)*.19);}
    ht=mix(ht,dn2.a,swap);stoneN=mix(stoneN,vec2f(2.*dn2.g-1.,1.-2.*dn2.r),swap);
    arm=mix(arm,textureSampleGrad(orm,sam,other,odx,ody).rgb,swap);
    paving=mix(paving,textureSampleGrad(base,sam,other,odx,ody).rgb,swap);
   }
  }
  let detritus=textureSample(earth,sam,s*.428+vec2f(.39,.51)).rg;
  let grain=noise(s*3.41+detritus*.42);
  let cluster=noise(vec2f(s.x*.79+s.y*.27,s.y*.346)+.72*detritus);
  let seam=.44*cluster+.27*grain+.29*freckle;
  soilFeatures=vec3f(grain,detritus.g,cluster);
  let gritUV=vec2f(.8944*s.x+.4472*s.y,-.4472*s.x+.8944*s.y)*.272+(vec2f(wide,freckle)-.5)*.082+textureSample(earth,sam,s*.087).rg*.043;
  let alt=vec2f(-gritUV.y,gritUV.x)*1.47+vec2f(.752,3.194);
  let aN=textureSample(trailN,sam,gritUV,1);let bN=textureSample(trailN,sam,alt,1);
  let gritBlend=smoothstep(.379,.634,seam+.48*(bN.a-aN.a));
  let fine=mix(textureSampleBias(trail,sam,gritUV,1,-.11).rgb,textureSampleBias(trail,sam,alt,1,-.11).rgb,gritBlend);
  let gravelN=mix(aN,vec4f(bN.g,1.-bN.r,bN.ba),gritBlend);
  let leafUV=vec2f(.85*s.x+.526*s.y,-.526*s.x+.85*s.y)*.29;
  let leafColor=mix(textureSample(mulch,sam,leafUV).rgb,textureSample(mulch,sam,vec2f(leafUV.y,-leafUV.x)*1.18+.321).rgb,smoothstep(.25,.76,.55*cluster+.45*freckle));
  let dirt=textureSample(earth,sam,s*.236).rgb;
  let dust=textureSample(earth,sam,s*.088).g;let thicket=textureSample(earth,sam,s*.22+dust*.22).r;
  let broken=smoothstep(.16,.356,dustMap*.42+dust*.34+thicket*.66);
  let scar=1.-smoothstep(.182,.356,stain+.55*(ht-.442)-sat(1.54-1.14*a.c.r)*.089);
  var stone=smoothstep(.19,.61,path+(ht-.445)*.92+(dust-.128)*.46-.48*broken)*(1.-.97*scar)*paved;
  let bank=(1.-smoothstep(5.49,9.94,abs(site.x-34.-2.7*sin(.075*site.z))+1.15*(seam-.5)))*smoothstep(32.,44.,site.z)*(1.-smoothstep(143.,156.,site.z));
  stone*=(1.-bank)*smoothstep(-2.74,-2.26,site.y)*(1.-(1.-smoothstep(2.71,3.64,gap))*(1.-smoothstep(9.52,13.4,abs(site.x-34.))));
  let track=smoothstep(.21,.73,.79*a.c.r+.94*(gravelN.a-.51)+.65*seam+.17*detritus.g-.24*thicket);
  let loam=mix(dirt*vec3f(.62,.79,.37),leafColor*vec3f(.248,.288,.216),.34+.48*smoothstep(.065,.34,dust+dustMap*.39+thicket*.21));
  let ballast=mix(fine*vec3f(1.49,1.81,2.04),dirt*vec3f(.88,.89,.79),.18+.25*broken);
  var soil=mix(loam,ballast,max(track,bank*.68));
  let barUV=vec2f(.385*s.x-.923*s.y,.923*s.x+.385*s.y)*.316+4.19;
  let sandUV=vec2f(.92*s.x+.392*s.y,-.392*s.x+.92*s.y)*.39+vec2f(.63,.21);
  let sa=textureSample(trailN,sam,sandUV,2);let sb=textureSample(trailN,sam,barUV,2);
  let bar=smoothstep(.354,.642,.43*freckle+.57*wide+.53*(sb.a-sa.a));
  let grit=mix(textureSample(sand,sam,sandUV).rgb,textureSample(sand,sam,barUV).rgb,bar);
  let sandyA=sa.xy*2.-1.;let sandyB=sb.xy*2.-1.;
  let sandy=mix(vec2f(.92*sandyA.x-.392*sandyA.y,.392*sandyA.x+.92*sandyA.y),vec2f(.385*sandyB.x+.923*sandyB.y,-.923*sandyB.x+.385*sandyB.y),bar);
  let shingle=bank *smoothstep(.18,.61,seam+(gravelN.a-.5)*1.33);
  let sediment=.44*cluster+.17*wide+.16*grain+.23*mix(sa.a,sb.a,bar)+.66*(.54-gravelN.a);
  let sm=smoothstep(.41,.68,sediment+.114*a.c.r+.052*bank)*mix(.48,.83,max(track,bank))*(1.-.84*shingle);
  soil=mix(mix(soil,ballast,shingle),grit*vec3f(.42,.38,.32),sm);
  let wash=bank*(1.-smoothstep(-.08,.51+.21*cluster,site.y+2.8+(.5-grain)*.173));
  var gravel=vec4f(0.);var shoalN=vec2f(.5);
  let pebble=s*.79+vec2f(.046*wide,.04*grain);
  let du=dpdx(pebble);let dv=dpdy(pebble);
  if(wash>0.){
    gravel=textureSampleGrad(trail,sam,pebble,1,du,dv);
    shoalN=textureSampleGrad(trailN,sam,pebble,1,du,dv).rg;
  }
  let shoal=smoothstep(.26,.73,sediment)*smoothstep(.15,.69,seam);
  let fineBed=mix(grit*vec3f(.21,.208,.16),ballast*.41,shoal);
  let silt=(.75+.84*gravel.g+.28*gravelN.a);
  soil=mix(soil,fineBed*silt*vec3f(.98,1.03,.93),wash);
  var rock=paving*mix(vec3f(.48,.557,.641),vec3f(.483,.478,.398),swap)*(.39+dustMap*1.27+.83*wide);
  rock=mix(rock,leafColor*vec3f(.094,.232,.084),sat((.488-ht)*6.)*smoothstep(.51,.82,wide)*.92);
  rock=mix(rock*(.83+.26*smoothstep(.255,.528,ht)),loam,broken*(1.-smoothstep(.42,.67,ht))*.83);
  let detail=1.-smoothstep(3.,17.,dist);
  let chipUV=vec2f(.898*s.x-.44*s.y,.44*s.x+.898*s.y)*1.21;
  let chipDx=dpdx(chipUV);let chipDy=dpdy(chipUV);var chips=vec3f(0);
  if(detail>0.){chips=textureSampleGrad(trail,sam,chipUV,1,chipDx,chipDy).rgb;}
  let packedEarthUV=s*.429+vec2f(.339,.228);
  let amount=(1.-wash)*(1.-sm)*smoothstep(.24,.72,.42*cluster+.35*freckle+.28*grain-.15*track)*.7;
  soil=mix(soil,textureSample(trail,sam,packedEarthUV,0).rgb*vec3f(.76,.85,.668),amount);
  // Pass/Rain: retain the porous gravel colour through broken runs of paving.
  let wear=textureSample(trail,sam,s*1.514,1).r;
  let scour=smoothstep(.216,.692,freckle+.42*(mix(sa.a,sb.a,bar)-.53));
  soil*=mix(1.,clamp(.85+.953*chips.g,.786,1.276),detail*.68)*(.82+.32*smoothstep(.31,.72,gravelN.a));
  rock*=mix(1.,clamp(.89+.833*chips.g,.827,1.254),detail*.79)*(.931+.52*wear);
  albedo=mix(soil,rock,stone);
  albedo=mix(albedo,textureSample(cliff,sam,q*.079).rgb*.62,smoothstep(.23,.61,1.-n.y));
  let heightBias=mix(gravelN.a,ht,stone);
  // Water belongs to a world-space depression. Parallax and viewing mip
  // can change the glints, but do not move the boundary of the depression.
  var pocket=0.;
  if(u.sky.w>.001&&n.y>.99&&dist<42.&&site.y> -2.65){pocket=catchment(s)+.219*u.sky.w+.026*(dust-.5)+.044*(path-.51)+.073*(.5-gravelN.a)*(1.-paved);}
  let openSky=skyAccess(p+vec3f(0.,.19,0.));
  let grade=smoothstep(.990,.9992,n.y)*(1.-smoothstep(21.,42.,dist))*smoothstep(-2.65,-2.41,site.y)*openSky;
  pool=smoothstep(.646,.794,pocket)*grade*smoothstep(.018,.744,u.sky.w)*(.945+.041*stone);
  let fringe=smoothstep(.554,.688,pocket)*(1.-smoothstep(.646,.794,pocket))*u.sky.w*grade;
  let basin=.52*noise(s*.239+7.82)+.178*freckle+.146*noise(s*.766)+.169*dust;
  wet=max(wash,sat(.082+.24*basin+.13*dust+wet*openSky*(.52+.22*basin)+pool*.69+.27*fringe));
  let gn=gravelN.rg*2.-1.;
  let gn2=vec2f(.8944*gn.x-.4472*gn.y,.4472*gn.x+.8944*gn.y)*1.27;
  let ln=textureSample(soilN,sam,leafUV).rg*2.-1.;
  let litterN=vec2f(.85*ln.x-.526*ln.y,.526*ln.x+.85*ln.y);
  let dirtN=mix(mix(litterN,gn2,max(track,shingle)),sandy*1.23,sm);
  slope=mix(mix(dirtN,(textureSample(trailN,sam,packedEarthUV,0).rg*2.-1.)*1.24,amount),stoneN*1.16,stone);
  slope+=(textureSample(trailN,sam,s*.964,1).rg*2.-1.)*mix(.124,.047,stone);
  slope.y=-slope.y;normalPower=.95;
  let drag=mix(.64+.18*(seam-.5),arm.g,stone);
  let grainWet=wet*wet*(1.-.35*scour);
  let aggregate=mix(.74+.217*drag,.482+.211*drag,grainWet);
  let polish=mix(.46+.224*drag,.198+.169*drag,wet);
  rough=mix(mix(aggregate,polish,stone),.135,pool);
  albedo*=1.-(1.-stone)*(.17*grainWet+.073*(1.-track));
  ao=mix(.8+.20*seam,arm.r,stone)*(.9+.1*heightBias);
  let gaps=stone*(1.-smoothstep(.343,.567,ht+.092*(seam-.5)));
  let gritTrap=gaps*smoothstep(.18,.67,.48*cluster+.42*grain+.25*thicket);
  let polished=stone*smoothstep(.52,.68,ht)*smoothstep(.19,.69,arm.r);
  let mineral=noise(vec2f(s.x*.25+s.y*.077,s.y*.493)+detritus*.41);
  let stoneHue=mix(vec3f(.863,.941,.978),vec3f(1.15,1.038,.923),mineral);
  albedo=mix(albedo*mix(vec3f(1),stoneHue,stone),ballast*.63,.49*gritTrap);
  let raised=stone*smoothstep(.47,.76,heightBias)*(1.-pool);
  ao*=1.-.205*gaps;
  // Screen derivatives of the actual relief, bounded near UV discontinuities.
  let lift=(.017*ht-.003*gritTrap)*stone*detail*(1.-pool);
  let hp=vec2f(dpdx(lift),dpdy(lift));let gx=dpdx(s);let gy=dpdy(s);
  let area=gx.x*gy.y-gx.y*gy.x;
  let gradient=vec2f(hp.x*gy.y-hp.y*gx.y,gx.x*hp.y-gy.x*hp.x)*sign(area)/max(.00001,abs(area));
  slope-=clamp(gradient,vec2f(-.36),vec2f(.36))*vec2f(.227,-.227);
  albedo*=1.+.14*raised-.08*wet*(1.-stone);
  rough=clamp(rough+(.126*gaps-.068*polished+.056*(1.-stone)*(1.-wet))*(1.-pool),.12,.97);
  slope=mix(slope,gn2*.76,.48*gritTrap*(1.-pool));
  pool*=mix(.58,1.,smoothstep(.31,.62,dustMap+freckle*.48))*(1.-.48*gaps);
  albedo*=mix(1.,.63+.64*arm.r,stone);
  albedo*=(.958-.184*wet)*(1.-.19*gaps)*mix(vec3f(1.04,1.01,.94),vec3f(.94,.966,1.),stone);
  slope+=wash*.42*(shoalN*2.-1.);
  normalPower=mix(1.38,1.18,stone)*(1.-.26*wash);
  ao*=mix(.79+.24*gravelN.a+.12*seam,1.,stone);
  // Standing water flattens the stone normal. Damp mortar still reads in thin film.
  slope*=1.-.963*pool;
  albedo*=1.-.139*pool-.074*fringe;
  rough=mix(rough,.32,fringe*.6);
 }else if(leaf){
  if(k==35||k==51){albedo=a.c.rgb*(.7+.48*a.uv.y);}
  else {albedo*=mat.tint.rgb*vec3f(1.02,1.006,.74);}
  let fresh=noise(p.xz*.52+vec2f(.22,.39)*p.y);
  let dry=smoothstep(.16,.45,textureSample(earth,sam,p.xz*.133+p.y*.12).r+textureSample(trail,sam,p.xz*1.4,0).g*.56);
  albedo*=mix(vec3f(.69,.8,.71),vec3f(1.18,1.05,1.02),fresh)*mix(vec3f(.84,.91,.84),vec3f(1.37,1.04,.82),dry);
  if(k==10){
    let rust=noise(floor(p.xz*1.7));
    albedo=mix(vec3f(.049,.066,.017),vec3f(.22,.071,.015),rust)*(.7+.64*albedo.g);
  }
  let branch=smoothstep(.19,.76,ao)*smoothstep(.18,.89,noise(p.xz*1.73+p.y*.68));
  let canopy=smoothstep(1.,9.,p.y);
  let frond=smoothstep(.23,.82,noise(p.xz*.67+vec2f(.28,-.11)*p.y));
  albedo*=mix(vec3f(.66,.82,.83),vec3f(1.1,1.04,.81),frond);
  albedo*=mix(vec3f(.64,.83,.86),vec3f(1.14,1.24,.84),branch)*mix(1.,.78,canopy);
  let tip=smoothstep(.03,.82,a.uv.y);
  albedo*=mix(vec3f(.67,.73,.64),vec3f(1.16,1.14,.98),.36*tip+.57*fresh+.12);
  let sunTip=smoothstep(.19,.85,a.uv.y)*(.47+.53*branch);
  albedo*=mix(vec3f(.90,.97,1.04),vec3f(1.14,1.085,.91),sunTip);
  sub=min(select(.74,.98,k==24),.38+.46*branch+.14*sunTip);normalPower=.84;rough=.75;ao=.29+.71*ao;
 }else if(k==20){// Pass/Rain, cast bronze. Match the scan AO, tarnish threshold and roughness.
  let castUV=vec2f(p.x+p.z*.47,p.y+p.z*.22);
  let arm=textureSample(orm,sam,uv).rgb;
  let tarnish=textureSample(alpha,sam,castUV*.99).b;
  let patina=smoothstep(.17,.41,tarnish*.75+(1.-arm.x)*.58+.09*n.y+.046*sin(p.y*3.));
  albedo=mix(vec3f(.51,.26,.094)*(.60+tarnish),vec3f(.033,.094,.078),patina);
  ao=arm.x;sheen=1.-patina;rough=mix(.28,.72,patina)+.14*arm.y;
  slope+=(textureSample(alpha,sam,castUV*3.7).rg*2.-1.)*.126;
 }else if(k==8){
    normalPower=0.;rough=.56;slope=vec2f(0);
    if(mat.opt.y>.5){
     let du=vec2f(.00126,0.);
     let low=.25*(textureSample(base,sam,uv-du).rgb+textureSample(base,sam,uv+du).rgb+textureSample(base,sam,uv+du.yx).rgb+textureSample(base,sam,uv-du.yx).rgb);
     albedo=max(albedo*.67,albedo+.51*(albedo-low));
     sheen=.84*smoothstep(.043,.29,textureSample(alpha,sam,uv).r);
     rough=mix(.59,.29,sheen);
    }
 }
 else if(k==14){albedo=a.c.rgb*(.84+.08*sin(a.uv.x*253.));
  if(mat.tint.w>1.5){
   var dye=select(vec3f(.54,.258,.043),vec3f(.016,.155,.185),mat.tint.w==3.);
   if(mat.tint.w==4.){dye=vec3f(.222,.021,.027);}
   albedo=mix(dye,a.c.rgb,smoothstep(.05,.26,a.c.g))*(.89+.1*cos(a.uv.x*21.));
   let hem=min(a.uv.x,1.-a.uv.x);
   let trim=1.-smoothstep(.003,.004+min(.018,fwidth(hem)),abs(hem-.031));
   albedo=mix(albedo,vec3f(.505,.303,.111),trim*.63);
   rough=.81;
   if(dot(n,v)<0.){n=-n;} sub=.48;
  }normalPower=0.;}
 else if(k==15){
  let y=a.c.y;let phase=a.c.w;
  let pulse=.58*sin(3.04*t+phase)+.21*sin(5.42*t+1.63*phase)+.075*sin(8.01*t+phase*2.37);
  let lat=dot(a.c.xz,normalize(vec2f(-v.z,v.x)+.00001));
  let dx=(lat-(.008+.012*u.env.x)*sin(5.43*t+phase)*(.63+1.6*y))*6.8;
  let dy=(y-.021*pulse+.038)*4.57;
  let flame=exp2(-1.49*(dx*dx+dy*dy));
  let weave=uv*vec2f(43.,7.)+vec2f(0.,y*1.8);
  let pulp=textureSample(earth,sam,weave).r;
  let zoom=1.-smoothstep(.007,.026,fwidth(y));
  let rib=1.-smoothstep(.024,.11+min(.15,10.*fwidth(y)),abs(fract(y*27.+.017*pulp)-.5));
  let az=atan2(a.c.x,a.c.z+.00001)*1.59155;
  let reed=1.-smoothstep(.012,.105,abs(fract(az+.5)-.5));
  let trim=1.-smoothstep(.002,.013,abs(abs(y)-.238-.017*abs(sin(az*6.283))));
  let ends=smoothstep(.143,.302,abs(y));
  let fibre=textureSample(earth,sam,weave*vec2f(11,2.76)).r;
  let paper=mix(.68-.19*ends,(1.-.249*rib-.31*reed-.24*trim)*(.77+.54*pulp)*(.99-.48*ends)*(.85+.26*fibre),zoom);
  let rim=mix(vec3f(1.07,.953,.82),vec3f(.784,.503,.31),smoothstep(.085,.303,abs(y-.021*pulse)));
  let glow=mix(vec3f(2.37,1.05,.25),vec3f(3.21,2.08,.78),sat(dot(n,v)))*paper*(1.+.05*pulse);
  let warm=(glow+vec3f(2.19,1.63,.74)*flame*(1.+.13*pulse))*(1.-.46*day)*mix(vec3f(1.,1.03,1.05),rim,zoom*.82);
  let farGlow=smoothstep(14.,52.,dist);
  return vec4f(atmo(mix(warm,vec3f(2.38,1.57,.739)*(.85+.15*pulse),farGlow*.58),p,dist),1.);
 }else if(k==39){
  let gr=noise(p.xz*.61);
  let patchiness=.52*gr+.277*noise(p.xz*2.1)+.204*noise(p.xz*4.85);
  let gap=textureSample(bump,sam,uv).a;
  let age=smoothstep(.266,.713,patchiness+.16*(1.-gap));
  albedo=a.c.rgb*(.337+albedo.g*4.65)*(1.-.362*age)*(.83+.34*gr);
  let moss=sat((.65-gap)*1.18)*smoothstep(.49,.82,noise(p.xz*1.02));
  albedo=mix(albedo,textureSample(mulch,sam,p.xz*.72).rgb*vec3f(.26,.45,.127),moss);
  rough=mix(.73,.289,age);normalPower=.657;
 }else if(k==31){
  let stain=textureSample(mulch,sam,(p.xz+p.y*vec2f(.55,.84))*.483).r;
  let strain=smoothstep(.041,.248,stain+.16*a.c.a);
  let fibre=uv*vec2f(3.16,1.38);
  let worn=smoothstep(.18,.48,textureSample(earth,sam,fibre).g+.16*rough)*sat(.51+.61*n.y+.4*stain);
  albedo*=mix(vec3f(.39,.33,.288),vec3f(.74,.72,.53),strain)*mix(.41+a.c.rgb*2.31,vec3f(1.),.47);
  albedo=mix(albedo,albedo*vec3f(1.29,1.14,.942)+vec3f(.009,.005,.002),worn);
  rough=clamp(.404+.321*rough-.111*strain+.13*worn-.068*wet,.26,.92);
  slope=slope*1.12+(textureSample(bump,sam,fibre).rg*2.-1.)*(.14+.23*worn);
 }else if(k==11||k==22||k==12||k==13||k==16||k==21||k==41||k==42||k==43||k==44||k==45){
  albedo=a.c.rgb*clamp(.37+dot(albedo,vec3f(1.1,2.4,.6)),.42,2.4);
  if((k==11||k==22||k==13)&&!reflectedPass&&dist<21.){
    // Sun bleached ridges and open grain on the same local projection as the planks.
    let grainUV=uv*vec2f(2.66,1.68)+.082;
    let ridge=textureSample(bump,sam,grainUV).xy*2.-1.;
    let f=(1.-smoothstep(7.,21.,dist));
    let wear=smoothstep(.14,.63,rough+.24*ridge.x)*f;
    slope+=ridge*(.17*f+.18*wear);
    normalPower*=1.+.12*f;
    albedo=mix(albedo,albedo*vec3f(1.06,1.098,1.14)+vec3f(.005,.004,.003),wear*(1.-wet*.58));
    rough=clamp(rough+.098*wear-.116*wet*f,.32,.91);
  }
  if(k==12||k==16||k==42){sheen=.55;rough=.36;}
  if(k==45){albedo+=vec3f(.7,.31,.06)*(.83-day*.46);}
 }else if(k==47){albedo=a.c.rgb*(1.14+.28*cos((uv.y*28.+sin(uv.x*99.))*3.14)*cos(uv.x*86.));normalPower=0.;}
 else if(k==4||k==23){let ledge=smoothstep(.18,.81,n.y+.35*noise(p.xz*.77)-.25);
  let grain=textureSample(trail,sam,q*.99,0).r;
  let lum=dot(albedo,vec3f(.31,.59,.10));
  if(mat.opt.w==.5){rough=textureSample(orm,sam,uv).r;ao=1.;}
  let organic=textureSample(mulch,sam,q*.54).rgb;
  let moss=smoothstep(.23,.54,2.2*(organic.g-organic.r)+.22*(1.-ao)+.19*n.y+.32*noise(q*.43));
  albedo=mix(vec3f(lum),albedo,.73)*vec3f(1.14,1.19,1.2)*select(1.,1.28,mat.opt.w==.5)*(.77+grain*1.39);
  albedo=mix(albedo,organic*vec3f(.357,.48,.21),.54*moss);
  let lichen=ledge*smoothstep(.21,.72,.48*noise(q*.83)+.36*organic.g+.24*noise(q*.19));
  albedo*=mix(vec3f(1.),vec3f(.98,1.114,.708),lichen*smoothstep(-3.73,-2.94,p.y));
  let detailN=textureSample(trailN,sam,q*1.36,3).xy*2.-1.;
  slope+=.34*detailN;rough=max(.47,rough);normalPower=1.13;
  // Damp lichen breaks up the scanned rock surface at the high water mark.
  if(p.y< -2.47){
    let film=1.-smoothstep(-3.27,-2.47,p.y);
    let mottled=textureSample(mulch,sam,q*.66+vec2f(.031,.11)).rgb;
    albedo=mix(albedo,mottled*vec3f(.61,.81,.46),film*(.35+.33*ledge));
    slope*=1.-.33*film;
  }
  rough=mix(rough,.46,.52*ledge);
 }else if(k==28){
  let s=a.c.xyz;
  let w=pow(abs(n.xz)+.0001,vec2f(4));let x=w.x/(w.x+w.y);
  let px=s.zy*vec2f(.94,.74);let pz=s.xy*vec2f(.94,.74);
  let bark=mix(textureSample(base,sam,pz),textureSample(base,sam,px),x);
  let fine=mix(textureSample(base,sam,pz*2.75),textureSample(base,sam,px*2.75),x);
  let rot=mix(textureSample(bump,sam,pz),textureSample(bump,sam,px),x);
  let grain=noise(p.xz*16.+p.y*.19);
  let dark=1.-smoothstep(.03,2.1,s.y+grain*.42);
  let moss=smoothstep(.42,.79,dark*.68+.48*noise(q*1.3)+.25*n.y);
  albedo=mix(bark.rgb*(.7+1.22*fine.g+.32*grain),textureSample(alpha,sam,q*.58).rgb*vec3f(.52,.66,.36),moss*.74);
  albedo*=1.-.24*dark;
  slope=vec2f(0);n=normalize(n+vec3f((rot.r-.5)*(1.-x),rot.g-.5,(rot.r-.5)*x)*2.35*u.lamps[109].x);
  rough=.72;
 }
 else if(k==50){
   let seams=textureSample(orm,sam,uv).r;
   let patina=noise(p.xz*.93+.14*seams);
   albedo*=mix(vec3f(.54,.59,.52),vec3f(.91,.87,.806),patina)*(.72+.33*seams);
   rough=clamp(rough+.145*(1.-seams)-.12*wet,.23,.92);
  }
  // Sample the actual terrain slice baked by Basin.FootingsAfterSetback.
  if(!reflectedPass&&dist<38.&&(isLand||k==11||k==13||k==22||k==31||k==39||k==50||k==23||k==4)){
    let uvFoot=(xz+vec2f(64,0))/vec2f(128,192);
    let sampleFoot=textureSampleLevel(alpha,clampSam,uvFoot,0).rg;
    let seam=sampleFoot.r*1.38;let above=abs(p.y/1.2+4.-14.*sampleFoot.g);
    let effect=(1.-smoothstep(24.,38.,dist))*(1.-smoothstep(.91,1.32,seam));
    if(effect>.001&&above<1.05&&all(uvFoot>vec2f(0))&&all(uvFoot<vec2f(1))){
      // Reuse the three independent frequencies already in the terrain pass.
      var features=soilFeatures;
      if(!isLand){features=vec3f(noise(p.xz*3.13+p.y*.7),noise(p.xz*12.07+p.y*3.82),noise(p.xz*.71));}
      let grit=features.x;let flecks=.42*grit+.58*min(1.,features.y*select(1.,3.12,isLand));
      let edge=1.-smoothstep(.027,.38+grit*.32,max(seam,(above+.22*seam)*1.22));
      let stain=sat((.92-seam*1.27-above*2.27+.61*(flecks-.42))*.96)*effect;
      let moss=smoothstep(.24,.71,stain*.33+flecks*.94+features.z*.53-.51)*stain;
      let damp=(1.-smoothstep(.03,.48+.35*grit,seam+.89*above))*(.44+.56*flecks)*effect;
      let soilUV=(xz+vec2f(.48,-.71)*p.y/1.2)*.581;
      if(damp>.001){albedo=mix(albedo,textureSampleLevel(trail,sam,soilUV,0,clamp(log2(max(1.,dist*.69)),0.,6.)).rgb*vec3f(.51,.475,.349),damp*.42);}
      albedo=mix(albedo*(1.-.21*stain),vec3f(.043,.056,.013)*(.51+1.89*flecks),moss*.87);
      ao*=1.-(.31*edge+.24*exp2(-19.*max(seam,above*.86)))*effect;
      rough=mix(mix(rough,.71-.18*wet,damp),.79,moss);
      pool*=1.-stain;
    }
  }
 // Solve the signed UV Jacobian. Retain the handedness of mirrored islands.
 let dx=dpdx(p);let dy=dpdy(p);let du=dpdx(uv);let dv=dpdy(uv);
 let det=du.x*dv.y-du.y*dv.x;
 var tx=(dx*dv.y-dy*du.y)*sign(det);
 var ty=(dy*du.x-dx*dv.x)*sign(det);
 if(k==1||dot(tx,tx)<1e-19){tx=select(vec3f(1,0,0),vec3f(0,0,1),abs(n.x)>.96);ty=vec3f(0,0,-1);}
 let axis=normalize(cross(n,tx)+vec3f(1e-14));
 let tangent=cross(axis,n);let bitangent=axis*select(-1.,1.,dot(axis,ty)>0.);
 let geom=n;
 let nz=sqrt(max(.29,1.-dot(slope,slope)));
 n=normalize(n*nz+(slope.x*tangent+slope.y*bitangent)*normalPower*u.lamps[109].x*(1.-.9*pool));
 let submerged=smoothstep(.002,.22,-3.36-p.y);
 let tide=p.y+3.36;
 var wetRock=0.;
 if(tide>-.22&&tide<.74){wetRock=(1.-smoothstep(.048,.474+.26*noise(p.xz*2.56),tide))*(1.-submerged);}
 let shadeV=mix(vis(p,normalize(a.n)),1.,.012+.132*u.foot.w+.119*(1.-day));
 let dl=sat(dot(l,n));
 // Only exposed banks receive water bounce. Soft vertical falloff under bridges.
 let riverFill=(1.-smoothstep(-2.68,1.05,p.y))*smoothstep(16.,30.,p.x)*day*(1.-u.foot.w*.9);
 let gold=mix(vec3f(4.19,3.68,2.96),vec3f(4.3,2.13,1.04),u.lamps[109].z);
 let sunCol=mix(vec3f(.38,.58,.89),gold,day)*(1.-u.foot.w*.78)*(.07+.93*u.lamps[109].w);
 let variance=min(.11,.11*(dot(dpdx(n),dpdx(n))+dot(dpdy(n),dpdy(n))));
 rough=clamp(sqrt(rough*rough+variance),.12,.98);
 let occ=ao*select(.72+.28*n.y,.88+.12*n.y,leaf);
 
 let sidelight=dot(n-geom,normalize(vec3f(-.67,.50,.55)));
 let contour=clamp(1.+sidelight*(.66-.33*shadeV)*select(1.,.45,leaf),.57,1.48);
 let sampleP=p+n*select(.19,.052,leaf);
 let lattice=u.gridCenter.xyz;
 let gridUV=(sampleP-lattice)/vec3f(94,30,94)+vec3f(.5,.24,.5);
 let axisLight=textureSampleLevel(grid,clampSam,fieldUV(gridUV,.5),0.);
 let light=textureSampleLevel(grid,clampSam,fieldUV(gridUV,0.),0.);
 let fade=1.-smoothstep(.42,.5,max(abs(gridUV.x-.5),abs(gridUV.z-.5)));
 let aperture=dot(n,axisLight.xyz)*fade;
 let canopyOpen=mix(.46,light.a,fade);
 let access=sat(.291+1.073*canopyOpen+1.14*aperture+.156*sub);
 let enclosed=(1.-canopyOpen)*fade*(1.-shadeV);
 let occluded=enclosed*(1.-.6*sub);
 // Preserve cool skylight on upward faces while letting recesses fall into shadow.
 let sky=u.sky.rgb*mix(vec3f(.36,.34,.32),vec3f(.93,1.027,1.096),sat(.46+n.y*.54))*(.086+.969*access)*(1.-.42*occluded)
    +vec3f(.033,.039,.046)*u.sky.rgb*(1.-.52*n.y);
 let orient=clamp(1.+1.45*aperture,.17,2.04);
 let bounceFade=1.-smoothstep(13.,20.,length(u.foot.xyz-p));
 // Sun/sky bounce has an angular moment. Separate the isotropic lamp term
 // before applying it so moving limbs never invert the lantern falloff.
 let diffuseGI=max(vec3f(0.),light.rgb-vec3f(7.64,4.27,2.06)*axisLight.w*(1.35-.92*day));
 let lam=(diffuseGI*mix(1.,orient,.48+.52*bounceFade)*mix(1.12,select(1.37,1.68,k==8),day)
     +(light.rgb-diffuseGI)*(1.14-.84*smoothstep(.006,.1,axisLight.w)))*fade;
 let gapLight=(1.-shadeV)*(.31+.69*canopyOpen)*day*(1.-.82*wet)*fade;
 let skyFacing=sat(.47+.53*geom.y);
 let filtered=diffuseGI*mix(vec3f(1.08,.85,.59),vec3f(.72,1.01,.73),skyFacing)*gapLight*(.59+.74*orient)
     +vec3f(1.053,.946,.755)*diffuseGI*(1.-shadeV)*day*(1.-.68*wet)*(.13+.26*sat(-n.y))*fade;
 let amber=max(0.,lam.r-1.21*lam.b);
 let back=pow(sat(dot(v,-l)),4.);
 let lit=sunCol*shadeV*(dl+sub*(sat(-dot(n,l))*.64+(.078+.78*back)*(.56+.44*abs(dot(n,l))))) *select(1.,.69,leaf);
 var bounce=mix(vec3f(.018,.025,.039),vec3f(.115,.092,.059),day)*(.8-.46*n.y)*(1.-.59*wet)*(1.-.28*occluded);
 let rel=(p+n*.235-u.nearCenter.xyz)/vec3f(24,12,24);
 let nearFade=1.-smoothstep(.289,.495,max(abs(rel.x),max(abs(rel.y),abs(rel.z))));
 if(nearFade>.001&&!reflectedPass&&day>.01){
   let uvw=(clamp((rel+.5)*vec3f(64,32,64),vec3f(.5),vec3f(63.5,31.5,63.5))+vec3f(0,0,320))/vec3f(160,48,384);
   let fluxRGB=textureSampleLevel(grid,clampSam,uvw,0).rgb;
   let axis=textureSampleLevel(grid,clampSam,uvw+vec3f(.4,0,0),0).rgb;
   bounce+=fluxRGB*clamp(1.+1.61*dot(n,axis),.14,2.31)*nearFade*(1.18-.49*dl)*(.38+.62*ao)*day*(1.-.74*wet)*select(1.,1.25,k==8);
 }
 let damp=wet*select(.82,.24,leaf||k==8)*(1.-submerged);
 if(k!=1){rough=mix(rough,.39,damp);}
 if(k==23||k==4||k==1){
   rough=mix(rough,sqrt(.033+.077*(1.-ao)+variance),wetRock*.91);
   rough=mix(rough,.118+.07*u.foot.w,pool);
   rough=mix(rough,max(.74,rough),submerged);
 }
 albedo*=1.-.28*damp;
 let sp=pow(sat(dot(n,h)),mix(136.,6.,rough*rough));
 let treeGap=sat(.37+aperture*.51+.29*access);
 let softNight=vec3f(.032,.048,.061)*(.49+.51*treeGap)*(1.-day)*(.48+.52*ao)*(1.-.47*enclosed);
 var col=albedo*((sky+bounce+lam+filtered+softNight)*occ*contour+lit)+(.018+sheen*.115+damp*.044)*sunCol*sp*shadeV*(1.-submerged);
 if(k==4||k==23){
   // Porous wet band just above water. Under water the interface carries the highlights.
   let band=1.-smoothstep(.008,.29,p.y+3.36+.044*(a.c.x-.5));
   col*=mix(vec3f(1.065,1.044,1.083),vec3f(.70,.76,.804),band);
   col+=albedo*vec3f(.164,.136,.131)*(1.-band*.54)*day*ao;
   let nh=sat(dot(n,h));
   let filmLight=pow(nh,96.)*1.04+pow(nh,21.)*.137;
   // Water pools in the pores of the stone. Keep the light on its exposed facets.
   let film=max(wetRock,damp*.67*skyFacing)*(.26+.74*ao)*(.38+.62*sat(geom.y+.26));
   let specDir=reflect(-v,normalize(mix(n,geom,.27)));
   if(!reflectedPass&&film>.006){
     let horizon=pow(1.-sat(dot(n,v)),4.);
     col+=envLight(p,specDir,.18+.145*(1.-ao)+variance)*film*(.048+.34*horizon)*(.31+.69*canopyOpen);
   }
   col+=sunCol*shadeV*film*filmLight*.41+wetRock*sky*(.095+.26*pow(1.-sat(dot(geom,v)),3.));
 }
 col*=mix(vec3f(1.),vec3f(.78,.76,.695),smoothstep(-2.46,.93,p.y)*day);
  col+=riverFill*albedo*vec3f(.63,.698,.74)*(.25+.75*shadeV)*(1.-submerged);
 if(k==47){col+=albedo*vec3f(.44,.36,.27)*day;}
 let nvLit=sat(dot(n,v));let grazing=pow(1.-nvLit,4.);
 let r=reflect(-v,n);
 let skySpec=u.sky.rgb*(.17+.83*smoothstep(.02,.64,r.y))*(.018+.15*grazing);
 var poolBRDF=vec3f(0.);var poolBase=vec3f(0.);
 if(!leaf&&!reflectedPass&&dist<62.&&submerged<1.){
  let ab=textureSampleLevel(dfg,clampSam,vec2f(nvLit,rough),0).rg;
  let f0=mix(.036+.046*sheen,.021,pool);
  let probe=envLight(p,r,rough);
  if(k==20){
    let bronze=mix(vec3f(.04),albedo,sheen);
    col=col*(1.-.47*sheen)+ao*(probe*(bronze*ab.x+ab.y)*1.66+bronze*lam*.65+grazing*sky*.71);
  }
  if(pool>.01){
    let specOcc=sat(pow(nvLit+ao,exp2(-16.*rough-1.))-1.+ao);
    let wetFresnel=sat(f0*ab.x+ab.y)*(1.-(1.-smoothstep(.05,.46,nvLit))*sat(pool*.23+wet*.11));
    poolBase=probe;
    poolBRDF=vec3f(wetFresnel*specOcc)*mix(1.,sat(.53+canopyOpen*.88-.38*enclosed),rough*(1.-pool));
  }
  let amount=ao*mix(.22,.79,canopyOpen)*(1.-.89*pool)*(1.-smoothstep(42.,62.,dist));
  let gloss=highlight(n,v,l,h,rough,f0)*shadeV;
  col+=(probe*min(.31,f0*ab.x+ab.y)*amount+sunCol*gloss*.71*(1.-.68*pool))*select(1.,.37,k==8)*(1.-submerged);
 }
 if(leaf){
   // A thin backlit leaf transmits light from its reverse side. Use the original
  // blade normal here, before the crown normal has been bent skywards.
  let sheet=abs(dot(normalize(a.n),l));
  let thin=sat(.38+.43*sub+.19*ao);
  let crownHeight=smoothstep(2.7,9.,p.y);
  let sunRim=pow(sat(1.-abs(dot(normalize(a.n),v))),2.)*smoothstep(.23,.84,shadeV);
  col+=albedo*vec3f(.99,1.,.71)*crownHeight*(.082+1.69*sunRim)*day*(1.-.87*wet);
  let backlight=thin*(.56+.44*sheet)*smoothstep(.08,.63,shadeV);
  let scatter=back*backlight;
  let transfer=back*(.56+.44*sheet);
  let fibreTint=mix(vec3f(.78,.90,.60),vec3f(1.24,1.19,.66),sat(.39+dot(normalize(a.n),-l)*.61));
  col+=albedo*fibreTint*thin*(.19+1.06*backlight)*(.21+.79*access)*day*(1.-wet*.78);
  col+=albedo*sky*thin*(.51+.81*(1.-shadeV))*(.85+.15*day);
   let sunEdge=smoothstep(.22,.9,shadeV)*(.24+.76*canopyOpen);
   col+=albedo*(vec3f(.73,.82,.32)*(.08+.11*ao+1.89*scatter+.14*sunEdge)*day+sky*.61+lam*.54)*sub;
   col*=mix(vec3f(.722,.704,.651),vec3f(1.245,1.132,.972),sunEdge);
  col+=albedo*vec3f(.111,.17,.184)*(1.-day)*(.38+.62*access);
   let thinVeins=sub*smoothstep(.36,.59,sub);
   col+=albedo*vec3f(1.04,1.23,.71)*thinVeins*(sunCol*shadeV*(.087+.781*transfer)+diffuseGI*fade*.66+bounce*.47);
   col+=vec3f(.13,.19,.048)*scatter*sub*(.28+.82*albedo.g)*day*(1.-.75*wet);
 }
 if(k==14&&mat.tint.w>1.5){col+=albedo*(.071+.297*(1.-day))*(.61+.39*access);}
 if(!leaf&&k!=8){col+=skySpec*mix(.16,1.,1.-rough)*ao*(.47+.53*shadeV);}
 if(k==1){
   let opening=exp(-.522*distance(p,u.foot.xyz));
   let litFoot=normalize(u.foot.xyz+vec3f(.24,1.23,-.36)-p);
   let lowFill=dot(n-geom,litFoot);
   col+=albedo*vec3f(.58,.79,1.24)*opening*(.22+.54*lowFill)*(.3+.7*(1.-day));
   col+=vec3f(.335,.28,.19)*mix(vec3f(.34,.48,.59),vec3f(.84,.90,1.),day)*opening*(1.17-.17*day)*ao*ao*(.09+1.1*albedo.g*5.);
   let sheen=pow(sat(dot(n,normalize(v+normalize(vec3f(-.5,.74,.47))))),32.);
   let wetSky=vec3f(.021,.042,.057)*(1.-day)*smoothstep(.27,.74,a.c.r)*canopyOpen;
   col+=vec3f(.094,.129,.175)*ao*ao*wet*canopyOpen*sheen*(1.-day);
   col+=wetSky*ao*(.025+.099*sheen+.086*wet*pool);
   col+=ao*vec3f(.90,.94,1.)*(.011+.041*sheen+.049*wet*ao*opening)*(.30+.70*day)*(.64+.36*shadeV);
   col*=mix(vec3f(.91,1.01,1.105),vec3f(1.17,1.065,.89),day);
  }
 if(k==1||k==50){
   let shadeTint=mix(vec3f(.79,.92,.99),vec3f(.83,.876,.844),day);
   col*=mix(shadeTint,vec3f(1.),shadeV*.93);
   let rim=pow(1.-sat(dot(v,n)),2.);
   let smoothFace=ao*ao*(.36+.64*canopyOpen);
   let dappling=shadeV*(1.-wet)*day*smoothstep(.51,.88,a.c.r);
   // Diffuse return on the lifted, polished faces of pavers. Keep the recessed joints dark.
   col+=vec3f(.163,.143,.098)*ao*ao*ao*smoothstep(.63,.97,a.c.r*a.c.g)*day*(1.-shadeV)*(1.-wet)*(.46+.54*rim);
   col+=vec3f(.059,.049,.029)*dappling*smoothFace*(.5+.5*n.y);
   col+=smoothFace*(.09+.53*rim)*vec3f(.041,.053,.058)*(.26+wet*.63)*(1.-pool*.71)*(1.-submerged);
   col*=mix(vec3f(.87,.934,1.015),vec3f(1.),max(shadeV,1.-wet));
   let recess=(1.-smoothstep(.22,.82,ao))*(1.-shadeV);
   col*=1.-(.15+.21*wet)*recess;
   col*=1.-(1.-day)*(.232+.121*(1.-canopyOpen))*(1.-pool)*smoothstep(-2.9,-1.2,p.y);
   let cold=(1.-day)*(.47+.53*(1.-u.foot.w));
   let lampSpill=vec3f(.247,.073,.019)*smoothstep(.006,.32,amber)*ao;
   col+=cold*lampSpill*mix(.47,1.,wet);
   col+=vec3f(.037,.042,.046)*smoothFace*wet*wet*(1.-day)*rim*ao;
 }
 // Direct irradiance and wet specular response are evaluated per receiver.
 if(dist<105.&&(dist>27.||axisLight.w>.0001)){
   let tile=clamp(vec2i(floor((p.xz+vec2f(128,16))*.25)),vec2i(0),vec2i(63));
   let mask=bins[tile.x]&bins[64+tile.y];
   for(var chunk=0u;chunk<4u;chunk++){
     var bits=mask[chunk];
     while(bits!=0u){
       let index=firstTrailingBit(bits)+chunk*32u;bits&=bits-1u;
       let emitter=u.lamps[index];let ray=emitter.xyz-p;let r2=dot(ray,ray);
       if(r2>=17.){continue;}
       let ld=ray*inverseSqrt(max(r2,.0001));
       let att=1.-r2/17.;
       let cloth=mix(.32,1.,sat(dot(ld,n)));
       let scatter=highlight(n,v,ld,normalize(ld+v),sqrt(rough*rough+.066/(r2+.4)+min(.016,.13*variance)),.041);
       let pulse=.992+.019*sin(t*3.04+dot(emitter.xz,vec2f(.379,.291)));
       let strength=emitter.w*att*att*pulse*(1.-.72*day)/(r2+.33);
       col+=vec3f(1.,.406,.132)*strength*(albedo*(.104*ao+.81*cloth)+min(.47,scatter)*(1.85+1.11*damp))*(1.-smoothstep(84.,105.,dist));
     }
   }
 }
 if(!leaf && k!=8){
   col+=vec3f(1.,.53,.22)*min(2.4,amber)*(.012+.105*grazing)*(.33+.85*damp)*ao;
 }
 if(u.lamps[109].y>0.&&dist<22.){
   let origin=u.foot.xyz+vec3f(sin(u.forward.w),.96,cos(u.forward.w))*1.26;
   let toBlade=origin-p;let fall=sat(1.-dot(toBlade,toBlade)*.157);
   col+=vec3f(.085,.46,.73)*u.lamps[109].y*fall*fall*(albedo+.04)*(.3+sat(dot(n,toBlade)));
 }
 col+=albedo*vec3f(.68,.51,.39)*exp(-1.6*distance(p,u.foot.xyz+vec3f(0,1,0)));
 if(k==8){col=albedo*(vec3f(1.27,1.54,1.92)+vec3f(.65,.44,.19)*riverFill+sky*.94+lam*.49+lit*.50)+pow(1.-sat(dot(n,v)),3.)*vec3f(.055,.079,.146)+vec3f(.65,.29,.105)*max(0.,a.c.a);}
 if(k==8&&mat.opt.y>.5){let steel=textureSample(bump,clampSam,vec2f(dot(n,normalize(cross(u.forward.xyz,vec3f(0,1,0)))),n.y)*.48+.5).rgb;col+=steel*sheen*(.26+.53*day)*(.42+.58*shadeV);}
 if(k==8&&a.c.a<0.){
   let age=-a.c.a;
   let ash=dot(col,vec3f(.22,.69,.09))*vec3f(.34,.41,.46);
   let band=p.y-u.foot.y+.16*sin(9.*p.x+4.*p.z)-2.55*age;
   col=mix(col,ash,smoothstep(.0,.81,age)) +vec3f(.61,.32,.103)*exp(-36.*band*band)*sin(age*3.1416);
 }
 if(k==1||k==50){col*=mix(mix(vec3f(.84,.94,.95),vec3f(.73,.763,.79),day),vec3f(1.09,1.04,.98),shadeV);}
 if(pool>.01&&!reflectedPass){
  // Keep the same wet BRDF outside the local mirror. Do not switch
  // the whole receiver off when crossing a step, abutment or steep slope.
  let nv=sat(dot(v,n));
  let grazing=pow(1.-nv,3.);
  let exposedSky=mix(.39,.84,canopyOpen)*(.94-.28*grazing);
  let planeWeight=(1.-smoothstep(14.,31.,dist))*(1.-smoothstep(.05,.62,abs(p.y-u.env.w)));
  var skyReturn=poolBase*exposedSky;
  var splashFlash=vec3f(0.);
  if(planeWeight>.0001){
  let q=p.xz*1.31;
  var wave=ripples(q,t)+ripples(q.yx*1.52+3.7,t*.87).yx*.53;
  var stepSlope=vec2f(0.);
  if(distance(u.foot.xz,p.xz)<8.){
   for(var i=102;i<108;i++){
    let mark=u.lamps[i];let age=t-mark.z;
    if(age<0.||age>.85||mark.w>=0.){continue;}
    let offset=p.xz-mark.xy;let r=length(offset);
    let d=r-(.04+age*(1.43-.59*age))*(.84-.19*mark.w);
    let ring=sin(d*46.)*exp(-155.*d*d)*pow(1.-age/.85,1.6);
    stepSlope+=offset/(r+.03)*ring*(-mark.w);
   }
  }
  wave+=stepSlope*1.67;
  let shift=n.xz*(.039+.016*pool)+wave*.014*max(u.foot.w,.49);
  let uvp=(u.vp*vec4f(p,1)).xy/(u.vp*vec4f(p,1)).w*vec2f(.5,-.5)+.5+shift;
  let roughMip=clamp(rough*4.9+.23*sat(length(fwidth(shift))*170.),0.,3.);
  let mirrorSample=textureSampleLevel(refl,clampSam,uvp,roughMip);
  // Alpha is optical coverage, zero on the background. Limit only the
  // neutral sky, retaining narrow coloured lantern reflections.
  let edge=min(min(uvp.x,uvp.y),min(1.-uvp.x,1.-uvp.y));
  let reach=planeWeight*smoothstep(.0,.054,edge);
  let reflected=mirrorSample.rgb;
  let warm=smoothstep(.025,.22,reflected.r-reflected.b);
  let power=dot(reflected,vec3f(.2126,.7152,.0722));
  let filtered=reflected/(1.+(1.-warm)*max(0.,power-.112)*(1.55+1.71*grazing));
  let cloud=u.fog.rgb*vec3f(.48,.62,.74)*exposedSky;
  skyReturn=mix(skyReturn,filtered*1.13+cloud*(1.-mirrorSample.a),reach);
  splashFlash=vec3f(.43,.69,.81)*(.29+.71*u.sky.rgb)*(length(stepSlope)*.67+length(wave)*.116*u.foot.w)*reach;
  }
  let glint=smoothstep(.074,.43,skyReturn.r-skyReturn.b);
  let specular=skyReturn*(min(vec3f(.394),poolBRDF)+(.116+.186*glint)*ao);
  col=mix(col,col*(.84-.14*grazing)+specular+splashFlash,pool);
 }
 if(k==1||k==50){
   let foot=(p.xz-u.foot.xz)*vec2f(1.53,2.18);
   col*=1.-.87*exp(-dot(foot,foot))*sat(1.-u.foot.y+p.y);
 }
 if(p.y< -3.36 && k!=8){col*=mix(vec3f(1),vec3f(.664,.821,.88),sat((-3.36-p.y)*3.));} return vec4f(atmo(max(col,vec3f(0)),p,dist),1);
}


@group(3) @binding(3) var swell:texture_2d<f32>;
struct CreekOut{@builtin(position)pos:vec4f,@location(0)p:vec3f,@location(1)flow:vec4f,@location(2)bank:vec4f}
@group(3) @binding(2) var<storage,read> banks:array<vec4u>;
@vertex fn vsWater(v:In,@builtin(vertex_index) idx:u32)->CreekOut{
 let b=banks[idx-u32(mat.opt.w)];
 var p=(objs[v.id].m*vec4f(v.p.xyz,1.)).xyz;
 let sampleUV=(p.xz-vec2f(29.,40.8))/vec2f(24.,144.);
 let loc=clamp(vec2i(sampleUV*vec2f(256,1536)),vec2i(0),vec2i(255,1535));
 p.y+=.52*textureLoad(swell,loc,0).x;
 return CreekOut(u.vp*vec4f(p,1.),p,vec4f(unpack2x16float(b.x),unpack2x16float(b.y)),vec4f(unpack2x16float(b.z),unpack2x16float(b.w)));
}
fn cell(q:vec2f)->vec4f{return textureSample(base,sam,q);}
fn rotate(q:vec2f)->vec2f{return vec2f(.57*q.x-.822*q.y,.822*q.x+.57*q.y);}
override baseLevel:f32=0.;
@fragment fn river(a:CreekOut)->@location(0) vec4f{
 let p=a.p;let q=p.xz;let t=u.eye.w;let eye=u.eye.xyz;let v=normalize(eye-p);let rain=u.foot.w;
 let sz=vec2f(textureDimensions(scene));let uv=a.pos.xy/sz;
 let z=textureLoad(depth,vec2i(a.pos.xy),0);
 let h=max(0.,.08/(1.00019-z)-1./a.pos.w);
 let wake=sat(a.flow.z);let pool=a.flow.w;
 let sep=max(0.,a.bank.x);let shore=1.-smoothstep(.026,.735,sep);
 let shelf=1.-smoothstep(.026,.38,max(0.,a.bank.w));
 let sn=a.bank.yz/max(.04,length(a.bank.yz));let side=vec2f(-sn.y,sn.x);
 var current=-a.flow.xy;
 let pressure=sat(.94*pool+.36*sat(dot(current,sn)*2.3));
 let shear=dot(side,current);current+=shore*(.17*side*shear-.84*sn*dot(current,sn));
 let drift=cell(q*.087+vec2f(.041,.024)*u.climate.w).rg-.5;
 let eddy=cell(rotate(q)*.088+vec2f(-.016,.038)*u.climate.w).gb-.5;
 let disruption=.177+wake*.27+pool*.32;
 current+=drift*disruption-vec2f(.035,.019)*u.env.x*(1.-.68*shore);
 let metric=vec2f(.359,.283);
 let anchor=(q+.43*drift+.57*eddy+vec2f(0,.62)*u.climate.w)*metric;
 let shift=(current-vec2f(0,.62))*metric/.496;
 let phase=fract(u.climate.w*.496);let blend=.5+.5*cos(6.283185*phase);
 let fa=anchor+shift*(phase-.5);let fb=anchor+shift*(fract(phase+.5)-.5);
 let m=mix(cell(fa),cell(fb+.35),blend);let b=mix(cell(fa*2.77),cell(fb*2.77+.562),blend);
 let crossFlow=cell(rotate(q*.78+eddy*.18+drift*.25)+vec2f(-.265,.19)*u.climate.w).rg-.5;
 let cap=(m.rg-.5)+.46*(b.rg-.5)+vec2f(dot(crossFlow,vec2f(.57,.822)),dot(crossFlow,vec2f(-.822,.57)))*(.48+.83*wake);
 let packet=q+drift*.21+eddy*.31+.063*vec2f(sin(q.y*2.5+t*1.2),cos(q.x*1.9+t*.77));
 let k0=vec2f(3.74,9.68);let k1=vec2f(-8.37,5.41);
 let trains=normalize(k0)*sin(dot(packet,k0)+t*4.38)+normalize(k1)*.65*cos(dot(packet,k1)+t*3.72+drift.g);
 var slope=cap*(.113+.116*disruption)+trains*(.026+.034*wake)*(.91+eddy.x*.47);
 let slip=dot(packet,vec2f(3.21,7.68))+t*3.37;
 let bankPhase=sep*13.6-t*3.12+drift.r*5.+eddy.g*4.+1.4*sin(slip*.42);
 let jet=sin(bankPhase);let wash=exp(-2.73*sep)*smoothstep(.08,.78,pressure+abs(shear)*.21);
 slope+=wash*(sn*(jet*.074+.037*sin(1.58*bankPhase+t*2.91+dot(q,vec2f(2.8,-3.3))))+side*.048*cos(slip+bankPhase*.24));
 slope+=sn*(.009+.067*pool)*jet*exp(-3.*sep);
 let wave=textureSampleLevel(swell,clampSam,(q-vec2f(29.,40.8))/vec2f(24.,144.),0.);
 let pulse=length(wave.zw)*.46;
 let spray=smoothstep(.018,.145,abs(wave.y)+pulse)*(.25+.45*b.g);
 slope+=wave.zw*.91;
 if(rain>0.){slope+=.061*rain*(ripples(q*1.5,t)+.62*ripples(q.yx*2.04,t*1.3).yx);}
 let n=normalize(vec3f(slope.x,1,slope.y));let dist=distance(eye,p);
 let projected=vec2f(dot(vec2f(u.vp[0].x,u.vp[2].x),slope),-dot(vec2f(u.vp[0].y,u.vp[2].y),slope))*.60;
 let reach=smoothstep(.002,.136,h);
 var off=projected*min(h,1.05)*.045*reach/max(1.,.21/a.pos.w);
 off=clamp(off,vec2f(-.055),vec2f(.055));
 let nearZ=.08/(1.00019-textureLoad(depth,vec2i(clamp(uv+off,vec2f(0),vec2f(.9999))*sz),0))-1./a.pos.w;
 off*=smoothstep(.02,.22,nearZ)*(1.-smoothstep(.14,.64,abs(nearZ-h)));
 let raw=textureSampleLevel(scene,clampSam,uv+off,0).rgb;
 let straight=textureSampleLevel(scene,clampSam,uv,0).rgb;
 let bottom=mix(raw,straight,.12+.21*sat(length(fwidth(off))*318.));
 let path=min(h,max(.045,a.bank.w+.042)/max(.16,v.y));
 let trans=exp(-vec3f(1.04,.46,.398)*min(path,5.));
 let sunlit=vis(p,vec3f(0,1,0));let tint=mix(vec3f(.19,.31,.56),vec3f(1),u.sun.w)*(1.-.58*rain);
 let caustic=smoothstep(.39,.78,cell((q-v.xz*path*.59)*.31+vec2f(.016,.021)*t+drift*.052).a)*smoothstep(.08,.38,path)*(1.-smoothstep(.43,1.21,path))*sunlit*u.sun.w*(1.-rain*.96);
 let bed=bottom/(1.+.49*bottom);
 // Sediment scatter fills the sunlit water column. Fade at the shore, preserve sky reflection at grazing angles.
 let volumeLight=(.095+.905*sunlit)*u.sun.w*(1.-rain*.87)*smoothstep(.09,1.15,path);
 let skyWindow=smoothstep(.26,.79,1.-v.y)*(.83+.17*m.r);
 let clearSky=vec3f(.049,.081,.107)*skyWindow;
 let through=bed*trans*(1.+.072*caustic)+(1.-trans)*vec3f(.015,.072,.067)*(.52+.448*sunlit)*tint
             +(vec3f(.002,.009,.012)+clearSky)*volumeLight;
 let sheenBand=smoothstep(.12,.94,path)*(.035+.045*sunlit)*(1.-rain*.87);
 
 let planeUV=mirrorUV(p); // project via the reflected eye
 let band=min(planeUV,1.-planeUV);
 let margin=smoothstep(.001,.042,min(band.x,band.y));
 let mirrored=clamp(planeUV+projected*vec2f(.62,1.)*(.069+.021*rain)*margin,vec2f(.002),vec2f(.998));
 // Pre-filter the reflected HDR image before sampling it. Preserve subpixel highlights.
 let level=1.37+1.12*rain+smoothstep(.03,.23,length(fwidth(n)));
 let smoothMirror=textureSampleLevel(refl,clampSam,mirrored,min(3.,level)-baseLevel).rgb;
 let banks=margin*(1.-smoothstep(4.,10.,sep))*(1.-.67*rain);
 // Recover fine reflected silhouettes from the coverage-resolved first level.
 var c=smoothMirror;
 if(banks>.015){
   let crisp=textureSampleLevel(refl,clampSam,mirrored,1.-baseLevel).rgb;
   c=mix(smoothMirror,crisp,banks*.69*(1.-smoothstep(.02,.18,length(fwidth(n)))));
 }
 c=mix(vec3f(.075,.154,.179)*tint,c,(1.-smoothstep(31.,43.,dist))*margin);
 c*=mix(vec3f(.93,.975,1.),vec3f(.975),rain);
 c=c/(1.+max(0.,max(c.r,c.g)-.83)*.46);
 let haze=(1.-smoothstep(.095,.56,abs(v.y)))*(1.-smoothstep(.012,.19,c.r-c.b))*(.69+.31*rain);
 c*=mix(vec3f(1),mix(vec3f(.38,.62,.67),vec3f(.59,.79,.83),sunlit),haze);
 let fres=.0204+.9796*pow(1.-sat(dot(n,v)),5.)*(1.-.16*rain);
 var col=mix(through,c,min(.91-.08*rain,fres+.038+.019*rain+banks*(.039+.084*sat(dot(through-c,vec3f(.6,1.8,.6)))))*(1.-.24*haze))*(1.-.089*shore);
  // Soft, elongated surface highlights follow the existing surface normal and flow.
 let escape=smoothstep(.14,.94,path);
 // Intersecting flow trains are modulated by the free surface instead of
 // adding a constant periodic band to the colour of the submerged rocks.
 let crestLight=sat(.44+dot(trains,crossFlow)*.81+(.38+.45*eddy.x)*dot(trains,vec2f(.35,.49)));
 let sunRipple=smoothstep(.12,.86,sat(dot(n,v)*1.57+.28*m.g));
 col+=through*sheenBand*(1.-fres)+vec3f(.068,.103,.125)*escape*sunlit*tint*sunRipple*(.038+.78*smoothstep(.42,.62,m.g)+.28*crestLight)*smoothstep(.26,.80,1.-v.y);
 col*=mix(vec3f(1.),vec3f(.877,1.007,1.075),escape);
 let lip=clamp(wave.x*5.1,-.25,.48);
 let glint=pow(1.-max(0.,dot(n,v)),2.);
 let glimmer=smoothstep(.025,.26,path)*(.21+.79*sunlit)*(1.-.65*rain);
 col+=vec3f(.016,.033,.045)*glimmer*(.38+.62*u.sun.w)*(.4+glint)*(.47+.62*m.g);
 col+=lip*vec3f(.19,.32,.36)*tint*reach*(.58+.42*cell(q*.62+drift*.21).r);
 col*=1.-.38*max(0.,-lip);
 col=mix(col,bed*vec3f(.76,.92,.892),shelf*.34*(1.-fres));
 let strand=mix(cell(fa*vec2f(3.21,1.08)+cap*.071).a,cell(fb*vec2f(3.21,1.08)+cap*.071+.47).a,blend);
 let cells=mix(cell(fa*5.29+cap*.041).b,cell(fb*5.29+.393+cap*.041).b,blend);
 let fragments=smoothstep(.392,.66,.38*cells+.24*strand+.31*m.g+.19*b.g+.054*jet*pool);
 let churning=exp(-sep*5.9)*smoothstep(.13,.71,pressure)+.52*pool*pool+.58*smoothstep(.24,.91,wake)*strand;
 let foam=sat((churning*(.114+.886*fragments)*(.2+.8*cells)+wash*.31*fragments+abs(pulse)*1.21+spray*.48)*smoothstep(.009,.087,h)*(1.-smoothstep(19.,48.,dist)));
 col+=vec3f(.378,.33,.26)*pow(sat(dot(n,normalize(v+u.sun.xyz))),320.)*sunlit*u.sun.w*(1.-.81*rain);
 col=mix(col,vec3f(.471,.563,.548)*(.36+.76*sunlit)*tint+through*.24,min(.76,foam*.83));
 let wetEdge=smoothstep(.003,.123+.047*drift.x,h);
 // Shore receives a narrow sky sheen instead of a continuous bright rim.
 col+=vec3f(.021,.027,.029)*sunlit*tint*exp(-h*5.)*(.36+.64*b.g);
 col=mix(col,col*vec3f(.71,.81,.94)+vec3f(.006,.015,.017)*tint*(1.-.56*haze),rain*.84);
 return vec4f(mix(straight,atmo(col,p,dist),wetEdge),.55);
}
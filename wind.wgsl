struct Env{vp:mat4x4f,sun:mat4x4f,mirror:mat4x4f,eye:vec4f}
@group(0) @binding(0) var<uniform> u:Env;
struct V{@builtin(position)pos:vec4f,@location(0) col:vec4f}
@vertex fn vert(@location(0)p:vec3f,@location(1)c:vec4f)->V{var v:V;v.pos=u.vp*vec4f(p,1);v.col=c;return v;}
@fragment fn frag(v:V)->@location(0)vec4f{if(v.col.r<0.){
 let x=v.col.g*2.-1.;let h=v.col.b;let t=u.eye.w;
 let arch=h-.104*(1.-x*x)-.049*sin(5.8*x+3.9*t);
 let fade=(1.-smoothstep(.64,1.,abs(x)))*smoothstep(.01,.22,h)*(1.-smoothstep(.74,.985,arch));
 let vorticity=arch*9.-4.6*t+1.5*sin(2.82*x+1.3*t)+.53*cos(16.*arch+5.*x-t);
 let ribbon=pow(.5+.5*cos(vorticity),6.);
 let plumes=sin(7.*x+4.*arch-3.1*t)+.46*sin(11.*x-4.*arch+5.3*t);
 let veil=pow(.5+.5*sin(4.7*vorticity+plumes),10.)*smoothstep(.18,.77,ribbon);
 let spin=sin(arch*17.-t*7.+2.*x);
 let core=exp(-17.*abs(arch-.39-.16*sin(x*4.+t*2.)))*(.62+.38*spin);
 let crest=pow(.5+.5*sin(2.31*vorticity+1.34*x),18.);
 return vec4f((vec3f(.006,.041,.068)+vec3f(.03,.215,.38)*ribbon+vec3f(.125,.21,.25)*crest+vec3f(.24,.52,.55)*veil+vec3f(.049,.49,.64)*core)*fade*v.col.a,1.);
}
return vec4f(v.col.rgb*v.col.a,1);}
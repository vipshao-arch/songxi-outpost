struct Props {
 world:mat4x4f, tint:vec4f, st:vec4f, mask:vec4f,
 pulse:vec4f, spin:vec4f, spinM:vec4f, repeat:vec4f, repeatM:vec4f, gain:vec4f, flow:vec4f,
}
@group(0) @binding(0) var<uniform> vp:mat4x4f;
@group(0) @binding(1) var<uniform> fx:Props;
@group(1) @binding(0) var sam:sampler;
@group(1) @binding(1) var mainTex:texture_2d<f32>;
@group(1) @binding(2) var maskTex:texture_2d<f32>;
@group(1) @binding(3) var flowTex:texture_2d<f32>;
@group(1) @binding(4) var dissolveTex:texture_2d<f32>;
struct FOut{@builtin(position)pos:vec4f,@location(0)uv:vec4f,@location(1)c:vec4f}
fn advect(q:vec2f,st:vec4f,m:vec4f)->vec2f{
 let v=q-.5;
 return (vec2f(v.x*m.w-v.y*m.z,v.x*m.z+v.y*m.w)+.5)*st.xy+st.zw+fract(fx.pulse.y*2.*m.xy);
}
@vertex fn vert(@location(0)p:vec3f,@location(1)uv:vec2f,@location(2)c:vec4f)->FOut{
 var o:FOut;o.pos=vp*fx.world*vec4f(p,1);o.c=c*fx.tint*fx.gain.x;
 o.uv=vec4f(advect(uv,fx.st,fx.spin),advect(uv,fx.mask,fx.spinM));return o;
}
fn wrap(u:vec2f,r:vec2f)->vec2f{return mix(clamp(u,vec2f(.002),vec2f(.998)),fract(u),r);}
@fragment fn frag(v:FOut)->@location(0)vec4f{
 var q=v.uv.xy;
 if(fx.gain.w>.5){q+=fx.flow.x*(textureSample(flowTex,sam,v.uv.zw+fx.pulse.y*.26).rg-.5);}
 var c=textureSample(mainTex,sam,wrap(q,fx.repeat.xy))*v.c;
 if(fx.gain.z>.5){c.a*=textureSample(maskTex,sam,wrap(v.uv.zw,fx.repeatM.xy)).r;}
 if(fx.flow.y>.5){c.a*=smoothstep(fx.pulse.x-.14,fx.pulse.x+.04,textureSample(dissolveTex,sam,v.uv.zw).r);}
 let tint=min(c.rgb,vec3f(3.2))*vec3f(.94,1.28,1.51);
 return vec4f(mix(tint,vec3f(2.31,.461,.112)*dot(tint,vec3f(.24,.49,.27)),fx.pulse.w),clamp(1.16*c.a*fx.gain.y,0.,1.)*fx.pulse.z);
}
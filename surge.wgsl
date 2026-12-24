// Depth-dependent shallow water, fixed 60 Hz. R: height, G: velocity, BA: filtered gradient.
// Dry neighbours are a reflecting boundary. Flow vectors use Unity's downstream convention.
struct Input { strikes:array<vec4f,8> }
@group(0) @binding(0) var prior:texture_2d<f32>;
@group(0) @binding(1) var outMap:texture_storage_2d<rgba16float,write>;
@group(0) @binding(2) var bed:texture_2d<f32>;
@group(0) @binding(3) var linearClamp:sampler;
@group(0) @binding(4) var<uniform> imp:Input;
fn nearHeight(pos:vec2i,h:f32)->f32{
 let z=textureLoad(prior,pos,0).r;
 return select(h,z,textureLoad(bed,pos,0).w>.008);
}
@compute @workgroup_size(8,8) fn propagate(@builtin(global_invocation_id) id:vec3u){
 let i=vec2i(id.xy);let a=textureLoad(bed,i,0);
 if(a.w<=.008){textureStore(outMap,i,vec4f(0.));return;}
 let q=vec2f(i)+.5;
 let prev=textureSampleLevel(prior,linearClamp,(q-.115*a.xy)/vec2f(256.,1536.),0.);
 let p=q*.09375+vec2f(29.,40.8);
 let h=textureLoad(prior,i,0).x;
 let x=vec2i(1,0);let y=vec2i(0,1);
 let l=nearHeight(i-x,h);let r=nearHeight(i+x,h);let b=nearHeight(i-y,h);let t=nearHeight(i+y,h);
 let depth=smoothstep(.01,.54,a.w);
 var v=(prev.y+mix(.089,.263,depth)*(l+r+b+t-4.*h))*mix(.879,.969,smoothstep(.01,.27,a.z));
 for(var j=0;j<8;j++){
   let k=imp.strikes[j];if(k.w<.001){break;}
   let d=p-k.xy;let f=dot(d,d)/k.z;
   if(f<6.){v+=k.w*(1.-f)*exp(-f);}
 }
 let grad=mix(prev.zw,vec2f(l-r,b-t),.74);
 textureStore(outMap,i,vec4f(clamp((prev.x+v)*.998,-1.,1.),v,grad));
}
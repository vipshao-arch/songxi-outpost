var To=["\u5317","\u4E1C\u5317","\u4E1C","\u4E1C\u5357","\u5357","\u897F\u5357","\u897F","\u897F\u5317"],fi=b=>String(b).padStart(2,"0"),hs=b=>fi(Math.floor(b/60))+" : "+fi(b%60),Rd=[15.2,7.12,12.23,17.43,22.8,15.2],Id=["\u663C\u591C\u6D41\u8F6C","\u6E05\u6668","\u65E5\u4E2D","\u843D\u65E5","\u6708\u591C","\u659C\u9633"],Cd=["\u5929\u6C14\u6D41\u8F6C","\u653E\u6674","\u5C71\u5C9A","\u9635\u96E8","\u96E8\u540E"],kd=["\u5C71\u98CE","\u52B2\u98CE","\u9759\u98CE"],ln=b=>Math.min(1,Math.max(b,0)),Eo=b=>ln(b)**2*(3-2*ln(b)),Ll=b=>"Songxi.Zone01.Environment."+(b+1),ui=["\u65F6\u523B","\u663C\u591C\u5468\u671F","\u66DD\u5149","\u96E8\u91CF","\u96FE\u91CF","\u5730\u9762\u6E7F\u5EA6","\u5929\u6C14\u5468\u671F","\u57FA\u7840\u98CE\u529B","\u5439\u5411","\u9635\u98CE\u5E45\u5EA6","\u6C34\u6D41\u901F\u5EA6"].map((b,e)=>({name:b,y:[154,196,238,334,376,418,460,556,598,640,682][e],min:[0,30,-1.5,0,0,0,30,0,0,0,.2][e],max:[1439,900,1.5,1,1,1,900,2,359,1.5,2][e],step:[1,5,.05,.01,.01,.01,5,.01,1,.01,.05][e]}));function Ul(b,e){switch(b){case 0:return hs(Math.round(e));case 1:case 6:return e+" \u79D2";case 2:return(e>0?"+":"")+e.toFixed(2);case 8:return To[Math.round(e/45)%8]+" "+e+"\xB0";case 10:return e.toFixed(2)+"\xD7";default:return Math.round(e*100)+"%"}}var ls=class{constructor(){this.slot=0,this.reset(),this.saved=Array.from({length:6},(e,t)=>{try{return!!localStorage.getItem(Ll(t))}catch{return!1}})}reset(e=15.2,t=0,a=.12,i=.56){this.v=[e*60,180,0,t,a,i,180,.86,70,1,1],this.mode=this.weather=this.wind=this.phase=this.t=this.stream=0,this.film=ln(.96*t**.69+.48*i),this.water=ln(.907*t+.165*t*t+.48*ln((i-.59)/.41)),this.heading=20,this.velocity=[],this.saveAs=!1,this.note=""}get modes(){return[Id[this.mode]||"\u5B9A\u65F6",Cd[this.weather]||"\u81EA\u5B9A",kd[this.wind]||"\u81EA\u5B9A"]}get summary(){return hs(Math.floor(this.v[0]))+"     F7  "+this.modes.join("     F@  ").replace("@","8").replace("@","9")+"     F2  \u73AF\u5883\u8C03\u8282"}set(e,t){let{min:a,max:i,step:n}=ui[e];this.v[e]=+Math.max(a,Math.min(i,Math.round(t/n)*n)).toFixed(3),this.note="",e===0&&(this.mode=-1),e>=3&&e<=5&&(this.weather=-1,this.velocity.fill(0,3,6)),e===7&&(this.wind=-1)}cycle(e){e===0&&(this.mode=(this.mode+1)%6,this.start=this.v[0],this.blend=0),e===1&&(this.weather=(this.weather+1)%5,this.phase=0),e===2&&(this.wind=(this.wind+1)%3)}button(e){this.note="",e===1&&(this.mode=this.mode===0?-1:0),e===2&&(this.weather=this.weather===0?-1:0),e===3&&this.cycle(2),e===4&&(this.saveAs=!this.saveAs),e===5&&(this.saveAs=!1,this.select(this.slot)),e===6&&(this.reset(),this.tell("\u5DF2\u6062\u590D\u663C\u591C\u548C\u5929\u6C14\u6D41\u8F6C"))}tell(e){this.note=e,this.until=performance.now()+1800}select(e){this.slot=e;let t=Ll(e),a=fi(e+1);try{if(this.saveAs)return this.saveAs=!1,localStorage.setItem(t,JSON.stringify({values:this.v,timeAuto:this.mode===0,weatherAuto:this.weather===0,phase:this.phase,wind:this.wind})),this.saved[e]=!0,this.tell("\u5DF2\u4FDD\u5B58\u5230\u9884\u8BBE "+a);let i=JSON.parse(localStorage.getItem(t));if(!i)return this.tell("\u7A7A\u4F4D   \xB7   \u70B9\u4FDD\u5B58\u5230\uFF0C\u518D\u70B9\u76EE\u6807\u7F16\u53F7");if(!Array.isArray(i.values)||i.values.length!==11||!i.values.every(Number.isFinite)||!Number.isFinite(i.phase)||![-1,0,1,2].includes(i.wind))throw Error();i.values.forEach((n,s)=>this.set(s,n)),this.mode=i.timeAuto?0:-1,this.weather=i.weatherAuto?0:-1,this.phase=i.phase%180,this.wind=i.wind,this.tell("\u5DF2\u8F7D\u5165\u9884\u8BBE "+a)}catch{this.tell("\u9884\u8BBE\u4E0D\u53EF\u7528\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u672C\u5730\u5B58\u50A8")}}tick(e){let t=this.v,a=this.phase;this.t+=e,this.stream+=e*t[10];let i=(d,y,M,g,v=1)=>{let p=2*e/g,w=1/(1+p+.48*p*p+.235*p*p*p),_=Math.max(-v*g,Math.min(v*g,y-M)),E=((this.velocity[d]||0)+2/g*_)*e;return this.velocity[d]=((this.velocity[d]||0)-2/g*E)*w,y-_+(_+E)*w};if(this.mode||(t[0]=(t[0]+e*1440/t[1])%1440),this.mode>0){let d=(Rd[this.mode]*60-this.start+2160)%1440-720;this.blend+=e/(1.45+.015*Math.abs(d)/4),t[0]=(this.start+d*Eo(this.blend)+1440)%1440}let n=this.weather;n||(this.phase=a=(a+e*180/t[6])%180);let s=(d,y,M,g)=>Eo((a-d)/(y-d))*Eo((g-a)/(g-M));if(n>=0){let d=n===3?1:n===0?Math.max(s(11,26,47,64),.72*s(99,112,124,138)):0,y=n===2?1:n===3?.48:n===1?.035:.12+Math.max(.56*s(15,52,62,82),.85*s(93,119,130,156)),M=n===3?1:n===2?.66:n===1?.18:.56+Math.max(.44*s(13,32,59,98),.34*s(99,119,136,168));t[3]=i(3,t[3],d,1.26),t[4]=i(4,t[4],y,2.07),t[5]=i(5,t[5],M,M>t[5]?2.56:5.2)}let c=ln(.96*t[3]**.69+.48*t[5]),u=ln(.907*t[3]+.165*t[3]**2+.48*ln((t[5]-.59)/.41));this.film+=(c-this.film)*(1-Math.exp(-e/(c>this.film?.93:6.8))),this.water+=(u-this.water)*(1-Math.exp(-e/(u>this.water?2.44:12.32)));let h=90-t[8]+57.296*t[9]*(.34*Math.sin(this.t*.114)+.23*Math.sin(this.t*.248+1.9)+(this.wind<0?0:t[3]*.24));this.heading=i(8,this.heading,this.heading+((h-this.heading+5400+180)%360-180),.68,96),this.wind>=0&&(t[7]=i(7,t[7],[.86+.57*t[3]-.21*t[4]+t[9]*.17*Math.sin(.39*this.t),1.76,0][this.wind],.72,1.55))}};var Ol=[[0,0,0],[0,213.6,80.39999999999999],[-52.8,14.399999999999999,85.2],[-7.26,13.607999999999999,99.24],[36,.432,106.8],[2.616,3.0119999999999996,12.96],[-1.488,.49199999999999994,12.9],[2.592,1.788,5.04],[39.6,-2.7432,107.244],[1.884,1.8239999999999998,103.116],[5.412,1.6440000000000001,15.672],[29.22,-1.0572,117.612],[-28.02,1.3128,98.52],[-1.224,2.6039999999999996,109.848],[-1.8239999999999998,.9432,109.608],[.156,2.784,84.36],[1.32,5.232,108.75599999999999],[38.58,2.124,115.092],[38.016,3.2039999999999997,112.52399999999999],[-1.2,4.296,174],[-.264,3.468,119.844],[52.559999999999995,-.66,114.18],[29.16,-.732,64.44],[-13.08,2.688,118.8],[0,5.808,102.84],[16.139999999999997,1.9799999999999998,113.75999999999999],[57.599999999999994,-.24,118.8],[2.856,1.884,104.28],[-2.6039999999999996,1.8239999999999998,103.68],[3.876,2.076,119.904],[10.5,2.7479999999999998,109.38000000000001],[-10.415999999999999,2.028,106.572],[7.571999999999999,2.796,120.94800000000001],[-3.7319999999999998,1.8479999999999999,119.36399999999999],[23.544,5.4959999999999996,206.988],[20.628,7.884,126.32399999999998]],zl=[[0,0,0],[0,0,115.19999999999999],[3.5999999999999996,1.2,115.19999999999999],[7.199999999999999,2.496,120],[42,-1.68,115.19999999999999],[5.688,5.556,16.188],[0,.22799999999999998,19.2],[8.112,.9839999999999999,8.196],[43.199999999999996,-3.1319999999999997,113.196],[5.712,1.8239999999999998,108],[6.5280000000000005,1.9919999999999998,16.727999999999998],[30.924,-1.6320000000000001,120.49199999999999],[-25.104000000000003,1.788,103.28399999999999],[12,5.0352,115.19999999999999],[.84,.168,115.19999999999999],[0,5.832,90.48],[-9.216,2.784,102.6],[31.668,-2.208,117.624],[41.124,-3.2640000000000002,107.172],[12.719999999999999,3.948,180.936],[7.116,2.5559999999999996,107.72399999999999],[47.136,-2.1024,115.52399999999999],[34.8,-2.28,62.4],[-20.4,1.464,122.39999999999999],[10.799999999999999,1.68,116.39999999999999],[21.36,1.8719999999999999,108.24],[69.6,1.2,120],[6.5760000000000005,1.2,108],[-6.48,1.2,108],[7.74,.78,123.6],[15.888,4.044,98.592],[-15.347999999999999,2.328,98.508],[15.491999999999999,3.168,131.964],[-7.776,.9839999999999999,123.6],[18.552,5.412,219.6],[-8.52,4.644,109.692]],Ro=["","\u5168\u533A\u9E1F\u77B0","\u897F\u5761\u89C6\u91CE","\u8425\u9662\u5165\u53E3","\u4E1C\u5CB8\u6865\u5934","\u6A90\u4E0B\u6597\u62F1","\u6E7F\u77F3\u53E4\u9053","\u6797\u4E0B\u6839\u77F3","\u6865\u4E0B\u56DE\u6D41","\u8425\u5899\u85E4\u8513","\u6731\u67F1\u6F06\u75D5","\u6797\u7F18\u65B0\u53F6","\u9752\u82D4\u7816\u5899","\u671B\u7BAD\u697C","\u6821\u573A\u77F3\u523B","\u8425\u95E8\u724C\u533E","\u53A9\u820D\u6728\u5792","\u6865\u5934\u6750\u8D28","\u6EAA\u77F3\u6C34\u5149","\u5317\u5173\u54E8\u5854","\u6B66\u5907\u8425\u623F","\u6865\u4E1C\u77F3\u69DB","\u6EAA\u6865\u897F\u5CB8","\u5C04\u5703","\u5357\u95E8\u7EB5\u89C8","\u5175\u5668\u67B6","\u4E1C\u5CB8\u5C71\u811A","\u8F8E\u91CD\u8F66","\u5357\u95E8\u62D2\u9A6C","\u5317\u4FA7\u77F3\u5792","\u4E1C\u5357\u9F13\u4EAD","\u897F\u53A9","\u53CC\u5C42\u9A7F\u820D","\u8349\u6599\u69FD","\u5317\u5173\u504F\u95E8","\u897F\u5CAD"];var Io=[],Co=new Map;function ko(b,e){let t=b+e;if(Co.has(t))return Co.get(t);let a=document.createElement("canvas"),i=b===6?416:128;a.width=a.height=i;let n=a.getContext("2d");if(!Io[b]){let v=function(l,x,A){return A=Math.max(0,Math.min(1,A)),A*A*(3-2*A)},p=function([l,x],A,T=1){l=l*u+i/2,x=i/2-x*u,A*=u;for(let D=Math.max(0,Math.floor(x-A-1));D<Math.min(i,x+A+2);D++)for(let B=Math.max(0,Math.floor(l-A-1));B<Math.min(i,l+A+2);B++){let H=255*T*Math.min(1,A+.52-Math.hypot(l-B,x-D));H>c[D*i+B]&&(c[D*i+B]=H)}},_=function(l,x,A,T,D,B,H,Y=.14){for(let le=0;le<=212;le++){let Q=le/212,$=1-Q;p([l*$*$+2*A*Q*$+D*Q*Q,x*$*$+2*T*Q*$+B*Q*Q],H*$+Y*Q)}},E=function(l,x,A,T,D){_(l,x,(l+A)/2,(x+T)/2,A,T,D,D)},P=function(l,x,A,T){for(let D=0;D<=420;D++)p(w(l+(x-l)*D/420,A),T)},c=Io[b]=new Uint8ClampedArray(i*i),u=i*.01,{sin:h,cos:d,abs:y,max:M,PI:g}=Math,w=(l,x)=>[d(l)*x,h(l)*x];if(b==7||b==8)for(let l=0;l<i;l++)for(let x=0;x<i;x++){let A=x/i,T=y(l*2/i-1),D=b==7?(1-v(0,1,A))*(1-v(0,1,M(0,T*1.7-.7))):1-v(0,1,A);c[l*i+x]=Math.floor(D*255)}else if(b==6){for(let l=0;l<85;l++)for(let x=0;x<710;x++){let A=x/710,T=-1.79+A*(5.28+.74*h(l*9.14))+.16*h(l*52),D=43+2.62*h(812.43*l)+1.3*h(49*l)*(1-A)+.42*h(7*T);p(w(T,D),.22+.27*d(l)*d(l),(.19+.68*y(h(l*139)))*(1-.64*A))}for(let l=0;l<69;l++)p(w(l*.07-1.3,44+4.21*h(l*51)),.19+.48*y(d(l)),.77)}else if(b==5){P(.39,2.75,44,1.1),P(3.54,5.89,44,1.1);for(let l=0;l<3;l++){let x=l*2.094;for(let A=0;A<180;A++){let T=A/180;p(w(x+2.97*T,4+32*T),.41+3.71*h(T*g))}}}else if(b==0)_(-26,29,15,5,33,-34,5),_(-27,18,6,1,23,-28,1.55),E(-30,11,-14,34,2),E(-24,23,-38,34,2.8),_(-35,1,4,6,32,32,2.4);else if(b==1)_(-31,29,-7,9,37,-34,4.8),_(-35,10,-11,0,14,-24,2.5),_(-7,29,16,6,38,-12,2.2),E(20,-21,35,-34,1),E(37,-34,31,-19,2);else if(b==2){for(let l=0;l<3;l++){let x=-25+l*18;_(x,30,x+28,-5,x+4,-35,4.1)}_(-35,2,-5,-14,35,0,2),_(-36,16,-2,1,34,12,1.7)}else if(b==3)_(-35,-23,14,-19,36,-1,3),_(36,-1,12,18,-27,34,3.2),_(9,0,-9,-12,-35,-9,3),_(9,0,-5,12,-32,18,3),E(-13,2,-34,3,1.3);else if(b==4)E(0,-36,0,32,2.5),_(0,-36,14,-5,1,11,3),_(-24,15,0,28,24,15,2.6),_(-29,-17,-51,17,1,30,3),_(27,25,51,-7,12,-22,3);else if(b==9){E(-23,-31,23,-31,3),E(-23,31,23,31,3);for(let l=-1;l<=1;l+=2)_(18*l,-28,19*l,-16,0,0,2.8,2),_(0,0,19*l,16,19*l,29,2,2.8);E(-11,23,11,23,2),E(-9,-17,9,-17,3)}else for(let l=-1;l<=1;l+=2)E(0,-36,36*l,0,2),E(0,36,36*l,0,2),E(5*l,-14,5*l,14,2.4),E(14*l,-5,14*l,5,2.4)}let s=n.createImageData(i,i);for(let c=0;c<i*i;c++)s.data[4*c+3]=Io[b][c];return n.putImageData(s,0,0),n.globalCompositeOperation="source-in",n.fillStyle=e,n.fillRect(0,0,i,i),Co.set(t,a),a}var Bl=["\u4E9A\u7D22","\u6C38\u6069","\u963F\u5361\u4E3D","\u614E","\u52AB","\u827E\u745E\u8389\u5A05","\u674E\u9752","\u8D75\u4FE1","\u6613","\u5B59\u609F\u7A7A"],Pd=["\u8FDE\u65A9","\u65A9\u94A2\u95EA","\u98CE\u5899","\u8E0F\u524D\u65A9","\u72C2\u98CE\u7EDD\u606F\u65A9"],jl=[3,7,9,10,11,0,-1],Gl=[[149,739],[318,765],[304,627],[188,531],[70,568],[465,786],[453,636]],Je="#faf6e0",Se="#fccd83",xt="#96ead0",dt="#a6b8b5",ma="#ff6638",Ca="#0a1418e0",wt="#c0a16475",Ba="#08121300",ds="#051014f6",jn=(b,e,t)=>Math.max(e,Math.min(b,t)),Po=b=>(b%360+540)%360-180,No=Math.PI/180;function Vl({hero:b,guards:e,ground:t,chests:a,exits:i,loot:n,play:s,clear:c,climate:u,cmd:h,get:d}){let y=document.querySelector("#overlay"),M=y.getContext("2d"),g=new Image,v=new Image;g.src="seal.png",v.src="goods.png";let p=[],w=["\u9A7F\u888B","\u677E\u8102","\u6E21\u53E3\u8D27\u7269","\u5FA1\u53A9\u91D1\u5370","\u5BC6\u672D","\u5317\u5173","\u4E1C\u6E21","\u5B88\u5370\u76D1\u519B"],_=[60,140,120,320,200],E=()=>p.reduce((k,U)=>k+_[U],0),P=()=>p.reduce((k,U)=>_[k]<=_[U]?k:U),l="",x=!0,A=matchMedia("(pointer:coarse)").matches||new URLSearchParams(location.search).has("touch"),T=0,D=0,B=-1,H=!1,Y=[],le=[],Q=[-99,-99],$=1,ne=0,te=1600,q=800,ye=0,Ee=0,Pe=!0,We=120,se,Le,Ae,Be=0,Mt=()=>parseFloat(getComputedStyle(y).paddingLeft)||0;function St(){ha(),le=[],Pe=!0}function Ve(k){l=l===k?"":k,St(),u.saveAs=!1,u.note="",document.pointerLockElement&&document.exitPointerLock()}let At=k=>k===0?!e[4].hp:k===1?p.includes(3):k===4&&n.has(4),Qe=()=>B<0?-1:B===4?4:B===3&&!n.has(2)?2:e[4].hp?7:p.includes(3)?B===3?6:5:3;function ta(k){return k===3&&e[4].hp?"\u5148\u51FB\u8D25\u5B88\u5370\u76D1\u519B":k>=5&&!p.includes(3)?e[4].hp?"\u5148\u51FB\u8D25\u5B88\u5370\u76D1\u519B":"\u53D6\u56DE\u5FA1\u53A9\u91D1\u5370\u540E\u64A4\u79BB":k===6&&!n.has(2)?"\u4E1C\u6E21\u9700\u8981\u6E21\u724C":k<5&&p.length===3&&_[k]<=_[P()]?"\u80CC\u5305\u5DF2\u6EE1\uFF0C\u73B0\u6709\u7269\u8D44\u4EF7\u503C\u66F4\u9AD8":""}function Mn(k){if(At(k))return;let U=k===4?4:k===3&&!n.has(2)?2:-1;if(k!==B&&U>=0&&ta(U)){h("note","\u65E0\u6CD5\u66FF\u6362\u66F4\u9AD8\u4EF7\u503C\u7269\u8D44"),Ve("");return}B=B===k?-1:k,H=B>=0,Ve("")}function xe(k,U,O,F,X){M.fillStyle=X,M.fillRect(k,U,O,F)}function bt(k,U,O,F,X,ae){let he=M.createLinearGradient(0,U,0,U+F);he.addColorStop(0,X),he.addColorStop(1,ae),xe(k,U,O,F,he)}function we(k,U,O,F,X,ae=Je,he="center",ge=!1){let ie=U+(he==="center"?F/2:he==="right"?F:0),fe=O+1.139*X;M.font=X+"px "+(ge?'"STXingkai","KaiTi","STKaiti","SimSun",serif':'"Microsoft YaHei","PingFang SC",sans-serif'),M.textAlign=he,M.fillStyle="#000a",M.fillText(k,ie+1,fe+1,F),M.fillStyle=ae,M.fillText(k,ie,fe,F)}let be=(k,U,O,F,X=Je,ae=470)=>we(k,U,O,ae,F,X,"left"),nt=(k,U,O,F,X,ae=Je,he="center")=>we(k,U,O,F,X,ae,he,!0);function ot(k,U,O,F,X){M.drawImage(ko(k,X),U-F/2,O-F/2,F,F)}function zt(k,U,O,F,X=!1){M.save(),M.translate(k+(X?O:0),U),M.scale(X?-1:1,1),M.drawImage(ko(7,"#061013db"),0,0,O,F),M.restore()}function qe(k,U,O,F){M.save(),M.translate(k,U),M.rotate(Math.PI/4),xe(-O/2,-O/2,O,O,F),M.restore()}function Te(k,U,O,F=7){qe(k,U,1.6*F,O),qe(k,U,F,Ca),qe(k,U,.43*F,O)}function Dt(k,U,O,F){if(!v.naturalWidth)return;let X=v.naturalWidth/3,ae=v.naturalHeight/2;M.drawImage(v,(k%3+.008)*X,(Math.floor(k/3)+.008)*ae,X*.984,ae*.984,U-F/2,O-F/2,F,F)}function Xe(k,U,O,F,X,ae="",he=!1){return le.push({x:k,y:U,w:O,h:F,action:X,title:ae,round:he}),Q[0]>=k&&Q[0]<=k+O&&Q[1]>=U&&Q[1]<=U+F}function la(k,U,O,F,X,ae,he=!1,ge=21){let ie=Xe(U,O,F,X,ae,k);xe(U,O,F,X,he||ie?Se:"#c8af7a80"),bt(U+1,O+1,F-2,X-2,he?"#d2aa67":ie?"#38423a":"#132124f0",he?Se:Ca),we(k,U,O+X/2-ge*.74,F,ge,he?"#19120b":Je)}function ki(k,U,O,F,X,ae,he,ge){xe(k-2,U-2,O+4,F+4,"#020a0cd9"),xe(k,U,O,F,"#54352d"),xe(k,U,O*ae,F,"#deac77"),xe(k,U,O*X,F,he);for(let ie=1;ie<ge;ie++)xe(k+O*ie/ge,U,1,F,"#0005")}let Jn=k=>{T=(k+10)%10,D=T?performance.now()+1800:0,Pe=!0};function _n(){let k=450+innerHeight/(2*$),U=900-k,O=q-652,F=k-163,X="#f1cb86",ae="#fff1cf";bt(0,U,te,162,"#030708bd",Ba),zt(-12,U-8,396,128),ot(6,65,U+58,59,X),nt("\u58F9",41,U+34,48,27,ae),nt("\u677E\u6EAA\u524D\u54E8",111,U+24,226,38,ae,"left"),be("\u5FA1\u9A6C\u76D1   /   \u5916\u5C71\u9053",115,U+76,15,X),we(A?"\u8F7B\u89E6\u9009\u62E9\u884C\u8005    \xB7    \u62D6\u52A8\u8F6C\u8EAB":"\u62D6\u52A8\u65CB\u8F6C\u89D2\u8272     \xB7     \u53F3\u952E\u590D\u4F4D",te-444,U+36,395,16,Je,"right"),bt(0,k-317,te,176,Ba,"#050b0ced"),zt(O-42,k-247,353,89),bt(0,k-141,te,141,Ca,ds),xe(O,F,1304,1,wt),Te(O,F,X,4),Te(O+1304,F,X,4),nt("\u4E9A\u7D22",O,F-69,242,44,ae,"left"),xe(O+104,F-43,1,21,wt),be("\u75BE\u98CE\u5251\u8C6A",O+123,F-47,19,X),se.notice>0?we(se.text,O+534,F-47,465,22,X,"right"):Ae<D?(M.globalAlpha=jn((D-Ae)/250,0,1),we(Bl[T]+"   \xB7   \u656C\u8BF7\u671F\u5F85",O+534,F-47,465,22,X,"right"),M.globalAlpha=1):we(A?"\u8F7B\u89E6\u9875\u7B7E\u67E5\u770B":"A    /    D     \u6D4F\u89C8\u884C\u8005",O+652,F-42,350,16,Je,"right"),Bl.forEach((fe,Me)=>{let Oe=O+101*Me,He=k-141,qa=Xe(Oe,He,94,104,()=>Jn(Me),fe),Zn=Ae<D&&Me===T,Tr=Zn||!Me?X:qa?Se:"#948c7358",Qn=Zn?ae:qa?X:"#a8b5acd1";xe(Oe,He,94,104,Tr);let An=Me?1:2;xe(Oe+An,He+An,94-An*2,104-An*2,ds),Me?(bt(Oe+1,He+1,92,74,Zn?"#614523b0":"#323e3a71",Ba),ot(6,Oe+47,He+38,62,"#cab88530"),nt(fe[0],Oe,He+18,94,32,Qn),ot(9,Oe+82,He+13,15,Tr)):(g.naturalWidth&&M.drawImage(g,Oe+2,He+2,90,73),bt(Oe+2,He+39,90,37,Ba,"#24190fb0"),bt(Oe+2,He+66,90,36,"#5c391b2a","#795324ed"),Te(Oe+47,He-2,X)),we(fe,Oe,He+73,94,17,Me?Qn:ae)});let he=O+1042,ge=k-132,ie=Xe(he,ge,262,65,()=>h("start"),"\u8FDB\u5165\u677E\u6EAA");xe(he-4,ge-4,270,73,wt),xe(he-3,ge-3,268,71,ds),bt(he,ge,262,65,ie?ae:X,ie?X:"#ce9d52"),Te(he+21,ge+32,Ca,5),Te(he+241,ge+32,Ca,5),nt("\u8FDB\u5165\u677E\u6EAA",he,ge+7,262,31,ds),we(A?"\u8F7B\u89E6\u51FA\u53D1":"ENTER   \u51FA\u53D1       ESC   \u9000\u51FA",he,ge+77,262,15)}function Pi(){let k=l==="pack",U=n.has(2);if(xe(0,-500,te,1900,"#030809bf"),xe(q-461,76,922,707,"#0a1517f9"),bt(q-461,76,922,166,"#223130e6",Ba),xe(q-461,76,922,2,Se),xe(q-461,781,922,1,wt),la("\u968F\u8EAB\u884C\u56CA   B",q-438,101,187,70,()=>{k||Ve("pack")},k,24),la("\u524D\u54E8\u4EFB\u52A1   J",q-241,101,187,70,()=>{k&&Ve("job")},!k,24),we(k?"\u5DF2\u643A\u5E26   "+p.length+" / 3     \xB7     \u4EF7\u503C   "+E():"\u593A\u5370    /    "+Le,q+49,116,355,24,Se,"right"),k){xe(q-413,215,826,1,wt);for(let O=0;O<3;O++){let F=q+278*(O-1),X=p[O],ae=X===3?Se:X===2?xt:Je,he=X!=null;if(xe(F-129,256,258,330,he?Se:"#6e948c54"),xe(F-128,257,256,328,"#0b1617"),bt(F-126,259,252,231,he?"#45462e9e":"#1e313066",Ba),be("0"+(O+1),F-106,270,18,he?Se:dt),!he){qe(F,395,60,wt),qe(F,395,58,Ca),Te(F,395,wt,6),we("\u7A7A \u4F4D",F-120,484,240,20,dt);continue}ot(6,F,370,209,ae+"19"),Dt(X,F,367,169),we(w[X],F-122,456,244,26,ae),xe(F-85,510,170,1,wt),Te(F,510,Se,4),we("\u4EF7\u503C   "+_[X],F-125,526,250,20,ae)}U&&Dt(5,q-213,623,60),we(p.length?p.includes(3)?"\u5DF2\u83B7\u5FA1\u53A9\u91D1\u5370\uFF0C\u53EF\u524D\u5F80\u5317\u5173\u64A4\u79BB":U?"\u5DF2\u53D6\u5F97\u4E1C\u6E21\u6E21\u724C":"\u641C\u53D6\u7269\u8D44\u53EF\u56DE\u590D\u6C14\u8840":"\u5C1A\u672A\u641C\u53D6\u7269\u8D44",q-400,607,800,20,xt),xe(q-413,669,826,1,wt),we("\u884C\u56CA\u88C5\u6EE1\u540E\uFF0C\u4EF7\u503C\u66F4\u9AD8\u7684\u65B0\u7269\u8D44\u4F1A\u66FF\u6362\u4EF7\u503C\u6700\u4F4E\u7684\u4E00\u4EF6\u3002",q-420,705,840,19,dt)}else{let O=["\u51FB\u8D25\u6821\u573A\u76D1\u519B\uFF0C\u89E3\u9664\u91D1\u5370\u5C01\u9501","\u51FB\u8D25\u76D1\u519B\u540E\uFF0C\u641C\u53D6\u56DB\u53F7\u7BB1\u7684\u5FA1\u53A9\u91D1\u5370","\u643A\u5FA1\u53A9\u91D1\u5370\u51FA\u5317\u5173\uFF0C\u5B88\u4F4F 4 \u79D2",U?"\u643A\u5FA1\u53A9\u91D1\u5370\u548C\u6E21\u724C\u64A4\u79BB\uFF0C\u5B88\u4F4F 2 \u79D2":"\u4ECE\u4E1C\u6EAA\u4E09\u53F7\u7BB1\u53D6\u6E21\u724C\uFF0C\u518D\u643A\u91D1\u5370\u6E21\u6CB3","\u641C\u53D6\u5317\u5854\u9644\u8FD1\u4E94\u53F7\u7BB1\u7684\u5BC6\u672D"];["\u65A9\u5C06","\u593A\u5370","\u5317\u5173","\u4E1C\u6E21","\u5BC6\u672D"].forEach((F,X)=>{let ae=224+87*X,he=At(X),ge=B===X;ge&&bt(q-413,ae-3,826,85,"#634b2069",Ba),xe(q-413,ae-4,826,1,wt),Te(q-390,ae+37,he?xt:ge?Se:dt,10),nt(F,q-354,ae+11,119,29,he?xt:Je,"left"),X&&Dt(X===4?4:X===3?5:3,q-249,ae+38,56),be(O[X],q-203,ae+21,20,he?xt:Je,442),he?we(X===4&&!p.includes(4)?"\u5DF2\u641C\u53D6":"\u5DF2\u5B8C\u6210",q+247,ae+20,164,21,xt):la(ge?"\u53D6\u6D88\u8FFD\u8E2A":"\u8FFD\u8E2A",q+247,ae+11,164,65,()=>Mn(X),ge)}),xe(q-413,655,826,1,wt),be(B<0?"\u9009\u62E9\u4E00\u9879\u76EE\u6807\u540E\uFF0C\u5730\u9762\u4F1A\u663E\u793A\u884C\u8FDB\u65B9\u5411\u3002":"\u518D\u6B21\u70B9\u51FB\u53EF\u53D6\u6D88\u8FFD\u8E2A\uFF0C\u7F3A\u5C11\u51ED\u8BC1\u65F6\u5148\u6307\u5411\u83B7\u53D6\u5730\u70B9\u3002",q-407,708,19,dt),B>=0&&la("\u5730\u9762\u8DEF\u5F15   "+(H?"\u5F00":"\u5173"),q+211,689,204,67,()=>{H=!H})}}function Sr(){xe(0,-500,te,1900,"#05090ae3");let k=q-471,U=102,O=ie=>k+(ie+72)*3.7,F=ie=>U+(192-ie)*3.7;nt("\u677E\u6EAA\u524D\u54E8",k,29,176,38,Je,"left"),xe(k,98,942,1,Se),xe(k,817,942,1,Se),be("\u4E0A\u5317\u4E0B\u5357     \xB7     \u8303\u56F4  144 \xD7 192 m",k+608,50,17,dt),xe(k,U,533,711,"#192a2d");for(let ie=0;ie<24;ie++)for(let fe=0;fe<24;fe++){let Me=t((6*fe-69)*1.2,(ie*8+4)*1.2)/1.2;Me>1&&xe(k+fe*22.2,U+(23-ie)*29.6,22.7,30,"rgba(156,150,79,"+Me*.031+")")}for(let ie=0;ie<=6;ie++)xe(k+ie*88.8,U,1,711,"#ffffff0e");for(let ie=0;ie<=8;ie++)xe(k,U+ie*88.8,533,1,"#ffffff0e");function X(ie,fe,Me){M.strokeStyle=Me,M.lineWidth=fe,M.beginPath();for(let[Oe,He]of ie)M.lineTo(O(Oe),F(He));M.stroke()}X(Array.from({length:38},(ie,fe)=>[34+2.7*Math.sin((39+fe*3)*.075),39+fe*3]),24,"#215c66");for(let ie of[[[0,2],[0,190]],[[0,27],[-23,42],[-44,60],[-45,96],[-43,124],[-28,147],[0,167]],[[0,27],[24,52],[47,52],[48,96],[49,133],[22,133],[0,167]],[[-45,96],[48,96]],[[49,133],[66,133]],[[-28,147],[13,147]]])X(ie,6,"#8f8a6e");for(let ie of[52,96,133])X([[27,ie],[41,ie]],12,"#bf9e6b");for(let ie of[-1,1])for(let fe of[-1,1])X([[6*fe,96+19*ie],[20*fe,96+19*ie],[20*fe,96+ie*4]],6,ma);i.forEach((ie,fe)=>Te(O(ie.x/1.2),F(ie.z/1.2),!fe||n.has(2)?xt:dt,11)),[[10,96],[9,152]].forEach(([ie,fe],Me)=>{if(e[5+Me]?.hp){for(let Oe=-28;Oe<=28;Oe+=3){let He=(se.faces[Me]+Oe)*No;X([[ie,fe],[ie+20*Math.sin(He),fe+20*Math.cos(He)]],2.5,"#ff401255")}xe(O(ie)-5,F(fe)-5,10,10,ma)}}),X(Y,2.5,Je),a.forEach((ie,fe)=>{let Me=O(ie.x/1.2),Oe=F(ie.z/1.2);qe(Me,Oe,20,Ca),we(fe+1,Me-16,Oe-12,32,16,n.has(fe)?dt:Se)}),be("\u5317\u5173",k+285,U+24,16,xt),be("\u4E1C\u6E21",k+447,U+231,16,n.has(2)?xt:dt),be("\u677E\u810A",k+42,U+310,17),be("\u519B\u8425",k+190,U+302,17),be("\u6EAA\u9053",k+443,U+290,17);let ae=b.x/1.2,he=b.z/1.2;Te(O(ae),F(he),Je,10),X([[ae,he],[ae+6.48*Math.sin(se.yaw),he+6.48*Math.cos(se.yaw)]],4,Je);let ge=k+586;be("\u643A\u5E26\u7269\u8D44     "+p.length+" / 3       \u4EF7\u503C "+E(),ge,107,21),_.forEach((ie,fe)=>{let Me=166+40*fe;be(fe+1+"    "+w[fe],ge,Me,18,n.has(fe)?dt:Se),be(ie,ge+170,Me,18),be(p.includes(fe)?"\u643A\u5E26\u4E2D":n.has(fe)?"\u5DF2\u820D\u5F03":"\u672A\u641C\u53D6",ge+270,Me,16,p.includes(fe)?xt:dt)}),be("\u641C\u53D6\u7269\u8D44\u56DE\u590D 25 \u6C14\u8840\uFF0C\u91D1\u5370\u5728 4 \u53F7\u7BB1\u3002",ge,374,16,dt),xe(ge,425,355,1,dt),be("\u5317\u5173     4 \u79D2     \u643A\u5E26\u5FA1\u53A9\u91D1\u5370",ge,448,19,xt),be("\u4E1C\u6E21     2 \u79D2     "+(n.has(2)?"\u5DF2\u53D6\u5F97\u6E21\u724C":"\u9700\u5148\u641C\u53D6 3 \u53F7\u8D27\u7269"),ge,493,19,n.has(2)?xt:Se),be("\u7EA2\u6247\u533A\u4E3A\u5854\u54E8\u89C6\u91CE\uFF0C\u8B66\u6212\u6EE1\u683C\u4F1A\u62DB\u6765\u652F\u63F4\u3002",ge,566,16,ma),be("\u8DF3\u4E0A\u5854\u53F0\u51FB\u8D25\u5178\u7C3F\uFF0C\u53EF\u89E3\u9664\u8BE5\u5854\u8B66\u6212\u3002",ge,601,16),be("\u767D\u7EBF\u8BB0\u5F55\u884C\u8D70\u8F68\u8FF9\uFF0C\u767D\u6807\u77ED\u7EBF\u6307\u5411\u955C\u5934\u524D\u65B9\u3002",ge,667,16,dt),be("\u5269\u4F59  "+Le+"     \u770B\u56FE\u65F6\u6682\u505C\u8BA1\u65F6",ge,736,19),we(u.summary+"          Tab   /   M      \u6536\u8D77\u5730\u56FE",0,840,te,17,Se)}function Ni(){let k=te-444,U=u.modes;xe(k-4,25,426,854,"#0507077d"),xe(k,29,418,846,"#091618f3"),xe(k,29,418,2,Se),xe(k,873,418,1,wt),nt("\u6EAA\u5C71\u6C14\u8C61",k+21,37,201,32,Je,"left"),we("\u5B9E\u65F6\u9884\u89C8   \xB7   \u8BA1\u65F6\u6682\u505C",k+164,55,166,14,dt);let O=[[337,47,60,33],[242,97,154,34],[242,277,154,34],[242,499,154,34],[22,790,108,41],[139,790,108,41],[256,790,140,41]];["\u5173\u95ED","F7    "+(u.mode?"\u56FA\u5B9A\u65F6\u523B":"\u663C\u591C\u6D41\u8F6C"),"F8    "+U[1],"F9    "+U[2],u.saveAs?"\u53D6\u6D88\u4FDD\u5B58":"\u4FDD\u5B58\u5230","\u91CD\u65B0\u8F7D\u5165","\u6062\u590D\u9ED8\u8BA4"].forEach((F,X)=>{let[ae,he,ge,ie]=O[X],fe=Xe(k+ae,he,ge,ie,()=>X?u.button(X):Ve(""),F),Me=[!1,!u.mode,!u.weather,u.wind!==2,u.saveAs][X];X>0&&X<=3&&(xe(k+22,he-11,374,1,wt),Te(k+29,he+ie/2,Se,4),be(["\u65F6\u8FB0\u4E0E\u5149\u7167","\u6C14\u5019\u4E0E\u5730\u8868","\u98CE\u5411\u4E0E\u6EAA\u6D41"][X-1],k+46,he+3,18,Se)),xe(k+ae,he,ge,ie,fe?"#39463a":Me?"#133935":"#182728"),xe(k+ae,he+ie-1,ge,1,fe?Se:wt),we(F,k+ae,he+ie/2-12,ge,16,Me?xt:fe?Se:Je)}),ui.forEach(({name:F,min:X,max:ae,y:he},ge)=>{let ie=u.v[ge],fe=Xe(k+110,he-20,208,40,"slider"+ge,F),Me=fe?Se:xt,Oe=195*jn((ie-X)/(ae-X),0,1);fe&&xe(k+12,he-20,394,40,"#5e7d6e22"),be(F,k+23,he-13,17),xe(k+116,he-3,195,6,"#34494a"),xe(k+116,he-3,Oe,6,Me),xe(k+116+Oe-(fe?7:5.5),he-(fe?12:9.5),fe?14:11,fe?24:19,Me),we(Ul(ge,ie),k+315,he-12,80,16,Me,"right")}),xe(k+22,708,374,1,wt),be(u.saveAs?"\u8BF7\u9009\u62E9\u4FDD\u5B58\u4F4D\u7F6E   \xB7   \u5DF2\u6709\u9884\u8BBE\u5C06\u88AB\u8986\u76D6":"\u672C\u673A\u9884\u8BBE   \xB7   \u70B9\u7F16\u53F7\u5207\u6362",k+22,711,15,u.saveAs?Se:dt);for(let F=0;F<6;F++){let X=k+22+F*63,ae=F===u.slot,he=u.saved[F],ge=Xe(X,739,58,37,()=>u.select(F),"\u9884\u8BBE "+fi(F+1))?Je:ae||u.saveAs?Se:he?xt:dt;xe(X,739,58,37,ae?"#473a24":"#17292b"),xe(X,774,58,2,ae?ge:wt),we(fi(F+1),X,744,he?45:58,17,ge),he&&Te(X+44,757,ge,3.4)}we(u.note&&Ae<u.until?u.note:"\u62D6\u52A8\u8C03\u8282    \xB7    \u6EDA\u8F6E\u5FAE\u8C03    \xB7    F2 / Esc \u6536\u8D77",k,839,418,15,dt)}function Ar(){let k=!se.finish;xe(0,-500,te,1900,"#04080ccc"),ot(6,q,369,446,"#c9ad6b2b"),ot(5,q,148,58,Se),we("\u677E \u6EAA \u524D \u54E8     /     01",0,196,te,20,Se),nt(k?"\u6682\u65F6\u4F11\u6574":se.ending,0,255,te,46,k?Je:se.won?xt:ma),we("\u643A\u5E26   "+(p.length?p.map(U=>w[U]).join("   \xB7   "):"\u7A7A"),0,377,te,19),we((k?"\u5F53\u524D\u4EF7\u503C  "+E():"\u6210\u529F\u5E26\u51FA  "+(se.won?E():0))+"       \u8DEF\u7A0B  "+Math.round(se.metres)+" m       \u7528\u65F6  "+Math.round(se.elapsed)+" \u79D2       \u6700\u9AD8\u8B66\u6212  "+Math.round(se.peak)+"%",0,442,te,21),k&&(we(u.summary,0,506,te,17),A&&Xe(q-380,480,760,87,()=>Ve("env"),"\u6C14\u8C61")),["\u7EE7\u7EED   Esc","\u91CD\u5F00   R","\u6362\u89D2\u8272   C","\u9000\u51FA   Q"].forEach((U,O)=>{(O||k)&&la(U,q-412+O*211,590,192,72,()=>O?h(["","reset","hall","exit"][O]):Ve(""),O===1)})}function Wa(){let k=se.hp>36?xt:ma;if(A){la("\u8131\u56F0",te-139-Ee,171,106,55,()=>h("recover"),!1,18),["\u5730\u56FE","\u80CC\u5305","\u4EFB\u52A1","\u6682\u505C"].forEach((F,X)=>la(F,te-380+89*X-Ee,98,82,60,()=>Ve(["map","pack","job","pause"][X])));let U=198+ye,O=694;ot(6,U,O,255,"#d1bd94b0"),qe(U,O,136,"#02060742"),Xe(U-172,O-172,344,344,"stick","\u6447\u6746",!0),U+=87*se.stick.x,O-=87*se.stick.z,ot(6,U,O,91,Je),Te(U,O,Se,23),we(se.stick.length()>.79?"\u75BE\u8DD1":"\u79FB\u52A8",134+ye,821,128,20),nt("\u4E9A\u7D22",51+ye,196,158,26,Je,"left"),we(se.hp+" / 120",183+ye,205,148,19,Je,"right"),ki(51+ye,246,280,9,se.hp/120,We/120,k,6)}else{zt(-15,722,488,190),zt(te-512,731,524,178,!0);let U=Math.min(239,te*.203);ot(6,78,810,84,"#dcb877bf"),ot(5,78,810,53,Je),nt("\u4E9A\u7D22",132,760,174,28,Je,"left"),we(se.hp+"  /  120",132,775,U,15,Je,"right"),ki(132,805,U,8,se.hp/120,We/120,k,6),Te(129,809,Se,3.7),Te(134+U,809,Se,3.7);for(let O=0;O<2;O++)xe(132+(U+5)*O*.5,820,(U-5)*.5,3,O<se.charge?Se:"#f2d19647");se.elapsed<22&&be("\u7A7A\u683C  \u8DF3\u8DC3    \xB7    Shift  \u75BE\u8DD1    \xB7    E  \u4EA4\u4E92",132,836,14)}for(let U=0;U<(A?7:5);U++){let O=A?te-Ee-Gl[U][0]:te-77-(4-U)*83,F=A?Gl[U][1]:802,X=U?56:83,ae=jl[U],he=U>0&&U<5?se.cool[ae]:0,ge=se.lock&&(se.action===ae||!U&&se.action<7||U===1&&se.action===8),ie=U===1&&se.charge===2||U===4&&se.airborne||U===6&&(se.door||se.near>=0),fe=he>0||U===4&&!se.airborne,Me=fe?dt:ie||ge?xt:Se,Oe=U===5?"\u8DF3\u8DC3":U===6?se.door?"\u5F00\u5173\u95E8":"\u957F\u6309\u4EA4\u4E92":U===1&&se.charge===2?"\u65CB\u98CE":Pd[U];if(A){let He=U?62:88;Xe(O-He,F-He,He*2,He*2,"skill"+U,Oe,!0),qe(O,F,X*1.39,"#060e0fae"),ot(6,O,F,X*2.19,Me),he>0?we(he.toFixed(1),O-X,F-18,X*2,24):U<5?ot(U,O,F,U?62:92,fe?dt:Je):nt(U===5?"\u8DC3":se.door?"\u95E8":se.near>=5?"\u64A4":"\u53D6",O-X,F-25,X*2,34,Me),U&&we(Oe,O-77,F+47,154,17)}else ot(6,O,F,ge?74:67,Me),qe(O,F,40,"#050b0bde"),he>0?(we(he.toFixed(1),O-31,F-14,62,18),xe(O-19,F+19,38*(1-he/[1,1.05,4.8,1.55,5][U]),2,Se)):ot(U,O,F,41,fe?dt:ie||ge?xt:Je),we(["\u5DE6\u952E","Q","\u53F3\u952E","F","R"][U],O-39,F-62,78,15,Me),(ie||ge)&&Te(O,F+31,Me,3.7),we(Oe,O-43,F+38,86,15,fe?dt:Je)}}function ft(){if(se.observer){we(u.summary,0,847,te,17,Se),we("F3   "+Ro[se.observer]+"     /     Esc   \u56DE\u5230\u89D2\u8272     \xB7     \u8BA1\u65F6\u6682\u505C",0,806,te,19),A&&la("\u8FD4\u56DE",te-135-Ee,26,104,69,()=>h("observe",0));return}bt(0,-ne/$,te,102,"#05080a87",Ba),zt(-10,-16,403,194),zt(te-254,-10,260,116,!0),ot(6,57+ye,51,49,Se),nt("\u58F9",37+ye,31,40,22),nt("\u677E\u6EAA\u524D\u54E8",94+ye,23,194,32,Je,"left"),xe(40+ye,83,206,1,wt),Te(40+ye,83,Se,3.7);for(let F=0;F<3;F++)qe(49+ye+F*20,106,10,F<p.length?Se:wt),qe(49+ye+F*20,106,7,F<p.length?Se:Ca);be("\u7269\u8D44  "+p.length+"/3    \xB7    "+E()+(n.has(2)?"    \u6E21\u724C":""),110+ye,93,16),ot(9,te-155-Ee,49,32,se.elapsed<325?Se:ma),we(Le.replaceAll(" ",""),te-145-Ee,23,114,29,se.elapsed<325?Je:ma),Xe(te-195-Ee,13,190,70,()=>Ve("env"),"\u6C14\u8C61"),!A&&se.elapsed<35&&we("B \u80CC\u5305    J \u4EFB\u52A1    G \u8DEF\u5F15    Tab \u5730\u56FE    F10 \u89E6\u63A7",te-478,74,436,14,Je,"right");let k=se.yaw/No;for(let F=-10;F<=10;F++){let X=Math.round(k/5)+F,ae=Po(X*5-k),he=X%3?3:7;M.globalAlpha=jn((51-Math.abs(ae))/27,0,1),xe(q+ae*4.65,58-he,1,he,"#ffeabfab")}To.forEach((F,X)=>{let ae=Po(45*X-k);Math.abs(ae)>52||(M.globalAlpha=jn((52-Math.abs(ae))/15,0,1),we(F,q+ae*4.65-45,17,90,18,X?Je:Se))}),M.globalAlpha=1,Te(q,63,Se,4);let U=Qe();if(U>=0){let F=U===7?e[4].pos:U<5?a[U]:i[U-5],X=Po(Math.atan2(F.x-b.x,F.z-b.z)/No-k),ae=Math.hypot(F.x-b.x,F.z-b.z),he={7:"\u51FB\u8D25\u76D1\u519B",3:"\u53D6\u56DE\u91D1\u5370",4:"\u641C\u53D6\u5BC6\u672D",2:"\u53D6\u5F97\u6E21\u724C",5:"\u5317\u5173\u64A4\u79BB",6:"\u4E1C\u6E21\u64A4\u79BB"}[U];if(Te(49+ye,141,Se,6),be(he+"     "+Math.ceil(ae)+" m",72+ye,127,17,Se),Te(q+jn(X,-68,68)*4.65,65,Se,5),ae<27&&se.near!==U){let ge=se.project(F.x,F.y+(U>=5?4.3:2.14),F.z);if(ge&&ge.x>.06&&ge.x<.94&&ge.y>.12&&ge.y<.84){let ie=ge.x*te,fe=(ge.y*innerHeight-ne)/$;Te(ie,fe,Se),we(w[U]+"   "+Math.ceil(ae)+" m",ie-100,fe-42,200,16,Se)}}if(H&&ae>2.1)for(let ge=1;ge<=6;ge++){let ie=1.15+ge*.83;if(ie>=ae)break;let fe=b.x+(F.x-b.x)*ie/ae,Me=b.z+(F.z-b.z)*ie/ae,Oe=Math.max(t(fe,Me),-3.36)+.1,He=se.project(fe,Oe,Me),qa=se.project(fe+(F.x-b.x)*.35/ae,Oe,Me+(F.z-b.z)*.35/ae);!He||!qa||He.y>.85||(M.save(),M.translate(He.x*te,(He.y*innerHeight-ne)/$),M.rotate(Math.atan2((qa.y-He.y)*innerHeight,(qa.x-He.x)*innerWidth)),M.globalAlpha=.45+.42*Math.cos(ge*1.1-Ae*.005),M.lineWidth=3,M.strokeStyle=Se,M.beginPath(),M.moveTo(-6,-10),M.lineTo(2,0),M.lineTo(-6,10),M.stroke(),M.restore())}}Wa();let O=e[4];if(O.hp>0&&(O.memory||O.order)&&b.distanceTo(O.pos)<20){let F=Math.min(446,te*.36);bt(q-F*.65,121,F*1.3,71,"#050808ba",Ba),we("\u5FA1 \u9A6C \u76D1 \u519B   \xB7   "+(O.hp*2<=O.max?"\u7834\u9635":"\u5B88\u5370"),q-F/2,124,F,22),ki(q-F/2,161,F,7,O.hp/O.max,O.hp/O.max,ma,8),O.order&&(xe(q-145,179,290,39,Ca),we(O.wrath?"\u4E09\u91CD\u843D\u5370    \u8FDC\u79BB\u843D\u5370":"\u9707\u5730    \u8DF3\u8DC3\u8EB2\u907F",q-145,182,290,21,Se),xe(q-145,217,290*jn(1-O.order.t/1.13,0,1),3,ma))}if(se.alarm>0&&(we((se.seen?"\u54E8\u5854\u8B66\u6212":"\u8B66\u6212\u4E0B\u964D")+"    "+Math.ceil(se.alarm)+"%",q-160,86,320,16,se.seen?ma:Je),xe(q-87,117,174,3,Ca),xe(q-87,117,se.alarm*1.74,3,ma)),se.door||se.near>=0){let F=se.near,X=se.door?"":ta(F);if(xe(q-193,673,386,54,"#050c0ce3"),Te(q-193,700,Se,4),Te(q+193,700,Se,4),X)we(X,q-191,685,382,18,Se);else{let ae=se.door?(se.door.open?"\u5173\u95E8":"\u5F00\u95E8")+"  \xB7  "+se.door.name:"\u957F\u6309   "+w[F]+(F>=5?"\u64A4\u79BB":"   "+_[F]+(p.length<3?"":"    \u66FF\u6362"+w[P()]));xe(q-147,688,30,27,"#252923"),we(A?se.door?"\u95E8":"\u53D6":"E",q-147,688,30,17,Se),we(ae,q-116,684,278,18)}xe(q-192,726,384,1,wt),xe(q-192,725,384*se.hold,3,F<5?Se:xt),A||Xe(q-193,673,386,54,"skill6","\u4EA4\u4E92")}else se.notice>0&&we(se.text,0,705,te,18,Se)}function Kn(k=!1){if(Ae=performance.now(),se=d(),se.finish&&l!=="end"&&(l="end",St()),!k&&!Pe&&(l&&l!=="env"&&l!=="hall"||Ae-Be<(l?32:15)))return;let U=Math.min(devicePixelRatio||1,2),O=innerHeight,F=innerWidth;if((y.width!==Math.round(F*U)||y.height!==Math.round(O*U))&&(y.width=Math.round(F*U),y.height=Math.round(O*U)),$=Math.min(O/900,F/(l==="hall"?1420:1120)),ne=(O-900*$)/2,te=F/$,q=te/2,k||Pe){let ae=getComputedStyle(document.documentElement);ye=(parseFloat(ae.getPropertyValue("--left"))||0)/$,Ee=(parseFloat(ae.getPropertyValue("--right"))||0)/$}le=[],M.setTransform(U*$,0,0,U*$,0,U*ne),M.clearRect(-1,-ne/$-1,te+2,O/$+2);let X=Math.ceil(Math.max(0,360-se.elapsed));Le=hs(X),We=Math.max(se.hp,We-Math.min(50,Ae-Be)*.026),Be=Ae,Pe=!1,l==="hall"?_n():l==="env"?Ni():l==="pause"||l==="end"?Ar():l?(l==="map"?Sr():Pi(),la("\u6536\u8D77",te-135-Ee,26,104,69,()=>Ve(""))):x&&ft()}let wn=new Map;function Er(k){return[k.clientX/$,(k.clientY-ne)/$]}function Sn(k){let U=k.pointerId,O=wn.get(U);O&&(wn.delete(U),O.type==="stick"&&h("move",[0,0]),O.type==="skill6"&&h("use",!1),(O.type==="skill0"||O.type==="mouse")&&(h("sword",!1),O.type==="mouse"&&O.travel<6&&k.type==="pointerup"&&Ae-O.at<180&&h("act",O.bt===2?9:3)))}function ha(){wn.clear(),c(),Pe=!0}function Yn(k,U=!1){let[O,F]=Q=Er(k),X=k.pointerId;if(U){k.pointerType==="touch"&&!A&&(A=!0,Kn(!0)),y.setPointerCapture(X);let ie=le.find(Me=>Me.round?Math.hypot(O-Me.x-Me.w/2,F-Me.y-Me.h/2)<Me.w/2:O>=Me.x&&O<=Me.x+Me.w&&F>=Me.y&&F<=Me.y+Me.h);if(Pe=!0,typeof ie?.action=="function"){ie.action(),Kn(!0);return}if(l==="hall"&&k.button===2){h("spin",null);return}let fe=ie?.action||(l==="hall"?"spin":l?"":A?"pan":"mouse");if(!fe)return;wn.set(X,{type:fe,x:O,y:F,travel:0,bt:k.button,at:performance.now()}),fe==="skill6"?h("use",!0):fe==="skill0"?(h("act",3),h("sword",!0)):fe.startsWith("skill")&&h("act",jl[+fe.slice(5)]),fe==="mouse"&&k.button===0&&h("sword",!0)}let ae=wn.get(X);if(!ae){l&&(Pe=!0);return}let he=O-ae.x,ge=F-ae.y;if(ae.x=O,ae.y=F,ae.travel+=Math.abs(he)+Math.abs(ge),ae.type==="stick"){let ie=O-198-ye,fe=694-F,Me=Math.max(102,Math.hypot(ie,fe));h("move",[ie/Me,fe/Me])}if(ae.type==="spin"&&h("spin",-he*.007),(ae.type==="pan"||ae.type==="mouse"&&ae.travel>2)&&(ae.type==="mouse"&&h("sword",!1),h("pan",[he,ge])),ae.type.startsWith("slider")){let ie=+ae.type.slice(6),fe=ui[ie];u.set(ie,fe.min+jn((O-te+328)/195,0,1)*(fe.max-fe.min)),Pe=!0}}y.onpointerdown=k=>Yn(k,!0),y.onpointermove=k=>Yn(k),y.onpointerup=y.onpointercancel=y.onlostpointercapture=Sn,y.oncontextmenu=k=>k.preventDefault(),y.onwheel=k=>{if(k.preventDefault(),!l)h("zoom",k.deltaY);else if(l==="env"){let[U,O]=Er(k),F=ui.findIndex(X=>Math.abs(O-X.y)<20);F>=0&&U>te-425&&U<te-45&&u.set(F,u.v[F]-Math.sign(k.deltaY)*ui[F].step)}},window.addEventListener("resize",()=>Pe=!0);function Na(k){if(Pe=!0,k==="F10")return A=!A,x=!0,ha(),!0;if(l==="hall")return/^Digit/.test(k)&&Jn((+k.slice(-1)+9)%10),["KeyD","ArrowRight"].includes(k)&&Jn(T+1),["KeyA","ArrowLeft"].includes(k)&&Jn(T-1),k==="Enter"&&h("start"),k==="Escape"&&h("exit"),!0;if(l==="pause"||l==="end")return k==="Escape"&&l==="pause"&&Ve(""),k==="KeyC"&&h("hall"),(k==="KeyR"||k==="Enter"&&l==="end")&&h("reset"),k==="KeyQ"&&h("exit"),k==="F2"&&l==="pause"&&Ve("env"),!0;if(k==="Escape")return!l&&d().observer?h("observe",0):Ve(l?"":"pause"),!0;if(k==="F2")return Ve("env"),!0;if(["F7","F8","F9"].includes(k))return u.cycle(+k.slice(1)-7),h("note",u.modes.join("   \xB7   ")),!0;if(l==="env")return!0;if(k==="F1")return x=!x,!0;if(k==="F3")return Ve(""),h("observe",(d().observer+1)%Ro.length),!0;let U={KeyB:"pack",KeyJ:"job",KeyM:"map",Tab:"map"}[k];return U?(Ve(U),!0):k==="KeyG"?(B>=0&&(H=!H),h("note",B<0?"\u8BF7\u5728\u4EFB\u52A1\u63CF\u8FF0\u4E2D\u9009\u62E9\u8FFD\u8E2A\u76EE\u6807":H?"\u5DF2\u5F00\u542F\u5730\u9762\u8DEF\u5F15":"\u5DF2\u6536\u8D77\u8DEF\u5F15"),!0):k==="KeyT"&&!l?(h("recover"),!0):!!l||!!d().observer}return{names:w,bag:p,total:E,reason:ta,key:Na,draw:Kn,open:Ve,resetPointers:ha,get page(){return l},get pad(){return A},get paused(){return!!l},get tracking(){return B},get guide(){return H},get buttons(){return le},reset(){B=-1,H=!1,p.length=0,Y=[],T=D=0,We=120,l="",x=!0,ha()},record(){let k=b.x/1.2,U=b.z/1.2,O=Y.at(-1);(!O||Math.hypot(k-O[0],U-O[1])>=1.2)&&Y.push([k,U]),At(B)&&(B=-1,H=!1)},take(k){let U=k===2?"\u3000\u83B7\u5F97\u6E21\u724C":"";if(p.length>=3){let O=P();p.splice(p.indexOf(O),1),U+="\u3000\u66FF\u6362"+w[O]}return n.add(k),p.push(k),"\u53D6\u5F97 "+w[k]+"\u3000+"+_[k]+U}}}function Hl(){let b=!1,e,t,a,i,n=-1,s=-1,c=!1,u=[],h=[],d=document.getElementById("audio"),y=()=>{d.textContent=c?"\u58F0\u97F3\u3000\u5F00":"\u58F0\u97F3\u3000\u5173",d.setAttribute("aria-pressed",String(c))};y();function M(){if(!window.AudioContext||!c||e)return;e=new AudioContext,e.suspend().catch(()=>{}),t=e.createGain(),t.gain.value=.75;let P=e.createDynamicsCompressor();P.threshold.value=-10,P.knee.value=8,P.ratio.value=5,P.attack.value=.003,P.release.value=.15,t.connect(P),P.connect(e.destination),Promise.all(Array.from({length:21},async(l,x)=>{let A=await fetch("f"+x+".wav");if(!A.ok)throw Error("\u7F3A\u5C11\u97F3\u6548 "+x);u[x]=await e.decodeAudioData(await A.arrayBuffer())})).then(()=>{function l(x){let A=e.createBufferSource(),T=e.createGain();return A.loop=!0,A.buffer=u[x],T.gain.value=0,A.connect(T),T.connect(t),A.start(),T}a=l(9),i=l(10),s=n=-1}).catch(l=>{console.warn(l),d.textContent="\u58F0\u97F3\u672A\u8F7D\u5165"})}function g(P){P&&!P.isTrusted||(M(),e&&!b&&(b=!0,e.resume().catch(()=>{b=!1})))}M();let v=()=>t?.gain.setTargetAtTime(c&&!document.hidden?.58:0,e.currentTime,.055);d.onclick=()=>{c=!c,g(),v(),y()},document.addEventListener("visibilitychange",v);for(let P of["pointerdown","keydown"])addEventListener(P,g,!0);let p=0,w=0,_=0;function E(P,l=1,x=1,A=0){if((P===4||P===5)&&(P=[4,5,15,16][p++%4]),P===6&&(P=[6,17,12][w++%3]),P===0&&_++%2&&(P=14),!c||!u[P]||document.hidden||e.currentTime-h[P]<.043)return;if(h[P]=e.currentTime,P===1||P===2||P===11){let H=e.currentTime;for(let Y of[i,a])if(Y){let le=Y===i?.32*Math.max(0,n):.52*Math.max(0,s);Y.gain.cancelScheduledValues(H),Y.gain.setTargetAtTime(.61*le,H,.012),Y.gain.setTargetAtTime(le,H+.081,.115)}}let T=e.createBufferSource(),D=e.createGain(),B=e.createStereoPanner();T.buffer=u[P],T.playbackRate.value=x*(.962+Math.random()*.076),B.pan.value=Math.max(-.8,Math.min(.8,A)),D.gain.value=l*(P===3?.47:P===1?.55:P===2?.52:.69),T.connect(D),D.connect(B),B.connect(t),T.start()}return{play:E,rain(P,l=0){i&&Math.abs(l-n)>.01&&(n=l,i.gain.setTargetAtTime(.32*n,e.currentTime,.23)),a&&Math.abs(P-s)>.005&&(s=P,a.gain.setTargetAtTime(.52*s,e.currentTime,.42))},ready:()=>u.filter(Boolean).length}}async function Wl(b,e,t,a){let i=GPUTextureUsage,n=GPUBufferUsage,s=[256,1536],c=x=>b.createTexture({size:s,format:"rgba16float",usage:i.TEXTURE_BINDING|x}),u=c(i.COPY_DST),h=[0,1].map(()=>c(i.STORAGE_BINDING|i.RENDER_ATTACHMENT));b.queue.writeTexture({texture:u},e,{bytesPerRow:2048},s);let d=b.createShaderModule({code:t}),y=await b.createComputePipelineAsync({layout:"auto",compute:{module:d,entryPoint:"propagate"}}),M=()=>b.createBuffer({size:128,usage:n.UNIFORM|n.COPY_DST}),g=[M(),M()],v=new Float32Array(32),p=g.map(x=>h.map((A,T)=>b.createBindGroup({layout:y.getBindGroupLayout(0),entries:[A.createView(),h[1-T].createView(),u.createView(),a,{buffer:x}].map((D,B)=>({resource:D,binding:B}))}))),w=0,_=0,E=0,P=0,l=!0;return{height:h,reset(){E=_=P=0,v.fill(0),l=!0},add(x,A,T){P>=32||(v.set([x,A,T>.95?.091:.037,T*.104],P),P+=4,E=3.6)},run(x,A){if(l){for(let D of h)x.beginRenderPass({colorAttachments:[{view:D.createView(),clearValue:[0,0,0,0],loadOp:"clear",storeOp:"store"}]}).end();l=!1}if(E<=0)return w;_=Math.min(_+A,.0835),E-=A;let T=!0;for(;_>=1/60;){T&&P&&b.queue.writeBuffer(g[1],0,v);let D=x.beginComputePass();D.setPipeline(y),D.setBindGroup(0,p[+(T&&P>0)][w]),D.dispatchWorkgroups(32,192),D.end(),w=1-w,_-=1/60,T=!1}return!T&&P&&(v.fill(0),P=0),E<=0&&(l=!0),w}}}var bh=1;var ph=3;var Yo=0,Zo=1,Qo=2,$o=3,ec=4,tc=5,ac=6,nc=7,mh=0,gh=1,xh=2;var mc=1,gc=2,xc=3,yc=4,vc=5,Mc=6,_c=7;var wc=300;var yh=302;var ic=1e3,lr=1001,rc=1002;var vh=1006;var Mh=1008;var Sc=1009;var _h=1023;var fr=2300,As=2301,ws=2302,sc=2303,oc=2400,cc=2401,lc=2402;var Ac="",oa="srgb",hc="srgb-linear",dc="linear",Ss="srgb";var bn=2e3,ca=2001;var Nd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Nd.Float16Array=Float16Array);function Dd(b){return ArrayBuffer.isView(b)&&!(b instanceof DataView)}function fc(b){return document.createElementNS("http://www.w3.org/1999/xhtml",b)}var ql={},Es=null;function wh(b){let e=b[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=b[1];t&&t.isStackTrace?b[0]+=" "+t.getLocation():b[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return b}function Tt(...b){b=wh(b);let e="THREE."+b.shift();if(Es)Es("warn",e,...b);else{let t=b[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...b)}}function yt(...b){b=wh(b);let e="THREE."+b.shift();if(Es)Es("error",e,...b);else{let t=b[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...b)}}function pn(...b){let e=b.join(" ");e in ql||(ql[e]=!0,Tt(...b))}var Fd={[Yo]:Yo,[Qo]:ac,[ec]:ec,[$o]:tc,[Zo]:Zo,[ac]:Qo,[nc]:nc,[tc]:$o},ur=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let a=this._listeners;a[e]===void 0&&(a[e]=[]),a[e].indexOf(t)===-1&&a[e].push(t)}hasEventListener(e,t){let a=this._listeners;return a===void 0?!1:a[e]!==void 0&&a[e].indexOf(t)!==-1}removeEventListener(e,t){let a=this._listeners;if(a===void 0)return;let i=a[e];if(i!==void 0){let n=i.indexOf(t);n!==-1&&i.splice(n,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let a=t[e.type];if(a!==void 0){e.target=this;let i=a.slice(0);for(let n=0,s=i.length;n<s;n++)i[n].call(this,e);e.target=null}}},Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xl=1234567,hr=Math.PI/180,br=180/Math.PI;function Gs(){let b=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(Ut[b&255]+Ut[b>>8&255]+Ut[b>>16&255]+Ut[b>>24&255]+"-"+Ut[e&255]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[t&63|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[a&255]+Ut[a>>8&255]+Ut[a>>16&255]+Ut[a>>24&255]).toLowerCase()}function Ce(b,e,t){return Math.max(e,Math.min(t,b))}function Ec(b,e){return(b%e+e)%e}function Ld(b,e,t,a,i){return a+(b-e)*(i-a)/(t-e)}function Ud(b,e,t){return b!==e?(t-b)/(e-b):0}function dr(b,e,t){return(1-t)*b+t*e}function Od(b,e,t,a){return dr(b,e,1-Math.exp(-t*a))}function zd(b,e=1){return e-Math.abs(Ec(b,e*2)-e)}function Bd(b,e,t){return b<=e?0:b>=t?1:(b=(b-e)/(t-e),b*b*(3-2*b))}function jd(b,e,t){return b<=e?0:b>=t?1:(b=(b-e)/(t-e),b*b*b*(b*(b*6-15)+10))}function Gd(b,e){return b+Math.floor(Math.random()*(e-b+1))}function Vd(b,e){return b+Math.random()*(e-b)}function Hd(b){return b*(.5-Math.random())}function Wd(b){b!==void 0&&(Xl=b);let e=Xl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qd(b){return b*hr}function Xd(b){return b*br}function Jd(b){return b>0&&Number.isInteger(b)&&2**Math.round(Math.log2(b))===b}function Kd(b){return Math.pow(2,Math.ceil(Math.log2(b)))}function Sh(b){return Math.pow(2,Math.floor(Math.log2(b)))}function Yd(b,e,t,a,i){let n=Math.cos,s=Math.sin,c=n(t/2),u=s(t/2),h=n((e+a)/2),d=s((e+a)/2),y=n((e-a)/2),M=s((e-a)/2),g=n((a-e)/2),v=s((a-e)/2);switch(i){case"XYX":b.set(c*d,u*y,u*M,c*h);break;case"YZY":b.set(u*M,c*d,u*y,c*h);break;case"ZXZ":b.set(u*y,u*M,c*d,c*h);break;case"XZX":b.set(c*d,u*v,u*g,c*h);break;case"YXY":b.set(u*g,c*d,u*v,c*h);break;case"ZYZ":b.set(u*v,u*g,c*d,c*h);break;default:Tt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ah(b){switch(b.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zd(b,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return b;let t=Ah(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(b/t,-1)}function Qd(b,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return b;let t=Ah(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(b*t)}var Ge={DEG2RAD:hr,RAD2DEG:br,generateUUID:Gs,clamp:Ce,euclideanModulo:Ec,mapLinear:Ld,inverseLerp:Ud,lerp:dr,damp:Od,pingpong:zd,smoothstep:Bd,smootherstep:jd,randInt:Gd,randFloat:Vd,randFloatSpread:Hd,seededRandom:Wd,degToRad:qd,radToDeg:Xd,isPowerOfTwo:Jd,ceilPowerOfTwo:Kd,floorPowerOfTwo:Sh,setQuaternionFromProperEuler:Yd,normalize:Qd,denormalize:Zd},Pt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,a=this.y,i=e.elements;return this.x=i[0]*t+i[3]*a+i[6],this.y=i[1]*t+i[4]*a+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ce(this.x,e.x,t.x),this.y=Ce(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ce(this.x,e,t),this.y=Ce(this.y,e,t),this}clampLength(e,t){let a=this.length();return this.divideScalar(a||1).multiplyScalar(Ce(a,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let a=this.dot(e)/t;return Math.acos(Ce(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,a=this.y-e.y;return t*t+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,a){return this.x=e.x+(t.x-e.x)*a,this.y=e.y+(t.y-e.y)*a,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let a=Math.cos(t),i=Math.sin(t),n=this.x-e.x,s=this.y-e.y;return this.x=n*a-s*i+e.x,this.y=n*i+s*a+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vt=class{constructor(e=0,t=0,a=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=a,this._w=i}static slerpFlat(e,t,a,i,n,s,c){let u=a[i+0],h=a[i+1],d=a[i+2],y=a[i+3],M=n[s+0],g=n[s+1],v=n[s+2],p=n[s+3];if(y!==p||u!==M||h!==g||d!==v){let w=u*M+h*g+d*v+y*p;w<0&&(M=-M,g=-g,v=-v,p=-p,w=-w);let _=1-c;if(w<.9995){let E=Math.acos(w),P=Math.sin(E);_=Math.sin(_*E)/P,c=Math.sin(c*E)/P,u=u*_+M*c,h=h*_+g*c,d=d*_+v*c,y=y*_+p*c}else{u=u*_+M*c,h=h*_+g*c,d=d*_+v*c,y=y*_+p*c;let E=1/Math.sqrt(u*u+h*h+d*d+y*y);u*=E,h*=E,d*=E,y*=E}}e[t]=u,e[t+1]=h,e[t+2]=d,e[t+3]=y}static multiplyQuaternionsFlat(e,t,a,i,n,s){let c=a[i],u=a[i+1],h=a[i+2],d=a[i+3],y=n[s],M=n[s+1],g=n[s+2],v=n[s+3];return e[t]=c*v+d*y+u*g-h*M,e[t+1]=u*v+d*M+h*y-c*g,e[t+2]=h*v+d*g+c*M-u*y,e[t+3]=d*v-c*y-u*M-h*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,a,i){return this._x=e,this._y=t,this._z=a,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let a=e._x,i=e._y,n=e._z,s=e._order,c=Math.cos,u=Math.sin,h=c(a/2),d=c(i/2),y=c(n/2),M=u(a/2),g=u(i/2),v=u(n/2);switch(s){case"XYZ":this._x=M*d*y+h*g*v,this._y=h*g*y-M*d*v,this._z=h*d*v+M*g*y,this._w=h*d*y-M*g*v;break;case"YXZ":this._x=M*d*y+h*g*v,this._y=h*g*y-M*d*v,this._z=h*d*v-M*g*y,this._w=h*d*y+M*g*v;break;case"ZXY":this._x=M*d*y-h*g*v,this._y=h*g*y+M*d*v,this._z=h*d*v+M*g*y,this._w=h*d*y-M*g*v;break;case"ZYX":this._x=M*d*y-h*g*v,this._y=h*g*y+M*d*v,this._z=h*d*v-M*g*y,this._w=h*d*y+M*g*v;break;case"YZX":this._x=M*d*y+h*g*v,this._y=h*g*y+M*d*v,this._z=h*d*v-M*g*y,this._w=h*d*y-M*g*v;break;case"XZY":this._x=M*d*y-h*g*v,this._y=h*g*y-M*d*v,this._z=h*d*v+M*g*y,this._w=h*d*y+M*g*v;break;default:Tt("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let a=t/2,i=Math.sin(a);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,a=t[0],i=t[4],n=t[8],s=t[1],c=t[5],u=t[9],h=t[2],d=t[6],y=t[10],M=a+c+y;if(M>0){let g=.5/Math.sqrt(M+1);this._w=.25/g,this._x=(d-u)*g,this._y=(n-h)*g,this._z=(s-i)*g}else if(a>c&&a>y){let g=2*Math.sqrt(1+a-c-y);this._w=(d-u)/g,this._x=.25*g,this._y=(i+s)/g,this._z=(n+h)/g}else if(c>y){let g=2*Math.sqrt(1+c-a-y);this._w=(n-h)/g,this._x=(i+s)/g,this._y=.25*g,this._z=(u+d)/g}else{let g=2*Math.sqrt(1+y-a-c);this._w=(s-i)/g,this._x=(n+h)/g,this._y=(u+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let a=e.dot(t)+1;return a<1e-8?(a=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=a):(this._x=0,this._y=-e.z,this._z=e.y,this._w=a)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=a),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ce(this.dot(e),-1,1)))}rotateTowards(e,t){let a=this.angleTo(e);if(a===0)return this;let i=Math.min(1,t/a);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let a=e._x,i=e._y,n=e._z,s=e._w,c=t._x,u=t._y,h=t._z,d=t._w;return this._x=a*d+s*c+i*h-n*u,this._y=i*d+s*u+n*c-a*h,this._z=n*d+s*h+a*u-i*c,this._w=s*d-a*c-i*u-n*h,this._onChangeCallback(),this}slerp(e,t){let a=e._x,i=e._y,n=e._z,s=e._w,c=this.dot(e);c<0&&(a=-a,i=-i,n=-n,s=-s,c=-c);let u=1-t;if(c<.9995){let h=Math.acos(c),d=Math.sin(h);u=Math.sin(u*h)/d,t=Math.sin(t*h)/d,this._x=this._x*u+a*t,this._y=this._y*u+i*t,this._z=this._z*u+n*t,this._w=this._w*u+s*t,this._onChangeCallback()}else this._x=this._x*u+a*t,this._y=this._y*u+i*t,this._z=this._z*u+n*t,this._w=this._w*u+s*t,this.normalize();return this}slerpQuaternions(e,t,a){return this.copy(e).slerp(t,a)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),a=Math.random(),i=Math.sqrt(1-a),n=Math.sqrt(a);return this.set(i*Math.sin(e),i*Math.cos(e),n*Math.sin(t),n*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ce=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,a=0){this.x=e,this.y=t,this.z=a}set(e,t,a){return a===void 0&&(a=this.z),this.x=e,this.y=t,this.z=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,a=this.y,i=this.z,n=e.elements;return this.x=n[0]*t+n[3]*a+n[6]*i,this.y=n[1]*t+n[4]*a+n[7]*i,this.z=n[2]*t+n[5]*a+n[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,a=this.y,i=this.z,n=e.elements,s=1/(n[3]*t+n[7]*a+n[11]*i+n[15]);return this.x=(n[0]*t+n[4]*a+n[8]*i+n[12])*s,this.y=(n[1]*t+n[5]*a+n[9]*i+n[13])*s,this.z=(n[2]*t+n[6]*a+n[10]*i+n[14])*s,this}applyQuaternion(e){let t=this.x,a=this.y,i=this.z,n=e.x,s=e.y,c=e.z,u=e.w,h=2*(s*i-c*a),d=2*(c*t-n*i),y=2*(n*a-s*t);return this.x=t+u*h+s*y-c*d,this.y=a+u*d+c*h-n*y,this.z=i+u*y+n*d-s*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,a=this.y,i=this.z,n=e.elements;return this.x=n[0]*t+n[4]*a+n[8]*i,this.y=n[1]*t+n[5]*a+n[9]*i,this.z=n[2]*t+n[6]*a+n[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ce(this.x,e.x,t.x),this.y=Ce(this.y,e.y,t.y),this.z=Ce(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ce(this.x,e,t),this.y=Ce(this.y,e,t),this.z=Ce(this.z,e,t),this}clampLength(e,t){let a=this.length();return this.divideScalar(a||1).multiplyScalar(Ce(a,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,a){return this.x=e.x+(t.x-e.x)*a,this.y=e.y+(t.y-e.y)*a,this.z=e.z+(t.z-e.z)*a,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let a=e.x,i=e.y,n=e.z,s=t.x,c=t.y,u=t.z;return this.x=i*u-n*c,this.y=n*s-a*u,this.z=a*c-i*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let a=e.dot(this)/t;return this.copy(e).multiplyScalar(a)}projectOnPlane(e){return Do.copy(this).projectOnVector(e),this.sub(Do)}reflect(e){return this.sub(Do.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let a=this.dot(e)/t;return Math.acos(Ce(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,a=this.y-e.y,i=this.z-e.z;return t*t+a*a+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,a){let i=Math.sin(t)*e;return this.x=i*Math.sin(a),this.y=Math.cos(t)*e,this.z=i*Math.cos(a),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,a){return this.x=e*Math.sin(t),this.y=a,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),a=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=a,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,a=Math.sqrt(1-t*t);return this.x=a*Math.cos(e),this.y=t,this.z=a*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Do=new ce,Jl=new Vt,ke=class{static{this.prototype.isMatrix3=!0}constructor(e,t,a,i,n,s,c,u,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,a,i,n,s,c,u,h)}set(e,t,a,i,n,s,c,u,h){let d=this.elements;return d[0]=e,d[1]=i,d[2]=c,d[3]=t,d[4]=n,d[5]=u,d[6]=a,d[7]=s,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,a=e.elements;return t[0]=a[0],t[1]=a[1],t[2]=a[2],t[3]=a[3],t[4]=a[4],t[5]=a[5],t[6]=a[6],t[7]=a[7],t[8]=a[8],this}extractBasis(e,t,a){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let a=e.elements,i=t.elements,n=this.elements,s=a[0],c=a[3],u=a[6],h=a[1],d=a[4],y=a[7],M=a[2],g=a[5],v=a[8],p=i[0],w=i[3],_=i[6],E=i[1],P=i[4],l=i[7],x=i[2],A=i[5],T=i[8];return n[0]=s*p+c*E+u*x,n[3]=s*w+c*P+u*A,n[6]=s*_+c*l+u*T,n[1]=h*p+d*E+y*x,n[4]=h*w+d*P+y*A,n[7]=h*_+d*l+y*T,n[2]=M*p+g*E+v*x,n[5]=M*w+g*P+v*A,n[8]=M*_+g*l+v*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],a=e[1],i=e[2],n=e[3],s=e[4],c=e[5],u=e[6],h=e[7],d=e[8];return t*s*d-t*c*h-a*n*d+a*c*u+i*n*h-i*s*u}invert(){let e=this.elements,t=e[0],a=e[1],i=e[2],n=e[3],s=e[4],c=e[5],u=e[6],h=e[7],d=e[8],y=d*s-c*h,M=c*u-d*n,g=h*n-s*u,v=t*y+a*M+i*g;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/v;return e[0]=y*p,e[1]=(i*h-d*a)*p,e[2]=(c*a-i*s)*p,e[3]=M*p,e[4]=(d*t-i*u)*p,e[5]=(i*n-c*t)*p,e[6]=g*p,e[7]=(a*u-h*t)*p,e[8]=(s*t-a*n)*p,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,a,i,n,s,c){let u=Math.cos(n),h=Math.sin(n);return this.set(a*u,a*h,-a*(u*s+h*c)+s+e,-i*h,i*u,-i*(-h*s+u*c)+c+t,0,0,1),this}scale(e,t){return pn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fo.makeScale(e,t)),this}rotate(e){return pn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fo.makeRotation(-e)),this}translate(e,t){return pn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),a=Math.sin(e);return this.set(t,-a,0,a,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,a=e.elements;for(let i=0;i<9;i++)if(t[i]!==a[i])return!1;return!0}fromArray(e,t=0){for(let a=0;a<9;a++)this.elements[a]=e[a+t];return this}toArray(e=[],t=0){let a=this.elements;return e[t]=a[0],e[t+1]=a[1],e[t+2]=a[2],e[t+3]=a[3],e[t+4]=a[4],e[t+5]=a[5],e[t+6]=a[6],e[t+7]=a[7],e[t+8]=a[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fo=new ke,Kl=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yl=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $d(){let b={enabled:!0,workingColorSpace:hc,spaces:{},convert:function(i,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===Ss&&(i.r=Ha(i.r),i.g=Ha(i.g),i.b=Ha(i.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(i.applyMatrix3(this.spaces[n].toXYZ),i.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Ss&&(i.r=Si(i.r),i.g=Si(i.g),i.b=Si(i.b))),i},workingToColorSpace:function(i,n){return this.convert(i,this.workingColorSpace,n)},colorSpaceToWorking:function(i,n){return this.convert(i,n,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ac?dc:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,n=this.workingColorSpace){return i.fromArray(this.spaces[n].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,n,s){return i.copy(this.spaces[s].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],a=[.3127,.329];return b.define({[hc]:{primaries:e,whitePoint:a,transfer:dc,toXYZ:Kl,fromXYZ:Yl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:oa},outputColorSpaceConfig:{drawingBufferColorSpace:oa}},[oa]:{primaries:e,whitePoint:a,transfer:Ss,toXYZ:Kl,fromXYZ:Yl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:oa}}}),b}var sa=$d();function Ha(b){return b<.04045?b*.0773993808:Math.pow(b*.9478672986+.0521327014,2.4)}function Si(b){return b<.0031308?b*12.92:1.055*Math.pow(b,.41666)-.055}var bi,Ts=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let a;if(e instanceof HTMLCanvasElement)a=e;else{bi===void 0&&(bi=fc("canvas")),bi.width=e.width,bi.height=e.height;let i=bi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),a=bi}return a.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fc("canvas");t.width=e.width,t.height=e.height;let a=t.getContext("2d");a.drawImage(e,0,0,e.width,e.height);let i=a.getImageData(0,0,e.width,e.height),n=i.data;for(let s=0;s<n.length;s++)n[s]=Ha(n[s]/255)*255;return a.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let a=0;a<t.length;a++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[a]=Math.floor(Ha(t[a]/255)*255):t[a]=Ha(t[a]);return{data:t,width:e.width,height:e.height}}else return Tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ef=0,Rs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Gs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let a={uuid:this.uuid,url:""},i=this.data;if(i!==null){let n;if(Array.isArray(i)){n=[];for(let s=0,c=i.length;s<c;s++)i[s].isDataTexture?n.push(Lo(i[s].image)):n.push(Lo(i[s]))}else n=Lo(i);a.url=n}return t||(e.images[this.uuid]=a),a}};function Lo(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap?Ts.getDataURL(b):b.data?{data:Array.from(b.data),width:b.width,height:b.height,type:b.data.constructor.name}:(Tt("Texture: Unable to serialize Texture."),{})}var tf=0,Uo=new ce,Ai=class b extends ur{constructor(e=b.DEFAULT_IMAGE,t=b.DEFAULT_MAPPING,a=lr,i=lr,n=vh,s=Mh,c=_h,u=Sc,h=b.DEFAULT_ANISOTROPY,d=Ac){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Gs(),this.name="",this.source=new Rs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=a,this.wrapT=i,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=c,this.internalFormat=null,this.type=u,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uo).x}get height(){return this.source.getSize(Uo).y}get depth(){return this.source.getSize(Uo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let a=e[t];if(a===void 0){Tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Tt(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&a&&i.isVector2&&a.isVector2||i&&a&&i.isVector3&&a.isVector3||i&&a&&i.isMatrix3&&a.isMatrix3?i.copy(a):this[t]=a}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),t||(e.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ic:e.x=e.x-Math.floor(e.x);break;case lr:e.x=e.x<0?0:1;break;case rc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ic:e.y=e.y-Math.floor(e.y);break;case lr:e.y=e.y<0?0:1;break;case rc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ai.DEFAULT_IMAGE=null;Ai.DEFAULT_MAPPING=wc;Ai.DEFAULT_ANISOTROPY=1;var Ei=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,a=0,i=1){this.x=e,this.y=t,this.z=a,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,a,i){return this.x=e,this.y=t,this.z=a,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,a=this.y,i=this.z,n=this.w,s=e.elements;return this.x=s[0]*t+s[4]*a+s[8]*i+s[12]*n,this.y=s[1]*t+s[5]*a+s[9]*i+s[13]*n,this.z=s[2]*t+s[6]*a+s[10]*i+s[14]*n,this.w=s[3]*t+s[7]*a+s[11]*i+s[15]*n,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ce(e.w,-1,1);this.w=2*Math.acos(t);let a=Math.sqrt(1-t*t);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/a,this.y=e.y/a,this.z=e.z/a),this}setAxisAngleFromRotationMatrix(e){let t,a,i,n,u=e.elements,h=u[0],d=u[4],y=u[8],M=u[1],g=u[5],v=u[9],p=u[2],w=u[6],_=u[10];if(Math.abs(d-M)<.01&&Math.abs(y-p)<.01&&Math.abs(v-w)<.01){if(Math.abs(d+M)<.1&&Math.abs(y+p)<.1&&Math.abs(v+w)<.1&&Math.abs(h+g+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let P=(h+1)/2,l=(g+1)/2,x=(_+1)/2,A=(d+M)/4,T=(y+p)/4,D=(v+w)/4;return P>l&&P>x?P<.01?(a=0,i=.707106781,n=.707106781):(a=Math.sqrt(P),i=A/a,n=T/a):l>x?l<.01?(a=.707106781,i=0,n=.707106781):(i=Math.sqrt(l),a=A/i,n=D/i):x<.01?(a=.707106781,i=.707106781,n=0):(n=Math.sqrt(x),a=T/n,i=D/n),this.set(a,i,n,t),this}let E=Math.sqrt((w-v)*(w-v)+(y-p)*(y-p)+(M-d)*(M-d));return Math.abs(E)<.001&&(E=1),this.x=(w-v)/E,this.y=(y-p)/E,this.z=(M-d)/E,this.w=Math.acos((h+g+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ce(this.x,e.x,t.x),this.y=Ce(this.y,e.y,t.y),this.z=Ce(this.z,e.z,t.z),this.w=Ce(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ce(this.x,e,t),this.y=Ce(this.y,e,t),this.z=Ce(this.z,e,t),this.w=Ce(this.w,e,t),this}clampLength(e,t){let a=this.length();return this.divideScalar(a||1).multiplyScalar(Ce(a,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,a){return this.x=e.x+(t.x-e.x)*a,this.y=e.y+(t.y-e.y)*a,this.z=e.z+(t.z-e.z)*a,this.w=e.w+(t.w-e.w)*a,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var $e=class b{static{this.prototype.isMatrix4=!0}constructor(e,t,a,i,n,s,c,u,h,d,y,M,g,v,p,w){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,a,i,n,s,c,u,h,d,y,M,g,v,p,w)}set(e,t,a,i,n,s,c,u,h,d,y,M,g,v,p,w){let _=this.elements;return _[0]=e,_[4]=t,_[8]=a,_[12]=i,_[1]=n,_[5]=s,_[9]=c,_[13]=u,_[2]=h,_[6]=d,_[10]=y,_[14]=M,_[3]=g,_[7]=v,_[11]=p,_[15]=w,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new b().fromArray(this.elements)}copy(e){let t=this.elements,a=e.elements;return t[0]=a[0],t[1]=a[1],t[2]=a[2],t[3]=a[3],t[4]=a[4],t[5]=a[5],t[6]=a[6],t[7]=a[7],t[8]=a[8],t[9]=a[9],t[10]=a[10],t[11]=a[11],t[12]=a[12],t[13]=a[13],t[14]=a[14],t[15]=a[15],this}copyPosition(e){let t=this.elements,a=e.elements;return t[12]=a[12],t[13]=a[13],t[14]=a[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,a){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),a.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this)}makeBasis(e,t,a){return this.set(e.x,t.x,a.x,0,e.y,t.y,a.y,0,e.z,t.z,a.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,a=e.elements,i=1/pi.setFromMatrixColumn(e,0).length(),n=1/pi.setFromMatrixColumn(e,1).length(),s=1/pi.setFromMatrixColumn(e,2).length();return t[0]=a[0]*i,t[1]=a[1]*i,t[2]=a[2]*i,t[3]=0,t[4]=a[4]*n,t[5]=a[5]*n,t[6]=a[6]*n,t[7]=0,t[8]=a[8]*s,t[9]=a[9]*s,t[10]=a[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,a=e.x,i=e.y,n=e.z,s=Math.cos(a),c=Math.sin(a),u=Math.cos(i),h=Math.sin(i),d=Math.cos(n),y=Math.sin(n);if(e.order==="XYZ"){let M=s*d,g=s*y,v=c*d,p=c*y;t[0]=u*d,t[4]=-u*y,t[8]=h,t[1]=g+v*h,t[5]=M-p*h,t[9]=-c*u,t[2]=p-M*h,t[6]=v+g*h,t[10]=s*u}else if(e.order==="YXZ"){let M=u*d,g=u*y,v=h*d,p=h*y;t[0]=M+p*c,t[4]=v*c-g,t[8]=s*h,t[1]=s*y,t[5]=s*d,t[9]=-c,t[2]=g*c-v,t[6]=p+M*c,t[10]=s*u}else if(e.order==="ZXY"){let M=u*d,g=u*y,v=h*d,p=h*y;t[0]=M-p*c,t[4]=-s*y,t[8]=v+g*c,t[1]=g+v*c,t[5]=s*d,t[9]=p-M*c,t[2]=-s*h,t[6]=c,t[10]=s*u}else if(e.order==="ZYX"){let M=s*d,g=s*y,v=c*d,p=c*y;t[0]=u*d,t[4]=v*h-g,t[8]=M*h+p,t[1]=u*y,t[5]=p*h+M,t[9]=g*h-v,t[2]=-h,t[6]=c*u,t[10]=s*u}else if(e.order==="YZX"){let M=s*u,g=s*h,v=c*u,p=c*h;t[0]=u*d,t[4]=p-M*y,t[8]=v*y+g,t[1]=y,t[5]=s*d,t[9]=-c*d,t[2]=-h*d,t[6]=g*y+v,t[10]=M-p*y}else if(e.order==="XZY"){let M=s*u,g=s*h,v=c*u,p=c*h;t[0]=u*d,t[4]=-y,t[8]=h*d,t[1]=M*y+p,t[5]=s*d,t[9]=g*y-v,t[2]=v*y-g,t[6]=c*d,t[10]=p*y+M}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(af,e,nf)}lookAt(e,t,a){let i=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),hn.crossVectors(a,$t),hn.lengthSq()===0&&(Math.abs(a.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),hn.crossVectors(a,$t)),hn.normalize(),fs.crossVectors($t,hn),i[0]=hn.x,i[4]=fs.x,i[8]=$t.x,i[1]=hn.y,i[5]=fs.y,i[9]=$t.y,i[2]=hn.z,i[6]=fs.z,i[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let a=e.elements,i=t.elements,n=this.elements,s=a[0],c=a[4],u=a[8],h=a[12],d=a[1],y=a[5],M=a[9],g=a[13],v=a[2],p=a[6],w=a[10],_=a[14],E=a[3],P=a[7],l=a[11],x=a[15],A=i[0],T=i[4],D=i[8],B=i[12],H=i[1],Y=i[5],le=i[9],Q=i[13],$=i[2],ne=i[6],te=i[10],q=i[14],ye=i[3],Ee=i[7],Pe=i[11],We=i[15];return n[0]=s*A+c*H+u*$+h*ye,n[4]=s*T+c*Y+u*ne+h*Ee,n[8]=s*D+c*le+u*te+h*Pe,n[12]=s*B+c*Q+u*q+h*We,n[1]=d*A+y*H+M*$+g*ye,n[5]=d*T+y*Y+M*ne+g*Ee,n[9]=d*D+y*le+M*te+g*Pe,n[13]=d*B+y*Q+M*q+g*We,n[2]=v*A+p*H+w*$+_*ye,n[6]=v*T+p*Y+w*ne+_*Ee,n[10]=v*D+p*le+w*te+_*Pe,n[14]=v*B+p*Q+w*q+_*We,n[3]=E*A+P*H+l*$+x*ye,n[7]=E*T+P*Y+l*ne+x*Ee,n[11]=E*D+P*le+l*te+x*Pe,n[15]=E*B+P*Q+l*q+x*We,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],a=e[4],i=e[8],n=e[12],s=e[1],c=e[5],u=e[9],h=e[13],d=e[2],y=e[6],M=e[10],g=e[14],v=e[3],p=e[7],w=e[11],_=e[15],E=u*g-h*M,P=c*g-h*y,l=c*M-u*y,x=s*g-h*d,A=s*M-u*d,T=s*y-c*d;return t*(p*E-w*P+_*l)-a*(v*E-w*x+_*A)+i*(v*P-p*x+_*T)-n*(v*l-p*A+w*T)}determinantAffine(){let e=this.elements,t=e[0],a=e[4],i=e[8],n=e[1],s=e[5],c=e[9],u=e[2],h=e[6],d=e[10];return t*(s*d-c*h)-a*(n*d-c*u)+i*(n*h-s*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,a){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=a),this}invert(){let e=this.elements,t=e[0],a=e[1],i=e[2],n=e[3],s=e[4],c=e[5],u=e[6],h=e[7],d=e[8],y=e[9],M=e[10],g=e[11],v=e[12],p=e[13],w=e[14],_=e[15],E=t*c-a*s,P=t*u-i*s,l=t*h-n*s,x=a*u-i*c,A=a*h-n*c,T=i*h-n*u,D=d*p-y*v,B=d*w-M*v,H=d*_-g*v,Y=y*w-M*p,le=y*_-g*p,Q=M*_-g*w,$=E*Q-P*le+l*Y+x*H-A*B+T*D;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ne=1/$;return e[0]=(c*Q-u*le+h*Y)*ne,e[1]=(i*le-a*Q-n*Y)*ne,e[2]=(p*T-w*A+_*x)*ne,e[3]=(M*A-y*T-g*x)*ne,e[4]=(u*H-s*Q-h*B)*ne,e[5]=(t*Q-i*H+n*B)*ne,e[6]=(w*l-v*T-_*P)*ne,e[7]=(d*T-M*l+g*P)*ne,e[8]=(s*le-c*H+h*D)*ne,e[9]=(a*H-t*le-n*D)*ne,e[10]=(v*A-p*l+_*E)*ne,e[11]=(y*l-d*A-g*E)*ne,e[12]=(c*B-s*Y-u*D)*ne,e[13]=(t*Y-a*B+i*D)*ne,e[14]=(p*P-v*x-w*E)*ne,e[15]=(d*x-y*P+M*E)*ne,this}scale(e){let t=this.elements,a=e.x,i=e.y,n=e.z;return t[0]*=a,t[4]*=i,t[8]*=n,t[1]*=a,t[5]*=i,t[9]*=n,t[2]*=a,t[6]*=i,t[10]*=n,t[3]*=a,t[7]*=i,t[11]*=n,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],a=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,a,i))}makeTranslation(e,t,a){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,a,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),a=Math.sin(e);return this.set(1,0,0,0,0,t,-a,0,0,a,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),a=Math.sin(e);return this.set(t,0,a,0,0,1,0,0,-a,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),a=Math.sin(e);return this.set(t,-a,0,0,a,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let a=Math.cos(t),i=Math.sin(t),n=1-a,s=e.x,c=e.y,u=e.z,h=n*s,d=n*c;return this.set(h*s+a,h*c-i*u,h*u+i*c,0,h*c+i*u,d*c+a,d*u-i*s,0,h*u-i*c,d*u+i*s,n*u*u+a,0,0,0,0,1),this}makeScale(e,t,a){return this.set(e,0,0,0,0,t,0,0,0,0,a,0,0,0,0,1),this}makeShear(e,t,a,i,n,s){return this.set(1,a,n,0,e,1,s,0,t,i,1,0,0,0,0,1),this}compose(e,t,a){let i=this.elements,n=t._x,s=t._y,c=t._z,u=t._w,h=n+n,d=s+s,y=c+c,M=n*h,g=n*d,v=n*y,p=s*d,w=s*y,_=c*y,E=u*h,P=u*d,l=u*y,x=a.x,A=a.y,T=a.z;return i[0]=(1-(p+_))*x,i[1]=(g+l)*x,i[2]=(v-P)*x,i[3]=0,i[4]=(g-l)*A,i[5]=(1-(M+_))*A,i[6]=(w+E)*A,i[7]=0,i[8]=(v+P)*T,i[9]=(w-E)*T,i[10]=(1-(M+p))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,a){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let n=this.determinantAffine();if(n===0)return a.set(1,1,1),t.identity(),this;let s=pi.set(i[0],i[1],i[2]).length(),c=pi.set(i[4],i[5],i[6]).length(),u=pi.set(i[8],i[9],i[10]).length();n<0&&(s=-s),ga.copy(this);let h=1/s,d=1/c,y=1/u;return ga.elements[0]*=h,ga.elements[1]*=h,ga.elements[2]*=h,ga.elements[4]*=d,ga.elements[5]*=d,ga.elements[6]*=d,ga.elements[8]*=y,ga.elements[9]*=y,ga.elements[10]*=y,t.setFromRotationMatrix(ga),a.x=s,a.y=c,a.z=u,this}makePerspective(e,t,a,i,n,s,c=bn,u=!1){let h=this.elements,d=2*n/(t-e),y=2*n/(a-i),M=(t+e)/(t-e),g=(a+i)/(a-i),v,p;if(u)v=n/(s-n),p=s*n/(s-n);else if(c===bn)v=-(s+n)/(s-n),p=-2*s*n/(s-n);else if(c===ca)v=-s/(s-n),p=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=d,h[4]=0,h[8]=M,h[12]=0,h[1]=0,h[5]=y,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=v,h[14]=p,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,a,i,n,s,c=bn,u=!1){let h=this.elements,d=2/(t-e),y=2/(a-i),M=-(t+e)/(t-e),g=-(a+i)/(a-i),v,p;if(u)v=1/(s-n),p=s/(s-n);else if(c===bn)v=-2/(s-n),p=-(s+n)/(s-n);else if(c===ca)v=-1/(s-n),p=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=d,h[4]=0,h[8]=0,h[12]=M,h[1]=0,h[5]=y,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=v,h[14]=p,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,a=e.elements;for(let i=0;i<16;i++)if(t[i]!==a[i])return!1;return!0}fromArray(e,t=0){for(let a=0;a<16;a++)this.elements[a]=e[a+t];return this}toArray(e=[],t=0){let a=this.elements;return e[t]=a[0],e[t+1]=a[1],e[t+2]=a[2],e[t+3]=a[3],e[t+4]=a[4],e[t+5]=a[5],e[t+6]=a[6],e[t+7]=a[7],e[t+8]=a[8],e[t+9]=a[9],e[t+10]=a[10],e[t+11]=a[11],e[t+12]=a[12],e[t+13]=a[13],e[t+14]=a[14],e[t+15]=a[15],e}},pi=new ce,ga=new $e,af=new ce(0,0,0),nf=new ce(1,1,1),hn=new ce,fs=new ce,$t=new ce,Zl=new $e,Ql=new Vt,qn=class b{constructor(e=0,t=0,a=0,i=b.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=a,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,a,i=this._order){return this._x=e,this._y=t,this._z=a,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,a=!0){let i=e.elements,n=i[0],s=i[4],c=i[8],u=i[1],h=i[5],d=i[9],y=i[2],M=i[6],g=i[10];switch(t){case"XYZ":this._y=Math.asin(Ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(M,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(c,g),this._z=Math.atan2(u,h)):(this._y=Math.atan2(-y,n),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(M,-1,1)),Math.abs(M)<.9999999?(this._y=Math.atan2(-y,g),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(u,n));break;case"ZYX":this._y=Math.asin(-Ce(y,-1,1)),Math.abs(y)<.9999999?(this._x=Math.atan2(M,g),this._z=Math.atan2(u,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(Ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-y,n)):(this._x=0,this._y=Math.atan2(c,g));break;case"XZY":this._z=Math.asin(-Ce(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(M,h),this._y=Math.atan2(c,n)):(this._x=Math.atan2(-d,g),this._y=0);break;default:Tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,a===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,a){return Zl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zl,t,a)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ql.setFromEuler(this),this.setFromQuaternion(Ql,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var Is=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rf=0,$l=new ce,mi=new Vt,ja=new $e,us=new ce,sr=new ce,sf=new ce,of=new Vt,eh=new ce(1,0,0),th=new ce(0,1,0),ah=new ce(0,0,1),nh={type:"added"},cf={type:"removed"},gi={type:"childadded",child:null},Oo={type:"childremoved",child:null},zo=!0,Bo=!0,Pa=class b extends ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=b.DEFAULT_UP.clone();let e=new ce,t=new qn,a=new Vt,i=new ce(1,1,1);function n(){a.setFromEuler(t,!1)}function s(){t.setFromQuaternion(a,void 0,!1)}t._onChange(n),a._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $e},normalMatrix:{value:new ke}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=zo,this.matrixWorldAutoUpdate=Bo,this.matrixWorldNeedsUpdate=!1,this.layers=new Is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mi.setFromAxisAngle(e,t),this.quaternion.multiply(mi),this}rotateOnWorldAxis(e,t){return mi.setFromAxisAngle(e,t),this.quaternion.premultiply(mi),this}rotateX(e){return this.rotateOnAxis(eh,e)}rotateY(e){return this.rotateOnAxis(th,e)}rotateZ(e){return this.rotateOnAxis(ah,e)}translateOnAxis(e,t){return $l.copy(e).applyQuaternion(this.quaternion),this.position.add($l.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(eh,e)}translateY(e){return this.translateOnAxis(th,e)}translateZ(e){return this.translateOnAxis(ah,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ja.copy(this.matrixWorld).invert())}lookAt(e,t,a){e.isVector3?us.copy(e):us.set(e,t,a);let i=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ja.lookAt(sr,us,this.up):ja.lookAt(us,sr,this.up),this.quaternion.setFromRotationMatrix(ja),i&&(ja.extractRotation(i.matrixWorld),mi.setFromRotationMatrix(ja),this.quaternion.premultiply(mi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(yt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nh),gi.child=e,this.dispatchEvent(gi),gi.child=null):yt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cf),Oo.child=e,this.dispatchEvent(Oo),Oo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ja.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ja.multiply(e.parent.matrixWorld)),e.applyMatrix4(ja),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nh),gi.child=e,this.dispatchEvent(gi),gi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let a=0,i=this.children.length;a<i;a++){let s=this.children[a].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,a=[]){this[e]===t&&a.push(this);let i=this.children;for(let n=0,s=i.length;n<s;n++)i[n].getObjectsByProperty(e,t,a);return a}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,e,sf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,of,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let a=0,i=t.length;a<i;a++)t[a].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let a=0,i=t.length;a<i;a++)t[a].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,a=e.y,i=e.z,n=this.matrix.elements;n[12]+=t-n[0]*t-n[4]*a-n[8]*i,n[13]+=a-n[1]*t-n[5]*a-n[9]*i,n[14]+=i-n[2]*t-n[6]*a-n[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let a=0,i=t.length;a<i;a++)t[a].updateMatrixWorld(e)}updateWorldMatrix(e,t,a=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(a=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||a)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,a=!0),t===!0){let n=this.children;for(let s=0,c=n.length;s<c;s++)n[s].updateWorldMatrix(!1,!0,a)}return a}toJSON(e){let t=e===void 0||typeof e=="string",a={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(c=>({...c})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function n(c,u){return c[u.uuid]===void 0&&(c[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=n(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let u=c.shapes;if(Array.isArray(u))for(let h=0,d=u.length;h<d;h++){let y=u[h];n(e.shapes,y)}else n(e.shapes,u)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let u=0,h=this.material.length;u<h;u++)c.push(n(e.materials,this.material[u]));i.material=c}else i.material=n(e.materials,this.material);if(this.children.length>0){i.children=[];for(let c=0;c<this.children.length;c++)i.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let c=0;c<this.animations.length;c++){let u=this.animations[c];i.animations.push(n(e.animations,u))}}if(t){let c=s(e.geometries),u=s(e.materials),h=s(e.textures),d=s(e.images),y=s(e.shapes),M=s(e.skeletons),g=s(e.animations),v=s(e.nodes);c.length>0&&(a.geometries=c),u.length>0&&(a.materials=u),h.length>0&&(a.textures=h),d.length>0&&(a.images=d),y.length>0&&(a.shapes=y),M.length>0&&(a.skeletons=M),g.length>0&&(a.animations=g),v.length>0&&(a.nodes=v)}return a.object=i,a;function s(c){let u=[];for(let h in c){let d=c[h];delete d.metadata,u.push(d)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let a=0;a<e.children.length;a++){let i=e.children[a];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bo=e}};Pa.DEFAULT_UP=new ce(0,1,0);var Eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xa={h:0,s:0,l:0},Gn={h:0,s:0,l:0};function jo(b,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?b+(e-b)*6*t:t<1/2?e:t<2/3?b+(e-b)*6*(2/3-t):b}var rt=class{constructor(e,t,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,a)}set(e,t,a){if(t===void 0&&a===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,a);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=oa){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,sa.colorSpaceToWorking(this,t),this}setRGB(e,t,a,i=sa.workingColorSpace){return this.r=e,this.g=t,this.b=a,sa.colorSpaceToWorking(this,i),this}setHSL(e,t,a,i=sa.workingColorSpace){if(e=Ec(e,1),t=Ce(t,0,1),a=Ce(a,0,1),t===0)this.r=this.g=this.b=a;else{let n=a<=.5?a*(1+t):a+t-a*t,s=2*a-n;this.r=jo(s,n,e+1/3),this.g=jo(s,n,e),this.b=jo(s,n,e-1/3)}return sa.colorSpaceToWorking(this,i),this}setStyle(e,t=oa){function a(n){n!==void 0&&parseFloat(n)<1&&Tt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let n,s=i[1],c=i[2];switch(s){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return a(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,t);if(n=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return a(n[4]),this.setRGB(Math.min(100,parseFloat(n[1]))/100,Math.min(100,parseFloat(n[2]))/100,Math.min(100,parseFloat(n[3]))/100,t);break;case"hsl":case"hsla":if(n=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return a(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,t);break;default:Tt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=i[1],s=n.length;if(s===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(n,16),t);Tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=oa){let a=Eh[e.toLowerCase()];return a!==void 0?this.setHex(a,t):Tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ha(e.r),this.g=Ha(e.g),this.b=Ha(e.b),this}copyLinearToSRGB(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=oa){return sa.workingToColorSpace(Ot.copy(this),e),Math.round(Ce(Ot.r*255,0,255))*65536+Math.round(Ce(Ot.g*255,0,255))*256+Math.round(Ce(Ot.b*255,0,255))}getHexString(e=oa){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=sa.workingColorSpace){sa.workingToColorSpace(Ot.copy(this),t);let a=Ot.r,i=Ot.g,n=Ot.b,s=Math.max(a,i,n),c=Math.min(a,i,n),u,h,d=(c+s)/2;if(c===s)u=0,h=0;else{let y=s-c;switch(h=d<=.5?y/(s+c):y/(2-s-c),s){case a:u=(i-n)/y+(i<n?6:0);break;case i:u=(n-a)/y+2;break;case n:u=(a-i)/y+4;break}u/=6}return e.h=u,e.s=h,e.l=d,e}getRGB(e,t=sa.workingColorSpace){return sa.workingToColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=oa){sa.workingToColorSpace(Ot.copy(this),e);let t=Ot.r,a=Ot.g,i=Ot.b;return e!==oa?`color(${e} ${t.toFixed(3)} ${a.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(a*255)},${Math.round(i*255)})`}offsetHSL(e,t,a){return this.getHSL(xa),this.setHSL(xa.h+e,xa.s+t,xa.l+a)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,a){return this.r=e.r+(t.r-e.r)*a,this.g=e.g+(t.g-e.g)*a,this.b=e.b+(t.b-e.b)*a,this}lerpHSL(e,t){this.getHSL(xa),e.getHSL(Gn),xa.s===0&&(xa.h=Gn.h),Gn.s===0&&(Gn.h=xa.h);let a=dr(xa.h,Gn.h,t),i=dr(xa.s,Gn.s,t),n=dr(xa.l,Gn.l,t);return this.setHSL(a,i,n),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,a=this.g,i=this.b,n=e.elements;return this.r=n[0]*t+n[3]*a+n[6]*i,this.g=n[1]*t+n[4]*a+n[7]*i,this.b=n[2]*t+n[5]*a+n[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ot=new rt;rt.NAMES=Eh;var pr=class b{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new rt(e),this.density=t}clone(){return new b(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var mr=class extends Pa{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}};var va=class{constructor(e=new ce(1/0,1/0,1/0),t=new ce(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,a=e.length;t<a;t+=3)this.expandByPoint(ya.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,a=e.count;t<a;t++)this.expandByPoint(ya.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,a=e.length;t<a;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let a=ya.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(a),this.max.copy(e).add(a),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let a=e.geometry;if(a!==void 0){let n=a.getAttribute("position");if(t===!0&&n!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,c=n.count;s<c;s++)e.isMesh===!0?e.getVertexPosition(s,ya):ya.fromBufferAttribute(n,s),ya.applyMatrix4(e.matrixWorld),this.expandByPoint(ya);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bs.copy(e.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),bs.copy(a.boundingBox)),bs.applyMatrix4(e.matrixWorld),this.union(bs)}let i=e.children;for(let n=0,s=i.length;n<s;n++)this.expandByObject(i[n],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ya),ya.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,a;return e.normal.x>0?(t=e.normal.x*this.min.x,a=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,a=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,a+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,a+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,a+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,a+=e.normal.z*this.min.z),t<=-e.constant&&a>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(or),ps.subVectors(this.max,or),xi.subVectors(e.a,or),yi.subVectors(e.b,or),vi.subVectors(e.c,or),!Go(lf,xi,yi,vi,ps)))return!1;dn.subVectors(yi,xi),fn.subVectors(vi,yi),Vn.subVectors(xi,vi);let t=[0,-dn.z,dn.y,0,-fn.z,fn.y,0,-Vn.z,Vn.y,dn.z,0,-dn.x,fn.z,0,-fn.x,Vn.z,0,-Vn.x,-dn.y,dn.x,0,-fn.y,fn.x,0,-Vn.y,Vn.x,0];return Go(t,xi,yi,vi,ps)?(ms.crossVectors(dn,fn),t=[ms.x,ms.y,ms.z],Go(t,xi,yi,vi,ps)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ya).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ya).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ga[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ga[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ga[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ga[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ga[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ga[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ga[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ga[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ga),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ga=[new ce,new ce,new ce,new ce,new ce,new ce,new ce,new ce],ya=new ce,bs=new va,xi=new ce,yi=new ce,vi=new ce,dn=new ce,fn=new ce,Vn=new ce,or=new ce,ps=new ce,ms=new ce,Hn=new ce,lf=[1,0,0,0,1,0,0,0,1];function Go(b,e,t,a,i){for(let n=0,s=b.length-3;n<=s;n+=3){Hn.fromArray(b,n);let c=i.x*Math.abs(Hn.x)+i.y*Math.abs(Hn.y)+i.z*Math.abs(Hn.z),u=e.dot(Hn),h=t.dot(Hn),d=a.dot(Hn);if(Math.max(-Math.max(u,h,d),Math.min(u,h,d))>c)return!1}return!0}var hf=new va,cr=new ce,Vo=new ce,Ti=class{constructor(e=new ce,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let a=this.center;t!==void 0?a.copy(t):hf.setFromPoints(e).getCenter(a);let i=0;for(let n=0,s=e.length;n<s;n++)i=Math.max(i,a.distanceToSquared(e[n]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let a=this.center.distanceToSquared(e);return t.copy(e),a>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cr.subVectors(e,this.center);let t=cr.lengthSq();if(t>this.radius*this.radius){let a=Math.sqrt(t),i=(a-this.radius)*.5;this.center.addScaledVector(cr,i/a),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cr.copy(e.center).add(Vo)),this.expandByPoint(cr.copy(e.center).sub(Vo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};var Ho=new ce,df=new ce,ff=new ke,Va=class{constructor(e=new ce(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,a,i){return this.normal.set(e,t,a),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,a){let i=Ho.subVectors(a,t).cross(df.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,a=!0){let i=e.delta(Ho),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/n;return a===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),a=this.distanceToPoint(e.end);return t<0&&a>0||a<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let a=t||ff.getNormalMatrix(e),i=this.coplanarPoint(Ho).applyMatrix4(e),n=this.normal.applyMatrix3(a).normalize();return this.constant=-i.dot(n),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}};var Wn=new Ti,uf=new Pt(.5,.5),gs=new ce,Xn=class{constructor(e=new Va,t=new Va,a=new Va,i=new Va,n=new Va,s=new Va){this.planes=[e,t,a,i,n,s]}set(e,t,a,i,n,s){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(a),c[3].copy(i),c[4].copy(n),c[5].copy(s),this}copy(e){let t=this.planes;for(let a=0;a<6;a++)t[a].copy(e.planes[a]);return this}setFromProjectionMatrix(e,t=bn,a=!1){let i=this.planes,n=e.elements,s=n[0],c=n[1],u=n[2],h=n[3],d=n[4],y=n[5],M=n[6],g=n[7],v=n[8],p=n[9],w=n[10],_=n[11],E=n[12],P=n[13],l=n[14],x=n[15];if(i[0].setComponents(h-s,g-d,_-v,x-E).normalize(),i[1].setComponents(h+s,g+d,_+v,x+E).normalize(),i[2].setComponents(h+c,g+y,_+p,x+P).normalize(),i[3].setComponents(h-c,g-y,_-p,x-P).normalize(),a)i[4].setComponents(u,M,w,l).normalize(),i[5].setComponents(h-u,g-M,_-w,x-l).normalize();else if(i[4].setComponents(h-u,g-M,_-w,x-l).normalize(),t===bn)i[5].setComponents(h+u,g+M,_+w,x+l).normalize();else if(t===ca)i[5].setComponents(u,M,w,l).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wn)}intersectsSprite(e){Wn.center.set(0,0,0);let t=uf.distanceTo(e.center);return Wn.radius=.7071067811865476+t,Wn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wn)}intersectsSphere(e){let t=this.planes,a=e.center,i=-e.radius;for(let n=0;n<6;n++)if(t[n].distanceToPoint(a)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let a=0;a<6;a++){let i=t[a];if(gs.x=i.normal.x>0?e.max.x:e.min.x,gs.y=i.normal.y>0?e.max.y:e.min.y,gs.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(gs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let a=0;a<6;a++)if(t[a].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Cs=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let a=this.getUtoTmapping(e);return this.getPoint(a,t)}getPoints(e=5){let t=[];for(let a=0;a<=e;a++)t.push(this.getPoint(a/e));return t}getSpacedPoints(e=5){let t=[];for(let a=0;a<=e;a++)t.push(this.getPointAt(a/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],a,i=this.getPoint(0),n=0;t.push(0);for(let s=1;s<=e;s++)a=this.getPoint(s/e),n+=a.distanceTo(i),t.push(n),i=a;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let a=this.getLengths(),i=0,n=a.length,s;t?s=t:s=e*a[n-1];let c=0,u=n-1,h;for(;c<=u;)if(i=Math.floor(c+(u-c)/2),h=a[i]-s,h<0)c=i+1;else if(h>0)u=i-1;else{u=i;break}if(i=u,a[i]===s)return i/(n-1);let d=a[i],M=a[i+1]-d,g=(s-d)/M;return(i+g)/(n-1)}getTangent(e,t){let i=e-1e-4,n=e+1e-4;i<0&&(i=0),n>1&&(n=1);let s=this.getPoint(i),c=this.getPoint(n),u=t||(s.isVector2?new Pt:new ce);return u.copy(c).sub(s).normalize(),u}getTangentAt(e,t){let a=this.getUtoTmapping(e);return this.getTangent(a,t)}computeFrenetFrames(e,t=!1){let a=new ce,i=[],n=[],s=[],c=new ce,u=new $e;for(let g=0;g<=e;g++){let v=g/e;i[g]=this.getTangentAt(v,new ce)}n[0]=new ce,s[0]=new ce;let h=Number.MAX_VALUE,d=Math.abs(i[0].x),y=Math.abs(i[0].y),M=Math.abs(i[0].z);d<=h&&(h=d,a.set(1,0,0)),y<=h&&(h=y,a.set(0,1,0)),M<=h&&a.set(0,0,1),c.crossVectors(i[0],a).normalize(),n[0].crossVectors(i[0],c),s[0].crossVectors(i[0],n[0]);for(let g=1;g<=e;g++){if(n[g]=n[g-1].clone(),s[g]=s[g-1].clone(),c.crossVectors(i[g-1],i[g]),c.length()>Number.EPSILON){c.normalize();let v=Math.acos(Ce(i[g-1].dot(i[g]),-1,1));n[g].applyMatrix4(u.makeRotationAxis(c,v))}s[g].crossVectors(i[g],n[g])}if(t===!0){let g=Math.acos(Ce(n[0].dot(n[e]),-1,1));g/=e,i[0].dot(c.crossVectors(n[0],n[e]))>0&&(g=-g);for(let v=1;v<=e;v++)n[v].applyMatrix4(u.makeRotationAxis(i[v],g*v)),s[v].crossVectors(i[v],n[v])}return{tangents:i,normals:n,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function Tc(){let b=0,e=0,t=0,a=0;function i(n,s,c,u){b=n,e=c,t=-3*n+3*s-2*c-u,a=2*n-2*s+c+u}return{initCatmullRom:function(n,s,c,u,h){i(s,c,h*(c-n),h*(u-s))},initNonuniformCatmullRom:function(n,s,c,u,h,d,y){let M=(s-n)/h-(c-n)/(h+d)+(c-s)/d,g=(c-s)/d-(u-s)/(d+y)+(u-c)/y;M*=d,g*=d,i(s,c,M,g)},calc:function(n){let s=n*n,c=s*n;return b+e*n+t*s+a*c}}}var ih=new ce,rh=new ce,Wo=new Tc,qo=new Tc,Xo=new Tc,Ri=class extends Cs{constructor(e=[],t=!1,a="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=a,this.tension=i}getPoint(e,t=new ce){let a=t,i=this.points,n=i.length,s=(n-(this.closed?0:1))*e,c=Math.floor(s),u=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/n)+1)*n:u===0&&c===n-1&&(c=n-2,u=1);let h,d;this.closed||c>0?h=i[(c-1)%n]:(rh.subVectors(i[0],i[1]).add(i[0]),h=rh);let y=i[c%n],M=i[(c+1)%n];if(this.closed||c+2<n?d=i[(c+2)%n]:(ih.subVectors(i[n-1],i[n-2]).add(i[n-1]),d=ih),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,v=Math.pow(h.distanceToSquared(y),g),p=Math.pow(y.distanceToSquared(M),g),w=Math.pow(M.distanceToSquared(d),g);p<1e-4&&(p=1),v<1e-4&&(v=p),w<1e-4&&(w=p),Wo.initNonuniformCatmullRom(h.x,y.x,M.x,d.x,v,p,w),qo.initNonuniformCatmullRom(h.y,y.y,M.y,d.y,v,p,w),Xo.initNonuniformCatmullRom(h.z,y.z,M.z,d.z,v,p,w)}else this.curveType==="catmullrom"&&(Wo.initCatmullRom(h.x,y.x,M.x,d.x,this.tension),qo.initCatmullRom(h.y,y.y,M.y,d.y,this.tension),Xo.initCatmullRom(h.z,y.z,M.z,d.z,this.tension));return a.set(Wo.calc(u),qo.calc(u),Xo.calc(u)),a}copy(e){super.copy(e),this.points=[];for(let t=0,a=e.points.length;t<a;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,a=this.points.length;t<a;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,a=e.points.length;t<a;t++){let i=e.points[t];this.points.push(new ce().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Th(b){let e={};for(let t in b){e[t]={};for(let a in b[t]){let i=b[t][a];if(sh(i))i.isRenderTargetTexture?(Tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][a]=null):e[t][a]=i.clone();else if(Array.isArray(i))if(sh(i[0])){let n=[];for(let s=0,c=i.length;s<c;s++)n[s]=i[s].clone();e[t][a]=n}else e[t][a]=i.slice();else e[t][a]=i}}return e}function Ht(b){let e={};for(let t=0;t<b.length;t++){let a=Th(b[t]);for(let i in a)e[i]=a[i]}return e}function sh(b){return b&&(b.isColor||b.isMatrix3||b.isMatrix4||b.isVector2||b.isVector3||b.isVector4||b.isTexture||b.isQuaternion)}function Mi(b,e){return!b||b.constructor===e?b:typeof e.BYTES_PER_ELEMENT=="number"?new e(b):Array.prototype.slice.call(b)}function xs(b){return b!==void 0&&b.inTangents!==void 0&&b.outTangents!==void 0}var mn=class{constructor(e,t,a,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(a),this.sampleValues=t,this.valueSize=a,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,a=this._cachedIndex,i=t[a],n=t[a-1];a:{e:{let s;t:{n:if(!(e<i)){for(let c=a+2;;){if(i===void 0){if(e<n)break n;return a=t.length,this._cachedIndex=a,this.copySampleValue_(a-1)}if(a===c)break;if(n=i,i=t[++a],e<i)break e}s=t.length;break t}if(!(e>=n)){let c=t[1];e<c&&(a=2,n=c);for(let u=a-2;;){if(n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===u)break;if(i=n,n=t[--a-1],e>=n)break e}s=a,a=0;break t}break a}for(;a<s;){let c=a+s>>>1;e<t[c]?s=c:a=c+1}if(i=t[a],n=t[a-1],n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return a=t.length,this._cachedIndex=a,this.copySampleValue_(a-1)}this._cachedIndex=a,this.intervalChanged_(a,n,i)}return this.interpolate_(a,n,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,a=this.sampleValues,i=this.valueSize,n=e*i;for(let s=0;s!==i;++s)t[s]=a[n+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ks=class extends mn{constructor(e,t,a,i){super(e,t,a,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oc,endingEnd:oc}}intervalChanged_(e,t,a){let i=this.parameterPositions,n=e-2,s=e+1,c=i[n],u=i[s];if(c===void 0)switch(this.getSettings_().endingStart){case cc:n=e,c=2*t-a;break;case lc:n=i.length-2,c=t+i[n]-i[n+1];break;default:n=e,c=a}if(u===void 0)switch(this.getSettings_().endingEnd){case cc:s=e,u=2*a-t;break;case lc:s=1,u=a+i[1]-i[0];break;default:s=e-1,u=t}let h=(a-t)*.5,d=this.valueSize;this._weightPrev=h/(t-c),this._weightNext=h/(u-a),this._offsetPrev=n*d,this._offsetNext=s*d}interpolate_(e,t,a,i){let n=this.resultBuffer,s=this.sampleValues,c=this.valueSize,u=e*c,h=u-c,d=this._offsetPrev,y=this._offsetNext,M=this._weightPrev,g=this._weightNext,v=(a-t)/(i-t),p=v*v,w=p*v,_=-M*w+2*M*p-M*v,E=(1+M)*w+(-1.5-2*M)*p+(-.5+M)*v+1,P=(-1-g)*w+(1.5+g)*p+.5*v,l=g*w-g*p;for(let x=0;x!==c;++x)n[x]=_*s[d+x]+E*s[h+x]+P*s[u+x]+l*s[y+x];return n}},Ps=class extends mn{constructor(e,t,a,i){super(e,t,a,i)}interpolate_(e,t,a,i){let n=this.resultBuffer,s=this.sampleValues,c=this.valueSize,u=e*c,h=u-c,d=(a-t)/(i-t),y=1-d;for(let M=0;M!==c;++M)n[M]=s[h+M]*y+s[u+M]*d;return n}},Ns=class extends mn{constructor(e,t,a,i){super(e,t,a,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Ds=class extends mn{interpolate_(e,t,a,i){let n=this.resultBuffer,s=this.sampleValues,c=this.valueSize,u=e*c,h=u-c,d=this.inTangents,y=this.outTangents;if(!d||!y){let v=(a-t)/(i-t),p=1-v;for(let w=0;w!==c;++w)n[w]=s[h+w]*p+s[u+w]*v;return n}let M=c*2,g=e-1;for(let v=0;v!==c;++v){let p=s[h+v],w=s[u+v],_=g*M+v*2,E=y[_],P=y[_+1],l=e*M+v*2,x=d[l],A=d[l+1],T=pf(a,t,E,x,i);n[v]=Rh(T,p,P,A,w)}return n}};function Rh(b,e,t,a,i){let n=1-b;return n*n*n*e+3*n*n*b*t+3*n*b*b*a+b*b*b*i}function bf(b,e,t,a,i){let n=1-b;return 3*n*n*(t-e)+6*n*b*(a-t)+3*b*b*(i-a)}function pf(b,e,t,a,i){let n=(b-e)/(i-e);for(let s=0;s<8;s++){let c=Rh(n,e,t,a,i)-b;if(Math.abs(c)<1e-10)break;let u=bf(n,e,t,a,i);if(Math.abs(u)<1e-10)break;n=Math.max(0,Math.min(1,n-c/u))}return n}var ea=class{constructor(e,t,a,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Mi(t,this.TimeBufferType),this.values=Mi(a,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,a;if(t.toJSON!==this.toJSON)a=t.toJSON(e);else{a={name:e.name,times:Mi(e.times,Array),values:Mi(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(a.interpolation=i),xs(e.settings)&&(a.settings={inTangents:Mi(e.settings.inTangents,Array),outTangents:Mi(e.settings.outTangents,Array)})}return a.type=e.ValueTypeName,a}InterpolantFactoryMethodDiscrete(e){return new Ns(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ps(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ks(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ds(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fr:t=this.InterpolantFactoryMethodDiscrete;break;case As:t=this.InterpolantFactoryMethodLinear;break;case ws:t=this.InterpolantFactoryMethodSmooth;break;case sc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let a="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(a);return Tt("KeyframeTrack:",a),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fr;case this.InterpolantFactoryMethodLinear:return As;case this.InterpolantFactoryMethodSmooth:return ws;case this.InterpolantFactoryMethodBezier:return sc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let a=0,i=t.length;a!==i;++a)t[a]+=e;xs(this.settings)&&(oh(this.settings.inTangents,e),oh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let a=0,i=t.length;a!==i;++a)t[a]*=e;xs(this.settings)&&(ch(this.settings.inTangents,e),ch(this.settings.outTangents,e))}return this}trim(e,t){let a=this.times,i=a.length,n=0,s=i-1;for(;n!==i&&a[n]<e;)++n;for(;s!==-1&&a[s]>t;)--s;if(++s,n!==0||s!==i){n>=s&&(s=Math.max(s,1),n=s-1);let c=this.getValueSize();this.times=a.slice(n,s),this.values=this.values.slice(n*c,s*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(yt("KeyframeTrack: Invalid value size in track.",this),e=!1);let a=this.times,i=this.values,n=a.length;n===0&&(yt("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let c=0;c!==n;c++){let u=a[c];if(typeof u=="number"&&isNaN(u)){yt("KeyframeTrack: Time is not a valid number.",this,c,u),e=!1;break}if(s!==null&&s>u){yt("KeyframeTrack: Out of order keys.",this,c,u,s),e=!1;break}s=u}if(i!==void 0&&Dd(i))for(let c=0,u=i.length;c!==u;++c){let h=i[c];if(isNaN(h)){yt("KeyframeTrack: Value is not a valid number.",this,c,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),a=this.getValueSize(),i=this.getInterpolation()===ws,n=e.length-1,s=1;for(let c=1;c<n;++c){let u=!1,h=e[c],d=e[c+1];if(h!==d&&(c!==1||h!==e[0]))if(i)u=!0;else{let y=c*a,M=y-a,g=y+a;for(let v=0;v!==a;++v){let p=t[y+v];if(p!==t[M+v]||p!==t[g+v]){u=!0;break}}}if(u){if(c!==s){e[s]=e[c];let y=c*a,M=s*a;for(let g=0;g!==a;++g)t[M+g]=t[y+g]}++s}}if(n>0){e[s]=e[n];for(let c=n*a,u=s*a,h=0;h!==a;++h)t[u+h]=t[c+h];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*a)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),a=this.constructor,i=new a(this.name,e,t);return i.createInterpolant=this.createInterpolant,xs(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function oh(b,e){for(let t=0,a=b.length;t!==a;t+=2)b[t]+=e}function ch(b,e){for(let t=0,a=b.length;t!==a;t+=2)b[t]*=e}ea.prototype.ValueTypeName="";ea.prototype.TimeBufferType=Float32Array;ea.prototype.ValueBufferType=Float32Array;ea.prototype.DefaultInterpolation=As;var gn=class extends ea{constructor(e,t,a){super(e,t,a)}};gn.prototype.ValueTypeName="bool";gn.prototype.ValueBufferType=Array;gn.prototype.DefaultInterpolation=fr;gn.prototype.InterpolantFactoryMethodLinear=void 0;gn.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends ea{constructor(e,t,a,i){super(e,t,a,i)}};Fs.prototype.ValueTypeName="color";var Ls=class extends ea{constructor(e,t,a,i){super(e,t,a,i)}};Ls.prototype.ValueTypeName="number";var Us=class extends mn{constructor(e,t,a,i){super(e,t,a,i)}interpolate_(e,t,a,i){let n=this.resultBuffer,s=this.sampleValues,c=this.valueSize,u=(a-t)/(i-t),h=e*c;for(let d=h+c;h!==d;h+=4)Vt.slerpFlat(n,0,s,h-c,s,h,u);return n}},gr=class extends ea{constructor(e,t,a,i){super(e,t,a,i)}InterpolantFactoryMethodLinear(e){return new Us(this.times,this.values,this.getValueSize(),e)}};gr.prototype.ValueTypeName="quaternion";gr.prototype.InterpolantFactoryMethodSmooth=void 0;var xn=class extends ea{constructor(e,t,a){super(e,t,a)}};xn.prototype.ValueTypeName="string";xn.prototype.ValueBufferType=Array;xn.prototype.DefaultInterpolation=fr;xn.prototype.InterpolantFactoryMethodLinear=void 0;xn.prototype.InterpolantFactoryMethodSmooth=void 0;var Os=class extends ea{constructor(e,t,a,i){super(e,t,a,i)}};Os.prototype.ValueTypeName="vector";var zs=class{constructor(e,t,a){let i=this,n=!1,s=0,c=0,u,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=a,this._abortController=null,this.itemStart=function(d){c++,n===!1&&i.onStart!==void 0&&i.onStart(d,s,c),n=!0},this.itemEnd=function(d){s++,i.onProgress!==void 0&&i.onProgress(d,s,c),s===c&&(n=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(d){i.onError!==void 0&&i.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),u?u(d):d},this.setURLModifier=function(d){return u=d,this},this.addHandler=function(d,y){return h.push(d,y),this},this.removeHandler=function(d){let y=h.indexOf(d);return y!==-1&&h.splice(y,2),this},this.getHandler=function(d){for(let y=0,M=h.length;y<M;y+=2){let g=h[y],v=h[y+1];if(g.global&&(g.lastIndex=0),g.test(d))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ih=new zs,Bs=class{constructor(e){this.manager=e!==void 0?e:Ih,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let a=this;return new Promise(function(i,n){a.load(e,i,t,n)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Bs.DEFAULT_MATERIAL_NAME="__DEFAULT";var xr=class extends Pa{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},yr=class extends xr{constructor(e,t,a){super(e,a),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pa.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Jo=new $e,lh=new ce,hh=new ce,js=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.mapType=Sc,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xn,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new Ei(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;lh.setFromMatrixPosition(e.matrixWorld),t.position.copy(lh),hh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,a,i){Jo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),a.setFromProjectionMatrix(Jo,e.coordinateSystem,e.reversedDepth);let n=this._frameExtents,s=i?i.z/n.x:1,c=i?i.w/n.y:1,u=i?i.x/n.x:0,h=i?i.y/n.y:0;e.coordinateSystem===ca||e.reversedDepth?t.set(.5*s,0,0,.5*s+u,0,.5*c,0,.5*c+h,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+u,0,.5*c,0,.5*c+h,0,0,.5,.5,0,0,0,1),t.multiply(Jo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ys=new ce,vs=new Vt,ka=new ce,vr=class extends Pa{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ys,vs,ka),ka.x===1&&ka.y===1&&ka.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ys,vs,ka.set(1,1,1)).invert()}updateWorldMatrix(e,t,a=!1){let i=super.updateWorldMatrix(e,t,a);return this.matrixWorld.decompose(ys,vs,ka),ka.x===1&&ka.y===1&&ka.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ys,vs,ka.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},un=new ce,dh=new Pt,fh=new Pt,Mr=class extends vr{constructor(e=50,t=1,a=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=a,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=br*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return br*2*Math.atan(Math.tan(hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,a){un.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(un.x,un.y).multiplyScalar(-e/un.z),un.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(un.x,un.y).multiplyScalar(-e/un.z)}getViewSize(e,t){return this.getViewBounds(e,dh,fh),t.subVectors(fh,dh)}setViewOffset(e,t,a,i,n,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=a,this.view.offsetY=i,this.view.width=n,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(hr*.5*this.fov)/this.zoom,a=2*t,i=this.aspect*a,n=-.5*i,s=this.view;if(this.view!==null&&this.view.enabled){let u=s.fullWidth,h=s.fullHeight;n+=s.offsetX*i/u,t-=s.offsetY*a/h,i*=s.width/u,a*=s.height/h}let c=this.filmOffset;c!==0&&(n+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+i,t,t-a,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ii=class extends vr{constructor(e=-1,t=1,a=1,i=-1,n=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=a,this.bottom=i,this.near=n,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,a,i,n,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=a,this.view.offsetY=i,this.view.width=n,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,i=(this.top+this.bottom)/2,n=a-e,s=a+e,c=i+t,u=i-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=h*this.view.offsetX,s=n+h*this.view.width,c-=d*this.view.offsetY,u=c-d*this.view.height}this.projectionMatrix.makeOrthographic(n,s,c,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},uc=class extends js{constructor(){super(new Ii(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_r=class extends xr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pa.DEFAULT_UP),this.updateMatrix(),this.target=new Pa,this.shadow=new uc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Rc="\\[\\]\\.:\\/",mf=new RegExp("["+Rc+"]","g"),Ic="[^"+Rc+"]",gf="[^"+Rc.replace("\\.","")+"]",xf=/((?:WC+[\/:])*)/.source.replace("WC",Ic),yf=/(WCOD+)?/.source.replace("WCOD",gf),vf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ic),Mf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ic),_f=new RegExp("^"+xf+yf+vf+Mf+"$"),wf=["material","materials","bones","map"],Ms=["__proto__","constructor","prototype"],bc=class{constructor(e,t,a){let i=a||at.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let a=this._targetGroup.nCachedObjects_,i=this._bindings[a];i!==void 0&&i.getValue(e,t)}setValue(e,t){let a=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=a.length;i!==n;++i)a[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,a=e.length;t!==a;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,a=e.length;t!==a;++t)e[t].unbind()}},at=class b{constructor(e,t,a){this.path=t,this.parsedPath=a||b.parseTrackName(t),this.node=b.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,a){return e&&e.isAnimationObjectGroup?new b.Composite(e,t,a):new b(e,t,a)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(mf,"")}static parseTrackName(e){let t=_f.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let a={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=a.nodeName&&a.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let n=a.nodeName.substring(i+1);wf.indexOf(n)!==-1&&(a.nodeName=a.nodeName.substring(0,i),a.objectName=n)}if(a.propertyName===null||a.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return a}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let a=e.skeleton.getBoneByName(t);if(a!==void 0)return a}if(e.children){let a=function(n){for(let s=0;s<n.length;s++){let c=n[s];if(c.name===t||c.uuid===t)return c;let u=a(c.children);if(u)return u}return null},i=a(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let a=this.resolvedProperty;for(let i=0,n=a.length;i!==n;++i)e[t++]=a[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let a=this.resolvedProperty;for(let i=0,n=a.length;i!==n;++i)a[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let a=this.resolvedProperty;for(let i=0,n=a.length;i!==n;++i)a[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let a=this.resolvedProperty;for(let i=0,n=a.length;i!==n;++i)a[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,a=t.objectName,i=t.propertyName,n=t.propertyIndex;if(e||(e=b.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ms.includes(a)||Ms.includes(t.objectIndex)||Ms.includes(i)||Ms.includes(n)){yt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(a){let h=t.objectIndex;switch(a){case"materials":if(!e.material){yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===h){h=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[a]===void 0){yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[a]}if(h!==void 0){if(e[h]===void 0){yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let s=e[i];if(s===void 0){let h=t.nodeName;yt("PropertyBinding: Trying to update property for track: "+h+"."+i+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(n!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[n]!==void 0&&(n=e.morphTargetDictionary[n])}if(s[n]===void 0){yt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}u=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(u=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};at.Composite=bc;at.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};at.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};at.prototype.GetterByBindingType=[at.prototype._getValue_direct,at.prototype._getValue_array,at.prototype._getValue_arrayElement,at.prototype._getValue_toArray];at.prototype.SetterByBindingTypeAndVersioning=[[at.prototype._setValue_direct,at.prototype._setValue_direct_setNeedsUpdate,at.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[at.prototype._setValue_array,at.prototype._setValue_array_setNeedsUpdate,at.prototype._setValue_array_setMatrixWorldNeedsUpdate],[at.prototype._setValue_arrayElement,at.prototype._setValue_arrayElement_setNeedsUpdate,at.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[at.prototype._setValue_fromArray,at.prototype._setValue_fromArray_setNeedsUpdate,at.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ap=new Float32Array(1);var pc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,a,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,a,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let a=0;a<4;a++)this.elements[a]=e[a+t];return this}set(e,t,a,i){let n=this.elements;return n[0]=e,n[2]=t,n[1]=a,n[3]=i,this}};var uh=new ce,_s=new ce,_i=new ce,wi=new ce,Ko=new ce,Sf=new ce,Af=new ce,wr=class{constructor(e=new ce,t=new ce){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){uh.subVectors(e,this.start),_s.subVectors(this.end,this.start);let a=_s.dot(_s);if(a===0)return 0;let n=_s.dot(uh)/a;return t&&(n=Ce(n,0,1)),n}closestPointToPoint(e,t,a){let i=this.closestPointToPointParameter(e,t);return this.delta(a).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=Sf,a=Af){let i=10000000000000001e-32,n,s,c=this.start,u=e.start,h=this.end,d=e.end;_i.subVectors(h,c),wi.subVectors(d,u),Ko.subVectors(c,u);let y=_i.dot(_i),M=wi.dot(wi),g=wi.dot(Ko);if(y<=i&&M<=i)return t.copy(c),a.copy(u),t.distanceToSquared(a);if(y<=i)n=0,s=g/M,s=Ce(s,0,1);else{let v=_i.dot(Ko);if(M<=i)s=0,n=Ce(-v/y,0,1);else{let p=_i.dot(wi),w=y*M-p*p;w!==0?n=Ce((p*g-v*M)/w,0,1):n=0,s=(p*n+g)/M,s<0?(s=0,n=Ce(-v/y,0,1)):s>1&&(s=1,n=Ce((p-v)/y,0,1))}}return t.copy(c).addScaledVector(_i,n),a.copy(u).addScaledVector(wi,s),t.distanceToSquared(a)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");var Ef=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Rf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,If=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Nf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Df=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Ff=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Of=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,zf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Bf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Kf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Yf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Zf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$f=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tu="gl_FragColor = linearToOutputTexel( gl_FragColor );",au=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,iu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ru=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,su=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ou=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,cu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,du=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fu=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,uu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pu=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mu=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,gu=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,xu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yu=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mu=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_u=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,wu=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Su=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Au=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Eu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tu=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Ru=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Iu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ku=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Du=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Fu=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ou=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zu=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ju=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Gu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Hu=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Wu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ju=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Ku=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$u=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,tb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ab=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ib=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ob=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,cb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,lb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,hb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,db=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ub=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,pb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,yb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,vb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Mb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,_b=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Sb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ab=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Eb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rb=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ib=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Pb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Nb=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Db=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Fb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ub=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ob=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Bb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Hb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,qb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Xb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Yb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$b=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ep=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ap=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,np=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ip=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ze={alphahash_fragment:Ef,alphahash_pars_fragment:Tf,alphamap_fragment:Rf,alphamap_pars_fragment:If,alphatest_fragment:Cf,alphatest_pars_fragment:kf,aomap_fragment:Pf,aomap_pars_fragment:Nf,batching_pars_vertex:Df,batching_vertex:Ff,begin_vertex:Lf,beginnormal_vertex:Uf,bsdfs:Of,iridescence_fragment:zf,bumpmap_pars_fragment:Bf,clipping_planes_fragment:jf,clipping_planes_pars_fragment:Gf,clipping_planes_pars_vertex:Vf,clipping_planes_vertex:Hf,color_fragment:Wf,color_pars_fragment:qf,color_pars_vertex:Xf,color_vertex:Jf,common:Kf,defaultnormal_vertex:Yf,displacementmap_pars_vertex:Zf,displacementmap_vertex:Qf,emissivemap_fragment:$f,emissivemap_pars_fragment:eu,colorspace_fragment:tu,colorspace_pars_fragment:au,envmap_fragment:nu,envmap_common_pars_fragment:iu,envmap_pars_fragment:ru,envmap_pars_vertex:su,envmap_physical_pars_fragment:gu,envmap_vertex:ou,fog_vertex:cu,fog_pars_vertex:lu,fog_fragment:hu,fog_pars_fragment:du,gradientmap_pars_fragment:fu,lightmap_pars_fragment:uu,lights_lambert_fragment:bu,lights_lambert_pars_fragment:pu,lights_pars_begin:mu,lights_toon_fragment:xu,lights_toon_pars_fragment:yu,lights_phong_fragment:vu,lights_phong_pars_fragment:Mu,lights_physical_fragment:_u,lights_physical_pars_fragment:wu,lights_fragment_begin:Su,lights_fragment_maps:Au,lights_fragment_end:Eu,lightprobes_pars_fragment:Tu,logdepthbuf_fragment:Ru,logdepthbuf_pars_fragment:Iu,logdepthbuf_pars_vertex:Cu,logdepthbuf_vertex:ku,map_fragment:Pu,map_pars_fragment:Nu,map_particle_fragment:Du,map_particle_pars_fragment:Fu,metalnessmap_fragment:Lu,metalnessmap_pars_fragment:Uu,morphinstance_vertex:Ou,morphcolor_vertex:zu,morphnormal_vertex:Bu,morphtarget_pars_vertex:ju,morphtarget_vertex:Gu,normal_fragment_begin:Vu,normal_fragment_maps:Hu,normal_pars_fragment:Wu,normal_pars_vertex:qu,normal_vertex:Xu,normalmap_pars_fragment:Ju,clearcoat_normal_fragment_begin:Ku,clearcoat_normal_fragment_maps:Yu,clearcoat_pars_fragment:Zu,iridescence_pars_fragment:Qu,opaque_fragment:$u,packing:eb,premultiplied_alpha_fragment:tb,project_vertex:ab,dithering_fragment:nb,dithering_pars_fragment:ib,roughnessmap_fragment:rb,roughnessmap_pars_fragment:sb,shadowmap_pars_fragment:ob,shadowmap_pars_vertex:cb,shadowmap_vertex:lb,shadowmask_pars_fragment:hb,skinbase_vertex:db,skinning_pars_vertex:fb,skinning_vertex:ub,skinnormal_vertex:bb,specularmap_fragment:pb,specularmap_pars_fragment:mb,tonemapping_fragment:gb,tonemapping_pars_fragment:xb,transmission_fragment:yb,transmission_pars_fragment:vb,uv_pars_fragment:Mb,uv_pars_vertex:_b,uv_vertex:wb,worldpos_vertex:Sb,background_vert:Ab,background_frag:Eb,backgroundCube_vert:Tb,backgroundCube_frag:Rb,cube_vert:Ib,cube_frag:Cb,depth_vert:kb,depth_frag:Pb,distance_vert:Nb,distance_frag:Db,equirect_vert:Fb,equirect_frag:Lb,linedashed_vert:Ub,linedashed_frag:Ob,meshbasic_vert:zb,meshbasic_frag:Bb,meshlambert_vert:jb,meshlambert_frag:Gb,meshmatcap_vert:Vb,meshmatcap_frag:Hb,meshnormal_vert:Wb,meshnormal_frag:qb,meshphong_vert:Xb,meshphong_frag:Jb,meshphysical_vert:Kb,meshphysical_frag:Yb,meshtoon_vert:Zb,meshtoon_frag:Qb,points_vert:$b,points_frag:ep,shadow_vert:tp,shadow_frag:ap,sprite_vert:np,sprite_frag:ip};var me={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},Ch={basic:{uniforms:Ht([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Ht([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Ht([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Ht([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Ht([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new rt(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Ht([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Ht([me.points,me.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Ht([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Ht([me.common,me.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Ht([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Ht([me.sprite,me.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distance:{uniforms:Ht([me.common,me.displacementmap,{referencePosition:{value:new ce},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distance_vert,fragmentShader:ze.distance_frag},shadow:{uniforms:Ht([me.lights,me.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};Ch.physical={uniforms:Ht([Ch.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};var rp=new ke;rp.set(-1,0,0,0,1,0,0,0,1);var Xv={[mc]:"LINEAR_TONE_MAPPING",[gc]:"REINHARD_TONE_MAPPING",[xc]:"CINEON_TONE_MAPPING",[yc]:"ACES_FILMIC_TONE_MAPPING",[Mc]:"AGX_TONE_MAPPING",[_c]:"NEUTRAL_TONE_MAPPING",[vc]:"CUSTOM_TONE_MAPPING"};var Jv=new Float32Array(16),Kv=new Float32Array(9),Yv=new Float32Array(4);var Zv={[mc]:"Linear",[gc]:"Reinhard",[xc]:"Cineon",[yc]:"ACESFilmic",[Mc]:"AgX",[_c]:"Neutral",[vc]:"Custom"};var Qv={[bh]:"SHADOWMAP_TYPE_PCF",[ph]:"SHADOWMAP_TYPE_VSM"};var $v={[yh]:"ENVMAP_MODE_REFRACTION"};var eM={[mh]:"ENVMAP_BLENDING_MULTIPLY",[gh]:"ENVMAP_BLENDING_MIX",[xh]:"ENVMAP_BLENDING_ADD"};var sp=new ke;sp.set(-1,0,0,0,1,0,0,0,1);var tM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function kh(b,e,t){let a=new Float32Array(b.buffer),i=new Int32Array(b.buffer),n=i[0],s=i[1],c=2+n*17,u=c+s*14;for(let T of t)T.start=u,u+=T.count*n*10;if(u!==a.length||e.length!==20*s)throw Error("\u89D2\u8272\u9AA8\u67B6\u6216\u52A8\u4F5C\u6570\u636E\u4E0D\u7B26");let h=new Vt,d=new ce,y=new ce,M=new Vt,g=new Vt,v=new Vt,p=Array.from({length:n},(T,D)=>({bind:new $e().fromArray(a,2+n+D*16),world:new $e,skin:new $e,parent:i[2+D],lower:[19,21,31,32,36,37].includes(D)})),w=a.slice(t[0].start,t[0].start+n*10),_=w.slice(),E=new Uint16Array(e.buffer),P=Ge.lerp;function l(T,D,B=!1){let H=(B?D%1:Math.min(1,D))*(B?T.count:T.count-1),Y=Math.floor(H);return[T.start+Y*n*10,T.start+(B?(Y+1)%T.count:Math.min(T.count-1,Y+1))*n*10,H-Y]}function x(T){let D=t[T],B=1/0,H=0;for(let Y=0;Y<D.count;Y++){let le=0;for(let Q of[19,21,31,32,37,36]){let $=Q*10+3;le+=(1-Math.abs(h.fromArray(w,$).dot(M.fromArray(a,D.start+Y*n*10+$))))*(Q<30?3:1)}le<B&&(B=le,H=Y/D.count)}return H}function A(T,D,B,H,Y,le,Q,$,ne=0,te=0){let[q,ye,Ee]=l(t[T],D,T<3),[Pe,We,se]=l(H,Y,!0);for(let Le=0;Le<n;Le++,q+=10,ye+=10,Pe+=10,We+=10){let Ae=p[Le],Be=Le*10,Mt=T===13?Ge.smoothstep(D,.12,.37)*(1-Ge.smoothstep(D,.56,.8)):0,St=Q*(Ae.lower?.976:Le===3?.64:.17),Ve=Math.min(1,St+(Ae.lower?Mt*(Le===19||Le===21?.28:.19):0)+le*(Ae.lower?1:Le===3?.86:.57)),At=Ge.smootherstep(Math.min(1,B*(Ae.lower?T>=3&&T<12?1:T===13?.93:1.14:1)),0,1);h.fromArray(a,q+3).normalize().slerp(M.fromArray(a,ye+3).normalize(),Ee),Ve>0&&h.slerp(M.fromArray(a,Pe+3).normalize().slerp(g.fromArray(a,We+3).normalize(),se),Ve),At<1?M.fromArray(_,Be+3).normalize().slerp(h,At).toArray(w,Be+3):h.toArray(w,Be+3),h.fromArray(w,Be+3);for(let Qe=0;Qe<10;Qe++){Qe===3&&(Qe=7);let ta=P(a[q+Qe],a[ye+Qe],Ee);Ve>0&&(ta=P(ta,P(a[Pe+Qe],a[We+Qe],se),Ve)),w[Be+Qe]=P(_[Be+Qe],ta,At)}if(Le===4&&te&&h.multiply(v.set(0,te*.064,0,1).normalize()),(Le===13||Le===14||Le===15)&&ne){let Qe=ne*(1+.17*(Le-13));h.multiply(v.set(0,Qe*.036,Qe*.016,1).normalize())}$&&Le===4&&h.multiply(v.set(0,0,$*.19,1).normalize()),Ae.world.compose(d.fromArray(w,Be),h,y.fromArray(w,Be+7)),Le&&Ae.world.premultiply(p[Ae.parent].world),Ae.skin.multiplyMatrices(Ae.world,Ae.bind)}if(T>=12){let Le=new ce().setFromMatrixPosition(p[3].world),Ae=new ce().setFromMatrixPosition(p[9].world).sub(Le),Be=Ge.clamp(Math.atan2(Ae.x,Math.max(.16,Ae.y)),-.331,.331)*Ge.smoothstep(D,.05,.24)*(1-Ge.smoothstep(D,.68,.87))*.84,Mt=new $e().makeTranslation(...Le).multiply(new $e().makeRotationZ(Be*.39)).multiply(new $e().makeTranslation(-Le.x,-Le.y,-Le.z)),St=new ce().setFromMatrixPosition(p[4].world),Ve=Mt.clone().multiply(new $e().makeTranslation(...St)).multiply(new $e().makeRotationZ(Be*.68)).multiply(new $e().makeTranslation(-St.x,-St.y,-St.z));for(let At=3;At<n;At++){let Qe=At;for(;Qe>4;)Qe=p[Qe].parent;(Qe===3||Qe===4)&&p[At].skin.premultiply(Qe===4?Ve:Mt)}}for(let Le=0,Ae=c;Le<s;Le++,Ae+=14){let Be=a[Ae],Mt=a[Ae+1],St=a[Ae+2],Ve=a[Ae+3],At=a[Ae+4],Qe=a[Ae+5],ta=0,Mn=0,xe=0,bt=0,we=0,be=0;for(let zt=0;zt<4;zt++){let qe=a[Ae+10+zt];if(!qe)continue;let Te=p[i[Ae+6+zt]].skin.elements;ta+=(Te[0]*Be+Te[4]*Mt+Te[8]*St+Te[12])*qe,Mn+=(Te[1]*Be+Te[5]*Mt+Te[9]*St+Te[13])*qe,xe+=(Te[2]*Be+Te[6]*Mt+Te[10]*St+Te[14])*qe,bt+=(Te[0]*Ve+Te[4]*At+Te[8]*Qe)*qe,we+=(Te[1]*Ve+Te[5]*At+Te[9]*Qe)*qe,be+=(Te[2]*Ve+Te[6]*At+Te[10]*Qe)*qe}let nt=10*Le;E[nt]=Math.round((ta+6)*5461.25),E[nt+1]=Math.round((Mn+5)*5461.25),E[nt+2]=Math.round((xe+6)*5461.25);let ot=127/Math.sqrt(bt*bt+we*we+be*be+1e-10);e[nt*2+8]=Math.round(bt*ot),e[nt*2+9]=Math.round(we*ot),e[nt*2+10]=Math.round(be*ot)}}return{align:x,apply:A,foot:T=>new ce().setFromMatrixPosition(p[T?37:36].world),save:()=>_.set(w)}}var rM=(function(){var b="b9H79Tebbbe9ok9Geueu9Geub9Gbb9Gruuuuuuueu9Gvuuuuueu9Gduueu9Gluuuueu9Gvuuuuub9Gouuuuuub9Gluuuub9GiuuueuiE8AdilveoveovrrwrrrDDoDrbqqbelve9Weiiviebeoweuecj:Gdkr:PlCo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8F9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWV9mW4W2be8A9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWVbd8F9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWV9c9V919U9KbiE9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949wWV79P9V9UblY9TW79O9V9Wt9FW9U9J9V9KW69U9KW949c919M9MWVbv8E9TW79O9V9Wt9FW9U9J9V9KW69U9KW949c919M9MWV9c9V919U9Kbo8A9TW79O9V9Wt9FW9U9J9V9KW69U9KW949wWV79P9V9UbrE9TW79O9V9Wt9FW9U9J9V9KW69U9KW949tWG91W9U9JWbwa9TW79O9V9Wt9FW9U9J9V9KW69U9KW949tWG91W9U9JW9c9V919U9KbDL9TW79O9V9Wt9FW9U9J9V9KWS9P2tWV9p9JtbqK9TW79O9V9Wt9FW9U9J9V9KWS9P2tWV9r919HtbkL9TW79O9V9Wt9FW9U9J9V9KWS9P2tWVT949WbxY9TW79O9V9Wt9FW9U9J9V9KWS9P2tWVJ9V29VVbmE9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94J9H9J9OWbza9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94J9H9J9OW9ttV9P9WbHa9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9WbOK9TW79O9V9Wt9F79W9Ht9P9H29t9VVt9sW9T9H9WbAl79IV9RbXDwebcekdKYq:Nf8Adbk;wadhud9:8Jjjjjbc;qw9Rgr8KjjjjbcbhwdnaeTmbabcbyd;i:I:cjbaoaocb9iEgDc:GeV86bbarc;adfcbcjdz:xjjjb8AdnaiTmbarc;adfadalz:wjjjb8Akarc;abfalfcbcbcjdal9RalcFe0Ez:xjjjb8Aarc;abfarc;adfalz:wjjjb8Aar9cb83iUar9cb83i8War9cb83iyar9cb83iaar9cb83iKar9cb83izar9cb83iwar9cb83ibcj;abal9Uc;WFbGcjdalca0Ehqdnaicd6mbavcd9imbaDTmbadcefhkaqci2gxal2hmarc;alfclfhParc;qlfceVhsarc;qofclVhzcbhHincdhOcbhAdnavci6mbar9cb83i;Ooar9cb83i;Goar9cb83i;yoar9cb83i;qoadaHfgoybbhCcbhXincbhwcbhQdninaoalfhLaoybbgKaC7aQVhQawcP0meaLhoaKhCawcefgwaXfai6mbkkcbhCarc;qofhwincwhYcwh8AdnaQaC93gocFeGgEcs0mbclh8AaEci0mbcdcbaEEh8Akdnaocw4cFeGgEcs0mbclhYaEci0mbcdcbaEEhYkaYa8AfhEawydbh3cwhYcwh8Adnaocz4cFeGg5cs0mbclh8Aa5ci0mbcdcba5Eh8AkaEa3fhEdnaocFFFFb0mbclhYaocFFF8F0mbcbcdaocjjjw6EhYkawaEa8AfaYfBdbawclfhwaCcefgCcw9hmbkaLhoaKhCaXczfgXai6mbkcbhocehwazhQinawaoaQydbarc;qofaocdtfydb6EhoaQclfhQawcefgwcw9hmbkaoclthAcihOkcbhEarc;qlfcbcjdz:xjjjb8AarcbBd;ilar9cb83i;aladh8Eaqh8Fakh3inarc;qlfadaEaEcb9h9Ral2falz:wjjjb8Aaia8Faia8F6EhadnaqaiaE9RaEaqfai6EgKcsfc9WGgoaK9nmbarc;qofaKfcbaoaK9Rz:xjjjb8AkadaEal2fhhcbhginagaAVcl4hXarc;alfagcdtfh8JaHh8Kcbh8Lina8LaHfhwdndndndndndndnagPlbedibkaKTmvahawfhoarc;qlfawfRbbhQarc;qofhwaahCinawaoRbbgYaQ9RgQcetaQcKtc8F91786bbawcefhwaoalfhoaYhQaEaCcufgC9hmbxvkkaKTmla8Kc9:Ghoa8LcitcwGh8Aarc;qlfawceVfRbbcwtarc;qlfawc9:GfRbbVhQarc;qofhwaahCinawa3aofRbbcwta8EaofRbbVgYaQ9RgQcetaQcztc8F917cFFiGa8A486bbaoalfhoawcefhwaYhQaEaCcufgC9hmbxlkkasa8Kc98GgQfhoa3aQfhYarc;qlfawc98GgQfRbbhCcwhwinaoRbbawtaCVhCaocefhoawcwfgwca9hmbxdkkaKTmdxekaKTmea8Lcith5ahaQfh8AcbhLina8ARbbhQcwhoaYhwinawRbbaotaQVhQawcefhwaocwfgoca9hmbkarc;qofaLfaQaC7aX93a5486bbaYalfhYa8Aalfh8AaQhCaLcefgLaK9hmbkka8Jydbh8AcbhLarc;qofhoincdhQcbhwinaQaoawfRbbcb9hfhQawcefgwcz9hmbkclhCcbhwinaCaoawfRbbcd0fhCawcefgwcz9hmbkcwhYcbhwinaYaoawfRbbcP0fhYawcefgwcz9hmbkaQaCaQaC6EgwaYawaY6Egwczawcz6Ea8Afh8AaoczfhoaLczfgLaK6mbka8Ja8ABdbka8Kcefh8Ka8Lcefg8Lcl9hmbkagcefggaO9hmbka8Eamfh8Ea8Faxfh8Fa3amfh3aEaxfgEai6mbkcbhocehwaPhQinawaoaQydbarc;alfaocdtfydb6EhoaQclfhQaOawcefgw9hmbkaraHcd4faAcdVaoaocdSE86bbaHclfgHal6mbkkabaefhgabcefhoalcd4g8McbaDEhkadcefh8Narc;abfceVhecbhmdndninaiam9nmearc;qofcbcjdz:xjjjb8Aagao9Rak6mdadamal2gwfhxcbhHa8Nawfhzaocbakz:xjjjbg8Fakfh3aqaiam9Ramaqfai6Egscsfgocl4cifcd4hOaoc9WGg8JThPindndndndndndndndndndnaDTmbaraHcd4fRbbgQciGPlbedlbkasTmdaxaHfhoarc;abfaHfRbbhQarc;qofhwashCinawaoRbbgYaQ9RgQcetaQcKtc8F91786bbawcefhwaoalfhoaYhQaCcufgCmbxikkasTmiaHcitcwGh8Aarc;abfaHceVfRbbcwtarc;abfaHc9:GgofRbbVhQaxaofhoarc;qofhwashCinawao8VbbgYaQ9RgQcetaQcztc8F917cFFiGa8A486bbawcefhwaoalfhoaYhQaCcufgCmbxikkaeaHc98Gg8Afhoaza8AfhYarc;abfa8AfRbbhCcwhwinaoRbbawtaCVhCaocefhoawcwfgwca9hmbkasTmdaQcl4hKaHcitcKGhEaxa8Afh8AcbhLina8ARbbhQcwhoaYhwinawRbbaotaQVhQawcefhwaocwfgoca9hmbkarc;qofaLfaQaC7aK93aE486bbaYalfhYa8Aalfh8AaQhCaLcefgLas9hmbkkaDmbcbhoxlka8JTmbcbhodninarc;qofaofgwcwf8Pibaw8Pib:e9qTmeaoczfgoa8J9pmdxbkkdnavmbcehoxikcbh8AaOhLaOhKinarc;qofa8Afgocwf8Pibhyao8Pibh8PcdhQcbhwinaQaoawfRbbcb9hfhQawcefgwcz9hmbkclhCcbhwinaCaoawfRbbcd0fhCawcefgwcz9hmbkcwhYcbhwinaYaoawfRbbcP0fhYawcefgwcz9hmbkaQaCaQaC6EgoaYaoaY6Egoczaocz6EaKfhKaocucbaya8P:e9cb9sEgwaoaw6EaLfhLa8Aczfg8Aa8J9pmdxbkka8FaHcd4fgoaoRbbcdaHcetcoGtV86bbxikdnaLas6mbaKas6mba8FaHcd4fgoaoRbbciaHcetcoGtV86bbaga39Ras6mra3arc;qofasz:wjjjbasfh3xikaLaK9phoka8FaHcd4fgwawRbbaoaHcetcoGtV86bbkaga39RaO6mla3cbaOz:xjjjbgaaOfhKdndna8JmbaPhoxekdnagaK9RcK9pmbaPhoxekaocdtc:q:G:cjbfcj:G:cjbaDEg3ydxghcetc;:FFFeGhAcuhEcuahtcu7cFeGh8Ecbh8Karc;qofhQinarc;qofa8KfhXczh8AdndndnahPDbeeeeeeedekcucbaXcwf8PibaX8Pib:e9cb9sEh8AxekcbhoaAh8Aina8Aa8EaQaofRbb9nfh8Aaocefgocz9hmbkkcih5cbhYinczhwdndndna3aYcdtfydbgLPDbeeeeeeedekcucbaXcwf8PibaX8Pib:e9cb9sEhwxekaLcetc;:FFFeGhwcuaLtcu7cFeGhCcbhoinawaCaQaofRbb9nfhwaocefgocz9hmbkkdndnawa8A6mbaLaE9hmeawa8A9hmea3a5cdtfydbcwSmekaYh5awh8AkaYcefgYci9hmbkaaa8Kco4fgoaoRbba5a8Kci4coGtV86bbdndndna3a5cdtfydbgEPDdbbbbbbbebkdncwaE9Tg5TmbcuaEtcu7hwdndnaEceSmbcbh8LaQhXinaXhoa5hYcbhCinaoRbbg8AawcFeGgLa8AaL6EaCaEtVhCaocefhoaYcufgYmbkaKaC86bbaXa5fhXaKcefhKa8La5fg8Lcz6mbxdkkcbh8LaQhXinaXhoa5hYcbhCinaoRbbg8AawcFeGgLa8AaL6EaCcetVhCaocefhoaYcufgYmbkaKaC:T9cFe:d9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:9ca188bbaXa5fhXaKcefhKa8La5fg8Lcz6mbkkcbhoinaKaQaofRbbgC86bbaKaCawcFeG9pfhKaocefgocz9hmbxikkdnaEceSmbinaKcb86bbaKcefhKxbkkinaKcb86bbaKcefhKxbkkaKaX8Pbw83bwaKaX8Pbb83bbaKczfhKka8Kczfg8Ka8J9pgomeaQczfhQagaK9RcK9pmbkkaoTmlaKh3aKTmlkaHcefgHal9hmbkarc;abfaxascufal2falz:wjjjb8Aasamfhma3hoa3mbkcbhwxdkdnagao9RakalfgwcKcaaDEgQawaQ0EgC9pmbcbhwxdkdnawaQ9pmbaocbaCaw9Rgwz:xjjjbawfhokaoarc;adfalz:wjjjbalfhodnaDTmbaoara8Mz:wjjjba8Mfhokaoab9Rhwxekcbhwkarc;qwf8Kjjjjbawk5babaeadaialcdcbyd;i:I:cjbz:bjjjbk9reduaecd4gdaefgicaaica0Ecj;abae9Uc;WFbGcjdaeca0Egicl4cifcd4aifae2adfabaifcufai9U2fcefkmbcbabBd;i:I:cjbk;HPeLu8Jjjjjbc;ae9Rgl8Kjjjjbcbhvdnaeaici9UgocHf6mbabcbyd;m:I:cjbgrc;GeV86bbalc;abfcFecjez:xjjjb8Aal9cu83iUal9cu83i8Wal9cu83iyal9cu83iaal9cu83iKal9cu83izal9cu83iwal9cu83ibabaefc9WfhwabcefgDaofhednaiTmbcmcsarcb9kgqEhkcbhxcbhmcbhPcbhscbhzindnaeaw9nmbcbhvxikazcufhvadaPcdtfgHydbhOaHcwfydbhAaHclfydbhCcbhXdndndninalc;abfavcsGcitfgoydlhQdndndnaoydbgoaO9hmbaQaCSmekdnaoaC9hmbaQaA9hmbaXcefhXxekaoaA9hmeaQaO9hmeaXcdfhXkaXc870mdascufhvaHaXcdtgAcxGgoyd:4:G:cjbcdtfydbhQaHaoyd:0:G:cjbcdtfydbhCaHaoyd:W:G:cjbcdtfydbhOcbhodnindnalavcsGcdtfydbaQ9hmbaohXxdkcuhXavcufhvaocefgocz9hmbkkaxaQaxSgvaXce9iaXak9oVgoGfhxdndndncbcsavEaXaoEgvcs9hmbarce9imbaQaQamaQcefamSgvEgmcefSmecmcsavEhvkaDavaAc;WeGV86bbavcs9hmeaQam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaQhmxvkcPhvaDaAcPV86bbaQhmkavTmiavak9omicdhocehXazhAxlkavcufhvaXclfgXc;ab9hmbkkdnaHcecdcbaAaxSEaCaxSEcdtgvyd:W:G:cjbcdtfydbgOTaHavyd:0:G:cjbcdtfydbgCceSGaHavyd:4:G:cjbcdtfydbgQcdSGaxcb9hGaqGgLce9hmbal9cu83iUal9cu83i8Wal9cu83iyal9cu83iaal9cu83iKal9cu83izal9cu83iwal9cu83ibcbhxkcbhXascufgvhodnindnalaocsGcdtfydbaC9hmbaXhAxdkcuhAaocufhoaXcefgXcz9hmbkkcbhodnindnalavcsGcdtfydbaQ9hmbaohXxdkcuhXavcufhvaocefgocz9hmbkkaxaOaxSgKfhHdndnaAcm0mbaAcefhAxekcbcsaCaHSgvEhAaHavfhHkdndnaXcm0mbaXcefhXxekcbcsaQaHSgvEhXaHavfhHkc9:cuaKEhYcbhvaXaAcltVg8AcFeGhodndndninavc;q:G:cjbfRbbaoSmeavcefgvcz9hmbxdkkaLaOax9havcm0VVmbaDavc;WeV86bbxekaDaY86bbaea8A86bbaecefhekdnaKmbaOam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaOhmkdnaAcs9hmbaCam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaChmkdnaXcs9hmbaQam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaQhmkalascdtfaOBdbascefcsGhvdndnaAPzbeeeeeeeeeeeeeebekalavcdtfaCBdbascdfcsGhvkdndnaXPzbeeeeeeeeeeeeeebekalavcdtfaQBdbavcefcsGhvkcihoalc;abfazcitfgXaOBdlaXaCBdbazcefcsGhAcdhXavhsaHhxxekcdhoalascdtfaQBdbcehXascefcsGhsazhAkalc;abfaAcitfgvaCBdlavaQBdbalc;abfazaXfcsGcitfgvaQBdlavaOBdbaDcefhDazaofcsGhzaPcifgPai6mbkkdnaeaw9nmbcbhvxekcbhvinaeavfavc;q:G:cjbfRbb86bbavcefgvcz9hmbkaeab9Ravfhvkalc;aef8KjjjjbavkZeeucbhddninadcefgdc8F0meaeceadt0mbkkadcrfcFeGcr9Uci2cdfabci9U2cHfkmbcbabBd;m:I:cjbk:zderu8Jjjjjbcz9Rhlcbhvdnaeaicvf6mbabcbRb;m:I:cjbc;qeV86bbal9cb83iwabcefhvabaefc98fhodnaiTmbcbhecbhrcbhwindnavao6mbcbskadawcdtfydbgDalcwfaraDae9Rgeaec8F91ge7ae9Rc507grcdtfgqydb9Rgec8E91c9:Gaecdt7arVheinavcbcjeaecje6EaecFbGV86bbavcefhvaecr4gembkaqaDBdbaDheawcefgwai9hmbkkdnavao9nmbcbskavcbBbbavab9RclfhvkavkBeeucbhddninadcefgdc8F0meaeceadt0mbkkabadcwfcFeGcr9U2cvfk:dvli99dui99ludnaeTmbcuadcetcuftcu7:Zhvdndncuaicuftcu7:ZgoJbbbZMgr:lJbbb9p9DTmbar:Ohwxekcjjjj94hwkcbhicbhDinalclfIdbgrJbbbbJbbjZalIdbgq:lar:lMalcwfIdbgk:lMgr:varJbbbb9BEgrNhxaqarNhralcxfIdbhqdndnakJbbbb9GTmbaxhkxekJbbjZar:l:tgkak:maxJbbbb9GEhkJbbjZax:l:tgxax:marJbbbb9GEhrkdndnaqJbbj:;aqJbbj:;9GEgxJbbjZaxJbbjZ9FEavNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohmxekcjjjj94hmkdndnakJbbj:;akJbbj:;9GEgqJbbjZaqJbbjZ9FEaoNJbbbZJbbb:;akJbbbb9GEMgq:lJbbb9p9DTmbaq:OhPxekcjjjj94hPkdndnarJbbj:;arJbbj:;9GEgqJbbjZaqJbbjZ9FEaoNJbbbZJbbb:;arJbbbb9GEMgr:lJbbb9p9DTmbar:Ohsxekcjjjj94hskdndnadcl9hmbabaDfgzas86bbazcifam86bbazcdfaw86bbazcefaP86bbxekabaifgzas87ebazcofam87ebazclfaw87ebazcdfaP87ebkaicwfhiaDclfhDalczfhlaecufgembkkk;hlld99eud99eudnaeTmbdndncuaicuftcu7:ZgvJbbbZMgo:lJbbb9p9DTmbao:Ohixekcjjjj94hikaic;8FiGhrinabcofcicdalclfIdb:lalIdb:l9EgialcwfIdb:lalaicdtfIdb:l9EEgialcxfIdb:lalaicdtfIdb:l9EEgiarV87ebdndnJbbj:;JbbjZalaicdtfIdbJbbbb9DEgoalaicd7cdtfIdbJ;Zl:1ZNNgwJbbj:;awJbbj:;9GEgDJbbjZaDJbbjZ9FEavNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohqxekcjjjj94hqkabcdfaq87ebdndnalaicefciGcdtfIdbJ;Zl:1ZNaoNgwJbbj:;awJbbj:;9GEgDJbbjZaDJbbjZ9FEavNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohqxekcjjjj94hqkabaq87ebdndnaoalaicufciGcdtfIdbJ;Zl:1ZNNgoJbbj:;aoJbbj:;9GEgwJbbjZawJbbjZ9FEavNJbbbZJbbb:;aoJbbbb9GEMgo:lJbbb9p9DTmbao:Ohixekcjjjj94hikabclfai87ebabcwfhbalczfhlaecufgembkkk;uvdDue998Jjjjjbcjd9Rgo8Kjjjjbdndndnadcd4grTmbc:CucbavEhwaohdarhDinadawBdbadclfhdaDcufgDmbkavcd9hmbaeTmbarcdthqcbhkalhxinaohdaxhDarhwinadadydbgmaDydbcL4cFeGc:cufgPamaP9kEBdbaDclfhDadclfhdawcufgwmbkaxaqfhxakcefgkae9hmbxdkkaeTmekarcdthxavce9hhqcbhkindndndnaqmbarTmdc:CuhwalhdarhDinawadydbcL4cFeGc:cufgmawam9kEhwadclfhdaDcufgDmbxdkkdndndndnavPleddbdkarTmlaohdalhDarhwinadcbaDydbcL4cFeGgmc:cufgPaPam0EBdbadclfhdaDclfhDawcufgwmbxikkarTmicbhdarhDindnaladfIdbgsJbbbb9Bmbaoadfas:8cL4cFeGgwc8Aawc8A0Ec:cufBdbkadclfhdaDcufgDmbxdkkarTmdkc:CuhwkcbhdarhminawhDdnavceSmbaoadfydbhDkdndnaladfIdbgscjjj;8iaDai9RcefgPcLt9R::NJbbbZJbbb:;asJbbbb9GEMgs:lJbbb9p9DTmbas:OhDxekcjjjj94hDkabadfaDcFFFiaDcFFFi9iEcFFFrGaPcKtVBdbadclfhdamcufgmmbkkabaxfhbalaxfhlakcefgkae9hmbkkaocjdf8Kjjjjbk:Olveue99iue99iudnaeTmbceaicufthvcuaitcu7:Zhocbhradcl9hhwcbhDindndnalcwfIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohixekcjjjj94hikdndnalIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkadai9Rcd9TgkaifhidndnalclfIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkadai9Rcd9ThddndnalcxfIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohxxekcjjjj94hxkadaifhiaxce91avVhxdndnawmbabaDfgmai86bbamcifax86bbamcdfad86bbamcefak86bbxekabarfgmai87ebamcofax87ebamclfad87ebamcdfak87ebkarcwfhraDclfhDalczfhlaecufgembkkk;mqdQui998Jjjjjbc:qd9Rgv8Kjjjjbavc:Sefcbc;Kbz:xjjjb8AdnadTmbaiTmbdndnabaeSmbaehoxekavcuadcdtgradcFFFFi0Ecbyd;q:I:cjbHjjjjbbgoBd:SeavceBd:mdaoaearz:wjjjb8AkavcbBd:Oeav9cb83i:Geavc:Gefaoadaiavc:Sefz:pjjjbavyd:Gehwadci9UgDcbyd;q:I:cjbHjjjjbbheavc:Sefavyd:mdgqcdtfaeBdbavaqcefgrBd:mdaecbaDz:xjjjbhkavc:SefarcdtfcuaicdtaicFFFFi0Ecbyd;q:I:cjbHjjjjbbgxBdbavaqcdfgmBd:mdalc;ebfhPawheaxhrinaralIdbaPaeydbgscwascw6EcdtfIdbMUdbaeclfhearclfhraicufgimbkavc:SefamcdtfcuaDcdtadcFFFF970Ecbyd;q:I:cjbHjjjjbbgmBdbdnadci6mbaoheamhraDhiinaraxaeydbcdtfIdbaxaeclfydbcdtfIdbMaxaecwfydbcdtfIdbMUdbaecxfhearclfhraicufgimbkkaqcifhzalc;ebfhHavc;qbfhOavheavyd:KehAavyd:OehCcbhscbhrcbhXcehQinaehLaoarcx2fgKydbhPaKclfydbhdabaXcx2fgecwfaKcwfydbgYBdbaeclfadBdbaeaPBdbakarfce86bbaOaYBdwaOadBdlaOaPBdbamarcdtfcbBdbcih8AdnasTmbaLhiinaOa8AcdtfaiydbgeBdba8AaeaY9haeaP9haead9hGGfh8AaiclfhiascufgsmbkkaXcefhXcbhsinaCaAaKascdtfydbcdtgifydbcdtfgYheawaifgdydbgPhidnaPTmbdninaeydbarSmeaeclfheaicufgiTmdxbkkaeaYaPcdtfc98fydbBdbadadydbcufBdbkascefgsci9hmbkdndndna8ATmbcuhrJbbbbhEcbhdavyd:KehYavyd:OehKindnawaOadcdtfydbcdtgsfydbgeTmbaxasfgiIdbh3aialcuadadcs0EcdtfclfIdbaHaecwaecw6EcdtfIdbMg5Udba5a3:th5aecdthiaKaYasfydbcdtfheinamaeydbgscdtfgPa5aPIdbMg3Udba3aEaEa39DgPEhEasaraPEhraeclfheaic98fgimbkkadcefgda8A9hmbkarcu9hmekaQaD9pmeindnakaQfRbbmbaQhrxdkaDaQcefgQ9hmbxdkka8Acza8Acz6EhsaOheaLhOarcu9hmekkazTmbaqcdtavc:Seffcwfheinaeydbcbyd;u:I:cjbH:bjjjbbaec98fheazcufgzmbkkavc:qdf8Kjjjjbk:0leoucuaicdtgvaicFFFFi0Egocbyd;q:I:cjbHjjjjbbhralalyd9GgwcdtfarBdbalawcefBd9GabarBdbaocbyd;q:I:cjbHjjjjbbhralalyd9GgocdtfarBdbalaocefBd9GabarBdlcuadcdtadcFFFFi0Ecbyd;q:I:cjbHjjjjbbhralalyd9GgocdtfarBdbalaocefBd9GabarBdwabydbcbavz:xjjjb8AabydbhraehladhvinaralydbcdtfgoaoydbcefBdbalclfhlavcufgvmbkcbhvabydlglhoarhwaihDinaoavBdbaoclfhoawydbavfhvawclfhwaDcufgDmbkadci9Uhqdnadcd9nmbabydwhocbhvinaecwfydbhwaeclfydbhDalaeydbcdtfgbabydbgbcefBdbaoabcdtfavBdbalaDcdtfgDaDydbgDcefBdbaoaDcdtfavBdbalawcdtfgwawydbgwcefBdbaoawcdtfavBdbaecxfheaqavcefgv9hmbkkinalalydbarydb9RBdbarclfhralclfhlaicufgimbkkQbabaeadaic;G:G:cjbz:ojjjbkQbabaeadaic;i:H:cjbz:ojjjbk9DeeuabcFeaicdtz:xjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk:3vioud9:du8Jjjjjbc;Wa9Rgl8Kjjjjbcbhvalcxfcbc;Kbz:xjjjb8AalcuadcitgoadcFFFFe0Ecbyd;q:I:cjbHjjjjbbgrBdxalceBd2araeadaicezNjjjbalcuaoadcjjjjoGEcbyd;q:I:cjbHjjjjbbgwBdzadcdthednadTmbabhiinaiavBdbaiclfhiadavcefgv9hmbkkawaefhDalabBdwalawBdl9cbhqindnadTmbaq9cq9:hkarhvaDhiadheinaiav8Pibak1:NcFrG87ebavcwfhvaicdfhiaecufgembkkalclfaq:NceGcdtfydbhxalclfaq9ce98gq:NceGcdtfydbhmalc;Wbfcbcjaz:xjjjb8AaDhvadhidnadTmbinalc;Wbfav8VebcdtfgeaeydbcefBdbavcdfhvaicufgimbkkcbhvcbhiinalc;WbfavfgeydbhoaeaiBdbaoaifhiavclfgvcja9hmbkadhvdndnadTmbinalc;WbfaDamydbgicetf8VebcdtfgeaeydbgecefBdbaxaecdtfaiBdbamclfhmavcufgvmbkaq9cv9smdcbhvinabawydbcdtfavBdbawclfhwadavcefgv9hmbxdkkaq9cv9smekkcwhvcbhiinalcxfavfc98fydbcbyd;u:I:cjbH:bjjjbbaiceGheclhvcehiaeTmbkalc;Waf8Kjjjjbk:Awliuo99iud9:cbhv8Jjjjjbca9Rgocbyd:4:I:cjbBdKaocb8Pd:W:I:cjb83izaocbyd;e:I:cjbBdwaocb8Pd:8:I:cjb83ibaicd4hrdndnadmbJFFuFhwJFFuuhDJFFuuhqJFFuFhkJFFuuhxJFFuFhmxekarcdthPaehsincbhiinaoczfaifgzasaifIdbgwazIdbgDaDaw9EEUdbaoaifgzawazIdbgDaDaw9DEUdbaiclfgicx9hmbkasaPfhsavcefgvad9hmbkaoIdKhDaoIdwhwaoIdChqaoIdlhkaoIdzhxaoIdbhmkdnadTmbJbbbbJbFu9hJbbbbamax:tgmamJbbbb9DEgmakaq:tgkakam9DEgkawaD:tgwawak9DEgw:vawJbbbb9BEhwdnalmbarcdthoindndnaeclfIdbaq:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikai:S9cC:ghHdndnaeIdbax:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikaHai:S:ehHdndnaecwfIdbaD:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabaHai:T9cy:g:e83ibaeaofheabcwfhbadcufgdmbxdkkarcdthoindndnaeIdbax:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikai:SgH9ca:gaH9cz:g9cjjj;4s:d:eaH9cFe:d:e9cF:bj;4:pj;ar:d9c:bd9:9c:p;G:d;4j:E;ar:d9cH9:9c;d;H:W:y:m:g;d;Hb:d9cv9:9c;j:KM;j:KM;j:Kd:dhOdndnaeclfIdbaq:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikai:SgH9ca:gaH9cz:g9cjjj;4s:d:eaH9cFe:d:e9cF:bj;4:pj;ar:d9c:bd9:9c:p;G:d;4j:E;ar:d9cH9:9c;d;H:W:y:m:g;d;Hb:d9cq9:9cM;j:KM;j:KM;jl:daO:ehOdndnaecwfIdbaD:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabaOai:SgH9ca:gaH9cz:g9cjjj;4s:d:eaH9cFe:d:e9cF:bj;4:pj;ar:d9c:bd9:9c:p;G:d;4j:E;ar:d9cH9:9c;d;H:W:y:m:g;d;Hb:d9cC9:9c:KM;j:KM;j:KMD:d:e83ibaeaofheabcwfhbadcufgdmbkkk9teiucbcbyd;y:I:cjbgeabcifc98GfgbBd;y:I:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;y:I:cjbgeabcrfc94GfgbBd;y:I:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd;y:I:cjbge9Rcifc98GaefgbBd;y:I:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akkk;Sddbcj:Gdk;idbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbbbbbbbbbbbbbbbbebbbdbbbbbbbebbbbbbbbbbbbbbbb4:h9w9N94:P:gW:j9O:ye9Pbbbbbb:l29hZ;69:9kZ;N;76Z;rg97Z;z;o9xZ8J;B85Z;:;u9yZ;b;k9HZ:2;Z9DZ9e:l9mZ59A8KZ:r;T3Z:A:zYZ79OHZ;j4::8::Y:D9V8:bbbb9s:49:Z8R:hBZ9M9M;M8:L;z;o8:;8:PG89q;x:J878R:hQ8::M:B;e87bbbbbbjZbbjZbbjZ:E;V;N8::Y:DsZ9i;H;68:xd;R8:;h0838:;W:NoZbbbb:WV9O8:uf888:9i;H;68:9c9G;L89;n;m9m89;D8Ko8:bbbbf:8tZ9m836ZS:2AZL;zPZZ818EZ9e:lxZ;U98F8:819E;68:FFuuFFuuFFuuFFuFFFuFFFuFbc;i:IdkCebbbebbbebbbdbbb9G:rbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,a=WebAssembly.instantiate(i(b),{}).then(function(g){t=g.instance,t.exports.__wasm_call_ctors(),t.exports.meshopt_encodeVertexVersion(1),t.exports.meshopt_encodeIndexVersion(1)});function i(g){for(var v=new Uint8Array(g.length),p=0;p<g.length;++p){var w=g.charCodeAt(p);v[p]=w>96?w-97:w>64?w-39:w+4}for(var _=0,p=0;p<g.length;++p)v[_++]=v[p]<60?e[v[p]]:(v[p]-60)*64+v[++p];return v.buffer.slice(0,_)}function n(g){if(!g)throw new Error("Assertion failed")}function s(g){return new Uint8Array(g.buffer,g.byteOffset,g.byteLength)}function c(g,v,p,w){var _=t.exports.sbrk,E=_(v.length*4),P=_(p*4),l=new Uint8Array(t.exports.memory.buffer),x=s(v);l.set(x,E),w&&w(E,E,v.length,p);var A=g(P,E,v.length,p);l=new Uint8Array(t.exports.memory.buffer);var T=new Uint32Array(p);new Uint8Array(T.buffer).set(l.subarray(P,P+p*4)),x.set(l.subarray(E,E+v.length*4)),_(E-_(0));for(var D=0;D<v.length;++D)v[D]=T[v[D]];return[T,A]}function u(g,v,p,w){var _=t.exports.sbrk,E=_(p*4),P=_(p*w),l=new Uint8Array(t.exports.memory.buffer);l.set(s(v),P),g(E,P,p,w),l=new Uint8Array(t.exports.memory.buffer);var x=new Uint32Array(p);return new Uint8Array(x.buffer).set(l.subarray(E,E+p*4)),_(E-_(0)),x}function h(g,v,p,w,_,E,P){var l=t.exports.sbrk,x=l(v),A=l(w*_),T=new Uint8Array(t.exports.memory.buffer);T.set(s(p),A);var D=g(x,v,A,w,_,E,P),B=new Uint8Array(D);return B.set(T.subarray(x,x+D)),l(x-l(0)),B}function d(g){for(var v=0,p=0;p<g.length;++p){var w=g[p];v=v<w?w:v}return v}function y(g,v){if(n(v==2||v==4),v==4)return new Uint32Array(g.buffer,g.byteOffset,g.byteLength/4);var p=new Uint16Array(g.buffer,g.byteOffset,g.byteLength/2);return new Uint32Array(p)}function M(g,v,p,w,_,E,P){var l=t.exports.sbrk,x=l(p*w),A=l(p*E),T=new Uint8Array(t.exports.memory.buffer);T.set(s(v),A),g(x,p,w,_,A,P);var D=new Uint8Array(p*w);return D.set(T.subarray(x,x+p*w)),l(x-l(0)),D}return{ready:a,supported:!0,reorderMesh:function(g,v,p){n(g instanceof Uint32Array||g instanceof Int32Array),n(!v||g.length%3==0);var w=v?p?t.exports.meshopt_optimizeVertexCacheStrip:t.exports.meshopt_optimizeVertexCache:void 0;return c(t.exports.meshopt_optimizeVertexFetchRemap,g,d(g)+1,w)},reorderPoints:function(g,v){return n(g instanceof Float32Array),n(g.length%v==0),n(v>=3),u(t.exports.meshopt_spatialSortRemap,g,g.length/v,v*4)},encodeVertexBuffer:function(g,v,p){n(p>0&&p<=256),n(p%4==0);var w=t.exports.meshopt_encodeVertexBufferBound(v,p);return h(t.exports.meshopt_encodeVertexBuffer,w,g,v,p)},encodeVertexBufferLevel:function(g,v,p,w,_){n(p>0&&p<=256),n(p%4==0),n(w>=0&&w<=3),n(_===void 0||_==0||_==1);var E=t.exports.meshopt_encodeVertexBufferBound(v,p);return h(t.exports.meshopt_encodeVertexBufferLevel,E,g,v,p,w,_===void 0?-1:_)},encodeIndexBuffer:function(g,v,p){n(p==2||p==4),n(v%3==0);var w=y(g,p),_=t.exports.meshopt_encodeIndexBufferBound(v,d(w)+1);return h(t.exports.meshopt_encodeIndexBuffer,_,w,v,4)},encodeIndexSequence:function(g,v,p){n(p==2||p==4);var w=y(g,p),_=t.exports.meshopt_encodeIndexSequenceBound(v,d(w)+1);return h(t.exports.meshopt_encodeIndexSequence,_,w,v,4)},encodeGltfBuffer:function(g,v,p,w,_){var E={ATTRIBUTES:this.encodeVertexBufferLevel,TRIANGLES:this.encodeIndexBuffer,INDICES:this.encodeIndexSequence};return n(E[w]),E[w](g,v,p,2,_===void 0?0:_)},encodeFilterOct:function(g,v,p,w){return n(p==4||p==8),n(w>=2&&w<=16),M(t.exports.meshopt_encodeFilterOct,g,v,p,w,16)},encodeFilterQuat:function(g,v,p,w){return n(p==8),n(w>=4&&w<=16),M(t.exports.meshopt_encodeFilterQuat,g,v,p,w,16)},encodeFilterExp:function(g,v,p,w,_){n(p>0&&p%4==0),n(w>=1&&w<=24);var E={Separate:0,SharedVector:1,SharedComponent:2,Clamped:3};return n(!_||_ in E),M(t.exports.meshopt_encodeFilterExp,g,v,p,w,p,_?E[_]:1)},encodeFilterColor:function(g,v,p,w){return n(p==4||p==8),n(w>=2&&w<=16),M(t.exports.meshopt_encodeFilterColor,g,v,p,w,16)}}})();var Ci=(function(){var b="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),a=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?c(e):c(b),n,s=WebAssembly.instantiate(i,{}).then(function(_){n=_.instance,n.exports.__wasm_call_ctors()});function c(_){for(var E=new Uint8Array(_.length),P=0;P<_.length;++P){var l=_.charCodeAt(P);E[P]=l>96?l-97:l>64?l-39:l+4}for(var x=0,P=0;P<_.length;++P)E[x++]=E[P]<60?a[E[P]]:(E[P]-60)*64+E[++P];return E.buffer.slice(0,x)}function u(_,E,P,l,x,A,T){var D=_.exports.sbrk,B=l+3&-4,H=D(B*x),Y=D(A.length),le=new Uint8Array(_.exports.memory.buffer);le.set(A,Y);var Q=E(H,l,x,Y,A.length);if(Q==0&&T&&T(H,B,x),P.set(le.subarray(H,H+l*x)),D(H-D(0)),Q!=0)throw new Error("Malformed buffer data: "+Q)}var h={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},d={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},y=[],M=0;function g(_){var E={object:new Worker(_),pending:0,requests:{}};return E.object.onmessage=function(P){var l=P.data;E.pending-=l.count,E.requests[l.id][l.action](l.value),delete E.requests[l.id]},E}function v(_){for(var E="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+w.name+";"+u.toString()+w.toString(),P=new Blob([E],{type:"text/javascript"}),l=URL.createObjectURL(P),x=y.length;x<_;++x)y[x]=g(l);for(var x=_;x<y.length;++x)y[x].object.postMessage({});y.length=_,URL.revokeObjectURL(l)}function p(_,E,P,l,x){for(var A=y[0],T=1;T<y.length;++T)y[T].pending<A.pending&&(A=y[T]);return new Promise(function(D,B){var H=new Uint8Array(P),Y=++M;A.pending+=_,A.requests[Y]={resolve:D,reject:B},A.object.postMessage({id:Y,count:_,size:E,source:H,mode:l,filter:x},[H.buffer])})}function w(_){var E=_.data;self.ready.then(function(P){if(!E.id)return self.close();try{var l=new Uint8Array(E.count*E.size);u(P,P.exports[E.mode],l,E.count,E.size,E.source,P.exports[E.filter]),self.postMessage({id:E.id,count:E.count,action:"resolve",value:l},[l.buffer])}catch(x){self.postMessage({id:E.id,count:E.count,action:"reject",value:x})}})}return{ready:s,supported:!0,useWorkers:function(_){v(_)},decodeVertexBuffer:function(_,E,P,l,x){u(n,n.exports.meshopt_decodeVertexBuffer,_,E,P,l,n.exports[h[x]])},decodeIndexBuffer:function(_,E,P,l){u(n,n.exports.meshopt_decodeIndexBuffer,_,E,P,l)},decodeIndexSequence:function(_,E,P,l){u(n,n.exports.meshopt_decodeIndexSequence,_,E,P,l)},decodeGltfBuffer:function(_,E,P,l,x,A){u(n,n.exports[d[x]],_,E,P,l,n.exports[h[A]])},decodeGltfBufferAsync:function(_,E,P,l,x){return y.length>0?p(_,E,P,d[l],h[x]):s.then(function(){var A=new Uint8Array(_*E);return u(n,n.exports[d[l]],A,_,E,P,n.exports[h[x]]),A})}}})();var cM=(function(){var b="b9H79Tebbbe;veC9Geueu9Geub9Gbb9Gsuuuuuuuuuuuu99uueu9Gvuuuuub9Gruuuuuuub9Gouuuuuue999Gvuuuuueu9Gzuuuuuuuuuuu99uuuub9Gquuuuuuu99uueu9GPuuuuuuuuuuu99uueu9Gquuuuuuuu99ueu9Gruuuuuu99eu9Gwuuuuuu99ueu9Giuuue999GDuuuuuuuuueu9Gkuuuuuuuu99uub9Gluuuueu9Gluuuub9Giuuueui3EdilvorlwDiqkrxmPszdHObAAbeAlve9Weiiviebeoweuecj:Gdkr:Sdmo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbz9TW79O9V9Wt9F79P9T9W29P9M95bw8E9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9OcttV9P9I91tW7bD8A9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9O9v9W9K9HtWbqQ9TW79O9V9Wt9F79P9T9W29P9M959t29V9W9W95bkX9TW79O9V9Wt9F79P9T9W29P9M959qV919UWbmQ9TW79O9V9Wt9F79P9T9W29P9M959q9V9P9Ut7bPX9TW79O9V9Wt9F79P9T9W29P9M959t9J9H2WbsP9TW79O9V9Wt9FVW9TW79Obza9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9WbA59TW79O9V9Wt9F9NW9UWV9HtW9q9V79Pt9P9V9U9sW9T9H9WbCl79IV9RbXDwebcekdKYq:p:1dElbzOk:Q:tekYue99iuQ99eui99Due99xue9:w998Jjjjjbcj;sb9Rgs8Kjjjjbcbhzasc:Cefcbc;Kbz:xjjjb8AdnabaeSmbabaeadcdtz:wjjjb8AkdnamcdGTmbalcrfci4cbyd;y:L:cjbHjjjjbbhHasc:Cefasyd;8egecdtfaHBdbasaecefBd;8ecbhlcbhednadTmbabheadhOinaHaeydbci4fcb86bbaeclfheaOcufgOmbkcbhlabheadhOinaHaeydbgAci4fgCaCRbbgCceaAcrGgAtV86bbaCcu7aA4ceGalfhlaeclfheaOcufgOmbkcualcdtalcFFFFi0Ehekaecbyd;y:L:cjbHjjjjbbhzasc:Cefasyd;8egecdtfazBdbasaecefBd;8ealcd4alfhOcehHinaHgecethHaeaO6mbkcbhXcuaecdtgOaecFFFFi0Ecbyd;y:L:cjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8eaHcFeaOz:xjjjbhQdnadTmbaecufhLcbhKindndnaQabaKcdtfgYydbgAc:v;t;h;Ev2aLGgOcdtfgCydbgHcuSmbceheinazaHcdtfydbaASmdaOaefhHaecefheaQaHaLGgOcdtfgCydbgHcu9hmbkkazaXcdtfaABdbaCaXBdbaXhHaXcefhXkaYaHBdbaKcefgKad9hmbkkaQcbyd;C:L:cjbH:bjjjbbasasyd;8ecufBd;8ekcbh8AcualcefgecdtaecFFFFi0Ecbyd;y:L:cjbHjjjjbbhKasc:Cefasyd;8egecdtfaKBdbasaKBdNeasaecefBd;8ecuadcitadcFFFFe0Ecbyd;y:L:cjbHjjjjbbhEasc:Cefasyd;8egecdtfaEBdbasaEBd:yeasaecefBd;8eascNefabadalcbz:cjjjbcualcdtgealcFFFFi0Eg3cbyd;y:L:cjbHjjjjbbhHasc:Cefasyd;8egOcdtfaHBdbasaOcefBd;8ea3cbyd;y:L:cjbHjjjjbbhXasc:Cefasyd;8egOcdtfaXBdbasaOcefBd;8eaHaXaialavazasc:Cefz:djjjbalcbyd;y:L:cjbHjjjjbbh5asc:Cefasyd;8egOcdtfa5BdbasaOcefBd;8ea3cbyd;y:L:cjbHjjjjbbhOasc:Cefasyd;8egAcdtfaOBdbasaAcefBd;8ea3cbyd;y:L:cjbHjjjjbbhAasc:Cefasyd;8egCcdtfaABdbasaCcefBd;8eaOcFeaez:xjjjbh8EaAcFeaez:xjjjbh8FdnalTmbindnaKa8AgAcefg8AcdtfydbgCaKaAcdtgefydbgOSmbaCaO9RhYaEaOcitfhaa8Faefhha8EaefhLcbhCindndnaaaCcitfydbgQaA9hmbaLaABdbahaABdbxekdnaKaQcdtggfgeclfydbgOaeydbgeSmbaOae9RhOaEaecitfheinaeydbaASmdaecwfheaOcufgOmbkka8FagfgeaAaQaeydbcuSEBdbaLaQaAaLydbcuSEBdbkaCcefgCaY9hmbkka8Aal9hmbkaHhOaXhAa8EhQa8FhCcbheindndnaeaOydbgL9hmbdnaeaAydbgL9hmbaQydbhLdnaCydbgYcu9hmbaLcu9hmba5aefcb86bbxikdnaYcuSmbaLcuSmbaeaYSmbaHaYcdtfydbaHaLcdtfydb9hmba5aefcd86bbxika5aefhadnaeaYSmbaeaLSmbaace86bbxikaacv86bbxdkdnaeaXaLcdtgYfydb9hmbdnaCydbgacuSmbaeaaSmbaQydbggcuSmbaeagSmba8FaYfydbghcuSmbahaLSmba8EaYfydbgYcuSmbaYaLSmbaHaacdtfydbgLaHaYcdtfydb9hmbaLaHagcdtfydbgYSmbaYaHahcdtfydb9hmba5aefcd86bbxika5aefcv86bbxdka5aefcv86bbxeka5aefa5aLfRbb86bbkaOclfhOaAclfhAaQclfhQaCclfhCalaecefge9hmbkdnamcaGTmbcbh8Jindndna5a8Jfg8KRbbg8Lc9:fPlbeebekdndndnaHa8Jcdtfydbgea8J9hmbcbhYcbh8MaqTmednazTmbcbh8Ma8JheinaqazaecdtgefydbfRbbce4a8MVceGh8MaXaefydbgea8J9hmbxikkcbh8Ma8JheinaqaefRbbce4a8MVceGh8MaXaecdtfydbgea8J9hmbxdkka5aefRbbhexeka8JheindnaKaecdtg8AfgeclfydbgOaeydbgeSmbaOae9RhgaEaecitfhhaHa8AfhacbhLinahaLcitfydbgQhednindnaKaecdtgCfgeclfydbgOaeydbgeSmbaOae9RhOaEaecitfheaaydbhAdninaHaeydbcdtfydbaASmeaecwfheaOcufgOTmdxbkkcbhexdkaXaCfydbgeaQ9hmbkcehekaYaeVhYaLcefgLag9hmbkkaXa8Afydbgea8J9hmbka8LclciaYceGEa8MEheka8Kae86bbka8Jcefg8Jal9hmbkkdnaqTmbdndnazTmbazheaHhOalhAindnaqaeydbfRbbceGTmba5aOydbfcv86bbkaeclfheaOclfhOaAcufgAmbxdkkaqheaHhOalhAindnaeRbbceGTmba5aOydbfcv86bbkaecefheaOclfhOaAcufgAmbkkaHhealhAa5hOindna5aeydbfRbbcv9hmbaOcv86bbkaeclfheaOcefhOaAcufgAmbkkamceGTmba5healhOindndnaeRbbcufPlbeebekaecv86bbkaecefheaOcufgOmbkkcbh8Ncualcx2alc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbh8Kasc:Cefasyd;8egecdtfa8KBdbasaecefBd;8eascbBd:qeas9cb83i1ea8Kaialavazasc1efz:ejjjbhydndnaDmbcbh8PcbhaxekcbhaawhecbhOindnaeIdbJbbbb9ETmbasaacdtfaOBdbaacefhakaeclfheaDaOcefgO9hmbkcuaaal2gecdtaecFFFFi0Ecbyd;y:L:cjbHjjjjbbh8Pasc:Cefasyd;8egecdtfa8PBdbasaecefBd;8ealTmbdnaambcbhaxekarcd4hgdnazTmbaacdthhcbhLa8PhYinaoazaLcdtfydbag2cdtfhQasheaYhOaahAinaOaQaeydbcdtgCfIdbawaCfIdbNUdbaeclfheaOclfhOaAcufgAmbkaYahfhYaLcefgLal9hmbxdkkaacdthhcbhLa8PhYinaoaLag2cdtfhQasheaYhOaahAinaOaQaeydbcdtgCfIdbawaCfIdbNUdbaeclfheaOclfhOaAcufgAmbkaYahfhYaLcefgLal9hmbkkcualc8S2gOalc;D;O;f8U0EgCcbyd;y:L:cjbHjjjjbbheasc:Cefasyd;8egAcdtfaeBdbasaAcefBd;8eaecbaOz:xjjjbhIcbh8RcbhgdnaaTmbcbh8NaCcbyd;y:L:cjbHjjjjbbhgasc:Cefasyd;8egecdtfagBdbasaecefBd;8eagcbaOz:xjjjb8Acuaaal2gecltgOaecFFFFb0Ecbyd;y:L:cjbHjjjjbbh8Rasc:Cefasyd;8egecdtfa8RBdbasaecefBd;8ea8RcbaOz:xjjjb8AamcjjjjdGTmbcualcltgealcFFFFb0Ecbyd;y:L:cjbHjjjjbbh8Nasc:Cefasyd;8egOcdtfa8NBdbasaOcefBd;8ea8Ncbaez:xjjjb8AkdnadTmbcbhQabhOina8KaOclfydbgLcx2fgeIdba8KaOydbgYcx2fgAIdbg8S:tgRa8KaOcwfydbghcx2fgCIdlaAIdlg8U:tg8VNaeIdla8U:tg8WaCIdba8S:tg8XN:tg8Ya8YNa8WaCIdwaAIdwg8Z:tg80NaeIdwa8Z:tg8Wa8VN:tg81a81Na8Wa8XNaRa80N:tg80a80NMMg8V:rhBa8Yh8Xa80h8Wa81hRdna8VJbbbb9EgATmba8YaB:vh8Xa80aB:vh8Wa81aB:vhRkaIaHaYcdtfydbgCc8S2fgeaRaB:rg8VaRNNg83aeIdbMUdbaea8Wa8Va8WNgUNg85aeIdlMUdlaea8Xa8Va8XNg86Ng87aeIdwMUdwaeaRaUNgUaeIdxMUdxaea86aRNg88aeIdzMUdzaea8Wa86Ng89aeIdCMUdCaeaRa8Va8Xa8ZNaRa8SNa8Ua8WNMM:mg8:Ng86NgRaeIdKMUdKaea8Wa86Ng8WaeId3MUd3aea8Xa86Ng8XaeIdaMUdaaea86a8:Ng86aeId8KMUd8Kaea8VaeIdyMUdyaIaHaLcdtfydbgLc8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdyaIaHahcdtfydbgYc8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdydna8NTmbdnaATmba8YaB:vh8Ya80aB:vh80a81aB:vh81ka8NaCcltfgeaBJbbbZNgRa80Ng8VaeIdlMUdlaeaRa8YNg8WaeIdwMUdwaeaRa81Ng8XaeIdbMUdbaeaRa8S:ma81Na8Ua80N:ta8Za8YN:tNgRaeIdxMUdxa8NaLcltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxa8NaYcltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxkaOcxfhOaQcifgQad6mbkkdnalTmbJq;x8J88J;n;m;m89J:v:;;w8ZamczGEamc;abGEh80cbhOaHhCazhQaIhea8KhAindnaOaCydb9hmbaOhLdnazTmbaQydbhLka80hRdnaqTmbJbbjZa80aqaLfRbbclGEhRkaecxfgLaLIdbJbbbbMUdbaeczfgLaLIdbJbbbbMUdbaecCfgLaLIdbJbbbbMUdbaeaRaecyfgLIdbg8YNgRaeIdbMUdbaeclfgYaRaYIdbMUdbaecwfgYaRaYIdbMUdbaecKfgYaYIdbaAIdbg8WaRN:tUdbaAcwfIdbh8Vaec3fgYaYIdbaRaAclfIdbg8XN:tUdbaecafgYaYIdbaRa8VN:tUdbaec8KfgYIdbh81aLa8YaRMUdbaYa81aRa8Va8VNa8Wa8WNa8Xa8XNMMNMUdbkaCclfhCaQclfhQaec8SfheaAcxfhAalaOcefgO9hmbkkdnadTmbcbh8AabhLinaba8AcdtfhYcbheindna5aLaefydbgCfRbbgOTmba5aYaec:G:G:cjbfydbcdtfydbgQfRbbcFeGgATmbdnaOclSghmbaOci6mbaAclSmbaAcd0mekdnaOcd0mba8EaCcdtfydbaQ9hmekdnaAcd0mba8FaQcdtfydbaC9hmekdndnahmbaAcl9hmekaOciSmeaAciSmekJbbbZJbbbZJbbacaAcdSEaOcdSEhUdna8KaYaec:K:G:cjbfydbcdtfydbcx2fgOIdwa8KaCcx2fgAIdwg86:tg8Sa8KaQcx2fghIdwa86:tg8Xa8XNahIdbaAIdbg8U:tg80a80NahIdlaAIdlg8Z:tg8Va8VNMMg81Na8Xa8Sa8XNaOIdba8U:tg83a80Na8VaOIdla8Z:tg85NMMg8WN:tg8Ya8YNa83a81Na80a8WN:tgRaRNa85a81Na8Va8WN:tg8Wa8WNMMgBJbbbb9ETmba8YaB:rgB:vh8Ya8WaB:vh8WaRaB:vhRkaUa81:rNgBa8Ya86NaRa8UNa8Za8WNMM:mg81Ng87a81Nh88a80a85Na8Va83N:tg81a81Na8Va8SNa8Xa85N:tg8Va8VNa8Xa83Na80a8SN:tg8Xa8XNMMg83:rh80a8Ya87Nh85a8Wa87Nh89aRa87Nh87a8WaBa8YNg8SNh8:a8SaRNhZaRaBa8WNgnNhca8Ya8SNh8Ya8WanNh8WaRaBaRNNh8Sdna83Jbbbb9ETmba81a80:vh81a8Xa80:vh8Xa8Va80:vh8VkaIaHaCcdtfydbc8S2fgOaOIdba8Sa8VaUa80:rNgRa8VNNMg80MUdbaOa8Wa8XaRa8XNg8SNMg83aOIdlMUdlaOa8Ya81aRa81Ng8WNMg8YaOIdwMUdwaOaca8Va8SNMg8SaOIdxMUdxaOaZa8Wa8VNMgUaOIdzMUdzaOa8:a8Xa8WNMg8WaOIdCMUdCaOa87a8VaRa81a86Na8Va8UNa8Za8XNMMg86:mNgRNMg8VaOIdKMUdKaOa89a8XaRNMg8XaOId3MUd3aOa85a81aRNMg81aOIdaMUdaaOa88a86aRN:tgRaOId8KMUd8KaOaBaOIdyMUdyaIaHaQcdtfydbc8S2fgOa80aOIdbMUdbaOa83aOIdlMUdlaOa8YaOIdwMUdwaOa8SaOIdxMUdxaOaUaOIdzMUdzaOa8WaOIdCMUdCaOa8VaOIdKMUdKaOa8XaOId3MUd3aOa81aOIdaMUdaaOaRaOId8KMUd8KaOaBaOIdyMUdykaeclfgecx9hmbkaLcxfhLa8Acifg8Aad6mbkkdnamcjeGTmbalTmbcbh9cindnaKa9cgecdtgOfydbghaKaecefg9ccdtfydbg8M9pmba8Kaecx2fhDaIaHaOfydbgCc8S2fh8AindnaHaEahcitfgeydbgLcdtfydbg8JaC0mbaeydlh8LcuhAaLheindnaKaecdtgYfgeclfydbgOaeydbgeSmbaOae9RhOaEaecitfheindnaHaeydbcdtfydbaC9hmbaAcu9hhQaLhAaQmbaeclfydbhAkaecwfheaOcufgOmbkkaXaYfydbgeaL9hmbkaAaLSmbaAcuSmba8KaLcx2fgeIdbaDIdbg81:tgRa8Ka8Lcx2fgOIdlaDIdlg80:tg8XNaeIdla80:tg8VaOIdba81:tg8YN:tg86a8KaAcx2fgAIdba81:tg8Za8VNaAIdla80:tg83aRN:tg8SNa8VaOIdwaDIdwgB:tg8UNaeIdwaB:tg8Wa8XN:tg85a83a8WNaAIdwaB:tg87a8VN:tgUNa8Wa8YNaRa8UN:tg88a87aRNa8Za8WN:tg89NMMa86a86Na85a85Na88a88NMM:rJ:A:z9z:;Na8Sa8SNaUaUNa89a89NMM:rN9Gmbdna8Ua8Wa8WNaRaRNa8Va8VNMMg8SNa8Wa8Ua8WNa8YaRNa8Va8XNMMg86N:tg8Ua8UNa8Ya8SNaRa86N:tg8Ya8YNa8Xa8SNa8Va86N:tg86a86NMMg8XJbbbb9ETmba8Ua8X:rg8X:vh8Ua86a8X:vh86a8Ya8X:vh8Yka8S:rg8Xa8UaBNa8Ya81Na80a86NMM:mgUNg85aUNhUa8Ua85Nh88a86a85Nh89a8Ya85Nh8:a86a8Xa8UNg85NhZa85a8YNhna8Ya8Xa86NgcNhJa8Ua85Nh8Ua86acNh86a8Ya8Xa8YNNh85dna87a8SNa8Wa87a8WNa8ZaRNa8Va83NMMg8YN:tg8Wa8WNa8Za8SNaRa8YN:tgRaRNa83a8SNa8Va8YN:tg8Va8VNMMg8YJbbbb9ETmba8Wa8Y:rg8Y:vh8Wa8Va8Y:vh8VaRa8Y:vhRka8Aa8AIdba85aRa8XaRNNMg8SMUdba8Aa86a8Va8Xa8VNg8ZNMg86a8AIdlMUdla8Aa8Ua8Wa8Xa8WNg8YNMg8Ua8AIdwMUdwa8AaJaRa8ZNMg8Za8AIdxMUdxa8Aana8YaRNMg83a8AIdzMUdza8AaZa8Va8YNMg85a8AIdCMUdCa8Aa8:aRa8Xa8WaBNaRa81Na80a8VNMMg81:mNg8YNMgRa8AIdKMUdKa8Aa89a8Va8YNMg8Va8AId3MUd3a8Aa88a8Wa8YNMg8Wa8AIdaMUdaa8AaUa81a8YN:tg8Ya8AId8KMUd8Ka8Aa8Xa8XMg8Xa8AIdyMUdyaIa8Jc8S2fgea8SaeIdbMUdbaea86aeIdlMUdlaea8UaeIdwMUdwaea8ZaeIdxMUdxaea83aeIdzMUdzaea85aeIdCMUdCaeaRaeIdKMUdKaea8VaeId3MUd3aea8WaeIdaMUdaaea8YaeId8KMUd8Kaea8XaeIdyMUdykahcefgha8M9hmbkka9cal9hmbkkdnadTmbaaTmbcbhYinJbbbbh80a8KabaYcdtfgeclfydbgLcx2fgOIdwa8Kaeydbghcx2fgAIdwg8Z:tg8Va8VNaOIdbaAIdbg83:tg8Wa8WNaOIdlaAIdlg85:tg8Xa8XNMMg8Sa8Kaecwfydbg8Acx2fgeIdwa8Z:tg8YNa8Va8YNa8WaeIdba83:tg81Na8XaeIdla85:tgBNMMgRa8VN:tJbbbbJbbjZa8Sa8Ya8YNa81a81NaBaBNMMg8UNaRaRN:tg86:va86Jbbbb9BEg86Nh88a8Ua8VNaRa8YN:ta86Nh89a8SaBNaRa8XN:ta86Nh8:a8Ua8XNaRaBN:ta86NhZa8Sa81NaRa8WN:ta86Nhna8Ua8WNaRa81N:ta86Nhca8WaBNa8Xa81N:tgRaRNa8Xa8YNa8VaBN:tgRaRNa8Va81Na8Wa8YN:tgRaRNMM:rJbbbZNhRa8Pahaa2g8JcdtfhOa8Pa8Aaa2g8McdtfhAa8PaLaa2gDcdtfhCa8Z:mhJa85:mh9ea83:mhTascjdfheaahQJbbbbhBJbbbbh86Jbbbbh8SJbbbbh8UJbbbbh8ZJbbbbh83Jbbbbh85Jbbbbh87JbbbbhUinaecwfaRa89aCIdbaOIdbg8Y:tg8XNa88aAIdba8Y:tg81NMg8VNUdbaeclfaRaZa8XNa8:a81NMg8WNUdbaeaRaca8XNana81NMg8XNUdbaecxfaRaJa8VNa9ea8WNa8YaTa8XNMMMg8YNUdbaRa8Va8WNNa8ZMh8ZaRa8Va8XNNa8UMh8UaRa8Wa8XNNa8SMh8SaRa8Ya8YNNaUMhUaRa8Va8YNNa87Mh87aRa8Wa8YNNa85Mh85aRa8Xa8YNNa83Mh83aRa8Va8VNNa86Mh86aRa8Wa8WNNaBMhBaRa8Xa8XNNa80Mh80aOclfhOaCclfhCaAclfhAaeczfheaQcufgQmbkagahc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyagaLc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyaga8Ac8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdya8Ra8JcltfhLcbhOaahCinaLaOfgeascjdfaOfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbka8RaDcltfhLcbhOaahCinaLaOfgeascjdfaOfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbka8Ra8McltfhLcbhOaahCinaLaOfgeascjdfaOfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbkaYcifgYad6mbkkcbhAdndnamcwGgSmbJbbbbh86cbh9hcbh9icbh6xekcbh9ha3cbyd;y:L:cjbHjjjjbbh6asc:Cefasyd;8egecdtfa6BdbasaecefBd;8ecua6alabadaHz:fjjjbgCcltaCcjjjjiGEcbyd;y:L:cjbHjjjjbbh9iasc:Cefasyd;8egecdtfa9iBdbasaecefBd;8ea9iaCa6a8Kalz:gjjjbJFFuuh86aCTmba9iheaChOinaeIdbgRa86a86aR9EEh86aeclfheaOcufgOmbkaCh9hkdnalTmbaKclfheaKydbhCa5hOalhQcbhAincbaeydbgLaC9RaORbbcpeGEaAfhAaOcefhOaeclfheaLhCaQcufgQmbkaAce4hAkcuadaA9Rcifg9kcx2a9kc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbh0asc:Cefasyd;8egecdtfa0BdbasaecefBd;8ecua9kcdta9kcFFFFi0Ecbyd;y:L:cjbHjjjjbbh9masc:Cefasyd;8egecdtfa9mBdbasaecefBd;8ea3cbyd;y:L:cjbHjjjjbbh9nasc:Cefasyd;8egecdtfa9nBdbasaecefBd;8ealcbyd;y:L:cjbHjjjjbbh9oasc:Cefasyd;8egecdtfa9oBdbasaecefBd;8eaxaxNayJbbjZamclGEg9pa9pN:vh87JbbbbhUdnadak9nmbdna9kci6mbamcjdGh9qaaclth9ra0cwfh9sJbbbbh85JbbbbhUinascNefabadalaHz:cjjjbabh8Acbh3cbh9tinaba9tcdtfh8McbheindnaHa8AaefydbgAcdtghfydbgCaHa8Maec:W:G:cjbfydbcdtfydbgOcdtg8JfydbgQSmba5aOfRbbgYco2a5aAfRbbgLfRb;a:G:cjbg8LaLco2aYfgDRb;a:G:cjbg9cVcFeGTmbdnaQaC9nmbaDRb;W:G:cjbcFeGmekdnaLcufcFeGce0mbaYTmba8EahfydbaO9hmekdnaLTmbaYcufcFeGce0mba8Fa8JfydbaA9hmeka0a3cx2fgCaOaAa9ccFeGgQEBdlaCaAaOaQEBdbaCaQa8LGcb9hBdwa3cefh3kaeclfgecx9hmbkdna9tcifg9tad9pmba8Acxfh8Aa3cifa9k9nmekka3TmdcbhDinaIaHa0aDcx2fghydbgLcdtgCfydbg8Jc8S2fgeIdwa8KahydlgYcx2fgOIdwg8WNaeIdzaOIdbg8XNaeIdaMgRaRMMa8WNaeIdlaOIdlg8YNaeIdCa8WNaeId3MgRaRMMa8YNaeIdba8XNaeIdxa8YNaeIdKMgRaRMMa8XNaeId8KMMM:lhRJbbbbJbbjZaeIdyg8V:va8VJbbbb9BEh8Vdndnahydwg8MmbJFFuuhBxekJbbbbJbbjZaIaHaYcdtfydbc8S2fgeIdyg81:va81Jbbbb9BEaeIdwa8KaLcx2fgOIdwg81NaeIdzaOIdbg80NaeIdaMgBaBMMa81NaeIdlaOIdlgBNaeIdCa81NaeId3Mg81a81MMaBNaeIdba80NaeIdxaBNaeIdKMg81a81MMa80NaeId8KMMM:lNhBka8VaRNh80dnaaTmbagaLc8S2fgAIdwa8WNaAIdza8XNaAIdaMgRaRMMa8WNaAIdla8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaYaa2gQcdtfhOa8RaLaa2g8AcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEh8Sdndna8MmbJbbbbhRxekagaYc8S2fgAIdwa8KaLcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Pa8AcdtfhOa8RaQcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEhRka80a8SMh80aBaRMhBdndndna5aLfRbbc9:fPibeedkdna8Fa8Ea8EaCfydbaYSEaXaCfydbgQcdtfydbgCcu9hmbaXaYcdtfydbhCkagaQc8S2fgAIdwa8KaCcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaCaa2g8AcdtfhOa8RaQaa2g8JcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEh8Sdndna8MmbJbbbbhRxekagaCc8S2fgAIdwa8KaQcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Pa8JcdtfhOa8Ra8AcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEhRka80a8SMh80aBaRMhBxdkaXaCfydbgCaLSmbaHaYcdtfydbh8Aindndna8EaCcdtgQfydbgecuSmbaHaecdtfydba8ASmekdna8FaQfydbgecuSmbaHaecdtfydba8ASmekaYhekagaCc8S2fgAIdwa8Kaecx2fgOIdwg8WNaAIdzaOIdbg8XNaAIdaMgRaRMMa8WNaAIdlaOIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Paeaa2cdtfhOa8RaCaa2cltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbka80aR:lgRa81aRa819DEaRa9qEMh80aXaQfydbgCaL9hmbkkdna5aYfRbbgeciSmbaecl9hmeka8MTmbaXaYcdtfydbgCaYSmbindndna8EaCcdtgQfydbgecuSmbaHaecdtfydba8JSmekdna8FaQfydbgecuSmbaHaecdtfydba8JSmekaLhekagaCc8S2fgAIdwa8Kaecx2fgOIdwg8WNaAIdzaOIdbg8XNaAIdaMgRaRMMa8WNaAIdlaOIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Paeaa2cdtfhOa8RaCaa2cltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaBaR:lgRa81aRa819DEaRa9qEMhBaXaQfydbgCaY9hmbkkahaBa80aBa809DgeEUdwahaLaYaea8Mcb9hGgeEBdlahaYaLaeEBdbaDcefgDa39hmbkascjdfcbcj;qbz:xjjjb8Aa9shea3hOinascjdfaeydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbcefBdbaecxfheaOcufgOmbkcbhecbhOinascjdfaefgAydbhCaAaOBdbaCaOfhOaeclfgecj;qb9hmbkcbhea9shOinascjdfaOydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbgAcefBdba9maAcdtfaeBdbaOcxfhOa3aecefge9hmbkadak9RgAci9Uh9udnalTmbcbhea9nhOinaOaeBdbaOclfhOalaecefge9hmbkkcbh9va9ocbalz:xjjjbh9caAcO9Uh9wa9uce4h9tcbh8Lcbh8Mdnina0a9ma8Mcdtfydbcx2fg8JIdwgRa879Emea8La9u9pmeJFFuuh8Vdna9ta39pmba0a9ma9tcdtfydbcx2fIdwJbb;aZNh8VkdnaRa8V9ETmbaRaU9ETmba8La9w0mdkdna9caHa8JydlgDcdtg9xfg8AydbgAfg9yRbba9caHa8Jydbghcdtg9zfydbgefg9ARbbVmba5ahfRbbh9BdndnaKaecdtfgOclfydbgCaOydbgOSmbaCaO9RhCa8KaAcx2fhLa8Kaecx2fhYaEaOcitfheindna9naeydbcdtfydbgOaASmba9naeclfydbcdtfydbgQaASmbaOaQSmba8KaQcx2fgQIdba8KaOcx2fgOIdbg8W:tgRaYIdlaOIdlg8X:tg80NaQIdla8X:tg8VaYIdba8W:tgBN:tg8YaRaLIdla8X:tg8SNa8VaLIdba8W:tg8UN:tg8XNa8VaYIdwaOIdwg81:tg8ZNaQIdwa81:tg8Wa80N:tg80a8VaLIdwa81:tg83Na8Wa8SN:tg8VNa8WaBNaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9FmikaecwfheaCcufgCmbkkdndna9Bc99fcFeGce0mba9na9zfaDBdbaXa9zfydbgeahSmeina8AydbhAdndna8EaecdtgOfydbgecuSmbaHaecdtfydbaASmekdna8FaOfydbgecuSmbaHaecdtfydbaASmekaDheka9naOfaeBdbaXaOfydbgeah9hmbxdkkdndna9BcFeGcdSmbaDhexekdna8Fa8Ea8Ea9zfydbaDSEaXa9zfydbghcdtfydbgecu9hmbaXa9xfydbheka9na9zfaDBdbka9nahcdtfaeBdbka9Ace86bba9yce86bba8JIdwgRaUaUaR9DEhUa9vcefh9vcecda9BcFeGceSEa8Lfh8Lxeka9tcefh9tka8Mcefg8Ma39hmbkka9vTmddnalTmbcbhLcbhhindna9nahcdtgefydbgAahSmbaHaAcdtfydbh8AdnahaHaefydb9hg8JmbaIa8Ac8S2fgeaIahc8S2fgOIdbaeIdbMUdbaeaOIdlaeIdlMUdlaeaOIdwaeIdwMUdwaeaOIdxaeIdxMUdxaeaOIdzaeIdzMUdzaeaOIdCaeIdCMUdCaeaOIdKaeIdKMUdKaeaOId3aeId3MUd3aeaOIdaaeIdaMUdaaeaOId8KaeId8KMUd8KaeaOIdyaeIdyMUdya8NTmba8Na8Acltfgea8NahcltfgOIdbaeIdbMUdbaeaOIdlaeIdlMUdlaeaOIdwaeIdwMUdwaeaOIdxaeIdxMUdxkaaTmbagaAc8S2fgeagahc8S2g8MfgOIdbaeIdbMUdbaeaOIdlaeIdlMUdlaeaOIdwaeIdwMUdwaeaOIdxaeIdxMUdxaeaOIdzaeIdzMUdzaeaOIdCaeIdCMUdCaeaOIdKaeIdKMUdKaeaOId3aeId3MUd3aeaOIdaaeIdaMUdaaeaOId8KaeId8KMUd8KaeaOIdyaeIdyMUdya9raA2hYa8RhOaahCinaOaYfgeaOaLfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbka8JmbJbbbbJbbjZaIa8MfgeIdygR:vaRJbbbb9BEaeIdwa8Ka8Acx2fgOIdwgRNaeIdzaOIdbg8VNaeIdaMg8Wa8WMMaRNaeIdlaOIdlg8WNaeIdCaRNaeId3MgRaRMMa8WNaeIdba8VNaeIdxa8WNaeIdKMgRaRMMa8VNaeId8KMMM:lNgRa85a85aR9DEh85kaLa9rfhLahcefghal9hmbkcbhOa8EheindnaeydbgAcuSmbdnaOa9naAcdtgCfydbgA9hmbcuhAa8EaCfydbgCcuSmba9naCcdtfydbhAkaeaABdbkaeclfhealaOcefgO9hmbkcbhOa8FheindnaeydbgAcuSmbdnaOa9naAcdtgCfydbgA9hmbcuhAa8FaCfydbgCcuSmba9naCcdtfydbhAkaeaABdbkaeclfhealaOcefgO9hmbkka85aUaaEh85cbhOabhecbhAindnaHa9naeydbcdtfydbgLcdtfydbgCaHa9naeclfydbcdtfydbgYcdtfydbgQSmbaCaHa9naecwfydbcdtfydbg8AcdtfydbghSmbaQahSmbabaOcdtfgCaLBdbaCcwfa8ABdbaCclfaYBdbaOcifhOkaecxfheaAcifgAad6mbkdndnaSmbaOhdxekdnaOak0mbaOhdxekdna86a859FmbaOhdxekJFFuuh86cbhdabhecbhAindna9ia6aeydbgCcdtfydbcdtfIdbgRa859ETmbaeclf8Pdbh9CabadcdtfgQaCBdbaQclfa9C83dbaRa86a86aR9EEh86adcifhdkaecxfheaAcifgAaO6mbkkadak0mbxdkkascNefabadalaHz:cjjjbkdndnadak0mbadhYxekdnaSmbadhYxekdna86a879FmbadhYxekcehQina86Jbb;aZNgRa87aRa879DEh8WJbbbbhRdna9hTmba9ihea9hhOinaeIdbg8VaRa8Va8W9FEaRa8VaR9EEhRaeclfheaOcufgOmbkkJFFuuh86cbhYabhecbhOindna9ia6aeydbgAcdtfydbcdtfIdbg8Va8W9ETmbaeclf8Pdbh9CabaYcdtfgCaABdbaCclfa9C83dba8Va86a86a8V9EEh86aYcifhYkaecxfheaOcifgOad6mbkdnaQaYad9hVceGmbadhYxdkaRaUaUaR9DEhUaYak9nmecbhQaYhda86a879FmbkkdnamcjjjjdGTmba9ocbalz:xjjjbh8AdnaYTmbabheaYhOina8AaeydbgAfce86bba8AaHaAcdtfydbfce86bbaeclfheaOcufgOmbkkascNefabaYalaHz:cjjjbdndnalTmbcbhCindna8AaCfRbbTmbdna5aCfRbbPlbeebekdnaHaCcdtgLfydbgeaCSmba8KaCcx2fgOa8Kaecx2fgeydwBdwaOae8Pdb83dbxekaIaCc8S2fgQIdygnanJL:3;rUNgRMh87aQIdwgxaRMh8SaQIdlg9DaRMh8UaQIdbg9EaRMh81aQIdag9FaRa8KaCcx2fg8JIdwg88N:th8ZaQId3g9GaRa8JIdlg89N:th83aQIdKg9Ha8JIdbg8:aRN:th80JbbbbhZaQIdCg9IJbbbbMh85aQIdzg9JJbbbbMhBaQIdxg9KJbbbbMh86dndnaaTmbaChAinJbbbba87agaAc8S2fgOIdygR:vaRJbbbb9BEhRa8RaAaa2cltfheaOIdaa87Na8ZMh8ZaOId3a87Na83Mh83aOIdKa87Na80Mh80aOIdCa87Na85Mh85aOIdza87NaBMhBaOIdxa87Na86Mh86aOIdwa87Na8SMh8SaOIdla87Na8UMh8UaOIdba87Na81Mh81aahOina8ZaecwfIdbg8VaecxfIdbg8YNaRN:th8Za83aeclfIdbg8Wa8YNaRN:th83a85a8Wa8VNaRN:th85a81aeIdbg8Xa8XNaRN:th81a80a8Xa8YNaRN:th80aBa8Xa8VNaRN:thBa86a8Xa8WNaRN:th86a8Sa8Va8VNaRN:th8Sa8Ua8Wa8WNaRN:th8UaeczfheaOcufgOmbkaXaAcdtfydbgAaC9hmbka8NTmba8NaCcltfgeIdxhTaeIdwhcaeIdlhJaeIdbhRxekJbbbbhTJbbbbhcJbbbbhJJbbbbhRkaBa81:vg8Wa80Na8Z:ta85aBa86a81:vg8VN:tg8Za8Ua86a8VN:tg8Y:vg8Xa8Va80Na83:tg8UN:th83acaRa8WN:taJaRa8VN:tg86a8XN:tg85a8SaBa8WN:ta8Za8XN:tgB:vg8S:mh8Za86a8Y:vgc:mhJdnJbbbbaRaRa81:vg9eN:ta86acN:ta85a8SN:tg86:la87J:983:g81NgR9ETmba8Za83NaJa8UNa9ea80NaT:tMMa86:vhZka81:laR9ETmba8Y:laR9ETmbaB:laR9ETmba9e:maZNa8W:ma8ZaZNa83aB:vMgBNa8V:maJaZNa8X:maBNa8Ua8Y:vMMg85Na80:ma81:vMMMh87aKaLfgeclfydbgOaeydbge9RhhaEaecitfhLJbbbbhRdnaOaeSg8MmbJbbbbhRaLheahhAina8Kaeclfydbcx2fgOIdwa88:tg8Va8VNaOIdba8::tg8Va8VNaOIdla89:tg8Va8VNMMg8Va8Kaeydbcx2fgOIdwa88:tg8Wa8WNaOIdba8::tg8Wa8WNaOIdla89:tg8Wa8WNMMg8WaRaRa8W9DEgRaRa8V9DEhRaecwfheaAcufgAmbkaR:rgRaRNhRkaBa88:tg8Va8VNa87a8::tg8Va8VNa85a89:tg8Va8VNMMaR9EmbaQId8KhZdna8Mmbina8KaLclfydbcx2fgeIdba8KaLydbcx2fgOIdbg8W:tgRa89aOIdlg8X:tg80NaeIdla8X:tg8Va8:a8W:tg86N:tg8YaRa85a8X:tg8SNa8Va87a8W:tg8UN:tg8XNa8Va88aOIdwg81:tg8ZNaeIdwa81:tg8Wa80N:tg80a8VaBa81:tg83Na8Wa8SN:tg8VNa8Wa86NaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9FmdaLcwfhLahcufghmbkkJbbbbJbbjZan:vanJbbbb9BEgRaxaBNa9Ja87Na9FMg8Va8VMMaBNa9Da85Na9IaBNa9GMg8Va8VMMa85Na9Ea87Na9Ka85Na9HMg8Va8VMMa87NaZMMM:lNaRaxa88Na9Ja8:Na9FMg8Va8VMMa88Na9Da89Na9Ia88Na9GMg8Va8VMMa89Na9Ea8:Na9Ka89Na9HMg8Va8VMMa8:NaZMMM:lNJbb;aZNJ:983:g81M9Emba8JaBUdwa8Ja85Udla8Ja87UdbkaCcefgCal9hmbkdnaambcbhaxdkcbhQindna8AaQfRbbTmbaHaQcdtgefydbaQ9hmba5aQfhhaXaefh8Ja8KaQcx2fhAa8PaQaa2cdtfh8McbhEincuhCdnahRbbc99fcFeGce0mbaQhCa8JydbgeaQSmba8PaEcdtgOfhLa8MaOfIdbhRaQhCinaChOcuhCdnaLaeaa2cdtfIdbaR9CmbaOcuSmbaOhCagaec8S2fIdyagaOc8S2fIdy9ETmbaehCkaXaecdtfydbgeaQ9hmbkka8PaEcdtfhLa8RaEcltfhKaQheinaLaeaa2cdtfJbbbbJbbjZagaeaCaCcuSEgOc8S2fIdygR:vaRJbbbb9BEaKaOaa2cltfgOIdwaAIdwNaOIdbaAIdbNaOIdlaAIdlNMMaOIdxMNUdbaXaecdtfydbgeaQ9hmbkaEcefgEaa9hmbkkaQcefgQal9hmbxdkkaambcbhakaiavaoarawaaala8Ka8Pazasayasc1efa5a8Aaqz:hjjjbkdnamcjjjjlGTmbazmbaYTmbabhecbhLina5aeydbgAfRbbc3thQaecwfgXydbhHcjjjj94hCdna8EaAcdtgEfydbaeclfgKydbgOSmbcjjjj94cba8FaOcdtfydbaASEhCkaeaQaCVaAVBdba5aOfRbbc3thacjjjj94hCcjjjj94hQdna8EaOcdtfydbaHSmbcjjjj94cba8FaHcdtfydbaOSEhQkaKaaaQVaOVBdba5aHfRbbc3thOdna8EaHcdtfydbaASmbcjjjj94cba8FaEfydbaHSEhCkaXaOaCVaHVBdbaecxfheaLcifgLaY6mbkkdnazTmbaYTmbaYheinabazabydbcdtfydbBdbabclfhbaecufgembkkdnaPTmbaPa9paU:rNUdbkdnasyd;8egHTmbaHcdtasc:Ceffc98fheinaeydbcbyd;C:L:cjbH:bjjjbbaec98fheaHcufgHmbkkascj;sbf8KjjjjbaYk;Yieouabydlhvabydbclfcbaicdtz:xjjjbhoadci9UhrdnadTmbdnalTmbaehwadhDinaoalawydbcdtfydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbxdkkaehwadhDinaoawydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbkkdnaiTmbcbhDaohwinawydbhqawaDBdbawclfhwaqaDfhDaicufgimbkkdnadci6mbinaecwfydbhwaeclfydbhDaeydbhidnalTmbalawcdtfydbhwalaDcdtfydbhDalaicdtfydbhikavaoaicdtfgqydbcitfaDBdbavaqydbcitfawBdlaqaqydbcefBdbavaoaDcdtfgqydbcitfawBdbavaqydbcitfaiBdlaqaqydbcefBdbavaoawcdtfgwydbcitfaiBdbavawydbcitfaDBdlawawydbcefBdbaecxfhearcufgrmbkkabydbcbBdbk:todDue99aicd4aifhrcehwinawgDcethwaDar6mbkcuaDcdtgraDcFFFFi0Ecbyd;y:L:cjbHjjjjbbhwaoaoyd9GgqcefBd9GaoaqcdtfawBdbawcFearz:xjjjbhkdnaiTmbalcd4hlaDcufhxcbhminamhDdnavTmbavamcdtfydbhDkcbadaDal2cdtfgDydlgwawcjjjj94SEgwcH4aw7c:F:b:DD2cbaDydbgwawcjjjj94SEgwcH4aw7c;D;O:B8J27cbaDydwgDaDcjjjj94SEgDcH4aD7c:3F;N8N27axGhwamcdthPdndndnavTmbakawcdtfgrydbgDcuSmeadavaPfydbal2cdtfgsIdbhzcehqinaqhrdnadavaDcdtfydbal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmlkarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbxdkkakawcdtfgrydbgDcuSmbadamal2cdtfgsIdbhzcehqinaqhrdnadaDal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmikarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbkkaramBdbamhDkabaPfaDBdbamcefgmai9hmbkkakcbyd;C:L:cjbH:bjjjbbaoaoyd9GcufBd9GdnaeTmbaiTmbcbhDaehwinawaDBdbawclfhwaiaDcefgD9hmbkcbhDaehwindnaDabydbgrSmbawaearcdtfgrydbBdbaraDBdbkabclfhbawclfhwaiaDcefgD9hmbkkk;:odvuv998Jjjjjbca9Rgocbyd1:G:cjbBdKaocb8Pdj:G:cjb83izaocbydN:G:cjbBdwaocb8Pd:m:G:cjb83ibdnadTmbaicd4hrdnabmbdnalTmbcbhwinaealawcdtfydbar2cdtfhDcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxikkarcdthwcbhDincbhiinaoczfaifgqaeaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaeawfheaDcefgDad9hmbxdkkdnalTmbcbhwinabawcx2fgiaealawcdtfydbar2cdtfgDIdbUdbaiaDIdlUdlaiaDIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxdkkarcdthlcbhwaehDinabawcx2fgiaeawar2cdtfgqIdbUdbaiaqIdlUdlaiaqIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaDalfhDawcefgwad9hmbkkJbbbbaoIdbaoIdzgx:tgkakJbbbb9DEgkaoIdlaoIdCgm:tgPaPak9DEgkaoIdwaoIdKgP:tgsasak9DEhsdnabTmbadTmbJbbbbJbbjZas:vasJbbbb9BEhkinabakabIdbax:tNUdbabclfgoakaoIdbam:tNUdbabcwfgoakaoIdbaP:tNUdbabcxfhbadcufgdmbkkdnavTmbavaPUdwavamUdlavaxUdbkask:WlewudnaeTmbcbhvabhoinaoavBdbaoclfhoaeavcefgv9hmbkkdnaiTmbcbhrinadarcdtfhwcbhDinalawaDcdtgvyd:G:G:cjbcdtfydbcdtfydbhodnalawavfydbcdtfydbgqabaqcdtfgkydbgvSmbinakabavgqcdtfgxydbgvBdbaxhkaqav9hmbkkdnaoabaocdtfgkydbgvSmbinakabavgocdtfgxydbgvBdbaxhkaoav9hmbkkdnaqaoSmbabaqaoaqao0Ecdtfaqaoaqao6EBdbkaDcefgDci9hmbkarcifgrai6mbkkdnaembcbskcbhxindnalaxcdtgvfydbax9hmbaxhodnaxabavfgDydbgvSmbaDhqinaqabavgocdtfgkydbgvBdbakhqaoav9hmbkkaDaoBdbkaxcefgxae9hmbkcbhkabhvcbhoindndnaoalydbgq9hmbdnaoavydbgq9hmbavakBdbakcefhkxdkavabaqcdtfydbBdbxekavabaqcdtfydbBdbkalclfhlavclfhvaeaocefgo9hmbkakk;jiilud99euabcbaecltz:xjjjbhvdnalTmbadhoaihralhwinarcwfIdbhDarclfIdbhqavaoydbcltfgkarIdbakIdbMUdbakaqakIdlMUdlakaDakIdwMUdwakakIdxJbbjZMUdxaoclfhoarcxfhrawcufgwmbkkdnaeTmbavhkaehrinakcxfgoIdbhDaocbBdbakakIdbJbbbbJbbjZaD:vaDJbbbb9BEgDNUdbakclfgoaDaoIdbNUdbakcwfgoaDaoIdbNUdbakczfhkarcufgrmbkkdnalTmbinavadydbcltfgkaicwfIdbakIdw:tgDaDNaiIdbakIdb:tgDaDNaiclfIdbakIdl:tgDaDNMMgDakIdxgqaqaD9DEUdxadclfhdaicxfhialcufglmbkkdnaeTmbavcxfhkinabakIdbUdbakczfhkabclfhbaecufgembkkk:moerudnaoTmbaecd4hzdnavTmbaicd4hHavcdthOcbhAindnaPaAfRbbTmbaAhednaDTmbaDaAcdtfydbhekdnasTmbasaefRbbceGmekdnamaAfRbbcvSmbabaeaz2cdtfgiaraAcx2fgCIdbakNaxIdbMUdbaiaCIdlakNaxIdlMUdlaiaCIdwakNaxIdwMUdwkadaeaH2cdtfhXaqheawhiavhCinaXaeydbcdtgQfaiIdbalaQfIdb:vUdbaeclfheaiclfhiaCcufgCmbkkawaOfhwaAcefgAao9hmbxdkkdnasmbcbheaDhiindnaPaefRbbTmbaehCdnaDTmbaiydbhCkamaefRbbcvSmbabaCaz2cdtfgCarIdbakNaxIdbMUdbaCarclfIdbakNaxIdlMUdlaCarcwfIdbakNaxIdwMUdwkaiclfhiarcxfhraoaecefge9hmbxdkkdnaDTmbindnaPRbbTmbasaDydbgefRbbceGmbamRbbcvSmbabaeaz2cdtfgearIdbakNaxIdbMUdbaearclfIdbakNaxIdlMUdlaearcwfIdbakNaxIdwMUdwkaPcefhPaDclfhDamcefhmarcxfhraocufgombxdkkazcdthicbheindnaPaefRbbTmbasaefRbbceGmbamaefRbbcvSmbabarIdbakNaxIdbMUdbabclfarclfIdbakNaxIdlMUdbabcwfarcwfIdbakNaxIdwMUdbkarcxfhrabaifhbaoaecefge9hmbkkk8MbabaeadaialavcbcbcbcbcbaoarawaDz:bjjjbk8MbabaeadaialavaoarawaDaqakaxamaPz:bjjjbkRbababaeadaialavaoarawaDaqakaxcjjjjdVamz:bjjjbk:vgoque99due99duq998Jjjjjbc;Wb9Rgq8Kjjjjbcbhkaqcxfcbc;Kbz:xjjjb8Aaqcualcx2alc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbgxBdxaqceBd2axaialavcbcbz:ejjjb8AaqcualcdtalcFFFFi0Egmcbyd;y:L:cjbHjjjjbbgiBdzaqcdBd2dndnJFF959eJbbjZawJbbjZawJbbjZ9DE:vawJ9VO:d869DEgw:lJbbb9p9DTmbaw:OhPxekcjjjj94hPkadci9Uhsarco9UhzdndnaombaPcd9imekdnalTmbaPcuf:YhwdnaoTmbcbhvaihHaxhOindndnaoavfRbbceGTmbavcjjjjlVhAxekdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHaOcxfhOalavcefgv9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkadTmbcbhkaehvcbhOinakaiavclfydbcdtfydbgHaiavcwfydbcdtfydbgA9haiavydbcdtfydbgXaH9haXaA9hGGfhkavcxfhvaOcifgOad6mbkkarci9UhQdndnaz:Z:rJbbbZMgw:lJbbb9p9DTmbaw:Ohvxekcjjjj94hvkaQ:ZhLcbhKc:bwhzdninakaQ9pmeazaP9Rcd9imeavazcufgOavaO9iEaPcefavaP9kEhYdnalTmbaYcuf:YhwdnaoTmbcbhOaihHaxhvindndnaoaOfRbbceGTmbaOcjjjjlVhAxekdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHavcxfhvalaOcefgO9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkcbhOdnadTmbaehvcbhHinaOaiavclfydbcdtfydbgAaiavcwfydbcdtfydbgX9haiavydbcdtfydbgraA9haraX9hGGfhOavcxfhvaHcifgHad6mbkkdnas:ZgCaL:taY:Ygwaz:Y:tg8ANak:ZgEaO:Zg3:tNaEaL:tawaP:Y:tg5Na3aC:tNMg8EJbbbb9BmbaCaE:ta5a8Aa3aL:tNNNa8E:vawMhwkdndnaOaQ0mbaOhkaYhPxekaOhsaYhzkdndnaKcl0mbdnawJbbbZMgw:lJbbb9p9DTmbaw:Ohvxdkcjjjj94hvxekaPazfcd9ThvkaKcefgKcs9hmbkkdndndnakmbJbbjZhwcbhOcdhvaDmexdkalcd4alfhHcehOinaOgvcethOavaH6mbkaqcuavcdtavcFFFFi0Ecbyd;y:L:cjbHjjjjbbgYBdCaqciBd2aqamcbyd;y:L:cjbHjjjjbbgzBdKaqclBd2dnalTmbaPcuf:YhwdnaoTmbcbhOaihAaxhHindndnaoaOfRbbceGTmbaOcjjjjlVhXxekdndnaHclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqthXdndnaHcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarVhXdndnaHIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarcCtVhXkaAaXBdbaAclfhAaHcxfhHalaOcefgO9hmbxdkkaxhOaihHalhAindndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcCthXdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkarcqtaXVhXdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaHaXarVBdbaOcxfhOaHclfhHaAcufgAmbkkaqcuaYavazaialz:mjjjbgXc8S2gvaXc;D;O;f8U0Ecbyd;y:L:cjbHjjjjbbgiBd3aqcvBd2aicbavz:xjjjbhOdnadTmbcbhraehiinaxaiclfydbgocx2fgvIdbaxaiydbgPcx2fgHIdbg3:tgCaxaicwfydbgYcx2fgAIdlaHIdlg8A:tgwNavIdla8A:tgEaAIdba3:tg8EN:tgLaLNaEaAIdwaHIdwg5:tg8FNavIdwa5:tgEawN:tgwawNaEa8ENaCa8FN:tgCaCNMMg8E:rhEJbbnnJbbjZazaPcdtfydbgvazaocdtfydbgASavazaYcdtfydbgoSGgHEh8Fdna8EJbbbb9ETmbaLaE:vhLaCaE:vhCawaE:vhwkaOavc8S2fgvavIdbawa8FaE:rNgEawNNg8FMUdbavaCaEaCNgaNghavIdlMUdlavaLaEaLNg8ENggavIdwMUdwavawaaNgaavIdxMUdxava8EawNg8JavIdzMUdzavaCa8ENg8EavIdCMUdCavawaEaLa5Nawa3Na8AaCNMM:mg8ANg3NgwavIdKMUdKavaCa3NgCavId3MUd3avaLa3NgLavIdaMUdaava3a8ANg3avId8KMUd8KavaEavIdyMUdydnaHmbaOaAc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdyaOaoc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdykaicxfhiarcifgrad6mbkkcbhAaqcuaXcdtgvaXcFFFFi0Egicbyd;y:L:cjbHjjjjbbgHBdaaqcoBd2aqaicbyd;y:L:cjbHjjjjbbgiBd8KaqcrBd2aHcFeavz:xjjjbhPdnalTmbazhHinJbbbbJbbjZaOaHydbgrc8S2fgvIdygw:vawJbbbb9BEavIdwaxcwfIdbgwNavIdzaxIdbgCNavIdaMgLaLMMawNavIdlaxclfIdbgLNavIdCawNavId3MgwawMMaLNavIdbaCNavIdxaLNavIdKMgwawMMaCNavId8KMMM:lNhwdndnaParcdtgvfgrydbcuSmbaiavfIdbaw9ETmekaraABdbaiavfawUdbkaHclfhHaxcxfhxalaAcefgA9hmbkkdndnaXmbJbbbbhwxekJbbbbhwinaiIdbgCawawaC9DEhwaiclfhiaXcufgXmbkaw:rhwkakcd4akfhOcehiinaigvcethiavaO6mbkcbhOaqcuavcdtgiavcFFFFi0Ecbyd;y:L:cjbHjjjjbbgHBdyaHcFeaiz:xjjjbhXdnadTmbavcufhrcbhkcbhxindnazaeaxcdtfgvydbcdtfydbgiazavclfydbcdtfydbgOSmbaiazavcwfydbcdtfydbgvSmbaOavSmbaPavcdtfydbhAdndnaPaOcdtfydbgvaPaicdtfydbgi9pmbavaA9pmbaAhlaihoavhAxekdnaAai9pmbaAav9pmbaihlavhoxekavhlaAhoaihAkabakcx2fgvaABdbavcwfaoBdbavclfalBdbdnaXaoc:3F;N8N2alc:F:b:DD27aAc;D;O:B8J27arGgOcdtfgvydbgicuSmbcehHinaHhvdnabaicx2fgiydbaA9hmbaiydlal9hmbaiydwaoSmikavcefhHaXaOavfarGgOcdtfgvydbgicu9hmbkkavakBdbakcefhkkaxcifgxad6mbkakci2hOkcwhvaDTmekaDawUdbkavcdthvaqcxfc98fhiinaiavfydbcbyd;C:L:cjbH:bjjjbbavc98fgvmbkaqc;Wbf8KjjjjbaOk:0iewuabcFeaecdtz:xjjjbhbdnalmbcbskaecufhvdndnaiTmbcbhocbhrindndndnabaiarcdtgwfydbgDcm4aD7c:v;t;h;Ev2gecs4ae7avGgqcdtfgkydbgxcuSmbceheinaiaxcdtgxfydbaDSmdaqaefhxaecefheabaxavGgqcdtfgkydbgxcu9hmbkkakarBdbaoheaocefhoxekadaxfydbhekadawfaeBdbarcefgral9hmbxdkkcbhocbhDindnabaDcm4aD7c:v;t;h;Ev2gecs4ae7avGgqcdtfgkydbgxcuSmbaxaDSmbceheinabaqaefavGgqcdtfgkydbgxcuSmeaecefheaxaD9hmbkkdndnaxcu9hmbakaDBdbaoheaocefhoxekadaxcdtfydbhekadaDcdtfaeBdbaDcefgDal9hmbkkaok:3ldrue9:8Jjjjjbc;Wb9Rgr8Kjjjjbcbhwarcxfcbc;Kbz:xjjjb8AdnabaeSmbabaeadcdtz:wjjjb8AkarcualcdtalcFFFFi0EgDcbyd;y:L:cjbHjjjjbbgqBdxarceBd2aqcbaialavcbarcxfz:djjjbcualcx2alc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbhkarcxfaryd2gxcdtfakBdbaraxcefgmBd2akaialavcbcbz:ejjjb8AarcxfamcdtfaDcbyd;y:L:cjbHjjjjbbgiBdbaraxcdfgvBd2arcxfavcdtfcuaialaeadaqz:fjjjbgecltaecjjjjiGEcbyd;y:L:cjbHjjjjbbgqBdbaqaeaiakalz:gjjjbaxcifhkdnadTmbaoaoNhocbhwabhlcbheindnaqaialydbgvcdtfydbcdtfIdbao9ETmbalclf8PdbhPabawcdtfgDavBdbaDclfaP83dbawcifhwkalcxfhlaecifgead6mbkkdnakTmbaxcdtarcxffcwfhlinalydbcbyd;C:L:cjbH:bjjjbbalc98fhlakcufgkmbkkarc;Wbf8Kjjjjbawk;lOoDud99oue99vuv998Jjjjjbc;Wb9Rgw8KjjjjbdndnarmbcbhDxekawcxfcbc;Kbz:xjjjb8Aawcuadcx2adc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbgqBdxawceBd2aqaeadaicbcbz:ejjjb8AawcuadcdtadcFFFFi0Egkcbyd;y:L:cjbHjjjjbbgxBdzawcdBd2adcd4adfhecehiinaigmcethiamae6mbkcbhPawcuamcdtgsamcFFFFi0Ecbyd;y:L:cjbHjjjjbbgzBdCawciBd2dndnar:ZgH:rJbbbZMgO:lJbbb9p9DTmbaO:Ohixekcjjjj94hikamcufhAc:bwhCcbhXadhQcbhLinaiaCcufgeaiae9iEaPcefaiaP9kEhDdndnadTmbaDcuf:YhOaqhiaxheadhKindndnaiIdbaONJbbbZMgY:lJbbb9p9DTmbaY:Oh8Axekcjjjj94h8Aka8AcCth8AdndnaiclfIdbaONJbbbZMgY:lJbbb9p9DTmbaY:OhExekcjjjj94hEkaEcqta8AVh8AdndnaicwfIdbaONJbbbZMgY:lJbbb9p9DTmbaY:OhExekcjjjj94hEkaea8AaEVBdbaicxfhiaeclfheaKcufgKmbkazcFeasz:xjjjbh3cbh5cbh8Eindna3axa8Ecdtfydbg8Acm4a8A7c:v;t;h;Ev2gics4ai7aAGgKcdtfgEydbgecuSmbaea8ASmbcehiina3aKaifaAGgKcdtfgEydbgecuSmeaicefhiaea8A9hmbkkaEa8ABdba5aecuSfh5a8Ecefg8Ead9hmbxdkkazcFeasz:xjjjb8Acbh5kdnaQ:ZgYaH:taD:YgOaC:Y:tg8FNaX:Zgaa5:Zgh:tNaaaH:taOaP:Y:tggNahaY:tNMg8JJbbbb9BmbaYaa:taga8FahaH:tNNNa8J:vaOMhOkaPaDa5ar0geEhPaXa5aeEhXdna5arSmbaDaCaeEgCaP9Rcd9imbdndnaLcl0mbdnaOJbbbZMgO:lJbbb9p9DTmbaO:Ohixdkcjjjj94hixekaPaCfcd9Thika5aQaeEhQaLcefgLcs9hmekkdndnaXmbcihicbhDxekawakcbyd;y:L:cjbHjjjjbbg8ABdKawclBd2aPcuf:YhYdnadTmbaqhiaxheadhKindndnaiIdbaYNJbbbZMgO:lJbbb9p9DTmbaO:OhExekcjjjj94hEkaEcCthEdndnaiclfIdbaYNJbbbZMgO:lJbbb9p9DTmbaO:Oh3xekcjjjj94h3ka3cqtaEVhEdndnaicwfIdbaYNJbbbZMgO:lJbbb9p9DTmbaO:Oh3xekcjjjj94h3kaeaEa3VBdbaicxfhiaeclfheaKcufgKmbkkawcuazama8Aaxadz:mjjjbgDc32giaDc;j:KM;jb0Ecbyd;y:L:cjbHjjjjbbgeBd3awcvBd2aecbaiz:xjjjbh3avcd4hxdnadTmbdnalTmbaxcdth8Ea8AhEaqhealhKadhAina3aEydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaKIdbaiIdxMUdxaiaKclfIdbaiIdzMUdzaiaKcwfIdbaiIdCMUdCaiaiIdKJbbjZMUdKaEclfhEaecxfheaKa8EfhKaAcufgAmbxdkka8AhKaqheadhEina3aKydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaiIdxJbbbbMUdxaiaiIdzJbbbbMUdzaiaiIdCJbbbbMUdCaiaiIdKJbbjZMUdKaKclfhKaecxfheaEcufgEmbkkdnaDTmba3hiaDheinaiaiIdbJbbbbJbbjZaicKfIdbgO:vaOJbbbb9BEgONUdbaiclfgKaOaKIdbNUdbaicwfgKaOaKIdbNUdbaicxfgKaOaKIdbNUdbaiczfgKaOaKIdbNUdbaicCfgKaOaKIdbNUdbaic3fhiaecufgembkkcbhEawcuaDcdtgCaDcFFFFi0Egicbyd;y:L:cjbHjjjjbbgeBdaawcoBd2awaicbyd;y:L:cjbHjjjjbbg8EBd8KaecFeaCz:xjjjbh5dnadTmbaoJbbjZJbbjZaY:vaPceSENgOaONhYaxcdthxalheinaYaecN:H:cjbalEgKIdwa3a8AydbgAc32fgiIdC:tgOaONaKIdbaiIdx:tgOaONaKIdlaiIdz:tgOaONMMNaqcwfIdbaiIdw:tgOaONaqIdbaiIdb:tgOaONaqclfIdbaiIdl:tgOaONMMMhOdndna5aAcdtgifgKydbcuSmba8EaifIdbaO9ETmekaKaEBdba8EaifaOUdbka8Aclfh8AaqcxfhqaeaxfheadaEcefgE9hmbkkaba5aCz:wjjjb8Acrhikaicdthiawcxfc98fheinaeaifydbcbyd;C:L:cjbH:bjjjbbaic98fgimbkkawc;Wbf8KjjjjbaDk:Pdidui99ducbhi8Jjjjjbca9Rglcbyd1:G:cjbBdKalcb8Pdj:G:cjb83izalcbydN:G:cjbBdwalcb8Pd:m:G:cjb83ibdndnaembJbbjFhvJbbjFhoJbbjFhrxekadcd4cdthwincbhdinalczfadfgDabadfIdbgvaDIdbgoaoav9EEUdbaladfgDavaDIdbgoaoav9DEUdbadclfgdcx9hmbkabawfhbaicefgiae9hmbkalIdwalIdK:thralIdlalIdC:thoalIdbalIdz:thvkJbbbbavavJbbbb9DEgvaoaoav9DEgvararav9DEk:H8Modui99lud99Aus998Jjjjjbcji9RgD8KjjjjbcbhqaDcxfcbc;Kbz:xjjjb8AaDcbBdwaD9cb83ibaDcbyd;i:L:cjbBd1eaDcb8Pd;a:L:cjb83ijeaDcbyd;u:L:cjbBd94aDcb8Pd;m:L:cjb83i9WdndnavmbJbbjFhkJbbjFhxJbbjFhmxekaocd4cdthPalhsincbhzinaDcjefazfgHasazfIdbgkaHIdbgxaxak9EEUdbaDc;WbfazfgHakaHIdbgxaxak9DEUdbazclfgzcx9hmbkasaPfhsaqcefgqav9hmbkaDId94aDId1e:thmaDIdtaDId:ee:thxaDId9WaDIdje:thkkJbbbbhOdnar:YgAJq;x8J88MaA:vJbbbbakakJbbbb9DEgkaxaxak9DEgkamamak9DENgxJbbbb9Bmbarc9:f:Yax:vhOkaDcCfhCaDcxfcxfhXcbhzinaDazfaDcjefazfIdbgkaxaDc;WbfazfIdbak:t:tJbbb:;NMUdbazclfgzcx9hmbkcbhQaDarar2gLar2gzcbyd;y:L:cjbHjjjjbbgHBdxaDceBd2aHcbazz:xjjjbgKcbcbadaialaoaraOaDawz:rjjjbcdhYaDcuaLcdtaLcFFFFi0Eg8Acbyd;y:L:cjbHjjjjbbgEBdzaDcdBd2aDcjefcbarz:xjjjb8Acbh3dnaLTmbdnarcb9kmbaKhzaEhHaLhsincbh3aHcbcuazaDcjefarz:AjjjbEBdbazarfhzaHclfhHascufgsmbxdkkaKhPcbh3cbhvindndnaKavar2faDcjefarz:AjjjbTmbcbhHaPhzarhsinazaHazRbbgqfgHcbaqE86bbazcefhzascufgsmbkaEavcdtfa3BdbaHa3fh3xekaEavcdtfcuBdbkaParfhPavcefgvaL9hmbkkdnabTmbaDcua3cotgza3cFFF8F0Ecbyd;y:L:cjbHjjjjbbgQBdCcihYaDciBd2aQcbazz:xjjjb8AaXhCkdnawceGmbaCa8Acbyd;y:L:cjbHjjjjbbg5BdbaDaYcefgzBd2aDcxfazcdtfaLcbyd;y:L:cjbHjjjjbbgzBdbaDaYcdfgYBd2azcbaLz:xjjjbh8EarcufhXdnarci9imbarc9:fhCararcef2aKfcefh8Aceh8Fina8Far2hPa8AhvcehqindnaEaqaPfcdtfydbcuSmbavhzaChHinazazRbbgscuasE86bbazcefhzaHcufgHmbkkavarfhvaqcefgqaX9hmbka8AaLfh8Aa8Fcefg8FaX9hmbkkarce9imbcbh8Acbhqcbhvina8EaqfhscbhzindnasazfgHRbbmbaHce86bba5a8AcdtfaqazfBdba8Acefh8Akarazcefgz9hmbkaqarfhqavcefgvar9hmbka8ATmbaKcefhaaKc9:fhharc9:fhgarci9ih8Jina8Ea5a8Acufg8Acdtfydbgvfcb86bbavar2hPdna8JmbaEavcdtfydbcuSmbaKaPfhHaghqindnaHcefgzRbbgscFe9hmbaHRbbmbcbhskazas86bbazhHaqcufgqmbkaharavcef2fhzaXhsindnazRbbgHcFe9hmbazcefRbbmbcbhHkazaH86bbazcufhzascufgsce9kmbkkaaaPfh8Kavavar9Ug8Lar29Rh8FcbhCindnaCceScuaCEa8Ffgzce9imbazaX9ombcuaCciSaCcdSEa8LfgHce9imbaHaX9ombaEaHar2azfg8McdtfydbcuSmba8Jmbaaa8Mar2fhzcbhqa8KhsaghvinazazRbbgHcbaHaHcFeSEasRbbEgP86bbascefhsazcefhzaPaH7aqVhqavcufgvmbkaqcFeGTmba8Ea8MfgzRbbmbazce86bba5a8Acdtfa8MBdba8Acefh8AkaCcefgCcl9hmbka8AmbkkdnaQTmbaKaEaQadaialaoaraOaDawz:rjjjba3TmbJbbjZaO:vhkawcjjjjlGhPdnawcdGTmbJbbnnaOaON:vh8NakJbbbZNhyaQhzinazczfgsIdbg8PazcCfIdbgx:vhmazcxfgqIdbgIax:vhAazcwfgvIdbg8Rax:vh8SakazydbgHcFrG:ZNhRakaHcq4cFrG:ZNh8UakaHcC4cFrG:ZNh8VdnaxJ:p;c;188Ng8WazcKfIdbMg8X:laxJ:983:g81Ngx9ETmba8Wazc3fIdbMazc8KfIdbg8Ya8Ya8X:vg8YN:tg8Z:lax9ETmba8WazcafIdbMazcyfIdbg8Wa8Wa8X:vg80N:tazc8SfIdba8Wa8YN:tg8Wa8Wa8Z:vg8WN:tg81:lax9ETmba8PJ:p;c;188NazcUfIdb:ta80a8RJ:p;c;188Nazc8WfIdb:tg8PN:ta8WaIJ:p;c;188Nazc80fIdb:ta8Ya8PN:tgIN:ta81:vgxam:tg8Ra8RNa8Pa8X:va8YaIa8Z:va8WaxN:tg8XN:ta80axN:tg8Wa8S:tg8Ya8YNa8XaA:tg8Ya8YNMMa8N9DTmbaxaRaxaR9EEgxakaRMgmaxam9DEhma8Xa8Ua8Xa8U9EEgxaka8UMgAaxaA9DEhAa8Wa8Va8Wa8V9EEgxaka8VMg8Saxa8S9DEh8SkdnaPTmbayaRMhmaya8UMhAaya8VMh8SkasamUdbaqaAUdbava8SUdbazc;abfhza3cufg3mbxdkkdnaPTmbakJbbbZNhxaQhzinazczfaxakazydbgHcFrG:ZNMUdbazcxfaxakaHcq4cFrG:ZNMUdbazcwfaxakaHcC4cFrG:ZNMUdbazc;abfhza3cufg3mbxdkkaQcCfhzinazc98fgHaHIdbazIdbgk:vUdbazc94fgHaHIdbak:vUdbazctfgHaHIdbak:vUdbazc;abfhza3cufg3mbkkcbhsdndnarcd9imbarcufh3aEarcdtfhadnabmbaKcefg8Mararcefgz2fh8JaKazfhba8MaLfh8Ecbhscbh8Kina8Kar2h8La8Mheabh8Aa8Eh8Fa8Jh5cbhXindnaEaXa8LfgqcdtgzfgHclfydbaHydbGaaazfgzydbGazclfydbGcuSmbclcbaKaqar2fgzarfRbbEazRbbcb9hVczcbazaLfgzRbbEVc;abcbazarfRbbEVhPaehza8AhHa8Fhqa5hva3hQindnaPclcbaHRbbEazRbbcb9hVczcbaqRbbEVc;abcbavRbbEVgPcetVgCTmbaCcFeSmbasaCRb;W;p:cjbfhskazcefhzaHcefhHaqcefhqavcefhvaQcufgQmbkkaearfhea8Aarfh8Aa8Farfh8Fa5arfh5aXcefgXa39hmbka8MaLfh8MabaLfhba8EaLfh8Ea8JaLfh8Ja8Kcefg8Ka39hmbxdkkJbbjZaO:vgkakJk;x8J88NNh8RawcdGh8EaDIdwhkaDIdlhxaDIdbhmcbhscbhPinaPar2h8KcbhvindnaEava8KfgqcdtgzfgHclfydbaHydbGaaazfgzydbGazclfydbGcuSmbcbh8AclcbaKaqar2fgYarfRbbEaYRbbcb9hVczcbaYaLfg8JRbbEVc;abcba8JarfRbbEVh8Lindna8LclcbaYa8Ag8Mcefg8AfgzarfRbbEazRbbcb9hVczcba8Ja8AfgzRbbEVc;abcbazarfRbbEVg8LcetVgCTmbaCcFeSmbcbhqdndndnaCRb;W;n:cjbcufPdebdka8ETmeaCcC2gz8Ve;W:L:cjbcltaz8Ve;Y:L:cjbcsGVh8FaKa8Mfh5cxhzaDcjefhHinaHaQaEa8Faz4gqce4ceGavfaqcd4ceGaPfar2fgXcdtfydbcotfa5aqceGfaXar2fRbbcotfcnfBdbaHclfhHazc98fgzc989hmbkaDydjegzIdyaDyd:megHIdyMaDyd:eegqIdyaDyd1egXIdyMMg8XaqIdwaXIdwMJbbbZNgANazIdUaHIdUMaqIdUaXIdUMMg8WMg8Sa8SMazIdaaHIdaMaqIdaaXIdaMMg8YaqIdzaXIdzMJbbbZNg8SNMa8SNazId8SaHId8SMaqId8SaXId8SMMgRa8SNazId80aHId80MaqId80aXId80MMg8UMg8Sa8SMazId3aHId3MaqId3aXId3MMg8VaqIdxaXIdxMJbbbZNg8SNMa8SNazId8KaHId8KMaqId8KaXId8KMMg8Za8SNazId8WaHId8WMaqId8WaXId8WMMg80Mg8Sa8SMazIdKaHIdKMaqIdKaXIdKMMgyaANMaANazId88aHId88MaqId88aXId88MMg8PMMM:lgIa8RazIdCaHIdCMaqIdCaXIdCMMN9Ea8XazIdwaHIdwMJbbbZNgANa8WMg8Sa8SMa8YazIdzaHIdzMJbbbZNg8SNMa8SNaRa8SNa8UMg8Sa8SMa8VazIdxaHIdxMJbbbZNg8SNMa8SNa8Za8SNa80Mg8Sa8SMayaANMaANa8PMMM:laIJ;d;1UZN9DGhqxekaKa8Mfh8FcbhzcrhHindnaCaz4ceGTmba8FazceGfazce4ceGavfazcd4aPfar2fgqar2fRbbgXcFeSmbaQaEaqcdtfydbcotfaXcotfc9efRbbaH4ceGTmbcbhqxdkaHcufhHcehqazcefgzcw9hmbkkaCcC2aqcq2fgH8Ve;W:L:cjbgzTmbaHc;Y:L:cjbfhqaKa8MfhCabasc8K2fhHindnasae9pmbaHaQaEazcD4ceGavfazcq4ceGaPfar2fgXcdtfydbcotfaCazcw4ceGfaXar2fRbbcotfgXc9ifIdbamMUdbaHclfaXc9mfIdbaxMUdbaHcwfaXc9qfIdbakMUdbaHcxfamaQaEazcv4ceGavfazco4ceGaPfar2fgXcdtfydbcotfaCazcl4ceGfaXar2fRbbcotfgXc9ifIdbMUdbaHczfaxaXc9mfIdbMUdbaHcCfakaXc9qfIdbMUdbaHcKfamaQaEazce4ceGavfazcd4ceGaPfar2fgXcdtfydbcotfaCazceGfaXar2fRbbcotfgzc9ifIdbMUdbaHc3faxazc9mfIdbMUdbaHcafakazc9qfIdbMUdbkaHc8KfhHascefhsaq8Vebhzaqcdfhqazmbkka8Aa39hmbkkavcefgva39hmbkaPcefgPa39hmbkaDyd2gYTmekaYcdtaDcxffc98fhzinazydbcbyd;C:L:cjbH:bjjjbbazc98fhzaYcufgYmbkkaDcjif8Kjjjjbask;Kxmiue99due99euz99eui99eud99dud99oudnalTmbaocd4hkaqcdGhxarc99fhqarcethmawawMhPcbhsindndnawavaiascdtfgoclfydbak2cdtfgzIdwgHavaoydbak2cdtfgOIdwgA:tgCaCNazIdbgXaOIdbgQ:tgLaLNazIdlgKaOIdlgY:tg8Aa8ANMMgEavaocwfydbak2cdtfgoIdwg3aA:tg5a5NaoIdbg8EaQ:tg8Fa8FNaoIdlgaaY:tghahNMMggaEag9EEgEa3aH:tgHaHNa8EaX:tgHaHNaaaK:tgHaHNMMgHaEaH9EE:rNgHaHMgH:lJbbb9p9DTmbaH:Ohoxekcjjjj94hokdnaLahNa8Aa8FN:tgHaHNa8Aa5NaCahN:tgXaXNaCa8FNaLa5N:tgKaKNMMg3Jbbbb9BmbJbbjZhEdnaoceaoce9kEgoamaoam9iEg8Jcd9imbJbbjZa8J:Z:vhEkarcb9imbaAaDIdw:th8KaYaDIdl:th8LaQaDIdb:th8Ma8Jcba8Jcb9kEh8NdnadTmbaHJbbjZa3:rgA:vgQNg3aAa8Jcefa8Jcdf2:Y:vgANh8EaKaQNgKaANhyaXaQNgXaXaANNh8PcbhIina8Jcba8Jcb9kEcefh8RaEaI:ZNgQaCNa8KMhgaQa8ANa8LMh8SaQaLNa8MMhRcbhzindndnaPaEaz:ZNgQahNa8SMgYNgH:lJbbb9p9DTmbaH:OhOxekcjjjj94hOkaOce91goaqaoaq6Eh8UdndnaPaQa5NagMgHNga:lJbbb9p9DTmbaa:Oh8Vxekcjjjj94h8Vka8Ua8Vce91goaqaoaq6Eg8Wcefar2fcefgoar2h8XdndnaPaQa8FNaRMgQNga:lJbbb9p9DTmbaa:Oh8Yxekcjjjj94h8Ykadaeaocdtfydbcotfaba8Yce91goaqaoaq6Eg8Zfa8XfcefRbbcotfgocnfa8Ucqta8ZcCtVa8WVBdbaoc9efg8Ua8URbbcea8YceGaOcetcdGVa8VcdtclGVtV86bbaoc9ifgOaQaANaOIdbMUdbaoc9mfgOaYaANaOIdbMUdbaoc9qfgOaHaANaOIdbMUdbaoc9ufgOaAaOIdbMUdbdnaxTmbaoc9yfgOa8PaOIdbMUdbaoc9CfgOaKayNaOIdbMUdbaoc9GfgOa3a8ENaOIdbMUdbaoc9KfgOaXayNaOIdbMUdbaoc9OfgOaXa8ENaOIdbMUdbaoc2fgOaKa8ENaOIdbMUdbaoc9WfgOaXaAa3aHNaXaQNaKaYNMMgY:mNgQNaOIdbMUdbaoctfgOaKaQNaOIdbMUdbaoc94fgOa3aQNaOIdbMUdbaoc98fgoaoIdbaYaQN:tUdbka8Razcefgz9hmbka8Jcufh8JaIa8NShoaIcefhIaoTmbxdkkcbh8Vina8Jcba8Jcb9kEcefh8UaEa8V:ZNgAaCNa8KMhYaAa8ANa8LMhHaAaLNa8MMhXcbhoindndnaPaEao:ZNgAahNaHMNgQ:lJbbb9p9DTmbaQ:Ohzxekcjjjj94hzkazce91gzaqazaq6EhzdndnaPaAa5NaYMNgQ:lJbbb9p9DTmbaQ:OhOxekcjjjj94hOkazaOce91gOaqaOaq6Ecefar2fcefar2hzdndnaPaAa8FNaXMNgA:lJbbb9p9DTmbaA:OhOxekcjjjj94hOkabaOce91gOaqaOaq6Efazfcefce86bba8Uaocefgo9hmbka8Jcufh8Ja8Va8NShoa8Vcefh8VaoTmbkkascifgsal6mbkkk:Nvezu8Jjjjjbcjd9Rgb8Kjjjjbcbheabcbcjdz:xjjjbhdc:W:H:cjbhbinabRbbgicC2glabcqf8Veb87e;4:L:cjbalabcdfgv8Peb83e;W:L:cjbaiabcefRbb86b;W;n:cjbadaifce86bbalavabcxfceaetc:F:d;avGEgi8Peb83e;6:L:cjbalai8Vew87e:c:M:cjbabcQfhbaecefgecK9hmbkcbhoinc;Y:L:cjbhrcbhvindnadavfgwRbbce9hmbavcC2c;W:L:cjbfhDcbhbcehqavc;W;n:cjbfhkinabcitc:G:H:cjbfhlcbhbcbheinaeavab4ceGalabfRbbtVheabcefgbcw9hmbkdnadaecFeGgxfgmRbbmbaxcC2c;W:L:cjbfhPcbhbcehsindnaDabcq2gif8VebgbTmbaraifheaPaifhiinaialabcl4csGfRbbcltalabcw4csGfRbbcwtValabcsGfRbbV87ebaicdfhiae8VebhbaecdfheabmbkkcehbasceGhecbhsaembkamce86bbaxakRbb86b;W;n:cjbkcehbaqceGhlcbhqalmbkawcd86bbkarcCfhravcefgvcjd9hmbkaocefgoci9hmbkcbhic;W:L:cjbhvincuhlavhbinalcefhlab8Vebheabcdfhbaembkaial86b;W;p:cjbavcCfhvaicefgicjd9hmbkadcjdf8Kjjjjbk9DeeuabcFeaicdtz:xjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk;Bidqui998Jjjjjbc;Wb9Rgl8Kjjjjbalcxfcbc;Kbz:xjjjb8Aadcd4adfhvcehoinaogrcethoarav6mbkalcuarcdtgoarcFFFFi0Ecbyd;y:L:cjbHjjjjbbgvBdxavcFeaoz:xjjjbhwdnadTmbaicd4hDarcufhqcbhkindndnawcbaeakaD2cdtfgrydlgiaicjjjj94SEgocH4ao7c:F:b:DD2cbarydbgxaxcjjjj94SEgocH4ao7c;D;O:B8J27cbarydwgmamcjjjj94SEgrcH4ar7c:3F;N8N27aqGgvcdtfgrydbgocuSmbam::hPai::hsax::hzcehiinaihrdnaeaoaD2cdtfgiIdbaz9CmbaiIdlas9CmbaiIdwaP9BmikarcefhiawavarfaqGgvcdtfgrydbgocu9hmbkkarakBdbakhokabakcdtfaoBdbakcefgkad9hmbkkalydxcbyd;C:L:cjbH:bjjjbbalc;Wbf8Kjjjjbk9teiucbcbyd;G:L:cjbgeabcifc98GfgbBd;G:L:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;G:L:cjbgeabcrfc94GfgbBd;G:L:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd;G:L:cjbge9Rcifc98GaefgbBd;G:L:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akk6eiucbhidnadTmbdninabRbbglaeRbbgv9hmeaecefheabcefhbadcufgdmbxdkkalav9Rhikaikk;0vdbcj:Gdk;yvFFuuFFuuFFuuFFuFFFuFFFuFbbbbbbbbebbbdbbbbbbbebbbebbbdbbbbbbbbbbbeeeeeebebbeebbebbebbbeeebbbbebbbbbbbbbbbbbbbbbbbeeeeeeebebbbeeebbeebbbbbebbbbbebebbbbbbbbbbbbbbbdiorbelvlbodveribbbbbbbbbbbbbbbbbbbbbbebbbbbbbbbbbbbbbbbbbbbibbbbbbbbbbbbbbbbbbbbbobbbbbbbbbbbbbbbbbbbbbrbaebbbbbbbbbbbbbbbbbbsd8We8YbbbbbbbhiaebbbbbbQe8Ke9cebbbbbbbbbbbbbbbbLb8KebbbbbbbbbbbbbbbbbbKbbbbbbbbbbbbbbbbbbbbbYeJbilbbbbbbbbbbbbbbbbEe80e8WlbbbbbbzlAbbbbbbb5eJdnibbbbbbai8Kbbbbbbb8Ee9ce8Ylcibbbb8Yebbbbbbbb8FdOlAdbbbbbb80e8Ylbbbbbb88eTi8KiJv8Jlbbbbbbbbbbbb89e9td8Kv9qibbbbndlvaibbbbZd8Li8KvbbbbbbJdTibbbbbb9Pe81b9GvoiBvbbbbbbbbbbbb9Re9JbvoWibbbbvibbbbbbbb9VeWi9Gvbbbbbb8WvBbbbbbbb9:b9ceBvbbbbbbbbbbbbbbbbubWibbbbbbbbbbbbbbbbbb;Wd9hvSrbbbbbbWl9NvbbbbbbFbbbbbbbbbbbbbbbbbbbbbFFuuFFuuFFuuFFuFFFuFFFuFbc;y:Ldkxebbbdbbb;W:Obb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,a=WebAssembly.instantiate(i(b),{}).then(function(l){t=l.instance,t.exports.__wasm_call_ctors()});function i(l){for(var x=new Uint8Array(l.length),A=0;A<l.length;++A){var T=l.charCodeAt(A);x[A]=T>96?T-97:T>64?T-39:T+4}for(var D=0,A=0;A<l.length;++A)x[D++]=x[A]<60?e[x[A]]:(x[A]-60)*64+x[++A];return x.buffer.slice(0,D)}function n(l){if(!l)throw new Error("Assertion failed")}function s(l){return new Uint8Array(l.buffer,l.byteOffset,l.byteLength)}function c(l,x,A,T){var D=t.exports.sbrk,B=D(A*4),H=D(A*T*4),Y=new Uint8Array(t.exports.memory.buffer);Y.set(s(x),H),l(B,H,A,T*4),Y=new Uint8Array(t.exports.memory.buffer);var le=new Uint32Array(A);return new Uint8Array(le.buffer).set(Y.subarray(B,B+A*4)),D(B-D(0)),le}function u(l,x,A){var T=t.exports.sbrk,D=T(x.length*4),B=T(A*4),H=new Uint8Array(t.exports.memory.buffer),Y=s(x);H.set(Y,D);var le=l(B,D,x.length,A);H=new Uint8Array(t.exports.memory.buffer);var Q=new Uint32Array(A);new Uint8Array(Q.buffer).set(H.subarray(B,B+A*4)),T(D-T(0));for(var $=0;$<x.length;++$)x[$]=Q[x[$]];return[Q,le]}function h(l){for(var x=0,A=0;A<l.length;++A){var T=l[A];x=x<T?T:x}return x}function d(l,x,A,T,D,B,H,Y,le){var Q=t.exports.sbrk,$=Q(4),ne=Q(A*4),te=Q(D*B),q=Q(A*4),ye=new Uint8Array(t.exports.memory.buffer);ye.set(s(T),te),ye.set(s(x),q);var Ee=l(ne,q,A,te,D,B,H,Y,le,$);ye=new Uint8Array(t.exports.memory.buffer);var Pe=new Uint32Array(Ee);s(Pe).set(ye.subarray(ne,ne+Ee*4));var We=new Float32Array(1);return s(We).set(ye.subarray($,$+4)),Q($-Q(0)),[Pe,We[0]]}function y(l,x,A,T,D,B,H,Y,le,Q,$,ne,te){var q=t.exports.sbrk,ye=q(4),Ee=q(A*4),Pe=q(D*B),We=q(D*Y),se=q(le.length*4),Le=q(A*4),Ae=Q?q(D):0,Be=new Uint8Array(t.exports.memory.buffer);Be.set(s(T),Pe),Be.set(s(H),We),Be.set(s(le),se),Be.set(s(x),Le),Q&&Be.set(s(Q),Ae);var Mt=l(Ee,Le,A,Pe,D,B,We,Y,se,le.length,Ae,$,ne,te,ye);Be=new Uint8Array(t.exports.memory.buffer);var St=new Uint32Array(Mt);s(St).set(Be.subarray(Ee,Ee+Mt*4));var Ve=new Float32Array(1);return s(Ve).set(Be.subarray(ye,ye+4)),q(ye-q(0)),[St,Ve[0]]}function M(l,x,A,T,D,B,H,Y,le,Q,$,ne,te){var q=t.exports.sbrk,ye=q(4),Ee=q(D*B),Pe=q(D*Y),We=q(le.length*4),se=q(A*4),Le=Q?q(D):0,Ae=new Uint8Array(t.exports.memory.buffer);Ae.set(s(T),Ee),Ae.set(s(H),Pe),Ae.set(s(le),We),Ae.set(s(x),se),Q&&Ae.set(s(Q),Le);var Be=l(se,A,Ee,D,B,Pe,Y,We,le.length,Le,$,ne,te,ye);Ae=new Uint8Array(t.exports.memory.buffer),s(x).set(Ae.subarray(se,se+Be*4)),s(T).set(Ae.subarray(Ee,Ee+D*B)),s(H).set(Ae.subarray(Pe,Pe+D*Y));var Mt=new Float32Array(1);return s(Mt).set(Ae.subarray(ye,ye+4)),q(ye-q(0)),[Be,Mt[0]]}function g(l,x,A,T){var D=t.exports.sbrk,B=D(A*T),H=new Uint8Array(t.exports.memory.buffer);H.set(s(x),B);var Y=l(B,A,T);return D(B-D(0)),Y}function v(l,x,A,T,D,B,H,Y){var le=t.exports.sbrk,Q=le(Y*4),$=le(A*T),ne=D?le(A*B):0,te=new Uint8Array(t.exports.memory.buffer);te.set(s(x),$),D&&te.set(s(D),ne);var q=l(Q,$,A,T,ne,B,H,Y);te=new Uint8Array(t.exports.memory.buffer);var ye=new Uint32Array(q);return s(ye).set(te.subarray(Q,Q+q*4)),le(Q-le(0)),ye}function p(l,x,A,T,D,B,H,Y,le){var Q=t.exports.sbrk,$=Q(4),ne=Q(A*4),te=Q(D*B),q=Q(A*4),ye=H?Q(D):0,Ee=new Uint8Array(t.exports.memory.buffer);Ee.set(s(T),te),Ee.set(s(x),q),H&&Ee.set(s(H),ye);var Pe=l(ne,q,A,te,D,B,ye,Y,le,$);Ee=new Uint8Array(t.exports.memory.buffer);var We=new Uint32Array(Pe);s(We).set(Ee.subarray(ne,ne+Pe*4));var se=new Float32Array(1);return s(se).set(Ee.subarray($,$+4)),Q($-Q(0)),[We,se[0]]}function w(l,x,A,T,D,B,H){var Y=t.exports.sbrk,le=Y(A*4),Q=Y(D*B),$=Y(A*4),ne=new Uint8Array(t.exports.memory.buffer);ne.set(s(T),Q),ne.set(s(x),$);var te=l(le,$,A,Q,D,B,H);ne=new Uint8Array(t.exports.memory.buffer);var q=new Uint32Array(te);return s(q).set(ne.subarray(le,le+te*4)),Y(le-Y(0)),q}function _(l,x,A,T,D,B){var H=t.exports.sbrk,Y=H(A.byteLength),le=H(x.byteLength),Q=new Uint8Array(t.exports.memory.buffer);Q.set(s(A),Y),Q.set(s(x),le);var $=A.byteLength/T,ne=l(0,0,le,x.length,Y,$,T,D,B),te=H(ne*9*4),q=l(te,ne,le,x.length,Y,$,T,D,B);n(q<=ne),Q=new Uint8Array(t.exports.memory.buffer);var ye=new Float32Array(q*9);return s(ye).set(Q.subarray(te,te+ye.byteLength)),H(Y-H(0)),ye}var E={LockBorder:1,Sparse:2,ErrorAbsolute:4,Prune:8,Regularize:16,Permissive:32,RegularizeLight:64,PreserveFolds:128,ErrorClamped:256,_InternalDebug:1<<30},P={Shell:1,Solve:2,Thicken:0,_InternalDebug:1<<30};return{ready:a,supported:!0,compactMesh:function(l){n(l instanceof Uint32Array||l instanceof Int32Array||l instanceof Uint16Array||l instanceof Int16Array),n(l.length%3==0);var x=l.BYTES_PER_ELEMENT==4?l:new Uint32Array(l),A=u(t.exports.meshopt_optimizeVertexFetchRemap,x,h(l)+1);if(l!==x)for(var T=0;T<x.length;++T)l[T]=x[T];return A},generatePositionRemap:function(l,x){return n(l instanceof Float32Array),n(l.length%x==0),n(x>=3),c(t.exports.meshopt_generatePositionRemap,l,l.length/x,x)},simplify:function(l,x,A,T,D,B){n(l instanceof Uint32Array||l instanceof Int32Array||l instanceof Uint16Array||l instanceof Int16Array),n(l.length%3==0),n(x instanceof Float32Array),n(x.length%A==0),n(A>=3),n(T>=0&&T<=l.length),n(T%3==0),n(D>=0);for(var H=0,Y=0;Y<(B?B.length:0);++Y)n(B[Y]in E),H|=E[B[Y]];var le=l.BYTES_PER_ELEMENT==4?l:new Uint32Array(l),Q=d(t.exports.meshopt_simplify,le,l.length,x,x.length/A,A*4,T,D,H);return Q[0]=l instanceof Uint32Array?Q[0]:new l.constructor(Q[0]),Q},simplifyWithAttributes:function(l,x,A,T,D,B,H,Y,le,Q){n(l instanceof Uint32Array||l instanceof Int32Array||l instanceof Uint16Array||l instanceof Int16Array),n(l.length%3==0),n(x instanceof Float32Array),n(x.length%A==0),n(A>=3),n(T instanceof Float32Array),n(T.length==D*(x.length/A)),n(D>=0),n(H==null||H instanceof Uint8Array),n(H==null||H.length==x.length/A),n(Y>=0&&Y<=l.length),n(Y%3==0),n(le>=0),n(Array.isArray(B)),n(D>=B.length),n(B.length<=32);for(var $=0;$<B.length;++$)n(B[$]>=0);for(var ne=0,$=0;$<(Q?Q.length:0);++$)n(Q[$]in E),ne|=E[Q[$]];var te=l.BYTES_PER_ELEMENT==4?l:new Uint32Array(l),q=y(t.exports.meshopt_simplifyWithAttributes,te,l.length,x,x.length/A,A*4,T,D*4,new Float32Array(B),H,Y,le,ne);return q[0]=l instanceof Uint32Array?q[0]:new l.constructor(q[0]),q},simplifyWithUpdate:function(l,x,A,T,D,B,H,Y,le,Q){n(l instanceof Uint32Array||l instanceof Int32Array||l instanceof Uint16Array||l instanceof Int16Array),n(l.length%3==0),n(x instanceof Float32Array),n(x.length%A==0),n(A>=3),n(T instanceof Float32Array),n(T.length==D*(x.length/A)),n(D>=0),n(H==null||H instanceof Uint8Array),n(H==null||H.length==x.length/A),n(Y>=0&&Y<=l.length),n(Y%3==0),n(le>=0),n(Array.isArray(B)),n(D>=B.length),n(B.length<=32);for(var $=0;$<B.length;++$)n(B[$]>=0);for(var ne=0,$=0;$<(Q?Q.length:0);++$)n(Q[$]in E),ne|=E[Q[$]];var te=l.BYTES_PER_ELEMENT==4?l:new Uint32Array(l),q=M(t.exports.meshopt_simplifyWithUpdate,te,l.length,x,x.length/A,A*4,T,D*4,new Float32Array(B),H,Y,le,ne);if(l!==te)for(var $=0;$<q[0];++$)l[$]=te[$];return q},getScale:function(l,x){return n(l instanceof Float32Array),n(l.length%x==0),n(x>=3),g(t.exports.meshopt_simplifyScale,l,l.length/x,x*4)},simplifyPoints:function(l,x,A,T,D,B){return n(l instanceof Float32Array),n(l.length%x==0),n(x>=3),n(A>=0&&A<=l.length/x),T?(n(T instanceof Float32Array),n(T.length%D==0),n(D>=3),n(l.length/x==T.length/D),v(t.exports.meshopt_simplifyPoints,l,l.length/x,x*4,T,D*4,B||0,A)):v(t.exports.meshopt_simplifyPoints,l,l.length/x,x*4,void 0,0,0,A)},simplifySloppy:function(l,x,A,T,D,B){n(l instanceof Uint32Array||l instanceof Int32Array||l instanceof Uint16Array||l instanceof Int16Array),n(l.length%3==0),n(x instanceof Float32Array),n(x.length%A==0),n(A>=3),n(T==null||T instanceof Uint8Array),n(T==null||T.length==x.length/A),n(D>=0&&D<=l.length),n(D%3==0),n(B>=0);var H=l.BYTES_PER_ELEMENT==4?l:new Uint32Array(l),Y=p(t.exports.meshopt_simplifySloppy,H,l.length,x,x.length/A,A*4,T,D,B);return Y[0]=l instanceof Uint32Array?Y[0]:new l.constructor(Y[0]),Y},simplifyPrune:function(l,x,A,T){n(l instanceof Uint32Array||l instanceof Int32Array||l instanceof Uint16Array||l instanceof Int16Array),n(l.length%3==0),n(x instanceof Float32Array),n(x.length%A==0),n(A>=3),n(T>=0);var D=l.BYTES_PER_ELEMENT==4?l:new Uint32Array(l),B=w(t.exports.meshopt_simplifyPrune,D,l.length,x,x.length/A,A*4,T);return B=l instanceof Uint32Array?B:new l.constructor(B),B},remesh:function(l,x,A,T,D){n(l instanceof Uint32Array||l instanceof Int32Array||l instanceof Uint16Array||l instanceof Int16Array),n(l.length%3==0),n(x instanceof Float32Array),n(x.length%A==0),n(A>=3),n(T>=4&&T<=256);for(var B=0,H=0;H<(D?D.length:0);++H)n(D[H]in P),B|=P[D[H]];var Y=l.BYTES_PER_ELEMENT==4?l:new Uint32Array(l);return _(t.exports.meshopt_remesh,Y,x,A*4,T,B)}}})();var hM=(function(){var b="b9H79Tebbbe:neP9Geueu9Geub9Gbb9Giuuueu9Gmuuuuuuuuuuu9999eu9Gouuuuuueu9Gruuuuuuub9Gxuuuuuuuuuuuueu9Gxuuuuuuuuuuu99eu9GPuuuuuuuuuuuuu99b9Gouuuuuub9Gwuuuuuuuub9Gvuuuuub9GluuuubiQXdilvorwDqokoqxmbiibeilve9Weiiviebeoweuecj:Gdkr;Zeqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9I919P29K9nW79O2Wt79c9V919U9KbeY9TW79O9V9Wt9F9I919P29K9nW79O2Wt7S2W94bd39TW79O9V9Wt9F9I919P29K9nW79O2Wt79t9W9Ht9P9H2bo39TW79O9V9Wt9F9J9V9T9W91tWJ2917tWV9c9V919U9K7bw39TW79O9V9Wt9F9J9V9T9W91tW9nW79O2Wt9c9V919U9K7bkE9TW79O9V9Wt9F9J9V9T9W91tW9t9W9OWVW9c9V919U9K7bxL9TW79O9V9Wt9F9V9Wt9P9T9P96W9nW79O2WtbPl79IV9RbsDwebcekdOAq;W:leXdbkIbabaec9:fgefcufae9Ugeabci9Uadfcufad9Ugbaeab0Ek:88JDPue99eux99due99euo99iu8Jjjjjbc:WD9Rgm8KjjjjbdndnalmbcbhPxekamc:Cwfcbc;Kbz:rjjjb8AcuaocdtgsaocFFFFi0Ehzcbyd;0:G:cjbhHdndnalcb9imbaoal9nmbamazaHHjjjjbbgHBd:CwamceBd;8wamazcbyd;0:G:cjbHjjjjbbgOBd:GwamcdBd;8wamcualcdtalcFFFFi0Ecbyd;0:G:cjbHjjjjbbgABd:KwamciBd;8waihzalhsinaHazydbcdtfcbBdbazclfhzascufgsmbkaihzalhsinaHazydbcdtfgCaCydbcefBdbazclfhzascufgsmbkaihzalhCcbhXindnaHazydbcdtgQfgsydbcb9imbaOaQfaXBdbasasydbgQcjjjj94VBdbaQaXfhXkazclfhzaCcufgCmbkalci9UhLdnalci6mbcbhzaihsinascwfydbhCasclfydbhXaOasydbcdtfgQaQydbgQcefBdbaAaQcdtfazBdbaOaXcdtfgXaXydbgXcefBdbaAaXcdtfazBdbaOaCcdtfgCaCydbgCcefBdbaAaCcdtfazBdbascxfhsaLazcefgz9hmbkkaihzalhsindnaHazydbcdtgCfgXydbgQcu9kmbaXaQcFFFFrGgQBdbaOaCfgCaCydbaQ9RBdbkazclfhzascufgsmbxdkkamazaHHjjjjbbgHBd:CwamceBd;8wamazcbyd;0:G:cjbHjjjjbbgOBd:GwamcdBd;8wamcualcdtalcFFFFi0Ecbyd;0:G:cjbHjjjjbbgABd:KwamciBd;8waHcbasz:rjjjbhXaihzalhsinaXazydbcdtfgCaCydbcefBdbazclfhzascufgsmbkalci9UhLdnaoTmbcbhzaOhsaXhCaohQinasazBdbasclfhsaCydbazfhzaCclfhCaQcufgQmbkkdnalci6mbcbhzaihsinascwfydbhCasclfydbhQaOasydbcdtfgKaKydbgKcefBdbaAaKcdtfazBdbaOaQcdtfgQaQydbgQcefBdbaAaQcdtfazBdbaOaCcdtfgCaCydbgCcefBdbaAaCcdtfazBdbascxfhsaLazcefgz9hmbkkaoTmbcbhzaohsinaOazfgCaCydbaXazfydb9RBdbazclfhzascufgsmbkkamaLcbyd;0:G:cjbHjjjjbbgzBd:OwamclBd;8wazcbaLz:rjjjbhYamcuaLcK2alcjjjjd0Ecbyd;0:G:cjbHjjjjbbg8ABd:SwamcvBd;8wJbbbbhEdnalci6g3mbarcd4hKaihsa8AhzaLhrJbbbbh5inavasclfydbaK2cdtfgCIdlh8EavasydbaK2cdtfgXIdlhEavascwfydbaK2cdtfgQIdlh8FaCIdwhaaXIdwhhaQIdwhgazaCIdbg8JaXIdbg8KMaQIdbg8LMJbbnn:vUdbazclfaXIdlaCIdlMaQIdlMJbbnn:vUdbaQIdwh8MaCIdwh8NaXIdwhyazcxfa8EaE:tg8Eagah:tggNaaah:tgaa8FaE:tghN:tgEJbbbbJbbjZa8Ja8K:tg8FahNa8Ea8La8K:tg8KN:tghahNaEaENaaa8KNa8FagN:tgEaENMMg8K:rg8E:va8KJbbbb9BEg8KNUdbazczfaEa8KNUdbazcCfaha8KNUdbazcwfa8Maya8NMMJbbnn:vUdba5a8EMh5ascxfhsazcKfhzarcufgrmbka5aL:Z:vJbbbZNhEkamcuaLcdtalcFFFF970Ecbyd;0:G:cjbHjjjjbbgCBd:WwamcoBd;8waq:Zhhdna3mbcbhzaChsinasazBdbasclfhsaLazcefgz9hmbkkaEahNhhamcuaLcltalcFFFFd0Ecbyd;0:G:cjbHjjjjbbg8PBd:0wamcrBd;8wcba8Pa8AaCaLcbz:djjjb8AJFFuuh8MJFFuuh8NJFFuuhydnalci6mbJFFuuhya8AhzaLhsJFFuuh8NJFFuuh8MinazcwfIdbgEa8Ma8MaE9EEh8MazclfIdbgEa8Na8NaE9EEh8NazIdbgEayayaE9EEhyazcKfhzascufgsmbkkah:rhEamaocetgzcuaocu9kEcbyd;0:G:cjbHjjjjbbgCBd:4wdndnaoal9nmbaihzalhsinaCazydbcetfcFFi87ebazclfhzascufgsmbxdkkaCcFeazz:rjjjb8AkaEJbbbZNh8JcuhIdnalci6mbcbhsJFFuuhEa8AhzcuhIinazcwfIdba8M:tghahNazIdbay:tghahNazclfIdba8N:tghahNMM:rghaEaIcuSahaE9DVgXEhEasaIaXEhIazcKfhzaLascefgs9hmbkkamczfcbcjwz:rjjjb8Aam9cb83iwam9cb83ibaxa8JNh8RJbbjZak:th8Lcbh8SJbbbbhRJbbbbh8UJbbbbh8VJbbbbh8WJbbbbh8XJbbbbh8Ycbh8ZcbhPinJbbbbhEdna8STmbJbbjZa8S:Z:vhEkJbbbbhhdna8Ya8YNa8Wa8WNa8Xa8XNMMg8KJbbbb9BmbJbbjZa8K:r:vhhka8VaENh8Ka8UaENh5aRaENh8EaIhLdndndndndna8SaPVTmbamydwg80Tmea8YahNh8Fa8XahNhaa8WahNhgaeamydbcdtfh81cbh3JFFuuhEcvhQcuhLindnaHa81a3cdtfydbcdtgzfydbgvTmbaAaOazfydbcdtfhsindndnaCaiasydbgKcx2fgzclfydbgrcetf8Vebcs4aCazydbgXcetf8Vebcs4faCazcwfydbglcetf8Vebcs4fgombcbhzxekcehzaHaXcdtfydbgXceSmbcehzaHarcdtfydbgrceSmbcehzaHalcdtfydbglceSmbdnarcdSaXcdSfalcdSfcd6mbaocefhzxekaocdfhzkdnazaQ9kmba8AaKcK2fgXIdwa8K:tghahNaXIdba8E:tghahNaXIdla5:tghahNMM:ra8J:va8LNJbbjZMJ9VO:d86JbbjZaXIdCa8FNaXIdxagNaaaXIdzNMMakN:tghahJ9VO:d869DENghaEazaQ6ahaE9DVgXEhEaKaLaXEhLazaQaXEhQkasclfhsavcufgvmbkka3cefg3a809hmbkkaLcu9hmekama8KUd:ODama5Ud:KDama8EUd:GDamcuBd:qDamcFFF;7rBdjDa8Pcba8AaYamc:GDfamc:qDfamcjDfz:ejjjbamyd:qDhLdndnaxJbbbb9ETmba8SaD6mbaLcuSmeceh3amIdjDa8R9EmixdkaLcu9hmekdna8STmbabaPcltfgHam8Piw83dwaHam8Pib83dbaPcefhPkc3hHinamc:CwfaHfydbcbyd;4:G:cjbH:bjjjbbaHc98fgHc989hmbxvkkcbh3a8Saq9pmbamydwaCaiaLcx2fgzydbcetf8Vebcs4aCazcwfydbcetf8Vebcs4faCazclfydbcetf8Vebcs4ffaw9nmekcbhzcbhsdna8ZTmbcbhsamczfhXinamczfascdtfaXydbgQBdbaXclfhXasaYaQfRbbTfhsa8Zcufg8ZmbkkamydwhlamydbhXam9cu83i:GDam9cu83i:ODam9cu83i:qDam9cu83i:yDinamcjDfazfcFFF;7rBdbazclfgzcz9hmbkasc;8easclfc:bd6Eg8Zcdth80dnalTmbaeaXcdtfhocbhrindnaHaoarcdtfydbcdtgzfydbgvTmbaAaOazfydbcdtfhscuhQcuhzinaHaiasydbgKcx2fgXclfydbcdtfydbaHaXydbcdtfydbfaHaXcwfydbcdtfydbfgXazaXaz6gXEhzaKaQaXEhQasclfhsavcufgvmbkaQcuSmba8AaQcK2fgsIdwa8M:tgEaENasIdbay:tgEaENasIdla8N:tgEaENMM:rhEcbhsindndnazamc:qDfasfgvydbgX6mbazaX9hmeaEamcjDfasfIdb9FTmekavazBdbamc:GDfasfaQBdbamcjDfasfaEUdbxdkasclfgscz9hmbkkarcefgral9hmbkkamczfa80fhQcbhzcbhsindnamc:GDfazfydbgXcuSmbaQascdtfaXBdbascefhskazclfgzcz9hmbkasa8Zfg8ZTmbJFFuuhhcuhKamczfhza8ZhvcuhQina8AazydbgXcK2fgsIdwa8M:tgEaENasIdbay:tgEaENasIdla8N:tgEaENMM:rhEdndnaHaiaXcx2fgsclfydbcdtfydbaHasydbcdtfydbfaHascwfydbcdtfydbfgsaQ6mbasaQ9hmeaEah9DTmekaEhhashQaXhKkazclfhzavcufgvmbkaKcuSmbaKhLkdnamaiaLcx2fgrydbarclfydbarcwfydbaCabaeadaPawaqa3z:fjjjbTmbaPcefhPJbbbbhRJbbbbh8UJbbbbh8VJbbbbh8WJbbbbh8XJbbbbh8YkcbhXinaAaOaraXcdtfydbcdtgsfydbcdtfgKhzaHasfgvydbgQhsdnaQTmbdninazydbaLSmeazclfhzascufgsTmdxbkkazaKaQcdtfc98fydbBdbavavydbcufBdbkaXcefgXci9hmbka8AaLcK2fgzIdbhEazIdlhhazIdwh8KazIdxh5azIdzh8EazIdCh8FaYaLfce86bba8Ya8FMh8Ya8Xa8EMh8Xa8Wa5Mh8Wa8Va8KMh8Va8UahMh8UaRaEMhRamydxh8Sxbkkamc:WDf8KjjjjbaPkjoivuv99lu8Jjjjjbca9Rgo8Kjjjjbdndnalcw0mbaiydbhraeabcitfgwalcdtciVBdlawarBdbdnalcd6mbaiclfhralcufhDawcxfhwinarydbhqawcuBdbawc98faqBdbawcwfhwarclfhraDcufgDmbkkalabfhwxekcbhqaocbBdKao9cb83izaocbBdwao9cb83ibJbbjZhkJbbjZhxinadaiaqcdtfydbcK2fhDcbhwinaoczfawfgraDawfIdbgmarIdbgP:tgsaxNaPMgPUdbaoawfgrasamaP:tNarIdbMUdbawclfgwcx9hmbkJbbjZakJbbjZMgk:vhxaqcefgqal9hmbkcbhradcbcecdaoIdlgmaoIdwgP9GEgwaoIdbgsaP9GEawasam9GEgzcdtgwfhHaoczfawfIdbhmaihwalhDinaiarcdtfgqydbhOaqawydbgABdbawaOBdbawclfhwaraHaAcK2fIdbam9DfhraDcufgDmbkdndnarcv6mbavc8X9kmbaralc98f6mekaiydbhraeabcitfgwalcdtciVBdlawarBdbaiclfhralcufhDawcxfhwinarydbhqawcuBdbawc98faqBdbawcwfhwarclfhraDcufgDmbkalabfhwxekaeabcitfgwamUdbawawydlc98GazVBdlabcefaeadaiaravcefgqz:djjjbhDawawydlciGaDabcu7fcdtVBdlaDaeadaiarcdtfalar9Raqz:djjjbhwkaocaf8Kjjjjbawk;Oddvue99dninabaecitfgrydlgwcd4gDTmednawciGgqci9hmbcihqdnawcl6mbabaecitfhbcbheawhqcehkindnaiabydbgDfRbbmbcbhkadaDcK2fgwIdwalIdw:tgxaxNawIdbalIdb:tgxaxNawIdlalIdl:tgxaxNMM:rgxaoIdb9DTmbaoaxUdbavaDBdbarydlhqkabcwfhbaecefgeaqcd46mbkakceGTmikaraqciGBdlskdnabcbaDalaqcdtfIdbarIdb:tgxJbbbb9FEgwaD7aecefgDfgecitfydlabawaDfgDcitfydlVci0mbaraqBdlkabaDadaialavaoz:ejjjbax:laoIdb9Fmbkkkjlevudndnabydwgxaladcetfgm8Vebcs4alaecetfgP8Vebgscs4falaicetfgz8Vebcs4ffaD0mbakmbcbhDabydxaq6mekavawcltfgxab8Pdw83dwaxab8Pdb83dbabydbhDdnabydwgwTmbaoaDcdtfhxawhsinalaxydbcetfcFFi87ebaxclfhxascufgsmbkkabaDawfBdbabydxhxab9cb83dwababydlaxci2fBdlaP8VebhscehDcbhxkdnascztcz91cu9kmbabaxcefBdwaPax87ebaoabydbcdtfaxcdtfaeBdbkdnam8Uebcu9kmbababydwgxcefBdwamax87ebaoabydbcdtfaxcdtfadBdbkdnaz8Uebcu9kmbababydwgxcefBdwazax87ebaoabydbcdtfaxcdtfaiBdbkarabydlfabydxci2faPRbb86bbarabydlfabydxci2fcefamRbb86bbarabydlfabydxci2fcdfazRbb86bbababydxcefBdxaDk:mPrHue99eue99eue99iu8Jjjjjbc;W;Gb9Rgx8KjjjjbdndnalmbcbhmxekcbhPaxc:m;Gbfcbc;Kbz:rjjjb8Aaxcualci9UgscltascjjjjiGEcbyd;0:G:cjbHjjjjbbgzBd:m9GaxceBd;S9GaxcuascK2gHcKfalcpFFFe0Ecbyd;0:G:cjbHjjjjbbgOBd:q9GaxcdBd;S9Gdnalci6gAmbarcd4hCascdthXaOhQazhLinavaiaPcx2fgrydwaC2cdtfhKavarydlaC2cdtfhYavarydbaC2cdtfh8AcbhraLhEinaQarfgma8Aarfg3Idbg5aYarfg8EIdbg8Fa5a8F9DEg5UdbamaKarfgaIdbg8Fa5a8Fa59DEg8FUdbamcxfgma3Idbg5a8EIdbgha5ah9EEg5UdbamaaIdbgha5aha59EEg5UdbaEa8Fa5MJbbbZNUdbaEaXfhEarclfgrcx9hmbkaQcKfhQaLclfhLaPcefgPas9hmbkkaOaHfgr9cb83dbar9cb83dzar9cb83dwaxcuascx2gralc:bjjjl0Ecbyd;0:G:cjbHjjjjbbgHBdN9GaxciBd;S9GascdthgazarfhvaxcwVhPaxclVhCaHh8Jazh8KcbhLinaxcbcj;Gbz:rjjjbhEaLas2cdthadnaAmba8Khrash3inaEarydbgmc8F91cjjjj94Vam7gmcQ4cx2fg8Ea8EydwcefBdwaEamcd4cFrGcx2fg8Ea8EydbcefBdbaEamcx4cFrGcx2fgmamydlcefBdlarclfhra3cufg3mbkkazaafh8AaHaafhXcbhmcbh3cbh8EcbhainaEamfgrydbhQara3BdbarcwfgKydbhYaKaaBdbarclfgrydbhKara8EBdbaQa3fh3aYaafhaaKa8Efh8Eamcxfgmcj;Gb9hmbkdnaAmbcbhravhminamarBdbamclfhmasarcefgr9hmbkavhrashminaEa8Aarydbg3cdtfydbg8Ec8F91a8E7cd4cFrGcx2fg8Ea8Eydbg8EcefBdbaXa8Ecdtfa3Bdbarclfhramcufgmmbka8JhrashminaCa8Aarydbg3cdtfydbg8Ec8F91a8E7cx4cFrGcx2fg8Ea8Eydbg8EcefBdbava8Ecdtfa3BdbarclfhramcufgmmbkavhrashminaPa8Aarydbg3cdtfydbg8Ec8F91cjjjj94Va8E7cQ4cx2fg8Ea8Eydbg8EcefBdbaXa8Ecdtfa3Bdbarclfhramcufgmmbkka8Jagfh8Ja8Kagfh8KaLcefgLci9hmbkaEaocetgrcuaocu9kEcbyd;0:G:cjbHjjjjbbgKBd:y9GaEclBd;S9Gdndnaoal9nmbaihralhminaKarydbcetfcFFi87ebarclfhramcufgmmbxdkkaKcFearz:rjjjb8Akcbh8EaEascbyd;0:G:cjbHjjjjbbg8ABd:C9GaOaHaHascdtfaHascitfa8AascbazaKaiawaDaqakz:hjjjbdndnalci6mba8Ahrashmina8EarRbbfh8EarcefhramcufgmmbkaE9cb83iwaE9cb83ibalawc9:fgrfcufar9UgrasaDfcufaD9Ugmaram0EhYcbhmcbhra8Ehaincbh3dnarTmba8AarfRbbceSh3kamaEaiaHydbcx2fgQydbaQclfydbaQcwfydbaKabaeadamawaqa3a3ce7a8EaY9nVaaamfaY6VGz:fjjjbfhmaHclfhHaaa8AarfRbb9Rhaasarcefgr9hmbkaEydxTmeabamcltfgraE8Piw83dwaraE8Pib83dbamcefhmxekaE9cb83iwaE9cb83ibcbhmkczhrinaEc:m;Gbfarfydbcbyd;4:G:cjbH:bjjjbbarc98fgrc989hmbkkaxc;W;Gbf8Kjjjjbamk:wKDQue99iue99iul9:euw99iu8Jjjjjbc;qb9RgP8Kjjjjbaxhsaxhzdndnavax0gHmbdnavTmbcbhOaehzavhAinawaDazydbcx2fgCcwfydbcetfgX8VebhQawaCclfydbcetfgL8VebhKawaCydbcetfgC8VebhYaXce87ebaLce87ebaCce87ebaOaKcs4aYcs4faQcs4ffhOazclfhzaAcufgAmbkaehzavhAinawaDazydbcx2fgCcwfydbcetfcFFi87ebawaCclfydbcetfcFFi87ebawaCydbcetfcFFi87ebazclfhzaAcufgAmbkcehzaqhsaOaq0mekalce86bbalcefcbavcufz:rjjjb8AxekaPaiBdxaPadBdwaPaeBdlavakaqci9Ug8Aaka8Aak6EaHEgK9RhEaxaK9Rh3aKcufh5aKceth8EaKcdtgCc98fh8FavcitgOaC9Rarfc98fhaascufhhavcufhgaraOfh8JJbbjZas:Y:vh8KcbazceakaxSEg8Lcdtg8M9Rh8NJFFuuhycuh8PcbhIcbh8RinaPclfa8RcdtfydbhQaPcb8Pd:y:G:cjbg8S83i9iaPcb8Pd:q:G:cjbgR83inaPcb8Pd1:G:cjbg8U83iUaPcb8Pdj:G:cjbg8V83i8WaPa8S83iyaPaR83iaaPa8U83iKaPa8V83izaQavcdtgYfh8WcbhXinabaQaXcdtgLfydbcK2fhAcbhzinaPc8WfazfgCaAazfgOIdbg8XaCIdbg8Ya8Xa8Y9DEUdbaCczfgCaOcxfIdbg8XaCIdbg8Ya8Xa8Y9EEUdbazclfgzcx9hmbkaba8WaXcu7cdtfydbcK2fhAcbhzaPIdUh8ZaPId9ih80aPId80h81aPId9ehBaPId8Wh83aPIdnhUinaPczfazfgCaAazfgOIdbg8XaCIdbg8Ya8Xa8Y9DEUdbaCczfgCaOcxfIdbg8XaCIdbg8Ya8Xa8Y9EEUdbazclfgzcx9hmbkaraLfgza80a8Z:tg8XaUa83:tg8YNa8YaBa81:tg8ZNa8Za8XNMMUdbazaYfaPIdyaPIdK:tg8XaPIdaaPIdz:tg8YNa8YaPId8KaPIdC:tg8ZNa8Za8XNMMUdbaXcefgXav9hmbkcbh85dnaHmbcbhAaQhza8JhCavhXinawaDazydbcx2fgOcwfydbcetfgL8Vebh8WawaOclfydbcetfg858Vebh86awaOydbcetfgO8Vebh87aLce87eba85ce87ebaOce87ebaCaAa86cs4a87cs4fa8Wcs4ffgABdbazclfhzaCclfhCaXcufgXmbkavhCinawaDaQydbcx2fgzcwfydbcetfcFFi87ebawazclfydbcetfcFFi87ebawazydbcetfcFFi87ebaQclfhQaCcufgCmbka8Jh85kdndndndndndndndndndndnava8E6mba8Eax9nmeavavaK9UgzaK29Raza320mda5aE9pmqa85Th87ceh8WaEhQxwka5ag9pmDa8Eax9nmixokavaK6mea5aE9pmwcehQaEhXa85Tmixlka5ag6mlxrka5ag9pmokcbhQaghXa85mekJFFuuh8XcbhLa5hzindnazcefgCaK6mbaQavaC9RgOaK6GmbarazcdtfIdbg8YaC:YNaravaz9RcdtfaYfc94fIdbg8ZaO:YNMg80a8X9Embdndna8KaOahf:YNg81:lJbbb9p9DTmba81:OhAxekcjjjj94hAka8ZasaA2aO9R:YNh8Zdndna8Kazasf:YNg81:lJbbb9p9DTmba81:OhOxekcjjjj94hOkamasaO2aC9R:Ya8YNa8ZMNa80Mg8Ya8Xa8Ya8X9DgOEh8XaCaLaOEhLkaza8LfgzaX6mbxlkkJFFuuh8XcbhLaEhCaahAa8FhOaKhzindnazaK6mbaQaCaK6GmbaraOfIdbg8Yaz:YNaAIdbg8ZaC:YNMg80a8X9Embdndna8Ka85aOfydbgYahf:YNg81:lJbbb9p9DTmba81:Oh8Wxekcjjjj94h8Wkamasa8W2aY9R:Yg81a8YNa8Za81NMNa80Mg8Ya8Xa8Ya8X9DgYEh8XazaLaYEhLkaCa8L9RhCaAa8NfhAaOa8MfhOaza8LfgzcufaX6mbxikka85Th87cbh8WaghQkJFFuuh8XcbhLaEhCaahAa8FhOaKhzindnazazaK9UgXaK29RaXa320mbdna8WTmbaCaCaK9UgXaK29RaXa320mekaraOfIdbg8Yaz:YNaAIdbg8ZaC:YNMg80a8X9EmbazhXaChYdna87mba85aOfydbgXhYkdndna8KaYahf:YNg81:lJbbb9p9DTmba81:Oh86xekcjjjj94h86ka8Zasa862aY9R:YNh8Zdndna8KaXahf:YNg81:lJbbb9p9DTmba81:OhYxekcjjjj94hYkamasaY2aX9R:Ya8YNa8ZMNa80Mg8Ya8Xa8Ya8X9DgXEh8XazaLaXEhLkaCa8L9RhCaAa8NfhAaOa8MfhOaza8LfgzcufaQ6mbkkaLTmba8Xay9DTmba8XhyaLhIa8Rh8Pka8Rcefg8Rci9hmbkdndnaoc8X9kmba8Pcb9omeka8Acufh85cbhYindndndnavaY9RaxaYaxfav0Eg8WTmbcbhAaeaYcdtfgzhCa8WhXinawaDaCydbcx2fgOcwfydbcetfgQ8VebhbawaOclfydbcetfgL8VebhrawaOydbcetfgO8VebhKaQce87ebaLce87ebaOce87ebaAarcs4aKcs4fabcs4ffhAaCclfhCaXcufgXmbka8WhOinawaDazydbcx2fgCcwfydbcetfcFFi87ebawaCclfydbcetfcFFi87ebawaCydbcetfcFFi87ebazclfhzaOcufgOmbkaAaq0mekalaYfgzce86bbazcefcba8Wcufz:rjjjb8AxekalaYfgzce86bbazcefcba85z:rjjjb8Aa8Ah8Wka8WaYfgYav9pmdxbkkaravcdtg8WfhLdnaITmbaPclfa8PcdtfydbhzaIhCinaLazydbfcb86bbazclfhzaCcufgCmbkkdnavaI9nmbaPclfa8PcdtfydbaIcdtfhzavaI9RhCinaLazydbfce86bbazclfhzaCcufgCmbkkcbhYindnaYa8PSmbcbhzaraPclfaYcdtfydbgKa8Wz:qjjjbhCavhXaIhOinaKaOazaLaCydbgQfRbbgAEcdtfaQBdbaCclfhCaOaAfhOazaA9RcefhzaXcufgXmbkkaYcefgYci9hmbkabaeadaialaIaocefgCarawaDaqakaxamz:hjjjbabaeaIcdtgzfadazfaiazfalaIfavaI9RaCarawaDaqakaxamz:hjjjbkaPc;qbf8Kjjjjbk:Seeru8Jjjjjbc:q;ab9Rgo8Kjjjjbaoc:q8WfcFecjzz:rjjjb8AcbhrdnadTmbaehwadhDinaoarcdtfawydbgqBdbaoc:q8WfaqcFiGcdtfgkydbhxakaqBdbawclfhwaraxaq9hfhraDcufgDmbkkabaeadaoaraiavz:jjjjbaoc:q;abf8Kjjjjbk;Sqloud99euD998Jjjjjbc:W;ab9Rgr8KjjjjbdndnadTmbaocd4hwcbhDcbhqindnavaeclfydbaw2cdtfgkIdbavaeydbaw2cdtfgxIdbgm:tgPavaecwfydbaw2cdtfgsIdlaxIdlgz:tgHNakIdlaz:tgOasIdbam:tgAN:tgCaCNaOasIdwaxIdwgX:tgQNakIdwaX:tgOaHN:tgHaHNaOaANaPaQN:tgPaPNMMgOJbbbb9Bmbarc8WfaDcltfgkaCaO:rgO:vgCUdwakaPaO:vgPUdlakaHaO:vgHUdbakaCaXNaHamNazaPNMM:mUdxaDcefhDkaecxfheaqcifgqad6mbkab9cb83dyab9cb83daab9cb83dKab9cb83dzab9cb83dwab9cb83dbaDTmearcbBd8Sar9cb83iKar9cb83izarczfavalaoarc8Sfcbcraiz:kjjjbarIdKhQarIdChLarIdzhKar9cb83iwar9cb83ibararc8WfaDczarc8Sfcbcicbz:kjjjbJbbbbhmdnarIdwgzazNarIdbgHaHNarIdlgXaXNMMgCJbbbb9BmbJbbjZaC:r:vhmkazamNhCaXamNhXaHamNhHJbbjZhmarc8WfheaDhvinaecwfIdbaCNaeIdbaHNaXaeclfIdbNMMgzamazam9DEhmaeczfheavcufgvmbkabaQUdwabaLUdlabaKUdbabarId3UdxdndnamJ;n;m;m899FmbJbbbbhzarc8WfheinaecxfIdbaQaecwfIdbgPNaKaeIdbgONaLaeclfIdbgANMMMaCaPNaHaONaXaANMM:vgPazaPaz9EEhzaeczfheaDcufgDmbkabaCUd8KabaXUdaabaHUd3abaQaCazN:tUdKabaLaXazN:tUdCabaKaHazN:tUdzabJbbjZamamN:t:rgmUdydndnaCJbbj:;aCJbbj:;9GEgzJbbjZazJbbjZ9FEJbb;:9cNJbbbZJbbb:;aCJbbbb9GEMgz:lJbbb9p9DTmbaz:Ohexekcjjjj94hekabae86b8UdndnaXJbbj:;aXJbbj:;9GEgzJbbjZazJbbjZ9FEJbb;:9cNJbbbZJbbb:;aXJbbbb9GEMgz:lJbbb9p9DTmbaz:Ohvxekcjjjj94hvkabav86bRdndnaHJbbj:;aHJbbj:;9GEgzJbbjZazJbbjZ9FEJbb;:9cNJbbbZJbbb:;aHJbbbb9GEMgz:lJbbb9p9DTmbaz:Ohwxekcjjjj94hwkabaw86b8SdndnaecKtcK91:YJbb;:9c:vaC:t:lavcKtcK91:YJbb;:9c:vaX:t:lawcKtcK91:YJbb;:9c:vaH:t:lamMMMJbb;:9cNJbbjZMgm:lJbbb9p9DTmbam:Ohexekcjjjj94hekaecFbaecFb9iEhexekabcjjj;8iBdycFbhekabae86b8Vxekab9cb83dyab9cb83daab9cb83dKab9cb83dzab9cb83dwab9cb83dbkarc:W;abf8Kjjjjbk;7woDuo99eue99euv998Jjjjjbcje9Rgw8Kjjjjbawc;abfcbaocdtgDz:rjjjb8Aawc;GbfcbaDz:rjjjb8AawcafhDawhqaohkinaqcFFF97BdbaDcFFF;7rBdbaqclfhqaDclfhDakcufgkmbkavcd4hxaicd4hmdnadTmbaocx2hPcbhsinashzdnarTmbarascdtfydbhzkaeazam2cdtfgDIdwhHaDIdlhOaDIdbhAalazax2cdtfIdbhCcbhDawcafhqawc;Gbfhvawhkawc;abfhiinaCaDc:O:G:cjbfIdbaHNaDc:G:G:cjbfIdbaANaDc:K:G:cjbfIdbaONMMgXMhQazhLdnaXaC:tgXaqIdbgK9DgYmbavydbhLkavaLBdbazhLdnaQakIdbg8A9EmbaiydbhLa8AhQkaiaLBdbakaQUdbaqaXaKaYEUdbaiclfhiakclfhkavclfhvaqclfhqaPaDcxfgD9hmbkascefgsad9hmbkkJbbbbhQcbhLawc;GbfhDawc;abfhqcbhkinalaqydbgvax2cdtfIdbalaDydbgiax2cdtfIdbaeavam2cdtfgvIdwaeaiam2cdtfgiIdw:tgCaCNavIdbaiIdb:tgCaCNavIdlaiIdl:tgCaCNMM:rMMgCaQaCaQ9EgvEhQakaLavEhLaqclfhqaDclfhDaoakcefgk9hmbkJbbbbhCdnaeawc;abfaLcdtgqfydbgkam2cdtfgDIdwaeawc;Gbfaqfydbgvam2cdtfgqIdwgH:tgXaXNaDIdbaqIdbgA:tg8Aa8ANaDIdlaqIdlgE:tgOaONMMgKJbbbb9ETmbaK:rgCalakax2cdtfIdbMalavax2cdtfIdb:taCaCM:vhCkaQJbbbZNhKaXaCNaHMhHaOaCNaEMhOa8AaCNaAMhAdnadTmbcbhqarhkinaqhDdnarTmbakydbhDkdnalaDax2cdtfIdbg3aeaDam2cdtfgDIdwaH:tgQaQNaDIdbaA:tgCaCNaDIdlaO:tgXaXNMMg5:rgEMg8EaK9ETmbJbbbbh8Adna5Jbbbb9ETmba8EaK:taEaEM:vh8Aka8AaQNaHMhHa8AaXNaOMhOa8AaCNaAMhAa3aKaEMMJbbbZNhKkakclfhkadaqcefgq9hmbkkabaKUdxabaHUdwabaOUdlabaAUdbawcjef8Kjjjjbk:reevu8Jjjjjbcj8W9Rgr8Kjjjjbaici2hwcbhDdnaiTmbarhiawhqinaiaeadRbbgkcdtfydbBdbaDakcefgkaDak0EhDaiclfhiadcefhdaqcufgqmbkkabarawaeaDalaoz:jjjjbarcj8Wf8Kjjjjbk:Eeeeu8Jjjjjbca9Rgo8Kjjjjbab9cb83dyab9cb83daab9cb83dKab9cb83dzab9cb83dwab9cb83dbdnadTmbaocbBd3ao9cb83iwao9cb83ibaoaeadaialaoc3falEavcbalEcrcbz:kjjjbabao8Pib83dbabao8Piw83dwkaocaf8Kjjjjbk::meQu8Jjjjjbcjz9Rgv8KjjjjbcbhoavcjPfcbaez:rjjjb8Aavcjxfcbaez:rjjjb8AdnaiTmbadhoaihrinavcjxfaoRbbfgwawRbbcef86bbavcjxfaocefRbbfgwawRbbcef86bbavcjxfaocdfRbbfgwawRbbcef86bbaocifhoarcufgrmbkcbhDcjehoadhqcehkindndnalTmbcbhxcuhmaqhrakhwcuhPinawcufamaoavcjPfarcefRbbgsfRbb9RcFeGgzci6aoavcjPfarRbbgHfRbb9RcFeGgOci6faoavcjPfarcdfRbbgAfRbb9RcFeGgCci6fgXcOtaOcFr7azaCf9RcwtVavcjxfaAfRbbgzavcjxfaHfRbbgHavcjxfasfRbbgsaHas6Egsazas6EcFe7VgsaP9kgzEhmaXcd6gHaxcefgOal9iVce9hmdasaPazEhPaxaOaHEhxarcifhrawai6hsawcefhwasmbxdkkcuhmaqhrakhwcuhxinawcufamaoavcjPfarcefRbbfRbb9RcFeGci6aoavcjPfarRbbfRbb9RcFeGci6faoavcjPfarcdfRbbfRbb9RcFeGci6fgPax9kgsEhmaPce0meaPaxasEhxarcifhrawai6hPawcefhwaPmbkkadamci2fgrcdfRbbhwarcefRbbhxarRbbhPadaDci2fgrcifaramaD9Rci2zNjjjb8AaPavcjPffaocefgo86bbaPavcjxffgmamRbbcuf86bbaxavcjPffao86bbaxavcjxffgmamRbbcuf86bbarcdfaw86bbarcefax86bbaraP86bbawavcjPffao86bbawavcjxffgrarRbbcuf86bbaqcifhqakcefhkaDcefgDai9hmbkcbhzdnalcb9mmbcbhsavcjPfcbaez:rjjjb8Aadcvfhlinadasci2fgxcefgDRbbhoaxcdfgqRbbhrdndnavcjPfaxRbbgmfRbbmbavcjPfarfRbbhwdndndnavcjPfaofRbbTmbawcFeGTmexikawcFeGmdascefgAai9pmdasc980mdascifhQcbhLarcFeGhCamcFeGhXalhwcbhKcbhYinawcufRbbhPawRbbhOcehkdndnawc9:fRbbgHao9hmbaPcFeGamSmekdnaPcFeGao9hmbaOcFeGamSmekaHamSaOcFeGaoSGhkkceh8AaYceGhYdndnaHar9hmbaPcFeGaoSmekdnaPcFeGar9hmbaOcFeGaoSmekaHaoSaOcFeGarSGh8AkakaYVhYaLaHcFeGgHaXSaPcFeGgPaCSGaPaXSaOcFeGgPaCSGVaHaCSaPaXSGVVhLa8AaKceGVhKdnaAcefgPai9pmbawcifhwaAaQ6hHaPhAaHmekkaYTmeaKmekarhwaohPaohHarhOamhrxdkdnaYTaLVceGTmbaYaKTVaLVceGmekamhwarhParhHamhOaohrxekaohwamhPamhHaohOkavcjPfarfce86bbavcjPfawfce86bbaxaH86bbaqar86bbaDaO86bbavcjPfaPfce86bbalcifhlascefgsai9hmbkkavcFeaecetz:rjjjbhwaici2hrindnawadRbbgmcetfgx8Uebgocu9kmbaxaz87ebawcjlfazcdtfabamcdtfydbBdbazhoazcefhzkadao86bbadcefhdarcufgrmbkazcdthokabavcjlfaoz:qjjjb8Aavcjzf8KjjjjbkObabaiaeadcbz:njjjbk9teiucbcbyd;8:G:cjbgeabcifc98GfgbBd;8:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;8:G:cjbgeabcrfc94GfgbBd;8:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd;8:G:cjbge9Rcifc98GaefgbBd;8:G:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akk:3qeludndnadch6mbadTmeabaead;8qbbabskabaeSmbdnaeadabfgi9Rcbadcet9R0mbadTmeabaead;8qbbabskaeab7ciGhldndndnabae9pmbdnalTmbadhvabhixikdnabciGmbadhvabhixdkadTmiabaeRbb86bbadcufhvdnabcefgiciGmbaecefhexdkavTmiabaeRbe86beadc9:fhvdnabcdfgiciGmbaecdfhexdkavTmiabaeRbd86bdadc99fhvdnabcifgiciGmbaecifhexdkavTmiabaeRbi86biabclfhiaeclfheadc98fhvxekdnalmbdnaiciGTmbadTmlabadcufgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc9:fgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc99fgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc98fgdfaeadfRbb86bbkadcl6mbdnadc98fgocxGcxSmbaocd4cefciGhiaec98fhlabc98fhvinavadfaladfydbBdbadc98fhdaicufgimbkkaocx6mbaec9Wfhvabc9WfhoinaoadfgicxfavadfglcxfydbBdbaicwfalcwfydbBdbaiclfalclfydbBdbaialydbBdbadc9Wfgdci0mbkkadTmdadhidnadciGglTmbaecufhvabcufhoadhiinaoaifavaifRbb86bbaicufhialcufglmbkkadcl6mdaec98fhlabc98fhvinavaifgecifalaifgdcifRbb86bbaecdfadcdfRbb86bbaecefadcefRbb86bbaeadRbb86bbaic98fgimbxikkavcl6mbdnavc98fglc3Gc3Smbavalcd4cefcrGgdcdt9RhvinaiaeydbBdbaeclfheaiclfhiadcufgdmbkkalc36mbinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfaeczfydbBdbaicCfaecCfydbBdbaicKfaecKfydbBdbaic3faec3fydbBdbaecafheaicafhiavc9Gfgvci0mbkkavTmbdndnavcrGgdmbavhlxekavc94GhlinaiaeRbb86bbaicefhiaecefheadcufgdmbkkavcw6mbinaiaeRbb86bbaicefaecefRbb86bbaicdfaecdfRbb86bbaicifaecifRbb86bbaiclfaeclfRbb86bbaicvfaecvfRbb86bbaicofaecofRbb86bbaicrfaecrfRbb86bbaicwfhiaecwfhealc94fglmbkkabkk:pedbcj:GdktFFuuFFuuFFuubbbbFFuFFFuFFFuFbbbbbbjZbbbbbbbbbbbbbbjZbbbbbbbbbbbbbbjZ86;nAZ86;nAZ86;nAZ86;nA:;86;nAZ86;nAZ86;nAZ86;nA:;86;nAZ86;nAZ86;nAZ86;nA:;bc;0:Gdkxebbbdbbbj:qbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,a=WebAssembly.instantiate(i(b),{}).then(function(p){t=p.instance,t.exports.__wasm_call_ctors()});function i(p){for(var w=new Uint8Array(p.length),_=0;_<p.length;++_){var E=p.charCodeAt(_);w[_]=E>96?E-97:E>64?E-39:E+4}for(var P=0,_=0;_<p.length;++_)w[P++]=w[_]<60?e[w[_]]:(w[_]-60)*64+w[++_];return w.buffer.slice(0,P)}function n(p){if(!p)throw new Error("Assertion failed")}function s(p){return new Uint8Array(p.buffer,p.byteOffset,p.byteLength)}var c=48,u=16;function h(p,w){var _=p.meshlets[w*4+0],E=p.meshlets[w*4+1],P=p.meshlets[w*4+2],l=p.meshlets[w*4+3];return{vertices:p.vertices.subarray(_,_+P),triangles:p.triangles.subarray(E,E+l*3)}}function d(p,w,_,E,P,l,x,A,T,D){var B=t.exports.sbrk,H=t.exports.meshopt_buildMeshletsBound(w.length,l,x),Y=B(H*u),le=B(w.length*4),Q=B(w.length),$=B(w.byteLength),ne=B(_.byteLength),te=new Uint8Array(t.exports.memory.buffer);te.set(s(w),$),te.set(s(_),ne);var q=p(Y,le,Q,$,w.length,ne,E,P,l,x,A,T,D);te=new Uint8Array(t.exports.memory.buffer);for(var ye=te.subarray(Y,Y+q*u),Ee=new Uint32Array(ye.buffer,ye.byteOffset,ye.byteLength/4).slice(),Pe=0;Pe<q;++Pe){var We=Ee[Pe*4+0],se=Ee[Pe*4+1],E=Ee[Pe*4+2],Le=Ee[Pe*4+3];t.exports.meshopt_optimizeMeshlet(le+We*4,Q+se,Le,E)}var Ae=q?Ee[(q-1)*4+0]+Ee[(q-1)*4+2]:0,Be=q?Ee[(q-1)*4+1]+Ee[(q-1)*4+3]*3:0,Mt={meshlets:Ee,vertices:new Uint32Array(te.buffer,le,Ae).slice(),triangles:new Uint8Array(te.buffer,Q,Be).slice(),meshletCount:q};return B(Y-B(0)),Mt}function y(p){var w=new Float32Array(t.exports.memory.buffer,p,c/4);return{centerX:w[0],centerY:w[1],centerZ:w[2],radius:w[3],coneApexX:w[4],coneApexY:w[5],coneApexZ:w[6],coneAxisX:w[7],coneAxisY:w[8],coneAxisZ:w[9],coneCutoff:w[10]}}function M(p,w,_,E){var P=t.exports.sbrk,l=[],x=P(w.byteLength),A=P(p.vertices.byteLength),T=P(p.triangles.byteLength),D=P(c),B=new Uint8Array(t.exports.memory.buffer);B.set(s(w),x),B.set(s(p.vertices),A),B.set(s(p.triangles),T);for(var H=0;H<p.meshletCount;++H){var Y=p.meshlets[H*4+0],le=p.meshlets[H*4+1],Q=p.meshlets[H*4+3];t.exports.meshopt_computeMeshletBounds(D,A+Y*4,T+le,Q,x,_,E),l.push(y(D))}return P(x-P(0)),l}function g(p,w,_,E){var P=t.exports.sbrk,l=P(c),x=P(p.byteLength),A=P(w.byteLength),T=new Uint8Array(t.exports.memory.buffer);T.set(s(p),x),T.set(s(w),A),t.exports.meshopt_computeClusterBounds(l,x,p.length,A,_,E);var D=y(l);return P(l-P(0)),D}function v(p,w,_,E,P){var l=t.exports.sbrk,x=l(c),A=l(p.byteLength),T=E?l(E.byteLength):0,D=new Uint8Array(t.exports.memory.buffer);D.set(s(p),A),E&&D.set(s(E),T),t.exports.meshopt_computeSphereBounds(x,A,w,_,T,E?P:0);var B=y(x);return l(x-l(0)),B}return{ready:a,supported:!0,buildMeshlets:function(p,w,_,E,P,l){n(p.length%3==0),n(w instanceof Float32Array),n(w.length%_==0),n(_>=3),n(E>=3&&E<=256),n(P>=1&&P<=512),l=l||0;var x=p.BYTES_PER_ELEMENT==4?p:new Uint32Array(p);return d(t.exports.meshopt_buildMeshletsFlex,x,w,w.length/_,_*4,E,P,P,l,0)},buildMeshletsFlex:function(p,w,_,E,P,l,x,A){n(p.length%3==0),n(w instanceof Float32Array),n(w.length%_==0),n(_>=3),n(E>=3&&E<=256),n(P>=1&&l<=512),n(P<=l),x=x||0,A=A||0;var T=p.BYTES_PER_ELEMENT==4?p:new Uint32Array(p);return d(t.exports.meshopt_buildMeshletsFlex,T,w,w.length/_,_*4,E,P,l,x,A)},buildMeshletsSpatial:function(p,w,_,E,P,l,x){n(p.length%3==0),n(w instanceof Float32Array),n(w.length%_==0),n(_>=3),n(E>=3&&E<=256),n(P>=1&&l<=512),n(P<=l),x=x||0;var A=p.BYTES_PER_ELEMENT==4?p:new Uint32Array(p);return d(t.exports.meshopt_buildMeshletsSpatial,A,w,w.length/_,_*4,E,P,l,x)},extractMeshlet:function(p,w){return n(w>=0&&w<p.meshletCount),h(p,w)},computeClusterBounds:function(p,w,_){n(p.length%3==0),n(p.length/3<=512),n(w instanceof Float32Array),n(w.length%_==0),n(_>=3);var E=p.BYTES_PER_ELEMENT==4?p:new Uint32Array(p);return g(E,w,w.length/_,_*4)},computeMeshletBounds:function(p,w,_){return n(w instanceof Float32Array),n(w.length%_==0),n(_>=3),M(p,w,w.length/_,_*4)},computeSphereBounds:function(p,w,_,E){return n(p instanceof Float32Array),n(p.length%w==0),n(w>=3),n(!_||_ instanceof Float32Array),n(!_||_.length%E==0),n(!_||E>=1),n(!_||p.length/w==_.length/E),E=E||0,v(p,p.length/w,w*4,_,E*4)}}})();var fM=(function(){var b="b9H79Tebbbe9vx9Geueu9Geub9Gbb9Gkuuuuuuuuuuub9Gouuuuuub9Gwuuuuuu9999b9Giuuueu9Ge98e999Gvuuuuueu9Gd99ueu9Ge99e999Gd98ue98isPdilvboberrwDqklve9Weiiviebeoweuecj:Gdkr9Avo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbK9TW79O9V9Wt9F9NW9UWV9HtW9u9H9U9NW9Ut7beL9TW79O9V9Wt9F9NW9UWV9HtW9o9VV9T9H27bil79IV9RblDwebcekdorq;X9PPdbk;e8EvHuw99euv99wu8Jjjjjbc;Wb9Rgk8Kjjjjbakcxfcbc;Kbz:fjjjb8AakcualcdtalcFFFFi0Ecbyd:W:2:cjbHjjjjbbgxBdxakceBd2adci9Uhmalcd4alfhPcehsinasgzcethsazaP6mbkakcuazcdtgsazcFFFFi0Ecbyd:W:2:cjbHjjjjbbgPBdzakcdBd2aPcFeasz:fjjjbhHaDcd4hOarcd4hAavcd4hCdnalTmbazcufhrcbhvindndnaHcbaiavaC2cdtfgzydlgDaDcjjjj94SEgPcH4cbaoavaA2cdtfgsydlgXcs4aXcjjjj94SE7aP7c:F:b:DD2cbazydbgQaQcjjjj94SEgPcH4cbasydbgLcs4aLcjjjj94SE7aP7c;D;O:B8J27cbazydwgKaKcjjjj94SEgzcH4cbasydwgYcs4aYcjjjj94SE7az7c:3F;N8N27awavaO2cdtfgzydlg8AazydbgE7cFFFFrGgzcm4az7c:fjjK27arGgPcdtfgzydbgscuSmba8A::h3aE::h5aY::h8EaX::h8FaL::haaK::hhaD::hgaQ::h8JcehDinaDhzdnaiasaC2cdtfgDIdba8J9CmbaDIdlag9CmbaDIdwah9CmbaoasaA2cdtfgDIdbaa9CmbaDIdla8F9CmbaDIdwa8E9CmbawasaO2cdtfgDIdba59CmbaDIdla39BmikazcefhDaHaPazfarGgPcdtfgzydbgscu9hmbkkazavBdbavhskaxavcdtfasBdbavcefgval9hmbkkcbhPaHcbyd:0:2:cjbH:bjjjbbakceBd2ak9cb83ibakaeadaxalakcxfz:cjjjbcuamcltadcFFFFd0Ecbyd:W:2:cjbHjjjjbbh8Kakcxfakyd2gKcdtfa8KBdbakaKcefgYBd2dnadci6mbaehsa8KhzamhvindndnaeTmbascwfydbhDasclfydbhHasydbhrxekaPcdfhDaPcefhHaPhrkJbbbbh8JJbbbbJbbbbJbbbbJbbbbJbbjZJbbj:;awaHaO2cdtfgXIdbawaraO2cdtfgQIdbga:tawaDaO2cdtfgLIdlaQIdlgh:tggNaXIdlah:tghaLIdbaa:tN:tgaJbbbb9EEaaJbbbb9BEg5aiaraC2cdtfgrIdwgaaiaHaC2cdtfgHIdwg39BEa5arIdlg8FaHIdlg8L9BEa5arIdbg8EaHIdbg8M9BEg5aaaiaDaC2cdtfgDIdwg8N9BEa5a8FaDIdlgy9BEa5a8EaDIdbg8P9BEg5a3a8N9BEa5a8Lay9BEa5a8Ma8P9BEh5dnaga3aa:tNaha8Naa:tN:tgaaaNaga8Ma8E:tNaha8Pa8E:tN:tg8Ea8ENaga8La8F:tNahaya8F:tN:tggagNMMghJbbbb9Bmba5ah:r:vh8Jkazcxfa5Udbazcwfaaa8JNUdbazclfaga8JNUdbaza8Ea8JNUdbascxfhsazczfhzaPcifhPavcufgvmbkkcbhzakcxfaYcdtfcuadcdtadcFFFFi0Ecbyd:W:2:cjbHjjjjbbgDBdbakaKcdfgPBd2dnadTmbaDhsinasazBdbasclfhsadazcefgz9hmbkkakcxfaPcdtfcuamcdtadcFFFF970Ecbyd:W:2:cjbHjjjjbbgvBdbakaKcifgzBd2akcxfazcdtfamcbyd:W:2:cjbHjjjjbbgYBdbakaKclfBd2dnadci6mba8KcxfhsavhPcbhzinaPazBdbaYazfcdcbasIdbg8JJbbbb9DEa8JJbbbb9EV86bbaPclfhPasczfhsamazcefgz9hmbkkdnalTmbcbhIakydlh8Rakydbh8SinaIcdthzdna8SaIcefgIcdtfydbgsa8SazfydbgzSmbasaz9RhQa8RazcdtfhLcbhRinaLaRcdtfg8Uydbgzcd4g8Vci2g8WazciGcdtgsyd:e:G:cjbfhza8Wasydj:G:cjbfhsdnaeTmbaeazcdtfydbhzaeascdtfydbhskdnaRcefgRaQ9pmbaxazcdtfydbhKaxascdtfydbhEaYa8Vfh8Aava8Vcdtfh8XaRhwinaLawcdtfgXydbgzcd4gsci2gOazciGcdtgzyd:e:G:cjbfhPaOazydj:G:cjbfhzdnaeTmbaeaPcdtfydbhPaeazcdtfydbhzkdndnaxazcdtfydbaKSmbaxaPcdtfydbaE9hmekaYasfRbbgza8ARbbgPVciSmbdnazaPGmba8VhPdna8Va8XydbgzSmba8XhHinaHavazgPcdtfgrydbgzBdbarhHaPaz9hmbkkdnasavascdtfgHydbgzSmbinaHavazgscdtfgrydbgzBdbarhHasaz9hmbkkaPasSmbaYasfgHRbbaYaPfgzRbbVciSmeavascdtfaPBdbazazRbbaHRbbV86bbkdna8UydbciGa8WfgsaDascdtfgPydbgzSmbinaPaDazgscdtfgHydbgzBdbaHhPasaz9hmbkkdnaXydbciGaOfgPaDaPcdtfgHydbgzSmbinaHaDazgPcdtfgrydbgzBdbarhHaPaz9hmbkkasaPSmbaDaPcdtfasBdbkawcefgwaQ9hmbkkaRaQ9hmbkkaIal9hmbkkdnadTmbcbhrinarhsdnaraDarcdtfgwydbgzSmbawhPinaPaDazgscdtfgHydbgzBdbaHhPasaz9hmbkkawasBdbarcefgrad9hmbkcbh8Vabcbadcltz:fjjjbhQdnadci6mbaqceGhKaDhLaeh8Acbh8Windna8Ka8WcltfgPIdxJbbbb9Bmbaea8Wci2gEcdtfhXcbhsa8VhwinaQaLasfydbcltfhzdndnaeTmba8AasfydbhHaXasc:e:G:cjbfydbcdtfydbhOaXascj:G:cjbfydbcdtfydbhxxekasc:e:G:cjbfydbaEfhOascj:G:cjbfydbaEfhxawhHkazaPIdbghaoaHaA2cdtfgrIdbg8JaPIdwg8EarIdwggNaha8JNaPIdlg5arIdlghNMMgaN:tg8FJbbbbJbbjZa8EagaaN:tg8Ea8ENa8Fa8FNa5ahaaN:tgaaaNMMg8F:r:va8FJbbbb9BEJ;As6nJbbjZaiaxaC2cdtfgrIdwaiaHaC2cdtfgHIdwg3:tg8Faga8FagNarIdbaHIdbg8L:tg8Ma8JNaharIdlaHIdlg8N:tgyNMMg8FN:tg5aiaOaC2cdtfgHIdwa3:tg3aga3agNaHIdba8L:tg8Pa8JNahaHIdla8N:tg8NNMMg3N:tggNa8Ma8Ja8FN:tg8La8Pa8Ja3N:tg8JNayaha8FN:tg8Fa8Naha3N:tghNMMJbbbbJbbjZa5a5Na8La8LNa8Fa8FNMMagagNa8Ja8JNahahNMMNg8J:rgg:va8JJbbbb9BENgh:lg8Ja8JJbbjZ9EEg8Ja8JJ7;A9s89NJ:L9t9s::MNJ;ob;jZMJbbjZa8J:t:rNg8J:ta8JahJbbbb9DENg8Jaga8JNaKEg8JNazIdbMUdbazaaa8JNazIdlMUdlaza8Ea8JNazIdwMUdwawcefhwasclfgscx9hmbkkaLcxfhLa8Acxfh8Aa8Vcifh8Va8Wcefg8Wam9hmbkcbhrinarhsdnaravarcdtfgPydbgzSmbinaPavazgscdtfgHydbgzBdbaHhPasaz9hmbkkaQarc8W2fgzc3fJbbjZJbbj:;aYasfRbbceGEg8JUdbazc8Sfa8JUdbaza8JUdxarcefgram9hmbkkaqcdGhvcbhsaDhPaQhzindnasaPydb9hmbdndnazcwfgHIdbg8Ja8JNazIdbggagNazclfgrIdbghahNMMgaJbbbb9BmbaHa8JJbbjZaa:r:vgaNUdbarahaaNUdbazagaaNg8JUdbxekaHa8JJbbbbNUdbarahJbbbbNUdbazagJbbbbNg8JUdba8JJbbjZavEh8Jkaza8JUdbkaPclfhPazczfhzadascefgs9hmbkcbhzaQhsindnazaDydbgPSmbasaQaPcltfgPydwBdwasaP8Pdb83dbkaDclfhDasczfhsadazcefgz9hmbkkdnakyd2gsTmbascdtakcxffc98fhzinazydbcbyd:0:2:cjbH:bjjjbbazc98fhzascufgsmbkkakc;Wbf8Kjjjjbk;:levucualcefgocdtaocFFFFi0Ecbyd:W:2:cjbHjjjjbbhoavavyd9GgrcdtfaoBdbavarcefBd9GabaoBdbcuadcdtadcFFFFi0Ecbyd:W:2:cjbHjjjjbbhoavavyd9GgrcdtfaoBdbavarcefBd9GabaoBdlabydbclfcbalcdtz:fjjjbhoadci9UhwdnadTmbdnaeTmbaehvadhrinaoaiavydbcdtfydbcdtfgDaDydbcefBdbavclfhvarcufgrmbxdkkadhraihvinaoavydbcdtfgDaDydbcefBdbavclfhvarcufgrmbkkdnalTmbcbhraohvinavydbhDavarBdbavclfhvaDarfhralcufglmbkkdnadci6mbabydlhrcbhlcdhvindndnaeTmbaiaealfgqydbcdtfhDaiaqcwfydbcdtfhdaiaqclfydbcdtfhqxekaialfgDcwfhdaDclfhqkadydbhdaqydbhqaoaDydbcdtfgDaDydbgDcefBdbaraDcdtfavc9:fBdbaoaqcdtfgDaDydbgDcefBdbaraDcdtfavcufBdbaoadcdtfgDaDydbgDcefBdbaraDcdtfavBdbalcxfhlavclfhvawcufgwmbkkabydbcbBdbk:SEvxui99duv99xu8Jjjjjbc;Wb9Rgw8Kjjjjbawcxfcbc;Kbz:fjjjb8AawcualcdtalcFFFFi0Ecbyd:W:2:cjbHjjjjbbgDBdxawceBd2adci9Uhqalcd4alfhkaoz:mjjjbhocehxinaxgmcethxamak6mbkawcuamcdtgxamcFFFFi0Ecbyd:W:2:cjbHjjjjbbgkBdzawcdBd2akcFeaxz:fjjjbhPavcd4hsdnalTmbamcufhzcbhHindndnaPcbaiaHas2cdtfgmydlgvavcjjjj94SEgxcH4ax7c:F:b:DD2cbamydbgOaOcjjjj94SEgxcH4ax7c;D;O:B8J27cbamydwgAaAcjjjj94SEgmcH4am7c:3F;N8N27azGgkcdtfgmydbgxcuSmbaA::hCav::hXaO::hQcehvinavhmdnaiaxas2cdtfgvIdbaQ9CmbavIdlaX9CmbavIdwaC9BmikamcefhvaPakamfazGgkcdtfgmydbgxcu9hmbkkamaHBdbaHhxkaDaHcdtfaxBdbaHcefgHal9hmbkkcbhkaPcbyd:0:2:cjbH:bjjjbbawceBd2aw9cb83ibawaeadaDalawcxfz:cjjjbcuaqcltadcFFFFd0Ecbyd:W:2:cjbHjjjjbbhLawcxfawyd2gKcdtfaLBdbawaKcefgOBd2dnadci6mbaehxaLhmaqhHindndnaeTmbaxcwfydbhzaxclfydbhvaxydbhPxekakcdfhzakcefhvakhPkJbbbbhQdnaiavas2cdtfgvIdbaiaPas2cdtfgPIdbgX:tgYaiazas2cdtfgzIdlaPIdlgC:tg8ANavIdlaC:tgCazIdbaX:tgEN:tgXaXNaCazIdwaPIdwg3:tg5NavIdwa3:tg3a8AN:tgCaCNa3aENaYa5N:tgYaYNMMg8AJbbbb9BmbJbbjZa8A:r:vhQkamcxfa8AJbbbb9CBdbamcwfaXaQNUdbamclfaYaQNUdbamaCaQNUdbaxcxfhxamczfhmakcifhkaHcufgHmbkkcbhmawcxfaOcdtfcuadcdtg8EadcFFFFi0Ecbyd:W:2:cjbHjjjjbbgvBdbawaKcdfg8FBd2dnadTmbavhxinaxamBdbaxclfhxadamcefgm9hmbkkdnalTmbcbhaawydlhhawydbhginaacdthmdnagaacefgacdtfydbgxagamfydbgmSmbaxam9RhAahamcdtfh8Jcbh8Kina8Ja8Kcdtfg8Lydbgmcd4gkci2g8MamciGcdtgxyd:e:G:cjbfhma8Maxydj:G:cjbfhxdnaeTmbaeamcdtfydbhmaeaxcdtfydbhxkdna8Kcefg8KaA9pmbaLakcltfhOaDamcdtfydbh8NaDaxcdtfydbhya8KhHina8JaHcdtfg8Pydbgmcd4gkci2gzamciGgPcdtgmyd:e:G:cjbfhxazamydj:G:cjbfhmdnaeTmbaeaxcdtfydbhxaeamcdtfydbhmkdndnaDamcdtfydba8NSmbaDaxcdtfydbay9hmekaOIdwaLakcltfgmIdwNaOIdbamIdbNaOIdlamIdlNMMao9ETmbaOydxamydx9hmbdna8LydbciGa8MfgxavaxcdtfgkydbgmSmbinakavamgxcdtfgPydbgmBdbaPhkaxam9hmbka8PydbciGhPkdnaPazfgkavakcdtfgPydbgmSmbinaPavamgkcdtfgzydbgmBdbazhPakam9hmbkkaxakSmbavakcdtfaxBdbkaHcefgHaA9hmbkka8KaA9hmbkkaaal9hmbkkdndndnadTmbcbhzinazhxdnazavazcdtfgHydbgmSmbaHhkinakavamgxcdtfgPydbgmBdbaPhkaxam9hmbkkaHaxBdbazcefgzad9hmbkcbh8Mabcbadcx2z:fjjjbh8Padcd9nmeavhAaeh8NcbhyinaLaycltfhkaeayci2g8JcdtfhDcbhxa8MhHina8PaAaxfydbcx2fhmdndnaeTmba8NaxfydbhzaDaxc:e:G:cjbfydbcdtfydbhOaDaxcj:G:cjbfydbcdtfydbhPxekaxc:e:G:cjbfydba8JfhOaxcj:G:cjbfydba8JfhPaHhzkamakIdbaiaPas2cdtfgPIdwaiazas2cdtfgzIdwgC:tgoaoNaPIdbazIdbgY:tgQaQNaPIdlazIdlg8A:tgXaXNMMaiaOas2cdtfgPIdwaC:tgCaCNaPIdbaY:tgYaYNaPIdla8A:tg8Aa8ANMMNgE:rg3J;As6nJbbjZaoaCNaQaYNaXa8ANMMJbbbbJbbjZa3:vaEJbbbb9BENgQ:lgoaoJbbjZ9EEgoaoJ7;A9s89NJ:L9t9s::MNJ;ob;jZMJbbjZao:t:rNgo:taoaQJbbbb9DENgoNamIdbMUdbamakIdlaoNamIdlMUdlamakIdwaoNamIdwMUdwaHcefhHaxclfgxcx9hmbkaAcxfhAa8Ncxfh8Na8Mcifh8MaycefgyaqSmdxbkkabcbadcx2z:fjjjb8Axekcbhxavhka8Phmindnaxakydb9hmbJbbbbhodnamcwfgPIdbgQaQNamIdbgXaXNamclfgzIdbgCaCNMMgYJbbbb9BmbJbbjZaY:r:vhokaPaQaoNUdbazaCaoNUdbamaXaoNUdbkakclfhkamcxfhmadaxcefgx9hmbkkdnarJbbbb9ETmbawcxfa8Fcdtfcuadcltg8Pa8EcFFFFi0Ecbyd:W:2:cjbHjjjjbbg8JBdbdndnar:ngo:lJbbb9p9DTmbao:Ohmxekcjjjj94hmkaKcifh8Famce9imbamcqamcq9iEh8Nadci6hLcbhAina8Jcba8Pz:fjjjbhPdnaLmbcbhDavhOinavaDcx2fhecbhxinabaOaxfydbgzcx2fgmIdwhoabaeaxcj:G:cjbfydbcdtfydbgHcx2fgkIdwhQamIdbhXakIdbhCamIdlhYakIdlh8AaPazcltfgmamIdxJbbjZMUdxamamIdbaCaX:taoaQNaXaCNaYa8ANMMgXaXNJbbbbaXJbbbb9EEgXNgCMUdbamamIdla8AaY:taXNgYMUdlamaQao:taXNgoamIdwMUdwaPaHcltfgmamIdxJbbjZMUdxamamIdbaC:tUdbamamIdlaY:tUdlamamIdwao:tUdwaxclfgxcx9hmbkaOcxfhOaDcefgDaq9hmbkkdnadTmbaraA:Z:tgoJbbjZaoJbbjZ9DEJbbbZNh8AcbhxavhkabhzaPhmindnaxakydb9hmbamcxfIdbgQJbbbb9ETmbJbbbbhodnamcwfIdba8AaQ:vgQNazcwfgPIdbMgXaXNamIdbaQNazIdbMgCaCNamclfIdbaQNazclfgHIdbMgQaQNMMgYJbbbb9BmbJbbjZaY:r:vhokaPaXaoNUdbaHaQaoNUdbazaCaoNUdbkakclfhkazcxfhzamczfhmadaxcefgx9hmbkkaAcefgAa8N9hmbkkdnadTmbcbhmabhxindnamavydbgkSmbaxabakcx2fgkydwBdwaxak8Pdb83dbkavclfhvaxcxfhxadamcefgm9hmbkkdna8FTmba8Fcdtawcxffc98fhminamydbcbyd:0:2:cjbH:bjjjbbamc98fhma8Fcufg8Fmbkkawc;Wbf8Kjjjjbk9teiucbcbyd:4:2:cjbgeabcifc98GfgbBd:4:2:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd:4:2:cjbgeabcrfc94GfgbBd:4:2:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd:4:2:cjbge9Rcifc98GaefgbBd:4:2:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akk9pee98abab:Igbabab:Ige:Iab9e9P9q;U;G9c:t;58::I9e8N8Es;O:h;a9w:;:G:Iae9e9c86v;H9t9v:LZ:Iab9e:b9ExpFF;F:;:I9ebbbbbb;WZ:G:G:G:2k0ed98ababab:Ige:Igdaeae:I:Iae9e:NS87:m:h;n;g8::I9et;N;k;I;5bI:;:G:Iadae9e:Y;79U:jzH:bZ:I9e93:S;l9u9v9v;f:;:G:Iab:G:G:2k:K8Flqud98zul988Jjjjjbc:Wl9Rgv8Kjjjjbcbhoadc99fcK9Tgrcbarcb9kEgwc9O2adfhDdnalcdtc:q:G:cjbfydbgqaicufgkfgdcb9imbawak9RhxdnadTmbaqaifgdceGhmawcdtaicdt9Rc:O:G:cjbfhradc9:GhPavc;adfhdcbhoin9ebbbbbbbbhs9ebbbbbbbbhzdnaxaofgHcb9imbarc98fydb:3hzkadaz85ibdnaHcu9imbarydb:3hskadcwfas85ibadczfhdarcwfhraPaocdfgo9hmbkamTmeaxaofhxkdndnaxcb9omb9ebbbbbbbbhzxekaxcdtyd:G:G:cjb:3hzkavc;adfaocitfaz85ibkaDc9OfhOcbhdaqcbaqcb9kEhmaic;:FFFrGhHaiceGhAaicitavc;adffc9WfhPinadhxdndnaice9omb9ebbbbbbbbhzxekcbhr9ebbbbbbbbhzdnakTmbaPhdabhoinaocwf8Ribad8Rib:Iao8Ribadcwf8Rib:Iaz:G:Ghzadc9WfhdaoczfhoaHarcdfgr9hmbkaATmekabarcitf8Ribavc;adfaxakfar9Rcitf8Rib:Iaz:Ghzkavaxcitfaz85ibaPcwfhPaxcefhdaxam9hmbkaic;:FFFrGhHaiceGhCc8VaD9RhXc8WaD9RhQavc;Gifc98fgLaqcdtfhKawcdtc:G:G:cjbfhwavc;adfc94fhYavc;Gifc9Wfh8Aavc9WfhEaDc9Nfh3aqhxdninavaxcitgdf8Ribhzdnaxce9imbcbhrdndnaxce9hmbaxhdxekaxceGhmaxc;:FFFrGhPaEadfhdcbhravc;Gifhoinaoaz9ebbbbbb9W8::I;8d:3gs9ebbbbbb9W;b:Iaz:G;8dBdbaoclfadcwf8Ribas:Ggz9ebbbbbb9W8::I;8d:3gs9ebbbbbb9W;b:Iaz:G;8dBdbad8Ribas:Ghzaocwfhoadc9WfhdaParcdfgr9hmbkamTmeaxar9Rhdkavc;Gifarcdtfaz9ebbbbbb9W8::I;8d:3gs9ebbbbbb9W;b:Iaz:G;8dBdbavadcitfc94f8Ribas:GhzkazaOz:njjjbgz9ebbbbbb;aZ:I:C9ebbbbbba;a:Iaz:Ggzaz;8dg5:3:HhzdndndndndnaOce9ig8Embavc;Gifaxcdtfc98fgdadydbgdadaQ91gdaQt9RgoBdbaoaX91h8Fada5fh5xekaOmeavc;Gifaxcdtfc98fydbcL91h8Fka8Fce9imdxekcdh8Faz9ebbbbbb;GZ9Mmbcbh8Fxekcehodnaxce9imbcbhrcbhPdnaxceSmbaxceGhaaxc;:FFFrGhAcbhravc;GifhdcbhPinadydbhodndndndnaPTmbcFFFrhPxekaoTmecjjjwhPkadaPao9RBdbcbhPxekcehPkadclfgmydbhodndndndnaPmbcFFFrhPxekaoTmecjjjwhPkamaPao9RBdbcehPcbhoxekcbhPcehokadcwfhdaAarcdfgr9hmbkaaTmekavc;GifarcdtfgrydbhddndnaPTmbcFFFrhoxekcehoadTmecjjjwhokaraoad9RBdbcbhokdna8EmbcFFFihddndna3PdebdkcFFFehdkavc;Gifaxcdtfc98fgrarydbadGBdbka5cefh5a8Fcd9hmb9ebbbbbb;WZaz:Hhzcdh8Faombaz9ebbbbbb;WZaOz:njjjb:Hhzkdnaz9ebbbbbbbb9Imbdnaxaq9mmbaxaq9RgdciGhrcbhoaxhPdndnaqax9Rc980mbadc98Ghma8AaxcdtfhdcbhoaxhPinadydbadclfydbadcwfydbadcxfydbaoVVVVhoadc9WfhdaPc98fhPamc98fgmmbkarTmekaLaPcdtfhdinadydbaoVhoadc98fhdarcufgrmbkkaoTmbavc;Gifaxcdtfc98fhdinaxcufhxaOc9OfhOadydbhoadc98fhdaoTmbxlkkaKhdaxhPinaPcefhPadydbhoadc98fhdaoTmbkaYaiaxfcitfhminavc;adfaxaifgAcitfawaxcefgxcdtfydb:385ibdndnaice9omb9ebbbbbbbbhzxekcbhr9ebbbbbbbbhzdnakTmbamhdabhoinaocwf8Ribad8Rib:Iao8Ribadcwf8Rib:Iaz:G:Ghzadc9WfhdaoczfhoaHarcdfgr9hmbkaCTmekabarcitf8Ribavc;adfaAar9Rcitf8Rib:Iaz:Ghzkavaxcitfaz85ibamcwfhmaxaP9imbkaPhxxekkdndnazcKaD9Rz:njjjbgz9ebbbbbb9Wc9MTmbavc;Gifaxcdtfaz9ebbbbbb9W8::I;8dgd:39ebbbbbb9W;b:Iaz:G;8dBdbaxcefhxaDhOxekaz;8dhdkavc;GifaxcdtfadBdbkdnaxcb9imb9ebbbbbb;WZaOz:njjjbhzdndnaxceGTmbaxhoxekavaxcitfazavc;Gifaxcdtfydb:3:I85ibaxcufhoaz9ebbbbbb9W8::IhzkdnaxTmbaocefhraocdtavc;Giffc98fhdaocitavfc94fhoinaoaz9ebbbbbb9W8::Igsadydb:3:I85ibaocwfazadclfydb:3:I85ibadc94fhdaoc9Wfhoas9ebbbbbb9W8::Ihzarc9:fgrmbkkavaxcitfhHaxhdindndnaqaxadgi9RgAaqaA9iEgdcb9omb9ebbbbbbbbhzxekadcefgociGhrdndnadci9pmbcbhd9ebbbbbbbbhzxekcbhPcbaoc98G9Rhm9ebbbbbbbbhzcbhdinadc1:2:cjbf8RibaHadfgocKf8Rib:Iadcj:2:cjbf8Ribaoczf8Rib:Iadc;4:1:cjbf8Ribaocwf8Rib:Iadc;W:1:cjbf8Ribao8Rib:Iaz:G:G:G:GhzadcafhdamaPc98fgP9hmbkarTmecbaP9Rhdkadcithdinadc;W:1:cjbf8RibaHadf8Rib:Iaz:Ghzadcwfhdarcufgrmbkkavc:GefaAcitfaz85ibaHc94fhHaicufhdaicb9kmbkkdndndndndnalPleddblk9ebbbbbbbbhhdnaxce9imbaxhddnaxceGTmbavc:Gefaxcitfgdc94fgoao8Ribgzad8Ribgs:Ggg85ibadasazag:H:G85ibaxcufhdkaxceSmbadcdfhoadcitavc:Geffc9Wfhdinadad8Ribgsadcwfgr8RibggadczfgH8Ribg8J:Ggz:Gg8K85ibaHa8Jagaz:H:G85ibarazasa8K:H:G85ibadc9Wfhdaoc9:fgocd9kmbkaxceSmbaxcefhoaxcitavc:Geffc94fhdinadad8Ribgzadcwfgr8Ribgs:Ggg85ibarasazag:H:G85ibadc94fhdaocufgocd0mbkaxcefhoavc:Gefaxcitfhd9ebbbbbbbbhhinahad8Rib:Ghhadc94fhdaocufgocd0mbkkav8Ri:Gehza8Fmdaeaz85ibaeah85izaeav8Ri:Oe85iwxikdndnaxcb9omb9ebbbbbbbbhzxekdndnaxciGci9hmb9ebbbbbbbbhzaxhoxekaxcefciGhravc:Gefaxcitfhd9ebbbbbbbbhzaxhoinaocufhoazad8Rib:Ghzadc94fhdarcufgrmbkkaxci6mbaocefhraocitavc:Geffc9OfhdinazadcKf8Rib:Gadczf8Rib:Gadcwf8Rib:Gad8Rib:Ghzadc9Gfhdarc98fgrmbkkaeaz:Aaza8FE85ibxdkdndnaxcb9omb9ebbbbbbbbhzxekdndnaxciGci9hmb9ebbbbbbbbhzaxhoxekaxcefciGhravc:Gefaxcitfhd9ebbbbbbbbhzaxhoinaocufhoazad8Rib:Ghzadc94fhdarcufgrmbkkaxci6mbaocefhraocitavc:Geffc9OfhdinazadcKf8Rib:Gadczf8Rib:Gadcwf8Rib:Gad8Rib:Ghzadc9Gfhdarc98fgrmbkkaeaz:Aaza8FE85ibav8Ri:Geaz:Hhzcehddnaxce9imbaxciGhodnaxcufci6mbaxc;8FFFrGhHavc:Gefcafhdcbhrinazadc9Of8Rib:Gadc9Wf8Rib:Gadc94f8Rib:Gad8Rib:GhzadcafhdaHarclfgr9hmbkaoTmearcefhdkavc:Gefadcitfhdinazad8Rib:Ghzadcwfhdaocufgombkkaeaz:Aaza8FE85iwxekaeaz:A85ibaeah:A85izaeav8Ri:Oe:A85iwkavc:Wlf8Kjjjjba5crGk:ediiue98eu8Jjjjjbcz9Rgd8Kjjjjbdndnab:8gicFFFFrGglc;A:F:K;Ul0mbaeab:7gvav9e:d;i;j9T8W9F;KZ:I9ebbbbbbUJ:G9ebbbbbbU;d:Ggv9ebbb9q;7h;5:;:I:Gav9e9J9I8A9H:0z9r:::I:G85ibav;8dhlxekdnalcjjj;8r6mbaeabab:t:785ibcbhlxekadalalcL4c;Q9:fgocLt9R:::785iwadcwfadaocecbz:kjjjbhlad8Ribhvdnaicu9kmbaeav:A85ibcbal9Rhlxekaeav85ibkadczf8Kjjjjbalk;piiiue99e988Jjjjjbcz9Rge8Kjjjjbdndnab:8gdcFFFFrGgic;A:F:K;6i0mbJbbjZhlaicjjj;mi6meab:7z1jjjbhlxekdnaic;r:N;T:dl0mbdnaic;K:x;Bjl6mb9eKR9e9u;7hDn9eKR9e9u;7hD;aadcb9iEab:7:Gz1jjjb:mhlxdkab:7hvdnadcu9kmbav9eKR9e9u;7h;5Z:Gz:jjjjbhlxdk9eKR9e9u;7h;5Zav:Hz:jjjjbhlxekdnaic;v;J1:hl0mbdnaic;G;B:;:fl6mb9eKR9e9u;7hYn9eKR9e9u;7hY;aadcb9iEab:7:Gz1jjjbhlxdkdnadcu9kmb9e;sh8Zu98;zO;aab:7:Hz:jjjjbhlxdkab:79e;sh8Zu98;zO;a:Gz:jjjjbhlxekdnaicjjj;8r6mbabab:thlxekabaecwfz:ljjjbhiae8RiwhvdndndndnaiciGPlbedibkavz1jjjbhlxikav:Az:jjjjbhlxdkavz1jjjb:mhlxekavz:jjjjbhlkaeczf8Kjjjjbalk:Uebdndnaecjw9imbab9ebbbbbb;Gu:IhbdnaecFs9pmbaec:b94fhexdkab9ebbbbbb;Gu:IhbaecpLaecpL6Ec:c9Wfhexekaec:b949kmbab9ebbbbbb9Gi:Ihbdnaec:49W9nmbaec;jrfhexekab9ebbbbbb9Gi:Ihbaec;W9Oaec;W9O0EcMsfhekabaecFrf:T9c80:g:;:Ikk;mQdbcj:Gdk:WQebbbdbbbbbbbebbbibbblbbblbbbobbb:d;5:Ib9e9o9Ub;88PXb;r9x8Nb;D80;1b9I;B;ab88:z:vbc:qJb9J9r;:b:7;E:Rb:39H;fb869U8Kb;s9n9cb6o;GbD;Q8Ub3M;rb;R5;:b8P:X3b;O8::Nb;181:cb9e:78Ub:C;P:eb:08M9Wbc9:9Fb;w:r85b9t:d85b:C;085b:l9F:eby;5:9b;48F87b;EF:xbs:yvbH8V;Vbq9A:lb9T8F9Tb;p9:BbD;l8NbS9p:3b:E9MZbR;Q9Fb:68N91b;L;R;hb8997;Xb;385rbM9s:kb;79R;Qb8F:X9Fbw9D:nb8Wi9wb97;8Sb;W:R9Rba:8;pbB;0:Ab;J:P5b9E9H:rbwE;Mb:f:zWb:GC9Fb:nn9Obj;yFb8N79nboo8Xb;k9wXb;j:O7b97;I9Gb9R:m;abY;e9hb;n9N;dbD;O;Cb9z:dIb:l4;eb:M3:wb9e:V;DbY9x;rb:L8:vbvrFb8Z9:Zb;c8Y;Ob:y9p;Eb:7998Yb8M89;db8E9R;Vb:F;49Eb818F86bu;Y;kb;X:h5b98:qhbf8K98b;v9U;6b8WR93bX87Jb:1C;gb;dY:Db:T;e;cb8S9ncbxb9Db:g99Sb;JGRb:B;g:Ab8Z9Ibb:0;s98b:0:N:xb839v;vb;x8:;2b:JzKb9n4;8b9K:DIb9W;x:Rb9J98;4b96:W9xbLX;Nb;a69wb87;w;zb:N:eUb8K8J;lb;w:k93b9A9u8Jbb8F:5b;XqEbY;o;Fb:F8XFb9M8Efb:z9x9Hb:S;79hb9:u;ybgW:3b8Y;O:jb;M:;9Gb;V;e;nb2BDb9DZ;ubQ;E;xb9y87;Eb;E:BMb;sgyby:g;Ob;I9y9nb;g;k8Ybw;JQb;G99;lbL;a9qb;Z5:NbK;G9Bb8UA80b:dO9Ib:d9ieb;1:o9Bb:T:Wub8E;P;Yb9i9kJbz9N;tb:Q;D;yb:U9F9cbf9H;obqy:Kb;t:z:0bo:M;Yb9C93ub:J;c:db9H881b:k794b:V:m9Ab9V;x:9bR:M9Jb;0:;;lb:n:b;Vb8M;b9Nb9v;kTb;k;zBby:O;sb;c9H:nbO;j93bl8MCbOS:Bb;e9z;eb;i;f9eb9n:Y:rbbL;Zb;uJ:Tb8P6;Lbp;vzbb::;8b8EN;mb9W;o;UbA8:;1b;S;Xjb:Z;N;db;h;4yb:tvNb;bG8:b8UD:ZbkT;Zb1O:Cb:Ra97b8U:1:Fb9hM;cb978Y8Vbx9v9TbV:N:qb9R;N8Fb8X;l:wb95Q9kbc95;Ib;0;F:jb;ON:xb;I;M:eb:z8X:xb1;T9Rb9F9FBb:7pPb9i:A:0b9N:K2bGV9cb:n9D8Yb:FX:4b:8;LDb:n8X8Lb;3t85b8Wv3bmxeb0w9Ob8S;U9yb9h:Q:qbt;Ndb:9;w8Kb;399:Mb9U9iVb:FQ;Vb:oN:Mb:0:r;2b;r9t9rb;pq;Yba:y8Zb;109:b:Y9J9Ob;D8:9Fbn9Dib:f:jub9v9s8Pb839K;ab9T;yzb8Y9i8Yb9B9m91b9oG;ubT9u9UbkD;bbI;19PbC9M;vb8Nr:Db9Dl9qb:087;Bb;Q4;fb:h;5Lb69R99b58N:6b:w9P8Pb;g;m:Sb:TC9ub:q;Ifb1;z:jb8SV9qbl:K::b93rNb;Z8W9Wbb;88Nb;QG:Ob9M;c6b9K;G89b:x;D:db:JZ:xbJNpbm:g:mb8Xc;EbM85:Db;D9W:mbL:3;Nbw;F87bX838Rb9Cj:Gb9Aj:tbzHMbs;O;yb2j:Vb;BF0bU:qsb9zK4b9I:LXb9H;l:7b;h:j:5bzn:9b;s;Ylb6918Nb;R:2;2b;Bg:7bqC:Qb:j8M8Vb9K:d4bD878ZbPN8Ab9r86:Qb5:J;cb:V;T:Ub9C8MOb9T;c9nbR96:Cb;a9w:xbiZ:dbD;W;2b8Rn:mb9T8X:zb85:0rbxaXb;y;d9Bb;1M;eb;g:T0b9o;k:Lb:N83;nb;M:PBb:RMNb;D9c9ObY9J;Eb4:m;Vb9O:l9sb;8;B83b:U:H:Rb;FX8Xbb:U:Hbx;7;Ab9K9n9Mb;Tv:3b8PW8Wb9x9w:;b9hF86bf;5:5b91::;Zby:t;Fb:Rj8Wb9M:m;2bl;lXb;6gob;z;K5b89:Z:Kb9xE:pbB;nDb9o9c;PbA:::Kb8Z8J:1b;W:Q8Ab9pW:Ob;s;b:LbkZsb9B94;nb8J;54b97:llb:jLVb;g:M9tb9V9U;Ib;V;Rbb:B9k9yb;e;A:3b:Q9M:6b4;p;pb;rd5b:X;XRb:m:z;bb;d:T93b:g9i;Ab;39D:Gb;gj;0b:S;W8Vb;D;S:AbZ9C:8b;q;E9Tb:q;h8FbI;B:2b:J8L86bb:V:Ab:T9t:tb:29xlb8PR:0b0j9:b;Ar:Nb4:QPb979z:HbQOIb;C:3Rb;6;Lpb:j;B;:b:j::pb;K42bo:P;8b8:j9Wb:f9UXbp:hFby8:rb9H9N8ZbIK:gb9n:9;Qb:Z;N:Vb:p9T9Ub:v9N85b8X:;9Bb:e;x9ib8W;FQb;hRJb8L9H81b;j9W;ob8W;l:4b:;2pb:Kb:Ibv2;Kb9A;D:Gbh9V9hb9IO;sb:59C:eb9W9H6b9R9w;Gb:z9seb9q9v83b8E;v:3b8Z;X;ebA9U9Fb9D8W;Kb:f8U:Pb5:Y;db:H8YBbw:3:Kb;Q:X;ubQ;3hb:p9P;Kb8NF93bxijb:nnRb9p;n:Gba:L:zb:Z:I;tb8V9Dqb:0;59cbH;A;lb99::;qb:B;B;bb:RL:9b;k:I:bbwf9Cb8U9vLb8Nb9vbuC;Wb;Hr:gbCk9Kb:wc:nb:h::;Eb;ApIb9R8L:2b97:j80bv;Z;:b:5:;:Eb9Of9pb9kI:Ob9p;e9AbR;4:8b;x9A:yb;0;h:vbm9n:nba86:Mb:K9x9FbCZ:XbjU:vb;maebG;D:gb;j;E:2b:;9G;1b9nWHber9Rb:m:W:Sb:Y;a;qb9r9v9ib8E;7Pb:vV;db:Jo87b;an81bo;C97b;GT;mb9o8P;6b;w;k;ib;O;Zcb989K;Eb:B9K;yb;z::8Xb:K:x;db939y;ub9P;J;fb;W;AAb:68688bSKSb9v919Fb;s:9;1b9UM;gb:S8U9DbP9e;Tb38:9cb9H;e:hb8Pp;Pb;N;w;Zbg98;kb9V:r81bw;G;fbF;x:nb9Uf;Ib:Wp;gb:tw;bb989Dtb9R:T:Yb;n9U:Db8:V97b;gHfb;3;p:Pb8P7;Fb:1;j:6b:3b9rb;I:Ymbt:68Kb;L999Gbt;y:kbmX8Sb:bKxb9:9MNbe8PQb:F964bpp::b9wT;Vb;z9:Bb;S;zAb:l:6:5b;e:x;8b8X:O8Nb;X9U;dbN;fBb;y:O9wb:0:O:1b;p;mPbO:jRb9V9x80b8S9w:jb:z;o;Jb;wa:5b9R9E:Qb8:I:CbH9F;mbpk9kb;H;0;7b:o879Tb;I:g8Sb;P;u:eb;8:0:Pb;V;U;rb8U81;jb8V859HbUh9ebE;z;ib:b;8qb;79kfb8V3;yb9t:0:eb9o:z:mb9ug;mbI9v;Cb;a;g;wbkY:wb8A9W:4b9P:v9Kb8M9A9GbZ9s;UbuHsb;0:1Hb;8;l;1b80:8Rb80:8;Ub;O9D;mb;D9E9Gb9N:o:BbM8Z;Vb;jL:4b9H9y:Bb;H9x:8b9r:d;gb;y8:zb;DG9ibR3;Db:VK:Hbh8SSb9z;Z;xb;z96:yb:E9u;ab9p:g;6b9wo;8b;L95:Ub:jgBbU:Tgb9N:t;Cb9v;O:Qb:c8MUb;k;N:Bb9rm:Kb:z8Z:Xb:P;xPb9Pv9ibW:Y;Wbu1:Nb19m:xb;5;rBbhM:Zb97:c9kb:y;phbn:F;Cb;C9h9vb;Ht86b9N;R9cb;::D;Fb9E;u9Fb979N:Kb:6:S96b9v;2:Ib8R18Jbc:69vb9z9UwbhI:gb859h:db:j;J;Mb;L:E;ub6;7nbF9w;Pb3s;kb;f9z:kbN;68Rb;t;b;fbs;f;pb;B9A:Ub9h;f:gb:fJ9Ibh:g87b8S95Nbz9H:hbI9m97bj8S8AbJ:;Ob18M:qb9488:jb:O;e;Kb;L;B97b;e86;cb8M;0;Qb;39N:kbmM:;bW:J8Rb89:t:Xb:998kb:K9r;Cb8N;D9Jb9P;H;Db:ANYb:O8P:vb9O;oybD;T:0b9e:Fab9o:y;kb9W:c9Jb9:988Jbs:58Yb:N;1:obC9w;Nbh;Xwb:1:DIb9V9:9nb:LY9rb:1;5:Rb:c;F;wb:w;D9HbQBdb;e86:Fb:d:I:HbV;T9Tb85:n96b:c:4:Pb9R8Y9CbS8N9Bbb80;Tb;sb93b;8;09vbe9z9nb;GGjbbbbbbbbbbbbn;7h;5ZbbbbR9et8:bbbj:yS;488bbb9G9r;m9487bbbj:dE;W85bbbna8L96Ubbbjg:c;JBbbbb5;Z9P81bc:W:2dkxebbbdbbbn:Bbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,a=WebAssembly.instantiate(i(b),{}).then(function(d){t=d.instance,t.exports.__wasm_call_ctors()});function i(d){for(var y=new Uint8Array(d.length),M=0;M<d.length;++M){var g=d.charCodeAt(M);y[M]=g>96?g-97:g>64?g-39:g+4}for(var v=0,M=0;M<d.length;++M)y[v++]=y[M]<60?e[y[M]]:(y[M]-60)*64+y[++M];return y.buffer.slice(0,v)}function n(d){if(!d)throw new Error("Assertion failed")}function s(d){return new Uint8Array(d.buffer,d.byteOffset,d.byteLength)}function c(d,y,M,g,v,p,w,_,E,P){var l=t.exports.sbrk,x=l(y*16),A=d?l(d.byteLength):0,T=l(M.byteLength),D=l(p.byteLength),B=l(_.byteLength),H=new Uint8Array(t.exports.memory.buffer);d&&H.set(s(d),A),H.set(s(M),T),H.set(s(p),D),H.set(s(_),B),t.exports.meshopt_generateTangents(x,A,y,T,g,v*4,D,w*4,B,E*4,P),H=new Uint8Array(t.exports.memory.buffer);var Y=new Float32Array(H.buffer,x,y*4).slice();return l(x-l(0)),Y}function u(d,y,M,g,v,p,w){var _=t.exports.sbrk,E=_(y*12),P=d?_(d.byteLength):0,l=_(M.byteLength),x=new Uint8Array(t.exports.memory.buffer);d&&x.set(s(d),P),x.set(s(M),l),t.exports.meshopt_generateNormals(E,P,y,l,g,v*4,p,w),x=new Uint8Array(t.exports.memory.buffer);var A=new Float32Array(x.buffer,E,y*3).slice();return _(E-_(0)),A}var h={Compatible:1,ZeroFallback:2};return{ready:a,supported:!0,generateTangents:function(d,y,M,g,v,p,w,_){n(d===null||d instanceof Uint32Array||d instanceof Int32Array||d instanceof Uint16Array||d instanceof Int16Array),n(d===null||d.length%3==0),n(y instanceof Float32Array),n(y.length%M==0),n(M>=3),n(g instanceof Float32Array),n(g.length%v==0),n(v>=3),n(p instanceof Float32Array),n(p.length%w==0),n(w>=2),n(y.length/M==g.length/v),n(y.length/M==p.length/w),n(d!==null||y.length/M%3==0);for(var E=0,P=0;P<(_?_.length:0);++P)n(_[P]in h),E|=h[_[P]];var l=y.length/M,x=d?d.length:l,A=d===null||d.BYTES_PER_ELEMENT==4?d:new Uint32Array(d);return c(A,x,y,l,M,g,v,p,w,E)},generateNormals:function(d,y,M,g,v){n(d===null||d instanceof Uint32Array||d instanceof Int32Array||d instanceof Uint16Array||d instanceof Int16Array),n(d===null||d.length%3==0),n(y instanceof Float32Array),n(y.length%M==0),n(M>=3),n(d!==null||y.length/M%3==0),n(g>=0&&g<=Math.PI),v=v||0;var p=y.length/M,w=d?d.length:p,_=d===null||d.BYTES_PER_ELEMENT==4?d:new Uint32Array(d);return u(_,w,y,p,M,g,v)}}})();var vn=b=>document.querySelector(b),yn=vn("canvas"),Ma=new URLSearchParams(location.search),ue=ce,Ue=$e,Vs=b=>new ue(b.x,b.y,b.z),Nt=Ge.clamp,vt=Ge.lerp,Ph=()=>new Promise(b=>requestAnimationFrame(b));function Hs(b){console.error(b),window.issue=String(b),vn("#intro").hidden=!1,vn("#status").textContent="\u52A0\u8F7D\u4E2D\u65AD \xB7 "+String(b).slice(0,450),Cc=!0}var Cc=!1,Nh={};async function cp(){let b=Hl();if(!navigator.gpu)throw Error("\u8BF7\u5728\u652F\u6301 WebGPU \u7684 Edge \u6216 Chrome \u4E2D\u901A\u8FC7\u672C\u5730\u542F\u52A8\u5668\u6216 HTTPS \u6253\u5F00");let e=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(!e?.features.has("texture-compression-bc"))throw Error("\u5F53\u524D\u663E\u5361\u6216\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 BC \u538B\u7F29\u7EB9\u7406\uFF0C\u8BF7\u5728\u684C\u9762\u7AEF\u542F\u7528\u786C\u4EF6\u52A0\u901F");let t=await e.requestDevice({requiredFeatures:["texture-compression-bc"]});t.onuncapturederror=r=>{Cc||Hs(r.error.message)},t.lost.then(r=>Hs(r.message));let a=t.queue,i=GPUBufferUsage,n=GPUTextureUsage,s=GPUShaderStage,c=yn.getContext("webgpu"),u=navigator.gpu.getPreferredCanvasFormat();c.configure({device:t,format:u,alphaMode:"opaque"});let h=(r,o,m)=>{let f=t.createBuffer({size:r,usage:o|i.COPY_DST});return m&&a.writeBuffer(f,0,m),f},d=(r,o,m,f=n.TEXTURE_BINDING|n.RENDER_ATTACHMENT)=>t.createTexture({size:[r,o],format:m,usage:f}),y={magFilter:"linear",minFilter:"linear",mipmapFilter:"linear"},M=t.createSampler({...y,addressModeU:"repeat",addressModeV:"repeat",maxAnisotropy:8}),g=t.createSampler(y),v=t.createSampler({...y,compare:"less-equal"}),p=(r,...o)=>t.createBindGroup({layout:r,entries:o.map((m,f)=>({binding:f,resource:m instanceof GPUBuffer?{buffer:m}:m instanceof GPUTexture?m.createView():m}))}),w=(...r)=>t.createBindGroupLayout({entries:r.map((o,m)=>({binding:m,visibility:o==="vz"||o==="vf"?3:o[0]=="v"?s.VERTEX:o[0]=="c"?s.COMPUTE:o=="u"?3:s.FRAGMENT,...o=="u"||o=="cu"?{buffer:{type:"uniform"}}:o=="v"?{buffer:{type:"read-only-storage"}}:o=="s"||o=="d"?{sampler:{type:o=="s"?"filtering":"comparison"}}:o=="c"?{storageTexture:{access:"write-only",format:"rgba16float",viewDimension:"3d"}}:{texture:{sampleType:o.endsWith("z")?"depth":"float",viewDimension:o=="layers"?"2d-array":o=="3"?"3d":o=="probes"?"cube-array":"2d"}}}))}),_=w("u","v","s","t","t","t","t","t","layers","layers"),E=w("u","t","t","t","t"),P=w("u","t"),l=w("z","d","t","3","s"),x=w("z","d","t","3","s","probes","t","u"),A=w("t","z","v","vf"),T=w("u","s","t","vz","t","t","u","t","t","z","u","t","3"),D=w("cu","c","cz","cz","ct","ct"),B=(...r)=>t.createPipelineLayout({bindGroupLayouts:r});async function H(r){for(let o=0;;o++)try{let m=await fetch(r,{cache:o?"reload":"default"});if(!m.ok)throw Error("\u8D44\u6E90 "+r+" "+m.status);return m}catch(m){if(o>=2)throw m;await new Promise(f=>setTimeout(f,450*2**o))}}let Y=await Promise.all(["valley","light","post"].map(async r=>{let o=t.createShaderModule({code:await(await H(r+".wgsl")).text()}),f=(await o.getCompilationInfo()).messages.filter(R=>R.type==="error");if(f.length)throw Error(r+f.map(R=>R.lineNum+": "+R.message).join(`
`));return o})),[le,Q,$]=Y,ne="rgba16float",te="depth32float",q=[{arrayStride:20,attributes:["unorm16x4","snorm8x4","float16x2","unorm8x4"].map((r,o)=>({format:r,shaderLocation:o,offset:[0,8,12,16][o]}))},{stepMode:"instance",arrayStride:4,attributes:[{format:"uint32",offset:0,shaderLocation:4}]}],ye=(r,o,m=!1,f=!1)=>t.createRenderPipelineAsync({layout:B(...o),vertex:{module:le,entryPoint:r==="river"?"vsWater":"vs",constants:f||m||r==="flux"?{rigid:1}:{},buffers:q},fragment:{module:le,entryPoint:r,constants:m?{terrain:1}:{},targets:r==="shade"?[]:[{format:r==="flux"?"rgba8unorm":ne}]},depthStencil:{format:te,depthWriteEnabled:!0,depthCompare:"less",depthBias:r==="shade"||r==="flux"?3:0,depthBiasSlopeScale:r==="shade"||r==="flux"?1.25:0}}),Ee=(r,...o)=>t.createRenderPipelineAsync({layout:B(T),vertex:{module:$,entryPoint:"screen"},fragment:{module:$,entryPoint:r,targets:o.map(m=>({format:m}))}}),Pe=t.createShaderModule({code:`
 @group(0) @binding(0) var<uniform> vp:mat4x4f;
 @vertex fn check(@builtin(vertex_index) i:u32)->@builtin(position)vec4f{
  return vp*vec4f(select(29.69,51.96,(i&1u)>0u),-3.26,select(40.7,184.9,i>1u),1);
 }`}),We=t.createRenderPipeline({layout:"auto",vertex:{module:Pe,entryPoint:"check"},primitive:{topology:"triangle-strip"},depthStencil:{format:te,depthWriteEnabled:!1,depthCompare:"less-equal"}}),[se,Le,Ae,Be,Mt,St,Ve,At,Qe,ta,Mn,xe,bt]=await Promise.all([ye("solid",[_,E,x]),ye("mirrored",[_,E,x]),ye("flux",[_,E]),ye("fs",[_,E,x]),ye("shade",[_,E]),ye("river",[_,P,l,A]),Ee("bright",ne),Ee("grade",u,ne),Ee("transport",ne,ne),ye("solid",[_,E,x],!0),Ee("diffuseGlow",ne),t.createComputePipelineAsync({layout:B(D),compute:{module:Q,entryPoint:"lamps"}}),ye("solid",[_,E,x],!1,!0)]),we=await t.createRenderPipelineAsync({layout:B(T),vertex:{module:$,entryPoint:"haloVs"},primitive:{topology:"triangle-strip"},fragment:{module:$,entryPoint:"haloFs",targets:[{format:ne,blend:{color:{srcFactor:"one",dstFactor:"one",operation:"add"},alpha:{srcFactor:"zero",dstFactor:"one",operation:"add"}}}]}}),be=await(await H("data/valley.json")).json();window.assets=be,await Ci.ready;let nt=vn("#status"),ot=vn("#bar"),zt=0;async function qe(r){let o=new Uint8Array(await(await H("data/"+r+".bin")).arrayBuffer());return zt+=o.length,nt.textContent="\u8F7D\u5165\u677E\u6EAA\u3000"+(zt/1e6).toFixed(0)+" / 696 MB",ot.value=Math.min(.99,zt/696e6),o}async function Te(r,o){let m=0;await Promise.all(Array.from({length:6},async()=>{for(;m<r.length;)await o(r[m++])}))}let Dt=[],Xe=be.meshes,[la,ki,Jn]=await Promise.all(["pose","rig","ground"].map(qe));be.clips.push({name:"leap",duration:1.2,count:36},{name:"runJump",duration:1.2,count:36});let _n=new Float16Array(Jn.buffer),Pi=[[13,18],[14,5,12,4]],Sr=Pi.map((r,o)=>t.createTexture({size:[2048,2048,r.length],format:o?"bc7-rgba-unorm":"bc1-rgba-unorm-srgb",mipLevelCount:12,usage:n.TEXTURE_BINDING|n.COPY_DST})),Ni=[];await Te([...be.textures.map((r,o)=>r.size?o:-1).filter(r=>r>=0),...Array.from({length:be.chunks},(r,o)=>-1-o)],async r=>{if(r<0){Ni[-1-r]=await qe("g"+(-1-r));return}let o=be.textures[r],m=await qe("t"+r),f=o.fmt==="RGBA32"?"rgba8unorm":o.fmt.startsWith("BC4")?"bc4-r-unorm":(o.fmt.startsWith("BC7")?"bc7-rgba-unorm":"bc1-rgba-unorm")+(o.fmt.endsWith("srgb")?"-srgb":""),R=o.w,N=o.h,I=0,V=Pi.findIndex(re=>re.includes(r)),z=V<0?0:Pi[V].indexOf(r),Z=V>=0?Sr[V]:Dt[r]=t.createTexture({size:[R,N],format:f,mipLevelCount:o.mips,usage:n.TEXTURE_BINDING|n.COPY_DST});V>=0&&(Dt[r]=Z.createView({dimension:"2d",baseArrayLayer:z,arrayLayerCount:1}));for(let re=0;re<o.mips;re++){if(f==="rgba8unorm"){a.writeTexture({texture:Z,mipLevel:re},m,{offset:I,bytesPerRow:4*R},[R,N]),I+=4*R*N,R=Math.max(1,R>>1),N=Math.max(1,N>>1);continue}let de=Math.ceil(R/4)*4,pe=Math.ceil(N/4)*4,S=de*(f.startsWith("bc7")?4:2);a.writeTexture({texture:Z,mipLevel:re,origin:[0,0,z]},m,{offset:I,bytesPerRow:S},[de,pe]),I+=pe/4*S,R=Math.max(1,R>>1),N=Math.max(1,N>>1)}}),nt.textContent="\u8FD8\u539F\u5C71\u6797\u4E0E\u57CE\u9619",await Ph();let Ar=be.scene.find(([r])=>Xe[r].name==="\u6EAA\u6D41 \xB7 \u9A6C\u53E3\u9C7C");if(Ar){let[r,o,m]=Ar;be.scene.push([r,o,m,...new Ue().makeTranslation(-1.31,.009,31.76).elements.slice(0,15)])}let Wa=Xe.length-1,ft=[],Kn=await(await H("data/guards.json")).json(),wn=r=>be.materials.push({kind:8,tint:{r:1,g:1,b:1},tx:[r,-1,-1,-1]})-1;for(let r of Kn){r.raw=await qe("guard"+r.role),r.mats=[];for(let[o,m,f]of r.textures){let R=await qe(o),N=1+Math.log2(Math.max(m,f))|0,I=t.createTexture({size:[m,f],format:"rgba8unorm-srgb",mipLevelCount:N,usage:n.TEXTURE_BINDING|n.COPY_DST}),V=0;for(let z=0;z<N;z++)a.writeTexture({texture:I,mipLevel:z},R,{offset:V,bytesPerRow:m*4},[m,f]),V+=m*f*4,m=Math.max(1,m>>1),f=Math.max(1,f>>1);r.mats.push(wn(Dt.push(I)-1))}}for(let[r,o,m]of[[3,-1.6,78],[3,1.6,85],[3,47,108],[3,-4,147],[4,0,104],[2,10,96],[2,9,152]]){let f=Kn[r-2],R={role:r,x:(o-(r===2?2.91:0))*1.2,z:m*1.2,g:f,hp:r===4?528:r===2?112:145,pose:new Uint8Array(20*f.n),id:Xe.length,idx:be.scene.length};R.max=R.hp,ft.push(R);let N=(f.parts[0]+f.parts[1])*4;for(let I=0;I<f.n;I++)R.pose.set(f.raw.subarray(N+I*4,N+I*4+4),I*20+12);Xe.push({name:"\u5B88\u519B"+r,guard:R,count:f.n,parts:f.parts,lo:[-6,-6,-6],size:[12,12,12]}),be.scene.push([R.id,f.mats,0,...new Ue().elements.slice(0,15)])}let Er=Xe.length,Sn={name:"\u5288\u88C2\u6811\u6869",count:37,parts:[108],lo:[-.5,0,-.5],size:[1,1,1]};Xe.push(Sn);let ha=new Set,Yn=new Set,Na=[],k=new Map;for(let[r,o]of be.scene.entries()){let m=Xe[o[0]];if(!/^(spruce1|tip39[01])$/.test(m.name))continue;let[f,R,N]=o.slice(-3);if(Math.abs(f)>88||N<5||N>223)continue;let I=Math.hypot(o[7],o[8],o[9])*m.size[1],V=f+"_"+N;k.has(V)||k.set(V,{p:new ue(f,R,N),height:I,parts:[]});let z=k.get(V);z.height=Math.max(z.height,I),z.parts.push({i:r,m,mat:new Ue().fromArray([...o.slice(3),1])})}for(let r of k.values())r.height<.74||r.height>7.6||(r.hp=r.max=r.height<1.7?1:r.height<3.75?2:4,r.stump=be.scene.length,r.age=-1,r.shake=0,r.diameter=Nt(r.height*.047,.069,.31),Na.push(r),be.scene.push([Er,[20],0,...new Ue().makeTranslation(r.p.x,r.p.y,r.p.z).elements.slice(0,15)]));function U(r,o){let m=new DataView(r.buffer),f=new Uint32Array(o.buffer),R=0,N=(I,V,z,Z,re,de,pe,S,C)=>{[V,z,Z].forEach((j,G)=>m.setUint16(I*20+2*G,65535*Nt(j,0,1),!0)),[re,de,pe].forEach((j,G)=>m.setInt8(I*20+8+G,127*j)),new Float16Array(r.buffer,I*20+12,2).set([S,C]),m.setUint32(I*20+16,4294967295)};for(let I=0;I<12;I++){let V=I*Math.PI/6,z=Math.cos(V),Z=Math.sin(V),re=.88+.11*Math.sin(4.1*I);N(I,.5+.49*z,0,.5+.49*Z,z,0,Z,I/12,0),N(I+12,.5+.39*z,re,.5+.39*Z,z,0,Z,I/12,1),N(I+24,.5+.39*z,re,.5+.39*Z,0,1,0,.5+.39*z,.5+.39*Z);let de=(I+1)%12;f.set([I,I+12,de,de,I+12,de+12,36,de+24,I+24],R),R+=9}N(36,.5,.86,.5,0,1,0,.5,.5)}let O=0,F=0;for(let r of Xe)r.vert=O,r.ind=F,O+=r.count,F+=r.parts.reduce((o,m)=>o+m,0);let[X,ae]=await Promise.all([H("data/tiers.json").then(r=>r.json()),qe("tiers")]);for(let[r,o]of Object.entries(X))Xe[r].tier=o,o.base=F,F+=o.n;let[he,ge]=await Promise.all([H("data/focus.json").then(r=>r.json()),qe("focus")]),ie=0;for(let[r,o]of Object.entries(he))Xe[r].focus=o,o.base=ie,ie+=o.n;let fe=h(ie*4,i.INDEX),Me=h(O*20,i.VERTEX),Oe=h(F*4,i.INDEX);for(let r of Object.values(X)){let o=new Uint8Array(r.n*4);Ci.decodeIndexBuffer(o,r.n,4,ae.subarray(r.offset,r.offset+r.length)),a.writeBuffer(Oe,r.base*4,o)}for(let r of Object.values(he)){let o=new Uint8Array(r.n*4);Ci.decodeIndexBuffer(o,r.n,4,ge.subarray(r.offset,r.offset+r.length)),a.writeBuffer(fe,r.base*4,o)}let He=Array.from({length:72},()=>new va);function qa(r,o,m){let f=new Uint16Array(o.buffer),R=new Uint32Array(m.buffer),N=be.scene.find(Z=>Z[0]===Xe.indexOf(r)).slice(3),I=new Ue().fromArray([...N,1]),V=[];for(let Z=0;Z<r.count;Z++)V.push(new ue(r.lo[0]+r.size[0]*f[Z*10]/65535,r.lo[1],r.lo[2]+r.size[2]*f[Z*10+2]/65535).applyMatrix4(I));let z=Z=>Nt(Math.floor((Z.z-40.8)/2),0,71);for(let Z=0;Z<R.length;Z+=3){let re=V[R[Z]],de=V[R[Z+1]],pe=V[R[Z+2]];for(let S=Math.min(z(re),z(de),z(pe));S<=Math.max(z(re),z(de),z(pe));S++)He[S].expandByPoint(re).expandByPoint(de).expandByPoint(pe)}for(let Z of He)Z.expandByVector(new ue(.035,.21,.035))}let Zn=([r,o,m])=>Ni[r].subarray(o,o+m);function Tr(r,o,m){let f=be.scene.filter(S=>Xe[S[0]]===r);if(f.length!==1||r.parts.length!==1||r.tier)return;let R=new Ue().fromArray([...f[0].slice(3),1]),N=new Uint16Array(o.buffer),I=new Uint32Array(m.buffer),V=new Float32Array(r.count*3),z=new ue,Z=new Int32Array(r.count),re=new Map;for(let S=0;S<r.count;S++)z.fromArray(N,10*S),z.set(r.lo[0]+r.size[0]*z.x/65535,r.lo[1]+r.size[1]*z.y/65535,r.lo[2]+r.size[2]*z.z/65535).applyMatrix4(R),z.toArray(V,S*3),Z[S]=Math.floor(z.x/10)+Math.floor(z.z/10)*1024;for(let S=0;S<I.length;S+=3){let C=Z[I[S]],j=re.get(C);j||re.set(C,j={key:C,n:0,box:new va}),j.n+=3;for(let G=S;G<S+3;G++)j.box.expandByPoint(z.fromArray(V,I[G]*3))}r.tiles=Array.from(re.values()).sort((S,C)=>S.key-C.key);let de=0;for(let S of r.tiles)S.box.expandByScalar(.023),S.start=S.next=de,de+=S.n;let pe=new Uint32Array(de);for(let S=0;S<I.length;S+=3){let C=re.get(Z[I[S]]);pe[C.next++]=I[S],pe[C.next++]=I[S+1],pe[C.next++]=I[S+2]}I.set(pe)}for(let r of Xe){let o=new Uint8Array(r.count*20),m=r.parts.reduce((R,N)=>R+N,0),f=new Uint8Array(m*4);r===Sn?U(o,f):r.guard?f.set(r.guard.g.raw.subarray(0,f.length)):(Ci.decodeVertexBuffer(o,r.count,20,Zn(r.v)),Ci.decodeIndexBuffer(f,m,4,Zn(r.i))),(r.name==="Ravines46"||r.name.startsWith("Seated39_"))&&Tr(r,o,f),r.name==="Creek"&&qa(r,o,f),a.writeBuffer(Me,20*r.vert,o),a.writeBuffer(Oe,4*r.ind,f),r.count>2e5&&await Ph()}Ni.length=0;let Qn=await qe("banks"),An=Xe.find(r=>r.name==="Creek");if(Qn.length!==An.count*16)throw Error("\u6EAA\u6D41\u6570\u636E\u4E0E\u7F51\u683C\u4E0D\u5339\u914D");let Dh=h(Qn.length,i.STORAGE,Qn),Fh=be.materials.map((r,o)=>{let m=r.tint,f=new Float32Array([m.r,m.g,m.b,o===21?5:r.name==="flagGold"?2:r.name==="flagJade"?3:r.name==="flagRed"?4:1,r.kind,+(r.tx[1]>=0),+(r.tx[3]>=0),o===76?An.vert:r.glow||0]);return o===76?p(P,h(32,i.UNIFORM,f),Dt[r.tx[0]]):p(E,h(32,i.UNIFORM,f),...r.tx.map(R=>Dt[R]||Dt[0]))}),Ws=new Map,da=new Float32Array((be.scene.length+1)*28);function $n(r,o,m){let f=new ke().getNormalMatrix(o).elements,R=o.clone().multiply(new Ue().makeTranslation(...m.lo)).scale(new ue(...m.size));da.set(R.elements,r*28);for(let N=0;N<3;N++)da.set(f.slice(N*3,N*3+3),r*28+16+N*4)}let qs=be.scene.length;be.scene.push([Wa,[be.clips[0].material],0,...new Ue().elements.slice(0,15)]);for(let r=0;r<be.scene.length;r++){let[o,m,f,...R]=be.scene[r],N=Xe[o],I=o+"/"+m,V=Ws.get(I);V||(V={m:N,id:o,mats:m,ids:[],isWater:m[0]==76},Ws.set(I,V));let z=new Ue().fromArray([...R,1]);$n(r,z,N);let Z=new Ti(new ue(...N.lo).addScaledVector(new ue(...N.size),.5),Math.hypot(...N.size)*.5).applyMatrix4(z),re=new va(new ue(...N.lo),new ue(...N.lo).add(new ue(...N.size))).applyMatrix4(z).expandByScalar(.67),de=(N.tier?.error||0)*z.getMaxScaleOnAxis();/榫门|铜铰箱盖/.test(N.name)&&(re.expandByScalar(1.7),Z.radius+=1.7),N===Sn&&(re.expandByScalar(.6),Z.radius+=.6),m[0]===1&&(re.expandByScalar(4),Z.radius+=4),V.ids.push({i:r,sphere:Z,box:re,error:de,focusError:(N.focus?.error||0)*z.getMaxScaleOnAxis(),lod:!1,max:f==9?36:f==12?62:f==13?76:450})}let Xa=[...Ws.values()];for(let r of Xa){let o=new Map;for(let f of r.ids){let R=f.sphere.center,N=r.ids.length<36?0:Math.floor(R.x/14)*1e4+Math.floor(R.z/14),I=o.get(N);I||(I={bounds:new va,objs:[]},o.set(N,I)),I.objs.push(f),I.bounds.union(f.box)}r.batches=Array.from(o.values()),r.terrain=r.mats.length===1&&be.materials[r.mats[0]]?.kind===1,r.masked=r.mats.some(f=>[2,10,34].includes(be.materials[f]?.kind));let m=/劈裂树桩|spruce1|tip39|榫门|铜铰箱盖/.test(r.m.name)||!!r.m.guard||r.id===Wa;r.live=r.mats.map(f=>m||[2,24,35,14,51,10,47,8].includes(be.materials[f]?.kind)),r.dynamic=r.live.some(Boolean),r.fixed=r.live.includes(!1)}Xa.sort((r,o)=>Number(r.masked)-Number(o.masked)||Number(r.terrain)-Number(o.terrain)||Number(o.dynamic)-Number(r.dynamic)||r.mats[0]-o.mats[0]);let Lh=Xa.filter(r=>r.dynamic),Uh=Xa.filter(r=>r.fixed),Oh=Xa.filter(r=>r.isWater);for(let r of Xa){r.spruce=r.m.name==="spruce1";for(let o of r.batches)for(let m of o.objs){let f=m.sphere.center,R=m.sphere.radius;m.minX=f.x-R,m.maxX=f.x+R,m.minZ=f.z-R,m.maxZ=f.z+R}}let ei=h(da.byteLength,i.STORAGE,da),Di=t.createTexture({size:[160,48,320],format:ne,dimension:"3d",usage:n.TEXTURE_BINDING|n.STORAGE_BINDING}),En=[0,1,2,3,4].map(()=>h(2128,i.UNIFORM)),zh=En.map(r=>p(_,r,ei,M,Dt[6],Dt[2],Dt[10],Dt[1],Dt[16],...Sr)),kc=d(2048,2048,te),Pc=new Ue().set(1/128,0,0,0,0,0,1/128,-110/128,0,-1/160,0,.75,0,0,0,1),Rr=new Ue,Nc=!1,Ja=0,Dc=d(4096,4096,te,n.RENDER_ATTACHMENT|n.COPY_SRC),Tn=d(4096,4096,te,n.TEXTURE_BINDING|n.RENDER_ATTACHMENT|n.COPY_DST),Fc=r=>t.createTexture({size:[1280,720],mipLevelCount:r,format:ne,usage:n.RENDER_ATTACHMENT|n.TEXTURE_BINDING}),Xs=Fc(4),Js=Fc(3),Lc=d(1280,720,te),Ka=d(2,2,ne),Uc=t.createShaderModule({code:`
 @group(0) @binding(0) var s:sampler;
 @group(0) @binding(1) var img:texture_2d<f32>;
 @vertex fn quad(@builtin(vertex_index) i:u32)->@builtin(position) vec4f{
   return vec4f(vec2f(f32((i<<1u)&2u),f32(i&2u))*2.-1.,0.,1.);
 }
 @fragment fn box(@builtin(position) p:vec4f)->@location(0) vec4f{
   return textureSampleLevel(img,s,p.xy*2./vec2f(textureDimensions(img)),0.);
 }`}),Oc=await t.createRenderPipelineAsync({layout:"auto",vertex:{module:Uc,entryPoint:"quad"},fragment:{module:Uc,entryPoint:"box",targets:[{format:ne}]}}),Bh=[null,null,Xs,Js].map(r=>{if(!r)return null;let o=Array.from({length:r.mipLevelCount},(m,f)=>r.createView({baseMipLevel:f,mipLevelCount:1}));return o.slice(1).map((m,f)=>({view:m,source:p(Oc.getBindGroupLayout(0),g,o[f])}))});function zc(r,o){di(r,o);for(let{view:m,source:f}of Bh[o]){let R=r.beginRenderPass({colorAttachments:[{view:m,loadOp:"clear",clearValue:[0,0,0,1],storeOp:"store"}]});R.setPipeline(Oc),R.setBindGroup(0,f),R.draw(3),R.end()}}let Bc=d(4096,4096,"rgba8unorm"),jc=d(512,512,"rg8unorm",n.TEXTURE_BINDING|n.COPY_DST),Fi=new Uint8Array(512*512*2);for(let r of Xa)if(/^(fir\d|maple|spruce1|tip391)/.test(r.m.name))for(let o of r.ids){let m=o.sphere.center,f=o.box;if(f.max.y-f.min.y-1.34-(/spruce1|tip39/.test(r.m.name)?6:0)<2)continue;let N=Math.max(2,Math.min(16,(f.max.x-f.min.x+f.max.z-f.min.z-2.68-(/spruce1|tip39/.test(r.m.name)?12:0))*.56)),I=256+m.x*2,V=256-(m.z-110)*2;for(let z=Math.max(0,Math.floor(V-N));z<=Math.min(511,V+N);z++)for(let Z=Math.max(0,Math.floor(I-N));Z<=Math.min(511,I+N);Z++){let re=2*(z*512+Z),de=Math.max(0,1-((Z-I)**2+(z-V)**2)/(N*N));Fi[re]=Math.min(255,Fi[re]+de*de*185),de>0&&(Fi[re+1]=Math.max(Fi[re+1],Math.min(255,(f.max.y+8)*4)))}}a.writeTexture({texture:jc},Fi,{bytesPerRow:1024},[512,512]);let jh=p(D,En[0],Di,kc,Tn,Bc,jc),Ir=new Uint32Array(512);be.lamps.filter(r=>r.w>0).forEach(({x:r,z:o},m)=>{for(let f=0;f<64;f++){let R=1<<(m&31),N=4*f+(m>>5);Math.abs(r-(f*4-126))<6.13&&(Ir[N]|=R),Math.abs(o-(f*4-14))<6.13&&(Ir[256+N]|=R)}});let Gc=h(Ir.byteLength,i.UNIFORM,Ir),Vc=t.createTexture({size:[256,256,18],mipLevelCount:9,format:"rgba16float",usage:n.COPY_DST|n.TEXTURE_BINDING}),Ks=d(128,128,"rg16float",n.COPY_DST|n.TEXTURE_BINDING);{let r=await qe("transport"),o=0;for(let m=0;m<3;m++)for(let f=0;f<=8;f++){let R=256>>f;a.writeTexture({texture:Vc,mipLevel:f,origin:[0,0,6*m]},r,{offset:o,bytesPerRow:8*R,rowsPerImage:R},[R,R,6]),o+=48*R*R}if(r.length!==o+65536)throw Error("\u53CD\u5C04\u63A2\u9488\u4E0D\u5B8C\u6574");a.writeTexture({texture:Ks},r,{offset:o,bytesPerRow:512},[128,128])}let Hc=Vc.createView({dimension:"cube-array"}),Gh=p(l,Tn,v,Xs,Di,g),Vh=p(x,Tn,v,Js,Di,g,Hc,Ks,Gc),Hh=p(x,Tn,v,Ka,Di,g,Hc,Ks,Gc),Wc=await qe("field"),Wh=new Float16Array(Wc.buffer),Li=(r,o)=>{let m=Math.floor((r-29)/.09375),f=Math.floor((o-40.8)/.09375);return m>=0&&m<256&&f>=0&&f<1536&&Wh[(f*256+m)*4+3]>.008},Cr=await Wl(t,Wc,await(await H("surge.wgsl")).text(),g),qc,kr,Da,Ya,Pr,Nr,Dr,Xc,Fr,Lr,Ys,Ur,Jc,Kc,Et=0,Yc=h(64,i.UNIFORM),Zc=h(64,i.UNIFORM),Qc=new Ue,ut,st,Za=new Mr(62,16/9,.08,420),Or=new Ii(-41,41,41,-41,.1,212);Za.coordinateSystem=Or.coordinateSystem=ca;let qh=new Ue().makeScale(1,1,-1);function Zs(){if(st=yn.height=Number(vn("#res").value),ut=yn.width=Math.round(st*innerWidth/innerHeight),Ma.has("test")&&(ut=yn.width=2560),Za.aspect=ut/st,Za.updateProjectionMatrix(),Or.updateProjectionMatrix(),Da)for(let o of[Da,Ya,Pr,Nr,Dr,Fr,Lr,kr,...Ur])o.destroy();Da=d(ut,st,ne,n.TEXTURE_BINDING|n.RENDER_ATTACHMENT|n.COPY_SRC),Ya=d(ut,st,te,n.TEXTURE_BINDING|n.RENDER_ATTACHMENT|n.COPY_SRC),Pr=d(ut,st,ne,n.TEXTURE_BINDING|n.COPY_DST),Nr=d(ut>>3,st>>3,ne),Dr=d(ut>>2,st>>2,ne),Ur=[d(ut,st,ne),d(ut,st,ne)],kr=d(ut,st,te,n.TEXTURE_BINDING|n.COPY_DST),qc=Cr.height.map(o=>p(A,Pr,kr,Dh,o)),Fr=d(Math.ceil(ut/3),Math.ceil(st/3),ne),Lr=d(Math.ceil(ut/3),Math.ceil(st/3),ne);let r=(o,m,f,R)=>p(T,En[0],g,Da,Ya,o,m,Yc,f,R,Tn,Zc,Dt[163],Di);Ys=r(Ka,Ka,Ka,Ka),Xc=r(Nr,Ka,Ka,Ka),Kc=Ur.map(o=>r(Dr,o,Fr,Lr)),Et=0}Zs(),window.onresize=Zs,vn("#res").onchange=Zs;let $c=[0,1,2,3,4].map(()=>h(da.length*4/28*2+64,i.VERTEX)),zr=new Uint32Array(be.scene.length*2+16),Qa=new Xn,Rn=100,L=new ue(0,0,10.81),Re=new ue,Ft=new ue,Ui=new ue,Jt=new ue,Br=be.lamps.filter(r=>r.w>0).map(r=>Object.assign(Vs(r),{power:r.w})),$a=Array.from({length:6},()=>new Float32Array([0,0,-5,0])),In=0,Oi=0,Qs=new Float32Array([0,0,-5,0]);function el(r){let o=$r.foot(r).setY(0).clampLength(0,.402).applyAxisAngle(new ue(0,1,0),pt);return o.lengthSq()<.003&&o.set((r?1:-1)*.124,0,0),o}function jr(r){if(Ja<.09||L.y<-3.29||L.y-ct(L.x,L.z)>.205)return;let o=el(hl%2);$a[In].set([L.x+o.x,L.z+o.z,Ke,-r]),In=(In+1)%$a.length}function zi(r,o,m){Li(r,o)&&(Cr.add(r,o,m),$a[In].set([r,o,Ke,m]),In=(In+1)%$a.length)}let Wt=0,Cn=.292,Bi=7.1,pt=0,kn=14.25,Rt=0,Gr=1,lp=!1,Bt=-1,Ke=0,hp=0,Kt=0,_e=0,It=0,Ct=0,tl=0,en=4,Ie=9,ee=0,ti=0,Ye=0,mt=new Set,Xh=null,_a=new ue,dp=0;function ct(r,o){let m=Nt(r*4+440,0,879.99),f=Nt(o*4+100,0,1159.99),R=(m|0)+881*(f|0);return m%=1,f%=1,vt(vt(_n[R],_n[R+1],m),vt(_n[R+881],_n[R+882],m),f)}let Jh=await(await H("data/colliders.json")).json(),Vr=new Map,Pn=[],al=[],Kh=(r,o)=>Math.floor(r/5)+64*Math.floor(o/5);be.boxes.forEach((r,o)=>{let[m,f,R,N,I,V]=r,z=Jh[o];if(/^榫门/.test(z)||I<.46||N*V<.09||z==="\u53F0\u57FA"||/关外新阶/.test(z))return;let Z=/^(fir|maple|shelf|moss|worn|outcrop|叠石|岩根)/.test(z),re={x:m,z:R,bottom:f-I*.5,top:f+I*.5,rx:N*.48,rz:V*.48,round:Z};for(let de=Math.floor((m-N/2-.5)/5);de<=Math.floor((m+N/2+.5)/5);de++)for(let pe=Math.floor((R-V/2-.5)/5);pe<=Math.floor((R+V/2+.5)/5);pe++){let S=de+pe*64;Vr.has(S)||Vr.set(S,[]),Vr.get(S).push(re)}});function ai(r,o,m,f=.225,R=!1){for(let N of Vr.get(Kh(r,o))||[]){if(R?N.top<=m||N.bottom>=m:N.top<=m+.445||N.bottom>=m+1.85)continue;let I=Math.abs(r-N.x),V=Math.abs(o-N.z);if(!(I>=N.rx+f||V>=N.rz+f)&&!(N.round&&(I/(N.rx+f))**2+(V/(N.rz+f))**2>1))return!0}return Pn.some(N=>ol(N,r,o,m,N.f,f))}function ni(r,o,m=L.y){let f=ct(r,o);return Math.abs(r)>88||o<5||o>223||f-m>.59||ai(r,o,m)}function fa(r,o){let m=Math.ceil(Math.hypot(r.x-o.x,r.z-o.z)/.28);for(let f=1;f<m;f++){let R=f/m;if(ai(vt(r.x,o.x,R),vt(r.z,o.z,R),vt(r.y,o.y,R)+1,.032,!0))return!0}return!1}function ji(r,o){let m=Math.max(1,Math.ceil(Math.hypot(r,o)/.16));r/=m,o/=m;for(let f=0;f<m;f++)ni(L.x+r,L.z)||(L.x+=r),ni(L.x,L.z+o)||(L.z+=o)}let $s=!1,nl=0,Gi=0;function Yh(r,o){for(let m=5;m<7;m++)if(Math.abs(r-ft[m].x)<1.7&&Math.abs(o-ft[m].z)<2.12)return 3.228;return-100}let eo=new ue,Vi=!1;function il(){if(!(Ct>.03)){if(!ai(L.x,L.z,L.y)){eo.copy(L),Vi=!0;return}for(let r=1;r<=21;r++)for(let o=0;o<16;o++){let m=o*2.39996,f=L.x+Math.cos(m)*r*.11,R=L.z+Math.sin(m)*r*.11,N=ct(f,R);if(Math.abs(N-L.y)<.68&&!ni(f,R,N)){L.set(f,N+.036,R),eo.copy(L),Vi=!0;return}}Vi&&L.copy(eo)}}let Hi=[[-4,24],[-49,77],[52,82],[4,99],[-9,147]].map(([r,o])=>new ue(r*1.2,ct(r*1.2,o*1.2),o*1.2)),to=[[0,180],[60,133]].map(([r,o])=>new ue(r*1.2,ct(r*1.2,o*1.2),o*1.2)),Wi=new Set,Fa=120,tn=0,Nn=0,ua=!1,ba=0,wa=9,ii=!1,ri=[],Dn=[],Sa=new Float32Array(12),rl={7:1.05,9:4.8,10:1.55,11:5},fp=[],ao=!1,qi=-1,no=be.scene.map((r,o)=>({o:r,i:o,name:Xe[r[0]].name})).filter(r=>["\u69AB\u95E8\u5DE6","\u69AB\u95E8\u53F3","\u94DC\u94F0\u7BB1\u76D6"].includes(r.name));for(let r of no)r.mat=new Ue().fromArray([...r.o.slice(3),1]),r.p=new ue().setFromMatrixPosition(r.mat),r.sign=r.name==="\u69AB\u95E8\u5DE6"?-1:1,r.name==="\u94DC\u94F0\u7BB1\u76D6"&&al.push({...r,index:Hi.findIndex(o=>Math.abs(o.x-r.p.x)<.1&&Math.abs(o.z-r.p.z)<1),f:0});for(let r of no.filter(o=>o.sign<0)){let o=no.find(m=>m.name==="\u69AB\u95E8\u53F3"&&m.p.distanceTo(r.p)<3);Pn.push({p:r.p.clone().lerp(o.p,.5),open:!1,f:0,pair:[r,o],name:r.p.x<0?"\u897F\u5761\u9A7F\u820D":r.p.x>40?"\u4E1C\u6EAA\u5BA2\u820D":"\u677E\u5CAD\u8D26\u623F"})}function sl(r,o){return r.sign*Ge.smoothstep(o,0,1)*1.815}function ol(r,o,m,f,R,N){if(Math.abs(o-r.p.x)>3||Math.abs(m-r.p.z)>3||f>r.p.y+3||f+1.7<r.p.y)return!1;for(let I of r.pair){let V=sl(I,R),z=I.mat.elements,Z=o-I.p.x,re=m-I.p.z,de=-I.sign*(z[0]*Math.cos(V)-z[8]*Math.sin(V))/1.2,pe=-I.sign*(z[2]*Math.cos(V)-z[10]*Math.sin(V))/1.2,S=Nt(Z*de+re*pe,0,1.36);if((Z-S*de)**2+(re-S*pe)**2<(N+.105)**2)return!0}return!1}function cl(r,o){$n(r.i,r.mat.clone().multiply(o),Xe[r.o[0]]),a.writeBuffer(ei,r.i*112,da,r.i*28,28)}function ll(r,o=!1){for(let m of Pn){o&&(m.open=!1);let f=o?0:Nt(m.f+(m.open?1:-1)*r*1.35,0,1);if(!(!o&&(m.f===f||ol(m,L.x,L.z,L.y,f,.227)))){m.f=f;for(let R of m.pair)cl(R,new Ue().makeRotationY(sl(R,f)))}}for(let m of al)!o&&(!Wi.has(m.index)||m.f===1)||(m.f=o?0:Math.min(1,m.f+r*1.7),cl(m,new Ue().makeRotationX(Ge.smoothstep(m.f,0,1)*1.82)))}let it=(r,o=1,m=1,f=0)=>{b.play(r,o,m,f),Ma.has("test")&&window.sfx&&window.sfx.push([window.index,r,o,m,f])},Hr=0,Aa=0,jt=-1,Wr=0,hl=0;function dl(){mt.clear(),qi=-1,Xh=null,_a.set(0,0,0),Aa=0,ii=!1}let gt=new ls,io=[233,219],qr=L.clone(),Xi=L.clone(),La=0,ro=!1,Ji="",so=0,Xr=0,an=0,Ki=!1,Fn=0,fl=0,lt=Vl({hero:L,guards:ft,ground:ct,chests:Hi,exits:to,loot:Wi,play:it,clear:dl,climate:gt,cmd:Jr,get:()=>({yaw:Wt,hp:Fa,charge:Un,cool:Sa,lock:Ye,action:ee,elapsed:Nn,finish:ua,observer:La,won:ro,ending:Ji,metres:so,peak:Xr,alarm:an,seen:Ki,faces:io,notice:tn,text:Ea("msg").textContent,near:jt,hold:Aa,door:Pn.find(r=>r.p.distanceTo(L)<2.7),stick:_a,airborne:ft.some(r=>r.hp>0&&r.lift>0),project(r,o,m){let f=new ue(r,o,m).applyMatrix4(ia);return f.z>0&&f.z<1?{x:(f.x+1)*.5,y:(1-f.y)*.5}:null}})});function Jr(r,o){switch(r){case"note":qt(o);break;case"reset":Yi(-1);break;case"exit":if(lt.page==="hall"){qt("\u5173\u95ED\u6D4F\u89C8\u5668\u6807\u7B7E\u9875\u5373\u53EF\u9000\u51FA");return}case"hall":Yi(-1),gt.reset(10.8,0,.086,.48),pt=183*Math.PI/180,lt.open("hall");break;case"start":lt.open(""),fl=Math.atan2(Math.sin(pt),Math.cos(pt)),Fn=.36;break;case"spin":pt=o==null?183*Math.PI/180:pt+o;break;case"observe":La=o,Et=0,dl();break;case"move":_a.set(o[0],0,o[1]);break;case"pan":Wt+=o[0]*.184*Math.PI/180,Cn=Nt(Cn+o[1]*.147*Math.PI/180,-78*Math.PI/180,56*Math.PI/180),Bt=-1;break;case"zoom":Bi=Nt(Bi+o*.0048,2.06,8.4),Bt=-1;break;case"sword":qi=o?Ke:-1;break;case"act":Qi(o);break;case"use":o?(ii=!0,mt.add("KeyE")):mt.delete("KeyE");break;case"recover":L.copy(qr),Ct=tl=Gi=0,Ye=0,_e=0,il(),Xi.copy(L),qt("\u5DF2\u8FD4\u56DE\u5B89\u5168\u4F4D\u7F6E");break}}function Zh(r){so+=Math.hypot(L.x-Xi.x,L.z-Xi.z),Xi.copy(L),!Ct&&Vi&&qr.distanceTo(L)>4.2&&!ai(L.x,L.z,L.y,.51)&&qr.copy(L),lt.record(),Ki=!1;for(let o=0;o<2;o++){io[o]=o?219+56*Math.sin(Nn*.51+2):233+52*Math.sin(Nn*.57);let m=o?10.8:12,f=o?182.4:115.2,R=L.x-m,N=L.z-f;ft[o+5].hp>0&&R*R+N*N<576&&Math.cos(Math.atan2(R,N)-io[o]*Math.PI/180)>.88295&&!fa(new ue(m,ct(m,f)+3.23,f),L)&&(Ki=!0)}if(an=Nt(an+r*(Ki?23:-15),0,100),Xr=Math.max(Xr,an),an>=100){an=41,qt("\u54E8\u5854\u793A\u8B66");for(let o of ft)o.role!==2&&o.hp>0&&o.pos.distanceTo(L)<24&&(o.memory=4,o.last.copy(L))}}function Qh(r){let o=Pn.find(I=>I.p.distanceTo(L)<2.7),m=Hi.findIndex((I,V)=>!Wi.has(V)&&I.distanceTo(L)<2.65),f=to.findIndex(I=>I.distanceTo(L)<2.94);if(f>=0&&(m=5+f),(jt!==m||wa<.14||Ye||Ct>0)&&(Aa=0),jt=m,o)return ii&&(o.open=!o.open,it(8,.75,o.open?.87:.74)),"E\u3000"+(o.open?"\u5173\u95E8":"\u5F00\u95E8")+"\u3000\xB7\u3000"+o.name;if(jt<0||ua)return"";let R=lt.reason(jt);if(R)return R;let N=lt.names[jt];if(mt.has("KeyE")&&!Ye&&!Ct&&wa>=.14?Aa+=r/(jt===5?4:jt===6?2:jt===3?1.38:.83):Aa=0,Aa>=1){if(Aa=0,it(8,1),jt<5){qt(lt.take(jt)),Fa=Math.min(120,Fa+25);let I=Hi[jt].clone();I.y+=.8,Gt(14,I,.57,.64,.65).ember=!0}else ro=ua=!0,Ji="\u643A\u5370\u5F52\u6765",qt("\u643A\u5370\u5F52\u6765\u3000\xB7\u3000\u4EF7\u503C "+lt.total()+"\u3000\xB7\u3000Enter \u518D\u6218",9999);return""}return"\u957F\u6309 E\u3000"+(jt<5?"\u5F00\u542F ":"\u64A4\u79BB \xB7 ")+N+(Aa?"\u3000"+Math.round(Aa*100)+"%":"")}function qt(r,o=2){Ea("msg").textContent=r,tn=o}function Kr(r,o,m,f){let R=r.p,N=new ue(Math.cos(r.dir||0),0,-Math.sin(r.dir||0)),I=new Ue().makeTranslation(R.x,R.y+.24-m,R.z).multiply(new Ue().makeRotationAxis(N,o)).multiply(new Ue().makeTranslation(-R.x,-R.y-.24,-R.z));for(let z of r.parts)o?ha.add(z.i):ha.delete(z.i),$n(z.i,new Ue().multiplyMatrices(I,z.mat),z.m),a.writeBuffer(ei,z.i*112,da,z.i*28,28);f?Yn.add(r.stump):Yn.delete(r.stump);let V=r.diameter;$n(r.stump,new Ue().makeScale(V,.43,V).setPosition(R.x,f?R.y-.035:R.y-1.3,R.z),Sn),a.writeBuffer(ei,r.stump*112,da,r.stump*28,28)}function $h(){for(let r of Na)r.hp=r.max,r.age=-1,r.shake=0,Kr(r,0,0,!1)}function ed(){if([3,4,5,6,7,8,10,11].includes(ee))for(let r of Na){let o=r.p.clone().sub(L);if(!(r.age>=0||Math.abs(o.y)>1.2||o.length()>(ee===7?4.2:3.26)||o.normalize().dot(Ze)<(ee===7?.89:.41)||fa(L,r.p)))if(r.dir=_t+.18*Math.sin(r.p.x),r.shake=.36,r.hp-=ee===11?2:1,r.hp<=0){r.age=0,r.shake=0,it(13,.97);let m=r.p.clone().addScaledVector(Zt(r.dir),r.height*.78);r.tilt=Nt(Math.PI*.5-Math.atan2(ct(m.x,m.z)-r.p.y+.06,.78*r.height),.99,1.76)}else it(1,.61,1.31)}}function td(r){for(let o of Na)if(o.age>=0){let m=o.age;if(o.age+=r,m<.89&&o.age>=.89&&L.distanceTo(o.p)<15&&it(1,.57,.65),o.age>=24&&L.distanceTo(o.p)>4){o.age=-1,o.hp=o.max,Kr(o,0,0,!1);continue}if(m>5.2)continue;let f=Nt(o.age/.89,0,1);Kr(o,o.tilt*f*f-.08*Math.sin(Nt((o.age-.89)*14,0,Math.PI)),(o.height+1)*Ge.smoothstep(o.age,3.6,5.15),!0)}else o.shake>0&&(o.shake=Math.max(0,o.shake-r),Kr(o,.077*Math.sin((.36-o.shake)*18)*o.shake/.36,0,!1))}function ad(){Hr=0,Rn=100,Qs[2]=-5,$h();for(let r of $a)r[2]=-5;ll(0,!0),Vi=$s=!1,Gi=0,lt.reset(),Wr=0,jt=-1,Cr.reset(),Oi=0,co=0,rn=0,Sa.fill(0),ao=!1,qi=-1,ti=0,wa=9,et=kt=null,si=aa=Un=Yr=nn=ee=0,$i=na=-1,sn.length=Yt.length=0,Fa=120,Nn=0,ua=!1,Wi.clear(),ba=0,tn=0,wa=9,ri.length=Dn.length=0;for(let r of ft)r.pos=new ue(r.x,ct(r.x,r.z)+(r.role===2?3.228:0),r.z),r.home=r.pos.clone(),r.last=r.pos.clone(),r.heading=new ue(0,0,-1),r.retreat=!1,r.recoil=0,r.memory=0,r.order=null,r.delay=0,r.wrath=!1,r.lift=r.flash=r.up=0,r.hardHit=-5,r.prior=-1,r.transition=null,r.push=null,r.yaw=Math.PI,r.hp=r.max,r.phase=0,r.age=0,r.wait=.62,r.taken=!1,r.hit=!1,r.label||(r.label=document.createElement("div"),r.label.className="enemy",Ea("hud").append(r.label)),r.label.hidden=!0}function oo(r){wa<.56||Ie<.42&&ee===11||(it(1,.86,.7),Fa=Math.max(0,Fa-r),wa=0,aa=.66,Fa||(ua=!0,Ji="\u5012\u5730",qt("\u5012\u5730\u3000\xB7\u3000\u6309 Enter \u91CD\u8FD4\u9A7F\u9053",9999)))}function ul(r,o,m,f){let R=o.clone().sub(r.pos).setY(0);if(R.lengthSq()<.06)return!1;R.normalize();let N=Math.min(.26,m*f),I=-1/0,V;for(let Z of[0,.56,-.56,1.19,-1.19,1.66,-1.66]){let re=R.clone().applyAxisAngle(new ue(0,1,0),Z),de=r.pos.clone().addScaledVector(re,N);if(ni(de.x,de.z,r.pos.y))continue;let pe=r.pos.clone().addScaledVector(re,.64),S=R.dot(re)+.13*re.dot(r.heading)-(ni(pe.x,pe.z,r.pos.y)?1.35:0);for(let C of ft)C!==r&&C.hp>0&&(S-=Math.max(0,1.45-C.pos.distanceTo(pe))*1.46);if(S>I&&(I=S,V=re),S>1.08)break}if(!V)return!1;r.heading.copy(V),r.pos.addScaledVector(V,N),r.pos.y=ct(r.pos.x,r.pos.z);let z=Math.atan2(V.x,V.z)-r.yaw;return r.yaw+=Math.atan2(Math.sin(z),Math.cos(z))*(1-Math.exp(-f*13)),!0}function bl(r){if(fa(r.pos,L))return!1;let o=r.pos.clone().add(new ue(0,1,0)),m=new wr(o,L.clone().add(new ue(0,1,0)));return!ft.some(f=>f!==r&&f.hp>0&&m.closestPointToPoint(f.pos,!0,new ue).distanceTo(f.pos)<.67)}function nd(r,o,m,f){if(r.delay-=m,r.lift>0)return r.order=null,r.delay=2.1,!1;let R=r.hp<=r.max*.5;if(!r.order&&(r.delay<=0||R&&!r.wrath)&&r.wait<=0&&r.phase!==2&&r.pos.distanceTo(L)<(R?12.5:4.65)&&!fa(r.pos,L)){r.wrath=R;let I=R?[0,-2.92,2.92].map(V=>{let z=L.clone().addScaledVector(new ue(o.z,0,-o.x),V).addScaledVector(o,V?.8:0);return z.y=ct(z.x,z.z),fa(r.pos,z)&&z.lerp(r.pos,.36),z.y=ct(z.x,z.z),z}):[r.pos.clone()];r.order={t:0,targets:I,radius:R?2.02:4.21,next:0},f(r,7),r.yaw=Math.atan2(o.x,o.z),qt(R?"\u8D64\u5370\u8FDE\u8BDB\u3000\xB7\u3000\u8FDC\u79BB\u843D\u5370":"\u88C2\u5730\u9707\u519B\u3000\xB7\u3000\u8DF3\u8DC3\u8EB2\u907F",1.14),it(3,.63,.69)}if(!r.order)return!1;let N=r.order;if(N.t+=m,N.next<N.targets.length&&N.t>=1.13+N.next*.216){let I=N.targets[N.next++];Math.hypot(L.x-I.x,L.z-I.z)<N.radius&&Math.abs(L.y-I.y)<(r.wrath?2.22:.88)&&!fa(I,L)&&!fa(r.pos,I)&&oo(r.wrath?24:27),it(1,.96,.72),Gt(12,I.clone().add(new ue(0,.28,0)),.58,r.wrath?.67:1,.94,0,r.yaw).ember=!0,Li(I.x,I.z)&&zi(I.x,I.z,1.48)}return N.t>1.63+.216*(N.targets.length-1)&&(r.order=null,r.delay=r.wrath?4.25:5.45,r.wait=1.04,f(r,0)),!0}function id(r){Hr-=r,tn-=r,Nn+=r,wa+=r,ba-=r;let o="";if(ua)return;if(Nn>360){ua=!0,Ji="\u65F6\u9650\u5DF2\u81F3",qt("\u65F6\u9650\u5DF2\u81F3\u3000\xB7\u3000\u6309 Enter \u91CD\u8BD5",9999);return}if(o=Qh(r),ua)return;tn<=0&&Ea("msg").textContent!==o&&(Ea("msg").textContent=o),ii=!1;let m=(f,R)=>{R!==f.phase&&(f.phase=R,f.age=0,f.hit=!1)};for(let f of ft){f.blendDT=r,f.age+=r,f.wait-=r;let R=f.role===2,N=f.role===4;if(f.hp<=0){f.lift=0,m(f,5);continue}let I=L.clone().sub(f.pos),V=I.length();if(I.y=0,I.normalize(),f.flash=Math.max(0,(f.flash||0)-r),f.lift=Math.max(0,(f.lift||0)-r),f.push&&f.push.lengthSq()>.001){let pe=f.pos.clone().addScaledVector(f.push,r);ni(pe.x,pe.z,f.pos.y)||(f.pos.copy(pe),f.pos.y=ct(f.pos.x,f.pos.z)),f.push.multiplyScalar(Math.exp(-r*11))}let z=I.dot(Ze),Z=ee===7?4.22:ee===10?1.45:3.58;if(!f.taken&&ee>=3&&ee<=10&&ee!==8&&ee!==9&&Ie>=Ua[ee]&&Ie<(ee===10?.4:Ua[ee]+.098)&&V<Z&&!fa(L,f.pos)&&(ee===10||z<-(ee===7?.92:ee===6?.65:.24))&&(f.taken=!0,ee===7&&!Ta&&(Un++,lo=7,Ta++),fo(f,ee===7?58:ee===10?47:ee===6?67:42,ee===6)),f.hp<=0){m(f,5);continue}if(N&&nd(f,I,r,m))continue;if(f.flash>.04&&(!N||f.phase!==7)&&m(f,4),f.lift>0){m(f,4);continue}if(f.phase==4&&f.age<.29)continue;if(f.phase===2||f.phase===7){if(f.age>.51&&!f.hit&&(f.hit=!0,N&&(Gt(12,f.pos.clone().add(new ue(0,.48,0)),.61,.69,.61,0,f.yaw).ember=!0),R&&bl(f)?Dn.push({p:f.pos.clone().add(new ue(0,1,0)),dir:L.clone().sub(f.pos).normalize(),age:0}):!R&&I.dot(Zt(f.yaw))>.09&&V<(N?4.25:2.68)&&Ct<1.1&&!fa(f.pos,L)&&oo(N?21:10)),f.age<1.04)continue;m(f,0),f.wait=R?2:N?.77:1.18}let re=R?16:N?14:9;f.pos.distanceTo(f.home)>22.5&&(f.retreat=!0,f.memory=0),f.retreat&&f.pos.distanceTo(f.home)<.52&&(f.retreat=!1);let de=!f.retreat&&V<re+(f.memory>0?3.1:0)&&!fa(f.pos,L);if(de?(f.memory=2.26,f.last.copy(L)):f.memory=Math.max(0,f.memory-r),!de){let pe=f.memory>0?f.last:f.home;!R&&pe.distanceTo(f.pos)>.52?m(f,ul(f,pe,f.memory?2.71:2.32,r)?1:0):m(f,0);continue}!R&&V>(N?2.45:1.72)?m(f,ul(f,L,N?3.55:3.18,r)?1:0):(f.yaw=Math.atan2(I.x,I.z),f.wait<=0&&(R?bl(f):Hr<=0)?(m(f,2),R||(Hr=.81)):m(f,0))}for(let f of Dn){if(f.age+=r,f.p.addScaledVector(f.dir,13*r),ba>0&&Qt){let R=f.p.clone().sub(Qt),N=Zt(Ra);if(Math.abs(R.dot(N))<.65&&Math.abs(R.x*N.z-R.z*N.x)<2.1&&R.y>-.2&&R.y<3.3){co++,it(2,.94),ri.push({p:f.p.clone(),bearing:Ra,age:0,side:-1,block:!0}),Gt(17,f.p,.41,.66),f.age=9;continue}}if(ai(f.p.x,f.p.z,f.p.y,.025,!0)){f.age=9;continue}f.p.distanceTo(L.clone().add(new ue(0,.95,0)))<.91&&(oo(11),f.age=9)}for(let f=Dn.length-1;f>=0;f--)Dn[f].age>2.3&&Dn.splice(f,1)}function rd(r){let{n:o,raw:m,clips:f}=r.g,[R,N,I]=f[r.phase],V=(r.phase<=1?r.age/N%1:Math.min(1,r.age/(r.phase===4?.42:r.phase===5?1.9:1.06)))*(R-1),z=I+Math.floor(V)*o*10,Z=I+Math.min(Math.floor(V)+1,R-1)*o*10,re=V%1,de=r.pose;r.prior!==r.phase&&(r.prior>=0&&(r.transition||=new Uint8Array(de.length),r.transition.set(de)),r.prior=r.phase,r.fade=r.age>.21||!r.transition?1:0),r.fade=Math.min(1,r.fade+r.blendDT/(r.phase===4?.068:r.phase===5?.108:.15));let pe=Ge.smoothstep(r.fade,0,1);for(let K=0;K<o;K++)for(let J=0;J<3;J++){let W=K*10+J*2,oe=Math.round(vt(m[z+W]+256*m[z+W+1],m[Z+W]+256*m[Z+W+1],re));pe<1&&(oe=Math.round(vt(cd(r.transition,K*20+J*2),oe,pe))),de[K*20+J*2]=oe,de[K*20+J*2+1]=oe>>8;let ve=K*10+6+J,Ne=vt(m[z+ve]<<24>>24,m[Z+ve]<<24>>24,re);de[K*20+J+8]=Math.round(pe<1?vt(r.transition[K*20+J+8]<<24>>24,Ne,pe):Ne)}let S=Xe[r.id];a.writeBuffer(Me,S.vert*20,de);let C=r.pos.clone(),j=r.lift>0?Math.sin(Math.PI*Math.min(1,r.lift/1.1))*1.4:0;r.up=vt(r.up||0,j,1-Math.exp(-23*r.blendDT)),C.y+=r.up,r.reactionAge=(r.reactionAge??1)+r.blendDT;let G=(r.recoil||0)*Math.sin(Math.min(1,r.reactionAge/.195)*Math.PI)*Math.exp(-7*r.reactionAge)*(r.role===4?.51:1);$n(r.idx,new Ue().makeRotationY(r.yaw).multiply(new Ue().makeRotationX(-G)).setPosition(C),S),da[r.idx*28+19]=Ge.smoothstep(r.flash,0,.106)*.91,a.writeBuffer(ei,r.idx*112,da,r.idx*28,28)}let up=["\u9A7F\u9053","\u66AE\u96E8","\u6EAA\u6D41","\u591C\u8425"],Ea=r=>document.getElementById(r);function Yi(r){if((!Number.isInteger(r)||r<0||r>=be.views.length)&&(r=-1),ii=!1,Ea("msg").textContent="",Bt=r,ad(),Et=0,Ct=tl=Ye=Kt=It=Ke=0,_e=0,Ie=en=9,pt=0,r>=0){let o=be.views[r];L.copy(Vs(o.hero)),Re.copy(Vs(o.pos)),Ft.copy(Vs(o.aim)),kn=o.hour,Rt=r===1?1:0;let m=Ft.clone().sub(Re);Wt=Math.atan2(m.x,m.z),Cn=Math.asin(-m.normalize().y),Bi=Re.distanceTo(Ft)}else L.set(0,ct(0,10.81),10.81),Wt=0,Cn=16.95*Math.PI/180,Bi=7.34,kn=15.2,Rt=0;gt.reset(kn,Rt,Rt?.48:.12,Rt?1:.56),Ja=Rt,La=so=Xr=an=Fn=0,Ki=ro=!1,Ji="",Rn=100,qr.copy(L),Xi.copy(L),(r>=0||Ma.has("test"))&&(gt.mode=gt.weather=gt.wind=-1)}let Ln=[0,0,0,.54,.54,.53,.67,.57,.64,.58,.49,1.58],Ua=[0,0,0,.211,.202,.191,.236,.222,.225,.157,.11,.16],co=0,et=null,Un=0,lo=0,si=0,aa=0,na=-1,Zi=0,Ta=0,_t=0,Yr=0,kt=null,Ze=new ue,oi=new ue,Zr=0,nn=0,ho=!1,Yt=[],Zt=r=>new ue(Math.sin(r),0,Math.cos(r));function pl(r){let o=null,m=1/0,f=Zt(Wt);for(let R of ft){let N=R.pos.clone().sub(L),I=N.length();if(R.hp<=0||I>(r===11?7:r===10||r===7?6:4)||Math.abs(N.y)>2.2)continue;let V=N.normalize().dot(f);if(V<-.27&&I>2.6||fa(L,R.pos))continue;let z=I-2.2*V+(R===et?-.53:0);z<m&&(o=R,m=z)}return o}function Qi(r){if(!(ua||lt.paused)){if(Ye>0||_e>=12&&It<.96){(Ye<.34||_e>=12&&It>.75)&&(r!==3||na<0)&&(na=r,Zi=.35);return}if(Sa[r]>.001){Sa[r]<.135&&(na=r,Zi=.15);return}if(r===11&&!pl(r)){qt("\u9760\u8FD1\u654C\u4EBA\u540E\u91CA\u653E",.76);return}if(rl[r]&&(Sa[r]=rl[r]),ao=_e>=3&&_e<=8&&Ie<Ln[_e]+.072,Bt=-1,na=-1,$i=-1,r===0){it(0,.33,.62),ee=0,_e=Kt>.24||_a.lengthSq()>.01||["KeyW","KeyS","KeyA","KeyD"].some(o=>mt.has(o))?13:12,It=0,Ct=.001,nl=L.y-.036,$s=_e===13&&ft.slice(5).some(o=>o.pos.distanceTo(L)<8.4&&o.pos.y-L.y>1.8);return}Yr<=0&&(ti=0),et=r===9?null:pl(r),_e=r===3?3+ti++%4:r===7&&Un>=2?8:r,_e===8&&(Un=0),Yr=1.26,It=Ie=0,ee=_e,uo=!1,Ye=Ln[_e],Ta=0,ho=!1,_t=et?Math.atan2(et.pos.x-L.x,et.pos.z-L.z):Wt,oi.copy(L),Ze.copy(Zt(_t)),(r===9||r===11)&&it(3,.47,r===9?1.38:.84);for(let o of ft)o.taken=!1;Yt.length=0}}function sd(){ho=!0,en=0,Qs.set([L.x,L.z,Ke,_t]),ed(),L.y>=-3.29&&jr(1.17),it(0,.65,ee===10?1.3:ee===7?1.12:.91),(ee===8||ee===10)&&it(3,.7,ee===10?1.68:1.04);let r=L.clone();if(L.y<-3.28&&Li(L.x,L.z)&&ee!==9){it(6,.82,.81),zi(r.x,r.z,1.08);for(let o=-1;o<=1;o++){let m=_t+o*(ee===7?.18:.58);zi(r.x+Math.sin(m)*.84,r.z+Math.cos(m)*.84,o?.61:1.16)}}ee===9?(ba=2.72,Qt=r.clone().addScaledVector(Ze,1.52),Ra=_t,Gt(6,r,.54,.81),Gt(9,Qt,2.72,.82,.94,1.21)):ee===10?Gt(7,r,.318,.58,.74):ee===11?(Gt(8,r,.48),Gt(12,(et?.pos||r.clone().addScaledVector(Ze,2)).clone().add(new ue(0,1.06,0)),1.24,.89,.76)):ee===8?(Gt(5,r,.5,1.06),kt=Gt(11,r.addScaledVector(Ze,.38),1.21,.94,.88,1),kt.hit=new Set):Gt(ee-3,ee===7?r.add(new ue(0,.81,0)):r,ee===7?.5:.491,1.07,.89)}function fo(r,o,m,f=!1){let R=Nt(((r.pos.x-L.x)*Math.cos(Wt)-(r.pos.z-L.z)*Math.sin(Wt))*.17,-.69,.69);it(1,m?1.15:.87,m?.76:1.02,R),(m||f||ee===6)&&it(19,m?.57:.38,m?.68:.86,R),r.recoil=m?.168:ee>=7?.101:.077,r.reactionAge=0,it(m||f||ee===7?2:11,m?.64:.37,m?.78:.96),r.hp=Math.max(0,r.hp-o),!r.hp&&r.role===2&&(an=0,qt("\u5854\u54E8\u5DF2\u89E3\u9664")),r.wait=.59,r.flash=.106,f&&(r.lift=1.1),r.role!==2&&(r.push=r.pos.clone().sub(L).setY(0).normalize().multiplyScalar((m?5:1.9)*(r.role===4?.45:1))),si=Math.max(si,m?.082:ee===11?.027:ee===7||ee===6?.053:.032),aa=Math.max(aa,m?1:.48);let N=r.pos.clone().add(new ue(0,(r.role===4?1.23:.98)+(r.up||0),0));Gt(ee===11?18:ee===7?16:14+ti%2,N,.43,m?.98:.74,.82),ri.push({p:N,age:0,bearing:_t,heavy:m||f,side:ti%2?1:-1}),(m||f)&&(r.hardHit=Ke,r.hitAngle=_t),r.hp||qt(r.role===4?"\u76D1\u519B\u5DF2\u5012\u4E0B\u3000\xB7\u3000\u5230\u56DB\u53F7\u7BB1\u53D6\u91D1\u5370":"\u5B88\u536B\u5DF2\u5012\u4E0B")}function od(r,o){ee===10&&Ie<.38&&Ie>.14&&L.y>=-3.29&&Math.floor(r*12)!==Math.floor(Ie*12)&&jr(.82),lo<=0&&(Un=0);for(let m=sn.length-1;m>=0;m--){let f=sn[m];f.age+=o,f.age>=f.span&&sn.splice(m,1)}if(Ye>0||r<Ln[ee]){if(!uo&&ee>=3&&Ie>=Ua[ee]-(ee===10?.106:.135)){uo=!0;let m=.2*Math.cos(_t-Wt)*(ti%2?1:-1);it(ee===9||ee===8?19:ee===7||ee===10?20:18,ee===9?.64:.46,ee===10?1.29:ee===6?.84:1.04,m)}!ho&&Ie>=Ua[ee]&&sd(),ee===10&&r<.332&&Ie>=.332&&Gt(10,L,.358,.62,.59),ee===11&&Ta<4&&Ie>=.38+.295*Ta&&(et&&et.hp>0&&et.pos.distanceTo(L)<4.1&&(fo(et,Ta===3?126:35,Ta===3),Ta===3?(Gt(13,et.pos,.92,.82),et.lift=0):et.lift=.58),Ta++)}if(kt&&kt.age<1.21){kt.p.addScaledVector(Zt(kt.dir),10.85*o),kt.p.y=ct(kt.p.x,kt.p.z);for(let m of ft)m.hp>0&&!kt.hit.has(m)&&m.pos.distanceTo(kt.p)<1.52&&(fo(m,77,!1,!0),kt.hit.add(m))}}window.onkeydown=r=>{if(r.ctrlKey||r.altKey||r.metaKey||(/^(Tab|F[0-9]+|Space|Arrow)/.test(r.code)&&r.preventDefault(),r.repeat))return;if(lt.key(r.code)){lt.draw(!0);return}if(Ma.has("play")&&/^Digit[1-4]$/.test(r.code)){Yi(Number(r.key)-1);return}if(["F5","F6"].includes(r.code)){qt("\u5B88\u536B\u5728\u573A\uFF0C\u65E0\u6CD5\u5207\u6362\u5BF9\u7EC3");return}r.code==="KeyE"&&(ii=!0),mt.add(r.code);let o={Space:0,KeyQ:7,KeyF:10,KeyR:11}[r.code];o!=null&&Qi(o)},window.onkeyup=r=>mt.delete(r.code),window.onblur=()=>lt.resetPointers(),yn.onwheel=r=>Jr("zoom",r.deltaY);let Qr=new Uint8Array(la),$r=kh(ki,Qr,be.clips),cd=(r,o)=>r[o]+256*r[o+1],es=1,$i=-1,rn=0,ts=0,uo=!1;function ld(r){let o=Xe[Wa],m=be.clips[_e];_e!==$i&&(((_e===1||_e===2)&&$i<12||_e===13)&&Et&&(nn=$r.align(_e===13?1:_e)),(_e===13||_e===12)&&(ts=nn),$r.save(),$i=_e,es=Et?0:1);let f=_e>=12?_e===13?.148:.116:_e>=3?ao?.095:_e===10?.073:.094:rn>.04?.147:_e===0?.193:.135;es=Math.min(1,es+r/f);let R=es,N=It/m.duration;if((_e===1||_e===2)&&(N=nn),_e>=3&&_e<=11){let pe=Ua[_e],S=It-pe;N=_e<=8?(S<0?It*1.24:pe*1.24+.104*(1-Math.exp(-15*S))+.53*S)/m.duration:It/Ln[_e]}if(_e>=12){let pe=Ge.smootherstep(It,0,.24),S=Ge.smootherstep(It,.68,.93);N=Nt(N+.022*Math.sin(N*Math.PI*2)*pe*(1-S),0,1),_e===13&&(ts=(ts+r*vt(.28,mt.has("ShiftLeft")?1/1.2:1/.933,S))%1)}let I=_e>=12?Ge.smootherstep(It,.708,.982)*Kt:0,V=_e>=3&&_e<=11&&na<0?Ge.smoothstep(Ie,Ln[_e]-(_e===11?.238:_e===10?.142:.168),Ln[_e]):0,z=mt.has("KeyW")||mt.has("KeyS")||mt.has("KeyA")||mt.has("KeyD")||_a.lengthSq()>.012,Z=be.clips[z?mt.has("ShiftLeft")?2:1:0],re=_e<3&&wa<.31?Math.sin(wa*10.13)*Math.exp(-6*wa):0;_e===13&&z&&(nn=ts),$r.apply(_e,N,R,Z,z?nn:Ke/Z.duration,V,I,re,Math.min(2,Gr)*(.63*Math.sin(Ke*3.2-.29*L.z)+.3*Math.sin(5.5*Ke-.74*L.x))+.29*Kt+.39*aa,Math.sin(pt-Wt)*Kt),a.writeBuffer(Me,o.vert*20,Qr);let de=new Ue().makeRotationY(pt);if(re>0&&de.multiply(new Ue().makeRotationX(-.115*re)),de.setPosition(L),Bt<0&&Ye>0&&ee!==9&&r>0&&Ie>.062&&Ie<Ln[ee]-.055){let pe=S=>{let C=S*20,j=G=>(Qr[C+G]+Qr[C+G+1]*256)*12/65535;return new ue(j(0)-6,j(2)-5,j(4)-6).applyMatrix4(de)};Yt.push({age:0,tip:pe(2915),grip:pe(1261)})}for(let pe of Yt)pe.age+=r;for(;Yt.length&&Yt[0].age>.134;)Yt.shift();$n(qs,de,o),a.writeBuffer(ei,qs*112,da,qs*28,28)}function ml(r){let o=lt.page==="hall";if(o?gt.stream+=r:gt.tick(r),kn=gt.v[0]/60,Rt=gt.v[3],Ja=gt.water,Gr=gt.v[7],La||lt.page==="env"){Ke+=r,La&&(Re.fromArray(Ol[La]),Ft.fromArray(zl[La]),Jt.copy(Ft).sub(Re).normalize());return}let m=r;if(b.rain(Rt,(1-Ge.smoothstep(Math.abs(L.x-40.8-3.24*Math.sin(L.z*.0625)),4,16))*Ge.smoothstep(L.z,36,49)*(1-Ge.smoothstep(L.z,176,190))),Bt<0&&si>0){let I=Math.min(r,si);si-=I,r-=I*.91}rn*=Math.exp(-m*13);let f=Ie;if(aa*=Math.exp(-m*13),lo-=r,Yr-=r,Zi-=r,Ke+=r,It+=r,Ye=Math.max(0,Ye-r),en+=r,Ie+=r,ua){tn<=0&&qt("Enter\u3000\u91CD\u8FD4\u9A7F\u9053");return}let R=+mt.has("KeyD")-mt.has("KeyA")+_a.x,N=+mt.has("KeyW")-mt.has("KeyS")+_a.z;(R||N)&&(Bt=-1);for(let I=7;I<=11;I++)Sa[I]=Math.max(0,Sa[I]-r);if(qi>=0&&Ke-qi>.18&&(!Ye||ee<=6&&Ye<.18)&&na<0&&Qi(3),Ye>0&&Ye<.118&&ee>=3&&ee<=8&&na>=0&&Zi>0&&Sa[na]<=.001&&(Ye=0),na>=0&&Zi>0&&!Ye&&Sa[na]<=.001&&!(_e>=12&&It<.96)&&Qi(na),Bt<0){if(Ye&&ee>=3&&ee<=8&&Ie<Ua[ee]&&et?.hp>0){let W=et.pos.clone().sub(L),oe=W.y;W.y=0;let ve=W.length();if(W.normalize(),ve<4.56&&Math.abs(oe)<1.6&&W.dot(Ze)>.67){Ze.lerp(W,1-Math.exp(-r*19)).normalize(),_t=Math.atan2(Ze.x,Ze.z);let Ne=Math.min(Math.max(0,ve-1.91),r*(ee<=6?1.44:2.13));Ne>0&&ji(Ze.x*Ne,Ze.z*Ne)}}if(Kt=vt(Kt,(R||N)&&!Ye?1:0,1-Math.exp(-r*17)),R||N||Ye){let W=Ye?_t:Wt+Math.atan2(R,N),oe=W-pt;pt+=Math.atan2(Math.sin(oe),Math.cos(oe))*(1-Math.exp(-r*(Ye?31:_e>=12?10:19)))}let I=mt.has("ShiftLeft")||mt.has("ShiftRight")||_a.length()>.79,V=L.x,z=L.z,Z=Kt*(_a.lengthSq()&&!["KeyW","KeyS","KeyA","KeyD"].some(W=>mt.has(W))?_a.length():1)*(L.y<-3.3?2.51:I?7.56:4.12);if(nn=(nn+r*(I?1/1.2:1/.933)*(.38+.62*Kt)*(L.y<-3.3?.82:1))%1,Z>.02&&ji(Math.sin(pt)*Z*r,Math.cos(pt)*Z*r),ee===10&&f<.374){let W=4.22*(Ge.smoothstep(Ie,.044,.374)-Ge.smoothstep(f,.044,.374));ji(Ze.x*W,Ze.z*W)}if(ee===11&&Ie<.34&&et){let W=Math.min(r*29,Math.max(0,L.distanceTo(et.pos)-1.26));ji(Ze.x*W,Ze.z*W)}let re=ct(L.x,L.z);for(let W of Pn){let oe=Math.abs(W.p.x)<30?1:0,ve=L.clone().sub(W.p),Ne=Math.abs(ve.x*oe+ve.z*(1-oe)),je=ve.z*oe+ve.x*(1-oe)*Math.sign(W.p.x);je>-1.08&&je<5.22&&Ne<(je<-.13?1.85:5.83)&&(re=vt(re,W.p.y,Ge.smoothstep(je,-1.08,-.06)))}let de=Yh(L.x,L.z),pe=de>re&&L.y>de-.18?de:re;if(_e>=12){let W=Math.min(34.99,It*30),oe=W|0,ve=_e===13?be.stride:be.leap,Ne=vt(ve[oe],ve[oe+1],W-oe);Ct>.001&&Ne<=.001&&(en=0,re>=-3.3&&(it(5,.69,.86),jr(1.48)),rn=_e===13?1:.69),Ct=Ne*($s?2.43:1)}let S=L.y;if(Ct>.01?L.y=Math.max(pe,nl+Ct)+.036:(Gi+=r*28,L.y=Math.max(pe+.036,L.y-Gi*r)),(Ct>.01||L.y<=pe+.037)&&(Gi=0),re=L.y-Ct-.036,Ct<.04&&L.y>=-3.29&&(Wr+=Math.hypot(L.x-V,L.z-z),Wr>(I?1.94:1.51)&&(Wr=0,jr(I?.91:.73),it(4+(hl++&1),.4,I?1.09:.97),Rt>.32&&Ja>.38&&it(17,.105*Ja,1.27))),L.y<-3.29&&Li(L.x,L.z)){if(S>=-3.29&&(it(7,.77,.94),zi(L.x,L.z,1.16),en=0),Oi+=Math.hypot(L.x-V,L.z-z),Oi>(ee===10&&Ye?.365:.88)){Oi%=ee===10&&Ye?.365:.88,it(6,.54,1.05);let W=el(In%2),oe=Zt(pt);W.addScaledVector(oe,-Math.max(.062,W.dot(oe)+.045)),zi(L.x+W.x,L.z+W.z,ee===10&&Ye?.77:.56)}}else Oi=0;if(!Ye){let W=_e>=12&&It<(Kt>.13?1.012:1.151)?_e:Kt>.13?I?2:1:0;_e!==W&&(_e=W,It=0)}od(f,r),Zr=vt(Zr,Ye>0&&et?1:0,1-Math.exp(-r*8));let C=ee===11?Ge.smoothstep(Ie,.185,.49)*(1-Ge.smoothstep(Ie,1.12,1.49)):0;Ft.set(L.x,re+1.52+1.19*C+Ct*.5-.086*rn+aa*.038*Math.cos(Ke*87),L.z),et&&Ft.addScaledVector(et.pos.clone().sub(L).setY(0).clampLength(0,3),Zr*.14);let j=aa*.089*Math.cos((1-aa)*4.7);Ft.addScaledVector(Ze,-.072*aa*aa),Ft.x+=j*Math.cos(_t),Ft.z-=j*Math.sin(_t),Re.copy(Ft).addScaledVector(Jt.set(Math.sin(Wt)*Math.cos(Cn),-Math.sin(Cn),Math.cos(Wt)*Math.cos(Cn)),-Bi-.32*Zr-.94*C+.17*aa),Re.y=Math.max(Re.y,ct(Re.x,Re.z)+.42,-3.12);let G=Re.distanceTo(Ft),K=G,J=new ue;for(let W=.44;W<=G+.114;W+=.115)if(J.lerpVectors(Ft,Re,Math.min(1,W/G)),J.y<ct(J.x,J.z)+.23||ai(J.x,J.z,J.y,.165,!0)){K=Math.min(G,Math.max(.58,W-.24));break}Rn=Math.min(K,vt(Rn,K,1-Math.exp(-r*6.7))),Re.lerpVectors(Ft,Re,Rn/G)}if(Fn>0&&(R||N||Ye?Fn=0:(Fn=Math.max(0,Fn-r),pt=fl*Ge.smoothstep(Fn,0,.36))),o&&(tn=Math.max(0,tn-r)),Bt<0&&!o){td(r),il(),ll(r),id(r),Zh(r);for(let I of ft)I.pos.distanceTo(L)<52&&rd(I)}ld(r),Jt.copy(Ft).sub(Re).normalize()}let ia=new Ue,ci=new Ue,er=new Ue,bo=new Ue,po=new yr,mo=new _r,tr=new mr;tr.add(Za,Or,po,mo);let ht=new Float32Array(532);function gl(r,o,m,f){r.position.copy(o),r.position.z*=-1,r.lookAt(m.x,m.y,-m.z),r.updateMatrixWorld(),f.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse).multiply(qh)}let hd=new va(new ue(29.7,-3.4,40.7),new ue(51.9,-3.32,184.9)),li=0,go=!1,ar={x:0,y:0,w:0,h:0},xl=new Xn,nr={x:0,y:0,w:0,h:0};function dd(r){if(Re.x>18||Re.y<r.max.y||Re.z<0||Re.z>212)return!1;for(let o=22;o<=30&&o<r.min.x-.5;o+=2){let m=(o-Re.x)/(r.max.x-Re.x),f=(o-Re.x)/(r.min.x-Re.x),R=Re.y+(r.max.y-Re.y)*m+.27,N=r.min.z-Re.z,I=r.max.z-Re.z,V=Math.floor((Re.z+N*(N<0?f:m))*4)-2,z=Math.ceil((Re.z+I*(I>0?f:m))*4)+2,Z=V;for(;Z<=z&&!(_n[(100+Z)*881+o*4+440]<R);Z++);if(Z>z)return!0}return!1}function yl(r,o){xl.setFromProjectionMatrix(ia,ca),r.x=r.y=0,r.w=ut,r.h=st;let m=1,f=-1,R=-1,N=1;for(let I of He)if(!(I.isEmpty()||!xl.intersectsBox(I)||o&&I.distanceToPoint(Re)>43.2||dd(I)))for(let V=0;V<8;V++){if(hi.set(V&1?I.max.x:I.min.x,V&2?I.max.y:I.min.y,V&4?I.max.z:I.min.z,1).applyMatrix4(ia),hi.w<.06)return!0;let z=hi.x/hi.w,Z=hi.y/hi.w;m=Math.min(m,z-.14),f=Math.max(f,z+.14),N=Math.min(N,Z-.14),R=Math.max(R,Z+.14)}return m>=1||f<=-1||N>=1||R<=-1?!1:(r.x=Math.max(0,Math.floor(.5*ut*(m+1))),r.y=Math.max(0,Math.floor(.5*st*(1-R))),r.w=Math.min(ut,Math.ceil(.5*ut*(1+f)))-r.x,r.h=Math.min(st,Math.ceil(.5*st*(1-N)))-r.y,!0)}let as=new Ue,hi=new Ei;function fd(r){let o=2*ar.x/ut-1,m=o+2*ar.w/ut,f=1-2*ar.y/st,R=f-2*ar.h/st,N=m-o,I=f-R;if(N<.001||I<.001)return;let V=Math.max(0,Math.floor(640*(o+1))),z=Math.max(0,Math.floor(360*(1-f)));r.setScissorRect(V,z,Math.min(1280,Math.ceil(640*(m+1)))-V,Math.min(720,Math.ceil(360*(1-R)))-z),as.set(2/N,0,0,-(m+o)/N,0,2/I,0,-(f+R)/I,0,0,1,0,0,0,0,1).multiply(er),Qa.setFromProjectionMatrix(as,ca)}let xo=Ea("strength");xo.oninput=()=>{Ea("level").textContent=Math.round(+xo.value*100)+"%"};let ns=!0,yo=!0,vl=-1,Ml=-1,ir=new ue;function ud(r){let o=Re.y-ht[63]-.6,m=Math.hypot(Jt.x,Jt.z);if(o<=.02||m<.04)return;let f=40,R=o*-Jt.y+f*m,N=Math.min(1,(o*m+f*Jt.y)*Za.projectionMatrix.elements[5]/R-.16);if(N<=-1)return;let I=Math.min(719,Math.floor(360*(1+N)));r.setScissorRect(0,I,1280,720-I);let V=1-I/360;as.set(1,0,0,0,0,2/(1+V),0,(1-V)/(1+V),0,0,1,0,0,0,0,1).multiply(Rr),Qa.setFromProjectionMatrix(as,ca)}let vo=new ue,Mo=new ue;function bd(){let r=Ge.smoothstep(Math.cos((kn-12)*Math.PI/12),-.186,.255),o=(kn-12)*Math.PI/12,m=Math.cos(o),f=Math.max(.083,Math.abs(m)),R=-.955*Math.sin(o),N=.448+.1823*f,I=Math.atan2(R,N)+Math.PI*(1-Ge.smoothstep(m,-.109,.109)),V=Math.hypot(R,N);Ui.set(Math.sin(I)*V,1.23*f,Math.cos(I)*V).normalize(),mo.position.copy(Ui),mo.intensity=r;let z=1-Ge.smoothstep(m,.02,.61),Z=Ge.smoothstep(Math.abs(m),0,.175);ht[518]=z*r,ht[519]=Z,po.color.setRGB(.096,.184,.322).lerp(new rt().setRGB(.194,.224,.252),r).multiplyScalar(1-Rt*.23),tr.fog||=new pr(0),tr.fog.color.setRGB(.104,.223,.427).lerp(new rt().setRGB(.38,.507,.659),r).multiplyScalar(1-.08*Rt);let re=tr.fog;re.density=.0054+Rt*.015+(1-r)*.0091;let de=ct(L.x,L.z),pe=L.clone().addScaledVector(Jt,6.2);pe.y=1,ns=vo.distanceToSquared(pe)>48||Mo.distanceToSquared(Ui)>7e-6||!Et,ns&&(vo.copy(pe),Mo.copy(Ui)),yo=!Et||ns||Math.abs(Rt-vl)>.003||Math.abs(Ml-r)>.002||(L.x-ir.x)**2+(L.z-ir.z)**2>12.25||Math.abs(L.y-ir.y)>1.6,yo&&(ir.set(Math.round(L.x/.5875)*.5875,Math.round(L.y/.625)*.625,Math.round(L.z/.5875)*.5875),ir.toArray(ht,520),Ml=r,vl=Rt),pe=vo;let S=pe.clone().addScaledVector(Mo,98);gl(Or,S,pe,ci);for(let G of[12,13])ci.elements[G]=Math.round(ci.elements[G]*2048)/2048;let C=[-.25,.25,-.375,.125,.375,-.125,.0625,-.3125][Et%8],j=[.16,-.22,.38,-.055,-.35,.23,-.13,.035][Et%8];if(Za.projectionMatrix.elements[8]=C*1.78/ut,Za.projectionMatrix.elements[9]=j*1.78/st,gl(Za,Re,Ft,ia),bo.copy(ia).invert(),a.writeBuffer(Zc,0,new Float32Array(bo.elements)),a.writeBuffer(Yc,0,new Float32Array(Qc.multiply(bo).elements)),Qc.copy(ia),li=-3.36,Rr.copy(ia).multiply(new Ue().makeTranslation(0,de*2,0)).multiply(new Ue().makeScale(1,-1,1)),er.copy(ia).multiply(new Ue().makeTranslation(0,li*2,0)).multiply(new Ue().makeScale(1,-1,1)),ht.set(ci.elements,16),ht.set(er.elements,32),ht.set([...Re,Ke,...Ui,r,...L,Rt,Gr,li,0,de,Kt,en,Ie,Et?1:0,...Jt,_t,...po.color,Ja,...re.color,re.density],48),!Et)for(let G=0;G<Br.length;G++)ht.set([...Br[G],Br[G].power],80+4*G);for(let G=0;G<6;G++)ht.set($a[G],80+4*(102+G));ht.set(Qs,512),ht[516]=Number(xo.value),ht.set([gt.v[2],gt.v[4],gt.film,gt.stream,Math.cos(gt.heading*Math.PI/180),Math.sin(gt.heading*Math.PI/180),gt.v[9],lt.page==="hall"?1:0],524),ht[517]=Bt<0&&ee>=3?Math.max(0,1-Math.abs(Ie-Ua[ee]-.042)*6.8):0;for(let G=0;G<5;G++)ht.set([ia,ci,er,Rr,Pc][G].elements),ht[62]=+(G===2||G===3),ht[61]=G===3?de:li,ht[49]=ht[62]?2*ht[61]-Re.y:Re.y,a.writeBuffer(En[G],0,ht)}let _o=(r,o=[0,0,0,1])=>({view:r.createView({mipLevelCount:1}),clearValue:o,loadOp:"clear",storeOp:"store"}),Oa=[],pd=[],On=0,zn=0;function di(r,o,m=!1,f=!1){let R=[Ya,f?Dc:Tn,Lc,Lc,kc][o],N=o===0?Da:o===3?Js:Xs,I=o===1||o===4,V={view:R.createView(),depthLoadOp:m||o===1&&!f?"load":"clear",depthStoreOp:"store",depthClearValue:1},z=r.beginRenderPass({colorAttachments:f?[_o(Bc,[0,0,0,0])]:I?[]:[m?{view:Da.createView(),loadOp:"load",storeOp:"store"}:_o(N,[...tr.fog.color,1])],depthStencilAttachment:V}),Z=!1,re=!1;z.setPipeline(f?Ae:m?St:I?Mt:o>1?Le:se),z.setVertexBuffer(0,Me),z.setVertexBuffer(1,$c[o],m||f?be.scene.length*4:0),z.setIndexBuffer(Oe,"uint32"),z.setBindGroup(0,zh[o]),I||z.setBindGroup(2,o>1?Hh:m?Gh:Vh),m&&z.setBindGroup(3,Jc),Qa.setFromProjectionMatrix([ia,ci,er,Rr,Pc][o],ca),o===2&&fd(z),o===3&&ud(z);let de=0,pe=-1;for(let S of m?Oh:o===1?f?Uh:Lh:Xa){if(o===0&&S.id===Wa&&Rn<.86||S.isWater!==m||o===1&&!(f?S.fixed:S.dynamic)||o===4&&!S.mats.includes(38)&&!S.mats.includes(39)&&!S.mats.includes(55)&&!S.mats.includes(37)||S.m.guard&&(Bt>=0||S.m.guard.pos.distanceTo(L)>51||S.m.guard.pos.distanceTo(Re)<1.85||S.m.guard.hp<=0&&S.m.guard.age>1.8))continue;let{m:C,mats:j,id:G}=S,K=de,J=S.spruce,W=pd;W.length=Oa.length=0;for(let De of S.batches)if(!(!C.guard&&G!==Wa&&De.objs.length>1&&!Qa.intersectsBox(De.bounds)&&!(ha.size&&S.dynamic&&De.objs.some(Fe=>ha.has(Fe.i))))){for(let Fe of De.objs)if(!(C===Sn&&!Yn.has(Fe.i))){if(!C.guard&&G!==Wa&&!m&&!(ha.size&&ha.has(Fe.i))){if(o===2||o===3){let cn=o===2?70:49;if(Fe.box.max.y<(o===2?li:ht[63])||Fe.minX>Re.x+cn||Fe.maxX<Re.x-cn||Fe.minZ>Re.z+cn||Fe.maxZ<Re.z-cn)continue}let Ia=Fe.sphere.center,Lt=Fe.sphere.radius;if(!Qa.intersectsSphere(Fe.sphere))continue;let tt=Ia.distanceTo(Re);if(o!==4&&!f&&tt-Lt>Fe.max||Lt>1.8&&!Qa.intersectsBox(Fe.box)||(o===2||o===3)&&tt-Lt>(o===2?70:49))continue;let on=Lt>2.6&&C.tier?Math.max(tt-Lt,Fe.box.distanceToPoint(Re)):tt-Lt,pa=J&&tt>Lt*8;if(J&&o>0&&tt-Lt>Math.max(6,(o===2||o===3?3.15:6)*Lt)&&(pa=!0),C.tier)if(o===0){let cn=Math.max(5.8,Fe.error*st*.84);Fe.lod=on>cn*(Fe.lod?.93:1.05),pa=Fe.lod}else o===1||o===4?pa=Fe.error<.027||on>18:pa=on>Math.max(3.4,Fe.error*(o===2?290:352));if(C.focus&&o===0&&pa===C.focus.far){let cn=Math.max(6.2,Fe.focusError*st*.92);if(Fe.mid=on>cn*(Fe.mid?.958:1.045),Fe.mid){Oa.push(Fe.i);continue}}if(pa){W.push(Fe.i);continue}}zr[de++]=Fe.i}}let oe=de-K;if(W.length&&(zr.set(W,de),de+=W.length),Oa.length&&(zr.set(Oa,de),de+=Oa.length),de===K)continue;o===0&&!m&&!S.dynamic&&!S.terrain&&!S.masked&&!re&&(z.setPipeline(bt),re=!0,pe=-1),o===0&&S.terrain&&(z.setPipeline(ta),pe=-1),o===0&&!m&&S.masked&&!Z&&(z.setPipeline(Be),Z=!0,pe=-1);let ve=C.ind,Ne=C.tier?.base,je=C.focus?.base;for(let De=0;De<C.parts.length;De++){let Fe=C.parts[De],Ia=C.tier?oe:J&&De>0?De===1?oe:W.length:de-K,Lt=j[J&&De==2?1:Math.min(De,j.length-1)];if((Ia||C.tier&&W.length||Oa.length)&&Fe&&Lt>=0&&(o!==1||S.live[Math.min(De,j.length-1)]!==f)){if(pe!=Lt&&(z.setBindGroup(1,Fh[Lt]),pe=Lt),Ia&&C.tiles){let tt=0,on=0;for(let pa of C.tiles)Qa.intersectsBox(pa.box)&&(!(o===2||o===3)||pa.box.max.y>=(o===2?li:ht[63]))?(tt||(on=pa.start),tt+=pa.n):tt&&(z.drawIndexed(tt,1,ve+on,C.vert,K),On++,zn+=tt/3,tt=0);tt&&(z.drawIndexed(tt,1,ve+on,C.vert,K),On++,zn+=tt/3)}else Ia&&(z.drawIndexed(Fe,Ia,ve,C.vert,K+(J&&De==2?oe:0)),On++,zn+=Fe/3*Ia);if(C.tier&&W.length){let tt=C.tier.parts[De];z.drawIndexed(tt,W.length,Ne,C.vert,K+oe),On++,zn+=tt/3*W.length}if(Oa.length){let tt=C.focus.parts[De];z.setIndexBuffer(fe,"uint32"),z.drawIndexed(tt,Oa.length,je,C.vert,K+oe+W.length),z.setIndexBuffer(Oe,"uint32"),On++,zn+=tt*Oa.length/3}}ve+=Fe,C.tier&&(Ne+=C.tier.parts[De]),C.focus&&(je+=C.focus.parts[De])}}z.end(),de&&a.writeBuffer($c[o],m||f?be.scene.length*4:0,zr,0,de)}let is=await qe("gust"),md=new Int32Array(is.buffer),gd=new Float32Array(is.buffer),Bn=0,Xt=()=>md[Bn++],rs=r=>gd.subarray(Bn,Bn+=r),_l=Array.from({length:Xt()},()=>{let r=Xt(),o=Xt(),m=Array.from({length:r},()=>({mesh:Xt(),maps:[Xt(),Xt(),Xt(),Xt()],params:rs(23)}));return{count:r,frames:o,parts:m,keys:rs(o*r*29)}}),xd=Array.from({length:Xt()},()=>{let r=Xt(),o=Xt();return{len:o,verts:h(r*36,i.VERTEX,rs(r*9)),indices:h(o*4,i.INDEX,new Uint32Array(rs(o).buffer,(Bn-o)*4,o))}}),wl=Array.from({length:Xt()},()=>{let r=Xt(),o=Xt(),m=d(r,o,"rgba8unorm",n.TEXTURE_BINDING|n.COPY_DST);return a.writeTexture({texture:m},is,{offset:Bn*4,bytesPerRow:r*4},[r,o]),Bn+=r*o,m});if(Bn*4!==is.length)throw Error("WindTrack \u8D44\u6E90\u683C\u5F0F\u4E0D\u4E00\u81F4");let Sl=h(256*128,i.UNIFORM),za=new Float32Array(8192),Al=t.createBindGroupLayout({entries:[{binding:0,visibility:1,buffer:{type:"uniform"}},{binding:1,visibility:3,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:224}}]}),El=w("s","t","t","t","t");for(let r of _l)for(let o of r.parts)o.mapsBG=p(El,M,...o.maps.map(m=>wl[m]||wl[0]));let yd=t.createBindGroup({layout:Al,entries:[{binding:0,resource:{buffer:En[0],size:64}},{binding:1,resource:{buffer:Sl,size:224}}]}),Tl=t.createShaderModule({code:await(await H("gust.wgsl")).text()}),vd=await Promise.all(["one","one-minus-src-alpha"].map(r=>t.createRenderPipelineAsync({layout:B(Al,El),vertex:{module:Tl,entryPoint:"vert",buffers:[{arrayStride:36,attributes:["float32x3","float32x2","float32x4"].map((o,m)=>({format:o,shaderLocation:m,offset:[0,12,20][m]}))}]},fragment:{module:Tl,entryPoint:"frag",targets:[{format:ne,blend:{color:{srcFactor:"src-alpha",dstFactor:r,operation:"add"},alpha:{srcFactor:"zero",dstFactor:"one",operation:"add"}}}]},depthStencil:{format:te,depthCompare:"less-equal",depthWriteEnabled:!1}}))),sn=[];function Gt(r,o,m,f=1,R=1,N=0,I=pt){let V={id:r,age:0,span:m,size:f,fade:R,loop:N,dir:I,p:o.clone()};return sn.push(V),V}function Md(r){if(!sn.length)return;let o=r.beginRenderPass({colorAttachments:[{view:Da.createView(),loadOp:"load",storeOp:"store"}],depthStencilAttachment:{view:Ya.createView(),depthLoadOp:"load",depthStoreOp:"store"}}),m=0;for(let f of sn){let R=_l[f.id],N=Math.min(R.frames-1.001,30*(f.loop?f.age%f.loop:f.age)),I=new Ue().makeRotationY(f.dir).scale(new ue(f.size,f.size,f.size)).setPosition(f.p);f.id===9&&I.scale(new ue(1.03,.9,.94));for(let V=0;V<R.count&&m<128;V++){let z=R.parts[V],Z=xd[z.mesh],re=R.keys,de=((N|0)*R.count+V)*29,pe=de+R.count*29,S=m*64;for(let C=0;C<29;C++)za[S+C]=vt(re[de+C],re[pe+C],N%1);za[S+19]<.001||(za.set(new Ue().multiplyMatrices(I,new Ue().fromArray(za,S)).elements,S),za[S+29]=Ke,za[S+30]=f.fade*Nt((f.span-f.age)/.12,0,1),za.set(z.params,S+32),za[S+31]=f.ember?1:0,o.setPipeline(vd[z.params[22]===10?1:0]),o.setBindGroup(0,yd,[m*256]),o.setBindGroup(1,z.mapsBG),o.setVertexBuffer(0,Z.verts),o.setIndexBuffer(Z.indices,"uint32"),o.drawIndexed(Z.len),m++)}}o.end(),m&&a.writeBuffer(Sl,0,za,0,m*64)}let Rl=await _d();async function _d(){let r=t.createShaderModule({code:await(await H("wind.wgsl")).text()}),o={srcFactor:"one",dstFactor:"one",operation:"add"};return await t.createRenderPipelineAsync({layout:"auto",vertex:{module:r,entryPoint:"vert",buffers:[{arrayStride:28,attributes:[{shaderLocation:0,offset:0,format:"float32x3"},{shaderLocation:1,offset:12,format:"float32x4"}]}]},fragment:{module:r,entryPoint:"frag",targets:[{format:ne,blend:{color:o,alpha:o}}]},depthStencil:{format:te,depthCompare:"less-equal",depthWriteEnabled:!1}})}let wd=p(Rl.getBindGroupLayout(0),En[0]),ra=new Float32Array(7*48e3),Il=h(ra.byteLength,i.VERTEX),Qt,Ra;function Sd(r,o){let m=0,f=[.16,1.3,2.3],R=[2.9,1.34,.24],N=[2.7,.22,.03];function I(S,C,j){ra[m++]=S.x??S[0],ra[m++]=S.y??S[1],ra[m++]=S.z??S[2],ra[m++]=C[0],ra[m++]=C[1],ra[m++]=C[2],ra[m++]=j}function V(S,C,j,G=40){if(!(j>1e-5))return;let K,J,W;for(let oe=0;oe<=G;oe++){let ve=oe/G,[Ne,je,De]=S(ve),Fe=j*De;oe&&m+42<=ra.length&&(I(K,C,W),I(J,C,0),I(Ne,C,Fe),I(J,C,0),I(je,C,0),I(Ne,C,Fe)),K=Ne,J=je,W=Fe}}let z=(S,C,j,G,K,J,W,oe,ve=0,Ne=0)=>V(je=>{let De=je*J+K-J/2,Fe=Math.sin(De),Ia=Math.cos(De),Lt=Math.sin(je*Math.PI),tt=S.y+G+(je-.5)*ve+Ne*Math.sin(je*11+Ke*7);return[[S.x+Fe*C,tt,S.z+Ia*C],[S.x+Fe*(C-j),tt+j*.26,S.z+Ia*(C-j)],J>6.27?.88:Lt]},W,oe,56);if(Yt.length>=2){let S=Yt.length,C=new Ri(Yt.map(G=>G.tip)),j=new Ri(Yt.map(G=>G.grip));for(let G=0;G<3;G++)V(K=>{let J=K*(S-1),W=Yt[J|0],oe=Yt[Math.min(S-1,(J|0)+1)],ve=j.getPoint(K),Ne=C.getPoint(K),je=1-vt(W.age,oe.age,J%1)/.134,De=.65+.49*Math.exp(-72*(Ie-Ua[ee])**2);return[G===2?Ne.clone().lerp(ve,.12):Ne,Ne.clone().lerp(ve,G===2?.157:G?.056:.48),De*(je*je*(3-2*je))*Math.sin(K*2.51)]},G===2?[.13,.55,.94]:G?[.77,1.77,2.28]:[.073,.49,.91],G?.85:.38,(S-1)*4)}if(rn>.079&&L.y>-3.15&&Bt<0){let S=1-rn;for(let C=0;C<9;C++){let j=pt+C*2.4,G=.13+(.21+.31*Math.abs(Math.sin(C)))*S,K=L.clone().add(new ue(Math.sin(j)*G,.03+.096*Math.sin(S*3.1),Math.cos(j)*G));ct(K.x,K.z)>K.y||V(J=>[K.clone().addScaledVector(Zt(j),.19*J),K.clone().add(new ue(.088,.093,.05)),Math.sin(3.14*J)],Rt>.33?[.59,.68,.78]:[.37,.234,.103],rn*.59,4)}}let Z=[.64,1.77,2.4],re=Ie-Ua[ee];if(ee>=3&&ee<=11&&re>=0&&re<.49){let S=re/.49,C=ee===6||ee===11;for(let j of[-1,1])V(G=>{let K=_t+j*(.19+G*1.75),J=(.52+Math.sqrt(S)*(C?2.8:2))*(1-.2*G),W=oi.clone().addScaledVector(Zt(K),J);return W.y=Math.max(ct(W.x,W.z)+.074,-3.315)+.13*Math.sin(G*3.14)*(1-S),[W,W.clone().addScaledVector(Zt(K),-.16*(1-S)),Math.sin(G*3.14)]},Z,(C?.61:.35)*(1-S)**1.6,20)}let de=(S,C,j,G,K,J)=>{let W=new ue().crossVectors(C,Jt).normalize().multiplyScalar(G);V(oe=>{let ve=S.clone().addScaledVector(C,(oe-.5)*j);return[ve.clone().addScaledVector(W,oe-.83),ve.clone().addScaledVector(W,1-oe),Math.sin(oe*Math.PI)]},K,J,4)};if(kt&&kt.age<1.13){let S=kt.age,C=Math.min(1,S*10,(1.13-S)*4);for(let j=0;j<3;j++)V(G=>{let K=G*1.1,J=K*6.8+j*2.09-S*13,W=.28+.54*K+.084*Math.sin(S*17+j+K*8),oe=kt.p.clone().add(new ue(Math.sin(J)*W,2.45*K+.12,Math.cos(J)*W));return[oe,oe.clone().add(new ue(0,.27-.15*K,0)),Math.sin(Math.PI*G)]},j===1?Z:f,C*.69,42)}if(ee>=3&&ee<=6&&re>-.04&&re<.224){let S=(re+.04)/.264,C=ee%2?1:-1,j=1.07+.84*Math.sqrt(S),G=_t+C*(S-.51)*1.81;for(let K=0;K<2;K++)z(L,j-.12*K,K?.34:.045,.94+.18*S,G,2.6,f,(K?.44:.83)*Math.sin(S*Math.PI),C*(ee===6?1.28:.64))}if(ee===7&&re>0&&re<.29){let S=L.clone().addScaledVector(Ze,.49+Math.min(3.76,re*26));S.y+=.91,de(S,Ze,1.6,.119,Z,2*(1-re/.29));for(let C=0;C<2;C++)V(j=>{let G=L.clone().lerp(S,j);G.y+=.91*(1-j);let K=(C?.22:.06)*Math.sin(j*Math.PI);return[G,G.clone().add(new ue(Ze.z*K,K,-Ze.x*K)),Math.sin(j*Math.PI)]},Z,1.04*(1-re/.29),12)}if(ee===7&&re>=0&&re<.34)for(let S=0;S<2;S++)V(C=>{let j=C*7.6-19*re+S*Math.PI,G=.25*Math.sin(C*Math.PI),K=L.clone().addScaledVector(Ze,.28+C*Math.min(4.1,2.35+25*re));return K.x+=Ze.z*G*Math.cos(j),K.z-=Ze.x*G*Math.cos(j),K.y+=.94+G*Math.sin(j),[K,K.clone().add(new ue(0,.094,0)),Math.sin(C*Math.PI)]},Z,1.06*(1-re/.34));if(ba>0&&Qt){let S=2.72-ba;S<.38&&z(Qt,.18+S*4.75,.18,.09,Ra,3.65,Z,1.55*(1-S/.38),.12);let C=(j,G)=>[Qt.x+Math.cos(Ra)*j,Qt.y+G,Qt.z-Math.sin(Ra)*j,-1,j*.25+.5,G/2.35,Math.min(1,ba*5,(2.72-ba)*6)];for(let j=0;j<12;j++){let G=j/3-2,K=G+1/3;m+42<=ra.length&&(ra.set([...C(G,0),...C(G,2.35),...C(K,0),...C(G,2.35),...C(K,2.35),...C(K,0)],m),m+=42)}for(let j of[-1,1])V(G=>{let K=.46*(1-G),J=G*7.6+Ke*3.2+j*1.73,W=j*(1.51+K*Math.cos(J)),oe=Qt.clone().add(new ue(W*Math.cos(Ra),1.13+K*Math.sin(J)+.42*Math.sin(Ke*4+j),-W*Math.sin(Ra)));return[oe,oe.clone().add(new ue(0,-.128,0)),Math.sin(G*Math.PI)]},Z,.38*Math.min(1,ba*4));for(let j=0;j<24;j++){let G=(Ke*(.77+.23*Math.sin(j))+.618*j)%1,K=1.86*Math.sin(61*j)+.14*Math.cos(7*G+j),J=Ra,W=Qt.clone().add(new ue(K*Math.cos(J),.12+2.13*G,-K*Math.sin(J)));de(W,new ue(Math.cos(J)*Math.sin(j+G*6),1,-Math.sin(J)*Math.sin(j+G*6)),.14,.026,Z,1.3*Math.sin(G*3.14)*Math.min(1,ba*4))}for(let j=0;j<4;j++){let G=(Ke*.86+j*.31)%1;V(K=>{let J=(K-.5)*3.41,W=Ra,oe=Qt.y+G*2.17+.19*Math.cos(K*6.28+Ke*4+j)+.18*Math.sin(3.14*K),ve=Qt.clone().add(new ue(J*Math.cos(W),0,-J*Math.sin(W))).addScaledVector(Zt(W),.26*Math.sin(Math.PI*K)+.11*Math.sin(j+Ke*5+K*7));return[[ve.x,oe,ve.z],[ve.x,oe-.18,ve.z],Math.sin(K*3.14)*Math.sin(G*3.14)]},f,.29*Math.min(1,ba*5))}}if(ee===10&&Ie<.52){if(Ie>.058&&L.distanceToSquared(oi)>.32){let S=Ie/.52;V(C=>{let j=L.clone().lerp(oi,C);j.y+=.82+.25*Math.sin(C*5.5-S*6);let G=Ze.z*.14*Math.sin(C*4),K=-Ze.x*.14*Math.sin(C*4);return j.x+=G,j.z+=K,[j,j.clone().add(new ue(-G,.069,-K)),Math.sin(C*Math.PI)]},Z,1.71*(1-S),22)}if(Ie>.058){let S=(Ie-.058)/.462;for(let C=0;C<2;C++)z(L,.47+S*.81,.12-.05*C,.34+S*.82,_t+Math.PI*(C+S),2.49,Z,1.06*(1-S),C?.58:-.58,.035)}for(let S=-1;S<=1;S++)V(C=>{let j=L.clone().lerp(oi,C),G=Math.sin(C*7.1+Ie*7.5+S)*.3+S*.43;return j.x+=Math.cos(_t)*G,j.z-=Math.sin(_t)*G,j.y+=.87+.31*S+.38*Math.sin(C*4.34+Ie*7+S),[j,j.clone().add(new ue(0,.24,0)),Math.sin(C*3.14)]},f,.92*(1-Ie/.52));for(let S=0;S<14;S++){let C=(S*.618+Ie*.86)%1,j=L.clone().lerp(oi,C);j.x+=Ze.z*Math.cos(S*9)*.48,j.z-=Ze.x*Math.cos(S*9)*.48,j.y+=.86+.66*Math.sin(S*4+Ie*6),de(j,Ze,.46,.024,Z,Math.sin(C*Math.PI)*1.7*(1-Ie/.52))}}if(ee===11&&Ie>.32&&Ie<1.52&&et){let S=(Ie-.32)/.295%1;z(et.pos,1.13+.94*S,.29,.42+1.29*S,pt+S*4,4.83,f,1.06*Math.sin(S*3.14),Ta%2?1.62:-1.62)}if(ee===11&&et&&Ie>.25&&Ie<1.61){let S=Ie-.25,C=et.pos,j=Math.min(1,S*7,(1.61-Ie)*6);for(let G=0;G<3;G++)V(K=>{let J=K*4.18+S*6+G*2.094,W=.83+.36*K+.36*S,oe=C.clone().add(new ue(Math.sin(J)*W,.04+K*2.73+.17*Math.cos(Ke*6+G),Math.cos(J)*W));return[oe,oe.clone().add(new ue(.07*Math.sin(J),.18,.07*Math.cos(J))),Math.sin(K*Math.PI)*j]},G===2?Z:f,.39,38)}for(let S of ft){let C=Ke-S.hardHit;if(C>=0&&C<.419){let J=C/.419,W=S.hitAngle,oe=(1-J)**1.5;for(let ve=0;ve<3;ve++)z(S.pos,.52+1.48*Math.sqrt(J)+ve*.097,.28-ve*.098,.08+.11*ve,W+ve*2.09-1.9*J,1.65,ve===2?Z:f,.83*oe,.16,.045)}let j=S.pos.clone().add(new ue(0,S.role===4?3.04:2.34,0)),G=j.applyMatrix4(ia),K=Bt<0&&S.hp>0&&S.pos.distanceTo(L)<15&&G.z>0&&G.z<1&&Math.abs(G.x)<1&&Math.abs(G.y)<1;if(S.label.hidden===K&&(S.label.hidden=!K),K){let J=S.role===4;S.label.style.transform="translate3d("+(1+G.x)*50+"vw,"+(1-G.y)*50+"vh,0) translate(-50%,-100%)",S.uiHP!==S.hp&&(S.uiHP=S.hp,S.label.innerHTML=(J?"\u76D1\u519B":S.role===2?"\u5F13\u536B":"\u7981\u519B")+'<i style="width:'+S.hp/S.max*100+'%"></i>')}if(S.order&&S.hp>0){let J=S.order;J.targets.forEach((W,oe)=>{let ve=J.t-oe*.216;if(ve<0)return;let Ne=J.radius,je=Math.min(1,ve/1.13);if(ve<1.13){z(W,Ne,.17,.087,0,6.284,N,.85+je*.71),z(W,Ne*je,.14,.111,0,6.284,R,je*1.29);for(let De=0;De<4;De++)z(W,Ne*.88,.062,.125,ve*1.47+De*1.571,1.31,R,.9)}else if(ve<1.62){let De=(ve-1.13)/.49;z(W,Ne*Math.sqrt(De),.44,.11+.32*(1-De),ve,6.284,N,(1-De)*3,.05,.081),z(W,Ne,.32,.14,ve*3,6.284,R,(1-De)*1.8)}})}else if(S.phase===2&&S.role!==2&&S.hp>0){let J=S.age/.54;if(S.role===4&&S.age>.43&&S.age<.91){let W=(S.age-.43)/.48;for(let oe=0;oe<2;oe++)z(S.pos,1.12+3.1*Math.sqrt(W)-oe*.19,.34-oe*.21,.14+.4*(1-W),S.yaw,4.76,oe?R:N,1.31*(1-W),-.12,.058)}z(S.pos,S.role===4?4.1:2.4,.22,.085,0,6.284,N,Math.min(J,1)*Math.max(0,1.9-J)),J>.66&&z(S.pos,1.8+(J-.66)*.83,.34,1.03,S.yaw,3.1,S.role===4?R:N,Math.max(0,1.7-J),.83)}}for(let S=ri.length-1;S>=0;S--){let C=ri[S];if(C.age+=o,C.age>.36){ri.splice(S,1);continue}let j=C.age/.36,G=C.heavy?1.38:1;if(!C.block&&j<.72){let J=j/.72;z(C.p,(.19+.72*Math.sqrt(J))*G,.135*G*(1-J),0,C.bearing+C.side*(1.1+J),2.25,C.heavy?[2.5,1.42,.51]:Z,1.21*(1-J)**1.4,C.side*.81*G)}let K=new ue(Math.cos(C.bearing),0,-Math.sin(C.bearing));if(j<.6){let J=new ue().crossVectors(Jt,K).normalize(),W=(1-j/.6)**1.6;if(j<.36){let oe=K.clone().multiplyScalar(C.side*.83).addScaledVector(J,.57);for(let ve of[-1,1])de(C.p,oe.clone().multiplyScalar(ve),(.31+.78*Math.sqrt(j))*G,.095*(1-j),C.block?Z:[2.5,2.2,1.7],2.8*(1-j/.36))}if(C.heavy||C.block){let oe=G*(.19+1.07*Math.sqrt(j));for(let ve of[-1,1])V(Ne=>{let je=ve*(Ne*2.17+.45)+j*2.2,De=K.clone().multiplyScalar(Math.cos(je)).addScaledVector(J,Math.sin(je));return[C.p.clone().addScaledVector(De,oe),C.p.clone().addScaledVector(De,oe-.11*Math.sin(Ne*Math.PI)),Math.sin(Ne*Math.PI)]},C.block?Z:R,1.77*W,16)}for(let oe=0;oe<2;oe++)V(ve=>{let Ne=ve*6.283,je=C.side*.82,De=G*(.06+Math.sqrt(j)*.76)*(oe?.64:1),Fe=K.clone().multiplyScalar(Math.cos(Ne)*De).addScaledVector(J,Math.sin(Ne)*De*(C.block?1:.65));return[C.p.clone().add(Fe),C.p.clone().addScaledVector(Fe,oe?.39:.86),C.block?1:.61+.37*Math.cos(Ne*2+je)]},oe?R:Z,W*(oe?.72:1.63),24)}if(j<.52)for(let J of[-1,1]){let W=K.clone().multiplyScalar(J*.88).setY(C.side*(J===1?.57:.96)).normalize();de(C.p,W,G*(J===1?1.94:1.06)*Math.sin(Math.PI*Math.sqrt(j/.52)),J===1?.13:.076,J===1?Z:R,5*(1-j/.52))}for(let J=0;J<(C.heavy?15:8);J++){let W=2.39996*J+j*.34,oe=K.clone().multiplyScalar(Math.cos(W)).setY(Math.sin(W)*.85+.25).addScaledVector(Zt(C.bearing),Math.cos(J*1.94)*.58),ve=C.p.clone().addScaledVector(oe,(.17+1.48*j*(1.42-.63*j))*(.7+.39*Math.cos(J*3.22))*G);ve.y-=j*j*.61,oe.y-=j*.6,de(ve,oe,.038+.44*(1-j)**2,.019+.028*(1-j),C.block||J%4===0?Z:R,4*(1-j)**1.35)}}for(let S of Na)if(!(S.age<0||S.age>1.78))for(let C=0;C<21;C++){let j=(S.age-.014*C)/(1+.46*Math.abs(Math.cos(C*3.7)));if(j<=0||j>=1)continue;let G=S.height*(.37+.51*(C*.618%1)),K=S.age,J=Zt(S.dir+Math.sin(C*4.21)*.83),W=S.p.clone().addScaledVector(J,G*(.12+j*.67));W.y=vt(S.p.y+G,ct(W.x,W.z),j*j),W.x+=.23*Math.sin(K*5+C),J.y=Math.sin(C+8*K),de(W,J,.105,.058,C%3?[.24,.39,.067]:[.46,.29,.084],1-j*j)}for(let S of Dn)V(C=>{let j=S.p.clone().addScaledVector(S.dir,-C*1.95);return[j,j.clone().add(new ue(0,.126,.04)),1-C]},N,4,8);if(Bt<0){for(let S of to)if(S.distanceTo(L)<36)for(let C=0;C<3;C++)z(S,1.7+C*.12,.137,.12+.045*C,Ke,6.284,R,.6+.32*Math.sin(Ke*3+C));for(let[S,C]of Hi.entries())!Wi.has(S)&&C.distanceTo(L)<16&&z(C,.19,.085,1.53+.08*Math.sin(Ke*2),Ke*3,4.7,R,1.32,.21)}if(L.y<-3.28&&en<.49&&Li(L.x,L.z)){let S=Ie<.55;for(let C=0;C<19;C++){let j=pt+(S?1.96:6.28)*(C*.618034%1-.5),G=Math.sin(j),K=Math.cos(j),J=.24+.23*(.5+.5*Math.sin(12.27*C)),W=en/J;if(W>=1)continue;let oe=.22+W*(.41+.34*Math.sin(C*3.49)+(S?1.27:.46));V(ve=>{let Ne=4*W*(1-W)*(.23+.18*Math.sin(C*5.3)+(S?.3:.09)),je=oe-ve*.054,De=new ue(L.x+G*je,-3.333+Ne-.062*ve,L.z+K*je);return[De,De.clone().add(new ue(.029*K,.016,-.029*G)),1-ve]},[.45,.74,.84],1.1*(1-W),3)}}for(let[S,C,j,G]of $a){let K=Ke-j;if(!(K>.43||G<=0))for(let J=0;J<6;J++){let W=K/(.25+.165*Math.abs(Math.sin(J*5.2)));if(W>=1)continue;let oe=Math.sin(J*7.66+j),ve=Math.cos(J*7.66+j);V(Ne=>{let je=new ue(S+oe*(.07+W*.31),-3.325+W*(1-W)*(.57+.24*Ne)*G,C+ve*(.07+W*.31));return[je,je.clone().add(new ue(.019,.009,.022)),1-Ne]},[.51,.72,.86],1.1*(1-W),3)}}if(!m)return;a.writeBuffer(Il,0,ra,0,m);let pe=r.beginRenderPass({colorAttachments:[{view:Da.createView(),loadOp:"load",storeOp:"store"}],depthStencilAttachment:{view:Ya.createView(),depthLoadOp:"load",depthStoreOp:"store"}});pe.setPipeline(Rl),pe.setBindGroup(0,wd),pe.setVertexBuffer(0,Il),pe.draw(m/7),pe.end()}let ss=0,bp=performance.now(),pp=0,Ad=p(We.getBindGroupLayout(0),En[0]),Cl=t.createQuerySet({type:"occlusion",count:1}),kl=t.createBuffer({size:256,usage:i.QUERY_RESOLVE|i.COPY_SRC}),Ed=Array.from({length:4},()=>t.createBuffer({size:8,usage:i.MAP_READ|i.COPY_DST})),os=-100,rr=!0,Pl=new ue,Nl=new ue,wo=0;function Td(r){let o=Ed[Et%4];if(o.mapState!=="unmapped")return;let m=r.beginRenderPass({colorAttachments:[],depthStencilAttachment:{view:Ya.createView(),depthReadOnly:!0},occlusionQuerySet:Cl});m.setPipeline(We),m.setBindGroup(0,Ad),m.beginOcclusionQuery(0),m.draw(4),m.endOcclusionQuery(),m.end(),r.resolveQuerySet(Cl,0,1,kl,0),r.copyBufferToBuffer(kl,0,o,0,8);let f=wo,R=Et,N=Re.clone(),I=Jt.clone();return()=>o.mapAsync(GPUMapMode.READ).then(()=>{f===wo&&R>os&&(rr=new BigUint64Array(o.getMappedRange())[0]>0n,os=R,Pl.copy(N),Nl.copy(I)),o.unmap()}).catch(()=>{rr=!0})}function Dl(r){ml(r),bd(),On=zn=0;let o=t.createCommandEncoder();if(Jc=qc[Cr.run(o,r)],Nc||(di(o,4),Nc=!0),ns&&di(o,1,!1,!0),o.copyTextureToTexture({texture:Dc},{texture:Tn},[4096,4096]),di(o,1),yo){let I=o.beginComputePass();I.setPipeline(xe),I.setBindGroup(0,jh),I.dispatchWorkgroups(40,12,40),I.end()}Et||(wo++,rr=!0,os=-100);let m=Qa.setFromProjectionMatrix(ia,ca).intersectsBox(hd)&&yl(nr,!1),f=m&&(rr||Et-os>6||Re.x>16||Pl.distanceToSquared(Re)>.85||Nl.dot(Jt)<.9997);Ja>.018&&zc(o,3),go=f&&yl(ar,!0),go&&zc(o,2),di(o,0);let R=m&&Re.x<17&&(Et%4===0||!rr)?Td(o):null;if(f){let I=[nr.x,nr.y,0];o.copyTextureToTexture({texture:Da,origin:I},{texture:Pr,origin:I},[nr.w,nr.h]),o.copyTextureToTexture({texture:Ya},{texture:kr},[ut,st]),di(o,0,!0)}Md(o),Sd(o,r);function N(I,V,...z){let Z=o.beginRenderPass({colorAttachments:z.map(re=>_o(re))});Z.setPipeline(I),Z.setBindGroup(0,V),Z.draw(3),I===Mn&&(Z.setPipeline(we),Z.draw(4,Br.length)),Z.end()}N(Qe,Ys,Fr,Lr),N(Ve,Ys,Nr),N(Mn,Xc,Dr),N(At,Kc[ss],c.getCurrentTexture(),Ur[1-ss]),ss=1-ss,a.submit([o.finish()]),R?.(),Et++,Nh={edict:ft[4].order?.targets.length||0,felled:Na.filter(I=>I.age>=0).length,treeCount:Na.length,marks:$a.filter(I=>Ke-I[2]<.85&&I[3]<0).length,cameraLength:Rn,showRiver:f,mirrorNeeded:go,parries:co,bag:[...lt.bag],doors:Pn.map(I=>I.f),sounds:b.ready(),clip:_e,action:ee,charge:Un,cool:Array.from(Sa),fx:sn.length,attack:Ie,gpu:e.info?.architecture,vendor:e.info?.vendor,W:yn.width,H:yn.height,hp:Fa,enemy:ft.map(I=>I.hp),drawCount:On,faces:zn,eye:Re.toArray(),hero:L.toArray(),view:Bt,frame:Et}}function Fl(){lt.draw(),Ea("hud").classList.toggle("modal",!!lt.page||!!La)}Yi(Ma.has("view")?Number(Ma.get("view")):-1),!Ma.has("test")&&!Ma.has("play")&&!Ma.has("view")&&Jr("hall"),window.probe={logbook:lt,climate:gt,command:Jr,getState:()=>({elapsed:Nn,hp:Fa,observer:La,heading:pt,hold:Aa,yaw:Wt,move:Kt,clock:kn,wind:Gr,rain:Rt,standing:Ja,air:Ct,near:jt}),choose:Yi,frameDraw:Dl,done:()=>a.onSubmittedWorkDone(),stats:()=>Nh,travel:ji,simulate:ml,act:Qi,hero:L,canvas:yn},vn("#intro").hidden=!0,Ea("hud").hidden=Ma.has("test");let So=performance.now(),Ao=0;function cs(r){if(Cc)return;if(ua||lt.page&&!["hall","env"].includes(lt.page)){So=r,Fl(),requestAnimationFrame(cs);return}if(Ao>=3){requestAnimationFrame(cs);return}Ao++;let o=Nt((r-So)*.001,.001,.083);So=r,Dl(o),a.onSubmittedWorkDone().then(()=>Ao--),Fl(),requestAnimationFrame(cs)}Ma.has("test")||requestAnimationFrame(cs)}cp().catch(Hs);window.addEventListener("error",b=>Hs(b.message));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

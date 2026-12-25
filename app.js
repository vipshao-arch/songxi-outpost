function Bh(u,e){let t=e.clips[0][2],a=(u.length-t)/10,n=e.n*10,r=u.slice(t);for(let s=0;s<10;s++)for(let c=0,l=t+s;c<a;c++,l+=10)u[l]=r[s*a+c];for(let s=t+n;s<u.length;s+=10){for(let c=s;c<s+6;c+=2){let l=u[c]+u[c-n];u[c]=l,u[c+1]+=u[c-n+1]+(l>>8)}for(let c=s+6;c<s+10;c++)u[c]+=u[c-n]}return u}function jh(u){let e=u.length/8,t=new Uint16Array(e*4);for(let a=0;a<4;a++){let n=0;for(let r=0,s=a;r<e;r++,s+=4)n=n+u[2*a*e+r]+(u[(2*a+1)*e+r]<<8)&65535,t[s]=n}return new Uint8Array(t.buffer)}var Tr={core:{c47d9bcc8572dd765:[3868436,{"arms2.bin":[0,87380],"arms3.bin":[87380,43692],"arms4.bin":[131072,21844],"banks.bin":[152916,1737488],"body2.bin":[1890404,349524],"body3.bin":[2239928,349524],"body4.bin":[2589452,349524],"colliders.json":[2938976,25432],"field.bin":[2964408,3145728]}],c089b47adfda48044:[1501412,{"gust.bin":[0,10391688]}],c8877f74c2dd4dcb9:[493466,{"pose.bin":[0,71580],"rig.bin":[71580,1128716]}],c0d93823de125ae17:[28122,{"understory.bin":[0,77756]}],ceacd79a23da2beb8:[207180,{bronze:[0,207174]}],ca4c093dc3c1ccb73:[2093419,{"ground.bin":[0,2045682],"guard2.bin":[2045682,2378208]}],c36c2d2281462a008:[1939359,{"guard3.bin":[0,3702512]}],ca131e63f16271594:[2100265,{"guard4.bin":[0,4001628],"guards.json":[4001628,1114]}],c5123eae7ec48a2d6:[4801307,{"transport.bin":[0,12648400]}]},desktop:{d952ff95857055e52:[1317654,{"valley.json":[0,3225629],"focus.json":[3225629,5224],"tiers.json":[3230853,13573]}],dc9f5422787c274ca:[2078323,{"focus.bin":[0,11854035]}],d0ed53da5595617c7:[2885306,{"tiers.bin":[0,6724176]}],d7d6d76fd14279d11:[13896615,{"g0.bin":[0,23285043]}],dd782a7656dd03345:[11608133,{"g1.bin":[0,23471243]}],d4ece8a79161939e4:[10344355,{"g2.bin":[0,22468433]}],d18c8ecc7912f43b5:[9725765,{"g3.bin":[0,23004476]}],df99c6d724b4c97b0:[10041683,{"g4.bin":[0,23971441]}],dea3afb506d3c8070:[10642975,{"g5.bin":[0,23944298]}],ddff360ab6a69cac7:[3779424,{"g6.bin":[0,3782429],0:[3782429,349552],1:[4131981,174776],2:[4306757,174776],3:[4481533,174776],4:[4656309,349552],5:[5005861,349552],6:[5355413,174776],7:[5530189,349552],9:[5879741,174776]}],d767cfbe6ef9c89ad:[4536617,{10:[0,349552],12:[349552,349552],13:[699104,174776],14:[873880,349552],16:[1223432,349552],17:[1572984,174776],18:[1747760,174776],19:[1922536,349552],21:[2272088,349552],23:[2621640,349552],24:[2971192,174776],26:[3145968,349552],27:[3495520,174776],29:[3670296,349552],30:[4019848,174776],31:[4194624,174776],32:[4369400,174776],33:[4544176,174776],34:[4718952,349552],35:[5068504,349552],36:[5418056,174776],37:[5592832,349552],38:[5942384,174776]}],d6e11a92f0465fa50:[4751095,{39:[0,174776],40:[174776,349552],41:[524328,174776],42:[699104,174776],43:[873880,349552],44:[1223432,174776],45:[1398208,174776],46:[1572984,349552],47:[1922536,349552],48:[2272088,174776],49:[2446864,349552],50:[2796416,174776],51:[2971192,174776],52:[3145968,349552],53:[3495520,349552],54:[3845072,174776],57:[4019848,349552],58:[4369400,349552],59:[4718952,174776],60:[4893728,174776],61:[5068504,349552],62:[5418056,174776],63:[5592832,174776],64:[5767608,349552]}],db09ce92f819ca8fa:[4742505,{65:[0,174776],66:[174776,174776],67:[349552,349552],68:[699104,174776],69:[873880,174776],70:[1048656,349552],71:[1398208,174776],72:[1572984,174776],73:[1747760,349552],74:[2097312,174776],75:[2272088,174776],76:[2446864,349552],77:[2796416,174776],78:[2971192,174776],79:[3145968,349552],80:[3495520,174776],81:[3670296,174776],83:[3845072,174776],84:[4019848,174776],85:[4194624,349552],86:[4544176,174776],87:[4718952,174776],89:[4893728,174776],90:[5068504,349552],91:[5418056,174776],92:[5592832,174776],93:[5767608,349552]}],d7b96a90520983c7d:[4861666,{94:[0,174776],95:[174776,349552],96:[524328,174776],97:[699104,349552],98:[1048656,174776],99:[1223432,174776],100:[1398208,349552],101:[1747760,174776],102:[1922536,174776],103:[2097312,349552],104:[2446864,174776],105:[2621640,174776],106:[2796416,349552],107:[3145968,174776],108:[3320744,174776],109:[3495520,174776],110:[3670296,349552],111:[4019848,174776],112:[4194624,174776],113:[4369400,349552],114:[4718952,174776],115:[4893728,174776],116:[5068504,349552],117:[5418056,174776],118:[5592832,174776],119:[5767608,349552]}],d51f46304867487dc:[4672603,{120:[0,174776],121:[174776,174776],122:[349552,349552],123:[699104,174776],124:[873880,174776],125:[1048656,349552],126:[1398208,174776],127:[1572984,174776],128:[1747760,349552],129:[2097312,174776],130:[2272088,174776],131:[2446864,349552],132:[2796416,174776],133:[2971192,174776],134:[3145968,349552],135:[3495520,174776],136:[3670296,174776],137:[3845072,349552],138:[4194624,174776],139:[4369400,174776],140:[4544176,349552],141:[4893728,174776],142:[5068504,174776],143:[5243280,349552],144:[5592832,174776],145:[5767608,174776]}],d8c524d79541aeb60:[4861355,{146:[0,349552],147:[349552,174776],148:[524328,174776],149:[699104,349552],150:[1048656,174776],151:[1223432,174776],152:[1398208,349552],153:[1747760,174776],154:[1922536,174776],155:[2097312,349552],156:[2446864,174776],157:[2621640,174776],158:[2796416,349552],159:[3145968,174776],160:[3320744,174776],161:[3495520,349552],162:[3845072,174776],163:[4019848,1398100],164:[5417948,174776],165:[5592724,174776],166:[5767500,349552]}],d24ad7c008dd723b7:[338505,{167:[0,174776],168:[174776,174776],169:[349552,174776],170:[524328,43704]}]},lite:{l5d93bf3b24833f1e:[1310698,{"lite.json":[0,3223836]}],labb392d658afa17e:[4337862,{"l0.bin":[0,5858322]}],l76ab4cd9da833944:[3895712,{"l1.bin":[0,5994543]}],l025160c4765f033b:[235958,{"l10.bin":[0,345062]}],l25c50055230f3300:[4125070,{"l2.bin":[0,5918416]}],lc036cede94771bcf:[4046266,{"l3.bin":[0,5999859]}],l0f0c9f4827ae6c32:[4244243,{"l4.bin":[0,5997649]}],l8b1023c61f7d4791:[4241064,{"l5.bin":[0,5956795]}],l9bff7e119f33803e:[4133308,{"l6.bin":[0,5966005]}],l8452f0d70a3709a5:[3558597,{"l7.bin":[0,5992828]}],l36a646bb7ba08ba5:[3744662,{"l8.bin":[0,5786593]}],lfec4c4ae4b0f2c81:[3518644,{"l9.bin":[0,5892114],0:[5892114,168242]}],l1bb14dd115e17577:[6176114,{1:[0,190950],2:[190950,144896],3:[335846,29334],4:[365180,267220],5:[632400,334782],6:[967182,169856],7:[1137038,242892],9:[1379930,28848],10:[1408778,87818],12:[1496596,283574],13:[1780170,90256],14:[1870426,184982],16:[2055408,241568],17:[2296976,30416],18:[2327392,212658],19:[2540050,166766],21:[2706816,37950],23:[2744766,32812],24:[2777578,44524],26:[2822102,69534],27:[2891636,60558],29:[2952194,26222],30:[2978416,26972],31:[3005388,24414],32:[3029802,174968],33:[3204770,27108],34:[3231878,35978],35:[3267856,54406],36:[3322262,43266],37:[3365528,20606],38:[3386134,19290],39:[3405424,71800],40:[3477224,26708],41:[3503932,15612],42:[3519544,106464],43:[3626008,40898],44:[3666906,27018],45:[3693924,163218],46:[3857142,52002],47:[3909144,87346],48:[3996490,139528],49:[4136018,48598],50:[4184616,39578],51:[4224194,43212],52:[4267406,90488],53:[4357894,10780],54:[4368674,16308],57:[4384982,125992],58:[4510974,26428],59:[4537402,24812],60:[4562214,138936],61:[4701150,6380],62:[4707530,20124],63:[4727654,157868],64:[4885522,49960],65:[4935482,39872],66:[4975354,141728],67:[5117082,50846],68:[5167928,33512],69:[5201440,86370],70:[5287810,37988],71:[5325798,26504],72:[5352302,107362],73:[5459664,47690],74:[5507354,18230],75:[5525584,114962],76:[5640546,49472],77:[5690018,33058],78:[5723076,100732],79:[5823808,35896],80:[5859704,26798],81:[5886502,179992],83:[6066494,37266],84:[6103760,76114]}],lc3c307a25d0ce7a9:[6187755,{85:[0,31408],86:[31408,18234],87:[49642,167480],89:[217122,120078],90:[337200,50514],91:[387714,38970],92:[426684,104668],93:[531352,42652],94:[574004,24152],95:[598156,77314],96:[675470,64224],97:[739694,34044],98:[773738,29800],99:[803538,175670],100:[979208,53734],101:[1032942,35498],102:[1068440,122218],103:[1190658,48170],104:[1238828,26430],105:[1265258,163116],106:[1428374,30334],107:[1458708,32438],108:[1491146,24722],109:[1515868,143870],110:[1659738,53578],111:[1713316,41390],112:[1754706,116320],113:[1871026,19540],114:[1890566,57918],115:[1948484,128594],116:[2077078,53584],117:[2130662,42142],118:[2172804,118546],119:[2291350,38958],120:[2330308,18622],121:[2348930,123084],122:[2472014,49626],123:[2521640,35630],124:[2557270,136150],125:[2693420,42288],126:[2735708,30700],127:[2766408,124026],128:[2890434,46458],129:[2936892,31076],130:[2967968,120960],131:[3088928,15404],132:[3104332,32672],133:[3137004,161846],134:[3298850,58236],135:[3357086,44588],136:[3401674,154934],137:[3556608,58934],138:[3615542,13618],139:[3629160,159932],140:[3789092,42210],141:[3831302,32816],142:[3864118,94186],143:[3958304,26944],144:[3985248,28620],145:[4013868,109100],146:[4122968,42614],147:[4165582,31506],148:[4197088,75242],149:[4272330,40914],150:[4313244,15124],151:[4328368,155470],152:[4483838,26794],153:[4510632,35508],154:[4546140,83696],155:[4629836,30460],156:[4660296,38506],157:[4698802,112074],158:[4810876,30512],159:[4841388,49816],160:[4891204,134344],161:[5025548,36274],162:[5061822,26782],163:[5088604,788718],164:[5877322,16746],165:[5894068,106808],166:[6000876,15750],167:[6016626,21276],168:[6037902,95158],169:[6133060,49404],170:[6182464,5900]}],l77d03c0eb1253a75:[67543,{bannerv:[0,123800],banneri:[123800,65045],"banner.json":[188845,285]}]},upgrade:{ue1e1a4fae96678ef:[21293040,{0:[0,22020096]}],u73234acabab8ab4e:[3749096,{1:[0,2621440],2:[2621440,2621440],3:[5242880,524288]}],ucbef3f87931a5914:[5134662,{4:[0,5242880]}],u896f0ecba4699fa6:[5183268,{5:[0,5242880]}],ube7ddd90ca4fb14b:[1753006,{6:[0,2621440]}],uaa1958c3dd4efe1b:[21289340,{7:[0,22020096]}],u1208b7bf1a190c47:[1575047,{9:[0,2621440]}],u7464e3995279d50b:[19549511,{10:[0,22020096]}],ue4e2325ca9adf2bb:[5113807,{12:[0,5242880]}],uf38f0bbcc1eb0c30:[1544405,{13:[0,2621440]}],ue1045af1e1678eba:[4931447,{14:[0,5242880]}],ud9f8672db81cc0c7:[5454483,{16:[0,5242880],17:[5242880,524288]}],uace48fc40a4c6d56:[1811928,{18:[0,2621440]}],u1515861c1277ff78:[5137802,{19:[0,5242880]}],uc49eade53c0345c2:[4754254,{21:[0,5242880]}],ua20940f812432fea:[1277544,{23:[0,1048576],24:[1048576,524288]}],uf2fd9d4cd9bd91cf:[2920748,{26:[0,5242880]}],u51d95bae248fe994:[1288122,{27:[0,2621440],29:[2621440,1048576],30:[3670016,524288],31:[4194304,524288]}],u5cf95e6d11c48b2d:[2194853,{32:[0,2621440],33:[2621440,524288]}],ucd4b31ec5c5f3707:[4784928,{34:[0,5242880]}],ucc29208228c35aa9:[2177618,{35:[0,5242880]}],uc255cfc595c7f765:[562211,{36:[0,11010048]}],u01e917fdf8e9a906:[2766324,{37:[0,5242880],38:[5242880,524288]}],uecdd8ed62f4b0a71:[1862802,{39:[0,2621440],40:[2621440,1048576],41:[3670016,524288]}],u3aa1a83375e42c3e:[1304021,{42:[0,2621440]}],ucf2e093245492c6d:[4088624,{43:[0,5242880],44:[5242880,524288]}],u362cf260ebe23899:[1729317,{45:[0,2621440]}],u3b16ce665eb2d72a:[4871630,{46:[0,5242880]}],u00d70fe290b096bb:[1856090,{47:[0,5242880]}],u49f2b17d9fa8c33c:[2479098,{48:[0,2621440],49:[2621440,1048576],50:[3670016,524288],51:[4194304,524288]}],u9bf1e1646487345f:[4698181,{52:[0,5242880]}],uf4893a3e32110ae0:[4819043,{53:[0,5242880]}],u514e7695057c45d8:[1646977,{54:[0,2621440]}],u1a7456ab5656b3c9:[4865973,{57:[0,5242880]}],u6d0c1b0fe6b11132:[5084417,{58:[0,5242880],59:[5242880,524288]}],u9b12bea8b3937cdb:[1640967,{60:[0,2621440]}],u6ef1eed22e39b43f:[4614393,{61:[0,5242880],62:[5242880,524288]}],ua3622f3e2a81017c:[1593035,{63:[0,2621440]}],uc991b9bacc53afea:[4925243,{64:[0,5242880],65:[5242880,524288]}],uf9096fa8e61b3e01:[1611526,{66:[0,2621440]}],u90f18f5dbf8e0f21:[5201216,{67:[0,5242880],68:[5242880,524288]}],u0c42bed13f49ef23:[1794519,{69:[0,2621440],70:[2621440,1048576],71:[3670016,524288]}],ud796ba23976592f0:[16e5,{72:[0,2621440]}],u20c19c6671b8408c:[5170555,{73:[0,5242880],74:[5242880,524288]}],ucde8755aafed7194:[1548385,{75:[0,2621440]}],ubd49bf81b266578a:[5152839,{76:[0,5242880],77:[5242880,524288]}],u92437dc63dddcce4:[1764353,{78:[0,2621440],79:[2621440,1048576],80:[3670016,524288]}],uaeab63884bd90160:[2853431,{81:[0,2621440],83:[2621440,524288],84:[3145728,2621440]}],u913bffc49334d96b:[3567683,{85:[0,1048576],86:[1048576,524288],87:[1572864,2621440]}],ua62b969a6b1f8d61:[2946624,{89:[0,2621440],90:[2621440,1048576],91:[3670016,524288]}],uec217818d50fd7a5:[1283405,{92:[0,2621440]}],u1751116d991a2211:[4270864,{93:[0,5242880],94:[5242880,524288]}],uaf26bd1e58a5763c:[1995294,{95:[0,5242880]}],u988f3e2f732948fe:[1553210,{96:[0,2621440],97:[2621440,1048576],98:[3670016,524288]}],u5707caa4720169d2:[1807201,{99:[0,2621440]}],u16c3d0aa5cc095ce:[5372987,{100:[0,5242880],101:[5242880,524288]}],u6fdb816e559ef38e:[1619639,{102:[0,2621440]}],u80e71e4737cee6bf:[5273505,{103:[0,5242880],104:[5242880,524288]}],u9ecf31f975d57851:[1783117,{105:[0,2621440]}],u74361cfc9776d688:[5192670,{106:[0,5242880],107:[5242880,524288]}],u743bb6bcc490e9fa:[3264508,{108:[0,524288],109:[524288,2621440],110:[3145728,1048576],111:[4194304,524288]}],u651e98198e1c1ef7:[2720573,{112:[0,2621440],113:[2621440,1048576],114:[3670016,524288]}],uafeec3ff424678be:[2954798,{115:[0,2621440],116:[2621440,1048576],117:[3670016,524288]}],ueeb46045848bf9ad:[1299465,{118:[0,2621440]}],uc04b19cca6d48070:[4247483,{119:[0,5242880],120:[5242880,524288]}],ufd4dbd0d64e10d79:[2802249,{121:[0,2621440],122:[2621440,1048576],123:[3670016,524288]}],u96ab0adcd560d510:[1659227,{124:[0,2621440]}],u0eb82f570f71c69b:[5069375,{125:[0,5242880],126:[5242880,524288]}],u5058d78e00b0f08e:[1682085,{127:[0,2621440]}],ud4d2de10f8a0764b:[4879672,{128:[0,5242880]}],u753dec1f79db6f2f:[2790474,{129:[0,2621440],130:[2621440,2621440]}],u59e77b061c6008b7:[3731069,{131:[0,1048576],132:[1048576,524288],133:[1572864,2621440],134:[4194304,1048576],135:[5242880,524288]}],ub0908348107636b6:[1719702,{136:[0,2621440]}],u49fd115f3c286da6:[5347964,{137:[0,5242880],138:[5242880,524288]}],u753269a386bf8a5a:[1726476,{139:[0,2621440]}],u5fe1b7b17ea8ce61:[5194556,{140:[0,5242880],141:[5242880,524288]}],u6983667c195ac17c:[2456675,{142:[0,2621440],143:[2621440,1048576],144:[3670016,524288]}],u91663844478d5813:[1899233,{145:[0,2621440],146:[2621440,1048576],147:[3670016,524288]}],u9b695a92c8fb61ab:[1437180,{148:[0,2621440]}],u08c78b96ef31ffc8:[5168780,{149:[0,5242880],150:[5242880,524288]}],ua4346e62bfdd0c0e:[1710837,{151:[0,2621440]}],u81c88f717ba31cc0:[5029100,{152:[0,5242880],153:[5242880,524288]}],ubf4c12f2ca8b90f2:[1264548,{154:[0,2621440]}],ub68539aeb5ee58b3:[4161989,{155:[0,5242880],156:[5242880,524288]}],u8bae236c25136727:[2809338,{157:[0,2621440],158:[2621440,1048576],159:[3670016,524288]}],ua1c94b47df13d7b5:[1728331,{160:[0,2621440]}],ua1e7b8792e53a260:[4774857,{161:[0,5242880]}],u1380ffa844cbbd68:[3291692,{162:[0,2621440],164:[2621440,524288],165:[3145728,2621440]}],u0c824d8acfce57a9:[913121,{166:[0,1048576],167:[1048576,524288]}]}};var hd=1;var dd=3;var Pc=0,Nc=1,Dc=2,Fc=3,Lc=4,Uc=5,Oc=6,zc=7,fd=0,ud=1,bd=2;var Qc=1,$c=2,el=3,tl=4,al=5,nl=6,il=7;var rl=300;var pd=302;var Bc=1e3,kr=1001,jc=1002;var md=1006;var gd=1008;var sl=1009;var xd=1023;var Dr=2300,Js=2301,qs=2302,Gc=2303,Vc=2400,Hc=2401,Wc=2402;var ol="",va="srgb",qc="srgb-linear",Xc="linear",Xs="srgb";var Sn=2e3,Ma=2001;var zf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(zf.Float16Array=Float16Array);function Bf(u){return ArrayBuffer.isView(u)&&!(u instanceof DataView)}function Jc(u){return document.createElementNS("http://www.w3.org/1999/xhtml",u)}var Gh={},Ks=null;function yd(u){let e=u[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=u[1];t&&t.isStackTrace?u[0]+=" "+t.getLocation():u[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return u}function Nt(...u){u=yd(u);let e="THREE."+u.shift();if(Ks)Ks("warn",e,...u);else{let t=u[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...u)}}function It(...u){u=yd(u);let e="THREE."+u.shift();if(Ks)Ks("error",e,...u);else{let t=u[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...u)}}function An(...u){let e=u.join(" ");e in Gh||(Gh[e]=!0,Nt(...u))}var jf={[Pc]:Pc,[Dc]:Oc,[Lc]:Lc,[Fc]:Uc,[Nc]:Nc,[Oc]:Dc,[zc]:zc,[Uc]:Fc},Fr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let a=this._listeners;a[e]===void 0&&(a[e]=[]),a[e].indexOf(t)===-1&&a[e].push(t)}hasEventListener(e,t){let a=this._listeners;return a===void 0?!1:a[e]!==void 0&&a[e].indexOf(t)!==-1}removeEventListener(e,t){let a=this._listeners;if(a===void 0)return;let n=a[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let a=t[e.type];if(a!==void 0){e.target=this;let n=a.slice(0);for(let r=0,s=n.length;r<s;r++)n[r].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vh=1234567,Pr=Math.PI/180,Lr=180/Math.PI;function fo(){let u=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(Xt[u&255]+Xt[u>>8&255]+Xt[u>>16&255]+Xt[u>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[a&255]+Xt[a>>8&255]+Xt[a>>16&255]+Xt[a>>24&255]).toLowerCase()}function Pe(u,e,t){return Math.max(e,Math.min(t,u))}function cl(u,e){return(u%e+e)%e}function Gf(u,e,t,a,n){return a+(u-e)*(n-a)/(t-e)}function Vf(u,e,t){return u!==e?(t-u)/(e-u):0}function Nr(u,e,t){return(1-t)*u+t*e}function Hf(u,e,t,a){return Nr(u,e,1-Math.exp(-t*a))}function Wf(u,e=1){return e-Math.abs(cl(u,e*2)-e)}function qf(u,e,t){return u<=e?0:u>=t?1:(u=(u-e)/(t-e),u*u*(3-2*u))}function Xf(u,e,t){return u<=e?0:u>=t?1:(u=(u-e)/(t-e),u*u*u*(u*(u*6-15)+10))}function Jf(u,e){return u+Math.floor(Math.random()*(e-u+1))}function Kf(u,e){return u+Math.random()*(e-u)}function Yf(u){return u*(.5-Math.random())}function Zf(u){u!==void 0&&(Vh=u);let e=Vh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qf(u){return u*Pr}function $f(u){return u*Lr}function eu(u){return u>0&&Number.isInteger(u)&&2**Math.round(Math.log2(u))===u}function tu(u){return Math.pow(2,Math.ceil(Math.log2(u)))}function vd(u){return Math.pow(2,Math.floor(Math.log2(u)))}function au(u,e,t,a,n){let r=Math.cos,s=Math.sin,c=r(t/2),l=s(t/2),h=r((e+a)/2),p=s((e+a)/2),M=r((e-a)/2),y=s((e-a)/2),g=r((a-e)/2),x=s((a-e)/2);switch(n){case"XYX":u.set(c*p,l*M,l*y,c*h);break;case"YZY":u.set(l*y,c*p,l*M,c*h);break;case"ZXZ":u.set(l*M,l*y,c*p,c*h);break;case"XZX":u.set(c*p,l*x,l*g,c*h);break;case"YXY":u.set(l*g,c*p,l*x,c*h);break;case"ZYZ":u.set(l*x,l*g,c*p,c*h);break;default:Nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Md(u){switch(u.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nu(u,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return u;let t=Md(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(u/t,-1)}function iu(u,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return u;let t=Md(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(u*t)}var Be={DEG2RAD:Pr,RAD2DEG:Lr,generateUUID:fo,clamp:Pe,euclideanModulo:cl,mapLinear:Gf,inverseLerp:Vf,lerp:Nr,damp:Hf,pingpong:Wf,smoothstep:qf,smootherstep:Xf,randInt:Jf,randFloat:Kf,randFloatSpread:Yf,seededRandom:Zf,degToRad:Qf,radToDeg:$f,isPowerOfTwo:eu,ceilPowerOfTwo:tu,floorPowerOfTwo:vd,setQuaternionFromProperEuler:au,normalize:iu,denormalize:nu},Gt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,a=this.y,n=e.elements;return this.x=n[0]*t+n[3]*a+n[6],this.y=n[1]*t+n[4]*a+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pe(this.x,e.x,t.x),this.y=Pe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pe(this.x,e,t),this.y=Pe(this.y,e,t),this}clampLength(e,t){let a=this.length();return this.divideScalar(a||1).multiplyScalar(Pe(a,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let a=this.dot(e)/t;return Math.acos(Pe(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,a=this.y-e.y;return t*t+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,a){return this.x=e.x+(t.x-e.x)*a,this.y=e.y+(t.y-e.y)*a,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let a=Math.cos(t),n=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*a-s*n+e.x,this.y=r*n+s*a+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class{constructor(e=0,t=0,a=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=a,this._w=n}static slerpFlat(e,t,a,n,r,s,c){let l=a[n+0],h=a[n+1],p=a[n+2],M=a[n+3],y=r[s+0],g=r[s+1],x=r[s+2],m=r[s+3];if(M!==m||l!==y||h!==g||p!==x){let w=l*y+h*g+p*x+M*m;w<0&&(y=-y,g=-g,x=-x,m=-m,w=-w);let _=1-c;if(w<.9995){let T=Math.acos(w),P=Math.sin(T);_=Math.sin(_*T)/P,c=Math.sin(c*T)/P,l=l*_+y*c,h=h*_+g*c,p=p*_+x*c,M=M*_+m*c}else{l=l*_+y*c,h=h*_+g*c,p=p*_+x*c,M=M*_+m*c;let T=1/Math.sqrt(l*l+h*h+p*p+M*M);l*=T,h*=T,p*=T,M*=T}}e[t]=l,e[t+1]=h,e[t+2]=p,e[t+3]=M}static multiplyQuaternionsFlat(e,t,a,n,r,s){let c=a[n],l=a[n+1],h=a[n+2],p=a[n+3],M=r[s],y=r[s+1],g=r[s+2],x=r[s+3];return e[t]=c*x+p*M+l*g-h*y,e[t+1]=l*x+p*y+h*M-c*g,e[t+2]=h*x+p*g+c*y-l*M,e[t+3]=p*x-c*M-l*y-h*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,a,n){return this._x=e,this._y=t,this._z=a,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let a=e._x,n=e._y,r=e._z,s=e._order,c=Math.cos,l=Math.sin,h=c(a/2),p=c(n/2),M=c(r/2),y=l(a/2),g=l(n/2),x=l(r/2);switch(s){case"XYZ":this._x=y*p*M+h*g*x,this._y=h*g*M-y*p*x,this._z=h*p*x+y*g*M,this._w=h*p*M-y*g*x;break;case"YXZ":this._x=y*p*M+h*g*x,this._y=h*g*M-y*p*x,this._z=h*p*x-y*g*M,this._w=h*p*M+y*g*x;break;case"ZXY":this._x=y*p*M-h*g*x,this._y=h*g*M+y*p*x,this._z=h*p*x+y*g*M,this._w=h*p*M-y*g*x;break;case"ZYX":this._x=y*p*M-h*g*x,this._y=h*g*M+y*p*x,this._z=h*p*x-y*g*M,this._w=h*p*M+y*g*x;break;case"YZX":this._x=y*p*M+h*g*x,this._y=h*g*M+y*p*x,this._z=h*p*x-y*g*M,this._w=h*p*M-y*g*x;break;case"XZY":this._x=y*p*M-h*g*x,this._y=h*g*M-y*p*x,this._z=h*p*x+y*g*M,this._w=h*p*M+y*g*x;break;default:Nt("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let a=t/2,n=Math.sin(a);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,a=t[0],n=t[4],r=t[8],s=t[1],c=t[5],l=t[9],h=t[2],p=t[6],M=t[10],y=a+c+M;if(y>0){let g=.5/Math.sqrt(y+1);this._w=.25/g,this._x=(p-l)*g,this._y=(r-h)*g,this._z=(s-n)*g}else if(a>c&&a>M){let g=2*Math.sqrt(1+a-c-M);this._w=(p-l)/g,this._x=.25*g,this._y=(n+s)/g,this._z=(r+h)/g}else if(c>M){let g=2*Math.sqrt(1+c-a-M);this._w=(r-h)/g,this._x=(n+s)/g,this._y=.25*g,this._z=(l+p)/g}else{let g=2*Math.sqrt(1+M-a-c);this._w=(s-n)/g,this._x=(r+h)/g,this._y=(l+p)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let a=e.dot(t)+1;return a<1e-8?(a=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=a):(this._x=0,this._y=-e.z,this._z=e.y,this._w=a)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=a),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pe(this.dot(e),-1,1)))}rotateTowards(e,t){let a=this.angleTo(e);if(a===0)return this;let n=Math.min(1,t/a);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let a=e._x,n=e._y,r=e._z,s=e._w,c=t._x,l=t._y,h=t._z,p=t._w;return this._x=a*p+s*c+n*h-r*l,this._y=n*p+s*l+r*c-a*h,this._z=r*p+s*h+a*l-n*c,this._w=s*p-a*c-n*l-r*h,this._onChangeCallback(),this}slerp(e,t){let a=e._x,n=e._y,r=e._z,s=e._w,c=this.dot(e);c<0&&(a=-a,n=-n,r=-r,s=-s,c=-c);let l=1-t;if(c<.9995){let h=Math.acos(c),p=Math.sin(h);l=Math.sin(l*h)/p,t=Math.sin(t*h)/p,this._x=this._x*l+a*t,this._y=this._y*l+n*t,this._z=this._z*l+r*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+a*t,this._y=this._y*l+n*t,this._z=this._z*l+r*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,a){return this.copy(e).slerp(t,a)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),a=Math.random(),n=Math.sqrt(1-a),r=Math.sqrt(a);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ue=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,a=0){this.x=e,this.y=t,this.z=a}set(e,t,a){return a===void 0&&(a=this.z),this.x=e,this.y=t,this.z=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,a=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*a+r[6]*n,this.y=r[1]*t+r[4]*a+r[7]*n,this.z=r[2]*t+r[5]*a+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,a=this.y,n=this.z,r=e.elements,s=1/(r[3]*t+r[7]*a+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*a+r[8]*n+r[12])*s,this.y=(r[1]*t+r[5]*a+r[9]*n+r[13])*s,this.z=(r[2]*t+r[6]*a+r[10]*n+r[14])*s,this}applyQuaternion(e){let t=this.x,a=this.y,n=this.z,r=e.x,s=e.y,c=e.z,l=e.w,h=2*(s*n-c*a),p=2*(c*t-r*n),M=2*(r*a-s*t);return this.x=t+l*h+s*M-c*p,this.y=a+l*p+c*h-r*M,this.z=n+l*M+r*p-s*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,a=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*a+r[8]*n,this.y=r[1]*t+r[5]*a+r[9]*n,this.z=r[2]*t+r[6]*a+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pe(this.x,e.x,t.x),this.y=Pe(this.y,e.y,t.y),this.z=Pe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pe(this.x,e,t),this.y=Pe(this.y,e,t),this.z=Pe(this.z,e,t),this}clampLength(e,t){let a=this.length();return this.divideScalar(a||1).multiplyScalar(Pe(a,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,a){return this.x=e.x+(t.x-e.x)*a,this.y=e.y+(t.y-e.y)*a,this.z=e.z+(t.z-e.z)*a,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let a=e.x,n=e.y,r=e.z,s=t.x,c=t.y,l=t.z;return this.x=n*l-r*c,this.y=r*s-a*l,this.z=a*c-n*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let a=e.dot(this)/t;return this.copy(e).multiplyScalar(a)}projectOnPlane(e){return mc.copy(this).projectOnVector(e),this.sub(mc)}reflect(e){return this.sub(mc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let a=this.dot(e)/t;return Math.acos(Pe(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,a=this.y-e.y,n=this.z-e.z;return t*t+a*a+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,a){let n=Math.sin(t)*e;return this.x=n*Math.sin(a),this.y=Math.cos(t)*e,this.z=n*Math.cos(a),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,a){return this.x=e*Math.sin(t),this.y=a,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),a=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=a,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,a=Math.sqrt(1-t*t);return this.x=a*Math.cos(e),this.y=t,this.z=a*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mc=new ue,Hh=new $t,Le=class{static{this.prototype.isMatrix3=!0}constructor(e,t,a,n,r,s,c,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,a,n,r,s,c,l,h)}set(e,t,a,n,r,s,c,l,h){let p=this.elements;return p[0]=e,p[1]=n,p[2]=c,p[3]=t,p[4]=r,p[5]=l,p[6]=a,p[7]=s,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,a=e.elements;return t[0]=a[0],t[1]=a[1],t[2]=a[2],t[3]=a[3],t[4]=a[4],t[5]=a[5],t[6]=a[6],t[7]=a[7],t[8]=a[8],this}extractBasis(e,t,a){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let a=e.elements,n=t.elements,r=this.elements,s=a[0],c=a[3],l=a[6],h=a[1],p=a[4],M=a[7],y=a[2],g=a[5],x=a[8],m=n[0],w=n[3],_=n[6],T=n[1],P=n[4],f=n[7],v=n[2],S=n[5],I=n[8];return r[0]=s*m+c*T+l*v,r[3]=s*w+c*P+l*S,r[6]=s*_+c*f+l*I,r[1]=h*m+p*T+M*v,r[4]=h*w+p*P+M*S,r[7]=h*_+p*f+M*I,r[2]=y*m+g*T+x*v,r[5]=y*w+g*P+x*S,r[8]=y*_+g*f+x*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],a=e[1],n=e[2],r=e[3],s=e[4],c=e[5],l=e[6],h=e[7],p=e[8];return t*s*p-t*c*h-a*r*p+a*c*l+n*r*h-n*s*l}invert(){let e=this.elements,t=e[0],a=e[1],n=e[2],r=e[3],s=e[4],c=e[5],l=e[6],h=e[7],p=e[8],M=p*s-c*h,y=c*l-p*r,g=h*r-s*l,x=t*M+a*y+n*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/x;return e[0]=M*m,e[1]=(n*h-p*a)*m,e[2]=(c*a-n*s)*m,e[3]=y*m,e[4]=(p*t-n*l)*m,e[5]=(n*r-c*t)*m,e[6]=g*m,e[7]=(a*l-h*t)*m,e[8]=(s*t-a*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,a,n,r,s,c){let l=Math.cos(r),h=Math.sin(r);return this.set(a*l,a*h,-a*(l*s+h*c)+s+e,-n*h,n*l,-n*(-h*s+l*c)+c+t,0,0,1),this}scale(e,t){return An("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gc.makeScale(e,t)),this}rotate(e){return An("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gc.makeRotation(-e)),this}translate(e,t){return An("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),a=Math.sin(e);return this.set(t,-a,0,a,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,a=e.elements;for(let n=0;n<9;n++)if(t[n]!==a[n])return!1;return!0}fromArray(e,t=0){for(let a=0;a<9;a++)this.elements[a]=e[a+t];return this}toArray(e=[],t=0){let a=this.elements;return e[t]=a[0],e[t+1]=a[1],e[t+2]=a[2],e[t+3]=a[3],e[t+4]=a[4],e[t+5]=a[5],e[t+6]=a[6],e[t+7]=a[7],e[t+8]=a[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gc=new Le,Wh=new Le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qh=new Le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ru(){let u={enabled:!0,workingColorSpace:qc,spaces:{},convert:function(n,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===Xs&&(n.r=nn(n.r),n.g=nn(n.g),n.b=nn(n.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Xs&&(n.r=Oi(n.r),n.g=Oi(n.g),n.b=Oi(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ol?Xc:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,s){return n.copy(this.spaces[s].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],a=[.3127,.329];return u.define({[qc]:{primaries:e,whitePoint:a,transfer:Xc,toXYZ:Wh,fromXYZ:qh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:va},outputColorSpaceConfig:{drawingBufferColorSpace:va}},[va]:{primaries:e,whitePoint:a,transfer:Xs,toXYZ:Wh,fromXYZ:qh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:va}}}),u}var ya=ru();function nn(u){return u<.04045?u*.0773993808:Math.pow(u*.9478672986+.0521327014,2.4)}function Oi(u){return u<.0031308?u*12.92:1.055*Math.pow(u,.41666)-.055}var Ri,Ys=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let a;if(e instanceof HTMLCanvasElement)a=e;else{Ri===void 0&&(Ri=Jc("canvas")),Ri.width=e.width,Ri.height=e.height;let n=Ri.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),a=Ri}return a.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Jc("canvas");t.width=e.width,t.height=e.height;let a=t.getContext("2d");a.drawImage(e,0,0,e.width,e.height);let n=a.getImageData(0,0,e.width,e.height),r=n.data;for(let s=0;s<r.length;s++)r[s]=nn(r[s]/255)*255;return a.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let a=0;a<t.length;a++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[a]=Math.floor(nn(t[a]/255)*255):t[a]=nn(t[a]);return{data:t,width:e.width,height:e.height}}else return Nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},su=0,Zs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:su++}),this.uuid=fo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let a={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let s=0,c=n.length;s<c;s++)n[s].isDataTexture?r.push(xc(n[s].image)):r.push(xc(n[s]))}else r=xc(n);a.url=r}return t||(e.images[this.uuid]=a),a}};function xc(u){return typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&u instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&u instanceof ImageBitmap?Ys.getDataURL(u):u.data?{data:Array.from(u.data),width:u.width,height:u.height,type:u.data.constructor.name}:(Nt("Texture: Unable to serialize Texture."),{})}var ou=0,yc=new ue,zi=class u extends Fr{constructor(e=u.DEFAULT_IMAGE,t=u.DEFAULT_MAPPING,a=kr,n=kr,r=md,s=gd,c=xd,l=sl,h=u.DEFAULT_ANISOTROPY,p=ol){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=fo(),this.name="",this.source=new Zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=a,this.wrapT=n,this.magFilter=r,this.minFilter=s,this.anisotropy=h,this.format=c,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yc).x}get height(){return this.source.getSize(yc).y}get depth(){return this.source.getSize(yc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let a=e[t];if(a===void 0){Nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Nt(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&a&&n.isVector2&&a.isVector2||n&&a&&n.isVector3&&a.isVector3||n&&a&&n.isMatrix3&&a.isMatrix3?n.copy(a):this[t]=a}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),t||(e.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bc:e.x=e.x-Math.floor(e.x);break;case kr:e.x=e.x<0?0:1;break;case jc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bc:e.y=e.y-Math.floor(e.y);break;case kr:e.y=e.y<0?0:1;break;case jc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zi.DEFAULT_IMAGE=null;zi.DEFAULT_MAPPING=rl;zi.DEFAULT_ANISOTROPY=1;var Bi=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,a=0,n=1){this.x=e,this.y=t,this.z=a,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,a,n){return this.x=e,this.y=t,this.z=a,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,a=this.y,n=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*a+s[8]*n+s[12]*r,this.y=s[1]*t+s[5]*a+s[9]*n+s[13]*r,this.z=s[2]*t+s[6]*a+s[10]*n+s[14]*r,this.w=s[3]*t+s[7]*a+s[11]*n+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Pe(e.w,-1,1);this.w=2*Math.acos(t);let a=Math.sqrt(1-t*t);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/a,this.y=e.y/a,this.z=e.z/a),this}setAxisAngleFromRotationMatrix(e){let t,a,n,r,l=e.elements,h=l[0],p=l[4],M=l[8],y=l[1],g=l[5],x=l[9],m=l[2],w=l[6],_=l[10];if(Math.abs(p-y)<.01&&Math.abs(M-m)<.01&&Math.abs(x-w)<.01){if(Math.abs(p+y)<.1&&Math.abs(M+m)<.1&&Math.abs(x+w)<.1&&Math.abs(h+g+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let P=(h+1)/2,f=(g+1)/2,v=(_+1)/2,S=(p+y)/4,I=(M+m)/4,N=(x+w)/4;return P>f&&P>v?P<.01?(a=0,n=.707106781,r=.707106781):(a=Math.sqrt(P),n=S/a,r=I/a):f>v?f<.01?(a=.707106781,n=0,r=.707106781):(n=Math.sqrt(f),a=S/n,r=N/n):v<.01?(a=.707106781,n=.707106781,r=0):(r=Math.sqrt(v),a=I/r,n=N/r),this.set(a,n,r,t),this}let T=Math.sqrt((w-x)*(w-x)+(M-m)*(M-m)+(y-p)*(y-p));return Math.abs(T)<.001&&(T=1),this.x=(w-x)/T,this.y=(M-m)/T,this.z=(y-p)/T,this.w=Math.acos((h+g+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pe(this.x,e.x,t.x),this.y=Pe(this.y,e.y,t.y),this.z=Pe(this.z,e.z,t.z),this.w=Pe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pe(this.x,e,t),this.y=Pe(this.y,e,t),this.z=Pe(this.z,e,t),this.w=Pe(this.w,e,t),this}clampLength(e,t){let a=this.length();return this.divideScalar(a||1).multiplyScalar(Pe(a,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,a){return this.x=e.x+(t.x-e.x)*a,this.y=e.y+(t.y-e.y)*a,this.z=e.z+(t.z-e.z)*a,this.w=e.w+(t.w-e.w)*a,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var at=class u{static{this.prototype.isMatrix4=!0}constructor(e,t,a,n,r,s,c,l,h,p,M,y,g,x,m,w){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,a,n,r,s,c,l,h,p,M,y,g,x,m,w)}set(e,t,a,n,r,s,c,l,h,p,M,y,g,x,m,w){let _=this.elements;return _[0]=e,_[4]=t,_[8]=a,_[12]=n,_[1]=r,_[5]=s,_[9]=c,_[13]=l,_[2]=h,_[6]=p,_[10]=M,_[14]=y,_[3]=g,_[7]=x,_[11]=m,_[15]=w,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new u().fromArray(this.elements)}copy(e){let t=this.elements,a=e.elements;return t[0]=a[0],t[1]=a[1],t[2]=a[2],t[3]=a[3],t[4]=a[4],t[5]=a[5],t[6]=a[6],t[7]=a[7],t[8]=a[8],t[9]=a[9],t[10]=a[10],t[11]=a[11],t[12]=a[12],t[13]=a[13],t[14]=a[14],t[15]=a[15],this}copyPosition(e){let t=this.elements,a=e.elements;return t[12]=a[12],t[13]=a[13],t[14]=a[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,a){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),a.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this)}makeBasis(e,t,a){return this.set(e.x,t.x,a.x,0,e.y,t.y,a.y,0,e.z,t.z,a.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,a=e.elements,n=1/Ii.setFromMatrixColumn(e,0).length(),r=1/Ii.setFromMatrixColumn(e,1).length(),s=1/Ii.setFromMatrixColumn(e,2).length();return t[0]=a[0]*n,t[1]=a[1]*n,t[2]=a[2]*n,t[3]=0,t[4]=a[4]*r,t[5]=a[5]*r,t[6]=a[6]*r,t[7]=0,t[8]=a[8]*s,t[9]=a[9]*s,t[10]=a[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,a=e.x,n=e.y,r=e.z,s=Math.cos(a),c=Math.sin(a),l=Math.cos(n),h=Math.sin(n),p=Math.cos(r),M=Math.sin(r);if(e.order==="XYZ"){let y=s*p,g=s*M,x=c*p,m=c*M;t[0]=l*p,t[4]=-l*M,t[8]=h,t[1]=g+x*h,t[5]=y-m*h,t[9]=-c*l,t[2]=m-y*h,t[6]=x+g*h,t[10]=s*l}else if(e.order==="YXZ"){let y=l*p,g=l*M,x=h*p,m=h*M;t[0]=y+m*c,t[4]=x*c-g,t[8]=s*h,t[1]=s*M,t[5]=s*p,t[9]=-c,t[2]=g*c-x,t[6]=m+y*c,t[10]=s*l}else if(e.order==="ZXY"){let y=l*p,g=l*M,x=h*p,m=h*M;t[0]=y-m*c,t[4]=-s*M,t[8]=x+g*c,t[1]=g+x*c,t[5]=s*p,t[9]=m-y*c,t[2]=-s*h,t[6]=c,t[10]=s*l}else if(e.order==="ZYX"){let y=s*p,g=s*M,x=c*p,m=c*M;t[0]=l*p,t[4]=x*h-g,t[8]=y*h+m,t[1]=l*M,t[5]=m*h+y,t[9]=g*h-x,t[2]=-h,t[6]=c*l,t[10]=s*l}else if(e.order==="YZX"){let y=s*l,g=s*h,x=c*l,m=c*h;t[0]=l*p,t[4]=m-y*M,t[8]=x*M+g,t[1]=M,t[5]=s*p,t[9]=-c*p,t[2]=-h*p,t[6]=g*M+x,t[10]=y-m*M}else if(e.order==="XZY"){let y=s*l,g=s*h,x=c*l,m=c*h;t[0]=l*p,t[4]=-M,t[8]=h*p,t[1]=y*M+m,t[5]=s*p,t[9]=g*M-x,t[2]=x*M-g,t[6]=c*p,t[10]=m*M+y}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cu,e,lu)}lookAt(e,t,a){let n=this.elements;return ha.subVectors(e,t),ha.lengthSq()===0&&(ha.z=1),ha.normalize(),vn.crossVectors(a,ha),vn.lengthSq()===0&&(Math.abs(a.z)===1?ha.x+=1e-4:ha.z+=1e-4,ha.normalize(),vn.crossVectors(a,ha)),vn.normalize(),Fs.crossVectors(ha,vn),n[0]=vn.x,n[4]=Fs.x,n[8]=ha.x,n[1]=vn.y,n[5]=Fs.y,n[9]=ha.y,n[2]=vn.z,n[6]=Fs.z,n[10]=ha.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let a=e.elements,n=t.elements,r=this.elements,s=a[0],c=a[4],l=a[8],h=a[12],p=a[1],M=a[5],y=a[9],g=a[13],x=a[2],m=a[6],w=a[10],_=a[14],T=a[3],P=a[7],f=a[11],v=a[15],S=n[0],I=n[4],N=n[8],O=n[12],X=n[1],Y=n[5],le=n[9],te=n[13],Q=n[2],ge=n[6],ie=n[10],W=n[14],Me=n[3],Te=n[7],Ee=n[11],Qe=n[15];return r[0]=s*S+c*X+l*Q+h*Me,r[4]=s*I+c*Y+l*ge+h*Te,r[8]=s*N+c*le+l*ie+h*Ee,r[12]=s*O+c*te+l*W+h*Qe,r[1]=p*S+M*X+y*Q+g*Me,r[5]=p*I+M*Y+y*ge+g*Te,r[9]=p*N+M*le+y*ie+g*Ee,r[13]=p*O+M*te+y*W+g*Qe,r[2]=x*S+m*X+w*Q+_*Me,r[6]=x*I+m*Y+w*ge+_*Te,r[10]=x*N+m*le+w*ie+_*Ee,r[14]=x*O+m*te+w*W+_*Qe,r[3]=T*S+P*X+f*Q+v*Me,r[7]=T*I+P*Y+f*ge+v*Te,r[11]=T*N+P*le+f*ie+v*Ee,r[15]=T*O+P*te+f*W+v*Qe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],a=e[4],n=e[8],r=e[12],s=e[1],c=e[5],l=e[9],h=e[13],p=e[2],M=e[6],y=e[10],g=e[14],x=e[3],m=e[7],w=e[11],_=e[15],T=l*g-h*y,P=c*g-h*M,f=c*y-l*M,v=s*g-h*p,S=s*y-l*p,I=s*M-c*p;return t*(m*T-w*P+_*f)-a*(x*T-w*v+_*S)+n*(x*P-m*v+_*I)-r*(x*f-m*S+w*I)}determinantAffine(){let e=this.elements,t=e[0],a=e[4],n=e[8],r=e[1],s=e[5],c=e[9],l=e[2],h=e[6],p=e[10];return t*(s*p-c*h)-a*(r*p-c*l)+n*(r*h-s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,a){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=a),this}invert(){let e=this.elements,t=e[0],a=e[1],n=e[2],r=e[3],s=e[4],c=e[5],l=e[6],h=e[7],p=e[8],M=e[9],y=e[10],g=e[11],x=e[12],m=e[13],w=e[14],_=e[15],T=t*c-a*s,P=t*l-n*s,f=t*h-r*s,v=a*l-n*c,S=a*h-r*c,I=n*h-r*l,N=p*m-M*x,O=p*w-y*x,X=p*_-g*x,Y=M*w-y*m,le=M*_-g*m,te=y*_-g*w,Q=T*te-P*le+f*Y+v*X-S*O+I*N;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ge=1/Q;return e[0]=(c*te-l*le+h*Y)*ge,e[1]=(n*le-a*te-r*Y)*ge,e[2]=(m*I-w*S+_*v)*ge,e[3]=(y*S-M*I-g*v)*ge,e[4]=(l*X-s*te-h*O)*ge,e[5]=(t*te-n*X+r*O)*ge,e[6]=(w*f-x*I-_*P)*ge,e[7]=(p*I-y*f+g*P)*ge,e[8]=(s*le-c*X+h*N)*ge,e[9]=(a*X-t*le-r*N)*ge,e[10]=(x*S-m*f+_*T)*ge,e[11]=(M*f-p*S-g*T)*ge,e[12]=(c*O-s*Y-l*N)*ge,e[13]=(t*Y-a*O+n*N)*ge,e[14]=(m*P-x*v-w*T)*ge,e[15]=(p*v-M*P+y*T)*ge,this}scale(e){let t=this.elements,a=e.x,n=e.y,r=e.z;return t[0]*=a,t[4]*=n,t[8]*=r,t[1]*=a,t[5]*=n,t[9]*=r,t[2]*=a,t[6]*=n,t[10]*=r,t[3]*=a,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],a=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,a,n))}makeTranslation(e,t,a){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,a,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),a=Math.sin(e);return this.set(1,0,0,0,0,t,-a,0,0,a,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),a=Math.sin(e);return this.set(t,0,a,0,0,1,0,0,-a,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),a=Math.sin(e);return this.set(t,-a,0,0,a,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let a=Math.cos(t),n=Math.sin(t),r=1-a,s=e.x,c=e.y,l=e.z,h=r*s,p=r*c;return this.set(h*s+a,h*c-n*l,h*l+n*c,0,h*c+n*l,p*c+a,p*l-n*s,0,h*l-n*c,p*l+n*s,r*l*l+a,0,0,0,0,1),this}makeScale(e,t,a){return this.set(e,0,0,0,0,t,0,0,0,0,a,0,0,0,0,1),this}makeShear(e,t,a,n,r,s){return this.set(1,a,r,0,e,1,s,0,t,n,1,0,0,0,0,1),this}compose(e,t,a){let n=this.elements,r=t._x,s=t._y,c=t._z,l=t._w,h=r+r,p=s+s,M=c+c,y=r*h,g=r*p,x=r*M,m=s*p,w=s*M,_=c*M,T=l*h,P=l*p,f=l*M,v=a.x,S=a.y,I=a.z;return n[0]=(1-(m+_))*v,n[1]=(g+f)*v,n[2]=(x-P)*v,n[3]=0,n[4]=(g-f)*S,n[5]=(1-(y+_))*S,n[6]=(w+T)*S,n[7]=0,n[8]=(x+P)*I,n[9]=(w-T)*I,n[10]=(1-(y+m))*I,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,a){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let r=this.determinantAffine();if(r===0)return a.set(1,1,1),t.identity(),this;let s=Ii.set(n[0],n[1],n[2]).length(),c=Ii.set(n[4],n[5],n[6]).length(),l=Ii.set(n[8],n[9],n[10]).length();r<0&&(s=-s),Ia.copy(this);let h=1/s,p=1/c,M=1/l;return Ia.elements[0]*=h,Ia.elements[1]*=h,Ia.elements[2]*=h,Ia.elements[4]*=p,Ia.elements[5]*=p,Ia.elements[6]*=p,Ia.elements[8]*=M,Ia.elements[9]*=M,Ia.elements[10]*=M,t.setFromRotationMatrix(Ia),a.x=s,a.y=c,a.z=l,this}makePerspective(e,t,a,n,r,s,c=Sn,l=!1){let h=this.elements,p=2*r/(t-e),M=2*r/(a-n),y=(t+e)/(t-e),g=(a+n)/(a-n),x,m;if(l)x=r/(s-r),m=s*r/(s-r);else if(c===Sn)x=-(s+r)/(s-r),m=-2*s*r/(s-r);else if(c===Ma)x=-s/(s-r),m=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=p,h[4]=0,h[8]=y,h[12]=0,h[1]=0,h[5]=M,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=x,h[14]=m,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,a,n,r,s,c=Sn,l=!1){let h=this.elements,p=2/(t-e),M=2/(a-n),y=-(t+e)/(t-e),g=-(a+n)/(a-n),x,m;if(l)x=1/(s-r),m=s/(s-r);else if(c===Sn)x=-2/(s-r),m=-(s+r)/(s-r);else if(c===Ma)x=-1/(s-r),m=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=p,h[4]=0,h[8]=0,h[12]=y,h[1]=0,h[5]=M,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=x,h[14]=m,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,a=e.elements;for(let n=0;n<16;n++)if(t[n]!==a[n])return!1;return!0}fromArray(e,t=0){for(let a=0;a<16;a++)this.elements[a]=e[a+t];return this}toArray(e=[],t=0){let a=this.elements;return e[t]=a[0],e[t+1]=a[1],e[t+2]=a[2],e[t+3]=a[3],e[t+4]=a[4],e[t+5]=a[5],e[t+6]=a[6],e[t+7]=a[7],e[t+8]=a[8],e[t+9]=a[9],e[t+10]=a[10],e[t+11]=a[11],e[t+12]=a[12],e[t+13]=a[13],e[t+14]=a[14],e[t+15]=a[15],e}},Ii=new ue,Ia=new at,cu=new ue(0,0,0),lu=new ue(1,1,1),vn=new ue,Fs=new ue,ha=new ue,Xh=new at,Jh=new $t,ri=class u{constructor(e=0,t=0,a=0,n=u.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=a,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,a,n=this._order){return this._x=e,this._y=t,this._z=a,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,a=!0){let n=e.elements,r=n[0],s=n[4],c=n[8],l=n[1],h=n[5],p=n[9],M=n[2],y=n[6],g=n[10];switch(t){case"XYZ":this._y=Math.asin(Pe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,g),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(y,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(c,g),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-M,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-M,g),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pe(M,-1,1)),Math.abs(M)<.9999999?(this._x=Math.atan2(y,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(Pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-M,r)):(this._x=0,this._y=Math.atan2(c,g));break;case"XZY":this._z=Math.asin(-Pe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(y,h),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-p,g),this._y=0);break;default:Nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,a===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,a){return Xh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xh,t,a)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jh.setFromEuler(this),this.setFromQuaternion(Jh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var Qs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hu=0,Kh=new ue,Ci=new $t,$a=new at,Ls=new ue,Rr=new ue,du=new ue,fu=new $t,Yh=new ue(1,0,0),Zh=new ue(0,1,0),Qh=new ue(0,0,1),$h={type:"added"},uu={type:"removed"},ki={type:"childadded",child:null},vc={type:"childremoved",child:null},Mc=!0,_c=!0,Ha=class u extends Fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=fo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=u.DEFAULT_UP.clone();let e=new ue,t=new ri,a=new $t,n=new ue(1,1,1);function r(){a.setFromEuler(t,!1)}function s(){t.setFromQuaternion(a,void 0,!1)}t._onChange(r),a._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new at},normalMatrix:{value:new Le}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=Mc,this.matrixWorldAutoUpdate=_c,this.matrixWorldNeedsUpdate=!1,this.layers=new Qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.premultiply(Ci),this}rotateX(e){return this.rotateOnAxis(Yh,e)}rotateY(e){return this.rotateOnAxis(Zh,e)}rotateZ(e){return this.rotateOnAxis(Qh,e)}translateOnAxis(e,t){return Kh.copy(e).applyQuaternion(this.quaternion),this.position.add(Kh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yh,e)}translateY(e){return this.translateOnAxis(Zh,e)}translateZ(e){return this.translateOnAxis(Qh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($a.copy(this.matrixWorld).invert())}lookAt(e,t,a){e.isVector3?Ls.copy(e):Ls.set(e,t,a);let n=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$a.lookAt(Rr,Ls,this.up):$a.lookAt(Ls,Rr,this.up),this.quaternion.setFromRotationMatrix($a),n&&($a.extractRotation(n.matrixWorld),Ci.setFromRotationMatrix($a),this.quaternion.premultiply(Ci.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(It("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($h),ki.child=e,this.dispatchEvent(ki),ki.child=null):It("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(uu),vc.child=e,this.dispatchEvent(vc),vc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$a.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$a.multiply(e.parent.matrixWorld)),e.applyMatrix4($a),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($h),ki.child=e,this.dispatchEvent(ki),ki.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let a=0,n=this.children.length;a<n;a++){let s=this.children[a].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,a=[]){this[e]===t&&a.push(this);let n=this.children;for(let r=0,s=n.length;r<s;r++)n[r].getObjectsByProperty(e,t,a);return a}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,e,du),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,fu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let a=0,n=t.length;a<n;a++)t[a].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let a=0,n=t.length;a<n;a++)t[a].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,a=e.y,n=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*a-r[8]*n,r[13]+=a-r[1]*t-r[5]*a-r[9]*n,r[14]+=n-r[2]*t-r[6]*a-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let a=0,n=t.length;a<n;a++)t[a].updateMatrixWorld(e)}updateWorldMatrix(e,t,a=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(a=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||a)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,a=!0),t===!0){let r=this.children;for(let s=0,c=r.length;s<c;s++)r[s].updateWorldMatrix(!1,!0,a)}return a}toJSON(e){let t=e===void 0||typeof e=="string",a={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(c=>({...c})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(c,l){return c[l.uuid]===void 0&&(c[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let l=c.shapes;if(Array.isArray(l))for(let h=0,p=l.length;h<p;h++){let M=l[h];r(e.shapes,M)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let l=0,h=this.material.length;l<h;l++)c.push(r(e.materials,this.material[l]));n.material=c}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let c=0;c<this.children.length;c++)n.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let c=0;c<this.animations.length;c++){let l=this.animations[c];n.animations.push(r(e.animations,l))}}if(t){let c=s(e.geometries),l=s(e.materials),h=s(e.textures),p=s(e.images),M=s(e.shapes),y=s(e.skeletons),g=s(e.animations),x=s(e.nodes);c.length>0&&(a.geometries=c),l.length>0&&(a.materials=l),h.length>0&&(a.textures=h),p.length>0&&(a.images=p),M.length>0&&(a.shapes=M),y.length>0&&(a.skeletons=y),g.length>0&&(a.animations=g),x.length>0&&(a.nodes=x)}return a.object=n,a;function s(c){let l=[];for(let h in c){let p=c[h];delete p.metadata,l.push(p)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let a=0;a<e.children.length;a++){let n=e.children[a];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return An('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){An('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return An('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_c}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){An('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_c=e}};Ha.DEFAULT_UP=new ue(0,1,0);var _d={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ca={h:0,s:0,l:0},ti={h:0,s:0,l:0};function wc(u,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?u+(e-u)*6*t:t<1/2?e:t<2/3?u+(e-u)*6*(2/3-t):u}var ft=class{constructor(e,t,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,a)}set(e,t,a){if(t===void 0&&a===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,a);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=va){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ya.colorSpaceToWorking(this,t),this}setRGB(e,t,a,n=ya.workingColorSpace){return this.r=e,this.g=t,this.b=a,ya.colorSpaceToWorking(this,n),this}setHSL(e,t,a,n=ya.workingColorSpace){if(e=cl(e,1),t=Pe(t,0,1),a=Pe(a,0,1),t===0)this.r=this.g=this.b=a;else{let r=a<=.5?a*(1+t):a+t-a*t,s=2*a-r;this.r=wc(s,r,e+1/3),this.g=wc(s,r,e),this.b=wc(s,r,e-1/3)}return ya.colorSpaceToWorking(this,n),this}setStyle(e,t=va){function a(r){r!==void 0&&parseFloat(r)<1&&Nt("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,s=n[1],c=n[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return a(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return a(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return a(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Nt("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);Nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=va){let a=_d[e.toLowerCase()];return a!==void 0?this.setHex(a,t):Nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=nn(e.r),this.g=nn(e.g),this.b=nn(e.b),this}copyLinearToSRGB(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=va){return ya.workingToColorSpace(Jt.copy(this),e),Math.round(Pe(Jt.r*255,0,255))*65536+Math.round(Pe(Jt.g*255,0,255))*256+Math.round(Pe(Jt.b*255,0,255))}getHexString(e=va){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ya.workingColorSpace){ya.workingToColorSpace(Jt.copy(this),t);let a=Jt.r,n=Jt.g,r=Jt.b,s=Math.max(a,n,r),c=Math.min(a,n,r),l,h,p=(c+s)/2;if(c===s)l=0,h=0;else{let M=s-c;switch(h=p<=.5?M/(s+c):M/(2-s-c),s){case a:l=(n-r)/M+(n<r?6:0);break;case n:l=(r-a)/M+2;break;case r:l=(a-n)/M+4;break}l/=6}return e.h=l,e.s=h,e.l=p,e}getRGB(e,t=ya.workingColorSpace){return ya.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=va){ya.workingToColorSpace(Jt.copy(this),e);let t=Jt.r,a=Jt.g,n=Jt.b;return e!==va?`color(${e} ${t.toFixed(3)} ${a.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(a*255)},${Math.round(n*255)})`}offsetHSL(e,t,a){return this.getHSL(Ca),this.setHSL(Ca.h+e,Ca.s+t,Ca.l+a)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,a){return this.r=e.r+(t.r-e.r)*a,this.g=e.g+(t.g-e.g)*a,this.b=e.b+(t.b-e.b)*a,this}lerpHSL(e,t){this.getHSL(Ca),e.getHSL(ti),Ca.s===0&&(Ca.h=ti.h),ti.s===0&&(ti.h=Ca.h);let a=Nr(Ca.h,ti.h,t),n=Nr(Ca.s,ti.s,t),r=Nr(Ca.l,ti.l,t);return this.setHSL(a,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,a=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*a+r[6]*n,this.g=r[1]*t+r[4]*a+r[7]*n,this.b=r[2]*t+r[5]*a+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jt=new ft;ft.NAMES=_d;var Ur=class u{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ft(e),this.density=t}clone(){return new u(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Or=class extends Ha{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}};var _a=class{constructor(e=new ue(1/0,1/0,1/0),t=new ue(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,a=e.length;t<a;t+=3)this.expandByPoint(ka.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,a=e.count;t<a;t++)this.expandByPoint(ka.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,a=e.length;t<a;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let a=ka.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(a),this.max.copy(e).add(a),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let a=e.geometry;if(a!==void 0){let r=a.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,c=r.count;s<c;s++)e.isMesh===!0?e.getVertexPosition(s,ka):ka.fromBufferAttribute(r,s),ka.applyMatrix4(e.matrixWorld),this.expandByPoint(ka);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Us.copy(e.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),Us.copy(a.boundingBox)),Us.applyMatrix4(e.matrixWorld),this.union(Us)}let n=e.children;for(let r=0,s=n.length;r<s;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ka),ka.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,a;return e.normal.x>0?(t=e.normal.x*this.min.x,a=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,a=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,a+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,a+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,a+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,a+=e.normal.z*this.min.z),t<=-e.constant&&a>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ir),Os.subVectors(this.max,Ir),Pi.subVectors(e.a,Ir),Ni.subVectors(e.b,Ir),Di.subVectors(e.c,Ir),!Sc(bu,Pi,Ni,Di,Os)))return!1;Mn.subVectors(Ni,Pi),_n.subVectors(Di,Ni),ai.subVectors(Pi,Di);let t=[0,-Mn.z,Mn.y,0,-_n.z,_n.y,0,-ai.z,ai.y,Mn.z,0,-Mn.x,_n.z,0,-_n.x,ai.z,0,-ai.x,-Mn.y,Mn.x,0,-_n.y,_n.x,0,-ai.y,ai.x,0];return Sc(t,Pi,Ni,Di,Os)?(zs.crossVectors(Mn,_n),t=[zs.x,zs.y,zs.z],Sc(t,Pi,Ni,Di,Os)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ka).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ka).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(en[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),en[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),en[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),en[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),en[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),en[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),en[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),en[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(en),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},en=[new ue,new ue,new ue,new ue,new ue,new ue,new ue,new ue],ka=new ue,Us=new _a,Pi=new ue,Ni=new ue,Di=new ue,Mn=new ue,_n=new ue,ai=new ue,Ir=new ue,Os=new ue,zs=new ue,ni=new ue,bu=[1,0,0,0,1,0,0,0,1];function Sc(u,e,t,a,n){for(let r=0,s=u.length-3;r<=s;r+=3){ni.fromArray(u,r);let c=n.x*Math.abs(ni.x)+n.y*Math.abs(ni.y)+n.z*Math.abs(ni.z),l=e.dot(ni),h=t.dot(ni),p=a.dot(ni);if(Math.max(-Math.max(l,h,p),Math.min(l,h,p))>c)return!1}return!0}var pu=new _a,Cr=new ue,Ac=new ue,ji=class{constructor(e=new ue,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let a=this.center;t!==void 0?a.copy(t):pu.setFromPoints(e).getCenter(a);let n=0;for(let r=0,s=e.length;r<s;r++)n=Math.max(n,a.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let a=this.center.distanceToSquared(e);return t.copy(e),a>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cr.subVectors(e,this.center);let t=Cr.lengthSq();if(t>this.radius*this.radius){let a=Math.sqrt(t),n=(a-this.radius)*.5;this.center.addScaledVector(Cr,n/a),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ac.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cr.copy(e.center).add(Ac)),this.expandByPoint(Cr.copy(e.center).sub(Ac))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};var Ec=new ue,mu=new ue,gu=new Le,tn=class{constructor(e=new ue(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,a,n){return this.normal.set(e,t,a),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,a){let n=Ec.subVectors(a,t).cross(mu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,a=!0){let n=e.delta(Ec),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return a===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),a=this.distanceToPoint(e.end);return t<0&&a>0||a<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let a=t||gu.getNormalMatrix(e),n=this.coplanarPoint(Ec).applyMatrix4(e),r=this.normal.applyMatrix3(a).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}};var ii=new ji,xu=new Gt(.5,.5),Bs=new ue,si=class{constructor(e=new tn,t=new tn,a=new tn,n=new tn,r=new tn,s=new tn){this.planes=[e,t,a,n,r,s]}set(e,t,a,n,r,s){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(a),c[3].copy(n),c[4].copy(r),c[5].copy(s),this}copy(e){let t=this.planes;for(let a=0;a<6;a++)t[a].copy(e.planes[a]);return this}setFromProjectionMatrix(e,t=Sn,a=!1){let n=this.planes,r=e.elements,s=r[0],c=r[1],l=r[2],h=r[3],p=r[4],M=r[5],y=r[6],g=r[7],x=r[8],m=r[9],w=r[10],_=r[11],T=r[12],P=r[13],f=r[14],v=r[15];if(n[0].setComponents(h-s,g-p,_-x,v-T).normalize(),n[1].setComponents(h+s,g+p,_+x,v+T).normalize(),n[2].setComponents(h+c,g+M,_+m,v+P).normalize(),n[3].setComponents(h-c,g-M,_-m,v-P).normalize(),a)n[4].setComponents(l,y,w,f).normalize(),n[5].setComponents(h-l,g-y,_-w,v-f).normalize();else if(n[4].setComponents(h-l,g-y,_-w,v-f).normalize(),t===Sn)n[5].setComponents(h+l,g+y,_+w,v+f).normalize();else if(t===Ma)n[5].setComponents(l,y,w,f).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ii)}intersectsSprite(e){ii.center.set(0,0,0);let t=xu.distanceTo(e.center);return ii.radius=.7071067811865476+t,ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(ii)}intersectsSphere(e){let t=this.planes,a=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(a)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let a=0;a<6;a++){let n=t[a];if(Bs.x=n.normal.x>0?e.max.x:e.min.x,Bs.y=n.normal.y>0?e.max.y:e.min.y,Bs.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Bs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let a=0;a<6;a++)if(t[a].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var $s=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let a=this.getUtoTmapping(e);return this.getPoint(a,t)}getPoints(e=5){let t=[];for(let a=0;a<=e;a++)t.push(this.getPoint(a/e));return t}getSpacedPoints(e=5){let t=[];for(let a=0;a<=e;a++)t.push(this.getPointAt(a/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],a,n=this.getPoint(0),r=0;t.push(0);for(let s=1;s<=e;s++)a=this.getPoint(s/e),r+=a.distanceTo(n),t.push(r),n=a;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let a=this.getLengths(),n=0,r=a.length,s;t?s=t:s=e*a[r-1];let c=0,l=r-1,h;for(;c<=l;)if(n=Math.floor(c+(l-c)/2),h=a[n]-s,h<0)c=n+1;else if(h>0)l=n-1;else{l=n;break}if(n=l,a[n]===s)return n/(r-1);let p=a[n],y=a[n+1]-p,g=(s-p)/y;return(n+g)/(r-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let s=this.getPoint(n),c=this.getPoint(r),l=t||(s.isVector2?new Gt:new ue);return l.copy(c).sub(s).normalize(),l}getTangentAt(e,t){let a=this.getUtoTmapping(e);return this.getTangent(a,t)}computeFrenetFrames(e,t=!1){let a=new ue,n=[],r=[],s=[],c=new ue,l=new at;for(let g=0;g<=e;g++){let x=g/e;n[g]=this.getTangentAt(x,new ue)}r[0]=new ue,s[0]=new ue;let h=Number.MAX_VALUE,p=Math.abs(n[0].x),M=Math.abs(n[0].y),y=Math.abs(n[0].z);p<=h&&(h=p,a.set(1,0,0)),M<=h&&(h=M,a.set(0,1,0)),y<=h&&a.set(0,0,1),c.crossVectors(n[0],a).normalize(),r[0].crossVectors(n[0],c),s[0].crossVectors(n[0],r[0]);for(let g=1;g<=e;g++){if(r[g]=r[g-1].clone(),s[g]=s[g-1].clone(),c.crossVectors(n[g-1],n[g]),c.length()>Number.EPSILON){c.normalize();let x=Math.acos(Pe(n[g-1].dot(n[g]),-1,1));r[g].applyMatrix4(l.makeRotationAxis(c,x))}s[g].crossVectors(n[g],r[g])}if(t===!0){let g=Math.acos(Pe(r[0].dot(r[e]),-1,1));g/=e,n[0].dot(c.crossVectors(r[0],r[e]))>0&&(g=-g);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(n[x],g*x)),s[x].crossVectors(n[x],r[x])}return{tangents:n,normals:r,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function ll(){let u=0,e=0,t=0,a=0;function n(r,s,c,l){u=r,e=c,t=-3*r+3*s-2*c-l,a=2*r-2*s+c+l}return{initCatmullRom:function(r,s,c,l,h){n(s,c,h*(c-r),h*(l-s))},initNonuniformCatmullRom:function(r,s,c,l,h,p,M){let y=(s-r)/h-(c-r)/(h+p)+(c-s)/p,g=(c-s)/p-(l-s)/(p+M)+(l-c)/M;y*=p,g*=p,n(s,c,y,g)},calc:function(r){let s=r*r,c=s*r;return u+e*r+t*s+a*c}}}var ed=new ue,td=new ue,Tc=new ll,Rc=new ll,Ic=new ll,Gi=class extends $s{constructor(e=[],t=!1,a="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=a,this.tension=n}getPoint(e,t=new ue){let a=t,n=this.points,r=n.length,s=(r-(this.closed?0:1))*e,c=Math.floor(s),l=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:l===0&&c===r-1&&(c=r-2,l=1);let h,p;this.closed||c>0?h=n[(c-1)%r]:(td.subVectors(n[0],n[1]).add(n[0]),h=td);let M=n[c%r],y=n[(c+1)%r];if(this.closed||c+2<r?p=n[(c+2)%r]:(ed.subVectors(n[r-1],n[r-2]).add(n[r-1]),p=ed),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,x=Math.pow(h.distanceToSquared(M),g),m=Math.pow(M.distanceToSquared(y),g),w=Math.pow(y.distanceToSquared(p),g);m<1e-4&&(m=1),x<1e-4&&(x=m),w<1e-4&&(w=m),Tc.initNonuniformCatmullRom(h.x,M.x,y.x,p.x,x,m,w),Rc.initNonuniformCatmullRom(h.y,M.y,y.y,p.y,x,m,w),Ic.initNonuniformCatmullRom(h.z,M.z,y.z,p.z,x,m,w)}else this.curveType==="catmullrom"&&(Tc.initCatmullRom(h.x,M.x,y.x,p.x,this.tension),Rc.initCatmullRom(h.y,M.y,y.y,p.y,this.tension),Ic.initCatmullRom(h.z,M.z,y.z,p.z,this.tension));return a.set(Tc.calc(l),Rc.calc(l),Ic.calc(l)),a}copy(e){super.copy(e),this.points=[];for(let t=0,a=e.points.length;t<a;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,a=this.points.length;t<a;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,a=e.points.length;t<a;t++){let n=e.points[t];this.points.push(new ue().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wd(u){let e={};for(let t in u){e[t]={};for(let a in u[t]){let n=u[t][a];if(ad(n))n.isRenderTargetTexture?(Nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][a]=null):e[t][a]=n.clone();else if(Array.isArray(n))if(ad(n[0])){let r=[];for(let s=0,c=n.length;s<c;s++)r[s]=n[s].clone();e[t][a]=r}else e[t][a]=n.slice();else e[t][a]=n}}return e}function ea(u){let e={};for(let t=0;t<u.length;t++){let a=wd(u[t]);for(let n in a)e[n]=a[n]}return e}function ad(u){return u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)}function Fi(u,e){return!u||u.constructor===e?u:typeof e.BYTES_PER_ELEMENT=="number"?new e(u):Array.prototype.slice.call(u)}function js(u){return u!==void 0&&u.inTangents!==void 0&&u.outTangents!==void 0}var En=class{constructor(e,t,a,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(a),this.sampleValues=t,this.valueSize=a,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,a=this._cachedIndex,n=t[a],r=t[a-1];a:{e:{let s;t:{n:if(!(e<n)){for(let c=a+2;;){if(n===void 0){if(e<r)break n;return a=t.length,this._cachedIndex=a,this.copySampleValue_(a-1)}if(a===c)break;if(r=n,n=t[++a],e<n)break e}s=t.length;break t}if(!(e>=r)){let c=t[1];e<c&&(a=2,r=c);for(let l=a-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===l)break;if(n=r,r=t[--a-1],e>=r)break e}s=a,a=0;break t}break a}for(;a<s;){let c=a+s>>>1;e<t[c]?s=c:a=c+1}if(n=t[a],r=t[a-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return a=t.length,this._cachedIndex=a,this.copySampleValue_(a-1)}this._cachedIndex=a,this.intervalChanged_(a,r,n)}return this.interpolate_(a,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,a=this.sampleValues,n=this.valueSize,r=e*n;for(let s=0;s!==n;++s)t[s]=a[r+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},eo=class extends En{constructor(e,t,a,n){super(e,t,a,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vc,endingEnd:Vc}}intervalChanged_(e,t,a){let n=this.parameterPositions,r=e-2,s=e+1,c=n[r],l=n[s];if(c===void 0)switch(this.getSettings_().endingStart){case Hc:r=e,c=2*t-a;break;case Wc:r=n.length-2,c=t+n[r]-n[r+1];break;default:r=e,c=a}if(l===void 0)switch(this.getSettings_().endingEnd){case Hc:s=e,l=2*a-t;break;case Wc:s=1,l=a+n[1]-n[0];break;default:s=e-1,l=t}let h=(a-t)*.5,p=this.valueSize;this._weightPrev=h/(t-c),this._weightNext=h/(l-a),this._offsetPrev=r*p,this._offsetNext=s*p}interpolate_(e,t,a,n){let r=this.resultBuffer,s=this.sampleValues,c=this.valueSize,l=e*c,h=l-c,p=this._offsetPrev,M=this._offsetNext,y=this._weightPrev,g=this._weightNext,x=(a-t)/(n-t),m=x*x,w=m*x,_=-y*w+2*y*m-y*x,T=(1+y)*w+(-1.5-2*y)*m+(-.5+y)*x+1,P=(-1-g)*w+(1.5+g)*m+.5*x,f=g*w-g*m;for(let v=0;v!==c;++v)r[v]=_*s[p+v]+T*s[h+v]+P*s[l+v]+f*s[M+v];return r}},to=class extends En{constructor(e,t,a,n){super(e,t,a,n)}interpolate_(e,t,a,n){let r=this.resultBuffer,s=this.sampleValues,c=this.valueSize,l=e*c,h=l-c,p=(a-t)/(n-t),M=1-p;for(let y=0;y!==c;++y)r[y]=s[h+y]*M+s[l+y]*p;return r}},ao=class extends En{constructor(e,t,a,n){super(e,t,a,n)}interpolate_(e){return this.copySampleValue_(e-1)}},no=class extends En{interpolate_(e,t,a,n){let r=this.resultBuffer,s=this.sampleValues,c=this.valueSize,l=e*c,h=l-c,p=this.inTangents,M=this.outTangents;if(!p||!M){let x=(a-t)/(n-t),m=1-x;for(let w=0;w!==c;++w)r[w]=s[h+w]*m+s[l+w]*x;return r}let y=c*2,g=e-1;for(let x=0;x!==c;++x){let m=s[h+x],w=s[l+x],_=g*y+x*2,T=M[_],P=M[_+1],f=e*y+x*2,v=p[f],S=p[f+1],I=vu(a,t,T,v,n);r[x]=Sd(I,m,P,S,w)}return r}};function Sd(u,e,t,a,n){let r=1-u;return r*r*r*e+3*r*r*u*t+3*r*u*u*a+u*u*u*n}function yu(u,e,t,a,n){let r=1-u;return 3*r*r*(t-e)+6*r*u*(a-t)+3*u*u*(n-a)}function vu(u,e,t,a,n){let r=(u-e)/(n-e);for(let s=0;s<8;s++){let c=Sd(r,e,t,a,n)-u;if(Math.abs(c)<1e-10)break;let l=yu(r,e,t,a,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-c/l))}return r}var da=class{constructor(e,t,a,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fi(t,this.TimeBufferType),this.values=Fi(a,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,a;if(t.toJSON!==this.toJSON)a=t.toJSON(e);else{a={name:e.name,times:Fi(e.times,Array),values:Fi(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(a.interpolation=n),js(e.settings)&&(a.settings={inTangents:Fi(e.settings.inTangents,Array),outTangents:Fi(e.settings.outTangents,Array)})}return a.type=e.ValueTypeName,a}InterpolantFactoryMethodDiscrete(e){return new ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new to(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new no(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Dr:t=this.InterpolantFactoryMethodDiscrete;break;case Js:t=this.InterpolantFactoryMethodLinear;break;case qs:t=this.InterpolantFactoryMethodSmooth;break;case Gc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let a="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(a);return Nt("KeyframeTrack:",a),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dr;case this.InterpolantFactoryMethodLinear:return Js;case this.InterpolantFactoryMethodSmooth:return qs;case this.InterpolantFactoryMethodBezier:return Gc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let a=0,n=t.length;a!==n;++a)t[a]+=e;js(this.settings)&&(nd(this.settings.inTangents,e),nd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let a=0,n=t.length;a!==n;++a)t[a]*=e;js(this.settings)&&(id(this.settings.inTangents,e),id(this.settings.outTangents,e))}return this}trim(e,t){let a=this.times,n=a.length,r=0,s=n-1;for(;r!==n&&a[r]<e;)++r;for(;s!==-1&&a[s]>t;)--s;if(++s,r!==0||s!==n){r>=s&&(s=Math.max(s,1),r=s-1);let c=this.getValueSize();this.times=a.slice(r,s),this.values=this.values.slice(r*c,s*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(It("KeyframeTrack: Invalid value size in track.",this),e=!1);let a=this.times,n=this.values,r=a.length;r===0&&(It("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let c=0;c!==r;c++){let l=a[c];if(typeof l=="number"&&isNaN(l)){It("KeyframeTrack: Time is not a valid number.",this,c,l),e=!1;break}if(s!==null&&s>l){It("KeyframeTrack: Out of order keys.",this,c,l,s),e=!1;break}s=l}if(n!==void 0&&Bf(n))for(let c=0,l=n.length;c!==l;++c){let h=n[c];if(isNaN(h)){It("KeyframeTrack: Value is not a valid number.",this,c,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),a=this.getValueSize(),n=this.getInterpolation()===qs,r=e.length-1,s=1;for(let c=1;c<r;++c){let l=!1,h=e[c],p=e[c+1];if(h!==p&&(c!==1||h!==e[0]))if(n)l=!0;else{let M=c*a,y=M-a,g=M+a;for(let x=0;x!==a;++x){let m=t[M+x];if(m!==t[y+x]||m!==t[g+x]){l=!0;break}}}if(l){if(c!==s){e[s]=e[c];let M=c*a,y=s*a;for(let g=0;g!==a;++g)t[y+g]=t[M+g]}++s}}if(r>0){e[s]=e[r];for(let c=r*a,l=s*a,h=0;h!==a;++h)t[l+h]=t[c+h];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*a)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),a=this.constructor,n=new a(this.name,e,t);return n.createInterpolant=this.createInterpolant,js(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function nd(u,e){for(let t=0,a=u.length;t!==a;t+=2)u[t]+=e}function id(u,e){for(let t=0,a=u.length;t!==a;t+=2)u[t]*=e}da.prototype.ValueTypeName="";da.prototype.TimeBufferType=Float32Array;da.prototype.ValueBufferType=Float32Array;da.prototype.DefaultInterpolation=Js;var Tn=class extends da{constructor(e,t,a){super(e,t,a)}};Tn.prototype.ValueTypeName="bool";Tn.prototype.ValueBufferType=Array;Tn.prototype.DefaultInterpolation=Dr;Tn.prototype.InterpolantFactoryMethodLinear=void 0;Tn.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends da{constructor(e,t,a,n){super(e,t,a,n)}};io.prototype.ValueTypeName="color";var ro=class extends da{constructor(e,t,a,n){super(e,t,a,n)}};ro.prototype.ValueTypeName="number";var so=class extends En{constructor(e,t,a,n){super(e,t,a,n)}interpolate_(e,t,a,n){let r=this.resultBuffer,s=this.sampleValues,c=this.valueSize,l=(a-t)/(n-t),h=e*c;for(let p=h+c;h!==p;h+=4)$t.slerpFlat(r,0,s,h-c,s,h,l);return r}},zr=class extends da{constructor(e,t,a,n){super(e,t,a,n)}InterpolantFactoryMethodLinear(e){return new so(this.times,this.values,this.getValueSize(),e)}};zr.prototype.ValueTypeName="quaternion";zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Rn=class extends da{constructor(e,t,a){super(e,t,a)}};Rn.prototype.ValueTypeName="string";Rn.prototype.ValueBufferType=Array;Rn.prototype.DefaultInterpolation=Dr;Rn.prototype.InterpolantFactoryMethodLinear=void 0;Rn.prototype.InterpolantFactoryMethodSmooth=void 0;var oo=class extends da{constructor(e,t,a,n){super(e,t,a,n)}};oo.prototype.ValueTypeName="vector";var co=class{constructor(e,t,a){let n=this,r=!1,s=0,c=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=a,this._abortController=null,this.itemStart=function(p){c++,r===!1&&n.onStart!==void 0&&n.onStart(p,s,c),r=!0},this.itemEnd=function(p){s++,n.onProgress!==void 0&&n.onProgress(p,s,c),s===c&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(p){n.onError!==void 0&&n.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),l?l(p):p},this.setURLModifier=function(p){return l=p,this},this.addHandler=function(p,M){return h.push(p,M),this},this.removeHandler=function(p){let M=h.indexOf(p);return M!==-1&&h.splice(M,2),this},this.getHandler=function(p){for(let M=0,y=h.length;M<y;M+=2){let g=h[M],x=h[M+1];if(g.global&&(g.lastIndex=0),g.test(p))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ad=new co,lo=class{constructor(e){this.manager=e!==void 0?e:Ad,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let a=this;return new Promise(function(n,r){a.load(e,n,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};lo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Br=class extends Ha{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},jr=class extends Br{constructor(e,t,a){super(e,a),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ha.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ft(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Cc=new at,rd=new ue,sd=new ue,ho=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.mapType=sl,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new si,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new Bi(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;rd.setFromMatrixPosition(e.matrixWorld),t.position.copy(rd),sd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,a,n){Cc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),a.setFromProjectionMatrix(Cc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,s=n?n.z/r.x:1,c=n?n.w/r.y:1,l=n?n.x/r.x:0,h=n?n.y/r.y:0;e.coordinateSystem===Ma||e.reversedDepth?t.set(.5*s,0,0,.5*s+l,0,.5*c,0,.5*c+h,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+l,0,.5*c,0,.5*c+h,0,0,.5,.5,0,0,0,1),t.multiply(Cc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Gs=new ue,Vs=new $t,Va=new ue,Gr=class extends Ha{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Gs,Vs,Va),Va.x===1&&Va.y===1&&Va.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gs,Vs,Va.set(1,1,1)).invert()}updateWorldMatrix(e,t,a=!1){let n=super.updateWorldMatrix(e,t,a);return this.matrixWorld.decompose(Gs,Vs,Va),Va.x===1&&Va.y===1&&Va.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gs,Vs,Va.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},wn=new ue,od=new Gt,cd=new Gt,Vr=class extends Gr{constructor(e=50,t=1,a=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=a,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Lr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Pr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Lr*2*Math.atan(Math.tan(Pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,a){wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wn.x,wn.y).multiplyScalar(-e/wn.z),wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(wn.x,wn.y).multiplyScalar(-e/wn.z)}getViewSize(e,t){return this.getViewBounds(e,od,cd),t.subVectors(cd,od)}setViewOffset(e,t,a,n,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=a,this.view.offsetY=n,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Pr*.5*this.fov)/this.zoom,a=2*t,n=this.aspect*a,r=-.5*n,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,h=s.fullHeight;r+=s.offsetX*n/l,t-=s.offsetY*a/h,n*=s.width/l,a*=s.height/h}let c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-a,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Vi=class extends Gr{constructor(e=-1,t=1,a=1,n=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=a,this.bottom=n,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,a,n,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=a,this.view.offsetY=n,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=a-e,s=a+e,c=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,s=r+h*this.view.width,c-=p*this.view.offsetY,l=c-p*this.view.height}this.projectionMatrix.makeOrthographic(r,s,c,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kc=class extends ho{constructor(){super(new Vi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hr=class extends Br{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ha.DEFAULT_UP),this.updateMatrix(),this.target=new Ha,this.shadow=new Kc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var hl="\\[\\]\\.:\\/",Mu=new RegExp("["+hl+"]","g"),dl="[^"+hl+"]",_u="[^"+hl.replace("\\.","")+"]",wu=/((?:WC+[\/:])*)/.source.replace("WC",dl),Su=/(WCOD+)?/.source.replace("WCOD",_u),Au=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dl),Eu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dl),Tu=new RegExp("^"+wu+Su+Au+Eu+"$"),Ru=["material","materials","bones","map"],Hs=["__proto__","constructor","prototype"],Yc=class{constructor(e,t,a){let n=a||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let a=this._targetGroup.nCachedObjects_,n=this._bindings[a];n!==void 0&&n.getValue(e,t)}setValue(e,t){let a=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=a.length;n!==r;++n)a[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,a=e.length;t!==a;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,a=e.length;t!==a;++t)e[t].unbind()}},ot=class u{constructor(e,t,a){this.path=t,this.parsedPath=a||u.parseTrackName(t),this.node=u.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,a){return e&&e.isAnimationObjectGroup?new u.Composite(e,t,a):new u(e,t,a)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mu,"")}static parseTrackName(e){let t=Tu.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let a={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=a.nodeName&&a.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=a.nodeName.substring(n+1);Ru.indexOf(r)!==-1&&(a.nodeName=a.nodeName.substring(0,n),a.objectName=r)}if(a.propertyName===null||a.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return a}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let a=e.skeleton.getBoneByName(t);if(a!==void 0)return a}if(e.children){let a=function(r){for(let s=0;s<r.length;s++){let c=r[s];if(c.name===t||c.uuid===t)return c;let l=a(c.children);if(l)return l}return null},n=a(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let a=this.resolvedProperty;for(let n=0,r=a.length;n!==r;++n)e[t++]=a[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let a=this.resolvedProperty;for(let n=0,r=a.length;n!==r;++n)a[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let a=this.resolvedProperty;for(let n=0,r=a.length;n!==r;++n)a[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let a=this.resolvedProperty;for(let n=0,r=a.length;n!==r;++n)a[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,a=t.objectName,n=t.propertyName,r=t.propertyIndex;if(e||(e=u.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Hs.includes(a)||Hs.includes(t.objectIndex)||Hs.includes(n)||Hs.includes(r)){It("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(a){let h=t.objectIndex;switch(a){case"materials":if(!e.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){It("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){It("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let p=0;p<e.length;p++)if(e[p].name===h){h=p;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){It("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[a]===void 0){It("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[a]}if(h!==void 0){if(e[h]===void 0){It("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let s=e[n];if(s===void 0){let h=t.nodeName;It("PropertyBinding: Trying to update property for track: "+h+"."+n+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(s[r]===void 0){It("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ot.Composite=Yc;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pm=new Float32Array(1);var Zc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,a,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,a,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let a=0;a<4;a++)this.elements[a]=e[a+t];return this}set(e,t,a,n){let r=this.elements;return r[0]=e,r[2]=t,r[1]=a,r[3]=n,this}};var ld=new ue,Ws=new ue,Li=new ue,Ui=new ue,kc=new ue,Iu=new ue,Cu=new ue,Wr=class{constructor(e=new ue,t=new ue){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){ld.subVectors(e,this.start),Ws.subVectors(this.end,this.start);let a=Ws.dot(Ws);if(a===0)return 0;let r=Ws.dot(ld)/a;return t&&(r=Pe(r,0,1)),r}closestPointToPoint(e,t,a){let n=this.closestPointToPointParameter(e,t);return this.delta(a).multiplyScalar(n).add(this.start)}distanceSqToLine3(e,t=Iu,a=Cu){let n=10000000000000001e-32,r,s,c=this.start,l=e.start,h=this.end,p=e.end;Li.subVectors(h,c),Ui.subVectors(p,l),kc.subVectors(c,l);let M=Li.dot(Li),y=Ui.dot(Ui),g=Ui.dot(kc);if(M<=n&&y<=n)return t.copy(c),a.copy(l),t.distanceToSquared(a);if(M<=n)r=0,s=g/y,s=Pe(s,0,1);else{let x=Li.dot(kc);if(y<=n)s=0,r=Pe(-x/M,0,1);else{let m=Li.dot(Ui),w=M*y-m*m;w!==0?r=Pe((m*g-x*y)/w,0,1):r=0,s=(m*r+g)/y,s<0?(s=0,r=Pe(-x/M,0,1)):s>1&&(s=1,r=Pe((m-x)/M,0,1))}}return t.copy(c).addScaledVector(Li,r),a.copy(l).addScaledVector(Ui,s),t.distanceToSquared(a)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var an=ku();function ku(){let u=new ArrayBuffer(4),e=new Float32Array(u),t=new Uint32Array(u),a=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(a[l]=0,a[l|256]=32768,n[l]=24,n[l|256]=24):h<-14?(a[l]=1024>>-h-14,a[l|256]=1024>>-h-14|32768,n[l]=-h-1,n[l|256]=-h-1):h<=15?(a[l]=h+15<<10,a[l|256]=h+15<<10|32768,n[l]=13,n[l|256]=13):h<128?(a[l]=31744,a[l|256]=64512,n[l]=24,n[l|256]=24):(a[l]=31744,a[l|256]=64512,n[l]=13,n[l|256]=13)}let r=new Uint32Array(2048),s=new Uint32Array(64),c=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,p=0;for(;(h&8388608)===0;)h<<=1,p-=8388608;h&=-8388609,p+=947912704,r[l]=h|p}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(c[l]=1024);return{floatView:e,uint32View:t,baseTable:a,shiftTable:n,mantissaTable:r,exponentTable:s,offsetTable:c}}function Pu(u){Math.abs(u)>65504&&Nt("DataUtils.toHalfFloat(): Value out of range."),u=Pe(u,-65504,65504),an.floatView[0]=u;let e=an.uint32View[0],t=e>>23&511;return an.baseTable[t]+((e&8388607)>>an.shiftTable[t])}function Nu(u){let e=u>>10;return an.uint32View[0]=an.mantissaTable[an.offsetTable[e]+(u&1023)]+an.exponentTable[e],an.floatView[0]}var In=class{static toHalfFloat(e){return Pu(e)}static fromHalfFloat(e){return Nu(e)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");var Du=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fu=`#ifdef USE_ALPHAHASH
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
#endif`,Lu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ou=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bu=`#ifdef USE_AOMAP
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
#endif`,ju=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gu=`#ifdef USE_BATCHING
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
#endif`,Vu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xu=`#ifdef USE_IRIDESCENCE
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
#endif`,Ju=`#ifdef USE_BUMPMAP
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
#endif`,Ku=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$u=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,eb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ab=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,nb=`#define PI 3.141592653589793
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
} // validated`,ib=`vec3 transformedNormal = objectNormal;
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
#endif`,rb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ob=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lb="gl_FragColor = linearToOutputTexel( gl_FragColor );",hb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,db=`#ifdef USE_ENVMAP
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
#endif`,fb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ub=`#ifdef USE_ENVMAP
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
#endif`,bb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pb=`#ifdef USE_ENVMAP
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
#endif`,mb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vb=`#ifdef USE_GRADIENTMAP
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
}`,Mb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_b=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ab=`#ifdef USE_ANISOTROPY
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
#endif`,Eb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ib=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cb=`PhysicalMaterial material;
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
#endif`,kb=`uniform sampler2D dfgLUT;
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
}`,Pb=`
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
#endif`,Nb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Db=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Lb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ub=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ob=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vb=`#if defined( USE_POINTS_UV )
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
#endif`,Hb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xb=`#if defined( USE_MORPHCOLORS )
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
#endif`,Jb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kb=`#ifdef USE_MORPHTARGETS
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
#endif`,Yb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$b=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ap=`#ifdef USE_NORMALMAP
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
#endif`,np=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ip=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,op=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,up=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xp=`float getShadowMask() {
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
}`,yp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vp=`#ifdef USE_SKINNING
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
#endif`,Mp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_p=`#ifdef USE_SKINNING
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
#endif`,wp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ap=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ep=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tp=`#ifdef USE_TRANSMISSION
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
#endif`,Rp=`#ifdef USE_TRANSMISSION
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
#endif`,Ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Np=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dp=`uniform sampler2D t2D;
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
}`,Fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lp=`uniform float backgroundBlurriness;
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
}`,Up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Op=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`#include <common>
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
}`,Bp=`#if DEPTH_PACKING == 3200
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
}`,jp=`#define DISTANCE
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
}`,Gp=`#define DISTANCE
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
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wp=`uniform float scale;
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
}`,qp=`uniform vec3 diffuse;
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
}`,Xp=`#include <common>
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
}`,Jp=`uniform vec3 diffuse;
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
}`,Kp=`#define LAMBERT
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
}`,Yp=`#define LAMBERT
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
}`,Zp=`#define MATCAP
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
}`,Qp=`#define MATCAP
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
}`,$p=`#define NORMAL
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
}`,em=`#define NORMAL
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
}`,tm=`#define PHONG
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
}`,am=`#define PHONG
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
}`,nm=`#define STANDARD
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
}`,im=`#define STANDARD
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
}`,rm=`#define TOON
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
}`,sm=`#define TOON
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
}`,om=`uniform float size;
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
}`,cm=`uniform vec3 diffuse;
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
}`,lm=`#include <common>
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
}`,hm=`uniform vec3 color;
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
}`,dm=`uniform float rotation;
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
}`,fm=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:Du,alphahash_pars_fragment:Fu,alphamap_fragment:Lu,alphamap_pars_fragment:Uu,alphatest_fragment:Ou,alphatest_pars_fragment:zu,aomap_fragment:Bu,aomap_pars_fragment:ju,batching_pars_vertex:Gu,batching_vertex:Vu,begin_vertex:Hu,beginnormal_vertex:Wu,bsdfs:qu,iridescence_fragment:Xu,bumpmap_pars_fragment:Ju,clipping_planes_fragment:Ku,clipping_planes_pars_fragment:Yu,clipping_planes_pars_vertex:Zu,clipping_planes_vertex:Qu,color_fragment:$u,color_pars_fragment:eb,color_pars_vertex:tb,color_vertex:ab,common:nb,defaultnormal_vertex:ib,displacementmap_pars_vertex:rb,displacementmap_vertex:sb,emissivemap_fragment:ob,emissivemap_pars_fragment:cb,colorspace_fragment:lb,colorspace_pars_fragment:hb,envmap_fragment:db,envmap_common_pars_fragment:fb,envmap_pars_fragment:ub,envmap_pars_vertex:bb,envmap_physical_pars_fragment:Ab,envmap_vertex:pb,fog_vertex:mb,fog_pars_vertex:gb,fog_fragment:xb,fog_pars_fragment:yb,gradientmap_pars_fragment:vb,lightmap_pars_fragment:Mb,lights_lambert_fragment:_b,lights_lambert_pars_fragment:wb,lights_pars_begin:Sb,lights_toon_fragment:Eb,lights_toon_pars_fragment:Tb,lights_phong_fragment:Rb,lights_phong_pars_fragment:Ib,lights_physical_fragment:Cb,lights_physical_pars_fragment:kb,lights_fragment_begin:Pb,lights_fragment_maps:Nb,lights_fragment_end:Db,lightprobes_pars_fragment:Fb,logdepthbuf_fragment:Lb,logdepthbuf_pars_fragment:Ub,logdepthbuf_pars_vertex:Ob,logdepthbuf_vertex:zb,map_fragment:Bb,map_pars_fragment:jb,map_particle_fragment:Gb,map_particle_pars_fragment:Vb,metalnessmap_fragment:Hb,metalnessmap_pars_fragment:Wb,morphinstance_vertex:qb,morphcolor_vertex:Xb,morphnormal_vertex:Jb,morphtarget_pars_vertex:Kb,morphtarget_vertex:Yb,normal_fragment_begin:Zb,normal_fragment_maps:Qb,normal_pars_fragment:$b,normal_pars_vertex:ep,normal_vertex:tp,normalmap_pars_fragment:ap,clearcoat_normal_fragment_begin:np,clearcoat_normal_fragment_maps:ip,clearcoat_pars_fragment:rp,iridescence_pars_fragment:sp,opaque_fragment:op,packing:cp,premultiplied_alpha_fragment:lp,project_vertex:hp,dithering_fragment:dp,dithering_pars_fragment:fp,roughnessmap_fragment:up,roughnessmap_pars_fragment:bp,shadowmap_pars_fragment:pp,shadowmap_pars_vertex:mp,shadowmap_vertex:gp,shadowmask_pars_fragment:xp,skinbase_vertex:yp,skinning_pars_vertex:vp,skinning_vertex:Mp,skinnormal_vertex:_p,specularmap_fragment:wp,specularmap_pars_fragment:Sp,tonemapping_fragment:Ap,tonemapping_pars_fragment:Ep,transmission_fragment:Tp,transmission_pars_fragment:Rp,uv_pars_fragment:Ip,uv_pars_vertex:Cp,uv_vertex:kp,worldpos_vertex:Pp,background_vert:Np,background_frag:Dp,backgroundCube_vert:Fp,backgroundCube_frag:Lp,cube_vert:Up,cube_frag:Op,depth_vert:zp,depth_frag:Bp,distance_vert:jp,distance_frag:Gp,equirect_vert:Vp,equirect_frag:Hp,linedashed_vert:Wp,linedashed_frag:qp,meshbasic_vert:Xp,meshbasic_frag:Jp,meshlambert_vert:Kp,meshlambert_frag:Yp,meshmatcap_vert:Zp,meshmatcap_frag:Qp,meshnormal_vert:$p,meshnormal_frag:em,meshphong_vert:tm,meshphong_frag:am,meshphysical_vert:nm,meshphysical_frag:im,meshtoon_vert:rm,meshtoon_frag:sm,points_vert:om,points_frag:cm,shadow_vert:lm,shadow_frag:hm,sprite_vert:dm,sprite_frag:fm};var ye={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},envMapRotation:{value:new Le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}},Ed={basic:{uniforms:ea([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:ea([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new ft(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:ea([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:ea([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:ea([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new ft(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:ea([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:ea([ye.points,ye.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:ea([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:ea([ye.common,ye.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:ea([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:ea([ye.sprite,ye.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Le}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:ea([ye.common,ye.displacementmap,{referencePosition:{value:new ue},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:ea([ye.lights,ye.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Ed.physical={uniforms:ea([Ed.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var um=new Le;um.set(-1,0,0,0,1,0,0,0,1);var $v={[Qc]:"LINEAR_TONE_MAPPING",[$c]:"REINHARD_TONE_MAPPING",[el]:"CINEON_TONE_MAPPING",[tl]:"ACES_FILMIC_TONE_MAPPING",[nl]:"AGX_TONE_MAPPING",[il]:"NEUTRAL_TONE_MAPPING",[al]:"CUSTOM_TONE_MAPPING"};var e8=new Float32Array(16),t8=new Float32Array(9),a8=new Float32Array(4);var n8={[Qc]:"Linear",[$c]:"Reinhard",[el]:"Cineon",[tl]:"ACESFilmic",[nl]:"AgX",[il]:"Neutral",[al]:"Custom"};var i8={[hd]:"SHADOWMAP_TYPE_PCF",[dd]:"SHADOWMAP_TYPE_VSM"};var r8={[pd]:"ENVMAP_MODE_REFRACTION"};var s8={[fd]:"ENVMAP_BLENDING_MULTIPLY",[ud]:"ENVMAP_BLENDING_MIX",[bd]:"ENVMAP_BLENDING_ADD"};var bm=new Le;bm.set(-1,0,0,0,1,0,0,0,1);var o8=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function fl(u){return typeof Float16Array<"u"?new Float16Array(u):Float32Array.from(new Uint16Array(u),e=>In.fromHalfFloat(e))}async function Td(u,e){let t=Object.entries({...Tr.core,...u?Tr.lite:Tr.desktop}).sort((x,m)=>m[1][0]-x[1][0]);u&&t.sort((x,m)=>+("lite.json"in m[1][1])-+("lite.json"in x[1][1])||Number(Object.keys(m[1][1]).some(w=>/^\d+$/.test(w)))-Number(Object.keys(x[1][1]).some(w=>/^\d+$/.test(w))));let a=new Map,n=document.querySelector("#status"),r=document.querySelector("#bar"),s=t.reduce((x,m)=>x+m[1][0],0),c=0,l=0,h;try{h=await caches.open("sx12-runtime")}catch{}let p=window.delivery={total:s,lite:u,network:l,loaded:c,full:!1};async function M(x,m,w){let _=0;await Promise.all(Array.from({length:m},async()=>{for(;_<x.length;){let[T,[P,f]]=x[_++],v="data/"+T+".bin";for(let S=0;;S++)try{let I=!S&&h&&await h.match(v).catch(()=>null),N=I||await fetch(v,{cache:S?"reload":"default"});if(!N.ok)throw Error("HTTP "+N.status);let O=h&&!I?N.clone():null,X=0,Y=N.body.pipeThrough(new TransformStream({transform(te,Q){X+=te.byteLength,Q.enqueue(te)}})).pipeThrough(new DecompressionStream("gzip")),le=await new Response(Y).arrayBuffer();if(X!==P)throw Error("\u4E0B\u8F7D\u4E0D\u5B8C\u6574");I||(p.network+=X),O&&h.put(v,O).catch(()=>{}),await w(f,le),p.loaded=c+=P;break}catch(I){if(S===2)throw Error("\u8D44\u6E90 "+T+" \xB7 "+I.message);await new Promise(N=>setTimeout(N,500+S*800))}}}))}let y=()=>{r.value=c/s,n.textContent="\u8F7D\u5165\u573A\u666F  \xB7  "+(c/1e6).toFixed(1)+" / "+(s/1e6).toFixed(1)+" MB"};y(),await M(t,u?4:7,(x,m)=>{for(let[w,[_,T]]of Object.entries(x)){let P=new Uint8Array(m,_,T);if(u&&/^\d+$/.test(w)){e(w,P);continue}a.set(w,P),u&&w==="lite.json"&&e(w,P)}c<s&&setTimeout(()=>{c<s&&y()},0)}),r.value=1;function g(x,m=!0){if(!a.has(x))throw Error("\u7F3A\u5C11\u8D44\u6E90 "+x);let w=a.get(x);return a.delete(x),m?w.slice():w}return{take:g,bytes:x=>g(x+".bin"),json:x=>JSON.parse(new TextDecoder().decode(g(x+".json",!1))),async finish(x,m){if(!u){let w=Object.entries(Tr.upgrade),_=w.reduce((T,P)=>T+P[1][0],0);p.total+=_,await M(w,m?2:6,async(T,P)=>{m&&await new Promise(f=>requestAnimationFrame(f)),m&&(document.getElementById("quality").textContent="\u9AD8\u6E05\u6750\u8D28  "+Math.round(100*(c-s)/_)+"%");for(let[f,[v,S]]of Object.entries(T))x(+f,new Uint8Array(P,v,S))})}p.full=!0}}}async function ul(u){let e=new Blob([u],{type:"image/webp"}),t;try{t=await createImageBitmap(e,{colorSpaceConversion:"none"})}catch{t=new Image,t.src=URL.createObjectURL(e);try{await t.decode()}finally{URL.revokeObjectURL(t.src)}}let a=t.width,n=t.height,r=n/2,s=document.createElement("canvas");s.width=a,s.height=n;let c=s.getContext("2d",{willReadFrequently:!0});c.drawImage(t,0,0),t.close?.();let l=c.getImageData(0,0,a,n).data;s.width=s.height=1;let h=[];for(let p=r;p;p>>=1){let M=new Uint8Array(p*p*4);for(let y=0;y<p;y++){let g=(n-2*p+y)*a*4;if(M.set(l.subarray(g,g+4*p),y*p*4),a>r)for(let x=0;x<p;x++)M[(y*p+x)*4+3]=l[g+4*(r+x)]}h.push(M)}return[r,h]}var pl=["\u5317","\u4E1C\u5317","\u4E1C","\u4E1C\u5357","\u5357","\u897F\u5357","\u897F","\u897F\u5317"],Hi=u=>String(u).padStart(2,"0"),bo=u=>Hi(Math.floor(u/60))+" : "+Hi(u%60),mm=[15.2,7.12,12.23,17.43,22.8,15.2],gm=["\u663C\u591C\u6D41\u8F6C","\u6E05\u6668","\u65E5\u4E2D","\u843D\u65E5","\u6708\u591C","\u659C\u9633"],xm=["\u5929\u6C14\u6D41\u8F6C","\u653E\u6674","\u5C71\u5C9A","\u9635\u96E8","\u96E8\u540E"],ym=["\u5C71\u98CE","\u52B2\u98CE","\u9759\u98CE"],Cn=u=>Math.min(1,Math.max(u,0)),bl=u=>Cn(u)**2*(3-2*Cn(u)),Rd=u=>"Songxi.Zone01.Environment."+(u+1),Wi=["\u65F6\u523B","\u663C\u591C\u5468\u671F","\u66DD\u5149","\u96E8\u91CF","\u96FE\u91CF","\u5730\u9762\u6E7F\u5EA6","\u5929\u6C14\u5468\u671F","\u57FA\u7840\u98CE\u529B","\u5439\u5411","\u9635\u98CE\u5E45\u5EA6","\u6C34\u6D41\u901F\u5EA6"].map((u,e)=>({name:u,y:[154,196,238,334,376,418,460,556,598,640,682][e],min:[0,30,-1.5,0,0,0,30,0,0,0,.2][e],max:[1439,900,1.5,1,1,1,900,2,359,1.5,2][e],step:[1,5,.05,.01,.01,.01,5,.01,1,.01,.05][e]}));function Id(u,e){switch(u){case 0:return bo(Math.round(e));case 1:case 6:return e+" \u79D2";case 2:return(e>0?"+":"")+e.toFixed(2);case 8:return pl[Math.round(e/45)%8]+" "+e+"\xB0";case 10:return e.toFixed(2)+"\xD7";default:return Math.round(e*100)+"%"}}var uo=class{constructor(){this.slot=0,this.reset(),this.saved=Array.from({length:6},(e,t)=>{try{return!!localStorage.getItem(Rd(t))}catch{return!1}})}reset(e=15.2,t=0,a=.12,n=.56){this.v=[e*60,180,0,t,a,n,180,.86,70,1,1],this.mode=this.weather=this.wind=this.phase=this.t=this.stream=0,this.film=Cn(.96*t**.69+.48*n),this.water=Cn(.907*t+.165*t*t+.48*Cn((n-.59)/.41)),this.heading=20,this.velocity=[],this.saveAs=!1,this.note=""}get modes(){return[gm[this.mode]||"\u5B9A\u65F6",xm[this.weather]||"\u81EA\u5B9A",ym[this.wind]||"\u81EA\u5B9A"]}get summary(){return bo(Math.floor(this.v[0]))+"     F7  "+this.modes.join("     F@  ").replace("@","8").replace("@","9")+"     F2  \u73AF\u5883\u8C03\u8282"}set(e,t){let{min:a,max:n,step:r}=Wi[e];this.v[e]=+Math.max(a,Math.min(n,Math.round(t/r)*r)).toFixed(3),this.note="",e===0&&(this.mode=-1),e>=3&&e<=5&&(this.weather=-1,this.velocity.fill(0,3,6)),e===7&&(this.wind=-1)}cycle(e){e===0&&(this.mode=(this.mode+1)%6,this.start=this.v[0],this.blend=0),e===1&&(this.weather=(this.weather+1)%5,this.phase=0),e===2&&(this.wind=(this.wind+1)%3)}button(e){this.note="",e===1&&(this.mode=this.mode===0?-1:0),e===2&&(this.weather=this.weather===0?-1:0),e===3&&this.cycle(2),e===4&&(this.saveAs=!this.saveAs),e===5&&(this.saveAs=!1,this.select(this.slot)),e===6&&(this.reset(),this.tell("\u5DF2\u6062\u590D\u663C\u591C\u548C\u5929\u6C14\u6D41\u8F6C"))}tell(e){this.note=e,this.until=performance.now()+1800}select(e){this.slot=e;let t=Rd(e),a=Hi(e+1);try{if(this.saveAs)return this.saveAs=!1,localStorage.setItem(t,JSON.stringify({values:this.v,timeAuto:this.mode===0,weatherAuto:this.weather===0,phase:this.phase,wind:this.wind})),this.saved[e]=!0,this.tell("\u5DF2\u4FDD\u5B58\u5230\u9884\u8BBE "+a);let n=JSON.parse(localStorage.getItem(t));if(!n)return this.tell("\u7A7A\u4F4D   \xB7   \u70B9\u4FDD\u5B58\u5230\uFF0C\u518D\u70B9\u76EE\u6807\u7F16\u53F7");if(!Array.isArray(n.values)||n.values.length!==11||!n.values.every(Number.isFinite)||!Number.isFinite(n.phase)||![-1,0,1,2].includes(n.wind))throw Error();n.values.forEach((r,s)=>this.set(s,r)),this.mode=n.timeAuto?0:-1,this.weather=n.weatherAuto?0:-1,this.phase=n.phase%180,this.wind=n.wind,this.tell("\u5DF2\u8F7D\u5165\u9884\u8BBE "+a)}catch{this.tell("\u9884\u8BBE\u4E0D\u53EF\u7528\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u672C\u5730\u5B58\u50A8")}}tick(e){let t=this.v,a=this.phase;this.t+=e,this.stream+=e*t[10];let n=(p,M,y,g,x=1)=>{let m=2*e/g,w=1/(1+m+.48*m*m+.235*m*m*m),_=Math.max(-x*g,Math.min(x*g,M-y)),T=((this.velocity[p]||0)+2/g*_)*e;return this.velocity[p]=((this.velocity[p]||0)-2/g*T)*w,M-_+(_+T)*w};if(this.mode||(t[0]=(t[0]+e*1440/t[1])%1440),this.mode>0){let p=(mm[this.mode]*60-this.start+2160)%1440-720;this.blend+=e/(1.45+.015*Math.abs(p)/4),t[0]=(this.start+p*bl(this.blend)+1440)%1440}let r=this.weather;r||(this.phase=a=(a+e*180/t[6])%180);let s=(p,M,y,g)=>bl((a-p)/(M-p))*bl((g-a)/(g-y));if(r>=0){let p=r===3?1:r===0?Math.max(s(11,26,47,64),.72*s(99,112,124,138)):0,M=r===2?1:r===3?.48:r===1?.035:.12+Math.max(.56*s(15,52,62,82),.85*s(93,119,130,156)),y=r===3?1:r===2?.66:r===1?.18:.56+Math.max(.44*s(13,32,59,98),.34*s(99,119,136,168));t[3]=n(3,t[3],p,1.26),t[4]=n(4,t[4],M,2.07),t[5]=n(5,t[5],y,y>t[5]?2.56:5.2)}let c=Cn(.96*t[3]**.69+.48*t[5]),l=Cn(.907*t[3]+.165*t[3]**2+.48*Cn((t[5]-.59)/.41));this.film+=(c-this.film)*(1-Math.exp(-e/(c>this.film?.93:6.8))),this.water+=(l-this.water)*(1-Math.exp(-e/(l>this.water?2.44:12.32)));let h=90-t[8]+57.296*t[9]*(.34*Math.sin(this.t*.114)+.23*Math.sin(this.t*.248+1.9)+(this.wind<0?0:t[3]*.24));this.heading=n(8,this.heading,this.heading+((h-this.heading+5400+180)%360-180),.68,96),this.wind>=0&&(t[7]=n(7,t[7],[.86+.57*t[3]-.21*t[4]+t[9]*.17*Math.sin(.39*this.t),1.76,0][this.wind],.72,1.55))}};var Cd=[[0,0,0],[0,213.6,80.39999999999999],[-52.8,14.399999999999999,85.2],[-7.26,13.607999999999999,99.24],[36,.432,106.8],[2.616,3.0119999999999996,12.96],[-1.488,.49199999999999994,12.9],[2.592,1.788,5.04],[39.6,-2.7432,107.244],[1.884,1.8239999999999998,103.116],[5.412,1.6440000000000001,15.672],[29.22,-1.0572,117.612],[-28.02,1.3128,98.52],[-1.224,2.6039999999999996,109.848],[-1.8239999999999998,.9432,109.608],[.156,2.784,84.36],[1.32,5.232,108.75599999999999],[38.58,2.124,115.092],[38.016,3.2039999999999997,112.52399999999999],[-1.2,4.296,174],[-.264,3.468,119.844],[52.559999999999995,-.66,114.18],[29.16,-.732,64.44],[-13.08,2.688,118.8],[0,5.808,102.84],[16.139999999999997,1.9799999999999998,113.75999999999999],[57.599999999999994,-.24,118.8],[2.856,1.884,104.28],[-2.6039999999999996,1.8239999999999998,103.68],[3.876,2.076,119.904],[10.5,2.7479999999999998,109.38000000000001],[-10.415999999999999,2.028,106.572],[7.571999999999999,2.796,120.94800000000001],[-3.7319999999999998,1.8479999999999999,119.36399999999999],[23.544,5.4959999999999996,206.988],[20.628,7.884,126.32399999999998]],kd=[[0,0,0],[0,0,115.19999999999999],[3.5999999999999996,1.2,115.19999999999999],[7.199999999999999,2.496,120],[42,-1.68,115.19999999999999],[5.688,5.556,16.188],[0,.22799999999999998,19.2],[8.112,.9839999999999999,8.196],[43.199999999999996,-3.1319999999999997,113.196],[5.712,1.8239999999999998,108],[6.5280000000000005,1.9919999999999998,16.727999999999998],[30.924,-1.6320000000000001,120.49199999999999],[-25.104000000000003,1.788,103.28399999999999],[12,5.0352,115.19999999999999],[.84,.168,115.19999999999999],[0,5.832,90.48],[-9.216,2.784,102.6],[31.668,-2.208,117.624],[41.124,-3.2640000000000002,107.172],[12.719999999999999,3.948,180.936],[7.116,2.5559999999999996,107.72399999999999],[47.136,-2.1024,115.52399999999999],[34.8,-2.28,62.4],[-20.4,1.464,122.39999999999999],[10.799999999999999,1.68,116.39999999999999],[21.36,1.8719999999999999,108.24],[69.6,1.2,120],[6.5760000000000005,1.2,108],[-6.48,1.2,108],[7.74,.78,123.6],[15.888,4.044,98.592],[-15.347999999999999,2.328,98.508],[15.491999999999999,3.168,131.964],[-7.776,.9839999999999999,123.6],[18.552,5.412,219.6],[-8.52,4.644,109.692]],ml=["","\u5168\u533A\u9E1F\u77B0","\u897F\u5761\u89C6\u91CE","\u8425\u9662\u5165\u53E3","\u4E1C\u5CB8\u6865\u5934","\u6A90\u4E0B\u6597\u62F1","\u6E7F\u77F3\u53E4\u9053","\u6797\u4E0B\u6839\u77F3","\u6865\u4E0B\u56DE\u6D41","\u8425\u5899\u85E4\u8513","\u6731\u67F1\u6F06\u75D5","\u6797\u7F18\u65B0\u53F6","\u9752\u82D4\u7816\u5899","\u671B\u7BAD\u697C","\u6821\u573A\u77F3\u523B","\u8425\u95E8\u724C\u533E","\u53A9\u820D\u6728\u5792","\u6865\u5934\u6750\u8D28","\u6EAA\u77F3\u6C34\u5149","\u5317\u5173\u54E8\u5854","\u6B66\u5907\u8425\u623F","\u6865\u4E1C\u77F3\u69DB","\u6EAA\u6865\u897F\u5CB8","\u5C04\u5703","\u5357\u95E8\u7EB5\u89C8","\u5175\u5668\u67B6","\u4E1C\u5CB8\u5C71\u811A","\u8F8E\u91CD\u8F66","\u5357\u95E8\u62D2\u9A6C","\u5317\u4FA7\u77F3\u5792","\u4E1C\u5357\u9F13\u4EAD","\u897F\u53A9","\u53CC\u5C42\u9A7F\u820D","\u8349\u6599\u69FD","\u5317\u5173\u504F\u95E8","\u897F\u5CAD"];var gl=[],xl=new Map;function yl(u,e){let t=u+e;if(xl.has(t))return xl.get(t);let a=document.createElement("canvas"),n=u===6?416:128;a.width=a.height=n;let r=a.getContext("2d");if(!gl[u]){let x=function(f,v,S){return S=Math.max(0,Math.min(1,S)),S*S*(3-2*S)},m=function([f,v],S,I=1){f=f*l+n/2,v=n/2-v*l,S*=l;for(let N=Math.max(0,Math.floor(v-S-1));N<Math.min(n,v+S+2);N++)for(let O=Math.max(0,Math.floor(f-S-1));O<Math.min(n,f+S+2);O++){let X=255*I*Math.min(1,S+.52-Math.hypot(f-O,v-N));X>c[N*n+O]&&(c[N*n+O]=X)}},_=function(f,v,S,I,N,O,X,Y=.14){for(let le=0;le<=212;le++){let te=le/212,Q=1-te;m([f*Q*Q+2*S*te*Q+N*te*te,v*Q*Q+2*I*te*Q+O*te*te],X*Q+Y*te)}},T=function(f,v,S,I,N){_(f,v,(f+S)/2,(v+I)/2,S,I,N,N)},P=function(f,v,S,I){for(let N=0;N<=420;N++)m(w(f+(v-f)*N/420,S),I)},c=gl[u]=new Uint8ClampedArray(n*n),l=n*.01,{sin:h,cos:p,abs:M,max:y,PI:g}=Math,w=(f,v)=>[p(f)*v,h(f)*v];if(u==7||u==8)for(let f=0;f<n;f++)for(let v=0;v<n;v++){let S=v/n,I=M(f*2/n-1),N=u==7?(1-x(0,1,S))*(1-x(0,1,y(0,I*1.7-.7))):1-x(0,1,S);c[f*n+v]=Math.floor(N*255)}else if(u==6){for(let f=0;f<85;f++)for(let v=0;v<710;v++){let S=v/710,I=-1.79+S*(5.28+.74*h(f*9.14))+.16*h(f*52),N=43+2.62*h(812.43*f)+1.3*h(49*f)*(1-S)+.42*h(7*I);m(w(I,N),.22+.27*p(f)*p(f),(.19+.68*M(h(f*139)))*(1-.64*S))}for(let f=0;f<69;f++)m(w(f*.07-1.3,44+4.21*h(f*51)),.19+.48*M(p(f)),.77)}else if(u==5){P(.39,2.75,44,1.1),P(3.54,5.89,44,1.1);for(let f=0;f<3;f++){let v=f*2.094;for(let S=0;S<180;S++){let I=S/180;m(w(v+2.97*I,4+32*I),.41+3.71*h(I*g))}}}else if(u==0)_(-26,29,15,5,33,-34,5),_(-27,18,6,1,23,-28,1.55),T(-30,11,-14,34,2),T(-24,23,-38,34,2.8),_(-35,1,4,6,32,32,2.4);else if(u==1)_(-31,29,-7,9,37,-34,4.8),_(-35,10,-11,0,14,-24,2.5),_(-7,29,16,6,38,-12,2.2),T(20,-21,35,-34,1),T(37,-34,31,-19,2);else if(u==2){for(let f=0;f<3;f++){let v=-25+f*18;_(v,30,v+28,-5,v+4,-35,4.1)}_(-35,2,-5,-14,35,0,2),_(-36,16,-2,1,34,12,1.7)}else if(u==3)_(-35,-23,14,-19,36,-1,3),_(36,-1,12,18,-27,34,3.2),_(9,0,-9,-12,-35,-9,3),_(9,0,-5,12,-32,18,3),T(-13,2,-34,3,1.3);else if(u==4)T(0,-36,0,32,2.5),_(0,-36,14,-5,1,11,3),_(-24,15,0,28,24,15,2.6),_(-29,-17,-51,17,1,30,3),_(27,25,51,-7,12,-22,3);else if(u==9){T(-23,-31,23,-31,3),T(-23,31,23,31,3);for(let f=-1;f<=1;f+=2)_(18*f,-28,19*f,-16,0,0,2.8,2),_(0,0,19*f,16,19*f,29,2,2.8);T(-11,23,11,23,2),T(-9,-17,9,-17,3)}else for(let f=-1;f<=1;f+=2)T(0,-36,36*f,0,2),T(0,36,36*f,0,2),T(5*f,-14,5*f,14,2.4),T(14*f,-5,14*f,5,2.4)}let s=r.createImageData(n,n);for(let c=0;c<n*n;c++)s.data[4*c+3]=gl[u][c];return r.putImageData(s,0,0),r.globalCompositeOperation="source-in",r.fillStyle=e,r.fillRect(0,0,n,n),xl.set(t,a),a}var Pd=["\u4E9A\u7D22","\u6C38\u6069","\u963F\u5361\u4E3D","\u614E","\u52AB","\u827E\u745E\u8389\u5A05","\u674E\u9752","\u8D75\u4FE1","\u6613","\u5B59\u609F\u7A7A"],vm=["\u8FDE\u65A9","\u65A9\u94A2\u95EA","\u98CE\u5899","\u8E0F\u524D\u65A9","\u72C2\u98CE\u7EDD\u606F\u65A9"],Nd=[3,7,9,10,11,0,-1],Dd=[[149,739],[318,765],[304,627],[188,531],[70,568],[465,786],[453,636]],Ze="#faf6e0",Ae="#fccd83",_t="#96ead0",yt="#a6b8b5",Pa="#ff6638",Wa="#0a1418e0",Dt="#c0a16475",rn="#08121300",po="#051014f6",oi=(u,e,t)=>Math.max(e,Math.min(u,t)),vl=u=>(u%360+540)%360-180,Ml=Math.PI/180;function Fd({hero:u,guards:e,ground:t,chests:a,exits:n,loot:r,play:s,clear:c,climate:l,cmd:h,get:p}){let M=document.querySelector("#overlay"),y=M.getContext("2d"),g=new Image,x=new Image;g.src="seal.png",x.onload=()=>{Ee=!0},g.onload=()=>{Ee=!0};let m=[],w=["\u9A7F\u888B","\u677E\u8102","\u6E21\u53E3\u8D27\u7269","\u5FA1\u53A9\u91D1\u5370","\u5BC6\u672D","\u5317\u5173","\u4E1C\u6E21","\u5B88\u5370\u76D1\u519B"],_=[60,140,120,320,200],T=()=>m.reduce((R,F)=>R+_[F],0),P=()=>m.reduce((R,F)=>_[R]<=_[F]?R:F),f="",v=!0,S=navigator.maxTouchPoints>1||/Android|iPhone|iPad/.test(navigator.userAgent)||matchMedia("(pointer:coarse)").matches||new URLSearchParams(location.search).has("touch"),I=0,N=0,O=-1,X=!1,Y=[],le=[],te=[-99,-99],Q=1,ge=0,ie=1600,W=800,Me=0,Te=0,Ee=!0,Qe=120,se,Ue,_e,je=0,kt=()=>parseFloat(getComputedStyle(M).paddingLeft)||0;function wt(){Nn(),le=[],Ee=!0}function Oe(R){f=f===R?"":R,wt(),l.saveAs=!1,l.note="",document.pointerLockElement&&document.exitPointerLock()}let ut=R=>R===0?!e[4].hp:R===1?m.includes(3):R===4&&r.has(4),Re=()=>O<0?-1:O===4?4:O===3&&!r.has(2)?2:e[4].hp?7:m.includes(3)?O===3?6:5:3;function mt(R){return R===3&&e[4].hp?"\u5148\u51FB\u8D25\u5B88\u5370\u76D1\u519B":R>=5&&!m.includes(3)?e[4].hp?"\u5148\u51FB\u8D25\u5B88\u5370\u76D1\u519B":"\u53D6\u56DE\u5FA1\u53A9\u91D1\u5370\u540E\u64A4\u79BB":R===6&&!r.has(2)?"\u4E1C\u6E21\u9700\u8981\u6E21\u724C":R<5&&m.length===3&&_[R]<=_[P()]?"\u80CC\u5305\u5DF2\u6EE1\uFF0C\u73B0\u6709\u7269\u8D44\u4EF7\u503C\u66F4\u9AD8":""}function kn(R){if(ut(R))return;let F=R===4?4:R===3&&!r.has(2)?2:-1;if(R!==O&&F>=0&&mt(F)){h("note","\u65E0\u6CD5\u66FF\u6362\u66F4\u9AD8\u4EF7\u503C\u7269\u8D44"),Oe("");return}O=O===R?-1:R,X=O>=0,Oe("")}function pe(R,F,j,L,J){y.fillStyle=J,y.fillRect(R,F,j,L)}function nt(R,F,j,L,J,$){let re=y.createLinearGradient(0,F,0,F+L);re.addColorStop(0,J),re.addColorStop(1,$),pe(R,F,j,L,re)}function we(R,F,j,L,J,$=Ze,re="center",me=!1){let ce=F+(re==="center"?L/2:re==="right"?L:0),be=j+1.139*J;y.font=J+"px "+(me?'"STXingkai","KaiTi","STKaiti","SimSun",serif':'"Microsoft YaHei","PingFang SC",sans-serif'),y.textAlign=re,y.fillStyle="#000a",y.fillText(R,ce+1,be+1,L),y.fillStyle=$,y.fillText(R,ce,be,L)}let We=(R,F,j,L,J=Ze,$=470)=>we(R,F,j,$,L,J,"left"),ct=(R,F,j,L,J,$=Ze,re="center")=>we(R,F,j,L,J,$,re,!0);function gt(R,F,j,L,J){y.drawImage(yl(R,J),F-L/2,j-L/2,L,L)}function aa(R,F,j,L,J=!1){y.save(),y.translate(R+(J?j:0),F),y.scale(J?-1:1,1),y.drawImage(yl(7,"#061013db"),0,0,j,L),y.restore()}function vt(R,F,j,L){y.save(),y.translate(R,F),y.rotate(Math.PI/4),pe(-j/2,-j/2,j,j,L),y.restore()}function Ie(R,F,j,L=7){vt(R,F,1.6*L,j),vt(R,F,L,Wa),vt(R,F,.43*L,j)}function Xi(R,F,j,L){if(x.src||(x.src="goods.png"),!x.naturalWidth)return;let J=x.naturalWidth/3,$=x.naturalHeight/2;y.drawImage(x,(R%3+.008)*J,(Math.floor(R/3)+.008)*$,J*.984,$*.984,F-L/2,j-L/2,L,L)}function Kt(R,F,j,L,J,$="",re=!1){return le.push({x:R,y:F,w:j,h:L,action:J,title:$,round:re}),te[0]>=R&&te[0]<=R+j&&te[1]>=F&&te[1]<=F+L}function na(R,F,j,L,J,$,re=!1,me=21){let ce=Kt(F,j,L,J,$,R);pe(F,j,L,J,re||ce?Ae:"#c8af7a80"),nt(F+1,j+1,L-2,J-2,re?"#d2aa67":ce?"#38423a":"#132124f0",re?Ae:Wa),we(R,F,j+J/2-me*.74,L,me,re?"#19120b":Ze)}function li(R,F,j,L,J,$,re,me){pe(R-2,F-2,j+4,L+4,"#020a0cd9"),pe(R,F,j,L,"#54352d"),pe(R,F,j*$,L,"#deac77"),pe(R,F,j*J,L,re);for(let ce=1;ce<me;ce++)pe(R+j*ce/me,F,1,L,"#0005")}let hi=R=>{I=(R+10)%10,N=I?performance.now()+1800:0,Ee=!0};function yo(){let R=450+innerHeight/(2*Q),F=900-R,j=W-652,L=R-163,J="#f1cb86",$="#fff1cf";nt(0,F,ie,162,"#030708bd",rn),aa(-12,F-8,396,128),gt(6,65,F+58,59,J),ct("\u58F9",41,F+34,48,27,$),ct("\u677E\u6EAA\u524D\u54E8",111,F+24,226,38,$,"left"),We("\u5FA1\u9A6C\u76D1   /   \u5916\u5C71\u9053",115,F+76,15,J),we(S?"\u8F7B\u89E6\u9009\u62E9\u884C\u8005    \xB7    \u62D6\u52A8\u8F6C\u8EAB":"\u62D6\u52A8\u65CB\u8F6C\u89D2\u8272     \xB7     \u53F3\u952E\u590D\u4F4D",ie-444,F+36,395,16,Ze,"right"),nt(0,R-317,ie,176,rn,"#050b0ced"),aa(j-42,R-247,353,89),nt(0,R-141,ie,141,Wa,po),pe(j,L,1304,1,Dt),Ie(j,L,J,4),Ie(j+1304,L,J,4),ct("\u4E9A\u7D22",j,L-69,242,44,$,"left"),pe(j+104,L-43,1,21,Dt),We("\u75BE\u98CE\u5251\u8C6A",j+123,L-47,19,J),se.notice>0?we(se.text,j+534,L-47,465,22,J,"right"):_e<N?(y.globalAlpha=oi((N-_e)/250,0,1),we(Pd[I]+"   \xB7   \u656C\u8BF7\u671F\u5F85",j+534,L-47,465,22,J,"right"),y.globalAlpha=1):we(S?"\u8F7B\u89E6\u9875\u7B7E\u67E5\u770B":"A    /    D     \u6D4F\u89C8\u884C\u8005",j+652,L-42,350,16,Ze,"right"),Pd.forEach((be,ve)=>{let Xe=j+101*ve,Ke=R-141,qa=Kt(Xe,Ke,94,104,()=>hi(ve),be),Sa=_e<N&&ve===I,bt=Sa||!ve?J:qa?Ae:"#948c7358",Ki=Sa?$:qa?J:"#a8b5acd1";pe(Xe,Ke,94,104,bt);let di=ve?1:2;pe(Xe+di,Ke+di,94-di*2,104-di*2,po),ve?(nt(Xe+1,Ke+1,92,74,Sa?"#614523b0":"#323e3a71",rn),gt(6,Xe+47,Ke+38,62,"#cab88530"),ct(be[0],Xe,Ke+18,94,32,Ki),gt(9,Xe+82,Ke+13,15,bt)):(g.naturalWidth&&y.drawImage(g,Xe+2,Ke+2,90,73),nt(Xe+2,Ke+39,90,37,rn,"#24190fb0"),nt(Xe+2,Ke+66,90,36,"#5c391b2a","#795324ed"),Ie(Xe+47,Ke-2,J)),we(be,Xe,Ke+73,94,17,ve?Ki:$)});let re=j+1042,me=R-132,ce=Kt(re,me,262,65,()=>h("start"),"\u8FDB\u5165\u677E\u6EAA");pe(re-4,me-4,270,73,Dt),pe(re-3,me-3,268,71,po),nt(re,me,262,65,ce?$:J,ce?J:"#ce9d52"),Ie(re+21,me+32,Wa,5),Ie(re+241,me+32,Wa,5),ct("\u8FDB\u5165\u677E\u6EAA",re,me+7,262,31,po),we(S?"\u8F7B\u89E6\u51FA\u53D1":"ENTER   \u51FA\u53D1       ESC   \u9000\u51FA",re,me+77,262,15)}function qr(){let R=f==="pack",F=r.has(2);if(pe(0,-500,ie,1900,"#030809bf"),pe(W-461,76,922,707,"#0a1517f9"),nt(W-461,76,922,166,"#223130e6",rn),pe(W-461,76,922,2,Ae),pe(W-461,781,922,1,Dt),na("\u968F\u8EAB\u884C\u56CA   B",W-438,101,187,70,()=>{R||Oe("pack")},R,24),na("\u524D\u54E8\u4EFB\u52A1   J",W-241,101,187,70,()=>{R&&Oe("job")},!R,24),we(R?"\u5DF2\u643A\u5E26   "+m.length+" / 3     \xB7     \u4EF7\u503C   "+T():"\u593A\u5370    /    "+Ue,W+49,116,355,24,Ae,"right"),R){pe(W-413,215,826,1,Dt);for(let j=0;j<3;j++){let L=W+278*(j-1),J=m[j],$=J===3?Ae:J===2?_t:Ze,re=J!=null;if(pe(L-129,256,258,330,re?Ae:"#6e948c54"),pe(L-128,257,256,328,"#0b1617"),nt(L-126,259,252,231,re?"#45462e9e":"#1e313066",rn),We("0"+(j+1),L-106,270,18,re?Ae:yt),!re){vt(L,395,60,Dt),vt(L,395,58,Wa),Ie(L,395,Dt,6),we("\u7A7A \u4F4D",L-120,484,240,20,yt);continue}gt(6,L,370,209,$+"19"),Xi(J,L,367,169),we(w[J],L-122,456,244,26,$),pe(L-85,510,170,1,Dt),Ie(L,510,Ae,4),we("\u4EF7\u503C   "+_[J],L-125,526,250,20,$)}F&&Xi(5,W-213,623,60),we(m.length?m.includes(3)?"\u5DF2\u83B7\u5FA1\u53A9\u91D1\u5370\uFF0C\u53EF\u524D\u5F80\u5317\u5173\u64A4\u79BB":F?"\u5DF2\u53D6\u5F97\u4E1C\u6E21\u6E21\u724C":"\u641C\u53D6\u7269\u8D44\u53EF\u56DE\u590D\u6C14\u8840":"\u5C1A\u672A\u641C\u53D6\u7269\u8D44",W-400,607,800,20,_t),pe(W-413,669,826,1,Dt),we("\u884C\u56CA\u88C5\u6EE1\u540E\uFF0C\u4EF7\u503C\u66F4\u9AD8\u7684\u65B0\u7269\u8D44\u4F1A\u66FF\u6362\u4EF7\u503C\u6700\u4F4E\u7684\u4E00\u4EF6\u3002",W-420,705,840,19,yt)}else{let j=["\u51FB\u8D25\u6821\u573A\u76D1\u519B\uFF0C\u89E3\u9664\u91D1\u5370\u5C01\u9501","\u51FB\u8D25\u76D1\u519B\u540E\uFF0C\u641C\u53D6\u56DB\u53F7\u7BB1\u7684\u5FA1\u53A9\u91D1\u5370","\u643A\u5FA1\u53A9\u91D1\u5370\u51FA\u5317\u5173\uFF0C\u5B88\u4F4F 4 \u79D2",F?"\u643A\u5FA1\u53A9\u91D1\u5370\u548C\u6E21\u724C\u64A4\u79BB\uFF0C\u5B88\u4F4F 2 \u79D2":"\u4ECE\u4E1C\u6EAA\u4E09\u53F7\u7BB1\u53D6\u6E21\u724C\uFF0C\u518D\u643A\u91D1\u5370\u6E21\u6CB3","\u641C\u53D6\u5317\u5854\u9644\u8FD1\u4E94\u53F7\u7BB1\u7684\u5BC6\u672D"];["\u65A9\u5C06","\u593A\u5370","\u5317\u5173","\u4E1C\u6E21","\u5BC6\u672D"].forEach((L,J)=>{let $=224+87*J,re=ut(J),me=O===J;me&&nt(W-413,$-3,826,85,"#634b2069",rn),pe(W-413,$-4,826,1,Dt),Ie(W-390,$+37,re?_t:me?Ae:yt,10),ct(L,W-354,$+11,119,29,re?_t:Ze,"left"),J&&Xi(J===4?4:J===3?5:3,W-249,$+38,56),We(j[J],W-203,$+21,20,re?_t:Ze,442),re?we(J===4&&!m.includes(4)?"\u5DF2\u641C\u53D6":"\u5DF2\u5B8C\u6210",W+247,$+20,164,21,_t):na(me?"\u53D6\u6D88\u8FFD\u8E2A":"\u8FFD\u8E2A",W+247,$+11,164,65,()=>kn(J),me)}),pe(W-413,655,826,1,Dt),We(O<0?"\u9009\u62E9\u4E00\u9879\u76EE\u6807\u540E\uFF0C\u5730\u9762\u4F1A\u663E\u793A\u884C\u8FDB\u65B9\u5411\u3002":"\u518D\u6B21\u70B9\u51FB\u53EF\u53D6\u6D88\u8FFD\u8E2A\uFF0C\u7F3A\u5C11\u51ED\u8BC1\u65F6\u5148\u6307\u5411\u83B7\u53D6\u5730\u70B9\u3002",W-407,708,19,yt),O>=0&&na("\u5730\u9762\u8DEF\u5F15   "+(X?"\u5F00":"\u5173"),W+211,689,204,67,()=>{X=!X})}}function vo(){pe(0,-500,ie,1900,"#05090ae3");let R=W-471,F=102,j=ce=>R+(ce+72)*3.7,L=ce=>F+(192-ce)*3.7;ct("\u677E\u6EAA\u524D\u54E8",R,29,176,38,Ze,"left"),pe(R,98,942,1,Ae),pe(R,817,942,1,Ae),We("\u4E0A\u5317\u4E0B\u5357     \xB7     \u8303\u56F4  144 \xD7 192 m",R+608,50,17,yt),pe(R,F,533,711,"#192a2d");for(let ce=0;ce<24;ce++)for(let be=0;be<24;be++){let ve=t((6*be-69)*1.2,(ce*8+4)*1.2)/1.2;ve>1&&pe(R+be*22.2,F+(23-ce)*29.6,22.7,30,"rgba(156,150,79,"+ve*.031+")")}for(let ce=0;ce<=6;ce++)pe(R+ce*88.8,F,1,711,"#ffffff0e");for(let ce=0;ce<=8;ce++)pe(R,F+ce*88.8,533,1,"#ffffff0e");function J(ce,be,ve){y.strokeStyle=ve,y.lineWidth=be,y.beginPath();for(let[Xe,Ke]of ce)y.lineTo(j(Xe),L(Ke));y.stroke()}J(Array.from({length:38},(ce,be)=>[34+2.7*Math.sin((39+be*3)*.075),39+be*3]),24,"#215c66");for(let ce of[[[0,2],[0,190]],[[0,27],[-23,42],[-44,60],[-45,96],[-43,124],[-28,147],[0,167]],[[0,27],[24,52],[47,52],[48,96],[49,133],[22,133],[0,167]],[[-45,96],[48,96]],[[49,133],[66,133]],[[-28,147],[13,147]]])J(ce,6,"#8f8a6e");for(let ce of[52,96,133])J([[27,ce],[41,ce]],12,"#bf9e6b");for(let ce of[-1,1])for(let be of[-1,1])J([[6*be,96+19*ce],[20*be,96+19*ce],[20*be,96+ce*4]],6,Pa);n.forEach((ce,be)=>Ie(j(ce.x/1.2),L(ce.z/1.2),!be||r.has(2)?_t:yt,11)),e.slice(5,7).map(ce=>[ce.x/1.2,ce.z/1.2]).forEach(([ce,be],ve)=>{if(e[5+ve]?.hp){for(let Xe=-28;Xe<=28;Xe+=3){let Ke=(se.faces[ve]+Xe)*Ml;J([[ce,be],[ce+20*Math.sin(Ke),be+20*Math.cos(Ke)]],2.5,"#ff401255")}pe(j(ce)-5,L(be)-5,10,10,Pa)}}),J(Y,2.5,Ze),a.forEach((ce,be)=>{let ve=j(ce.x/1.2),Xe=L(ce.z/1.2);vt(ve,Xe,20,Wa),we(be+1,ve-16,Xe-12,32,16,r.has(be)?yt:Ae)}),We("\u5317\u5173",R+285,F+24,16,_t),We("\u4E1C\u6E21",R+447,F+231,16,r.has(2)?_t:yt),We("\u677E\u810A",R+42,F+310,17),We("\u519B\u8425",R+190,F+302,17),We("\u6EAA\u9053",R+443,F+290,17);let $=u.x/1.2,re=u.z/1.2;Ie(j($),L(re),Ze,10),J([[$,re],[$+6.48*Math.sin(se.yaw),re+6.48*Math.cos(se.yaw)]],4,Ze);let me=R+586;We("\u643A\u5E26\u7269\u8D44     "+m.length+" / 3       \u4EF7\u503C "+T(),me,107,21),_.forEach((ce,be)=>{let ve=166+40*be;We(be+1+"    "+w[be],me,ve,18,r.has(be)?yt:Ae),We(ce,me+170,ve,18),We(m.includes(be)?"\u643A\u5E26\u4E2D":r.has(be)?"\u5DF2\u820D\u5F03":"\u672A\u641C\u53D6",me+270,ve,16,m.includes(be)?_t:yt)}),We("\u641C\u53D6\u7269\u8D44\u56DE\u590D 25 \u6C14\u8840\uFF0C\u91D1\u5370\u5728 4 \u53F7\u7BB1\u3002",me,374,16,yt),pe(me,425,355,1,yt),We("\u5317\u5173     4 \u79D2     \u643A\u5E26\u5FA1\u53A9\u91D1\u5370",me,448,19,_t),We("\u4E1C\u6E21     2 \u79D2     "+(r.has(2)?"\u5DF2\u53D6\u5F97\u6E21\u724C":"\u9700\u5148\u641C\u53D6 3 \u53F7\u8D27\u7269"),me,493,19,r.has(2)?_t:Ae),We("\u7EA2\u6247\u533A\u4E3A\u5854\u54E8\u89C6\u91CE\uFF0C\u8B66\u6212\u6EE1\u683C\u4F1A\u62DB\u6765\u652F\u63F4\u3002",me,566,16,Pa),We("\u8DF3\u4E0A\u5854\u53F0\u51FB\u8D25\u5178\u7C3F\uFF0C\u53EF\u89E3\u9664\u8BE5\u5854\u8B66\u6212\u3002",me,601,16),We("\u767D\u7EBF\u8BB0\u5F55\u884C\u8D70\u8F68\u8FF9\uFF0C\u767D\u6807\u77ED\u7EBF\u6307\u5411\u955C\u5934\u524D\u65B9\u3002",me,667,16,yt),We("\u5269\u4F59  "+Ue+"     \u770B\u56FE\u65F6\u6682\u505C\u8BA1\u65F6",me,736,19),we(l.summary+"          Tab   /   M      \u6536\u8D77\u5730\u56FE",0,840,ie,17,Ae)}function Mo(){let R=ie-444,F=l.modes;pe(R-4,25,426,854,"#0507077d"),pe(R,29,418,846,"#091618f3"),pe(R,29,418,2,Ae),pe(R,873,418,1,Dt),ct("\u6EAA\u5C71\u6C14\u8C61",R+21,37,201,32,Ze,"left"),we("\u5B9E\u65F6\u9884\u89C8   \xB7   \u8BA1\u65F6\u6682\u505C",R+164,55,166,14,yt);let j=[[337,47,60,33],[242,97,154,34],[242,277,154,34],[242,499,154,34],[22,790,108,41],[139,790,108,41],[256,790,140,41]];["\u5173\u95ED","F7    "+(l.mode?"\u56FA\u5B9A\u65F6\u523B":"\u663C\u591C\u6D41\u8F6C"),"F8    "+F[1],"F9    "+F[2],l.saveAs?"\u53D6\u6D88\u4FDD\u5B58":"\u4FDD\u5B58\u5230","\u91CD\u65B0\u8F7D\u5165","\u6062\u590D\u9ED8\u8BA4"].forEach((L,J)=>{let[$,re,me,ce]=j[J],be=Kt(R+$,re,me,ce,()=>J?l.button(J):Oe(""),L),ve=[!1,!l.mode,!l.weather,l.wind!==2,l.saveAs][J];J>0&&J<=3&&(pe(R+22,re-11,374,1,Dt),Ie(R+29,re+ce/2,Ae,4),We(["\u65F6\u8FB0\u4E0E\u5149\u7167","\u6C14\u5019\u4E0E\u5730\u8868","\u98CE\u5411\u4E0E\u6EAA\u6D41"][J-1],R+46,re+3,18,Ae)),pe(R+$,re,me,ce,be?"#39463a":ve?"#133935":"#182728"),pe(R+$,re+ce-1,me,1,be?Ae:Dt),we(L,R+$,re+ce/2-12,me,16,ve?_t:be?Ae:Ze)}),Wi.forEach(({name:L,min:J,max:$,y:re},me)=>{let ce=l.v[me],be=Kt(R+110,re-20,208,40,"slider"+me,L),ve=be?Ae:_t,Xe=195*oi((ce-J)/($-J),0,1);be&&pe(R+12,re-20,394,40,"#5e7d6e22"),We(L,R+23,re-13,17),pe(R+116,re-3,195,6,"#34494a"),pe(R+116,re-3,Xe,6,ve),pe(R+116+Xe-(be?7:5.5),re-(be?12:9.5),be?14:11,be?24:19,ve),we(Id(me,ce),R+315,re-12,80,16,ve,"right")}),pe(R+22,708,374,1,Dt),We(l.saveAs?"\u8BF7\u9009\u62E9\u4FDD\u5B58\u4F4D\u7F6E   \xB7   \u5DF2\u6709\u9884\u8BBE\u5C06\u88AB\u8986\u76D6":"\u672C\u673A\u9884\u8BBE   \xB7   \u70B9\u7F16\u53F7\u5207\u6362",R+22,711,15,l.saveAs?Ae:yt);for(let L=0;L<6;L++){let J=R+22+L*63,$=L===l.slot,re=l.saved[L],me=Kt(J,739,58,37,()=>l.select(L),"\u9884\u8BBE "+Hi(L+1))?Ze:$||l.saveAs?Ae:re?_t:yt;pe(J,739,58,37,$?"#473a24":"#17292b"),pe(J,774,58,2,$?me:Dt),we(Hi(L+1),J,744,re?45:58,17,me),re&&Ie(J+44,757,me,3.4)}we(l.note&&_e<l.until?l.note:"\u62D6\u52A8\u8C03\u8282    \xB7    \u6EDA\u8F6E\u5FAE\u8C03    \xB7    F2 / Esc \u6536\u8D77",R,839,418,15,yt)}function _o(){let R=!se.finish;pe(0,-500,ie,1900,"#04080ccc"),gt(6,W,369,446,"#c9ad6b2b"),gt(5,W,148,58,Ae),we("\u677E \u6EAA \u524D \u54E8     /     01",0,196,ie,20,Ae),ct(R?"\u6682\u65F6\u4F11\u6574":se.ending,0,255,ie,46,R?Ze:se.won?_t:Pa),we("\u643A\u5E26   "+(m.length?m.map(F=>w[F]).join("   \xB7   "):"\u7A7A"),0,377,ie,19),we((R?"\u5F53\u524D\u4EF7\u503C  "+T():"\u6210\u529F\u5E26\u51FA  "+(se.won?T():0))+"       \u8DEF\u7A0B  "+Math.round(se.metres)+" m       \u7528\u65F6  "+Math.round(se.elapsed)+" \u79D2       \u6700\u9AD8\u8B66\u6212  "+Math.round(se.peak)+"%",0,442,ie,21),R&&(we(l.summary,0,506,ie,17),S&&Kt(W-380,480,760,87,()=>Oe("env"),"\u6C14\u8C61")),["\u7EE7\u7EED   Esc","\u91CD\u5F00   R","\u6362\u89D2\u8272   C","\u9000\u51FA   Q"].forEach((F,j)=>{(j||R)&&na(F,W-412+j*211,590,192,72,()=>j?h(["","reset","hall","exit"][j]):Oe(""),j===1)})}function wo(){let R=ie-Te-73,F="#fff1cf";["\u6682\u505C","\u8131\u56F0","GM"].forEach(($,re)=>{let me=142+re*111,ce=re===1?()=>h("recover"):()=>Oe(re?"gm":"pause"),be=Kt(R-53,me-53,106,106,ce,$,!0);if(y.save(),y.translate(R,me),y.fillStyle=be?"#394541ec":"#09161bc9",y.strokeStyle="#ebca8baf",y.lineWidth=2,y.beginPath(),y.arc(0,0,45,0,Math.PI*2),y.fill(),y.stroke(),Ie(0,-45,Ae,4),!re)for(let ve of[-11,4])pe(ve,-24,7,23,F);re===1&&(y.beginPath(),y.lineWidth=4,y.strokeStyle=F,y.arc(0,-13,12,-3.05,1.85),y.stroke(),y.fillStyle=F,y.fill(new Path2D("M-19 -18L-12 -7L-4 -18Z"))),we($,-45,re===2?-21:1,90,re===2?26:20,re===2?Ae:F),y.restore()});let j=Math.max(423+Me,Math.min(W-25,ie-Te-700)),L=ie-Me-Te<1340?437:826,J=L<500?Me+198:j;nt(J-174,L-42,348,84,"#142524cf","#060e13cc");for(let $ of[-42,41])pe(J-174,L+$,348,1,"#e6bd7488");["\u5730\u56FE","\u80CC\u5305","\u4EFB\u52A1"].forEach(($,re)=>{let me=J+(re-1)*116;Kt(me-58,L-51,116,102,()=>Oe(["map","pack","job"][re]),$),re&&pe(me-58,L-23,1,46,"#e9c88b77"),y.save(),y.translate(me-27,L),y.strokeStyle=Ae,y.lineWidth=2.3,y.lineJoin="round",y.stroke(new Path2D(["M-16 -12L-5 -16L5 -11L16 -15V12L5 16L-5 11L-16 15ZM-5 -16V11M5 -11V16","M-14 15V-6Q-14 -12 -7 -12H7Q14 -12 14 -6V15ZM-6 -12V-17H6V-12M-9 3H9V11H-9Z","M-12 -16H12V16H-12ZM-6 -8H6M-6 -1H6M-6 6H2"][re])),y.restore(),we($,me-7,L-17,62,23)})}function So(){let R=W-434;nt(R,108,868,684,"#152627fb","#060f12fb");for(let F of[108,791])pe(R,F,868,2,"#d6ad68");ct("\u677E\u6EAA  \xB7  \u8C03\u8BD5",R+44,143,300,35,Ae),we(se.res+"     "+se.fps+" FPS   \xB7   \u6682\u505C\u4E2D",R+367,157,451,20,Ze,"right"),[["god","\u89D2\u8272\u65E0\u654C"],["instant","\u6280\u80FD\u65E0\u51B7\u5374"],["freeze","\u51BB\u7ED3\u654C\u4EBA"],["calm","\u505C\u6B62\u98CE\u573A"],["noFX","\u9690\u85CF\u6218\u6597\u7279\u6548"],["monitor","\u663E\u793A\u5E27\u7387"]].forEach(([F,j],L)=>{let J=se.gm[F];na(j+"    "+(J?"\u5F00":"\u5173"),R+46+L%2*398,232+Math.floor(L/2)*101,378,82,()=>h("debug",F),J,24)}),na("\u6C14\u8C61\u4E0E\u73AF\u5883\u53C2\u6570",R+46,555,378,84,()=>Oe("env"),!1,24),na("\u5207\u6362\u89C2\u5BDF\u89C6\u89D2",R+444,555,378,84,()=>{Oe(""),h("observe",1)},!1,24),na("\u6062\u590D\u8C03\u8BD5\u9ED8\u8BA4\u503C",R+46,677,378,74,()=>h("debug","reset")),na("\u7EE7\u7EED\u6E38\u620F",R+444,677,378,74,()=>Oe(""),!0,24)}function Ao(){let R=se.hp>36?_t:Pa;if(S){wo();let F=198+Me,j=694;gt(6,F,j,255,"#d1bd94b0"),vt(F,j,136,"#02060742"),Kt(F-172,j-172,344,344,"stick","\u6447\u6746",!0),F+=87*se.stick.x,j-=87*se.stick.z,gt(6,F,j,91,Ze),Ie(F,j,Ae,23),we(se.stick.length()>.79?"\u75BE\u8DD1":"\u79FB\u52A8",134+Me,821,128,20),ct("\u4E9A\u7D22",51+Me,196,158,26,Ze,"left"),we(se.hp+" / 120",183+Me,205,148,19,Ze,"right"),li(51+Me,246,280,9,se.hp/120,Qe/120,R,6)}else{aa(-15,722,488,190),aa(ie-512,731,524,178,!0);let F=Math.min(239,ie*.203);gt(6,78,810,84,"#dcb877bf"),gt(5,78,810,53,Ze),ct("\u4E9A\u7D22",132,760,174,28,Ze,"left"),we(se.hp+"  /  120",132,775,F,15,Ze,"right"),li(132,805,F,8,se.hp/120,Qe/120,R,6),Ie(129,809,Ae,3.7),Ie(134+F,809,Ae,3.7);for(let j=0;j<2;j++)pe(132+(F+5)*j*.5,820,(F-5)*.5,3,j<se.charge?Ae:"#f2d19647");se.elapsed<22&&We("\u7A7A\u683C  \u8DF3\u8DC3    \xB7    Shift  \u75BE\u8DD1    \xB7    E  \u4EA4\u4E92",132,836,14)}for(let F=0;F<(S?7:5);F++){let j=S?ie-Te-Dd[F][0]:ie-77-(4-F)*83,L=S?Dd[F][1]:802,J=F?56:83,$=Nd[F],re=F>0&&F<5?se.cool[$]:0,me=se.lock&&(se.action===$||!F&&se.action<7||F===1&&se.action===8),ce=F===1&&se.charge===2||F===4&&se.airborne||F===6&&(se.door||se.near>=0),be=re>0||F===4&&!se.airborne,ve=be?yt:ce||me?_t:Ae,Xe=F===5?"\u8DF3\u8DC3":F===6?se.door?"\u5F00\u5173\u95E8":"\u957F\u6309\u4EA4\u4E92":F===1&&se.charge===2?"\u65CB\u98CE":vm[F];if(S){let Ke=F?62:88;Kt(j-Ke,L-Ke,Ke*2,Ke*2,"skill"+F,Xe,!0),vt(j,L,J*1.39,"#060e0fae"),gt(6,j,L,J*2.19,ve),re>0?we(re.toFixed(1),j-J,L-18,J*2,24):F<5?gt(F,j,L,F?62:92,be?yt:Ze):ct(F===5?"\u8DC3":se.door?"\u95E8":se.near>=5?"\u64A4":"\u53D6",j-J,L-25,J*2,34,ve),F&&we(Xe,j-77,L+47,154,17)}else gt(6,j,L,me?74:67,ve),vt(j,L,40,"#050b0bde"),re>0?(we(re.toFixed(1),j-31,L-14,62,18),pe(j-19,L+19,38*(1-re/[1,1.05,4.8,1.55,5][F]),2,Ae)):gt(F,j,L,41,be?yt:ce||me?_t:Ze),we(["\u5DE6\u952E","Q","\u53F3\u952E","F","R"][F],j-39,L-62,78,15,ve),(ce||me)&&Ie(j,L+31,ve,3.7),we(Xe,j-43,L+38,86,15,be?yt:Ze)}}function Eo(){if(se.observer){we(l.summary,0,847,ie,17,Ae),we("F3   "+ml[se.observer]+"     /     Esc   \u56DE\u5230\u89D2\u8272     \xB7     \u8BA1\u65F6\u6682\u505C",0,806,ie,19),S&&na("\u8FD4\u56DE",ie-135-Te,26,104,69,()=>h("observe",0));return}nt(0,-ge/Q,ie,102,"#05080a87",rn),aa(-10,-16,403,194),aa(ie-254,-10,260,116,!0),gt(6,57+Me,51,49,Ae),ct("\u58F9",37+Me,31,40,22),ct("\u677E\u6EAA\u524D\u54E8",94+Me,23,194,32,Ze,"left"),pe(40+Me,83,206,1,Dt),Ie(40+Me,83,Ae,3.7);for(let L=0;L<3;L++)vt(49+Me+L*20,106,10,L<m.length?Ae:Dt),vt(49+Me+L*20,106,7,L<m.length?Ae:Wa);We("\u7269\u8D44  "+m.length+"/3    \xB7    "+T()+(r.has(2)?"    \u6E21\u724C":""),110+Me,93,16),gt(9,ie-155-Te,49,32,se.elapsed<325?Ae:Pa),we(Ue.replaceAll(" ",""),ie-145-Te,23,114,29,se.elapsed<325?Ze:Pa),Kt(ie-195-Te,13,190,70,()=>Oe("env"),"\u6C14\u8C61"),!S&&se.elapsed<35&&we("B \u80CC\u5305    J \u4EFB\u52A1    G \u8DEF\u5F15    Tab \u5730\u56FE    F4 GM   F10 \u89E6\u63A7",ie-478,74,436,14,Ze,"right");let R=se.yaw/Ml;for(let L=-10;L<=10;L++){let J=Math.round(R/5)+L,$=vl(J*5-R),re=J%3?3:7;y.globalAlpha=oi((51-Math.abs($))/27,0,1),pe(W+$*4.65,58-re,1,re,"#ffeabfab")}pl.forEach((L,J)=>{let $=vl(45*J-R);Math.abs($)>52||(y.globalAlpha=oi((52-Math.abs($))/15,0,1),we(L,W+$*4.65-45,17,90,18,J?Ze:Ae))}),y.globalAlpha=1,Ie(W,63,Ae,4);let F=Re();if(F>=0){let L=F===7?e[4].pos:F<5?a[F]:n[F-5],J=vl(Math.atan2(L.x-u.x,L.z-u.z)/Ml-R),$=Math.hypot(L.x-u.x,L.z-u.z),re={7:"\u51FB\u8D25\u76D1\u519B",3:"\u53D6\u56DE\u91D1\u5370",4:"\u641C\u53D6\u5BC6\u672D",2:"\u53D6\u5F97\u6E21\u724C",5:"\u5317\u5173\u64A4\u79BB",6:"\u4E1C\u6E21\u64A4\u79BB"}[F];if(Ie(49+Me,141,Ae,6),We(re+"     "+Math.ceil($)+" m",72+Me,127,17,Ae),Ie(W+oi(J,-68,68)*4.65,65,Ae,5),$<27&&se.near!==F){let me=se.project(L.x,L.y+(F>=5?4.3:2.14),L.z);if(me&&me.x>.06&&me.x<.94&&me.y>.12&&me.y<.84){let ce=me.x*ie,be=(me.y*innerHeight-ge)/Q;Ie(ce,be,Ae),we(w[F]+"   "+Math.ceil($)+" m",ce-100,be-42,200,16,Ae)}}if(X&&$>2.1)for(let me=1;me<=6;me++){let ce=1.15+me*.83;if(ce>=$)break;let be=u.x+(L.x-u.x)*ce/$,ve=u.z+(L.z-u.z)*ce/$,Xe=Math.max(t(be,ve),-3.36)+.1,Ke=se.project(be,Xe,ve),qa=se.project(be+(L.x-u.x)*.35/$,Xe,ve+(L.z-u.z)*.35/$);!Ke||!qa||Ke.y>.85||(y.save(),y.translate(Ke.x*ie,(Ke.y*innerHeight-ge)/Q),y.rotate(Math.atan2((qa.y-Ke.y)*innerHeight,(qa.x-Ke.x)*innerWidth)),y.globalAlpha=.45+.42*Math.cos(me*1.1-_e*.005),y.lineWidth=3,y.strokeStyle=Ae,y.beginPath(),y.moveTo(-6,-10),y.lineTo(2,0),y.lineTo(-6,10),y.stroke(),y.restore())}}Ao();let j=e[4];if(j.hp>0&&(j.memory||j.order)&&u.distanceTo(j.pos)<20){let L=Math.min(446,ie*.36);nt(W-L*.65,121,L*1.3,71,"#050808ba",rn),we("\u5FA1 \u9A6C \u76D1 \u519B   \xB7   "+(j.hp*2<=j.max?"\u7834\u9635":"\u5B88\u5370"),W-L/2,124,L,22),li(W-L/2,161,L,7,j.hp/j.max,j.hp/j.max,Pa,8),j.order&&(pe(W-145,179,290,39,Wa),we(j.wrath?"\u4E09\u91CD\u843D\u5370    \u8FDC\u79BB\u843D\u5370":"\u9707\u5730    \u8DF3\u8DC3\u8EB2\u907F",W-145,182,290,21,Ae),pe(W-145,217,290*oi(1-j.order.t/1.13,0,1),3,Pa))}if(se.alarm>0&&(we((se.seen?"\u54E8\u5854\u8B66\u6212":"\u8B66\u6212\u4E0B\u964D")+"    "+Math.ceil(se.alarm)+"%",W-160,86,320,16,se.seen?Pa:Ze),pe(W-87,117,174,3,Wa),pe(W-87,117,se.alarm*1.74,3,Pa)),se.door||se.near>=0){let L=se.near,J=se.door?"":mt(L);if(pe(W-193,673,386,54,"#050c0ce3"),Ie(W-193,700,Ae,4),Ie(W+193,700,Ae,4),J)we(J,W-191,685,382,18,Ae);else{let $=se.door?(se.door.open?"\u5173\u95E8":"\u5F00\u95E8")+"  \xB7  "+se.door.name:"\u957F\u6309   "+w[L]+(L>=5?"\u64A4\u79BB":"   "+_[L]+(m.length<3?"":"    \u66FF\u6362"+w[P()]));pe(W-147,688,30,27,"#252923"),we(S?se.door?"\u95E8":"\u53D6":"E",W-147,688,30,17,Ae),we($,W-116,684,278,18)}pe(W-192,726,384,1,Dt),pe(W-192,725,384*se.hold,3,L<5?Ae:_t),S||Kt(W-193,673,386,54,"skill6","\u4EA4\u4E92")}else se.notice>0&&we(se.text,0,705,ie,18,Ae)}function Ji(R=!1){if(_e=performance.now(),se=p(),se.finish&&f!=="end"&&(Ee=!0,f="end",wt()),!R&&!Ee&&(f&&f!=="env"&&f!=="hall"||_e-je<(f?32:15)))return;let F=Math.min(devicePixelRatio||1,2),j=innerHeight,L=innerWidth;if((M.width!==Math.round(L*F)||M.height!==Math.round(j*F))&&(M.width=Math.round(L*F),M.height=Math.round(j*F)),Q=Math.min(j/900,L/(f==="hall"?1420:1120)),ge=(j-900*Q)/2,ie=L/Q,W=ie/2,R||Ee){let $=getComputedStyle(document.documentElement);Me=(parseFloat($.getPropertyValue("--left"))||0)/Q,Te=(parseFloat($.getPropertyValue("--right"))||0)/Q}le=[],y.setTransform(F*Q,0,0,F*Q,0,F*ge),y.clearRect(-1,-ge/Q-1,ie+2,j/Q+2);let J=Math.ceil(Math.max(0,360-se.elapsed));Ue=bo(J),Qe=Math.max(se.hp,Qe-Math.min(50,_e-je)*.026),je=_e,Ee=!1,f==="hall"?yo():f==="gm"?So():f==="env"?Mo():f==="pause"||f==="end"?_o():f?(f==="map"?vo():qr(),na("\u6536\u8D77",ie-135-Te,26,104,69,()=>Oe(""))):v&&(Eo(),se.gm.monitor&&we(se.res+"  \xB7  "+se.fps+" FPS",W-160,97,320,20,_t))}let Pn=new Map;function Vt(R){return[R.clientX/Q,(R.clientY-ge)/Q]}function Ne(R){let F=R.pointerId,j=Pn.get(F);j&&(Pn.delete(F),j.type==="stick"&&h("move",[0,0]),j.type==="skill6"&&h("use",!1),(j.type==="skill0"||j.type==="mouse")&&(h("sword",!1),j.type==="mouse"&&j.travel<6&&R.type==="pointerup"&&_e-j.at<180&&h("act",j.bt===2?9:3)))}function Nn(){Pn.clear(),c(),Ee=!0}function wa(R,F=!1){let[j,L]=te=Vt(R),J=R.pointerId;if(F){R.pointerType==="touch"&&(!S||!v)&&(S=v=!0,Ji(!0)),M.setPointerCapture(J);let ce=le.find(ve=>ve.round?Math.hypot(j-ve.x-ve.w/2,L-ve.y-ve.h/2)<ve.w/2:j>=ve.x&&j<=ve.x+ve.w&&L>=ve.y&&L<=ve.y+ve.h);if(Ee=!0,typeof ce?.action=="function"){ce.action(),Ji(!0);return}if(f==="hall"&&R.button===2){h("spin",null);return}let be=ce?.action||(f==="hall"?"spin":f?"":S?"pan":"mouse");if(!be)return;Pn.set(J,{type:be,x:j,y:L,travel:0,bt:R.button,at:performance.now()}),be==="skill6"?h("use",!0):be==="skill0"?(h("act",3),h("sword",!0)):be.startsWith("skill")&&h("act",Nd[+be.slice(5)]),be==="mouse"&&R.button===0&&h("sword",!0)}let $=Pn.get(J);if(!$){f&&(Ee=!0);return}let re=j-$.x,me=L-$.y;if($.x=j,$.y=L,$.travel+=Math.abs(re)+Math.abs(me),$.type==="stick"){let ce=j-198-Me,be=694-L,ve=Math.max(102,Math.hypot(ce,be));h("move",[ce/ve,be/ve])}if($.type==="spin"&&h("spin",-re*.007),($.type==="pan"||$.type==="mouse"&&$.travel>2)&&($.type==="mouse"&&h("sword",!1),h("pan",[re,me])),$.type.startsWith("slider")){let ce=+$.type.slice(6),be=Wi[ce];l.set(ce,be.min+oi((j-ie+328)/195,0,1)*(be.max-be.min)),Ee=!0}}M.onpointerdown=R=>wa(R,!0),M.onpointermove=R=>wa(R),M.onpointerup=M.onpointercancel=M.onlostpointercapture=Ne,M.oncontextmenu=R=>R.preventDefault(),M.onwheel=R=>{if(R.preventDefault(),!f)h("zoom",R.deltaY);else if(f==="env"){let[F,j]=Vt(R),L=Wi.findIndex(J=>Math.abs(j-J.y)<20);L>=0&&F>ie-425&&F<ie-45&&l.set(L,l.v[L]-Math.sign(R.deltaY)*Wi[L].step)}},window.addEventListener("resize",()=>Ee=!0);function To(R){if(Ee=!0,R==="F10")return S=navigator.maxTouchPoints>1&&/Android|iPhone|iPad/.test(navigator.userAgent)||!S,v=!0,Nn(),!0;if(f==="hall")return/^Digit/.test(R)&&hi((+R.slice(-1)+9)%10),["KeyD","ArrowRight"].includes(R)&&hi(I+1),["KeyA","ArrowLeft"].includes(R)&&hi(I-1),R==="Enter"&&h("start"),R==="Escape"&&h("exit"),!0;if(f==="pause"||f==="end")return R==="Escape"&&f==="pause"&&Oe(""),R==="KeyC"&&h("hall"),(R==="KeyR"||R==="Enter"&&f==="end")&&h("reset"),R==="KeyQ"&&h("exit"),R==="F2"&&f==="pause"&&Oe("env"),!0;if(R==="Escape")return!f&&p().observer?h("observe",0):Oe(f?"":"pause"),!0;if(R==="F2")return Oe("env"),!0;if(R==="F4")return Oe("gm"),!0;if(f==="gm")return!0;if(["F7","F8","F9"].includes(R))return l.cycle(+R.slice(1)-7),h("note",l.modes.join("   \xB7   ")),!0;if(f==="env")return!0;if(R==="F1")return v=S||!v,!0;if(R==="F3")return Oe(""),h("observe",(p().observer+1)%ml.length),!0;let F={KeyB:"pack",KeyJ:"job",KeyM:"map",Tab:"map"}[R];return F?(Oe(F),!0):R==="KeyG"?(O>=0&&(X=!X),h("note",O<0?"\u8BF7\u5728\u4EFB\u52A1\u63CF\u8FF0\u4E2D\u9009\u62E9\u8FFD\u8E2A\u76EE\u6807":X?"\u5DF2\u5F00\u542F\u5730\u9762\u8DEF\u5F15":"\u5DF2\u6536\u8D77\u8DEF\u5F15"),!0):R==="KeyT"&&!f?(h("recover"),!0):!!f||!!p().observer}return{names:w,bag:m,total:T,reason:mt,key:To,draw:Ji,open:Oe,resetPointers:Nn,get page(){return f},get pad(){return S},get paused(){return!!f},get tracking(){return O},get guide(){return X},get buttons(){return le},reset(){O=-1,X=!1,m.length=0,Y=[],I=N=0,Qe=120,f="",v=!0,Nn()},record(){let R=u.x/1.2,F=u.z/1.2,j=Y.at(-1);(!j||Math.hypot(R-j[0],F-j[1])>=1.2)&&Y.push([R,F]),ut(O)&&(O=-1,X=!1)},take(R){let F=R===2?"\u3000\u83B7\u5F97\u6E21\u724C":"";if(m.length>=3){let j=P();m.splice(m.indexOf(j),1),F+="\u3000\u66FF\u6362"+w[j]}return r.add(R),m.push(R),"\u53D6\u5F97 "+w[R]+"\u3000+"+_[R]+F}}}function Ld(){let u=!1,e,t,a,n,r=-1,s=-1,c=!1,l=[],h=[],p=document.getElementById("audio"),M=()=>{p.textContent=c?"\u58F0\u97F3\u3000\u5F00":"\u58F0\u97F3\u3000\u5173",p.setAttribute("aria-pressed",String(c))};M();function y(){if(!window.AudioContext||!c||e)return;e=new AudioContext,e.suspend().catch(()=>{}),t=e.createGain(),t.gain.value=.75;let P=e.createDynamicsCompressor();P.threshold.value=-10,P.knee.value=8,P.ratio.value=5,P.attack.value=.003,P.release.value=.15,t.connect(P),P.connect(e.destination),Promise.all(Array.from({length:21},async(f,v)=>{let S=await fetch("f"+v+".wav");if(!S.ok)throw Error("\u7F3A\u5C11\u97F3\u6548 "+v);l[v]=await e.decodeAudioData(await S.arrayBuffer())})).then(()=>{function f(v){let S=e.createBufferSource(),I=e.createGain();return S.loop=!0,S.buffer=l[v],I.gain.value=0,S.connect(I),I.connect(t),S.start(),I}a=f(9),n=f(10),s=r=-1}).catch(f=>{console.warn(f),p.textContent="\u58F0\u97F3\u672A\u8F7D\u5165"})}function g(P){P&&!P.isTrusted||(y(),e&&!u&&(u=!0,e.resume().catch(()=>{u=!1})))}y();let x=()=>t?.gain.setTargetAtTime(c&&!document.hidden?.58:0,e.currentTime,.055);p.onclick=()=>{c=!c,g(),x(),M()},document.addEventListener("visibilitychange",x);for(let P of["pointerdown","keydown"])addEventListener(P,g,!0);let m=0,w=0,_=0;function T(P,f=1,v=1,S=0){if((P===4||P===5)&&(P=[4,5,15,16][m++%4]),P===6&&(P=[6,17,12][w++%3]),P===0&&_++%2&&(P=14),!c||!l[P]||document.hidden||e.currentTime-h[P]<.043)return;if(h[P]=e.currentTime,P===1||P===2||P===11){let X=e.currentTime;for(let Y of[n,a])if(Y){let le=Y===n?.32*Math.max(0,r):.52*Math.max(0,s);Y.gain.cancelScheduledValues(X),Y.gain.setTargetAtTime(.61*le,X,.012),Y.gain.setTargetAtTime(le,X+.081,.115)}}let I=e.createBufferSource(),N=e.createGain(),O=e.createStereoPanner();I.buffer=l[P],I.playbackRate.value=v*(.962+Math.random()*.076),O.pan.value=Math.max(-.8,Math.min(.8,S)),N.gain.value=f*(P===3?.47:P===1?.55:P===2?.52:.69),I.connect(N),N.connect(O),O.connect(t),I.start()}return{play:T,rain(P,f=0){n&&Math.abs(f-r)>.01&&(r=f,n.gain.setTargetAtTime(.32*r,e.currentTime,.23)),a&&Math.abs(P-s)>.005&&(s=P,a.gain.setTargetAtTime(.52*s,e.currentTime,.42))},ready:()=>l.filter(Boolean).length}}async function Ud(u,e,t,a){let n=GPUTextureUsage,r=GPUBufferUsage,s=[256,1536],c=v=>u.createTexture({size:s,format:"rgba16float",usage:n.TEXTURE_BINDING|v}),l=c(n.COPY_DST),h=[0,1].map(()=>c(n.STORAGE_BINDING|n.RENDER_ATTACHMENT));u.queue.writeTexture({texture:l},e,{bytesPerRow:2048},s);let p=u.createShaderModule({code:t}),M=await u.createComputePipelineAsync({layout:"auto",compute:{module:p,entryPoint:"propagate"}}),y=()=>u.createBuffer({size:128,usage:r.UNIFORM|r.COPY_DST}),g=[y(),y()],x=new Float32Array(32),m=g.map(v=>h.map((S,I)=>u.createBindGroup({layout:M.getBindGroupLayout(0),entries:[S.createView(),h[1-I].createView(),l.createView(),a,{buffer:v}].map((N,O)=>({resource:N,binding:O}))}))),w=0,_=0,T=0,P=0,f=!0;return{height:h,reset(){T=_=P=0,x.fill(0),f=!0},add(v,S,I){P>=32||(x.set([v,S,I>.95?.091:.037,I*.104],P),P+=4,T=3.6)},run(v,S){if(f){for(let N of h)v.beginRenderPass({colorAttachments:[{view:N.createView(),clearValue:[0,0,0,0],loadOp:"clear",storeOp:"store"}]}).end();f=!1}if(T<=0)return w;_=Math.min(_+S,.0835),T-=S;let I=!0;for(;_>=1/60;){I&&P&&u.queue.writeBuffer(g[1],0,x);let N=v.beginComputePass();N.setPipeline(M),N.setBindGroup(0,m[+(I&&P>0)][w]),N.dispatchWorkgroups(32,192),N.end(),w=1-w,_-=1/60,I=!1}return!I&&P&&(x.fill(0),P=0),T<=0&&(f=!0),w}}}function Od(u,e,t){let a=new Float32Array(u.buffer),n=new Int32Array(u.buffer),r=n[0],s=n[1],c=2+r*17,l=c+s*14;for(let I of t)I.start=l,l+=I.count*r*10;if(l!==a.length||e.length!==20*s)throw Error("\u89D2\u8272\u9AA8\u67B6\u6216\u52A8\u4F5C\u6570\u636E\u4E0D\u7B26");let h=new $t,p=new ue,M=new ue,y=new $t,g=new $t,x=new $t,m=Array.from({length:r},(I,N)=>({bind:new at().fromArray(a,2+r+N*16),world:new at,skin:new at,parent:n[2+N],lower:[19,21,31,32,36,37].includes(N)})),w=a.slice(t[0].start,t[0].start+r*10),_=w.slice(),T=new Uint16Array(e.buffer),P=Be.lerp;function f(I,N,O=!1){let X=(O?N%1:Math.min(1,N))*(O?I.count:I.count-1),Y=Math.floor(X);return[I.start+Y*r*10,I.start+(O?(Y+1)%I.count:Math.min(I.count-1,Y+1))*r*10,X-Y]}function v(I){let N=t[I],O=1/0,X=0;for(let Y=0;Y<N.count;Y++){let le=0;for(let te of[19,21,31,32,37,36]){let Q=te*10+3;le+=(1-Math.abs(h.fromArray(w,Q).dot(y.fromArray(a,N.start+Y*r*10+Q))))*(te<30?3:1)}le<O&&(O=le,X=Y/N.count)}return X}function S(I,N,O,X,Y,le,te,Q,ge=0,ie=0){let[W,Me,Te]=f(t[I],N,I<3),[Ee,Qe,se]=f(X,Y,!0);for(let Ue=0;Ue<r;Ue++,W+=10,Me+=10,Ee+=10,Qe+=10){let _e=m[Ue],je=Ue*10,kt=I===13?Be.smoothstep(N,.12,.37)*(1-Be.smoothstep(N,.56,.8)):0,wt=te*(_e.lower?.976:Ue===3?.64:.17),Oe=Math.min(1,wt+(_e.lower?kt*(Ue===19||Ue===21?.28:.19):0)+le*(_e.lower?1:Ue===3?.86:.57)),ut=Be.smootherstep(Math.min(1,O*(_e.lower?I>=3&&I<12?1:I===13?.93:1.14:1)),0,1);h.fromArray(a,W+3).normalize().slerp(y.fromArray(a,Me+3).normalize(),Te),Oe>0&&h.slerp(y.fromArray(a,Ee+3).normalize().slerp(g.fromArray(a,Qe+3).normalize(),se),Oe),ut<1?y.fromArray(_,je+3).normalize().slerp(h,ut).toArray(w,je+3):h.toArray(w,je+3),h.fromArray(w,je+3);for(let Re=0;Re<10;Re++){Re===3&&(Re=7);let mt=P(a[W+Re],a[Me+Re],Te);Oe>0&&(mt=P(mt,P(a[Ee+Re],a[Qe+Re],se),Oe)),w[je+Re]=P(_[je+Re],mt,ut)}if(Ue===4&&ie&&h.multiply(x.set(0,ie*.064,0,1).normalize()),(Ue===13||Ue===14||Ue===15)&&ge){let Re=ge*(1+.17*(Ue-13));h.multiply(x.set(0,Re*.036,Re*.016,1).normalize())}Q&&Ue===4&&h.multiply(x.set(0,0,Q*.19,1).normalize()),_e.world.compose(p.fromArray(w,je),h,M.fromArray(w,je+7)),Ue&&_e.world.premultiply(m[_e.parent].world),_e.skin.multiplyMatrices(_e.world,_e.bind)}if(I>=12){let Ue=new ue().setFromMatrixPosition(m[3].world),_e=new ue().setFromMatrixPosition(m[9].world).sub(Ue),je=Be.clamp(Math.atan2(_e.x,Math.max(.16,_e.y)),-.331,.331)*Be.smoothstep(N,.05,.24)*(1-Be.smoothstep(N,.68,.87))*.84,kt=new at().makeTranslation(...Ue).multiply(new at().makeRotationZ(je*.39)).multiply(new at().makeTranslation(-Ue.x,-Ue.y,-Ue.z)),wt=new ue().setFromMatrixPosition(m[4].world),Oe=kt.clone().multiply(new at().makeTranslation(...wt)).multiply(new at().makeRotationZ(je*.68)).multiply(new at().makeTranslation(-wt.x,-wt.y,-wt.z));for(let ut=3;ut<r;ut++){let Re=ut;for(;Re>4;)Re=m[Re].parent;(Re===3||Re===4)&&m[ut].skin.premultiply(Re===4?Oe:kt)}}for(let Ue=0,_e=c;Ue<s;Ue++,_e+=14){let je=a[_e],kt=a[_e+1],wt=a[_e+2],Oe=a[_e+3],ut=a[_e+4],Re=a[_e+5],mt=0,kn=0,pe=0,nt=0,we=0,We=0;for(let aa=0;aa<4;aa++){let vt=a[_e+10+aa];if(!vt)continue;let Ie=m[n[_e+6+aa]].skin.elements;mt+=(Ie[0]*je+Ie[4]*kt+Ie[8]*wt+Ie[12])*vt,kn+=(Ie[1]*je+Ie[5]*kt+Ie[9]*wt+Ie[13])*vt,pe+=(Ie[2]*je+Ie[6]*kt+Ie[10]*wt+Ie[14])*vt,nt+=(Ie[0]*Oe+Ie[4]*ut+Ie[8]*Re)*vt,we+=(Ie[1]*Oe+Ie[5]*ut+Ie[9]*Re)*vt,We+=(Ie[2]*Oe+Ie[6]*ut+Ie[10]*Re)*vt}let ct=10*Ue;T[ct]=Math.round((mt+6)*5461.25),T[ct+1]=Math.round((kn+5)*5461.25),T[ct+2]=Math.round((pe+6)*5461.25);let gt=127/Math.sqrt(nt*nt+we*we+We*We+1e-10);e[ct*2+8]=Math.round(nt*gt),e[ct*2+9]=Math.round(we*gt),e[ct*2+10]=Math.round(We*gt)}}return{align:v,apply:S,foot:I=>new ue().setFromMatrixPosition(m[I?37:36].world),save:()=>_.set(w)}}var w8=(function(){var u="b9H79Tebbbe9ok9Geueu9Geub9Gbb9Gruuuuuuueu9Gvuuuuueu9Gduueu9Gluuuueu9Gvuuuuub9Gouuuuuub9Gluuuub9GiuuueuiE8AdilveoveovrrwrrrDDoDrbqqbelve9Weiiviebeoweuecj:Gdkr:PlCo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8F9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWV9mW4W2be8A9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWVbd8F9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWV9c9V919U9KbiE9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949wWV79P9V9UblY9TW79O9V9Wt9FW9U9J9V9KW69U9KW949c919M9MWVbv8E9TW79O9V9Wt9FW9U9J9V9KW69U9KW949c919M9MWV9c9V919U9Kbo8A9TW79O9V9Wt9FW9U9J9V9KW69U9KW949wWV79P9V9UbrE9TW79O9V9Wt9FW9U9J9V9KW69U9KW949tWG91W9U9JWbwa9TW79O9V9Wt9FW9U9J9V9KW69U9KW949tWG91W9U9JW9c9V919U9KbDL9TW79O9V9Wt9FW9U9J9V9KWS9P2tWV9p9JtbqK9TW79O9V9Wt9FW9U9J9V9KWS9P2tWV9r919HtbkL9TW79O9V9Wt9FW9U9J9V9KWS9P2tWVT949WbxY9TW79O9V9Wt9FW9U9J9V9KWS9P2tWVJ9V29VVbmE9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94J9H9J9OWbza9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94J9H9J9OW9ttV9P9WbHa9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9WbOK9TW79O9V9Wt9F79W9Ht9P9H29t9VVt9sW9T9H9WbAl79IV9RbXDwebcekdKYq:Nf8Adbk;wadhud9:8Jjjjjbc;qw9Rgr8KjjjjbcbhwdnaeTmbabcbyd;i:I:cjbaoaocb9iEgDc:GeV86bbarc;adfcbcjdz:xjjjb8AdnaiTmbarc;adfadalz:wjjjb8Akarc;abfalfcbcbcjdal9RalcFe0Ez:xjjjb8Aarc;abfarc;adfalz:wjjjb8Aar9cb83iUar9cb83i8War9cb83iyar9cb83iaar9cb83iKar9cb83izar9cb83iwar9cb83ibcj;abal9Uc;WFbGcjdalca0Ehqdnaicd6mbavcd9imbaDTmbadcefhkaqci2gxal2hmarc;alfclfhParc;qlfceVhsarc;qofclVhzcbhHincdhOcbhAdnavci6mbar9cb83i;Ooar9cb83i;Goar9cb83i;yoar9cb83i;qoadaHfgoybbhCcbhXincbhwcbhQdninaoalfhLaoybbgKaC7aQVhQawcP0meaLhoaKhCawcefgwaXfai6mbkkcbhCarc;qofhwincwhYcwh8AdnaQaC93gocFeGgEcs0mbclh8AaEci0mbcdcbaEEh8Akdnaocw4cFeGgEcs0mbclhYaEci0mbcdcbaEEhYkaYa8AfhEawydbh3cwhYcwh8Adnaocz4cFeGg5cs0mbclh8Aa5ci0mbcdcba5Eh8AkaEa3fhEdnaocFFFFb0mbclhYaocFFF8F0mbcbcdaocjjjw6EhYkawaEa8AfaYfBdbawclfhwaCcefgCcw9hmbkaLhoaKhCaXczfgXai6mbkcbhocehwazhQinawaoaQydbarc;qofaocdtfydb6EhoaQclfhQawcefgwcw9hmbkaoclthAcihOkcbhEarc;qlfcbcjdz:xjjjb8AarcbBd;ilar9cb83i;aladh8Eaqh8Fakh3inarc;qlfadaEaEcb9h9Ral2falz:wjjjb8Aaia8Faia8F6EhadnaqaiaE9RaEaqfai6EgKcsfc9WGgoaK9nmbarc;qofaKfcbaoaK9Rz:xjjjb8AkadaEal2fhhcbhginagaAVcl4hXarc;alfagcdtfh8JaHh8Kcbh8Lina8LaHfhwdndndndndndndnagPlbedibkaKTmvahawfhoarc;qlfawfRbbhQarc;qofhwaahCinawaoRbbgYaQ9RgQcetaQcKtc8F91786bbawcefhwaoalfhoaYhQaEaCcufgC9hmbxvkkaKTmla8Kc9:Ghoa8LcitcwGh8Aarc;qlfawceVfRbbcwtarc;qlfawc9:GfRbbVhQarc;qofhwaahCinawa3aofRbbcwta8EaofRbbVgYaQ9RgQcetaQcztc8F917cFFiGa8A486bbaoalfhoawcefhwaYhQaEaCcufgC9hmbxlkkasa8Kc98GgQfhoa3aQfhYarc;qlfawc98GgQfRbbhCcwhwinaoRbbawtaCVhCaocefhoawcwfgwca9hmbxdkkaKTmdxekaKTmea8Lcith5ahaQfh8AcbhLina8ARbbhQcwhoaYhwinawRbbaotaQVhQawcefhwaocwfgoca9hmbkarc;qofaLfaQaC7aX93a5486bbaYalfhYa8Aalfh8AaQhCaLcefgLaK9hmbkka8Jydbh8AcbhLarc;qofhoincdhQcbhwinaQaoawfRbbcb9hfhQawcefgwcz9hmbkclhCcbhwinaCaoawfRbbcd0fhCawcefgwcz9hmbkcwhYcbhwinaYaoawfRbbcP0fhYawcefgwcz9hmbkaQaCaQaC6EgwaYawaY6Egwczawcz6Ea8Afh8AaoczfhoaLczfgLaK6mbka8Ja8ABdbka8Kcefh8Ka8Lcefg8Lcl9hmbkagcefggaO9hmbka8Eamfh8Ea8Faxfh8Fa3amfh3aEaxfgEai6mbkcbhocehwaPhQinawaoaQydbarc;alfaocdtfydb6EhoaQclfhQaOawcefgw9hmbkaraHcd4faAcdVaoaocdSE86bbaHclfgHal6mbkkabaefhgabcefhoalcd4g8McbaDEhkadcefh8Narc;abfceVhecbhmdndninaiam9nmearc;qofcbcjdz:xjjjb8Aagao9Rak6mdadamal2gwfhxcbhHa8Nawfhzaocbakz:xjjjbg8Fakfh3aqaiam9Ramaqfai6Egscsfgocl4cifcd4hOaoc9WGg8JThPindndndndndndndndndndnaDTmbaraHcd4fRbbgQciGPlbedlbkasTmdaxaHfhoarc;abfaHfRbbhQarc;qofhwashCinawaoRbbgYaQ9RgQcetaQcKtc8F91786bbawcefhwaoalfhoaYhQaCcufgCmbxikkasTmiaHcitcwGh8Aarc;abfaHceVfRbbcwtarc;abfaHc9:GgofRbbVhQaxaofhoarc;qofhwashCinawao8VbbgYaQ9RgQcetaQcztc8F917cFFiGa8A486bbawcefhwaoalfhoaYhQaCcufgCmbxikkaeaHc98Gg8Afhoaza8AfhYarc;abfa8AfRbbhCcwhwinaoRbbawtaCVhCaocefhoawcwfgwca9hmbkasTmdaQcl4hKaHcitcKGhEaxa8Afh8AcbhLina8ARbbhQcwhoaYhwinawRbbaotaQVhQawcefhwaocwfgoca9hmbkarc;qofaLfaQaC7aK93aE486bbaYalfhYa8Aalfh8AaQhCaLcefgLas9hmbkkaDmbcbhoxlka8JTmbcbhodninarc;qofaofgwcwf8Pibaw8Pib:e9qTmeaoczfgoa8J9pmdxbkkdnavmbcehoxikcbh8AaOhLaOhKinarc;qofa8Afgocwf8Pibhyao8Pibh8PcdhQcbhwinaQaoawfRbbcb9hfhQawcefgwcz9hmbkclhCcbhwinaCaoawfRbbcd0fhCawcefgwcz9hmbkcwhYcbhwinaYaoawfRbbcP0fhYawcefgwcz9hmbkaQaCaQaC6EgoaYaoaY6Egoczaocz6EaKfhKaocucbaya8P:e9cb9sEgwaoaw6EaLfhLa8Aczfg8Aa8J9pmdxbkka8FaHcd4fgoaoRbbcdaHcetcoGtV86bbxikdnaLas6mbaKas6mba8FaHcd4fgoaoRbbciaHcetcoGtV86bbaga39Ras6mra3arc;qofasz:wjjjbasfh3xikaLaK9phoka8FaHcd4fgwawRbbaoaHcetcoGtV86bbkaga39RaO6mla3cbaOz:xjjjbgaaOfhKdndna8JmbaPhoxekdnagaK9RcK9pmbaPhoxekaocdtc:q:G:cjbfcj:G:cjbaDEg3ydxghcetc;:FFFeGhAcuhEcuahtcu7cFeGh8Ecbh8Karc;qofhQinarc;qofa8KfhXczh8AdndndnahPDbeeeeeeedekcucbaXcwf8PibaX8Pib:e9cb9sEh8AxekcbhoaAh8Aina8Aa8EaQaofRbb9nfh8Aaocefgocz9hmbkkcih5cbhYinczhwdndndna3aYcdtfydbgLPDbeeeeeeedekcucbaXcwf8PibaX8Pib:e9cb9sEhwxekaLcetc;:FFFeGhwcuaLtcu7cFeGhCcbhoinawaCaQaofRbb9nfhwaocefgocz9hmbkkdndnawa8A6mbaLaE9hmeawa8A9hmea3a5cdtfydbcwSmekaYh5awh8AkaYcefgYci9hmbkaaa8Kco4fgoaoRbba5a8Kci4coGtV86bbdndndna3a5cdtfydbgEPDdbbbbbbbebkdncwaE9Tg5TmbcuaEtcu7hwdndnaEceSmbcbh8LaQhXinaXhoa5hYcbhCinaoRbbg8AawcFeGgLa8AaL6EaCaEtVhCaocefhoaYcufgYmbkaKaC86bbaXa5fhXaKcefhKa8La5fg8Lcz6mbxdkkcbh8LaQhXinaXhoa5hYcbhCinaoRbbg8AawcFeGgLa8AaL6EaCcetVhCaocefhoaYcufgYmbkaKaC:T9cFe:d9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:9ca188bbaXa5fhXaKcefhKa8La5fg8Lcz6mbkkcbhoinaKaQaofRbbgC86bbaKaCawcFeG9pfhKaocefgocz9hmbxikkdnaEceSmbinaKcb86bbaKcefhKxbkkinaKcb86bbaKcefhKxbkkaKaX8Pbw83bwaKaX8Pbb83bbaKczfhKka8Kczfg8Ka8J9pgomeaQczfhQagaK9RcK9pmbkkaoTmlaKh3aKTmlkaHcefgHal9hmbkarc;abfaxascufal2falz:wjjjb8Aasamfhma3hoa3mbkcbhwxdkdnagao9RakalfgwcKcaaDEgQawaQ0EgC9pmbcbhwxdkdnawaQ9pmbaocbaCaw9Rgwz:xjjjbawfhokaoarc;adfalz:wjjjbalfhodnaDTmbaoara8Mz:wjjjba8Mfhokaoab9Rhwxekcbhwkarc;qwf8Kjjjjbawk5babaeadaialcdcbyd;i:I:cjbz:bjjjbk9reduaecd4gdaefgicaaica0Ecj;abae9Uc;WFbGcjdaeca0Egicl4cifcd4aifae2adfabaifcufai9U2fcefkmbcbabBd;i:I:cjbk;HPeLu8Jjjjjbc;ae9Rgl8Kjjjjbcbhvdnaeaici9UgocHf6mbabcbyd;m:I:cjbgrc;GeV86bbalc;abfcFecjez:xjjjb8Aal9cu83iUal9cu83i8Wal9cu83iyal9cu83iaal9cu83iKal9cu83izal9cu83iwal9cu83ibabaefc9WfhwabcefgDaofhednaiTmbcmcsarcb9kgqEhkcbhxcbhmcbhPcbhscbhzindnaeaw9nmbcbhvxikazcufhvadaPcdtfgHydbhOaHcwfydbhAaHclfydbhCcbhXdndndninalc;abfavcsGcitfgoydlhQdndndnaoydbgoaO9hmbaQaCSmekdnaoaC9hmbaQaA9hmbaXcefhXxekaoaA9hmeaQaO9hmeaXcdfhXkaXc870mdascufhvaHaXcdtgAcxGgoyd:4:G:cjbcdtfydbhQaHaoyd:0:G:cjbcdtfydbhCaHaoyd:W:G:cjbcdtfydbhOcbhodnindnalavcsGcdtfydbaQ9hmbaohXxdkcuhXavcufhvaocefgocz9hmbkkaxaQaxSgvaXce9iaXak9oVgoGfhxdndndncbcsavEaXaoEgvcs9hmbarce9imbaQaQamaQcefamSgvEgmcefSmecmcsavEhvkaDavaAc;WeGV86bbavcs9hmeaQam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaQhmxvkcPhvaDaAcPV86bbaQhmkavTmiavak9omicdhocehXazhAxlkavcufhvaXclfgXc;ab9hmbkkdnaHcecdcbaAaxSEaCaxSEcdtgvyd:W:G:cjbcdtfydbgOTaHavyd:0:G:cjbcdtfydbgCceSGaHavyd:4:G:cjbcdtfydbgQcdSGaxcb9hGaqGgLce9hmbal9cu83iUal9cu83i8Wal9cu83iyal9cu83iaal9cu83iKal9cu83izal9cu83iwal9cu83ibcbhxkcbhXascufgvhodnindnalaocsGcdtfydbaC9hmbaXhAxdkcuhAaocufhoaXcefgXcz9hmbkkcbhodnindnalavcsGcdtfydbaQ9hmbaohXxdkcuhXavcufhvaocefgocz9hmbkkaxaOaxSgKfhHdndnaAcm0mbaAcefhAxekcbcsaCaHSgvEhAaHavfhHkdndnaXcm0mbaXcefhXxekcbcsaQaHSgvEhXaHavfhHkc9:cuaKEhYcbhvaXaAcltVg8AcFeGhodndndninavc;q:G:cjbfRbbaoSmeavcefgvcz9hmbxdkkaLaOax9havcm0VVmbaDavc;WeV86bbxekaDaY86bbaea8A86bbaecefhekdnaKmbaOam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaOhmkdnaAcs9hmbaCam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaChmkdnaXcs9hmbaQam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaQhmkalascdtfaOBdbascefcsGhvdndnaAPzbeeeeeeeeeeeeeebekalavcdtfaCBdbascdfcsGhvkdndnaXPzbeeeeeeeeeeeeeebekalavcdtfaQBdbavcefcsGhvkcihoalc;abfazcitfgXaOBdlaXaCBdbazcefcsGhAcdhXavhsaHhxxekcdhoalascdtfaQBdbcehXascefcsGhsazhAkalc;abfaAcitfgvaCBdlavaQBdbalc;abfazaXfcsGcitfgvaQBdlavaOBdbaDcefhDazaofcsGhzaPcifgPai6mbkkdnaeaw9nmbcbhvxekcbhvinaeavfavc;q:G:cjbfRbb86bbavcefgvcz9hmbkaeab9Ravfhvkalc;aef8KjjjjbavkZeeucbhddninadcefgdc8F0meaeceadt0mbkkadcrfcFeGcr9Uci2cdfabci9U2cHfkmbcbabBd;m:I:cjbk:zderu8Jjjjjbcz9Rhlcbhvdnaeaicvf6mbabcbRb;m:I:cjbc;qeV86bbal9cb83iwabcefhvabaefc98fhodnaiTmbcbhecbhrcbhwindnavao6mbcbskadawcdtfydbgDalcwfaraDae9Rgeaec8F91ge7ae9Rc507grcdtfgqydb9Rgec8E91c9:Gaecdt7arVheinavcbcjeaecje6EaecFbGV86bbavcefhvaecr4gembkaqaDBdbaDheawcefgwai9hmbkkdnavao9nmbcbskavcbBbbavab9RclfhvkavkBeeucbhddninadcefgdc8F0meaeceadt0mbkkabadcwfcFeGcr9U2cvfk:dvli99dui99ludnaeTmbcuadcetcuftcu7:Zhvdndncuaicuftcu7:ZgoJbbbZMgr:lJbbb9p9DTmbar:Ohwxekcjjjj94hwkcbhicbhDinalclfIdbgrJbbbbJbbjZalIdbgq:lar:lMalcwfIdbgk:lMgr:varJbbbb9BEgrNhxaqarNhralcxfIdbhqdndnakJbbbb9GTmbaxhkxekJbbjZar:l:tgkak:maxJbbbb9GEhkJbbjZax:l:tgxax:marJbbbb9GEhrkdndnaqJbbj:;aqJbbj:;9GEgxJbbjZaxJbbjZ9FEavNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohmxekcjjjj94hmkdndnakJbbj:;akJbbj:;9GEgqJbbjZaqJbbjZ9FEaoNJbbbZJbbb:;akJbbbb9GEMgq:lJbbb9p9DTmbaq:OhPxekcjjjj94hPkdndnarJbbj:;arJbbj:;9GEgqJbbjZaqJbbjZ9FEaoNJbbbZJbbb:;arJbbbb9GEMgr:lJbbb9p9DTmbar:Ohsxekcjjjj94hskdndnadcl9hmbabaDfgzas86bbazcifam86bbazcdfaw86bbazcefaP86bbxekabaifgzas87ebazcofam87ebazclfaw87ebazcdfaP87ebkaicwfhiaDclfhDalczfhlaecufgembkkk;hlld99eud99eudnaeTmbdndncuaicuftcu7:ZgvJbbbZMgo:lJbbb9p9DTmbao:Ohixekcjjjj94hikaic;8FiGhrinabcofcicdalclfIdb:lalIdb:l9EgialcwfIdb:lalaicdtfIdb:l9EEgialcxfIdb:lalaicdtfIdb:l9EEgiarV87ebdndnJbbj:;JbbjZalaicdtfIdbJbbbb9DEgoalaicd7cdtfIdbJ;Zl:1ZNNgwJbbj:;awJbbj:;9GEgDJbbjZaDJbbjZ9FEavNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohqxekcjjjj94hqkabcdfaq87ebdndnalaicefciGcdtfIdbJ;Zl:1ZNaoNgwJbbj:;awJbbj:;9GEgDJbbjZaDJbbjZ9FEavNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohqxekcjjjj94hqkabaq87ebdndnaoalaicufciGcdtfIdbJ;Zl:1ZNNgoJbbj:;aoJbbj:;9GEgwJbbjZawJbbjZ9FEavNJbbbZJbbb:;aoJbbbb9GEMgo:lJbbb9p9DTmbao:Ohixekcjjjj94hikabclfai87ebabcwfhbalczfhlaecufgembkkk;uvdDue998Jjjjjbcjd9Rgo8Kjjjjbdndndnadcd4grTmbc:CucbavEhwaohdarhDinadawBdbadclfhdaDcufgDmbkavcd9hmbaeTmbarcdthqcbhkalhxinaohdaxhDarhwinadadydbgmaDydbcL4cFeGc:cufgPamaP9kEBdbaDclfhDadclfhdawcufgwmbkaxaqfhxakcefgkae9hmbxdkkaeTmekarcdthxavce9hhqcbhkindndndnaqmbarTmdc:CuhwalhdarhDinawadydbcL4cFeGc:cufgmawam9kEhwadclfhdaDcufgDmbxdkkdndndndnavPleddbdkarTmlaohdalhDarhwinadcbaDydbcL4cFeGgmc:cufgPaPam0EBdbadclfhdaDclfhDawcufgwmbxikkarTmicbhdarhDindnaladfIdbgsJbbbb9Bmbaoadfas:8cL4cFeGgwc8Aawc8A0Ec:cufBdbkadclfhdaDcufgDmbxdkkarTmdkc:CuhwkcbhdarhminawhDdnavceSmbaoadfydbhDkdndnaladfIdbgscjjj;8iaDai9RcefgPcLt9R::NJbbbZJbbb:;asJbbbb9GEMgs:lJbbb9p9DTmbas:OhDxekcjjjj94hDkabadfaDcFFFiaDcFFFi9iEcFFFrGaPcKtVBdbadclfhdamcufgmmbkkabaxfhbalaxfhlakcefgkae9hmbkkaocjdf8Kjjjjbk:Olveue99iue99iudnaeTmbceaicufthvcuaitcu7:Zhocbhradcl9hhwcbhDindndnalcwfIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohixekcjjjj94hikdndnalIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkadai9Rcd9TgkaifhidndnalclfIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkadai9Rcd9ThddndnalcxfIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohxxekcjjjj94hxkadaifhiaxce91avVhxdndnawmbabaDfgmai86bbamcifax86bbamcdfad86bbamcefak86bbxekabarfgmai87ebamcofax87ebamclfad87ebamcdfak87ebkarcwfhraDclfhDalczfhlaecufgembkkk;mqdQui998Jjjjjbc:qd9Rgv8Kjjjjbavc:Sefcbc;Kbz:xjjjb8AdnadTmbaiTmbdndnabaeSmbaehoxekavcuadcdtgradcFFFFi0Ecbyd;q:I:cjbHjjjjbbgoBd:SeavceBd:mdaoaearz:wjjjb8AkavcbBd:Oeav9cb83i:Geavc:Gefaoadaiavc:Sefz:pjjjbavyd:Gehwadci9UgDcbyd;q:I:cjbHjjjjbbheavc:Sefavyd:mdgqcdtfaeBdbavaqcefgrBd:mdaecbaDz:xjjjbhkavc:SefarcdtfcuaicdtaicFFFFi0Ecbyd;q:I:cjbHjjjjbbgxBdbavaqcdfgmBd:mdalc;ebfhPawheaxhrinaralIdbaPaeydbgscwascw6EcdtfIdbMUdbaeclfhearclfhraicufgimbkavc:SefamcdtfcuaDcdtadcFFFF970Ecbyd;q:I:cjbHjjjjbbgmBdbdnadci6mbaoheamhraDhiinaraxaeydbcdtfIdbaxaeclfydbcdtfIdbMaxaecwfydbcdtfIdbMUdbaecxfhearclfhraicufgimbkkaqcifhzalc;ebfhHavc;qbfhOavheavyd:KehAavyd:OehCcbhscbhrcbhXcehQinaehLaoarcx2fgKydbhPaKclfydbhdabaXcx2fgecwfaKcwfydbgYBdbaeclfadBdbaeaPBdbakarfce86bbaOaYBdwaOadBdlaOaPBdbamarcdtfcbBdbcih8AdnasTmbaLhiinaOa8AcdtfaiydbgeBdba8AaeaY9haeaP9haead9hGGfh8AaiclfhiascufgsmbkkaXcefhXcbhsinaCaAaKascdtfydbcdtgifydbcdtfgYheawaifgdydbgPhidnaPTmbdninaeydbarSmeaeclfheaicufgiTmdxbkkaeaYaPcdtfc98fydbBdbadadydbcufBdbkascefgsci9hmbkdndndna8ATmbcuhrJbbbbhEcbhdavyd:KehYavyd:OehKindnawaOadcdtfydbcdtgsfydbgeTmbaxasfgiIdbh3aialcuadadcs0EcdtfclfIdbaHaecwaecw6EcdtfIdbMg5Udba5a3:th5aecdthiaKaYasfydbcdtfheinamaeydbgscdtfgPa5aPIdbMg3Udba3aEaEa39DgPEhEasaraPEhraeclfheaic98fgimbkkadcefgda8A9hmbkarcu9hmekaQaD9pmeindnakaQfRbbmbaQhrxdkaDaQcefgQ9hmbxdkka8Acza8Acz6EhsaOheaLhOarcu9hmekkazTmbaqcdtavc:Seffcwfheinaeydbcbyd;u:I:cjbH:bjjjbbaec98fheazcufgzmbkkavc:qdf8Kjjjjbk:0leoucuaicdtgvaicFFFFi0Egocbyd;q:I:cjbHjjjjbbhralalyd9GgwcdtfarBdbalawcefBd9GabarBdbaocbyd;q:I:cjbHjjjjbbhralalyd9GgocdtfarBdbalaocefBd9GabarBdlcuadcdtadcFFFFi0Ecbyd;q:I:cjbHjjjjbbhralalyd9GgocdtfarBdbalaocefBd9GabarBdwabydbcbavz:xjjjb8AabydbhraehladhvinaralydbcdtfgoaoydbcefBdbalclfhlavcufgvmbkcbhvabydlglhoarhwaihDinaoavBdbaoclfhoawydbavfhvawclfhwaDcufgDmbkadci9Uhqdnadcd9nmbabydwhocbhvinaecwfydbhwaeclfydbhDalaeydbcdtfgbabydbgbcefBdbaoabcdtfavBdbalaDcdtfgDaDydbgDcefBdbaoaDcdtfavBdbalawcdtfgwawydbgwcefBdbaoawcdtfavBdbaecxfheaqavcefgv9hmbkkinalalydbarydb9RBdbarclfhralclfhlaicufgimbkkQbabaeadaic;G:G:cjbz:ojjjbkQbabaeadaic;i:H:cjbz:ojjjbk9DeeuabcFeaicdtz:xjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk:3vioud9:du8Jjjjjbc;Wa9Rgl8Kjjjjbcbhvalcxfcbc;Kbz:xjjjb8AalcuadcitgoadcFFFFe0Ecbyd;q:I:cjbHjjjjbbgrBdxalceBd2araeadaicezNjjjbalcuaoadcjjjjoGEcbyd;q:I:cjbHjjjjbbgwBdzadcdthednadTmbabhiinaiavBdbaiclfhiadavcefgv9hmbkkawaefhDalabBdwalawBdl9cbhqindnadTmbaq9cq9:hkarhvaDhiadheinaiav8Pibak1:NcFrG87ebavcwfhvaicdfhiaecufgembkkalclfaq:NceGcdtfydbhxalclfaq9ce98gq:NceGcdtfydbhmalc;Wbfcbcjaz:xjjjb8AaDhvadhidnadTmbinalc;Wbfav8VebcdtfgeaeydbcefBdbavcdfhvaicufgimbkkcbhvcbhiinalc;WbfavfgeydbhoaeaiBdbaoaifhiavclfgvcja9hmbkadhvdndnadTmbinalc;WbfaDamydbgicetf8VebcdtfgeaeydbgecefBdbaxaecdtfaiBdbamclfhmavcufgvmbkaq9cv9smdcbhvinabawydbcdtfavBdbawclfhwadavcefgv9hmbxdkkaq9cv9smekkcwhvcbhiinalcxfavfc98fydbcbyd;u:I:cjbH:bjjjbbaiceGheclhvcehiaeTmbkalc;Waf8Kjjjjbk:Awliuo99iud9:cbhv8Jjjjjbca9Rgocbyd:4:I:cjbBdKaocb8Pd:W:I:cjb83izaocbyd;e:I:cjbBdwaocb8Pd:8:I:cjb83ibaicd4hrdndnadmbJFFuFhwJFFuuhDJFFuuhqJFFuFhkJFFuuhxJFFuFhmxekarcdthPaehsincbhiinaoczfaifgzasaifIdbgwazIdbgDaDaw9EEUdbaoaifgzawazIdbgDaDaw9DEUdbaiclfgicx9hmbkasaPfhsavcefgvad9hmbkaoIdKhDaoIdwhwaoIdChqaoIdlhkaoIdzhxaoIdbhmkdnadTmbJbbbbJbFu9hJbbbbamax:tgmamJbbbb9DEgmakaq:tgkakam9DEgkawaD:tgwawak9DEgw:vawJbbbb9BEhwdnalmbarcdthoindndnaeclfIdbaq:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikai:S9cC:ghHdndnaeIdbax:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikaHai:S:ehHdndnaecwfIdbaD:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabaHai:T9cy:g:e83ibaeaofheabcwfhbadcufgdmbxdkkarcdthoindndnaeIdbax:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikai:SgH9ca:gaH9cz:g9cjjj;4s:d:eaH9cFe:d:e9cF:bj;4:pj;ar:d9c:bd9:9c:p;G:d;4j:E;ar:d9cH9:9c;d;H:W:y:m:g;d;Hb:d9cv9:9c;j:KM;j:KM;j:Kd:dhOdndnaeclfIdbaq:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikai:SgH9ca:gaH9cz:g9cjjj;4s:d:eaH9cFe:d:e9cF:bj;4:pj;ar:d9c:bd9:9c:p;G:d;4j:E;ar:d9cH9:9c;d;H:W:y:m:g;d;Hb:d9cq9:9cM;j:KM;j:KM;jl:daO:ehOdndnaecwfIdbaD:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabaOai:SgH9ca:gaH9cz:g9cjjj;4s:d:eaH9cFe:d:e9cF:bj;4:pj;ar:d9c:bd9:9c:p;G:d;4j:E;ar:d9cH9:9c;d;H:W:y:m:g;d;Hb:d9cC9:9c:KM;j:KM;j:KMD:d:e83ibaeaofheabcwfhbadcufgdmbkkk9teiucbcbyd;y:I:cjbgeabcifc98GfgbBd;y:I:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;y:I:cjbgeabcrfc94GfgbBd;y:I:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd;y:I:cjbge9Rcifc98GaefgbBd;y:I:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akkk;Sddbcj:Gdk;idbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbbbbbbbbbbbbbbbbebbbdbbbbbbbebbbbbbbbbbbbbbbb4:h9w9N94:P:gW:j9O:ye9Pbbbbbb:l29hZ;69:9kZ;N;76Z;rg97Z;z;o9xZ8J;B85Z;:;u9yZ;b;k9HZ:2;Z9DZ9e:l9mZ59A8KZ:r;T3Z:A:zYZ79OHZ;j4::8::Y:D9V8:bbbb9s:49:Z8R:hBZ9M9M;M8:L;z;o8:;8:PG89q;x:J878R:hQ8::M:B;e87bbbbbbjZbbjZbbjZ:E;V;N8::Y:DsZ9i;H;68:xd;R8:;h0838:;W:NoZbbbb:WV9O8:uf888:9i;H;68:9c9G;L89;n;m9m89;D8Ko8:bbbbf:8tZ9m836ZS:2AZL;zPZZ818EZ9e:lxZ;U98F8:819E;68:FFuuFFuuFFuuFFuFFFuFFFuFbc;i:IdkCebbbebbbebbbdbbb9G:rbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,a=WebAssembly.instantiate(n(u),{}).then(function(g){t=g.instance,t.exports.__wasm_call_ctors(),t.exports.meshopt_encodeVertexVersion(1),t.exports.meshopt_encodeIndexVersion(1)});function n(g){for(var x=new Uint8Array(g.length),m=0;m<g.length;++m){var w=g.charCodeAt(m);x[m]=w>96?w-97:w>64?w-39:w+4}for(var _=0,m=0;m<g.length;++m)x[_++]=x[m]<60?e[x[m]]:(x[m]-60)*64+x[++m];return x.buffer.slice(0,_)}function r(g){if(!g)throw new Error("Assertion failed")}function s(g){return new Uint8Array(g.buffer,g.byteOffset,g.byteLength)}function c(g,x,m,w){var _=t.exports.sbrk,T=_(x.length*4),P=_(m*4),f=new Uint8Array(t.exports.memory.buffer),v=s(x);f.set(v,T),w&&w(T,T,x.length,m);var S=g(P,T,x.length,m);f=new Uint8Array(t.exports.memory.buffer);var I=new Uint32Array(m);new Uint8Array(I.buffer).set(f.subarray(P,P+m*4)),v.set(f.subarray(T,T+x.length*4)),_(T-_(0));for(var N=0;N<x.length;++N)x[N]=I[x[N]];return[I,S]}function l(g,x,m,w){var _=t.exports.sbrk,T=_(m*4),P=_(m*w),f=new Uint8Array(t.exports.memory.buffer);f.set(s(x),P),g(T,P,m,w),f=new Uint8Array(t.exports.memory.buffer);var v=new Uint32Array(m);return new Uint8Array(v.buffer).set(f.subarray(T,T+m*4)),_(T-_(0)),v}function h(g,x,m,w,_,T,P){var f=t.exports.sbrk,v=f(x),S=f(w*_),I=new Uint8Array(t.exports.memory.buffer);I.set(s(m),S);var N=g(v,x,S,w,_,T,P),O=new Uint8Array(N);return O.set(I.subarray(v,v+N)),f(v-f(0)),O}function p(g){for(var x=0,m=0;m<g.length;++m){var w=g[m];x=x<w?w:x}return x}function M(g,x){if(r(x==2||x==4),x==4)return new Uint32Array(g.buffer,g.byteOffset,g.byteLength/4);var m=new Uint16Array(g.buffer,g.byteOffset,g.byteLength/2);return new Uint32Array(m)}function y(g,x,m,w,_,T,P){var f=t.exports.sbrk,v=f(m*w),S=f(m*T),I=new Uint8Array(t.exports.memory.buffer);I.set(s(x),S),g(v,m,w,_,S,P);var N=new Uint8Array(m*w);return N.set(I.subarray(v,v+m*w)),f(v-f(0)),N}return{ready:a,supported:!0,reorderMesh:function(g,x,m){r(g instanceof Uint32Array||g instanceof Int32Array),r(!x||g.length%3==0);var w=x?m?t.exports.meshopt_optimizeVertexCacheStrip:t.exports.meshopt_optimizeVertexCache:void 0;return c(t.exports.meshopt_optimizeVertexFetchRemap,g,p(g)+1,w)},reorderPoints:function(g,x){return r(g instanceof Float32Array),r(g.length%x==0),r(x>=3),l(t.exports.meshopt_spatialSortRemap,g,g.length/x,x*4)},encodeVertexBuffer:function(g,x,m){r(m>0&&m<=256),r(m%4==0);var w=t.exports.meshopt_encodeVertexBufferBound(x,m);return h(t.exports.meshopt_encodeVertexBuffer,w,g,x,m)},encodeVertexBufferLevel:function(g,x,m,w,_){r(m>0&&m<=256),r(m%4==0),r(w>=0&&w<=3),r(_===void 0||_==0||_==1);var T=t.exports.meshopt_encodeVertexBufferBound(x,m);return h(t.exports.meshopt_encodeVertexBufferLevel,T,g,x,m,w,_===void 0?-1:_)},encodeIndexBuffer:function(g,x,m){r(m==2||m==4),r(x%3==0);var w=M(g,m),_=t.exports.meshopt_encodeIndexBufferBound(x,p(w)+1);return h(t.exports.meshopt_encodeIndexBuffer,_,w,x,4)},encodeIndexSequence:function(g,x,m){r(m==2||m==4);var w=M(g,m),_=t.exports.meshopt_encodeIndexSequenceBound(x,p(w)+1);return h(t.exports.meshopt_encodeIndexSequence,_,w,x,4)},encodeGltfBuffer:function(g,x,m,w,_){var T={ATTRIBUTES:this.encodeVertexBufferLevel,TRIANGLES:this.encodeIndexBuffer,INDICES:this.encodeIndexSequence};return r(T[w]),T[w](g,x,m,2,_===void 0?0:_)},encodeFilterOct:function(g,x,m,w){return r(m==4||m==8),r(w>=2&&w<=16),y(t.exports.meshopt_encodeFilterOct,g,x,m,w,16)},encodeFilterQuat:function(g,x,m,w){return r(m==8),r(w>=4&&w<=16),y(t.exports.meshopt_encodeFilterQuat,g,x,m,w,16)},encodeFilterExp:function(g,x,m,w,_){r(m>0&&m%4==0),r(w>=1&&w<=24);var T={Separate:0,SharedVector:1,SharedComponent:2,Clamped:3};return r(!_||_ in T),y(t.exports.meshopt_encodeFilterExp,g,x,m,w,m,_?T[_]:1)},encodeFilterColor:function(g,x,m,w){return r(m==4||m==8),r(w>=2&&w<=16),y(t.exports.meshopt_encodeFilterColor,g,x,m,w,16)}}})();var qi=(function(){var u="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),a=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var n=WebAssembly.validate(t)?c(e):c(u),r,s=WebAssembly.instantiate(n,{}).then(function(_){r=_.instance,r.exports.__wasm_call_ctors()});function c(_){for(var T=new Uint8Array(_.length),P=0;P<_.length;++P){var f=_.charCodeAt(P);T[P]=f>96?f-97:f>64?f-39:f+4}for(var v=0,P=0;P<_.length;++P)T[v++]=T[P]<60?a[T[P]]:(T[P]-60)*64+T[++P];return T.buffer.slice(0,v)}function l(_,T,P,f,v,S,I){var N=_.exports.sbrk,O=f+3&-4,X=N(O*v),Y=N(S.length),le=new Uint8Array(_.exports.memory.buffer);le.set(S,Y);var te=T(X,f,v,Y,S.length);if(te==0&&I&&I(X,O,v),P.set(le.subarray(X,X+f*v)),N(X-N(0)),te!=0)throw new Error("Malformed buffer data: "+te)}var h={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},p={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},M=[],y=0;function g(_){var T={object:new Worker(_),pending:0,requests:{}};return T.object.onmessage=function(P){var f=P.data;T.pending-=f.count,T.requests[f.id][f.action](f.value),delete T.requests[f.id]},T}function x(_){for(var T="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(n)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+w.name+";"+l.toString()+w.toString(),P=new Blob([T],{type:"text/javascript"}),f=URL.createObjectURL(P),v=M.length;v<_;++v)M[v]=g(f);for(var v=_;v<M.length;++v)M[v].object.postMessage({});M.length=_,URL.revokeObjectURL(f)}function m(_,T,P,f,v){for(var S=M[0],I=1;I<M.length;++I)M[I].pending<S.pending&&(S=M[I]);return new Promise(function(N,O){var X=new Uint8Array(P),Y=++y;S.pending+=_,S.requests[Y]={resolve:N,reject:O},S.object.postMessage({id:Y,count:_,size:T,source:X,mode:f,filter:v},[X.buffer])})}function w(_){var T=_.data;self.ready.then(function(P){if(!T.id)return self.close();try{var f=new Uint8Array(T.count*T.size);l(P,P.exports[T.mode],f,T.count,T.size,T.source,P.exports[T.filter]),self.postMessage({id:T.id,count:T.count,action:"resolve",value:f},[f.buffer])}catch(v){self.postMessage({id:T.id,count:T.count,action:"reject",value:v})}})}return{ready:s,supported:!0,useWorkers:function(_){x(_)},decodeVertexBuffer:function(_,T,P,f,v){l(r,r.exports.meshopt_decodeVertexBuffer,_,T,P,f,r.exports[h[v]])},decodeIndexBuffer:function(_,T,P,f){l(r,r.exports.meshopt_decodeIndexBuffer,_,T,P,f)},decodeIndexSequence:function(_,T,P,f){l(r,r.exports.meshopt_decodeIndexSequence,_,T,P,f)},decodeGltfBuffer:function(_,T,P,f,v,S){l(r,r.exports[p[v]],_,T,P,f,r.exports[h[S]])},decodeGltfBufferAsync:function(_,T,P,f,v){return M.length>0?m(_,T,P,p[f],h[v]):s.then(function(){var S=new Uint8Array(_*T);return l(r,r.exports[p[f]],S,_,T,P,r.exports[h[v]]),S})}}})();var E8=(function(){var u="b9H79Tebbbe;veC9Geueu9Geub9Gbb9Gsuuuuuuuuuuuu99uueu9Gvuuuuub9Gruuuuuuub9Gouuuuuue999Gvuuuuueu9Gzuuuuuuuuuuu99uuuub9Gquuuuuuu99uueu9GPuuuuuuuuuuu99uueu9Gquuuuuuuu99ueu9Gruuuuuu99eu9Gwuuuuuu99ueu9Giuuue999GDuuuuuuuuueu9Gkuuuuuuuu99uub9Gluuuueu9Gluuuub9Giuuueui3EdilvorlwDiqkrxmPszdHObAAbeAlve9Weiiviebeoweuecj:Gdkr:Sdmo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbz9TW79O9V9Wt9F79P9T9W29P9M95bw8E9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9OcttV9P9I91tW7bD8A9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9O9v9W9K9HtWbqQ9TW79O9V9Wt9F79P9T9W29P9M959t29V9W9W95bkX9TW79O9V9Wt9F79P9T9W29P9M959qV919UWbmQ9TW79O9V9Wt9F79P9T9W29P9M959q9V9P9Ut7bPX9TW79O9V9Wt9F79P9T9W29P9M959t9J9H2WbsP9TW79O9V9Wt9FVW9TW79Obza9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9WbA59TW79O9V9Wt9F9NW9UWV9HtW9q9V79Pt9P9V9U9sW9T9H9WbCl79IV9RbXDwebcekdKYq:p:1dElbzOk:Q:tekYue99iuQ99eui99Due99xue9:w998Jjjjjbcj;sb9Rgs8Kjjjjbcbhzasc:Cefcbc;Kbz:xjjjb8AdnabaeSmbabaeadcdtz:wjjjb8AkdnamcdGTmbalcrfci4cbyd;y:L:cjbHjjjjbbhHasc:Cefasyd;8egecdtfaHBdbasaecefBd;8ecbhlcbhednadTmbabheadhOinaHaeydbci4fcb86bbaeclfheaOcufgOmbkcbhlabheadhOinaHaeydbgAci4fgCaCRbbgCceaAcrGgAtV86bbaCcu7aA4ceGalfhlaeclfheaOcufgOmbkcualcdtalcFFFFi0Ehekaecbyd;y:L:cjbHjjjjbbhzasc:Cefasyd;8egecdtfazBdbasaecefBd;8ealcd4alfhOcehHinaHgecethHaeaO6mbkcbhXcuaecdtgOaecFFFFi0Ecbyd;y:L:cjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8eaHcFeaOz:xjjjbhQdnadTmbaecufhLcbhKindndnaQabaKcdtfgYydbgAc:v;t;h;Ev2aLGgOcdtfgCydbgHcuSmbceheinazaHcdtfydbaASmdaOaefhHaecefheaQaHaLGgOcdtfgCydbgHcu9hmbkkazaXcdtfaABdbaCaXBdbaXhHaXcefhXkaYaHBdbaKcefgKad9hmbkkaQcbyd;C:L:cjbH:bjjjbbasasyd;8ecufBd;8ekcbh8AcualcefgecdtaecFFFFi0Ecbyd;y:L:cjbHjjjjbbhKasc:Cefasyd;8egecdtfaKBdbasaKBdNeasaecefBd;8ecuadcitadcFFFFe0Ecbyd;y:L:cjbHjjjjbbhEasc:Cefasyd;8egecdtfaEBdbasaEBd:yeasaecefBd;8eascNefabadalcbz:cjjjbcualcdtgealcFFFFi0Eg3cbyd;y:L:cjbHjjjjbbhHasc:Cefasyd;8egOcdtfaHBdbasaOcefBd;8ea3cbyd;y:L:cjbHjjjjbbhXasc:Cefasyd;8egOcdtfaXBdbasaOcefBd;8eaHaXaialavazasc:Cefz:djjjbalcbyd;y:L:cjbHjjjjbbh5asc:Cefasyd;8egOcdtfa5BdbasaOcefBd;8ea3cbyd;y:L:cjbHjjjjbbhOasc:Cefasyd;8egAcdtfaOBdbasaAcefBd;8ea3cbyd;y:L:cjbHjjjjbbhAasc:Cefasyd;8egCcdtfaABdbasaCcefBd;8eaOcFeaez:xjjjbh8EaAcFeaez:xjjjbh8FdnalTmbindnaKa8AgAcefg8AcdtfydbgCaKaAcdtgefydbgOSmbaCaO9RhYaEaOcitfhaa8Faefhha8EaefhLcbhCindndnaaaCcitfydbgQaA9hmbaLaABdbahaABdbxekdnaKaQcdtggfgeclfydbgOaeydbgeSmbaOae9RhOaEaecitfheinaeydbaASmdaecwfheaOcufgOmbkka8FagfgeaAaQaeydbcuSEBdbaLaQaAaLydbcuSEBdbkaCcefgCaY9hmbkka8Aal9hmbkaHhOaXhAa8EhQa8FhCcbheindndnaeaOydbgL9hmbdnaeaAydbgL9hmbaQydbhLdnaCydbgYcu9hmbaLcu9hmba5aefcb86bbxikdnaYcuSmbaLcuSmbaeaYSmbaHaYcdtfydbaHaLcdtfydb9hmba5aefcd86bbxika5aefhadnaeaYSmbaeaLSmbaace86bbxikaacv86bbxdkdnaeaXaLcdtgYfydb9hmbdnaCydbgacuSmbaeaaSmbaQydbggcuSmbaeagSmba8FaYfydbghcuSmbahaLSmba8EaYfydbgYcuSmbaYaLSmbaHaacdtfydbgLaHaYcdtfydb9hmbaLaHagcdtfydbgYSmbaYaHahcdtfydb9hmba5aefcd86bbxika5aefcv86bbxdka5aefcv86bbxeka5aefa5aLfRbb86bbkaOclfhOaAclfhAaQclfhQaCclfhCalaecefge9hmbkdnamcaGTmbcbh8Jindndna5a8Jfg8KRbbg8Lc9:fPlbeebekdndndnaHa8Jcdtfydbgea8J9hmbcbhYcbh8MaqTmednazTmbcbh8Ma8JheinaqazaecdtgefydbfRbbce4a8MVceGh8MaXaefydbgea8J9hmbxikkcbh8Ma8JheinaqaefRbbce4a8MVceGh8MaXaecdtfydbgea8J9hmbxdkka5aefRbbhexeka8JheindnaKaecdtg8AfgeclfydbgOaeydbgeSmbaOae9RhgaEaecitfhhaHa8AfhacbhLinahaLcitfydbgQhednindnaKaecdtgCfgeclfydbgOaeydbgeSmbaOae9RhOaEaecitfheaaydbhAdninaHaeydbcdtfydbaASmeaecwfheaOcufgOTmdxbkkcbhexdkaXaCfydbgeaQ9hmbkcehekaYaeVhYaLcefgLag9hmbkkaXa8Afydbgea8J9hmbka8LclciaYceGEa8MEheka8Kae86bbka8Jcefg8Jal9hmbkkdnaqTmbdndnazTmbazheaHhOalhAindnaqaeydbfRbbceGTmba5aOydbfcv86bbkaeclfheaOclfhOaAcufgAmbxdkkaqheaHhOalhAindnaeRbbceGTmba5aOydbfcv86bbkaecefheaOclfhOaAcufgAmbkkaHhealhAa5hOindna5aeydbfRbbcv9hmbaOcv86bbkaeclfheaOcefhOaAcufgAmbkkamceGTmba5healhOindndnaeRbbcufPlbeebekaecv86bbkaecefheaOcufgOmbkkcbh8Ncualcx2alc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbh8Kasc:Cefasyd;8egecdtfa8KBdbasaecefBd;8eascbBd:qeas9cb83i1ea8Kaialavazasc1efz:ejjjbhydndnaDmbcbh8PcbhaxekcbhaawhecbhOindnaeIdbJbbbb9ETmbasaacdtfaOBdbaacefhakaeclfheaDaOcefgO9hmbkcuaaal2gecdtaecFFFFi0Ecbyd;y:L:cjbHjjjjbbh8Pasc:Cefasyd;8egecdtfa8PBdbasaecefBd;8ealTmbdnaambcbhaxekarcd4hgdnazTmbaacdthhcbhLa8PhYinaoazaLcdtfydbag2cdtfhQasheaYhOaahAinaOaQaeydbcdtgCfIdbawaCfIdbNUdbaeclfheaOclfhOaAcufgAmbkaYahfhYaLcefgLal9hmbxdkkaacdthhcbhLa8PhYinaoaLag2cdtfhQasheaYhOaahAinaOaQaeydbcdtgCfIdbawaCfIdbNUdbaeclfheaOclfhOaAcufgAmbkaYahfhYaLcefgLal9hmbkkcualc8S2gOalc;D;O;f8U0EgCcbyd;y:L:cjbHjjjjbbheasc:Cefasyd;8egAcdtfaeBdbasaAcefBd;8eaecbaOz:xjjjbhIcbh8RcbhgdnaaTmbcbh8NaCcbyd;y:L:cjbHjjjjbbhgasc:Cefasyd;8egecdtfagBdbasaecefBd;8eagcbaOz:xjjjb8Acuaaal2gecltgOaecFFFFb0Ecbyd;y:L:cjbHjjjjbbh8Rasc:Cefasyd;8egecdtfa8RBdbasaecefBd;8ea8RcbaOz:xjjjb8AamcjjjjdGTmbcualcltgealcFFFFb0Ecbyd;y:L:cjbHjjjjbbh8Nasc:Cefasyd;8egOcdtfa8NBdbasaOcefBd;8ea8Ncbaez:xjjjb8AkdnadTmbcbhQabhOina8KaOclfydbgLcx2fgeIdba8KaOydbgYcx2fgAIdbg8S:tgRa8KaOcwfydbghcx2fgCIdlaAIdlg8U:tg8VNaeIdla8U:tg8WaCIdba8S:tg8XN:tg8Ya8YNa8WaCIdwaAIdwg8Z:tg80NaeIdwa8Z:tg8Wa8VN:tg81a81Na8Wa8XNaRa80N:tg80a80NMMg8V:rhBa8Yh8Xa80h8Wa81hRdna8VJbbbb9EgATmba8YaB:vh8Xa80aB:vh8Wa81aB:vhRkaIaHaYcdtfydbgCc8S2fgeaRaB:rg8VaRNNg83aeIdbMUdbaea8Wa8Va8WNgUNg85aeIdlMUdlaea8Xa8Va8XNg86Ng87aeIdwMUdwaeaRaUNgUaeIdxMUdxaea86aRNg88aeIdzMUdzaea8Wa86Ng89aeIdCMUdCaeaRa8Va8Xa8ZNaRa8SNa8Ua8WNMM:mg8:Ng86NgRaeIdKMUdKaea8Wa86Ng8WaeId3MUd3aea8Xa86Ng8XaeIdaMUdaaea86a8:Ng86aeId8KMUd8Kaea8VaeIdyMUdyaIaHaLcdtfydbgLc8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdyaIaHahcdtfydbgYc8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdydna8NTmbdnaATmba8YaB:vh8Ya80aB:vh80a81aB:vh81ka8NaCcltfgeaBJbbbZNgRa80Ng8VaeIdlMUdlaeaRa8YNg8WaeIdwMUdwaeaRa81Ng8XaeIdbMUdbaeaRa8S:ma81Na8Ua80N:ta8Za8YN:tNgRaeIdxMUdxa8NaLcltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxa8NaYcltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxkaOcxfhOaQcifgQad6mbkkdnalTmbJq;x8J88J;n;m;m89J:v:;;w8ZamczGEamc;abGEh80cbhOaHhCazhQaIhea8KhAindnaOaCydb9hmbaOhLdnazTmbaQydbhLka80hRdnaqTmbJbbjZa80aqaLfRbbclGEhRkaecxfgLaLIdbJbbbbMUdbaeczfgLaLIdbJbbbbMUdbaecCfgLaLIdbJbbbbMUdbaeaRaecyfgLIdbg8YNgRaeIdbMUdbaeclfgYaRaYIdbMUdbaecwfgYaRaYIdbMUdbaecKfgYaYIdbaAIdbg8WaRN:tUdbaAcwfIdbh8Vaec3fgYaYIdbaRaAclfIdbg8XN:tUdbaecafgYaYIdbaRa8VN:tUdbaec8KfgYIdbh81aLa8YaRMUdbaYa81aRa8Va8VNa8Wa8WNa8Xa8XNMMNMUdbkaCclfhCaQclfhQaec8SfheaAcxfhAalaOcefgO9hmbkkdnadTmbcbh8AabhLinaba8AcdtfhYcbheindna5aLaefydbgCfRbbgOTmba5aYaec:G:G:cjbfydbcdtfydbgQfRbbcFeGgATmbdnaOclSghmbaOci6mbaAclSmbaAcd0mekdnaOcd0mba8EaCcdtfydbaQ9hmekdnaAcd0mba8FaQcdtfydbaC9hmekdndnahmbaAcl9hmekaOciSmeaAciSmekJbbbZJbbbZJbbacaAcdSEaOcdSEhUdna8KaYaec:K:G:cjbfydbcdtfydbcx2fgOIdwa8KaCcx2fgAIdwg86:tg8Sa8KaQcx2fghIdwa86:tg8Xa8XNahIdbaAIdbg8U:tg80a80NahIdlaAIdlg8Z:tg8Va8VNMMg81Na8Xa8Sa8XNaOIdba8U:tg83a80Na8VaOIdla8Z:tg85NMMg8WN:tg8Ya8YNa83a81Na80a8WN:tgRaRNa85a81Na8Va8WN:tg8Wa8WNMMgBJbbbb9ETmba8YaB:rgB:vh8Ya8WaB:vh8WaRaB:vhRkaUa81:rNgBa8Ya86NaRa8UNa8Za8WNMM:mg81Ng87a81Nh88a80a85Na8Va83N:tg81a81Na8Va8SNa8Xa85N:tg8Va8VNa8Xa83Na80a8SN:tg8Xa8XNMMg83:rh80a8Ya87Nh85a8Wa87Nh89aRa87Nh87a8WaBa8YNg8SNh8:a8SaRNhZaRaBa8WNgnNhca8Ya8SNh8Ya8WanNh8WaRaBaRNNh8Sdna83Jbbbb9ETmba81a80:vh81a8Xa80:vh8Xa8Va80:vh8VkaIaHaCcdtfydbc8S2fgOaOIdba8Sa8VaUa80:rNgRa8VNNMg80MUdbaOa8Wa8XaRa8XNg8SNMg83aOIdlMUdlaOa8Ya81aRa81Ng8WNMg8YaOIdwMUdwaOaca8Va8SNMg8SaOIdxMUdxaOaZa8Wa8VNMgUaOIdzMUdzaOa8:a8Xa8WNMg8WaOIdCMUdCaOa87a8VaRa81a86Na8Va8UNa8Za8XNMMg86:mNgRNMg8VaOIdKMUdKaOa89a8XaRNMg8XaOId3MUd3aOa85a81aRNMg81aOIdaMUdaaOa88a86aRN:tgRaOId8KMUd8KaOaBaOIdyMUdyaIaHaQcdtfydbc8S2fgOa80aOIdbMUdbaOa83aOIdlMUdlaOa8YaOIdwMUdwaOa8SaOIdxMUdxaOaUaOIdzMUdzaOa8WaOIdCMUdCaOa8VaOIdKMUdKaOa8XaOId3MUd3aOa81aOIdaMUdaaOaRaOId8KMUd8KaOaBaOIdyMUdykaeclfgecx9hmbkaLcxfhLa8Acifg8Aad6mbkkdnamcjeGTmbalTmbcbh9cindnaKa9cgecdtgOfydbghaKaecefg9ccdtfydbg8M9pmba8Kaecx2fhDaIaHaOfydbgCc8S2fh8AindnaHaEahcitfgeydbgLcdtfydbg8JaC0mbaeydlh8LcuhAaLheindnaKaecdtgYfgeclfydbgOaeydbgeSmbaOae9RhOaEaecitfheindnaHaeydbcdtfydbaC9hmbaAcu9hhQaLhAaQmbaeclfydbhAkaecwfheaOcufgOmbkkaXaYfydbgeaL9hmbkaAaLSmbaAcuSmba8KaLcx2fgeIdbaDIdbg81:tgRa8Ka8Lcx2fgOIdlaDIdlg80:tg8XNaeIdla80:tg8VaOIdba81:tg8YN:tg86a8KaAcx2fgAIdba81:tg8Za8VNaAIdla80:tg83aRN:tg8SNa8VaOIdwaDIdwgB:tg8UNaeIdwaB:tg8Wa8XN:tg85a83a8WNaAIdwaB:tg87a8VN:tgUNa8Wa8YNaRa8UN:tg88a87aRNa8Za8WN:tg89NMMa86a86Na85a85Na88a88NMM:rJ:A:z9z:;Na8Sa8SNaUaUNa89a89NMM:rN9Gmbdna8Ua8Wa8WNaRaRNa8Va8VNMMg8SNa8Wa8Ua8WNa8YaRNa8Va8XNMMg86N:tg8Ua8UNa8Ya8SNaRa86N:tg8Ya8YNa8Xa8SNa8Va86N:tg86a86NMMg8XJbbbb9ETmba8Ua8X:rg8X:vh8Ua86a8X:vh86a8Ya8X:vh8Yka8S:rg8Xa8UaBNa8Ya81Na80a86NMM:mgUNg85aUNhUa8Ua85Nh88a86a85Nh89a8Ya85Nh8:a86a8Xa8UNg85NhZa85a8YNhna8Ya8Xa86NgcNhJa8Ua85Nh8Ua86acNh86a8Ya8Xa8YNNh85dna87a8SNa8Wa87a8WNa8ZaRNa8Va83NMMg8YN:tg8Wa8WNa8Za8SNaRa8YN:tgRaRNa83a8SNa8Va8YN:tg8Va8VNMMg8YJbbbb9ETmba8Wa8Y:rg8Y:vh8Wa8Va8Y:vh8VaRa8Y:vhRka8Aa8AIdba85aRa8XaRNNMg8SMUdba8Aa86a8Va8Xa8VNg8ZNMg86a8AIdlMUdla8Aa8Ua8Wa8Xa8WNg8YNMg8Ua8AIdwMUdwa8AaJaRa8ZNMg8Za8AIdxMUdxa8Aana8YaRNMg83a8AIdzMUdza8AaZa8Va8YNMg85a8AIdCMUdCa8Aa8:aRa8Xa8WaBNaRa81Na80a8VNMMg81:mNg8YNMgRa8AIdKMUdKa8Aa89a8Va8YNMg8Va8AId3MUd3a8Aa88a8Wa8YNMg8Wa8AIdaMUdaa8AaUa81a8YN:tg8Ya8AId8KMUd8Ka8Aa8Xa8XMg8Xa8AIdyMUdyaIa8Jc8S2fgea8SaeIdbMUdbaea86aeIdlMUdlaea8UaeIdwMUdwaea8ZaeIdxMUdxaea83aeIdzMUdzaea85aeIdCMUdCaeaRaeIdKMUdKaea8VaeId3MUd3aea8WaeIdaMUdaaea8YaeId8KMUd8Kaea8XaeIdyMUdykahcefgha8M9hmbkka9cal9hmbkkdnadTmbaaTmbcbhYinJbbbbh80a8KabaYcdtfgeclfydbgLcx2fgOIdwa8Kaeydbghcx2fgAIdwg8Z:tg8Va8VNaOIdbaAIdbg83:tg8Wa8WNaOIdlaAIdlg85:tg8Xa8XNMMg8Sa8Kaecwfydbg8Acx2fgeIdwa8Z:tg8YNa8Va8YNa8WaeIdba83:tg81Na8XaeIdla85:tgBNMMgRa8VN:tJbbbbJbbjZa8Sa8Ya8YNa81a81NaBaBNMMg8UNaRaRN:tg86:va86Jbbbb9BEg86Nh88a8Ua8VNaRa8YN:ta86Nh89a8SaBNaRa8XN:ta86Nh8:a8Ua8XNaRaBN:ta86NhZa8Sa81NaRa8WN:ta86Nhna8Ua8WNaRa81N:ta86Nhca8WaBNa8Xa81N:tgRaRNa8Xa8YNa8VaBN:tgRaRNa8Va81Na8Wa8YN:tgRaRNMM:rJbbbZNhRa8Pahaa2g8JcdtfhOa8Pa8Aaa2g8McdtfhAa8PaLaa2gDcdtfhCa8Z:mhJa85:mh9ea83:mhTascjdfheaahQJbbbbhBJbbbbh86Jbbbbh8SJbbbbh8UJbbbbh8ZJbbbbh83Jbbbbh85Jbbbbh87JbbbbhUinaecwfaRa89aCIdbaOIdbg8Y:tg8XNa88aAIdba8Y:tg81NMg8VNUdbaeclfaRaZa8XNa8:a81NMg8WNUdbaeaRaca8XNana81NMg8XNUdbaecxfaRaJa8VNa9ea8WNa8YaTa8XNMMMg8YNUdbaRa8Va8WNNa8ZMh8ZaRa8Va8XNNa8UMh8UaRa8Wa8XNNa8SMh8SaRa8Ya8YNNaUMhUaRa8Va8YNNa87Mh87aRa8Wa8YNNa85Mh85aRa8Xa8YNNa83Mh83aRa8Va8VNNa86Mh86aRa8Wa8WNNaBMhBaRa8Xa8XNNa80Mh80aOclfhOaCclfhCaAclfhAaeczfheaQcufgQmbkagahc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyagaLc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyaga8Ac8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdya8Ra8JcltfhLcbhOaahCinaLaOfgeascjdfaOfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbka8RaDcltfhLcbhOaahCinaLaOfgeascjdfaOfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbka8Ra8McltfhLcbhOaahCinaLaOfgeascjdfaOfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbkaYcifgYad6mbkkcbhAdndnamcwGgSmbJbbbbh86cbh9hcbh9icbh6xekcbh9ha3cbyd;y:L:cjbHjjjjbbh6asc:Cefasyd;8egecdtfa6BdbasaecefBd;8ecua6alabadaHz:fjjjbgCcltaCcjjjjiGEcbyd;y:L:cjbHjjjjbbh9iasc:Cefasyd;8egecdtfa9iBdbasaecefBd;8ea9iaCa6a8Kalz:gjjjbJFFuuh86aCTmba9iheaChOinaeIdbgRa86a86aR9EEh86aeclfheaOcufgOmbkaCh9hkdnalTmbaKclfheaKydbhCa5hOalhQcbhAincbaeydbgLaC9RaORbbcpeGEaAfhAaOcefhOaeclfheaLhCaQcufgQmbkaAce4hAkcuadaA9Rcifg9kcx2a9kc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbh0asc:Cefasyd;8egecdtfa0BdbasaecefBd;8ecua9kcdta9kcFFFFi0Ecbyd;y:L:cjbHjjjjbbh9masc:Cefasyd;8egecdtfa9mBdbasaecefBd;8ea3cbyd;y:L:cjbHjjjjbbh9nasc:Cefasyd;8egecdtfa9nBdbasaecefBd;8ealcbyd;y:L:cjbHjjjjbbh9oasc:Cefasyd;8egecdtfa9oBdbasaecefBd;8eaxaxNayJbbjZamclGEg9pa9pN:vh87JbbbbhUdnadak9nmbdna9kci6mbamcjdGh9qaaclth9ra0cwfh9sJbbbbh85JbbbbhUinascNefabadalaHz:cjjjbabh8Acbh3cbh9tinaba9tcdtfh8McbheindnaHa8AaefydbgAcdtghfydbgCaHa8Maec:W:G:cjbfydbcdtfydbgOcdtg8JfydbgQSmba5aOfRbbgYco2a5aAfRbbgLfRb;a:G:cjbg8LaLco2aYfgDRb;a:G:cjbg9cVcFeGTmbdnaQaC9nmbaDRb;W:G:cjbcFeGmekdnaLcufcFeGce0mbaYTmba8EahfydbaO9hmekdnaLTmbaYcufcFeGce0mba8Fa8JfydbaA9hmeka0a3cx2fgCaOaAa9ccFeGgQEBdlaCaAaOaQEBdbaCaQa8LGcb9hBdwa3cefh3kaeclfgecx9hmbkdna9tcifg9tad9pmba8Acxfh8Aa3cifa9k9nmekka3TmdcbhDinaIaHa0aDcx2fghydbgLcdtgCfydbg8Jc8S2fgeIdwa8KahydlgYcx2fgOIdwg8WNaeIdzaOIdbg8XNaeIdaMgRaRMMa8WNaeIdlaOIdlg8YNaeIdCa8WNaeId3MgRaRMMa8YNaeIdba8XNaeIdxa8YNaeIdKMgRaRMMa8XNaeId8KMMM:lhRJbbbbJbbjZaeIdyg8V:va8VJbbbb9BEh8Vdndnahydwg8MmbJFFuuhBxekJbbbbJbbjZaIaHaYcdtfydbc8S2fgeIdyg81:va81Jbbbb9BEaeIdwa8KaLcx2fgOIdwg81NaeIdzaOIdbg80NaeIdaMgBaBMMa81NaeIdlaOIdlgBNaeIdCa81NaeId3Mg81a81MMaBNaeIdba80NaeIdxaBNaeIdKMg81a81MMa80NaeId8KMMM:lNhBka8VaRNh80dnaaTmbagaLc8S2fgAIdwa8WNaAIdza8XNaAIdaMgRaRMMa8WNaAIdla8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaYaa2gQcdtfhOa8RaLaa2g8AcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEh8Sdndna8MmbJbbbbhRxekagaYc8S2fgAIdwa8KaLcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Pa8AcdtfhOa8RaQcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEhRka80a8SMh80aBaRMhBdndndna5aLfRbbc9:fPibeedkdna8Fa8Ea8EaCfydbaYSEaXaCfydbgQcdtfydbgCcu9hmbaXaYcdtfydbhCkagaQc8S2fgAIdwa8KaCcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaCaa2g8AcdtfhOa8RaQaa2g8JcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEh8Sdndna8MmbJbbbbhRxekagaCc8S2fgAIdwa8KaQcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Pa8JcdtfhOa8Ra8AcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEhRka80a8SMh80aBaRMhBxdkaXaCfydbgCaLSmbaHaYcdtfydbh8Aindndna8EaCcdtgQfydbgecuSmbaHaecdtfydba8ASmekdna8FaQfydbgecuSmbaHaecdtfydba8ASmekaYhekagaCc8S2fgAIdwa8Kaecx2fgOIdwg8WNaAIdzaOIdbg8XNaAIdaMgRaRMMa8WNaAIdlaOIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Paeaa2cdtfhOa8RaCaa2cltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbka80aR:lgRa81aRa819DEaRa9qEMh80aXaQfydbgCaL9hmbkkdna5aYfRbbgeciSmbaecl9hmeka8MTmbaXaYcdtfydbgCaYSmbindndna8EaCcdtgQfydbgecuSmbaHaecdtfydba8JSmekdna8FaQfydbgecuSmbaHaecdtfydba8JSmekaLhekagaCc8S2fgAIdwa8Kaecx2fgOIdwg8WNaAIdzaOIdbg8XNaAIdaMgRaRMMa8WNaAIdlaOIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Paeaa2cdtfhOa8RaCaa2cltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaBaR:lgRa81aRa819DEaRa9qEMhBaXaQfydbgCaY9hmbkkahaBa80aBa809DgeEUdwahaLaYaea8Mcb9hGgeEBdlahaYaLaeEBdbaDcefgDa39hmbkascjdfcbcj;qbz:xjjjb8Aa9shea3hOinascjdfaeydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbcefBdbaecxfheaOcufgOmbkcbhecbhOinascjdfaefgAydbhCaAaOBdbaCaOfhOaeclfgecj;qb9hmbkcbhea9shOinascjdfaOydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbgAcefBdba9maAcdtfaeBdbaOcxfhOa3aecefge9hmbkadak9RgAci9Uh9udnalTmbcbhea9nhOinaOaeBdbaOclfhOalaecefge9hmbkkcbh9va9ocbalz:xjjjbh9caAcO9Uh9wa9uce4h9tcbh8Lcbh8Mdnina0a9ma8Mcdtfydbcx2fg8JIdwgRa879Emea8La9u9pmeJFFuuh8Vdna9ta39pmba0a9ma9tcdtfydbcx2fIdwJbb;aZNh8VkdnaRa8V9ETmbaRaU9ETmba8La9w0mdkdna9caHa8JydlgDcdtg9xfg8AydbgAfg9yRbba9caHa8Jydbghcdtg9zfydbgefg9ARbbVmba5ahfRbbh9BdndnaKaecdtfgOclfydbgCaOydbgOSmbaCaO9RhCa8KaAcx2fhLa8Kaecx2fhYaEaOcitfheindna9naeydbcdtfydbgOaASmba9naeclfydbcdtfydbgQaASmbaOaQSmba8KaQcx2fgQIdba8KaOcx2fgOIdbg8W:tgRaYIdlaOIdlg8X:tg80NaQIdla8X:tg8VaYIdba8W:tgBN:tg8YaRaLIdla8X:tg8SNa8VaLIdba8W:tg8UN:tg8XNa8VaYIdwaOIdwg81:tg8ZNaQIdwa81:tg8Wa80N:tg80a8VaLIdwa81:tg83Na8Wa8SN:tg8VNa8WaBNaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9FmikaecwfheaCcufgCmbkkdndna9Bc99fcFeGce0mba9na9zfaDBdbaXa9zfydbgeahSmeina8AydbhAdndna8EaecdtgOfydbgecuSmbaHaecdtfydbaASmekdna8FaOfydbgecuSmbaHaecdtfydbaASmekaDheka9naOfaeBdbaXaOfydbgeah9hmbxdkkdndna9BcFeGcdSmbaDhexekdna8Fa8Ea8Ea9zfydbaDSEaXa9zfydbghcdtfydbgecu9hmbaXa9xfydbheka9na9zfaDBdbka9nahcdtfaeBdbka9Ace86bba9yce86bba8JIdwgRaUaUaR9DEhUa9vcefh9vcecda9BcFeGceSEa8Lfh8Lxeka9tcefh9tka8Mcefg8Ma39hmbkka9vTmddnalTmbcbhLcbhhindna9nahcdtgefydbgAahSmbaHaAcdtfydbh8AdnahaHaefydb9hg8JmbaIa8Ac8S2fgeaIahc8S2fgOIdbaeIdbMUdbaeaOIdlaeIdlMUdlaeaOIdwaeIdwMUdwaeaOIdxaeIdxMUdxaeaOIdzaeIdzMUdzaeaOIdCaeIdCMUdCaeaOIdKaeIdKMUdKaeaOId3aeId3MUd3aeaOIdaaeIdaMUdaaeaOId8KaeId8KMUd8KaeaOIdyaeIdyMUdya8NTmba8Na8Acltfgea8NahcltfgOIdbaeIdbMUdbaeaOIdlaeIdlMUdlaeaOIdwaeIdwMUdwaeaOIdxaeIdxMUdxkaaTmbagaAc8S2fgeagahc8S2g8MfgOIdbaeIdbMUdbaeaOIdlaeIdlMUdlaeaOIdwaeIdwMUdwaeaOIdxaeIdxMUdxaeaOIdzaeIdzMUdzaeaOIdCaeIdCMUdCaeaOIdKaeIdKMUdKaeaOId3aeId3MUd3aeaOIdaaeIdaMUdaaeaOId8KaeId8KMUd8KaeaOIdyaeIdyMUdya9raA2hYa8RhOaahCinaOaYfgeaOaLfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbka8JmbJbbbbJbbjZaIa8MfgeIdygR:vaRJbbbb9BEaeIdwa8Ka8Acx2fgOIdwgRNaeIdzaOIdbg8VNaeIdaMg8Wa8WMMaRNaeIdlaOIdlg8WNaeIdCaRNaeId3MgRaRMMa8WNaeIdba8VNaeIdxa8WNaeIdKMgRaRMMa8VNaeId8KMMM:lNgRa85a85aR9DEh85kaLa9rfhLahcefghal9hmbkcbhOa8EheindnaeydbgAcuSmbdnaOa9naAcdtgCfydbgA9hmbcuhAa8EaCfydbgCcuSmba9naCcdtfydbhAkaeaABdbkaeclfhealaOcefgO9hmbkcbhOa8FheindnaeydbgAcuSmbdnaOa9naAcdtgCfydbgA9hmbcuhAa8FaCfydbgCcuSmba9naCcdtfydbhAkaeaABdbkaeclfhealaOcefgO9hmbkka85aUaaEh85cbhOabhecbhAindnaHa9naeydbcdtfydbgLcdtfydbgCaHa9naeclfydbcdtfydbgYcdtfydbgQSmbaCaHa9naecwfydbcdtfydbg8AcdtfydbghSmbaQahSmbabaOcdtfgCaLBdbaCcwfa8ABdbaCclfaYBdbaOcifhOkaecxfheaAcifgAad6mbkdndnaSmbaOhdxekdnaOak0mbaOhdxekdna86a859FmbaOhdxekJFFuuh86cbhdabhecbhAindna9ia6aeydbgCcdtfydbcdtfIdbgRa859ETmbaeclf8Pdbh9CabadcdtfgQaCBdbaQclfa9C83dbaRa86a86aR9EEh86adcifhdkaecxfheaAcifgAaO6mbkkadak0mbxdkkascNefabadalaHz:cjjjbkdndnadak0mbadhYxekdnaSmbadhYxekdna86a879FmbadhYxekcehQina86Jbb;aZNgRa87aRa879DEh8WJbbbbhRdna9hTmba9ihea9hhOinaeIdbg8VaRa8Va8W9FEaRa8VaR9EEhRaeclfheaOcufgOmbkkJFFuuh86cbhYabhecbhOindna9ia6aeydbgAcdtfydbcdtfIdbg8Va8W9ETmbaeclf8Pdbh9CabaYcdtfgCaABdbaCclfa9C83dba8Va86a86a8V9EEh86aYcifhYkaecxfheaOcifgOad6mbkdnaQaYad9hVceGmbadhYxdkaRaUaUaR9DEhUaYak9nmecbhQaYhda86a879FmbkkdnamcjjjjdGTmba9ocbalz:xjjjbh8AdnaYTmbabheaYhOina8AaeydbgAfce86bba8AaHaAcdtfydbfce86bbaeclfheaOcufgOmbkkascNefabaYalaHz:cjjjbdndnalTmbcbhCindna8AaCfRbbTmbdna5aCfRbbPlbeebekdnaHaCcdtgLfydbgeaCSmba8KaCcx2fgOa8Kaecx2fgeydwBdwaOae8Pdb83dbxekaIaCc8S2fgQIdygnanJL:3;rUNgRMh87aQIdwgxaRMh8SaQIdlg9DaRMh8UaQIdbg9EaRMh81aQIdag9FaRa8KaCcx2fg8JIdwg88N:th8ZaQId3g9GaRa8JIdlg89N:th83aQIdKg9Ha8JIdbg8:aRN:th80JbbbbhZaQIdCg9IJbbbbMh85aQIdzg9JJbbbbMhBaQIdxg9KJbbbbMh86dndnaaTmbaChAinJbbbba87agaAc8S2fgOIdygR:vaRJbbbb9BEhRa8RaAaa2cltfheaOIdaa87Na8ZMh8ZaOId3a87Na83Mh83aOIdKa87Na80Mh80aOIdCa87Na85Mh85aOIdza87NaBMhBaOIdxa87Na86Mh86aOIdwa87Na8SMh8SaOIdla87Na8UMh8UaOIdba87Na81Mh81aahOina8ZaecwfIdbg8VaecxfIdbg8YNaRN:th8Za83aeclfIdbg8Wa8YNaRN:th83a85a8Wa8VNaRN:th85a81aeIdbg8Xa8XNaRN:th81a80a8Xa8YNaRN:th80aBa8Xa8VNaRN:thBa86a8Xa8WNaRN:th86a8Sa8Va8VNaRN:th8Sa8Ua8Wa8WNaRN:th8UaeczfheaOcufgOmbkaXaAcdtfydbgAaC9hmbka8NTmba8NaCcltfgeIdxhTaeIdwhcaeIdlhJaeIdbhRxekJbbbbhTJbbbbhcJbbbbhJJbbbbhRkaBa81:vg8Wa80Na8Z:ta85aBa86a81:vg8VN:tg8Za8Ua86a8VN:tg8Y:vg8Xa8Va80Na83:tg8UN:th83acaRa8WN:taJaRa8VN:tg86a8XN:tg85a8SaBa8WN:ta8Za8XN:tgB:vg8S:mh8Za86a8Y:vgc:mhJdnJbbbbaRaRa81:vg9eN:ta86acN:ta85a8SN:tg86:la87J:983:g81NgR9ETmba8Za83NaJa8UNa9ea80NaT:tMMa86:vhZka81:laR9ETmba8Y:laR9ETmbaB:laR9ETmba9e:maZNa8W:ma8ZaZNa83aB:vMgBNa8V:maJaZNa8X:maBNa8Ua8Y:vMMg85Na80:ma81:vMMMh87aKaLfgeclfydbgOaeydbge9RhhaEaecitfhLJbbbbhRdnaOaeSg8MmbJbbbbhRaLheahhAina8Kaeclfydbcx2fgOIdwa88:tg8Va8VNaOIdba8::tg8Va8VNaOIdla89:tg8Va8VNMMg8Va8Kaeydbcx2fgOIdwa88:tg8Wa8WNaOIdba8::tg8Wa8WNaOIdla89:tg8Wa8WNMMg8WaRaRa8W9DEgRaRa8V9DEhRaecwfheaAcufgAmbkaR:rgRaRNhRkaBa88:tg8Va8VNa87a8::tg8Va8VNa85a89:tg8Va8VNMMaR9EmbaQId8KhZdna8Mmbina8KaLclfydbcx2fgeIdba8KaLydbcx2fgOIdbg8W:tgRa89aOIdlg8X:tg80NaeIdla8X:tg8Va8:a8W:tg86N:tg8YaRa85a8X:tg8SNa8Va87a8W:tg8UN:tg8XNa8Va88aOIdwg81:tg8ZNaeIdwa81:tg8Wa80N:tg80a8VaBa81:tg83Na8Wa8SN:tg8VNa8Wa86NaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9FmdaLcwfhLahcufghmbkkJbbbbJbbjZan:vanJbbbb9BEgRaxaBNa9Ja87Na9FMg8Va8VMMaBNa9Da85Na9IaBNa9GMg8Va8VMMa85Na9Ea87Na9Ka85Na9HMg8Va8VMMa87NaZMMM:lNaRaxa88Na9Ja8:Na9FMg8Va8VMMa88Na9Da89Na9Ia88Na9GMg8Va8VMMa89Na9Ea8:Na9Ka89Na9HMg8Va8VMMa8:NaZMMM:lNJbb;aZNJ:983:g81M9Emba8JaBUdwa8Ja85Udla8Ja87UdbkaCcefgCal9hmbkdnaambcbhaxdkcbhQindna8AaQfRbbTmbaHaQcdtgefydbaQ9hmba5aQfhhaXaefh8Ja8KaQcx2fhAa8PaQaa2cdtfh8McbhEincuhCdnahRbbc99fcFeGce0mbaQhCa8JydbgeaQSmba8PaEcdtgOfhLa8MaOfIdbhRaQhCinaChOcuhCdnaLaeaa2cdtfIdbaR9CmbaOcuSmbaOhCagaec8S2fIdyagaOc8S2fIdy9ETmbaehCkaXaecdtfydbgeaQ9hmbkka8PaEcdtfhLa8RaEcltfhKaQheinaLaeaa2cdtfJbbbbJbbjZagaeaCaCcuSEgOc8S2fIdygR:vaRJbbbb9BEaKaOaa2cltfgOIdwaAIdwNaOIdbaAIdbNaOIdlaAIdlNMMaOIdxMNUdbaXaecdtfydbgeaQ9hmbkaEcefgEaa9hmbkkaQcefgQal9hmbxdkkaambcbhakaiavaoarawaaala8Ka8Pazasayasc1efa5a8Aaqz:hjjjbkdnamcjjjjlGTmbazmbaYTmbabhecbhLina5aeydbgAfRbbc3thQaecwfgXydbhHcjjjj94hCdna8EaAcdtgEfydbaeclfgKydbgOSmbcjjjj94cba8FaOcdtfydbaASEhCkaeaQaCVaAVBdba5aOfRbbc3thacjjjj94hCcjjjj94hQdna8EaOcdtfydbaHSmbcjjjj94cba8FaHcdtfydbaOSEhQkaKaaaQVaOVBdba5aHfRbbc3thOdna8EaHcdtfydbaASmbcjjjj94cba8FaEfydbaHSEhCkaXaOaCVaHVBdbaecxfheaLcifgLaY6mbkkdnazTmbaYTmbaYheinabazabydbcdtfydbBdbabclfhbaecufgembkkdnaPTmbaPa9paU:rNUdbkdnasyd;8egHTmbaHcdtasc:Ceffc98fheinaeydbcbyd;C:L:cjbH:bjjjbbaec98fheaHcufgHmbkkascj;sbf8KjjjjbaYk;Yieouabydlhvabydbclfcbaicdtz:xjjjbhoadci9UhrdnadTmbdnalTmbaehwadhDinaoalawydbcdtfydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbxdkkaehwadhDinaoawydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbkkdnaiTmbcbhDaohwinawydbhqawaDBdbawclfhwaqaDfhDaicufgimbkkdnadci6mbinaecwfydbhwaeclfydbhDaeydbhidnalTmbalawcdtfydbhwalaDcdtfydbhDalaicdtfydbhikavaoaicdtfgqydbcitfaDBdbavaqydbcitfawBdlaqaqydbcefBdbavaoaDcdtfgqydbcitfawBdbavaqydbcitfaiBdlaqaqydbcefBdbavaoawcdtfgwydbcitfaiBdbavawydbcitfaDBdlawawydbcefBdbaecxfhearcufgrmbkkabydbcbBdbk:todDue99aicd4aifhrcehwinawgDcethwaDar6mbkcuaDcdtgraDcFFFFi0Ecbyd;y:L:cjbHjjjjbbhwaoaoyd9GgqcefBd9GaoaqcdtfawBdbawcFearz:xjjjbhkdnaiTmbalcd4hlaDcufhxcbhminamhDdnavTmbavamcdtfydbhDkcbadaDal2cdtfgDydlgwawcjjjj94SEgwcH4aw7c:F:b:DD2cbaDydbgwawcjjjj94SEgwcH4aw7c;D;O:B8J27cbaDydwgDaDcjjjj94SEgDcH4aD7c:3F;N8N27axGhwamcdthPdndndnavTmbakawcdtfgrydbgDcuSmeadavaPfydbal2cdtfgsIdbhzcehqinaqhrdnadavaDcdtfydbal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmlkarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbxdkkakawcdtfgrydbgDcuSmbadamal2cdtfgsIdbhzcehqinaqhrdnadaDal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmikarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbkkaramBdbamhDkabaPfaDBdbamcefgmai9hmbkkakcbyd;C:L:cjbH:bjjjbbaoaoyd9GcufBd9GdnaeTmbaiTmbcbhDaehwinawaDBdbawclfhwaiaDcefgD9hmbkcbhDaehwindnaDabydbgrSmbawaearcdtfgrydbBdbaraDBdbkabclfhbawclfhwaiaDcefgD9hmbkkk;:odvuv998Jjjjjbca9Rgocbyd1:G:cjbBdKaocb8Pdj:G:cjb83izaocbydN:G:cjbBdwaocb8Pd:m:G:cjb83ibdnadTmbaicd4hrdnabmbdnalTmbcbhwinaealawcdtfydbar2cdtfhDcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxikkarcdthwcbhDincbhiinaoczfaifgqaeaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaeawfheaDcefgDad9hmbxdkkdnalTmbcbhwinabawcx2fgiaealawcdtfydbar2cdtfgDIdbUdbaiaDIdlUdlaiaDIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxdkkarcdthlcbhwaehDinabawcx2fgiaeawar2cdtfgqIdbUdbaiaqIdlUdlaiaqIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaDalfhDawcefgwad9hmbkkJbbbbaoIdbaoIdzgx:tgkakJbbbb9DEgkaoIdlaoIdCgm:tgPaPak9DEgkaoIdwaoIdKgP:tgsasak9DEhsdnabTmbadTmbJbbbbJbbjZas:vasJbbbb9BEhkinabakabIdbax:tNUdbabclfgoakaoIdbam:tNUdbabcwfgoakaoIdbaP:tNUdbabcxfhbadcufgdmbkkdnavTmbavaPUdwavamUdlavaxUdbkask:WlewudnaeTmbcbhvabhoinaoavBdbaoclfhoaeavcefgv9hmbkkdnaiTmbcbhrinadarcdtfhwcbhDinalawaDcdtgvyd:G:G:cjbcdtfydbcdtfydbhodnalawavfydbcdtfydbgqabaqcdtfgkydbgvSmbinakabavgqcdtfgxydbgvBdbaxhkaqav9hmbkkdnaoabaocdtfgkydbgvSmbinakabavgocdtfgxydbgvBdbaxhkaoav9hmbkkdnaqaoSmbabaqaoaqao0Ecdtfaqaoaqao6EBdbkaDcefgDci9hmbkarcifgrai6mbkkdnaembcbskcbhxindnalaxcdtgvfydbax9hmbaxhodnaxabavfgDydbgvSmbaDhqinaqabavgocdtfgkydbgvBdbakhqaoav9hmbkkaDaoBdbkaxcefgxae9hmbkcbhkabhvcbhoindndnaoalydbgq9hmbdnaoavydbgq9hmbavakBdbakcefhkxdkavabaqcdtfydbBdbxekavabaqcdtfydbBdbkalclfhlavclfhvaeaocefgo9hmbkakk;jiilud99euabcbaecltz:xjjjbhvdnalTmbadhoaihralhwinarcwfIdbhDarclfIdbhqavaoydbcltfgkarIdbakIdbMUdbakaqakIdlMUdlakaDakIdwMUdwakakIdxJbbjZMUdxaoclfhoarcxfhrawcufgwmbkkdnaeTmbavhkaehrinakcxfgoIdbhDaocbBdbakakIdbJbbbbJbbjZaD:vaDJbbbb9BEgDNUdbakclfgoaDaoIdbNUdbakcwfgoaDaoIdbNUdbakczfhkarcufgrmbkkdnalTmbinavadydbcltfgkaicwfIdbakIdw:tgDaDNaiIdbakIdb:tgDaDNaiclfIdbakIdl:tgDaDNMMgDakIdxgqaqaD9DEUdxadclfhdaicxfhialcufglmbkkdnaeTmbavcxfhkinabakIdbUdbakczfhkabclfhbaecufgembkkk:moerudnaoTmbaecd4hzdnavTmbaicd4hHavcdthOcbhAindnaPaAfRbbTmbaAhednaDTmbaDaAcdtfydbhekdnasTmbasaefRbbceGmekdnamaAfRbbcvSmbabaeaz2cdtfgiaraAcx2fgCIdbakNaxIdbMUdbaiaCIdlakNaxIdlMUdlaiaCIdwakNaxIdwMUdwkadaeaH2cdtfhXaqheawhiavhCinaXaeydbcdtgQfaiIdbalaQfIdb:vUdbaeclfheaiclfhiaCcufgCmbkkawaOfhwaAcefgAao9hmbxdkkdnasmbcbheaDhiindnaPaefRbbTmbaehCdnaDTmbaiydbhCkamaefRbbcvSmbabaCaz2cdtfgCarIdbakNaxIdbMUdbaCarclfIdbakNaxIdlMUdlaCarcwfIdbakNaxIdwMUdwkaiclfhiarcxfhraoaecefge9hmbxdkkdnaDTmbindnaPRbbTmbasaDydbgefRbbceGmbamRbbcvSmbabaeaz2cdtfgearIdbakNaxIdbMUdbaearclfIdbakNaxIdlMUdlaearcwfIdbakNaxIdwMUdwkaPcefhPaDclfhDamcefhmarcxfhraocufgombxdkkazcdthicbheindnaPaefRbbTmbasaefRbbceGmbamaefRbbcvSmbabarIdbakNaxIdbMUdbabclfarclfIdbakNaxIdlMUdbabcwfarcwfIdbakNaxIdwMUdbkarcxfhrabaifhbaoaecefge9hmbkkk8MbabaeadaialavcbcbcbcbcbaoarawaDz:bjjjbk8MbabaeadaialavaoarawaDaqakaxamaPz:bjjjbkRbababaeadaialavaoarawaDaqakaxcjjjjdVamz:bjjjbk:vgoque99due99duq998Jjjjjbc;Wb9Rgq8Kjjjjbcbhkaqcxfcbc;Kbz:xjjjb8Aaqcualcx2alc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbgxBdxaqceBd2axaialavcbcbz:ejjjb8AaqcualcdtalcFFFFi0Egmcbyd;y:L:cjbHjjjjbbgiBdzaqcdBd2dndnJFF959eJbbjZawJbbjZawJbbjZ9DE:vawJ9VO:d869DEgw:lJbbb9p9DTmbaw:OhPxekcjjjj94hPkadci9Uhsarco9UhzdndnaombaPcd9imekdnalTmbaPcuf:YhwdnaoTmbcbhvaihHaxhOindndnaoavfRbbceGTmbavcjjjjlVhAxekdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHaOcxfhOalavcefgv9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkadTmbcbhkaehvcbhOinakaiavclfydbcdtfydbgHaiavcwfydbcdtfydbgA9haiavydbcdtfydbgXaH9haXaA9hGGfhkavcxfhvaOcifgOad6mbkkarci9UhQdndnaz:Z:rJbbbZMgw:lJbbb9p9DTmbaw:Ohvxekcjjjj94hvkaQ:ZhLcbhKc:bwhzdninakaQ9pmeazaP9Rcd9imeavazcufgOavaO9iEaPcefavaP9kEhYdnalTmbaYcuf:YhwdnaoTmbcbhOaihHaxhvindndnaoaOfRbbceGTmbaOcjjjjlVhAxekdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHavcxfhvalaOcefgO9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkcbhOdnadTmbaehvcbhHinaOaiavclfydbcdtfydbgAaiavcwfydbcdtfydbgX9haiavydbcdtfydbgraA9haraX9hGGfhOavcxfhvaHcifgHad6mbkkdnas:ZgCaL:taY:Ygwaz:Y:tg8ANak:ZgEaO:Zg3:tNaEaL:tawaP:Y:tg5Na3aC:tNMg8EJbbbb9BmbaCaE:ta5a8Aa3aL:tNNNa8E:vawMhwkdndnaOaQ0mbaOhkaYhPxekaOhsaYhzkdndnaKcl0mbdnawJbbbZMgw:lJbbb9p9DTmbaw:Ohvxdkcjjjj94hvxekaPazfcd9ThvkaKcefgKcs9hmbkkdndndnakmbJbbjZhwcbhOcdhvaDmexdkalcd4alfhHcehOinaOgvcethOavaH6mbkaqcuavcdtavcFFFFi0Ecbyd;y:L:cjbHjjjjbbgYBdCaqciBd2aqamcbyd;y:L:cjbHjjjjbbgzBdKaqclBd2dnalTmbaPcuf:YhwdnaoTmbcbhOaihAaxhHindndnaoaOfRbbceGTmbaOcjjjjlVhXxekdndnaHclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqthXdndnaHcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarVhXdndnaHIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarcCtVhXkaAaXBdbaAclfhAaHcxfhHalaOcefgO9hmbxdkkaxhOaihHalhAindndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcCthXdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkarcqtaXVhXdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaHaXarVBdbaOcxfhOaHclfhHaAcufgAmbkkaqcuaYavazaialz:mjjjbgXc8S2gvaXc;D;O;f8U0Ecbyd;y:L:cjbHjjjjbbgiBd3aqcvBd2aicbavz:xjjjbhOdnadTmbcbhraehiinaxaiclfydbgocx2fgvIdbaxaiydbgPcx2fgHIdbg3:tgCaxaicwfydbgYcx2fgAIdlaHIdlg8A:tgwNavIdla8A:tgEaAIdba3:tg8EN:tgLaLNaEaAIdwaHIdwg5:tg8FNavIdwa5:tgEawN:tgwawNaEa8ENaCa8FN:tgCaCNMMg8E:rhEJbbnnJbbjZazaPcdtfydbgvazaocdtfydbgASavazaYcdtfydbgoSGgHEh8Fdna8EJbbbb9ETmbaLaE:vhLaCaE:vhCawaE:vhwkaOavc8S2fgvavIdbawa8FaE:rNgEawNNg8FMUdbavaCaEaCNgaNghavIdlMUdlavaLaEaLNg8ENggavIdwMUdwavawaaNgaavIdxMUdxava8EawNg8JavIdzMUdzavaCa8ENg8EavIdCMUdCavawaEaLa5Nawa3Na8AaCNMM:mg8ANg3NgwavIdKMUdKavaCa3NgCavId3MUd3avaLa3NgLavIdaMUdaava3a8ANg3avId8KMUd8KavaEavIdyMUdydnaHmbaOaAc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdyaOaoc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdykaicxfhiarcifgrad6mbkkcbhAaqcuaXcdtgvaXcFFFFi0Egicbyd;y:L:cjbHjjjjbbgHBdaaqcoBd2aqaicbyd;y:L:cjbHjjjjbbgiBd8KaqcrBd2aHcFeavz:xjjjbhPdnalTmbazhHinJbbbbJbbjZaOaHydbgrc8S2fgvIdygw:vawJbbbb9BEavIdwaxcwfIdbgwNavIdzaxIdbgCNavIdaMgLaLMMawNavIdlaxclfIdbgLNavIdCawNavId3MgwawMMaLNavIdbaCNavIdxaLNavIdKMgwawMMaCNavId8KMMM:lNhwdndnaParcdtgvfgrydbcuSmbaiavfIdbaw9ETmekaraABdbaiavfawUdbkaHclfhHaxcxfhxalaAcefgA9hmbkkdndnaXmbJbbbbhwxekJbbbbhwinaiIdbgCawawaC9DEhwaiclfhiaXcufgXmbkaw:rhwkakcd4akfhOcehiinaigvcethiavaO6mbkcbhOaqcuavcdtgiavcFFFFi0Ecbyd;y:L:cjbHjjjjbbgHBdyaHcFeaiz:xjjjbhXdnadTmbavcufhrcbhkcbhxindnazaeaxcdtfgvydbcdtfydbgiazavclfydbcdtfydbgOSmbaiazavcwfydbcdtfydbgvSmbaOavSmbaPavcdtfydbhAdndnaPaOcdtfydbgvaPaicdtfydbgi9pmbavaA9pmbaAhlaihoavhAxekdnaAai9pmbaAav9pmbaihlavhoxekavhlaAhoaihAkabakcx2fgvaABdbavcwfaoBdbavclfalBdbdnaXaoc:3F;N8N2alc:F:b:DD27aAc;D;O:B8J27arGgOcdtfgvydbgicuSmbcehHinaHhvdnabaicx2fgiydbaA9hmbaiydlal9hmbaiydwaoSmikavcefhHaXaOavfarGgOcdtfgvydbgicu9hmbkkavakBdbakcefhkkaxcifgxad6mbkakci2hOkcwhvaDTmekaDawUdbkavcdthvaqcxfc98fhiinaiavfydbcbyd;C:L:cjbH:bjjjbbavc98fgvmbkaqc;Wbf8KjjjjbaOk:0iewuabcFeaecdtz:xjjjbhbdnalmbcbskaecufhvdndnaiTmbcbhocbhrindndndnabaiarcdtgwfydbgDcm4aD7c:v;t;h;Ev2gecs4ae7avGgqcdtfgkydbgxcuSmbceheinaiaxcdtgxfydbaDSmdaqaefhxaecefheabaxavGgqcdtfgkydbgxcu9hmbkkakarBdbaoheaocefhoxekadaxfydbhekadawfaeBdbarcefgral9hmbxdkkcbhocbhDindnabaDcm4aD7c:v;t;h;Ev2gecs4ae7avGgqcdtfgkydbgxcuSmbaxaDSmbceheinabaqaefavGgqcdtfgkydbgxcuSmeaecefheaxaD9hmbkkdndnaxcu9hmbakaDBdbaoheaocefhoxekadaxcdtfydbhekadaDcdtfaeBdbaDcefgDal9hmbkkaok:3ldrue9:8Jjjjjbc;Wb9Rgr8Kjjjjbcbhwarcxfcbc;Kbz:xjjjb8AdnabaeSmbabaeadcdtz:wjjjb8AkarcualcdtalcFFFFi0EgDcbyd;y:L:cjbHjjjjbbgqBdxarceBd2aqcbaialavcbarcxfz:djjjbcualcx2alc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbhkarcxfaryd2gxcdtfakBdbaraxcefgmBd2akaialavcbcbz:ejjjb8AarcxfamcdtfaDcbyd;y:L:cjbHjjjjbbgiBdbaraxcdfgvBd2arcxfavcdtfcuaialaeadaqz:fjjjbgecltaecjjjjiGEcbyd;y:L:cjbHjjjjbbgqBdbaqaeaiakalz:gjjjbaxcifhkdnadTmbaoaoNhocbhwabhlcbheindnaqaialydbgvcdtfydbcdtfIdbao9ETmbalclf8PdbhPabawcdtfgDavBdbaDclfaP83dbawcifhwkalcxfhlaecifgead6mbkkdnakTmbaxcdtarcxffcwfhlinalydbcbyd;C:L:cjbH:bjjjbbalc98fhlakcufgkmbkkarc;Wbf8Kjjjjbawk;lOoDud99oue99vuv998Jjjjjbc;Wb9Rgw8KjjjjbdndnarmbcbhDxekawcxfcbc;Kbz:xjjjb8Aawcuadcx2adc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbgqBdxawceBd2aqaeadaicbcbz:ejjjb8AawcuadcdtadcFFFFi0Egkcbyd;y:L:cjbHjjjjbbgxBdzawcdBd2adcd4adfhecehiinaigmcethiamae6mbkcbhPawcuamcdtgsamcFFFFi0Ecbyd;y:L:cjbHjjjjbbgzBdCawciBd2dndnar:ZgH:rJbbbZMgO:lJbbb9p9DTmbaO:Ohixekcjjjj94hikamcufhAc:bwhCcbhXadhQcbhLinaiaCcufgeaiae9iEaPcefaiaP9kEhDdndnadTmbaDcuf:YhOaqhiaxheadhKindndnaiIdbaONJbbbZMgY:lJbbb9p9DTmbaY:Oh8Axekcjjjj94h8Aka8AcCth8AdndnaiclfIdbaONJbbbZMgY:lJbbb9p9DTmbaY:OhExekcjjjj94hEkaEcqta8AVh8AdndnaicwfIdbaONJbbbZMgY:lJbbb9p9DTmbaY:OhExekcjjjj94hEkaea8AaEVBdbaicxfhiaeclfheaKcufgKmbkazcFeasz:xjjjbh3cbh5cbh8Eindna3axa8Ecdtfydbg8Acm4a8A7c:v;t;h;Ev2gics4ai7aAGgKcdtfgEydbgecuSmbaea8ASmbcehiina3aKaifaAGgKcdtfgEydbgecuSmeaicefhiaea8A9hmbkkaEa8ABdba5aecuSfh5a8Ecefg8Ead9hmbxdkkazcFeasz:xjjjb8Acbh5kdnaQ:ZgYaH:taD:YgOaC:Y:tg8FNaX:Zgaa5:Zgh:tNaaaH:taOaP:Y:tggNahaY:tNMg8JJbbbb9BmbaYaa:taga8FahaH:tNNNa8J:vaOMhOkaPaDa5ar0geEhPaXa5aeEhXdna5arSmbaDaCaeEgCaP9Rcd9imbdndnaLcl0mbdnaOJbbbZMgO:lJbbb9p9DTmbaO:Ohixdkcjjjj94hixekaPaCfcd9Thika5aQaeEhQaLcefgLcs9hmekkdndnaXmbcihicbhDxekawakcbyd;y:L:cjbHjjjjbbg8ABdKawclBd2aPcuf:YhYdnadTmbaqhiaxheadhKindndnaiIdbaYNJbbbZMgO:lJbbb9p9DTmbaO:OhExekcjjjj94hEkaEcCthEdndnaiclfIdbaYNJbbbZMgO:lJbbb9p9DTmbaO:Oh3xekcjjjj94h3ka3cqtaEVhEdndnaicwfIdbaYNJbbbZMgO:lJbbb9p9DTmbaO:Oh3xekcjjjj94h3kaeaEa3VBdbaicxfhiaeclfheaKcufgKmbkkawcuazama8Aaxadz:mjjjbgDc32giaDc;j:KM;jb0Ecbyd;y:L:cjbHjjjjbbgeBd3awcvBd2aecbaiz:xjjjbh3avcd4hxdnadTmbdnalTmbaxcdth8Ea8AhEaqhealhKadhAina3aEydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaKIdbaiIdxMUdxaiaKclfIdbaiIdzMUdzaiaKcwfIdbaiIdCMUdCaiaiIdKJbbjZMUdKaEclfhEaecxfheaKa8EfhKaAcufgAmbxdkka8AhKaqheadhEina3aKydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaiIdxJbbbbMUdxaiaiIdzJbbbbMUdzaiaiIdCJbbbbMUdCaiaiIdKJbbjZMUdKaKclfhKaecxfheaEcufgEmbkkdnaDTmba3hiaDheinaiaiIdbJbbbbJbbjZaicKfIdbgO:vaOJbbbb9BEgONUdbaiclfgKaOaKIdbNUdbaicwfgKaOaKIdbNUdbaicxfgKaOaKIdbNUdbaiczfgKaOaKIdbNUdbaicCfgKaOaKIdbNUdbaic3fhiaecufgembkkcbhEawcuaDcdtgCaDcFFFFi0Egicbyd;y:L:cjbHjjjjbbgeBdaawcoBd2awaicbyd;y:L:cjbHjjjjbbg8EBd8KaecFeaCz:xjjjbh5dnadTmbaoJbbjZJbbjZaY:vaPceSENgOaONhYaxcdthxalheinaYaecN:H:cjbalEgKIdwa3a8AydbgAc32fgiIdC:tgOaONaKIdbaiIdx:tgOaONaKIdlaiIdz:tgOaONMMNaqcwfIdbaiIdw:tgOaONaqIdbaiIdb:tgOaONaqclfIdbaiIdl:tgOaONMMMhOdndna5aAcdtgifgKydbcuSmba8EaifIdbaO9ETmekaKaEBdba8EaifaOUdbka8Aclfh8AaqcxfhqaeaxfheadaEcefgE9hmbkkaba5aCz:wjjjb8Acrhikaicdthiawcxfc98fheinaeaifydbcbyd;C:L:cjbH:bjjjbbaic98fgimbkkawc;Wbf8KjjjjbaDk:Pdidui99ducbhi8Jjjjjbca9Rglcbyd1:G:cjbBdKalcb8Pdj:G:cjb83izalcbydN:G:cjbBdwalcb8Pd:m:G:cjb83ibdndnaembJbbjFhvJbbjFhoJbbjFhrxekadcd4cdthwincbhdinalczfadfgDabadfIdbgvaDIdbgoaoav9EEUdbaladfgDavaDIdbgoaoav9DEUdbadclfgdcx9hmbkabawfhbaicefgiae9hmbkalIdwalIdK:thralIdlalIdC:thoalIdbalIdz:thvkJbbbbavavJbbbb9DEgvaoaoav9DEgvararav9DEk:H8Modui99lud99Aus998Jjjjjbcji9RgD8KjjjjbcbhqaDcxfcbc;Kbz:xjjjb8AaDcbBdwaD9cb83ibaDcbyd;i:L:cjbBd1eaDcb8Pd;a:L:cjb83ijeaDcbyd;u:L:cjbBd94aDcb8Pd;m:L:cjb83i9WdndnavmbJbbjFhkJbbjFhxJbbjFhmxekaocd4cdthPalhsincbhzinaDcjefazfgHasazfIdbgkaHIdbgxaxak9EEUdbaDc;WbfazfgHakaHIdbgxaxak9DEUdbazclfgzcx9hmbkasaPfhsaqcefgqav9hmbkaDId94aDId1e:thmaDIdtaDId:ee:thxaDId9WaDIdje:thkkJbbbbhOdnar:YgAJq;x8J88MaA:vJbbbbakakJbbbb9DEgkaxaxak9DEgkamamak9DENgxJbbbb9Bmbarc9:f:Yax:vhOkaDcCfhCaDcxfcxfhXcbhzinaDazfaDcjefazfIdbgkaxaDc;WbfazfIdbak:t:tJbbb:;NMUdbazclfgzcx9hmbkcbhQaDarar2gLar2gzcbyd;y:L:cjbHjjjjbbgHBdxaDceBd2aHcbazz:xjjjbgKcbcbadaialaoaraOaDawz:rjjjbcdhYaDcuaLcdtaLcFFFFi0Eg8Acbyd;y:L:cjbHjjjjbbgEBdzaDcdBd2aDcjefcbarz:xjjjb8Acbh3dnaLTmbdnarcb9kmbaKhzaEhHaLhsincbh3aHcbcuazaDcjefarz:AjjjbEBdbazarfhzaHclfhHascufgsmbxdkkaKhPcbh3cbhvindndnaKavar2faDcjefarz:AjjjbTmbcbhHaPhzarhsinazaHazRbbgqfgHcbaqE86bbazcefhzascufgsmbkaEavcdtfa3BdbaHa3fh3xekaEavcdtfcuBdbkaParfhPavcefgvaL9hmbkkdnabTmbaDcua3cotgza3cFFF8F0Ecbyd;y:L:cjbHjjjjbbgQBdCcihYaDciBd2aQcbazz:xjjjb8AaXhCkdnawceGmbaCa8Acbyd;y:L:cjbHjjjjbbg5BdbaDaYcefgzBd2aDcxfazcdtfaLcbyd;y:L:cjbHjjjjbbgzBdbaDaYcdfgYBd2azcbaLz:xjjjbh8EarcufhXdnarci9imbarc9:fhCararcef2aKfcefh8Aceh8Fina8Far2hPa8AhvcehqindnaEaqaPfcdtfydbcuSmbavhzaChHinazazRbbgscuasE86bbazcefhzaHcufgHmbkkavarfhvaqcefgqaX9hmbka8AaLfh8Aa8Fcefg8FaX9hmbkkarce9imbcbh8Acbhqcbhvina8EaqfhscbhzindnasazfgHRbbmbaHce86bba5a8AcdtfaqazfBdba8Acefh8Akarazcefgz9hmbkaqarfhqavcefgvar9hmbka8ATmbaKcefhaaKc9:fhharc9:fhgarci9ih8Jina8Ea5a8Acufg8Acdtfydbgvfcb86bbavar2hPdna8JmbaEavcdtfydbcuSmbaKaPfhHaghqindnaHcefgzRbbgscFe9hmbaHRbbmbcbhskazas86bbazhHaqcufgqmbkaharavcef2fhzaXhsindnazRbbgHcFe9hmbazcefRbbmbcbhHkazaH86bbazcufhzascufgsce9kmbkkaaaPfh8Kavavar9Ug8Lar29Rh8FcbhCindnaCceScuaCEa8Ffgzce9imbazaX9ombcuaCciSaCcdSEa8LfgHce9imbaHaX9ombaEaHar2azfg8McdtfydbcuSmba8Jmbaaa8Mar2fhzcbhqa8KhsaghvinazazRbbgHcbaHaHcFeSEasRbbEgP86bbascefhsazcefhzaPaH7aqVhqavcufgvmbkaqcFeGTmba8Ea8MfgzRbbmbazce86bba5a8Acdtfa8MBdba8Acefh8AkaCcefgCcl9hmbka8AmbkkdnaQTmbaKaEaQadaialaoaraOaDawz:rjjjba3TmbJbbjZaO:vhkawcjjjjlGhPdnawcdGTmbJbbnnaOaON:vh8NakJbbbZNhyaQhzinazczfgsIdbg8PazcCfIdbgx:vhmazcxfgqIdbgIax:vhAazcwfgvIdbg8Rax:vh8SakazydbgHcFrG:ZNhRakaHcq4cFrG:ZNh8UakaHcC4cFrG:ZNh8VdnaxJ:p;c;188Ng8WazcKfIdbMg8X:laxJ:983:g81Ngx9ETmba8Wazc3fIdbMazc8KfIdbg8Ya8Ya8X:vg8YN:tg8Z:lax9ETmba8WazcafIdbMazcyfIdbg8Wa8Wa8X:vg80N:tazc8SfIdba8Wa8YN:tg8Wa8Wa8Z:vg8WN:tg81:lax9ETmba8PJ:p;c;188NazcUfIdb:ta80a8RJ:p;c;188Nazc8WfIdb:tg8PN:ta8WaIJ:p;c;188Nazc80fIdb:ta8Ya8PN:tgIN:ta81:vgxam:tg8Ra8RNa8Pa8X:va8YaIa8Z:va8WaxN:tg8XN:ta80axN:tg8Wa8S:tg8Ya8YNa8XaA:tg8Ya8YNMMa8N9DTmbaxaRaxaR9EEgxakaRMgmaxam9DEhma8Xa8Ua8Xa8U9EEgxaka8UMgAaxaA9DEhAa8Wa8Va8Wa8V9EEgxaka8VMg8Saxa8S9DEh8SkdnaPTmbayaRMhmaya8UMhAaya8VMh8SkasamUdbaqaAUdbava8SUdbazc;abfhza3cufg3mbxdkkdnaPTmbakJbbbZNhxaQhzinazczfaxakazydbgHcFrG:ZNMUdbazcxfaxakaHcq4cFrG:ZNMUdbazcwfaxakaHcC4cFrG:ZNMUdbazc;abfhza3cufg3mbxdkkaQcCfhzinazc98fgHaHIdbazIdbgk:vUdbazc94fgHaHIdbak:vUdbazctfgHaHIdbak:vUdbazc;abfhza3cufg3mbkkcbhsdndnarcd9imbarcufh3aEarcdtfhadnabmbaKcefg8Mararcefgz2fh8JaKazfhba8MaLfh8Ecbhscbh8Kina8Kar2h8La8Mheabh8Aa8Eh8Fa8Jh5cbhXindnaEaXa8LfgqcdtgzfgHclfydbaHydbGaaazfgzydbGazclfydbGcuSmbclcbaKaqar2fgzarfRbbEazRbbcb9hVczcbazaLfgzRbbEVc;abcbazarfRbbEVhPaehza8AhHa8Fhqa5hva3hQindnaPclcbaHRbbEazRbbcb9hVczcbaqRbbEVc;abcbavRbbEVgPcetVgCTmbaCcFeSmbasaCRb;W;p:cjbfhskazcefhzaHcefhHaqcefhqavcefhvaQcufgQmbkkaearfhea8Aarfh8Aa8Farfh8Fa5arfh5aXcefgXa39hmbka8MaLfh8MabaLfhba8EaLfh8Ea8JaLfh8Ja8Kcefg8Ka39hmbxdkkJbbjZaO:vgkakJk;x8J88NNh8RawcdGh8EaDIdwhkaDIdlhxaDIdbhmcbhscbhPinaPar2h8KcbhvindnaEava8KfgqcdtgzfgHclfydbaHydbGaaazfgzydbGazclfydbGcuSmbcbh8AclcbaKaqar2fgYarfRbbEaYRbbcb9hVczcbaYaLfg8JRbbEVc;abcba8JarfRbbEVh8Lindna8LclcbaYa8Ag8Mcefg8AfgzarfRbbEazRbbcb9hVczcba8Ja8AfgzRbbEVc;abcbazarfRbbEVg8LcetVgCTmbaCcFeSmbcbhqdndndnaCRb;W;n:cjbcufPdebdka8ETmeaCcC2gz8Ve;W:L:cjbcltaz8Ve;Y:L:cjbcsGVh8FaKa8Mfh5cxhzaDcjefhHinaHaQaEa8Faz4gqce4ceGavfaqcd4ceGaPfar2fgXcdtfydbcotfa5aqceGfaXar2fRbbcotfcnfBdbaHclfhHazc98fgzc989hmbkaDydjegzIdyaDyd:megHIdyMaDyd:eegqIdyaDyd1egXIdyMMg8XaqIdwaXIdwMJbbbZNgANazIdUaHIdUMaqIdUaXIdUMMg8WMg8Sa8SMazIdaaHIdaMaqIdaaXIdaMMg8YaqIdzaXIdzMJbbbZNg8SNMa8SNazId8SaHId8SMaqId8SaXId8SMMgRa8SNazId80aHId80MaqId80aXId80MMg8UMg8Sa8SMazId3aHId3MaqId3aXId3MMg8VaqIdxaXIdxMJbbbZNg8SNMa8SNazId8KaHId8KMaqId8KaXId8KMMg8Za8SNazId8WaHId8WMaqId8WaXId8WMMg80Mg8Sa8SMazIdKaHIdKMaqIdKaXIdKMMgyaANMaANazId88aHId88MaqId88aXId88MMg8PMMM:lgIa8RazIdCaHIdCMaqIdCaXIdCMMN9Ea8XazIdwaHIdwMJbbbZNgANa8WMg8Sa8SMa8YazIdzaHIdzMJbbbZNg8SNMa8SNaRa8SNa8UMg8Sa8SMa8VazIdxaHIdxMJbbbZNg8SNMa8SNa8Za8SNa80Mg8Sa8SMayaANMaANa8PMMM:laIJ;d;1UZN9DGhqxekaKa8Mfh8FcbhzcrhHindnaCaz4ceGTmba8FazceGfazce4ceGavfazcd4aPfar2fgqar2fRbbgXcFeSmbaQaEaqcdtfydbcotfaXcotfc9efRbbaH4ceGTmbcbhqxdkaHcufhHcehqazcefgzcw9hmbkkaCcC2aqcq2fgH8Ve;W:L:cjbgzTmbaHc;Y:L:cjbfhqaKa8MfhCabasc8K2fhHindnasae9pmbaHaQaEazcD4ceGavfazcq4ceGaPfar2fgXcdtfydbcotfaCazcw4ceGfaXar2fRbbcotfgXc9ifIdbamMUdbaHclfaXc9mfIdbaxMUdbaHcwfaXc9qfIdbakMUdbaHcxfamaQaEazcv4ceGavfazco4ceGaPfar2fgXcdtfydbcotfaCazcl4ceGfaXar2fRbbcotfgXc9ifIdbMUdbaHczfaxaXc9mfIdbMUdbaHcCfakaXc9qfIdbMUdbaHcKfamaQaEazce4ceGavfazcd4ceGaPfar2fgXcdtfydbcotfaCazceGfaXar2fRbbcotfgzc9ifIdbMUdbaHc3faxazc9mfIdbMUdbaHcafakazc9qfIdbMUdbkaHc8KfhHascefhsaq8Vebhzaqcdfhqazmbkka8Aa39hmbkkavcefgva39hmbkaPcefgPa39hmbkaDyd2gYTmekaYcdtaDcxffc98fhzinazydbcbyd;C:L:cjbH:bjjjbbazc98fhzaYcufgYmbkkaDcjif8Kjjjjbask;Kxmiue99due99euz99eui99eud99dud99oudnalTmbaocd4hkaqcdGhxarc99fhqarcethmawawMhPcbhsindndnawavaiascdtfgoclfydbak2cdtfgzIdwgHavaoydbak2cdtfgOIdwgA:tgCaCNazIdbgXaOIdbgQ:tgLaLNazIdlgKaOIdlgY:tg8Aa8ANMMgEavaocwfydbak2cdtfgoIdwg3aA:tg5a5NaoIdbg8EaQ:tg8Fa8FNaoIdlgaaY:tghahNMMggaEag9EEgEa3aH:tgHaHNa8EaX:tgHaHNaaaK:tgHaHNMMgHaEaH9EE:rNgHaHMgH:lJbbb9p9DTmbaH:Ohoxekcjjjj94hokdnaLahNa8Aa8FN:tgHaHNa8Aa5NaCahN:tgXaXNaCa8FNaLa5N:tgKaKNMMg3Jbbbb9BmbJbbjZhEdnaoceaoce9kEgoamaoam9iEg8Jcd9imbJbbjZa8J:Z:vhEkarcb9imbaAaDIdw:th8KaYaDIdl:th8LaQaDIdb:th8Ma8Jcba8Jcb9kEh8NdnadTmbaHJbbjZa3:rgA:vgQNg3aAa8Jcefa8Jcdf2:Y:vgANh8EaKaQNgKaANhyaXaQNgXaXaANNh8PcbhIina8Jcba8Jcb9kEcefh8RaEaI:ZNgQaCNa8KMhgaQa8ANa8LMh8SaQaLNa8MMhRcbhzindndnaPaEaz:ZNgQahNa8SMgYNgH:lJbbb9p9DTmbaH:OhOxekcjjjj94hOkaOce91goaqaoaq6Eh8UdndnaPaQa5NagMgHNga:lJbbb9p9DTmbaa:Oh8Vxekcjjjj94h8Vka8Ua8Vce91goaqaoaq6Eg8Wcefar2fcefgoar2h8XdndnaPaQa8FNaRMgQNga:lJbbb9p9DTmbaa:Oh8Yxekcjjjj94h8Ykadaeaocdtfydbcotfaba8Yce91goaqaoaq6Eg8Zfa8XfcefRbbcotfgocnfa8Ucqta8ZcCtVa8WVBdbaoc9efg8Ua8URbbcea8YceGaOcetcdGVa8VcdtclGVtV86bbaoc9ifgOaQaANaOIdbMUdbaoc9mfgOaYaANaOIdbMUdbaoc9qfgOaHaANaOIdbMUdbaoc9ufgOaAaOIdbMUdbdnaxTmbaoc9yfgOa8PaOIdbMUdbaoc9CfgOaKayNaOIdbMUdbaoc9GfgOa3a8ENaOIdbMUdbaoc9KfgOaXayNaOIdbMUdbaoc9OfgOaXa8ENaOIdbMUdbaoc2fgOaKa8ENaOIdbMUdbaoc9WfgOaXaAa3aHNaXaQNaKaYNMMgY:mNgQNaOIdbMUdbaoctfgOaKaQNaOIdbMUdbaoc94fgOa3aQNaOIdbMUdbaoc98fgoaoIdbaYaQN:tUdbka8Razcefgz9hmbka8Jcufh8JaIa8NShoaIcefhIaoTmbxdkkcbh8Vina8Jcba8Jcb9kEcefh8UaEa8V:ZNgAaCNa8KMhYaAa8ANa8LMhHaAaLNa8MMhXcbhoindndnaPaEao:ZNgAahNaHMNgQ:lJbbb9p9DTmbaQ:Ohzxekcjjjj94hzkazce91gzaqazaq6EhzdndnaPaAa5NaYMNgQ:lJbbb9p9DTmbaQ:OhOxekcjjjj94hOkazaOce91gOaqaOaq6Ecefar2fcefar2hzdndnaPaAa8FNaXMNgA:lJbbb9p9DTmbaA:OhOxekcjjjj94hOkabaOce91gOaqaOaq6Efazfcefce86bba8Uaocefgo9hmbka8Jcufh8Ja8Va8NShoa8Vcefh8VaoTmbkkascifgsal6mbkkk:Nvezu8Jjjjjbcjd9Rgb8Kjjjjbcbheabcbcjdz:xjjjbhdc:W:H:cjbhbinabRbbgicC2glabcqf8Veb87e;4:L:cjbalabcdfgv8Peb83e;W:L:cjbaiabcefRbb86b;W;n:cjbadaifce86bbalavabcxfceaetc:F:d;avGEgi8Peb83e;6:L:cjbalai8Vew87e:c:M:cjbabcQfhbaecefgecK9hmbkcbhoinc;Y:L:cjbhrcbhvindnadavfgwRbbce9hmbavcC2c;W:L:cjbfhDcbhbcehqavc;W;n:cjbfhkinabcitc:G:H:cjbfhlcbhbcbheinaeavab4ceGalabfRbbtVheabcefgbcw9hmbkdnadaecFeGgxfgmRbbmbaxcC2c;W:L:cjbfhPcbhbcehsindnaDabcq2gif8VebgbTmbaraifheaPaifhiinaialabcl4csGfRbbcltalabcw4csGfRbbcwtValabcsGfRbbV87ebaicdfhiae8VebhbaecdfheabmbkkcehbasceGhecbhsaembkamce86bbaxakRbb86b;W;n:cjbkcehbaqceGhlcbhqalmbkawcd86bbkarcCfhravcefgvcjd9hmbkaocefgoci9hmbkcbhic;W:L:cjbhvincuhlavhbinalcefhlab8Vebheabcdfhbaembkaial86b;W;p:cjbavcCfhvaicefgicjd9hmbkadcjdf8Kjjjjbk9DeeuabcFeaicdtz:xjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk;Bidqui998Jjjjjbc;Wb9Rgl8Kjjjjbalcxfcbc;Kbz:xjjjb8Aadcd4adfhvcehoinaogrcethoarav6mbkalcuarcdtgoarcFFFFi0Ecbyd;y:L:cjbHjjjjbbgvBdxavcFeaoz:xjjjbhwdnadTmbaicd4hDarcufhqcbhkindndnawcbaeakaD2cdtfgrydlgiaicjjjj94SEgocH4ao7c:F:b:DD2cbarydbgxaxcjjjj94SEgocH4ao7c;D;O:B8J27cbarydwgmamcjjjj94SEgrcH4ar7c:3F;N8N27aqGgvcdtfgrydbgocuSmbam::hPai::hsax::hzcehiinaihrdnaeaoaD2cdtfgiIdbaz9CmbaiIdlas9CmbaiIdwaP9BmikarcefhiawavarfaqGgvcdtfgrydbgocu9hmbkkarakBdbakhokabakcdtfaoBdbakcefgkad9hmbkkalydxcbyd;C:L:cjbH:bjjjbbalc;Wbf8Kjjjjbk9teiucbcbyd;G:L:cjbgeabcifc98GfgbBd;G:L:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;G:L:cjbgeabcrfc94GfgbBd;G:L:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd;G:L:cjbge9Rcifc98GaefgbBd;G:L:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akk6eiucbhidnadTmbdninabRbbglaeRbbgv9hmeaecefheabcefhbadcufgdmbxdkkalav9Rhikaikk;0vdbcj:Gdk;yvFFuuFFuuFFuuFFuFFFuFFFuFbbbbbbbbebbbdbbbbbbbebbbebbbdbbbbbbbbbbbeeeeeebebbeebbebbebbbeeebbbbebbbbbbbbbbbbbbbbbbbeeeeeeebebbbeeebbeebbbbbebbbbbebebbbbbbbbbbbbbbbdiorbelvlbodveribbbbbbbbbbbbbbbbbbbbbbebbbbbbbbbbbbbbbbbbbbbibbbbbbbbbbbbbbbbbbbbbobbbbbbbbbbbbbbbbbbbbbrbaebbbbbbbbbbbbbbbbbbsd8We8YbbbbbbbhiaebbbbbbQe8Ke9cebbbbbbbbbbbbbbbbLb8KebbbbbbbbbbbbbbbbbbKbbbbbbbbbbbbbbbbbbbbbYeJbilbbbbbbbbbbbbbbbbEe80e8WlbbbbbbzlAbbbbbbb5eJdnibbbbbbai8Kbbbbbbb8Ee9ce8Ylcibbbb8Yebbbbbbbb8FdOlAdbbbbbb80e8Ylbbbbbb88eTi8KiJv8Jlbbbbbbbbbbbb89e9td8Kv9qibbbbndlvaibbbbZd8Li8KvbbbbbbJdTibbbbbb9Pe81b9GvoiBvbbbbbbbbbbbb9Re9JbvoWibbbbvibbbbbbbb9VeWi9Gvbbbbbb8WvBbbbbbbb9:b9ceBvbbbbbbbbbbbbbbbbubWibbbbbbbbbbbbbbbbbb;Wd9hvSrbbbbbbWl9NvbbbbbbFbbbbbbbbbbbbbbbbbbbbbFFuuFFuuFFuuFFuFFFuFFFuFbc;y:Ldkxebbbdbbb;W:Obb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,a=WebAssembly.instantiate(n(u),{}).then(function(f){t=f.instance,t.exports.__wasm_call_ctors()});function n(f){for(var v=new Uint8Array(f.length),S=0;S<f.length;++S){var I=f.charCodeAt(S);v[S]=I>96?I-97:I>64?I-39:I+4}for(var N=0,S=0;S<f.length;++S)v[N++]=v[S]<60?e[v[S]]:(v[S]-60)*64+v[++S];return v.buffer.slice(0,N)}function r(f){if(!f)throw new Error("Assertion failed")}function s(f){return new Uint8Array(f.buffer,f.byteOffset,f.byteLength)}function c(f,v,S,I){var N=t.exports.sbrk,O=N(S*4),X=N(S*I*4),Y=new Uint8Array(t.exports.memory.buffer);Y.set(s(v),X),f(O,X,S,I*4),Y=new Uint8Array(t.exports.memory.buffer);var le=new Uint32Array(S);return new Uint8Array(le.buffer).set(Y.subarray(O,O+S*4)),N(O-N(0)),le}function l(f,v,S){var I=t.exports.sbrk,N=I(v.length*4),O=I(S*4),X=new Uint8Array(t.exports.memory.buffer),Y=s(v);X.set(Y,N);var le=f(O,N,v.length,S);X=new Uint8Array(t.exports.memory.buffer);var te=new Uint32Array(S);new Uint8Array(te.buffer).set(X.subarray(O,O+S*4)),I(N-I(0));for(var Q=0;Q<v.length;++Q)v[Q]=te[v[Q]];return[te,le]}function h(f){for(var v=0,S=0;S<f.length;++S){var I=f[S];v=v<I?I:v}return v}function p(f,v,S,I,N,O,X,Y,le){var te=t.exports.sbrk,Q=te(4),ge=te(S*4),ie=te(N*O),W=te(S*4),Me=new Uint8Array(t.exports.memory.buffer);Me.set(s(I),ie),Me.set(s(v),W);var Te=f(ge,W,S,ie,N,O,X,Y,le,Q);Me=new Uint8Array(t.exports.memory.buffer);var Ee=new Uint32Array(Te);s(Ee).set(Me.subarray(ge,ge+Te*4));var Qe=new Float32Array(1);return s(Qe).set(Me.subarray(Q,Q+4)),te(Q-te(0)),[Ee,Qe[0]]}function M(f,v,S,I,N,O,X,Y,le,te,Q,ge,ie){var W=t.exports.sbrk,Me=W(4),Te=W(S*4),Ee=W(N*O),Qe=W(N*Y),se=W(le.length*4),Ue=W(S*4),_e=te?W(N):0,je=new Uint8Array(t.exports.memory.buffer);je.set(s(I),Ee),je.set(s(X),Qe),je.set(s(le),se),je.set(s(v),Ue),te&&je.set(s(te),_e);var kt=f(Te,Ue,S,Ee,N,O,Qe,Y,se,le.length,_e,Q,ge,ie,Me);je=new Uint8Array(t.exports.memory.buffer);var wt=new Uint32Array(kt);s(wt).set(je.subarray(Te,Te+kt*4));var Oe=new Float32Array(1);return s(Oe).set(je.subarray(Me,Me+4)),W(Me-W(0)),[wt,Oe[0]]}function y(f,v,S,I,N,O,X,Y,le,te,Q,ge,ie){var W=t.exports.sbrk,Me=W(4),Te=W(N*O),Ee=W(N*Y),Qe=W(le.length*4),se=W(S*4),Ue=te?W(N):0,_e=new Uint8Array(t.exports.memory.buffer);_e.set(s(I),Te),_e.set(s(X),Ee),_e.set(s(le),Qe),_e.set(s(v),se),te&&_e.set(s(te),Ue);var je=f(se,S,Te,N,O,Ee,Y,Qe,le.length,Ue,Q,ge,ie,Me);_e=new Uint8Array(t.exports.memory.buffer),s(v).set(_e.subarray(se,se+je*4)),s(I).set(_e.subarray(Te,Te+N*O)),s(X).set(_e.subarray(Ee,Ee+N*Y));var kt=new Float32Array(1);return s(kt).set(_e.subarray(Me,Me+4)),W(Me-W(0)),[je,kt[0]]}function g(f,v,S,I){var N=t.exports.sbrk,O=N(S*I),X=new Uint8Array(t.exports.memory.buffer);X.set(s(v),O);var Y=f(O,S,I);return N(O-N(0)),Y}function x(f,v,S,I,N,O,X,Y){var le=t.exports.sbrk,te=le(Y*4),Q=le(S*I),ge=N?le(S*O):0,ie=new Uint8Array(t.exports.memory.buffer);ie.set(s(v),Q),N&&ie.set(s(N),ge);var W=f(te,Q,S,I,ge,O,X,Y);ie=new Uint8Array(t.exports.memory.buffer);var Me=new Uint32Array(W);return s(Me).set(ie.subarray(te,te+W*4)),le(te-le(0)),Me}function m(f,v,S,I,N,O,X,Y,le){var te=t.exports.sbrk,Q=te(4),ge=te(S*4),ie=te(N*O),W=te(S*4),Me=X?te(N):0,Te=new Uint8Array(t.exports.memory.buffer);Te.set(s(I),ie),Te.set(s(v),W),X&&Te.set(s(X),Me);var Ee=f(ge,W,S,ie,N,O,Me,Y,le,Q);Te=new Uint8Array(t.exports.memory.buffer);var Qe=new Uint32Array(Ee);s(Qe).set(Te.subarray(ge,ge+Ee*4));var se=new Float32Array(1);return s(se).set(Te.subarray(Q,Q+4)),te(Q-te(0)),[Qe,se[0]]}function w(f,v,S,I,N,O,X){var Y=t.exports.sbrk,le=Y(S*4),te=Y(N*O),Q=Y(S*4),ge=new Uint8Array(t.exports.memory.buffer);ge.set(s(I),te),ge.set(s(v),Q);var ie=f(le,Q,S,te,N,O,X);ge=new Uint8Array(t.exports.memory.buffer);var W=new Uint32Array(ie);return s(W).set(ge.subarray(le,le+ie*4)),Y(le-Y(0)),W}function _(f,v,S,I,N,O){var X=t.exports.sbrk,Y=X(S.byteLength),le=X(v.byteLength),te=new Uint8Array(t.exports.memory.buffer);te.set(s(S),Y),te.set(s(v),le);var Q=S.byteLength/I,ge=f(0,0,le,v.length,Y,Q,I,N,O),ie=X(ge*9*4),W=f(ie,ge,le,v.length,Y,Q,I,N,O);r(W<=ge),te=new Uint8Array(t.exports.memory.buffer);var Me=new Float32Array(W*9);return s(Me).set(te.subarray(ie,ie+Me.byteLength)),X(Y-X(0)),Me}var T={LockBorder:1,Sparse:2,ErrorAbsolute:4,Prune:8,Regularize:16,Permissive:32,RegularizeLight:64,PreserveFolds:128,ErrorClamped:256,_InternalDebug:1<<30},P={Shell:1,Solve:2,Thicken:0,_InternalDebug:1<<30};return{ready:a,supported:!0,compactMesh:function(f){r(f instanceof Uint32Array||f instanceof Int32Array||f instanceof Uint16Array||f instanceof Int16Array),r(f.length%3==0);var v=f.BYTES_PER_ELEMENT==4?f:new Uint32Array(f),S=l(t.exports.meshopt_optimizeVertexFetchRemap,v,h(f)+1);if(f!==v)for(var I=0;I<v.length;++I)f[I]=v[I];return S},generatePositionRemap:function(f,v){return r(f instanceof Float32Array),r(f.length%v==0),r(v>=3),c(t.exports.meshopt_generatePositionRemap,f,f.length/v,v)},simplify:function(f,v,S,I,N,O){r(f instanceof Uint32Array||f instanceof Int32Array||f instanceof Uint16Array||f instanceof Int16Array),r(f.length%3==0),r(v instanceof Float32Array),r(v.length%S==0),r(S>=3),r(I>=0&&I<=f.length),r(I%3==0),r(N>=0);for(var X=0,Y=0;Y<(O?O.length:0);++Y)r(O[Y]in T),X|=T[O[Y]];var le=f.BYTES_PER_ELEMENT==4?f:new Uint32Array(f),te=p(t.exports.meshopt_simplify,le,f.length,v,v.length/S,S*4,I,N,X);return te[0]=f instanceof Uint32Array?te[0]:new f.constructor(te[0]),te},simplifyWithAttributes:function(f,v,S,I,N,O,X,Y,le,te){r(f instanceof Uint32Array||f instanceof Int32Array||f instanceof Uint16Array||f instanceof Int16Array),r(f.length%3==0),r(v instanceof Float32Array),r(v.length%S==0),r(S>=3),r(I instanceof Float32Array),r(I.length==N*(v.length/S)),r(N>=0),r(X==null||X instanceof Uint8Array),r(X==null||X.length==v.length/S),r(Y>=0&&Y<=f.length),r(Y%3==0),r(le>=0),r(Array.isArray(O)),r(N>=O.length),r(O.length<=32);for(var Q=0;Q<O.length;++Q)r(O[Q]>=0);for(var ge=0,Q=0;Q<(te?te.length:0);++Q)r(te[Q]in T),ge|=T[te[Q]];var ie=f.BYTES_PER_ELEMENT==4?f:new Uint32Array(f),W=M(t.exports.meshopt_simplifyWithAttributes,ie,f.length,v,v.length/S,S*4,I,N*4,new Float32Array(O),X,Y,le,ge);return W[0]=f instanceof Uint32Array?W[0]:new f.constructor(W[0]),W},simplifyWithUpdate:function(f,v,S,I,N,O,X,Y,le,te){r(f instanceof Uint32Array||f instanceof Int32Array||f instanceof Uint16Array||f instanceof Int16Array),r(f.length%3==0),r(v instanceof Float32Array),r(v.length%S==0),r(S>=3),r(I instanceof Float32Array),r(I.length==N*(v.length/S)),r(N>=0),r(X==null||X instanceof Uint8Array),r(X==null||X.length==v.length/S),r(Y>=0&&Y<=f.length),r(Y%3==0),r(le>=0),r(Array.isArray(O)),r(N>=O.length),r(O.length<=32);for(var Q=0;Q<O.length;++Q)r(O[Q]>=0);for(var ge=0,Q=0;Q<(te?te.length:0);++Q)r(te[Q]in T),ge|=T[te[Q]];var ie=f.BYTES_PER_ELEMENT==4?f:new Uint32Array(f),W=y(t.exports.meshopt_simplifyWithUpdate,ie,f.length,v,v.length/S,S*4,I,N*4,new Float32Array(O),X,Y,le,ge);if(f!==ie)for(var Q=0;Q<W[0];++Q)f[Q]=ie[Q];return W},getScale:function(f,v){return r(f instanceof Float32Array),r(f.length%v==0),r(v>=3),g(t.exports.meshopt_simplifyScale,f,f.length/v,v*4)},simplifyPoints:function(f,v,S,I,N,O){return r(f instanceof Float32Array),r(f.length%v==0),r(v>=3),r(S>=0&&S<=f.length/v),I?(r(I instanceof Float32Array),r(I.length%N==0),r(N>=3),r(f.length/v==I.length/N),x(t.exports.meshopt_simplifyPoints,f,f.length/v,v*4,I,N*4,O||0,S)):x(t.exports.meshopt_simplifyPoints,f,f.length/v,v*4,void 0,0,0,S)},simplifySloppy:function(f,v,S,I,N,O){r(f instanceof Uint32Array||f instanceof Int32Array||f instanceof Uint16Array||f instanceof Int16Array),r(f.length%3==0),r(v instanceof Float32Array),r(v.length%S==0),r(S>=3),r(I==null||I instanceof Uint8Array),r(I==null||I.length==v.length/S),r(N>=0&&N<=f.length),r(N%3==0),r(O>=0);var X=f.BYTES_PER_ELEMENT==4?f:new Uint32Array(f),Y=m(t.exports.meshopt_simplifySloppy,X,f.length,v,v.length/S,S*4,I,N,O);return Y[0]=f instanceof Uint32Array?Y[0]:new f.constructor(Y[0]),Y},simplifyPrune:function(f,v,S,I){r(f instanceof Uint32Array||f instanceof Int32Array||f instanceof Uint16Array||f instanceof Int16Array),r(f.length%3==0),r(v instanceof Float32Array),r(v.length%S==0),r(S>=3),r(I>=0);var N=f.BYTES_PER_ELEMENT==4?f:new Uint32Array(f),O=w(t.exports.meshopt_simplifyPrune,N,f.length,v,v.length/S,S*4,I);return O=f instanceof Uint32Array?O:new f.constructor(O),O},remesh:function(f,v,S,I,N){r(f instanceof Uint32Array||f instanceof Int32Array||f instanceof Uint16Array||f instanceof Int16Array),r(f.length%3==0),r(v instanceof Float32Array),r(v.length%S==0),r(S>=3),r(I>=4&&I<=256);for(var O=0,X=0;X<(N?N.length:0);++X)r(N[X]in P),O|=P[N[X]];var Y=f.BYTES_PER_ELEMENT==4?f:new Uint32Array(f);return _(t.exports.meshopt_remesh,Y,v,S*4,I,O)}}})();var R8=(function(){var u="b9H79Tebbbe:neP9Geueu9Geub9Gbb9Giuuueu9Gmuuuuuuuuuuu9999eu9Gouuuuuueu9Gruuuuuuub9Gxuuuuuuuuuuuueu9Gxuuuuuuuuuuu99eu9GPuuuuuuuuuuuuu99b9Gouuuuuub9Gwuuuuuuuub9Gvuuuuub9GluuuubiQXdilvorwDqokoqxmbiibeilve9Weiiviebeoweuecj:Gdkr;Zeqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9I919P29K9nW79O2Wt79c9V919U9KbeY9TW79O9V9Wt9F9I919P29K9nW79O2Wt7S2W94bd39TW79O9V9Wt9F9I919P29K9nW79O2Wt79t9W9Ht9P9H2bo39TW79O9V9Wt9F9J9V9T9W91tWJ2917tWV9c9V919U9K7bw39TW79O9V9Wt9F9J9V9T9W91tW9nW79O2Wt9c9V919U9K7bkE9TW79O9V9Wt9F9J9V9T9W91tW9t9W9OWVW9c9V919U9K7bxL9TW79O9V9Wt9F9V9Wt9P9T9P96W9nW79O2WtbPl79IV9RbsDwebcekdOAq;W:leXdbkIbabaec9:fgefcufae9Ugeabci9Uadfcufad9Ugbaeab0Ek:88JDPue99eux99due99euo99iu8Jjjjjbc:WD9Rgm8KjjjjbdndnalmbcbhPxekamc:Cwfcbc;Kbz:rjjjb8AcuaocdtgsaocFFFFi0Ehzcbyd;0:G:cjbhHdndnalcb9imbaoal9nmbamazaHHjjjjbbgHBd:CwamceBd;8wamazcbyd;0:G:cjbHjjjjbbgOBd:GwamcdBd;8wamcualcdtalcFFFFi0Ecbyd;0:G:cjbHjjjjbbgABd:KwamciBd;8waihzalhsinaHazydbcdtfcbBdbazclfhzascufgsmbkaihzalhsinaHazydbcdtfgCaCydbcefBdbazclfhzascufgsmbkaihzalhCcbhXindnaHazydbcdtgQfgsydbcb9imbaOaQfaXBdbasasydbgQcjjjj94VBdbaQaXfhXkazclfhzaCcufgCmbkalci9UhLdnalci6mbcbhzaihsinascwfydbhCasclfydbhXaOasydbcdtfgQaQydbgQcefBdbaAaQcdtfazBdbaOaXcdtfgXaXydbgXcefBdbaAaXcdtfazBdbaOaCcdtfgCaCydbgCcefBdbaAaCcdtfazBdbascxfhsaLazcefgz9hmbkkaihzalhsindnaHazydbcdtgCfgXydbgQcu9kmbaXaQcFFFFrGgQBdbaOaCfgCaCydbaQ9RBdbkazclfhzascufgsmbxdkkamazaHHjjjjbbgHBd:CwamceBd;8wamazcbyd;0:G:cjbHjjjjbbgOBd:GwamcdBd;8wamcualcdtalcFFFFi0Ecbyd;0:G:cjbHjjjjbbgABd:KwamciBd;8waHcbasz:rjjjbhXaihzalhsinaXazydbcdtfgCaCydbcefBdbazclfhzascufgsmbkalci9UhLdnaoTmbcbhzaOhsaXhCaohQinasazBdbasclfhsaCydbazfhzaCclfhCaQcufgQmbkkdnalci6mbcbhzaihsinascwfydbhCasclfydbhQaOasydbcdtfgKaKydbgKcefBdbaAaKcdtfazBdbaOaQcdtfgQaQydbgQcefBdbaAaQcdtfazBdbaOaCcdtfgCaCydbgCcefBdbaAaCcdtfazBdbascxfhsaLazcefgz9hmbkkaoTmbcbhzaohsinaOazfgCaCydbaXazfydb9RBdbazclfhzascufgsmbkkamaLcbyd;0:G:cjbHjjjjbbgzBd:OwamclBd;8wazcbaLz:rjjjbhYamcuaLcK2alcjjjjd0Ecbyd;0:G:cjbHjjjjbbg8ABd:SwamcvBd;8wJbbbbhEdnalci6g3mbarcd4hKaihsa8AhzaLhrJbbbbh5inavasclfydbaK2cdtfgCIdlh8EavasydbaK2cdtfgXIdlhEavascwfydbaK2cdtfgQIdlh8FaCIdwhaaXIdwhhaQIdwhgazaCIdbg8JaXIdbg8KMaQIdbg8LMJbbnn:vUdbazclfaXIdlaCIdlMaQIdlMJbbnn:vUdbaQIdwh8MaCIdwh8NaXIdwhyazcxfa8EaE:tg8Eagah:tggNaaah:tgaa8FaE:tghN:tgEJbbbbJbbjZa8Ja8K:tg8FahNa8Ea8La8K:tg8KN:tghahNaEaENaaa8KNa8FagN:tgEaENMMg8K:rg8E:va8KJbbbb9BEg8KNUdbazczfaEa8KNUdbazcCfaha8KNUdbazcwfa8Maya8NMMJbbnn:vUdba5a8EMh5ascxfhsazcKfhzarcufgrmbka5aL:Z:vJbbbZNhEkamcuaLcdtalcFFFF970Ecbyd;0:G:cjbHjjjjbbgCBd:WwamcoBd;8waq:Zhhdna3mbcbhzaChsinasazBdbasclfhsaLazcefgz9hmbkkaEahNhhamcuaLcltalcFFFFd0Ecbyd;0:G:cjbHjjjjbbg8PBd:0wamcrBd;8wcba8Pa8AaCaLcbz:djjjb8AJFFuuh8MJFFuuh8NJFFuuhydnalci6mbJFFuuhya8AhzaLhsJFFuuh8NJFFuuh8MinazcwfIdbgEa8Ma8MaE9EEh8MazclfIdbgEa8Na8NaE9EEh8NazIdbgEayayaE9EEhyazcKfhzascufgsmbkkah:rhEamaocetgzcuaocu9kEcbyd;0:G:cjbHjjjjbbgCBd:4wdndnaoal9nmbaihzalhsinaCazydbcetfcFFi87ebazclfhzascufgsmbxdkkaCcFeazz:rjjjb8AkaEJbbbZNh8JcuhIdnalci6mbcbhsJFFuuhEa8AhzcuhIinazcwfIdba8M:tghahNazIdbay:tghahNazclfIdba8N:tghahNMM:rghaEaIcuSahaE9DVgXEhEasaIaXEhIazcKfhzaLascefgs9hmbkkamczfcbcjwz:rjjjb8Aam9cb83iwam9cb83ibaxa8JNh8RJbbjZak:th8Lcbh8SJbbbbhRJbbbbh8UJbbbbh8VJbbbbh8WJbbbbh8XJbbbbh8Ycbh8ZcbhPinJbbbbhEdna8STmbJbbjZa8S:Z:vhEkJbbbbhhdna8Ya8YNa8Wa8WNa8Xa8XNMMg8KJbbbb9BmbJbbjZa8K:r:vhhka8VaENh8Ka8UaENh5aRaENh8EaIhLdndndndndna8SaPVTmbamydwg80Tmea8YahNh8Fa8XahNhaa8WahNhgaeamydbcdtfh81cbh3JFFuuhEcvhQcuhLindnaHa81a3cdtfydbcdtgzfydbgvTmbaAaOazfydbcdtfhsindndnaCaiasydbgKcx2fgzclfydbgrcetf8Vebcs4aCazydbgXcetf8Vebcs4faCazcwfydbglcetf8Vebcs4fgombcbhzxekcehzaHaXcdtfydbgXceSmbcehzaHarcdtfydbgrceSmbcehzaHalcdtfydbglceSmbdnarcdSaXcdSfalcdSfcd6mbaocefhzxekaocdfhzkdnazaQ9kmba8AaKcK2fgXIdwa8K:tghahNaXIdba8E:tghahNaXIdla5:tghahNMM:ra8J:va8LNJbbjZMJ9VO:d86JbbjZaXIdCa8FNaXIdxagNaaaXIdzNMMakN:tghahJ9VO:d869DENghaEazaQ6ahaE9DVgXEhEaKaLaXEhLazaQaXEhQkasclfhsavcufgvmbkka3cefg3a809hmbkkaLcu9hmekama8KUd:ODama5Ud:KDama8EUd:GDamcuBd:qDamcFFF;7rBdjDa8Pcba8AaYamc:GDfamc:qDfamcjDfz:ejjjbamyd:qDhLdndnaxJbbbb9ETmba8SaD6mbaLcuSmeceh3amIdjDa8R9EmixdkaLcu9hmekdna8STmbabaPcltfgHam8Piw83dwaHam8Pib83dbaPcefhPkc3hHinamc:CwfaHfydbcbyd;4:G:cjbH:bjjjbbaHc98fgHc989hmbxvkkcbh3a8Saq9pmbamydwaCaiaLcx2fgzydbcetf8Vebcs4aCazcwfydbcetf8Vebcs4faCazclfydbcetf8Vebcs4ffaw9nmekcbhzcbhsdna8ZTmbcbhsamczfhXinamczfascdtfaXydbgQBdbaXclfhXasaYaQfRbbTfhsa8Zcufg8ZmbkkamydwhlamydbhXam9cu83i:GDam9cu83i:ODam9cu83i:qDam9cu83i:yDinamcjDfazfcFFF;7rBdbazclfgzcz9hmbkasc;8easclfc:bd6Eg8Zcdth80dnalTmbaeaXcdtfhocbhrindnaHaoarcdtfydbcdtgzfydbgvTmbaAaOazfydbcdtfhscuhQcuhzinaHaiasydbgKcx2fgXclfydbcdtfydbaHaXydbcdtfydbfaHaXcwfydbcdtfydbfgXazaXaz6gXEhzaKaQaXEhQasclfhsavcufgvmbkaQcuSmba8AaQcK2fgsIdwa8M:tgEaENasIdbay:tgEaENasIdla8N:tgEaENMM:rhEcbhsindndnazamc:qDfasfgvydbgX6mbazaX9hmeaEamcjDfasfIdb9FTmekavazBdbamc:GDfasfaQBdbamcjDfasfaEUdbxdkasclfgscz9hmbkkarcefgral9hmbkkamczfa80fhQcbhzcbhsindnamc:GDfazfydbgXcuSmbaQascdtfaXBdbascefhskazclfgzcz9hmbkasa8Zfg8ZTmbJFFuuhhcuhKamczfhza8ZhvcuhQina8AazydbgXcK2fgsIdwa8M:tgEaENasIdbay:tgEaENasIdla8N:tgEaENMM:rhEdndnaHaiaXcx2fgsclfydbcdtfydbaHasydbcdtfydbfaHascwfydbcdtfydbfgsaQ6mbasaQ9hmeaEah9DTmekaEhhashQaXhKkazclfhzavcufgvmbkaKcuSmbaKhLkdnamaiaLcx2fgrydbarclfydbarcwfydbaCabaeadaPawaqa3z:fjjjbTmbaPcefhPJbbbbhRJbbbbh8UJbbbbh8VJbbbbh8WJbbbbh8XJbbbbh8YkcbhXinaAaOaraXcdtfydbcdtgsfydbcdtfgKhzaHasfgvydbgQhsdnaQTmbdninazydbaLSmeazclfhzascufgsTmdxbkkazaKaQcdtfc98fydbBdbavavydbcufBdbkaXcefgXci9hmbka8AaLcK2fgzIdbhEazIdlhhazIdwh8KazIdxh5azIdzh8EazIdCh8FaYaLfce86bba8Ya8FMh8Ya8Xa8EMh8Xa8Wa5Mh8Wa8Va8KMh8Va8UahMh8UaRaEMhRamydxh8Sxbkkamc:WDf8KjjjjbaPkjoivuv99lu8Jjjjjbca9Rgo8Kjjjjbdndnalcw0mbaiydbhraeabcitfgwalcdtciVBdlawarBdbdnalcd6mbaiclfhralcufhDawcxfhwinarydbhqawcuBdbawc98faqBdbawcwfhwarclfhraDcufgDmbkkalabfhwxekcbhqaocbBdKao9cb83izaocbBdwao9cb83ibJbbjZhkJbbjZhxinadaiaqcdtfydbcK2fhDcbhwinaoczfawfgraDawfIdbgmarIdbgP:tgsaxNaPMgPUdbaoawfgrasamaP:tNarIdbMUdbawclfgwcx9hmbkJbbjZakJbbjZMgk:vhxaqcefgqal9hmbkcbhradcbcecdaoIdlgmaoIdwgP9GEgwaoIdbgsaP9GEawasam9GEgzcdtgwfhHaoczfawfIdbhmaihwalhDinaiarcdtfgqydbhOaqawydbgABdbawaOBdbawclfhwaraHaAcK2fIdbam9DfhraDcufgDmbkdndnarcv6mbavc8X9kmbaralc98f6mekaiydbhraeabcitfgwalcdtciVBdlawarBdbaiclfhralcufhDawcxfhwinarydbhqawcuBdbawc98faqBdbawcwfhwarclfhraDcufgDmbkalabfhwxekaeabcitfgwamUdbawawydlc98GazVBdlabcefaeadaiaravcefgqz:djjjbhDawawydlciGaDabcu7fcdtVBdlaDaeadaiarcdtfalar9Raqz:djjjbhwkaocaf8Kjjjjbawk;Oddvue99dninabaecitfgrydlgwcd4gDTmednawciGgqci9hmbcihqdnawcl6mbabaecitfhbcbheawhqcehkindnaiabydbgDfRbbmbcbhkadaDcK2fgwIdwalIdw:tgxaxNawIdbalIdb:tgxaxNawIdlalIdl:tgxaxNMM:rgxaoIdb9DTmbaoaxUdbavaDBdbarydlhqkabcwfhbaecefgeaqcd46mbkakceGTmikaraqciGBdlskdnabcbaDalaqcdtfIdbarIdb:tgxJbbbb9FEgwaD7aecefgDfgecitfydlabawaDfgDcitfydlVci0mbaraqBdlkabaDadaialavaoz:ejjjbax:laoIdb9Fmbkkkjlevudndnabydwgxaladcetfgm8Vebcs4alaecetfgP8Vebgscs4falaicetfgz8Vebcs4ffaD0mbakmbcbhDabydxaq6mekavawcltfgxab8Pdw83dwaxab8Pdb83dbabydbhDdnabydwgwTmbaoaDcdtfhxawhsinalaxydbcetfcFFi87ebaxclfhxascufgsmbkkabaDawfBdbabydxhxab9cb83dwababydlaxci2fBdlaP8VebhscehDcbhxkdnascztcz91cu9kmbabaxcefBdwaPax87ebaoabydbcdtfaxcdtfaeBdbkdnam8Uebcu9kmbababydwgxcefBdwamax87ebaoabydbcdtfaxcdtfadBdbkdnaz8Uebcu9kmbababydwgxcefBdwazax87ebaoabydbcdtfaxcdtfaiBdbkarabydlfabydxci2faPRbb86bbarabydlfabydxci2fcefamRbb86bbarabydlfabydxci2fcdfazRbb86bbababydxcefBdxaDk:mPrHue99eue99eue99iu8Jjjjjbc;W;Gb9Rgx8KjjjjbdndnalmbcbhmxekcbhPaxc:m;Gbfcbc;Kbz:rjjjb8Aaxcualci9UgscltascjjjjiGEcbyd;0:G:cjbHjjjjbbgzBd:m9GaxceBd;S9GaxcuascK2gHcKfalcpFFFe0Ecbyd;0:G:cjbHjjjjbbgOBd:q9GaxcdBd;S9Gdnalci6gAmbarcd4hCascdthXaOhQazhLinavaiaPcx2fgrydwaC2cdtfhKavarydlaC2cdtfhYavarydbaC2cdtfh8AcbhraLhEinaQarfgma8Aarfg3Idbg5aYarfg8EIdbg8Fa5a8F9DEg5UdbamaKarfgaIdbg8Fa5a8Fa59DEg8FUdbamcxfgma3Idbg5a8EIdbgha5ah9EEg5UdbamaaIdbgha5aha59EEg5UdbaEa8Fa5MJbbbZNUdbaEaXfhEarclfgrcx9hmbkaQcKfhQaLclfhLaPcefgPas9hmbkkaOaHfgr9cb83dbar9cb83dzar9cb83dwaxcuascx2gralc:bjjjl0Ecbyd;0:G:cjbHjjjjbbgHBdN9GaxciBd;S9GascdthgazarfhvaxcwVhPaxclVhCaHh8Jazh8KcbhLinaxcbcj;Gbz:rjjjbhEaLas2cdthadnaAmba8Khrash3inaEarydbgmc8F91cjjjj94Vam7gmcQ4cx2fg8Ea8EydwcefBdwaEamcd4cFrGcx2fg8Ea8EydbcefBdbaEamcx4cFrGcx2fgmamydlcefBdlarclfhra3cufg3mbkkazaafh8AaHaafhXcbhmcbh3cbh8EcbhainaEamfgrydbhQara3BdbarcwfgKydbhYaKaaBdbarclfgrydbhKara8EBdbaQa3fh3aYaafhaaKa8Efh8Eamcxfgmcj;Gb9hmbkdnaAmbcbhravhminamarBdbamclfhmasarcefgr9hmbkavhrashminaEa8Aarydbg3cdtfydbg8Ec8F91a8E7cd4cFrGcx2fg8Ea8Eydbg8EcefBdbaXa8Ecdtfa3Bdbarclfhramcufgmmbka8JhrashminaCa8Aarydbg3cdtfydbg8Ec8F91a8E7cx4cFrGcx2fg8Ea8Eydbg8EcefBdbava8Ecdtfa3BdbarclfhramcufgmmbkavhrashminaPa8Aarydbg3cdtfydbg8Ec8F91cjjjj94Va8E7cQ4cx2fg8Ea8Eydbg8EcefBdbaXa8Ecdtfa3Bdbarclfhramcufgmmbkka8Jagfh8Ja8Kagfh8KaLcefgLci9hmbkaEaocetgrcuaocu9kEcbyd;0:G:cjbHjjjjbbgKBd:y9GaEclBd;S9Gdndnaoal9nmbaihralhminaKarydbcetfcFFi87ebarclfhramcufgmmbxdkkaKcFearz:rjjjb8Akcbh8EaEascbyd;0:G:cjbHjjjjbbg8ABd:C9GaOaHaHascdtfaHascitfa8AascbazaKaiawaDaqakz:hjjjbdndnalci6mba8Ahrashmina8EarRbbfh8EarcefhramcufgmmbkaE9cb83iwaE9cb83ibalawc9:fgrfcufar9UgrasaDfcufaD9Ugmaram0EhYcbhmcbhra8Ehaincbh3dnarTmba8AarfRbbceSh3kamaEaiaHydbcx2fgQydbaQclfydbaQcwfydbaKabaeadamawaqa3a3ce7a8EaY9nVaaamfaY6VGz:fjjjbfhmaHclfhHaaa8AarfRbb9Rhaasarcefgr9hmbkaEydxTmeabamcltfgraE8Piw83dwaraE8Pib83dbamcefhmxekaE9cb83iwaE9cb83ibcbhmkczhrinaEc:m;Gbfarfydbcbyd;4:G:cjbH:bjjjbbarc98fgrc989hmbkkaxc;W;Gbf8Kjjjjbamk:wKDQue99iue99iul9:euw99iu8Jjjjjbc;qb9RgP8Kjjjjbaxhsaxhzdndnavax0gHmbdnavTmbcbhOaehzavhAinawaDazydbcx2fgCcwfydbcetfgX8VebhQawaCclfydbcetfgL8VebhKawaCydbcetfgC8VebhYaXce87ebaLce87ebaCce87ebaOaKcs4aYcs4faQcs4ffhOazclfhzaAcufgAmbkaehzavhAinawaDazydbcx2fgCcwfydbcetfcFFi87ebawaCclfydbcetfcFFi87ebawaCydbcetfcFFi87ebazclfhzaAcufgAmbkcehzaqhsaOaq0mekalce86bbalcefcbavcufz:rjjjb8AxekaPaiBdxaPadBdwaPaeBdlavakaqci9Ug8Aaka8Aak6EaHEgK9RhEaxaK9Rh3aKcufh5aKceth8EaKcdtgCc98fh8FavcitgOaC9Rarfc98fhaascufhhavcufhgaraOfh8JJbbjZas:Y:vh8KcbazceakaxSEg8Lcdtg8M9Rh8NJFFuuhycuh8PcbhIcbh8RinaPclfa8RcdtfydbhQaPcb8Pd:y:G:cjbg8S83i9iaPcb8Pd:q:G:cjbgR83inaPcb8Pd1:G:cjbg8U83iUaPcb8Pdj:G:cjbg8V83i8WaPa8S83iyaPaR83iaaPa8U83iKaPa8V83izaQavcdtgYfh8WcbhXinabaQaXcdtgLfydbcK2fhAcbhzinaPc8WfazfgCaAazfgOIdbg8XaCIdbg8Ya8Xa8Y9DEUdbaCczfgCaOcxfIdbg8XaCIdbg8Ya8Xa8Y9EEUdbazclfgzcx9hmbkaba8WaXcu7cdtfydbcK2fhAcbhzaPIdUh8ZaPId9ih80aPId80h81aPId9ehBaPId8Wh83aPIdnhUinaPczfazfgCaAazfgOIdbg8XaCIdbg8Ya8Xa8Y9DEUdbaCczfgCaOcxfIdbg8XaCIdbg8Ya8Xa8Y9EEUdbazclfgzcx9hmbkaraLfgza80a8Z:tg8XaUa83:tg8YNa8YaBa81:tg8ZNa8Za8XNMMUdbazaYfaPIdyaPIdK:tg8XaPIdaaPIdz:tg8YNa8YaPId8KaPIdC:tg8ZNa8Za8XNMMUdbaXcefgXav9hmbkcbh85dnaHmbcbhAaQhza8JhCavhXinawaDazydbcx2fgOcwfydbcetfgL8Vebh8WawaOclfydbcetfg858Vebh86awaOydbcetfgO8Vebh87aLce87eba85ce87ebaOce87ebaCaAa86cs4a87cs4fa8Wcs4ffgABdbazclfhzaCclfhCaXcufgXmbkavhCinawaDaQydbcx2fgzcwfydbcetfcFFi87ebawazclfydbcetfcFFi87ebawazydbcetfcFFi87ebaQclfhQaCcufgCmbka8Jh85kdndndndndndndndndndndnava8E6mba8Eax9nmeavavaK9UgzaK29Raza320mda5aE9pmqa85Th87ceh8WaEhQxwka5ag9pmDa8Eax9nmixokavaK6mea5aE9pmwcehQaEhXa85Tmixlka5ag6mlxrka5ag9pmokcbhQaghXa85mekJFFuuh8XcbhLa5hzindnazcefgCaK6mbaQavaC9RgOaK6GmbarazcdtfIdbg8YaC:YNaravaz9RcdtfaYfc94fIdbg8ZaO:YNMg80a8X9Embdndna8KaOahf:YNg81:lJbbb9p9DTmba81:OhAxekcjjjj94hAka8ZasaA2aO9R:YNh8Zdndna8Kazasf:YNg81:lJbbb9p9DTmba81:OhOxekcjjjj94hOkamasaO2aC9R:Ya8YNa8ZMNa80Mg8Ya8Xa8Ya8X9DgOEh8XaCaLaOEhLkaza8LfgzaX6mbxlkkJFFuuh8XcbhLaEhCaahAa8FhOaKhzindnazaK6mbaQaCaK6GmbaraOfIdbg8Yaz:YNaAIdbg8ZaC:YNMg80a8X9Embdndna8Ka85aOfydbgYahf:YNg81:lJbbb9p9DTmba81:Oh8Wxekcjjjj94h8Wkamasa8W2aY9R:Yg81a8YNa8Za81NMNa80Mg8Ya8Xa8Ya8X9DgYEh8XazaLaYEhLkaCa8L9RhCaAa8NfhAaOa8MfhOaza8LfgzcufaX6mbxikka85Th87cbh8WaghQkJFFuuh8XcbhLaEhCaahAa8FhOaKhzindnazazaK9UgXaK29RaXa320mbdna8WTmbaCaCaK9UgXaK29RaXa320mekaraOfIdbg8Yaz:YNaAIdbg8ZaC:YNMg80a8X9EmbazhXaChYdna87mba85aOfydbgXhYkdndna8KaYahf:YNg81:lJbbb9p9DTmba81:Oh86xekcjjjj94h86ka8Zasa862aY9R:YNh8Zdndna8KaXahf:YNg81:lJbbb9p9DTmba81:OhYxekcjjjj94hYkamasaY2aX9R:Ya8YNa8ZMNa80Mg8Ya8Xa8Ya8X9DgXEh8XazaLaXEhLkaCa8L9RhCaAa8NfhAaOa8MfhOaza8LfgzcufaQ6mbkkaLTmba8Xay9DTmba8XhyaLhIa8Rh8Pka8Rcefg8Rci9hmbkdndnaoc8X9kmba8Pcb9omeka8Acufh85cbhYindndndnavaY9RaxaYaxfav0Eg8WTmbcbhAaeaYcdtfgzhCa8WhXinawaDaCydbcx2fgOcwfydbcetfgQ8VebhbawaOclfydbcetfgL8VebhrawaOydbcetfgO8VebhKaQce87ebaLce87ebaOce87ebaAarcs4aKcs4fabcs4ffhAaCclfhCaXcufgXmbka8WhOinawaDazydbcx2fgCcwfydbcetfcFFi87ebawaCclfydbcetfcFFi87ebawaCydbcetfcFFi87ebazclfhzaOcufgOmbkaAaq0mekalaYfgzce86bbazcefcba8Wcufz:rjjjb8AxekalaYfgzce86bbazcefcba85z:rjjjb8Aa8Ah8Wka8WaYfgYav9pmdxbkkaravcdtg8WfhLdnaITmbaPclfa8PcdtfydbhzaIhCinaLazydbfcb86bbazclfhzaCcufgCmbkkdnavaI9nmbaPclfa8PcdtfydbaIcdtfhzavaI9RhCinaLazydbfce86bbazclfhzaCcufgCmbkkcbhYindnaYa8PSmbcbhzaraPclfaYcdtfydbgKa8Wz:qjjjbhCavhXaIhOinaKaOazaLaCydbgQfRbbgAEcdtfaQBdbaCclfhCaOaAfhOazaA9RcefhzaXcufgXmbkkaYcefgYci9hmbkabaeadaialaIaocefgCarawaDaqakaxamz:hjjjbabaeaIcdtgzfadazfaiazfalaIfavaI9RaCarawaDaqakaxamz:hjjjbkaPc;qbf8Kjjjjbk:Seeru8Jjjjjbc:q;ab9Rgo8Kjjjjbaoc:q8WfcFecjzz:rjjjb8AcbhrdnadTmbaehwadhDinaoarcdtfawydbgqBdbaoc:q8WfaqcFiGcdtfgkydbhxakaqBdbawclfhwaraxaq9hfhraDcufgDmbkkabaeadaoaraiavz:jjjjbaoc:q;abf8Kjjjjbk;Sqloud99euD998Jjjjjbc:W;ab9Rgr8KjjjjbdndnadTmbaocd4hwcbhDcbhqindnavaeclfydbaw2cdtfgkIdbavaeydbaw2cdtfgxIdbgm:tgPavaecwfydbaw2cdtfgsIdlaxIdlgz:tgHNakIdlaz:tgOasIdbam:tgAN:tgCaCNaOasIdwaxIdwgX:tgQNakIdwaX:tgOaHN:tgHaHNaOaANaPaQN:tgPaPNMMgOJbbbb9Bmbarc8WfaDcltfgkaCaO:rgO:vgCUdwakaPaO:vgPUdlakaHaO:vgHUdbakaCaXNaHamNazaPNMM:mUdxaDcefhDkaecxfheaqcifgqad6mbkab9cb83dyab9cb83daab9cb83dKab9cb83dzab9cb83dwab9cb83dbaDTmearcbBd8Sar9cb83iKar9cb83izarczfavalaoarc8Sfcbcraiz:kjjjbarIdKhQarIdChLarIdzhKar9cb83iwar9cb83ibararc8WfaDczarc8Sfcbcicbz:kjjjbJbbbbhmdnarIdwgzazNarIdbgHaHNarIdlgXaXNMMgCJbbbb9BmbJbbjZaC:r:vhmkazamNhCaXamNhXaHamNhHJbbjZhmarc8WfheaDhvinaecwfIdbaCNaeIdbaHNaXaeclfIdbNMMgzamazam9DEhmaeczfheavcufgvmbkabaQUdwabaLUdlabaKUdbabarId3UdxdndnamJ;n;m;m899FmbJbbbbhzarc8WfheinaecxfIdbaQaecwfIdbgPNaKaeIdbgONaLaeclfIdbgANMMMaCaPNaHaONaXaANMM:vgPazaPaz9EEhzaeczfheaDcufgDmbkabaCUd8KabaXUdaabaHUd3abaQaCazN:tUdKabaLaXazN:tUdCabaKaHazN:tUdzabJbbjZamamN:t:rgmUdydndnaCJbbj:;aCJbbj:;9GEgzJbbjZazJbbjZ9FEJbb;:9cNJbbbZJbbb:;aCJbbbb9GEMgz:lJbbb9p9DTmbaz:Ohexekcjjjj94hekabae86b8UdndnaXJbbj:;aXJbbj:;9GEgzJbbjZazJbbjZ9FEJbb;:9cNJbbbZJbbb:;aXJbbbb9GEMgz:lJbbb9p9DTmbaz:Ohvxekcjjjj94hvkabav86bRdndnaHJbbj:;aHJbbj:;9GEgzJbbjZazJbbjZ9FEJbb;:9cNJbbbZJbbb:;aHJbbbb9GEMgz:lJbbb9p9DTmbaz:Ohwxekcjjjj94hwkabaw86b8SdndnaecKtcK91:YJbb;:9c:vaC:t:lavcKtcK91:YJbb;:9c:vaX:t:lawcKtcK91:YJbb;:9c:vaH:t:lamMMMJbb;:9cNJbbjZMgm:lJbbb9p9DTmbam:Ohexekcjjjj94hekaecFbaecFb9iEhexekabcjjj;8iBdycFbhekabae86b8Vxekab9cb83dyab9cb83daab9cb83dKab9cb83dzab9cb83dwab9cb83dbkarc:W;abf8Kjjjjbk;7woDuo99eue99euv998Jjjjjbcje9Rgw8Kjjjjbawc;abfcbaocdtgDz:rjjjb8Aawc;GbfcbaDz:rjjjb8AawcafhDawhqaohkinaqcFFF97BdbaDcFFF;7rBdbaqclfhqaDclfhDakcufgkmbkavcd4hxaicd4hmdnadTmbaocx2hPcbhsinashzdnarTmbarascdtfydbhzkaeazam2cdtfgDIdwhHaDIdlhOaDIdbhAalazax2cdtfIdbhCcbhDawcafhqawc;Gbfhvawhkawc;abfhiinaCaDc:O:G:cjbfIdbaHNaDc:G:G:cjbfIdbaANaDc:K:G:cjbfIdbaONMMgXMhQazhLdnaXaC:tgXaqIdbgK9DgYmbavydbhLkavaLBdbazhLdnaQakIdbg8A9EmbaiydbhLa8AhQkaiaLBdbakaQUdbaqaXaKaYEUdbaiclfhiakclfhkavclfhvaqclfhqaPaDcxfgD9hmbkascefgsad9hmbkkJbbbbhQcbhLawc;GbfhDawc;abfhqcbhkinalaqydbgvax2cdtfIdbalaDydbgiax2cdtfIdbaeavam2cdtfgvIdwaeaiam2cdtfgiIdw:tgCaCNavIdbaiIdb:tgCaCNavIdlaiIdl:tgCaCNMM:rMMgCaQaCaQ9EgvEhQakaLavEhLaqclfhqaDclfhDaoakcefgk9hmbkJbbbbhCdnaeawc;abfaLcdtgqfydbgkam2cdtfgDIdwaeawc;Gbfaqfydbgvam2cdtfgqIdwgH:tgXaXNaDIdbaqIdbgA:tg8Aa8ANaDIdlaqIdlgE:tgOaONMMgKJbbbb9ETmbaK:rgCalakax2cdtfIdbMalavax2cdtfIdb:taCaCM:vhCkaQJbbbZNhKaXaCNaHMhHaOaCNaEMhOa8AaCNaAMhAdnadTmbcbhqarhkinaqhDdnarTmbakydbhDkdnalaDax2cdtfIdbg3aeaDam2cdtfgDIdwaH:tgQaQNaDIdbaA:tgCaCNaDIdlaO:tgXaXNMMg5:rgEMg8EaK9ETmbJbbbbh8Adna5Jbbbb9ETmba8EaK:taEaEM:vh8Aka8AaQNaHMhHa8AaXNaOMhOa8AaCNaAMhAa3aKaEMMJbbbZNhKkakclfhkadaqcefgq9hmbkkabaKUdxabaHUdwabaOUdlabaAUdbawcjef8Kjjjjbk:reevu8Jjjjjbcj8W9Rgr8Kjjjjbaici2hwcbhDdnaiTmbarhiawhqinaiaeadRbbgkcdtfydbBdbaDakcefgkaDak0EhDaiclfhiadcefhdaqcufgqmbkkabarawaeaDalaoz:jjjjbarcj8Wf8Kjjjjbk:Eeeeu8Jjjjjbca9Rgo8Kjjjjbab9cb83dyab9cb83daab9cb83dKab9cb83dzab9cb83dwab9cb83dbdnadTmbaocbBd3ao9cb83iwao9cb83ibaoaeadaialaoc3falEavcbalEcrcbz:kjjjbabao8Pib83dbabao8Piw83dwkaocaf8Kjjjjbk::meQu8Jjjjjbcjz9Rgv8KjjjjbcbhoavcjPfcbaez:rjjjb8Aavcjxfcbaez:rjjjb8AdnaiTmbadhoaihrinavcjxfaoRbbfgwawRbbcef86bbavcjxfaocefRbbfgwawRbbcef86bbavcjxfaocdfRbbfgwawRbbcef86bbaocifhoarcufgrmbkcbhDcjehoadhqcehkindndnalTmbcbhxcuhmaqhrakhwcuhPinawcufamaoavcjPfarcefRbbgsfRbb9RcFeGgzci6aoavcjPfarRbbgHfRbb9RcFeGgOci6faoavcjPfarcdfRbbgAfRbb9RcFeGgCci6fgXcOtaOcFr7azaCf9RcwtVavcjxfaAfRbbgzavcjxfaHfRbbgHavcjxfasfRbbgsaHas6Egsazas6EcFe7VgsaP9kgzEhmaXcd6gHaxcefgOal9iVce9hmdasaPazEhPaxaOaHEhxarcifhrawai6hsawcefhwasmbxdkkcuhmaqhrakhwcuhxinawcufamaoavcjPfarcefRbbfRbb9RcFeGci6aoavcjPfarRbbfRbb9RcFeGci6faoavcjPfarcdfRbbfRbb9RcFeGci6fgPax9kgsEhmaPce0meaPaxasEhxarcifhrawai6hPawcefhwaPmbkkadamci2fgrcdfRbbhwarcefRbbhxarRbbhPadaDci2fgrcifaramaD9Rci2zNjjjb8AaPavcjPffaocefgo86bbaPavcjxffgmamRbbcuf86bbaxavcjPffao86bbaxavcjxffgmamRbbcuf86bbarcdfaw86bbarcefax86bbaraP86bbawavcjPffao86bbawavcjxffgrarRbbcuf86bbaqcifhqakcefhkaDcefgDai9hmbkcbhzdnalcb9mmbcbhsavcjPfcbaez:rjjjb8Aadcvfhlinadasci2fgxcefgDRbbhoaxcdfgqRbbhrdndnavcjPfaxRbbgmfRbbmbavcjPfarfRbbhwdndndnavcjPfaofRbbTmbawcFeGTmexikawcFeGmdascefgAai9pmdasc980mdascifhQcbhLarcFeGhCamcFeGhXalhwcbhKcbhYinawcufRbbhPawRbbhOcehkdndnawc9:fRbbgHao9hmbaPcFeGamSmekdnaPcFeGao9hmbaOcFeGamSmekaHamSaOcFeGaoSGhkkceh8AaYceGhYdndnaHar9hmbaPcFeGaoSmekdnaPcFeGar9hmbaOcFeGaoSmekaHaoSaOcFeGarSGh8AkakaYVhYaLaHcFeGgHaXSaPcFeGgPaCSGaPaXSaOcFeGgPaCSGVaHaCSaPaXSGVVhLa8AaKceGVhKdnaAcefgPai9pmbawcifhwaAaQ6hHaPhAaHmekkaYTmeaKmekarhwaohPaohHarhOamhrxdkdnaYTaLVceGTmbaYaKTVaLVceGmekamhwarhParhHamhOaohrxekaohwamhPamhHaohOkavcjPfarfce86bbavcjPfawfce86bbaxaH86bbaqar86bbaDaO86bbavcjPfaPfce86bbalcifhlascefgsai9hmbkkavcFeaecetz:rjjjbhwaici2hrindnawadRbbgmcetfgx8Uebgocu9kmbaxaz87ebawcjlfazcdtfabamcdtfydbBdbazhoazcefhzkadao86bbadcefhdarcufgrmbkazcdthokabavcjlfaoz:qjjjb8Aavcjzf8KjjjjbkObabaiaeadcbz:njjjbk9teiucbcbyd;8:G:cjbgeabcifc98GfgbBd;8:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;8:G:cjbgeabcrfc94GfgbBd;8:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd;8:G:cjbge9Rcifc98GaefgbBd;8:G:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akk:3qeludndnadch6mbadTmeabaead;8qbbabskabaeSmbdnaeadabfgi9Rcbadcet9R0mbadTmeabaead;8qbbabskaeab7ciGhldndndnabae9pmbdnalTmbadhvabhixikdnabciGmbadhvabhixdkadTmiabaeRbb86bbadcufhvdnabcefgiciGmbaecefhexdkavTmiabaeRbe86beadc9:fhvdnabcdfgiciGmbaecdfhexdkavTmiabaeRbd86bdadc99fhvdnabcifgiciGmbaecifhexdkavTmiabaeRbi86biabclfhiaeclfheadc98fhvxekdnalmbdnaiciGTmbadTmlabadcufgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc9:fgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc99fgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc98fgdfaeadfRbb86bbkadcl6mbdnadc98fgocxGcxSmbaocd4cefciGhiaec98fhlabc98fhvinavadfaladfydbBdbadc98fhdaicufgimbkkaocx6mbaec9Wfhvabc9WfhoinaoadfgicxfavadfglcxfydbBdbaicwfalcwfydbBdbaiclfalclfydbBdbaialydbBdbadc9Wfgdci0mbkkadTmdadhidnadciGglTmbaecufhvabcufhoadhiinaoaifavaifRbb86bbaicufhialcufglmbkkadcl6mdaec98fhlabc98fhvinavaifgecifalaifgdcifRbb86bbaecdfadcdfRbb86bbaecefadcefRbb86bbaeadRbb86bbaic98fgimbxikkavcl6mbdnavc98fglc3Gc3Smbavalcd4cefcrGgdcdt9RhvinaiaeydbBdbaeclfheaiclfhiadcufgdmbkkalc36mbinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfaeczfydbBdbaicCfaecCfydbBdbaicKfaecKfydbBdbaic3faec3fydbBdbaecafheaicafhiavc9Gfgvci0mbkkavTmbdndnavcrGgdmbavhlxekavc94GhlinaiaeRbb86bbaicefhiaecefheadcufgdmbkkavcw6mbinaiaeRbb86bbaicefaecefRbb86bbaicdfaecdfRbb86bbaicifaecifRbb86bbaiclfaeclfRbb86bbaicvfaecvfRbb86bbaicofaecofRbb86bbaicrfaecrfRbb86bbaicwfhiaecwfhealc94fglmbkkabkk:pedbcj:GdktFFuuFFuuFFuubbbbFFuFFFuFFFuFbbbbbbjZbbbbbbbbbbbbbbjZbbbbbbbbbbbbbbjZ86;nAZ86;nAZ86;nAZ86;nA:;86;nAZ86;nAZ86;nAZ86;nA:;86;nAZ86;nAZ86;nAZ86;nA:;bc;0:Gdkxebbbdbbbj:qbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,a=WebAssembly.instantiate(n(u),{}).then(function(m){t=m.instance,t.exports.__wasm_call_ctors()});function n(m){for(var w=new Uint8Array(m.length),_=0;_<m.length;++_){var T=m.charCodeAt(_);w[_]=T>96?T-97:T>64?T-39:T+4}for(var P=0,_=0;_<m.length;++_)w[P++]=w[_]<60?e[w[_]]:(w[_]-60)*64+w[++_];return w.buffer.slice(0,P)}function r(m){if(!m)throw new Error("Assertion failed")}function s(m){return new Uint8Array(m.buffer,m.byteOffset,m.byteLength)}var c=48,l=16;function h(m,w){var _=m.meshlets[w*4+0],T=m.meshlets[w*4+1],P=m.meshlets[w*4+2],f=m.meshlets[w*4+3];return{vertices:m.vertices.subarray(_,_+P),triangles:m.triangles.subarray(T,T+f*3)}}function p(m,w,_,T,P,f,v,S,I,N){var O=t.exports.sbrk,X=t.exports.meshopt_buildMeshletsBound(w.length,f,v),Y=O(X*l),le=O(w.length*4),te=O(w.length),Q=O(w.byteLength),ge=O(_.byteLength),ie=new Uint8Array(t.exports.memory.buffer);ie.set(s(w),Q),ie.set(s(_),ge);var W=m(Y,le,te,Q,w.length,ge,T,P,f,v,S,I,N);ie=new Uint8Array(t.exports.memory.buffer);for(var Me=ie.subarray(Y,Y+W*l),Te=new Uint32Array(Me.buffer,Me.byteOffset,Me.byteLength/4).slice(),Ee=0;Ee<W;++Ee){var Qe=Te[Ee*4+0],se=Te[Ee*4+1],T=Te[Ee*4+2],Ue=Te[Ee*4+3];t.exports.meshopt_optimizeMeshlet(le+Qe*4,te+se,Ue,T)}var _e=W?Te[(W-1)*4+0]+Te[(W-1)*4+2]:0,je=W?Te[(W-1)*4+1]+Te[(W-1)*4+3]*3:0,kt={meshlets:Te,vertices:new Uint32Array(ie.buffer,le,_e).slice(),triangles:new Uint8Array(ie.buffer,te,je).slice(),meshletCount:W};return O(Y-O(0)),kt}function M(m){var w=new Float32Array(t.exports.memory.buffer,m,c/4);return{centerX:w[0],centerY:w[1],centerZ:w[2],radius:w[3],coneApexX:w[4],coneApexY:w[5],coneApexZ:w[6],coneAxisX:w[7],coneAxisY:w[8],coneAxisZ:w[9],coneCutoff:w[10]}}function y(m,w,_,T){var P=t.exports.sbrk,f=[],v=P(w.byteLength),S=P(m.vertices.byteLength),I=P(m.triangles.byteLength),N=P(c),O=new Uint8Array(t.exports.memory.buffer);O.set(s(w),v),O.set(s(m.vertices),S),O.set(s(m.triangles),I);for(var X=0;X<m.meshletCount;++X){var Y=m.meshlets[X*4+0],le=m.meshlets[X*4+1],te=m.meshlets[X*4+3];t.exports.meshopt_computeMeshletBounds(N,S+Y*4,I+le,te,v,_,T),f.push(M(N))}return P(v-P(0)),f}function g(m,w,_,T){var P=t.exports.sbrk,f=P(c),v=P(m.byteLength),S=P(w.byteLength),I=new Uint8Array(t.exports.memory.buffer);I.set(s(m),v),I.set(s(w),S),t.exports.meshopt_computeClusterBounds(f,v,m.length,S,_,T);var N=M(f);return P(f-P(0)),N}function x(m,w,_,T,P){var f=t.exports.sbrk,v=f(c),S=f(m.byteLength),I=T?f(T.byteLength):0,N=new Uint8Array(t.exports.memory.buffer);N.set(s(m),S),T&&N.set(s(T),I),t.exports.meshopt_computeSphereBounds(v,S,w,_,I,T?P:0);var O=M(v);return f(v-f(0)),O}return{ready:a,supported:!0,buildMeshlets:function(m,w,_,T,P,f){r(m.length%3==0),r(w instanceof Float32Array),r(w.length%_==0),r(_>=3),r(T>=3&&T<=256),r(P>=1&&P<=512),f=f||0;var v=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m);return p(t.exports.meshopt_buildMeshletsFlex,v,w,w.length/_,_*4,T,P,P,f,0)},buildMeshletsFlex:function(m,w,_,T,P,f,v,S){r(m.length%3==0),r(w instanceof Float32Array),r(w.length%_==0),r(_>=3),r(T>=3&&T<=256),r(P>=1&&f<=512),r(P<=f),v=v||0,S=S||0;var I=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m);return p(t.exports.meshopt_buildMeshletsFlex,I,w,w.length/_,_*4,T,P,f,v,S)},buildMeshletsSpatial:function(m,w,_,T,P,f,v){r(m.length%3==0),r(w instanceof Float32Array),r(w.length%_==0),r(_>=3),r(T>=3&&T<=256),r(P>=1&&f<=512),r(P<=f),v=v||0;var S=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m);return p(t.exports.meshopt_buildMeshletsSpatial,S,w,w.length/_,_*4,T,P,f,v)},extractMeshlet:function(m,w){return r(w>=0&&w<m.meshletCount),h(m,w)},computeClusterBounds:function(m,w,_){r(m.length%3==0),r(m.length/3<=512),r(w instanceof Float32Array),r(w.length%_==0),r(_>=3);var T=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m);return g(T,w,w.length/_,_*4)},computeMeshletBounds:function(m,w,_){return r(w instanceof Float32Array),r(w.length%_==0),r(_>=3),y(m,w,w.length/_,_*4)},computeSphereBounds:function(m,w,_,T){return r(m instanceof Float32Array),r(m.length%w==0),r(w>=3),r(!_||_ instanceof Float32Array),r(!_||_.length%T==0),r(!_||T>=1),r(!_||m.length/w==_.length/T),T=T||0,x(m,m.length/w,w*4,_,T*4)}}})();var C8=(function(){var u="b9H79Tebbbe9vx9Geueu9Geub9Gbb9Gkuuuuuuuuuuub9Gouuuuuub9Gwuuuuuu9999b9Giuuueu9Ge98e999Gvuuuuueu9Gd99ueu9Ge99e999Gd98ue98isPdilvboberrwDqklve9Weiiviebeoweuecj:Gdkr9Avo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbK9TW79O9V9Wt9F9NW9UWV9HtW9u9H9U9NW9Ut7beL9TW79O9V9Wt9F9NW9UWV9HtW9o9VV9T9H27bil79IV9RblDwebcekdorq;X9PPdbk;e8EvHuw99euv99wu8Jjjjjbc;Wb9Rgk8Kjjjjbakcxfcbc;Kbz:fjjjb8AakcualcdtalcFFFFi0Ecbyd:W:2:cjbHjjjjbbgxBdxakceBd2adci9Uhmalcd4alfhPcehsinasgzcethsazaP6mbkakcuazcdtgsazcFFFFi0Ecbyd:W:2:cjbHjjjjbbgPBdzakcdBd2aPcFeasz:fjjjbhHaDcd4hOarcd4hAavcd4hCdnalTmbazcufhrcbhvindndnaHcbaiavaC2cdtfgzydlgDaDcjjjj94SEgPcH4cbaoavaA2cdtfgsydlgXcs4aXcjjjj94SE7aP7c:F:b:DD2cbazydbgQaQcjjjj94SEgPcH4cbasydbgLcs4aLcjjjj94SE7aP7c;D;O:B8J27cbazydwgKaKcjjjj94SEgzcH4cbasydwgYcs4aYcjjjj94SE7az7c:3F;N8N27awavaO2cdtfgzydlg8AazydbgE7cFFFFrGgzcm4az7c:fjjK27arGgPcdtfgzydbgscuSmba8A::h3aE::h5aY::h8EaX::h8FaL::haaK::hhaD::hgaQ::h8JcehDinaDhzdnaiasaC2cdtfgDIdba8J9CmbaDIdlag9CmbaDIdwah9CmbaoasaA2cdtfgDIdbaa9CmbaDIdla8F9CmbaDIdwa8E9CmbawasaO2cdtfgDIdba59CmbaDIdla39BmikazcefhDaHaPazfarGgPcdtfgzydbgscu9hmbkkazavBdbavhskaxavcdtfasBdbavcefgval9hmbkkcbhPaHcbyd:0:2:cjbH:bjjjbbakceBd2ak9cb83ibakaeadaxalakcxfz:cjjjbcuamcltadcFFFFd0Ecbyd:W:2:cjbHjjjjbbh8Kakcxfakyd2gKcdtfa8KBdbakaKcefgYBd2dnadci6mbaehsa8KhzamhvindndnaeTmbascwfydbhDasclfydbhHasydbhrxekaPcdfhDaPcefhHaPhrkJbbbbh8JJbbbbJbbbbJbbbbJbbbbJbbjZJbbj:;awaHaO2cdtfgXIdbawaraO2cdtfgQIdbga:tawaDaO2cdtfgLIdlaQIdlgh:tggNaXIdlah:tghaLIdbaa:tN:tgaJbbbb9EEaaJbbbb9BEg5aiaraC2cdtfgrIdwgaaiaHaC2cdtfgHIdwg39BEa5arIdlg8FaHIdlg8L9BEa5arIdbg8EaHIdbg8M9BEg5aaaiaDaC2cdtfgDIdwg8N9BEa5a8FaDIdlgy9BEa5a8EaDIdbg8P9BEg5a3a8N9BEa5a8Lay9BEa5a8Ma8P9BEh5dnaga3aa:tNaha8Naa:tN:tgaaaNaga8Ma8E:tNaha8Pa8E:tN:tg8Ea8ENaga8La8F:tNahaya8F:tN:tggagNMMghJbbbb9Bmba5ah:r:vh8Jkazcxfa5Udbazcwfaaa8JNUdbazclfaga8JNUdbaza8Ea8JNUdbascxfhsazczfhzaPcifhPavcufgvmbkkcbhzakcxfaYcdtfcuadcdtadcFFFFi0Ecbyd:W:2:cjbHjjjjbbgDBdbakaKcdfgPBd2dnadTmbaDhsinasazBdbasclfhsadazcefgz9hmbkkakcxfaPcdtfcuamcdtadcFFFF970Ecbyd:W:2:cjbHjjjjbbgvBdbakaKcifgzBd2akcxfazcdtfamcbyd:W:2:cjbHjjjjbbgYBdbakaKclfBd2dnadci6mba8KcxfhsavhPcbhzinaPazBdbaYazfcdcbasIdbg8JJbbbb9DEa8JJbbbb9EV86bbaPclfhPasczfhsamazcefgz9hmbkkdnalTmbcbhIakydlh8Rakydbh8SinaIcdthzdna8SaIcefgIcdtfydbgsa8SazfydbgzSmbasaz9RhQa8RazcdtfhLcbhRinaLaRcdtfg8Uydbgzcd4g8Vci2g8WazciGcdtgsyd:e:G:cjbfhza8Wasydj:G:cjbfhsdnaeTmbaeazcdtfydbhzaeascdtfydbhskdnaRcefgRaQ9pmbaxazcdtfydbhKaxascdtfydbhEaYa8Vfh8Aava8Vcdtfh8XaRhwinaLawcdtfgXydbgzcd4gsci2gOazciGcdtgzyd:e:G:cjbfhPaOazydj:G:cjbfhzdnaeTmbaeaPcdtfydbhPaeazcdtfydbhzkdndnaxazcdtfydbaKSmbaxaPcdtfydbaE9hmekaYasfRbbgza8ARbbgPVciSmbdnazaPGmba8VhPdna8Va8XydbgzSmba8XhHinaHavazgPcdtfgrydbgzBdbarhHaPaz9hmbkkdnasavascdtfgHydbgzSmbinaHavazgscdtfgrydbgzBdbarhHasaz9hmbkkaPasSmbaYasfgHRbbaYaPfgzRbbVciSmeavascdtfaPBdbazazRbbaHRbbV86bbkdna8UydbciGa8WfgsaDascdtfgPydbgzSmbinaPaDazgscdtfgHydbgzBdbaHhPasaz9hmbkkdnaXydbciGaOfgPaDaPcdtfgHydbgzSmbinaHaDazgPcdtfgrydbgzBdbarhHaPaz9hmbkkasaPSmbaDaPcdtfasBdbkawcefgwaQ9hmbkkaRaQ9hmbkkaIal9hmbkkdnadTmbcbhrinarhsdnaraDarcdtfgwydbgzSmbawhPinaPaDazgscdtfgHydbgzBdbaHhPasaz9hmbkkawasBdbarcefgrad9hmbkcbh8Vabcbadcltz:fjjjbhQdnadci6mbaqceGhKaDhLaeh8Acbh8Windna8Ka8WcltfgPIdxJbbbb9Bmbaea8Wci2gEcdtfhXcbhsa8VhwinaQaLasfydbcltfhzdndnaeTmba8AasfydbhHaXasc:e:G:cjbfydbcdtfydbhOaXascj:G:cjbfydbcdtfydbhxxekasc:e:G:cjbfydbaEfhOascj:G:cjbfydbaEfhxawhHkazaPIdbghaoaHaA2cdtfgrIdbg8JaPIdwg8EarIdwggNaha8JNaPIdlg5arIdlghNMMgaN:tg8FJbbbbJbbjZa8EagaaN:tg8Ea8ENa8Fa8FNa5ahaaN:tgaaaNMMg8F:r:va8FJbbbb9BEJ;As6nJbbjZaiaxaC2cdtfgrIdwaiaHaC2cdtfgHIdwg3:tg8Faga8FagNarIdbaHIdbg8L:tg8Ma8JNaharIdlaHIdlg8N:tgyNMMg8FN:tg5aiaOaC2cdtfgHIdwa3:tg3aga3agNaHIdba8L:tg8Pa8JNahaHIdla8N:tg8NNMMg3N:tggNa8Ma8Ja8FN:tg8La8Pa8Ja3N:tg8JNayaha8FN:tg8Fa8Naha3N:tghNMMJbbbbJbbjZa5a5Na8La8LNa8Fa8FNMMagagNa8Ja8JNahahNMMNg8J:rgg:va8JJbbbb9BENgh:lg8Ja8JJbbjZ9EEg8Ja8JJ7;A9s89NJ:L9t9s::MNJ;ob;jZMJbbjZa8J:t:rNg8J:ta8JahJbbbb9DENg8Jaga8JNaKEg8JNazIdbMUdbazaaa8JNazIdlMUdlaza8Ea8JNazIdwMUdwawcefhwasclfgscx9hmbkkaLcxfhLa8Acxfh8Aa8Vcifh8Va8Wcefg8Wam9hmbkcbhrinarhsdnaravarcdtfgPydbgzSmbinaPavazgscdtfgHydbgzBdbaHhPasaz9hmbkkaQarc8W2fgzc3fJbbjZJbbj:;aYasfRbbceGEg8JUdbazc8Sfa8JUdbaza8JUdxarcefgram9hmbkkaqcdGhvcbhsaDhPaQhzindnasaPydb9hmbdndnazcwfgHIdbg8Ja8JNazIdbggagNazclfgrIdbghahNMMgaJbbbb9BmbaHa8JJbbjZaa:r:vgaNUdbarahaaNUdbazagaaNg8JUdbxekaHa8JJbbbbNUdbarahJbbbbNUdbazagJbbbbNg8JUdba8JJbbjZavEh8Jkaza8JUdbkaPclfhPazczfhzadascefgs9hmbkcbhzaQhsindnazaDydbgPSmbasaQaPcltfgPydwBdwasaP8Pdb83dbkaDclfhDasczfhsadazcefgz9hmbkkdnakyd2gsTmbascdtakcxffc98fhzinazydbcbyd:0:2:cjbH:bjjjbbazc98fhzascufgsmbkkakc;Wbf8Kjjjjbk;:levucualcefgocdtaocFFFFi0Ecbyd:W:2:cjbHjjjjbbhoavavyd9GgrcdtfaoBdbavarcefBd9GabaoBdbcuadcdtadcFFFFi0Ecbyd:W:2:cjbHjjjjbbhoavavyd9GgrcdtfaoBdbavarcefBd9GabaoBdlabydbclfcbalcdtz:fjjjbhoadci9UhwdnadTmbdnaeTmbaehvadhrinaoaiavydbcdtfydbcdtfgDaDydbcefBdbavclfhvarcufgrmbxdkkadhraihvinaoavydbcdtfgDaDydbcefBdbavclfhvarcufgrmbkkdnalTmbcbhraohvinavydbhDavarBdbavclfhvaDarfhralcufglmbkkdnadci6mbabydlhrcbhlcdhvindndnaeTmbaiaealfgqydbcdtfhDaiaqcwfydbcdtfhdaiaqclfydbcdtfhqxekaialfgDcwfhdaDclfhqkadydbhdaqydbhqaoaDydbcdtfgDaDydbgDcefBdbaraDcdtfavc9:fBdbaoaqcdtfgDaDydbgDcefBdbaraDcdtfavcufBdbaoadcdtfgDaDydbgDcefBdbaraDcdtfavBdbalcxfhlavclfhvawcufgwmbkkabydbcbBdbk:SEvxui99duv99xu8Jjjjjbc;Wb9Rgw8Kjjjjbawcxfcbc;Kbz:fjjjb8AawcualcdtalcFFFFi0Ecbyd:W:2:cjbHjjjjbbgDBdxawceBd2adci9Uhqalcd4alfhkaoz:mjjjbhocehxinaxgmcethxamak6mbkawcuamcdtgxamcFFFFi0Ecbyd:W:2:cjbHjjjjbbgkBdzawcdBd2akcFeaxz:fjjjbhPavcd4hsdnalTmbamcufhzcbhHindndnaPcbaiaHas2cdtfgmydlgvavcjjjj94SEgxcH4ax7c:F:b:DD2cbamydbgOaOcjjjj94SEgxcH4ax7c;D;O:B8J27cbamydwgAaAcjjjj94SEgmcH4am7c:3F;N8N27azGgkcdtfgmydbgxcuSmbaA::hCav::hXaO::hQcehvinavhmdnaiaxas2cdtfgvIdbaQ9CmbavIdlaX9CmbavIdwaC9BmikamcefhvaPakamfazGgkcdtfgmydbgxcu9hmbkkamaHBdbaHhxkaDaHcdtfaxBdbaHcefgHal9hmbkkcbhkaPcbyd:0:2:cjbH:bjjjbbawceBd2aw9cb83ibawaeadaDalawcxfz:cjjjbcuaqcltadcFFFFd0Ecbyd:W:2:cjbHjjjjbbhLawcxfawyd2gKcdtfaLBdbawaKcefgOBd2dnadci6mbaehxaLhmaqhHindndnaeTmbaxcwfydbhzaxclfydbhvaxydbhPxekakcdfhzakcefhvakhPkJbbbbhQdnaiavas2cdtfgvIdbaiaPas2cdtfgPIdbgX:tgYaiazas2cdtfgzIdlaPIdlgC:tg8ANavIdlaC:tgCazIdbaX:tgEN:tgXaXNaCazIdwaPIdwg3:tg5NavIdwa3:tg3a8AN:tgCaCNa3aENaYa5N:tgYaYNMMg8AJbbbb9BmbJbbjZa8A:r:vhQkamcxfa8AJbbbb9CBdbamcwfaXaQNUdbamclfaYaQNUdbamaCaQNUdbaxcxfhxamczfhmakcifhkaHcufgHmbkkcbhmawcxfaOcdtfcuadcdtg8EadcFFFFi0Ecbyd:W:2:cjbHjjjjbbgvBdbawaKcdfg8FBd2dnadTmbavhxinaxamBdbaxclfhxadamcefgm9hmbkkdnalTmbcbhaawydlhhawydbhginaacdthmdnagaacefgacdtfydbgxagamfydbgmSmbaxam9RhAahamcdtfh8Jcbh8Kina8Ja8Kcdtfg8Lydbgmcd4gkci2g8MamciGcdtgxyd:e:G:cjbfhma8Maxydj:G:cjbfhxdnaeTmbaeamcdtfydbhmaeaxcdtfydbhxkdna8Kcefg8KaA9pmbaLakcltfhOaDamcdtfydbh8NaDaxcdtfydbhya8KhHina8JaHcdtfg8Pydbgmcd4gkci2gzamciGgPcdtgmyd:e:G:cjbfhxazamydj:G:cjbfhmdnaeTmbaeaxcdtfydbhxaeamcdtfydbhmkdndnaDamcdtfydba8NSmbaDaxcdtfydbay9hmekaOIdwaLakcltfgmIdwNaOIdbamIdbNaOIdlamIdlNMMao9ETmbaOydxamydx9hmbdna8LydbciGa8MfgxavaxcdtfgkydbgmSmbinakavamgxcdtfgPydbgmBdbaPhkaxam9hmbka8PydbciGhPkdnaPazfgkavakcdtfgPydbgmSmbinaPavamgkcdtfgzydbgmBdbazhPakam9hmbkkaxakSmbavakcdtfaxBdbkaHcefgHaA9hmbkka8KaA9hmbkkaaal9hmbkkdndndnadTmbcbhzinazhxdnazavazcdtfgHydbgmSmbaHhkinakavamgxcdtfgPydbgmBdbaPhkaxam9hmbkkaHaxBdbazcefgzad9hmbkcbh8Mabcbadcx2z:fjjjbh8Padcd9nmeavhAaeh8NcbhyinaLaycltfhkaeayci2g8JcdtfhDcbhxa8MhHina8PaAaxfydbcx2fhmdndnaeTmba8NaxfydbhzaDaxc:e:G:cjbfydbcdtfydbhOaDaxcj:G:cjbfydbcdtfydbhPxekaxc:e:G:cjbfydba8JfhOaxcj:G:cjbfydba8JfhPaHhzkamakIdbaiaPas2cdtfgPIdwaiazas2cdtfgzIdwgC:tgoaoNaPIdbazIdbgY:tgQaQNaPIdlazIdlg8A:tgXaXNMMaiaOas2cdtfgPIdwaC:tgCaCNaPIdbaY:tgYaYNaPIdla8A:tg8Aa8ANMMNgE:rg3J;As6nJbbjZaoaCNaQaYNaXa8ANMMJbbbbJbbjZa3:vaEJbbbb9BENgQ:lgoaoJbbjZ9EEgoaoJ7;A9s89NJ:L9t9s::MNJ;ob;jZMJbbjZao:t:rNgo:taoaQJbbbb9DENgoNamIdbMUdbamakIdlaoNamIdlMUdlamakIdwaoNamIdwMUdwaHcefhHaxclfgxcx9hmbkaAcxfhAa8Ncxfh8Na8Mcifh8MaycefgyaqSmdxbkkabcbadcx2z:fjjjb8Axekcbhxavhka8Phmindnaxakydb9hmbJbbbbhodnamcwfgPIdbgQaQNamIdbgXaXNamclfgzIdbgCaCNMMgYJbbbb9BmbJbbjZaY:r:vhokaPaQaoNUdbazaCaoNUdbamaXaoNUdbkakclfhkamcxfhmadaxcefgx9hmbkkdnarJbbbb9ETmbawcxfa8Fcdtfcuadcltg8Pa8EcFFFFi0Ecbyd:W:2:cjbHjjjjbbg8JBdbdndnar:ngo:lJbbb9p9DTmbao:Ohmxekcjjjj94hmkaKcifh8Famce9imbamcqamcq9iEh8Nadci6hLcbhAina8Jcba8Pz:fjjjbhPdnaLmbcbhDavhOinavaDcx2fhecbhxinabaOaxfydbgzcx2fgmIdwhoabaeaxcj:G:cjbfydbcdtfydbgHcx2fgkIdwhQamIdbhXakIdbhCamIdlhYakIdlh8AaPazcltfgmamIdxJbbjZMUdxamamIdbaCaX:taoaQNaXaCNaYa8ANMMgXaXNJbbbbaXJbbbb9EEgXNgCMUdbamamIdla8AaY:taXNgYMUdlamaQao:taXNgoamIdwMUdwaPaHcltfgmamIdxJbbjZMUdxamamIdbaC:tUdbamamIdlaY:tUdlamamIdwao:tUdwaxclfgxcx9hmbkaOcxfhOaDcefgDaq9hmbkkdnadTmbaraA:Z:tgoJbbjZaoJbbjZ9DEJbbbZNh8AcbhxavhkabhzaPhmindnaxakydb9hmbamcxfIdbgQJbbbb9ETmbJbbbbhodnamcwfIdba8AaQ:vgQNazcwfgPIdbMgXaXNamIdbaQNazIdbMgCaCNamclfIdbaQNazclfgHIdbMgQaQNMMgYJbbbb9BmbJbbjZaY:r:vhokaPaXaoNUdbaHaQaoNUdbazaCaoNUdbkakclfhkazcxfhzamczfhmadaxcefgx9hmbkkaAcefgAa8N9hmbkkdnadTmbcbhmabhxindnamavydbgkSmbaxabakcx2fgkydwBdwaxak8Pdb83dbkavclfhvaxcxfhxadamcefgm9hmbkkdna8FTmba8Fcdtawcxffc98fhminamydbcbyd:0:2:cjbH:bjjjbbamc98fhma8Fcufg8Fmbkkawc;Wbf8Kjjjjbk9teiucbcbyd:4:2:cjbgeabcifc98GfgbBd:4:2:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd:4:2:cjbgeabcrfc94GfgbBd:4:2:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd:4:2:cjbge9Rcifc98GaefgbBd:4:2:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akk9pee98abab:Igbabab:Ige:Iab9e9P9q;U;G9c:t;58::I9e8N8Es;O:h;a9w:;:G:Iae9e9c86v;H9t9v:LZ:Iab9e:b9ExpFF;F:;:I9ebbbbbb;WZ:G:G:G:2k0ed98ababab:Ige:Igdaeae:I:Iae9e:NS87:m:h;n;g8::I9et;N;k;I;5bI:;:G:Iadae9e:Y;79U:jzH:bZ:I9e93:S;l9u9v9v;f:;:G:Iab:G:G:2k:K8Flqud98zul988Jjjjjbc:Wl9Rgv8Kjjjjbcbhoadc99fcK9Tgrcbarcb9kEgwc9O2adfhDdnalcdtc:q:G:cjbfydbgqaicufgkfgdcb9imbawak9RhxdnadTmbaqaifgdceGhmawcdtaicdt9Rc:O:G:cjbfhradc9:GhPavc;adfhdcbhoin9ebbbbbbbbhs9ebbbbbbbbhzdnaxaofgHcb9imbarc98fydb:3hzkadaz85ibdnaHcu9imbarydb:3hskadcwfas85ibadczfhdarcwfhraPaocdfgo9hmbkamTmeaxaofhxkdndnaxcb9omb9ebbbbbbbbhzxekaxcdtyd:G:G:cjb:3hzkavc;adfaocitfaz85ibkaDc9OfhOcbhdaqcbaqcb9kEhmaic;:FFFrGhHaiceGhAaicitavc;adffc9WfhPinadhxdndnaice9omb9ebbbbbbbbhzxekcbhr9ebbbbbbbbhzdnakTmbaPhdabhoinaocwf8Ribad8Rib:Iao8Ribadcwf8Rib:Iaz:G:Ghzadc9WfhdaoczfhoaHarcdfgr9hmbkaATmekabarcitf8Ribavc;adfaxakfar9Rcitf8Rib:Iaz:Ghzkavaxcitfaz85ibaPcwfhPaxcefhdaxam9hmbkaic;:FFFrGhHaiceGhCc8VaD9RhXc8WaD9RhQavc;Gifc98fgLaqcdtfhKawcdtc:G:G:cjbfhwavc;adfc94fhYavc;Gifc9Wfh8Aavc9WfhEaDc9Nfh3aqhxdninavaxcitgdf8Ribhzdnaxce9imbcbhrdndnaxce9hmbaxhdxekaxceGhmaxc;:FFFrGhPaEadfhdcbhravc;Gifhoinaoaz9ebbbbbb9W8::I;8d:3gs9ebbbbbb9W;b:Iaz:G;8dBdbaoclfadcwf8Ribas:Ggz9ebbbbbb9W8::I;8d:3gs9ebbbbbb9W;b:Iaz:G;8dBdbad8Ribas:Ghzaocwfhoadc9WfhdaParcdfgr9hmbkamTmeaxar9Rhdkavc;Gifarcdtfaz9ebbbbbb9W8::I;8d:3gs9ebbbbbb9W;b:Iaz:G;8dBdbavadcitfc94f8Ribas:GhzkazaOz:njjjbgz9ebbbbbb;aZ:I:C9ebbbbbba;a:Iaz:Ggzaz;8dg5:3:HhzdndndndndnaOce9ig8Embavc;Gifaxcdtfc98fgdadydbgdadaQ91gdaQt9RgoBdbaoaX91h8Fada5fh5xekaOmeavc;Gifaxcdtfc98fydbcL91h8Fka8Fce9imdxekcdh8Faz9ebbbbbb;GZ9Mmbcbh8Fxekcehodnaxce9imbcbhrcbhPdnaxceSmbaxceGhaaxc;:FFFrGhAcbhravc;GifhdcbhPinadydbhodndndndnaPTmbcFFFrhPxekaoTmecjjjwhPkadaPao9RBdbcbhPxekcehPkadclfgmydbhodndndndnaPmbcFFFrhPxekaoTmecjjjwhPkamaPao9RBdbcehPcbhoxekcbhPcehokadcwfhdaAarcdfgr9hmbkaaTmekavc;GifarcdtfgrydbhddndnaPTmbcFFFrhoxekcehoadTmecjjjwhokaraoad9RBdbcbhokdna8EmbcFFFihddndna3PdebdkcFFFehdkavc;Gifaxcdtfc98fgrarydbadGBdbka5cefh5a8Fcd9hmb9ebbbbbb;WZaz:Hhzcdh8Faombaz9ebbbbbb;WZaOz:njjjb:Hhzkdnaz9ebbbbbbbb9Imbdnaxaq9mmbaxaq9RgdciGhrcbhoaxhPdndnaqax9Rc980mbadc98Ghma8AaxcdtfhdcbhoaxhPinadydbadclfydbadcwfydbadcxfydbaoVVVVhoadc9WfhdaPc98fhPamc98fgmmbkarTmekaLaPcdtfhdinadydbaoVhoadc98fhdarcufgrmbkkaoTmbavc;Gifaxcdtfc98fhdinaxcufhxaOc9OfhOadydbhoadc98fhdaoTmbxlkkaKhdaxhPinaPcefhPadydbhoadc98fhdaoTmbkaYaiaxfcitfhminavc;adfaxaifgAcitfawaxcefgxcdtfydb:385ibdndnaice9omb9ebbbbbbbbhzxekcbhr9ebbbbbbbbhzdnakTmbamhdabhoinaocwf8Ribad8Rib:Iao8Ribadcwf8Rib:Iaz:G:Ghzadc9WfhdaoczfhoaHarcdfgr9hmbkaCTmekabarcitf8Ribavc;adfaAar9Rcitf8Rib:Iaz:Ghzkavaxcitfaz85ibamcwfhmaxaP9imbkaPhxxekkdndnazcKaD9Rz:njjjbgz9ebbbbbb9Wc9MTmbavc;Gifaxcdtfaz9ebbbbbb9W8::I;8dgd:39ebbbbbb9W;b:Iaz:G;8dBdbaxcefhxaDhOxekaz;8dhdkavc;GifaxcdtfadBdbkdnaxcb9imb9ebbbbbb;WZaOz:njjjbhzdndnaxceGTmbaxhoxekavaxcitfazavc;Gifaxcdtfydb:3:I85ibaxcufhoaz9ebbbbbb9W8::IhzkdnaxTmbaocefhraocdtavc;Giffc98fhdaocitavfc94fhoinaoaz9ebbbbbb9W8::Igsadydb:3:I85ibaocwfazadclfydb:3:I85ibadc94fhdaoc9Wfhoas9ebbbbbb9W8::Ihzarc9:fgrmbkkavaxcitfhHaxhdindndnaqaxadgi9RgAaqaA9iEgdcb9omb9ebbbbbbbbhzxekadcefgociGhrdndnadci9pmbcbhd9ebbbbbbbbhzxekcbhPcbaoc98G9Rhm9ebbbbbbbbhzcbhdinadc1:2:cjbf8RibaHadfgocKf8Rib:Iadcj:2:cjbf8Ribaoczf8Rib:Iadc;4:1:cjbf8Ribaocwf8Rib:Iadc;W:1:cjbf8Ribao8Rib:Iaz:G:G:G:GhzadcafhdamaPc98fgP9hmbkarTmecbaP9Rhdkadcithdinadc;W:1:cjbf8RibaHadf8Rib:Iaz:Ghzadcwfhdarcufgrmbkkavc:GefaAcitfaz85ibaHc94fhHaicufhdaicb9kmbkkdndndndndnalPleddblk9ebbbbbbbbhhdnaxce9imbaxhddnaxceGTmbavc:Gefaxcitfgdc94fgoao8Ribgzad8Ribgs:Ggg85ibadasazag:H:G85ibaxcufhdkaxceSmbadcdfhoadcitavc:Geffc9Wfhdinadad8Ribgsadcwfgr8RibggadczfgH8Ribg8J:Ggz:Gg8K85ibaHa8Jagaz:H:G85ibarazasa8K:H:G85ibadc9Wfhdaoc9:fgocd9kmbkaxceSmbaxcefhoaxcitavc:Geffc94fhdinadad8Ribgzadcwfgr8Ribgs:Ggg85ibarasazag:H:G85ibadc94fhdaocufgocd0mbkaxcefhoavc:Gefaxcitfhd9ebbbbbbbbhhinahad8Rib:Ghhadc94fhdaocufgocd0mbkkav8Ri:Gehza8Fmdaeaz85ibaeah85izaeav8Ri:Oe85iwxikdndnaxcb9omb9ebbbbbbbbhzxekdndnaxciGci9hmb9ebbbbbbbbhzaxhoxekaxcefciGhravc:Gefaxcitfhd9ebbbbbbbbhzaxhoinaocufhoazad8Rib:Ghzadc94fhdarcufgrmbkkaxci6mbaocefhraocitavc:Geffc9OfhdinazadcKf8Rib:Gadczf8Rib:Gadcwf8Rib:Gad8Rib:Ghzadc9Gfhdarc98fgrmbkkaeaz:Aaza8FE85ibxdkdndnaxcb9omb9ebbbbbbbbhzxekdndnaxciGci9hmb9ebbbbbbbbhzaxhoxekaxcefciGhravc:Gefaxcitfhd9ebbbbbbbbhzaxhoinaocufhoazad8Rib:Ghzadc94fhdarcufgrmbkkaxci6mbaocefhraocitavc:Geffc9OfhdinazadcKf8Rib:Gadczf8Rib:Gadcwf8Rib:Gad8Rib:Ghzadc9Gfhdarc98fgrmbkkaeaz:Aaza8FE85ibav8Ri:Geaz:Hhzcehddnaxce9imbaxciGhodnaxcufci6mbaxc;8FFFrGhHavc:Gefcafhdcbhrinazadc9Of8Rib:Gadc9Wf8Rib:Gadc94f8Rib:Gad8Rib:GhzadcafhdaHarclfgr9hmbkaoTmearcefhdkavc:Gefadcitfhdinazad8Rib:Ghzadcwfhdaocufgombkkaeaz:Aaza8FE85iwxekaeaz:A85ibaeah:A85izaeav8Ri:Oe:A85iwkavc:Wlf8Kjjjjba5crGk:ediiue98eu8Jjjjjbcz9Rgd8Kjjjjbdndnab:8gicFFFFrGglc;A:F:K;Ul0mbaeab:7gvav9e:d;i;j9T8W9F;KZ:I9ebbbbbbUJ:G9ebbbbbbU;d:Ggv9ebbb9q;7h;5:;:I:Gav9e9J9I8A9H:0z9r:::I:G85ibav;8dhlxekdnalcjjj;8r6mbaeabab:t:785ibcbhlxekadalalcL4c;Q9:fgocLt9R:::785iwadcwfadaocecbz:kjjjbhlad8Ribhvdnaicu9kmbaeav:A85ibcbal9Rhlxekaeav85ibkadczf8Kjjjjbalk;piiiue99e988Jjjjjbcz9Rge8Kjjjjbdndnab:8gdcFFFFrGgic;A:F:K;6i0mbJbbjZhlaicjjj;mi6meab:7z1jjjbhlxekdnaic;r:N;T:dl0mbdnaic;K:x;Bjl6mb9eKR9e9u;7hDn9eKR9e9u;7hD;aadcb9iEab:7:Gz1jjjb:mhlxdkab:7hvdnadcu9kmbav9eKR9e9u;7h;5Z:Gz:jjjjbhlxdk9eKR9e9u;7h;5Zav:Hz:jjjjbhlxekdnaic;v;J1:hl0mbdnaic;G;B:;:fl6mb9eKR9e9u;7hYn9eKR9e9u;7hY;aadcb9iEab:7:Gz1jjjbhlxdkdnadcu9kmb9e;sh8Zu98;zO;aab:7:Hz:jjjjbhlxdkab:79e;sh8Zu98;zO;a:Gz:jjjjbhlxekdnaicjjj;8r6mbabab:thlxekabaecwfz:ljjjbhiae8RiwhvdndndndnaiciGPlbedibkavz1jjjbhlxikav:Az:jjjjbhlxdkavz1jjjb:mhlxekavz:jjjjbhlkaeczf8Kjjjjbalk:Uebdndnaecjw9imbab9ebbbbbb;Gu:IhbdnaecFs9pmbaec:b94fhexdkab9ebbbbbb;Gu:IhbaecpLaecpL6Ec:c9Wfhexekaec:b949kmbab9ebbbbbb9Gi:Ihbdnaec:49W9nmbaec;jrfhexekab9ebbbbbb9Gi:Ihbaec;W9Oaec;W9O0EcMsfhekabaecFrf:T9c80:g:;:Ikk;mQdbcj:Gdk:WQebbbdbbbbbbbebbbibbblbbblbbbobbb:d;5:Ib9e9o9Ub;88PXb;r9x8Nb;D80;1b9I;B;ab88:z:vbc:qJb9J9r;:b:7;E:Rb:39H;fb869U8Kb;s9n9cb6o;GbD;Q8Ub3M;rb;R5;:b8P:X3b;O8::Nb;181:cb9e:78Ub:C;P:eb:08M9Wbc9:9Fb;w:r85b9t:d85b:C;085b:l9F:eby;5:9b;48F87b;EF:xbs:yvbH8V;Vbq9A:lb9T8F9Tb;p9:BbD;l8NbS9p:3b:E9MZbR;Q9Fb:68N91b;L;R;hb8997;Xb;385rbM9s:kb;79R;Qb8F:X9Fbw9D:nb8Wi9wb97;8Sb;W:R9Rba:8;pbB;0:Ab;J:P5b9E9H:rbwE;Mb:f:zWb:GC9Fb:nn9Obj;yFb8N79nboo8Xb;k9wXb;j:O7b97;I9Gb9R:m;abY;e9hb;n9N;dbD;O;Cb9z:dIb:l4;eb:M3:wb9e:V;DbY9x;rb:L8:vbvrFb8Z9:Zb;c8Y;Ob:y9p;Eb:7998Yb8M89;db8E9R;Vb:F;49Eb818F86bu;Y;kb;X:h5b98:qhbf8K98b;v9U;6b8WR93bX87Jb:1C;gb;dY:Db:T;e;cb8S9ncbxb9Db:g99Sb;JGRb:B;g:Ab8Z9Ibb:0;s98b:0:N:xb839v;vb;x8:;2b:JzKb9n4;8b9K:DIb9W;x:Rb9J98;4b96:W9xbLX;Nb;a69wb87;w;zb:N:eUb8K8J;lb;w:k93b9A9u8Jbb8F:5b;XqEbY;o;Fb:F8XFb9M8Efb:z9x9Hb:S;79hb9:u;ybgW:3b8Y;O:jb;M:;9Gb;V;e;nb2BDb9DZ;ubQ;E;xb9y87;Eb;E:BMb;sgyby:g;Ob;I9y9nb;g;k8Ybw;JQb;G99;lbL;a9qb;Z5:NbK;G9Bb8UA80b:dO9Ib:d9ieb;1:o9Bb:T:Wub8E;P;Yb9i9kJbz9N;tb:Q;D;yb:U9F9cbf9H;obqy:Kb;t:z:0bo:M;Yb9C93ub:J;c:db9H881b:k794b:V:m9Ab9V;x:9bR:M9Jb;0:;;lb:n:b;Vb8M;b9Nb9v;kTb;k;zBby:O;sb;c9H:nbO;j93bl8MCbOS:Bb;e9z;eb;i;f9eb9n:Y:rbbL;Zb;uJ:Tb8P6;Lbp;vzbb::;8b8EN;mb9W;o;UbA8:;1b;S;Xjb:Z;N;db;h;4yb:tvNb;bG8:b8UD:ZbkT;Zb1O:Cb:Ra97b8U:1:Fb9hM;cb978Y8Vbx9v9TbV:N:qb9R;N8Fb8X;l:wb95Q9kbc95;Ib;0;F:jb;ON:xb;I;M:eb:z8X:xb1;T9Rb9F9FBb:7pPb9i:A:0b9N:K2bGV9cb:n9D8Yb:FX:4b:8;LDb:n8X8Lb;3t85b8Wv3bmxeb0w9Ob8S;U9yb9h:Q:qbt;Ndb:9;w8Kb;399:Mb9U9iVb:FQ;Vb:oN:Mb:0:r;2b;r9t9rb;pq;Yba:y8Zb;109:b:Y9J9Ob;D8:9Fbn9Dib:f:jub9v9s8Pb839K;ab9T;yzb8Y9i8Yb9B9m91b9oG;ubT9u9UbkD;bbI;19PbC9M;vb8Nr:Db9Dl9qb:087;Bb;Q4;fb:h;5Lb69R99b58N:6b:w9P8Pb;g;m:Sb:TC9ub:q;Ifb1;z:jb8SV9qbl:K::b93rNb;Z8W9Wbb;88Nb;QG:Ob9M;c6b9K;G89b:x;D:db:JZ:xbJNpbm:g:mb8Xc;EbM85:Db;D9W:mbL:3;Nbw;F87bX838Rb9Cj:Gb9Aj:tbzHMbs;O;yb2j:Vb;BF0bU:qsb9zK4b9I:LXb9H;l:7b;h:j:5bzn:9b;s;Ylb6918Nb;R:2;2b;Bg:7bqC:Qb:j8M8Vb9K:d4bD878ZbPN8Ab9r86:Qb5:J;cb:V;T:Ub9C8MOb9T;c9nbR96:Cb;a9w:xbiZ:dbD;W;2b8Rn:mb9T8X:zb85:0rbxaXb;y;d9Bb;1M;eb;g:T0b9o;k:Lb:N83;nb;M:PBb:RMNb;D9c9ObY9J;Eb4:m;Vb9O:l9sb;8;B83b:U:H:Rb;FX8Xbb:U:Hbx;7;Ab9K9n9Mb;Tv:3b8PW8Wb9x9w:;b9hF86bf;5:5b91::;Zby:t;Fb:Rj8Wb9M:m;2bl;lXb;6gob;z;K5b89:Z:Kb9xE:pbB;nDb9o9c;PbA:::Kb8Z8J:1b;W:Q8Ab9pW:Ob;s;b:LbkZsb9B94;nb8J;54b97:llb:jLVb;g:M9tb9V9U;Ib;V;Rbb:B9k9yb;e;A:3b:Q9M:6b4;p;pb;rd5b:X;XRb:m:z;bb;d:T93b:g9i;Ab;39D:Gb;gj;0b:S;W8Vb;D;S:AbZ9C:8b;q;E9Tb:q;h8FbI;B:2b:J8L86bb:V:Ab:T9t:tb:29xlb8PR:0b0j9:b;Ar:Nb4:QPb979z:HbQOIb;C:3Rb;6;Lpb:j;B;:b:j::pb;K42bo:P;8b8:j9Wb:f9UXbp:hFby8:rb9H9N8ZbIK:gb9n:9;Qb:Z;N:Vb:p9T9Ub:v9N85b8X:;9Bb:e;x9ib8W;FQb;hRJb8L9H81b;j9W;ob8W;l:4b:;2pb:Kb:Ibv2;Kb9A;D:Gbh9V9hb9IO;sb:59C:eb9W9H6b9R9w;Gb:z9seb9q9v83b8E;v:3b8Z;X;ebA9U9Fb9D8W;Kb:f8U:Pb5:Y;db:H8YBbw:3:Kb;Q:X;ubQ;3hb:p9P;Kb8NF93bxijb:nnRb9p;n:Gba:L:zb:Z:I;tb8V9Dqb:0;59cbH;A;lb99::;qb:B;B;bb:RL:9b;k:I:bbwf9Cb8U9vLb8Nb9vbuC;Wb;Hr:gbCk9Kb:wc:nb:h::;Eb;ApIb9R8L:2b97:j80bv;Z;:b:5:;:Eb9Of9pb9kI:Ob9p;e9AbR;4:8b;x9A:yb;0;h:vbm9n:nba86:Mb:K9x9FbCZ:XbjU:vb;maebG;D:gb;j;E:2b:;9G;1b9nWHber9Rb:m:W:Sb:Y;a;qb9r9v9ib8E;7Pb:vV;db:Jo87b;an81bo;C97b;GT;mb9o8P;6b;w;k;ib;O;Zcb989K;Eb:B9K;yb;z::8Xb:K:x;db939y;ub9P;J;fb;W;AAb:68688bSKSb9v919Fb;s:9;1b9UM;gb:S8U9DbP9e;Tb38:9cb9H;e:hb8Pp;Pb;N;w;Zbg98;kb9V:r81bw;G;fbF;x:nb9Uf;Ib:Wp;gb:tw;bb989Dtb9R:T:Yb;n9U:Db8:V97b;gHfb;3;p:Pb8P7;Fb:1;j:6b:3b9rb;I:Ymbt:68Kb;L999Gbt;y:kbmX8Sb:bKxb9:9MNbe8PQb:F964bpp::b9wT;Vb;z9:Bb;S;zAb:l:6:5b;e:x;8b8X:O8Nb;X9U;dbN;fBb;y:O9wb:0:O:1b;p;mPbO:jRb9V9x80b8S9w:jb:z;o;Jb;wa:5b9R9E:Qb8:I:CbH9F;mbpk9kb;H;0;7b:o879Tb;I:g8Sb;P;u:eb;8:0:Pb;V;U;rb8U81;jb8V859HbUh9ebE;z;ib:b;8qb;79kfb8V3;yb9t:0:eb9o:z:mb9ug;mbI9v;Cb;a;g;wbkY:wb8A9W:4b9P:v9Kb8M9A9GbZ9s;UbuHsb;0:1Hb;8;l;1b80:8Rb80:8;Ub;O9D;mb;D9E9Gb9N:o:BbM8Z;Vb;jL:4b9H9y:Bb;H9x:8b9r:d;gb;y8:zb;DG9ibR3;Db:VK:Hbh8SSb9z;Z;xb;z96:yb:E9u;ab9p:g;6b9wo;8b;L95:Ub:jgBbU:Tgb9N:t;Cb9v;O:Qb:c8MUb;k;N:Bb9rm:Kb:z8Z:Xb:P;xPb9Pv9ibW:Y;Wbu1:Nb19m:xb;5;rBbhM:Zb97:c9kb:y;phbn:F;Cb;C9h9vb;Ht86b9N;R9cb;::D;Fb9E;u9Fb979N:Kb:6:S96b9v;2:Ib8R18Jbc:69vb9z9UwbhI:gb859h:db:j;J;Mb;L:E;ub6;7nbF9w;Pb3s;kb;f9z:kbN;68Rb;t;b;fbs;f;pb;B9A:Ub9h;f:gb:fJ9Ibh:g87b8S95Nbz9H:hbI9m97bj8S8AbJ:;Ob18M:qb9488:jb:O;e;Kb;L;B97b;e86;cb8M;0;Qb;39N:kbmM:;bW:J8Rb89:t:Xb:998kb:K9r;Cb8N;D9Jb9P;H;Db:ANYb:O8P:vb9O;oybD;T:0b9e:Fab9o:y;kb9W:c9Jb9:988Jbs:58Yb:N;1:obC9w;Nbh;Xwb:1:DIb9V9:9nb:LY9rb:1;5:Rb:c;F;wb:w;D9HbQBdb;e86:Fb:d:I:HbV;T9Tb85:n96b:c:4:Pb9R8Y9CbS8N9Bbb80;Tb;sb93b;8;09vbe9z9nb;GGjbbbbbbbbbbbbn;7h;5ZbbbbR9et8:bbbj:yS;488bbb9G9r;m9487bbbj:dE;W85bbbna8L96Ubbbjg:c;JBbbbb5;Z9P81bc:W:2dkxebbbdbbbn:Bbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,a=WebAssembly.instantiate(n(u),{}).then(function(p){t=p.instance,t.exports.__wasm_call_ctors()});function n(p){for(var M=new Uint8Array(p.length),y=0;y<p.length;++y){var g=p.charCodeAt(y);M[y]=g>96?g-97:g>64?g-39:g+4}for(var x=0,y=0;y<p.length;++y)M[x++]=M[y]<60?e[M[y]]:(M[y]-60)*64+M[++y];return M.buffer.slice(0,x)}function r(p){if(!p)throw new Error("Assertion failed")}function s(p){return new Uint8Array(p.buffer,p.byteOffset,p.byteLength)}function c(p,M,y,g,x,m,w,_,T,P){var f=t.exports.sbrk,v=f(M*16),S=p?f(p.byteLength):0,I=f(y.byteLength),N=f(m.byteLength),O=f(_.byteLength),X=new Uint8Array(t.exports.memory.buffer);p&&X.set(s(p),S),X.set(s(y),I),X.set(s(m),N),X.set(s(_),O),t.exports.meshopt_generateTangents(v,S,M,I,g,x*4,N,w*4,O,T*4,P),X=new Uint8Array(t.exports.memory.buffer);var Y=new Float32Array(X.buffer,v,M*4).slice();return f(v-f(0)),Y}function l(p,M,y,g,x,m,w){var _=t.exports.sbrk,T=_(M*12),P=p?_(p.byteLength):0,f=_(y.byteLength),v=new Uint8Array(t.exports.memory.buffer);p&&v.set(s(p),P),v.set(s(y),f),t.exports.meshopt_generateNormals(T,P,M,f,g,x*4,m,w),v=new Uint8Array(t.exports.memory.buffer);var S=new Float32Array(v.buffer,T,M*3).slice();return _(T-_(0)),S}var h={Compatible:1,ZeroFallback:2};return{ready:a,supported:!0,generateTangents:function(p,M,y,g,x,m,w,_){r(p===null||p instanceof Uint32Array||p instanceof Int32Array||p instanceof Uint16Array||p instanceof Int16Array),r(p===null||p.length%3==0),r(M instanceof Float32Array),r(M.length%y==0),r(y>=3),r(g instanceof Float32Array),r(g.length%x==0),r(x>=3),r(m instanceof Float32Array),r(m.length%w==0),r(w>=2),r(M.length/y==g.length/x),r(M.length/y==m.length/w),r(p!==null||M.length/y%3==0);for(var T=0,P=0;P<(_?_.length:0);++P)r(_[P]in h),T|=h[_[P]];var f=M.length/y,v=p?p.length:f,S=p===null||p.BYTES_PER_ELEMENT==4?p:new Uint32Array(p);return c(S,v,M,f,y,g,x,m,w,T)},generateNormals:function(p,M,y,g,x){r(p===null||p instanceof Uint32Array||p instanceof Int32Array||p instanceof Uint16Array||p instanceof Int16Array),r(p===null||p.length%3==0),r(M instanceof Float32Array),r(M.length%y==0),r(y>=3),r(p!==null||M.length/y%3==0),r(g>=0&&g<=Math.PI),x=x||0;var m=M.length/y,w=p?p.length:m,_=p===null||p.BYTES_PER_ELEMENT==4?p:new Uint32Array(p);return l(_,w,M,m,y,g,x)}}})();var Na=u=>document.querySelector(u),ci=Na("canvas"),ta=new URLSearchParams(location.search),he=ue,He=at,mo=u=>new he(u.x,u.y,u.z),Lt=Be.clamp,Ct=Be.lerp,Mm=()=>new Promise(u=>requestAnimationFrame(u));function xo(u){if(console.error(u),window.issue=String(u),Na("#intro").hidden=!1,Na("#status").textContent="\u52A0\u8F7D\u4E2D\u65AD \xB7 "+String(u).slice(0,450),go=!0,!Na("#retry")){let e=document.createElement("button");e.id="retry",e.style.cssText="display:block;margin:20px auto;padding:10px 28px;background:#142025;color:#f2deb4;border:1px solid #af8e5f;touch-action:manipulation",e.textContent="\u91CD\u65B0\u52A0\u8F7D",e.onclick=()=>location.reload(),Na("#status").after(e)}}var go=!1,zd={};async function _m(){let u=Ld();if(!navigator.gpu)throw Error("\u8BF7\u5728\u652F\u6301 WebGPU \u7684 Edge \u6216 Chrome \u4E2D\u901A\u8FC7\u672C\u5730\u542F\u52A8\u5668\u6216 HTTPS \u6253\u5F00");let e=await navigator.gpu.requestAdapter({powerPreference:"high-performance"}).catch(()=>null)||await navigator.gpu.requestAdapter();if(!e)throw Error("\u65E0\u6CD5\u4F7F\u7528 WebGPU\uFF0C\u8BF7\u6253\u5F00\u786C\u4EF6\u52A0\u901F\u6216\u6362\u7528\u652F\u6301 WebGPU \u7684\u6D4F\u89C8\u5668");let t=!e.features.has("texture-compression-bc")||!!navigator.userAgentData?.mobile||/Android|iPhone|iPad/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,a=await e.requestDevice({requiredFeatures:t?[]:["texture-compression-bc"]}),n=t?2048:4096,r=t?640:1280,s=t?360:720;a.onuncapturederror=i=>{go||xo(i.error.message)},a.lost.then(i=>{go||xo("\u56FE\u5F62\u8BBE\u5907\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u8BF7\u5173\u95ED\u5360\u7528\u663E\u5B58\u7684\u5E94\u7528\u540E\u91CD\u8BD5\u3002"+(i.message||""))});let c=a.queue,l=GPUBufferUsage,h=GPUTextureUsage,p=GPUShaderStage,M=[[13,18],[14,5,12,4]],y=t?512:2048,g=h.TEXTURE_BINDING|h.COPY_DST,x=M.map((i,o)=>a.createTexture({size:[y,y,i.length],format:t?o?"rgba8unorm":"rgba8unorm-srgb":o?"bc7-rgba-unorm":"bc1-rgba-unorm-srgb",mipLevelCount:t?10:12,usage:g})),m=new Map,w=0,_,T=new Promise(i=>{_=i}),P=Array.from({length:(navigator.deviceMemory||8)<=4?2:3},()=>Promise.resolve());async function f(i,o,b){let d=M.findIndex(ne=>ne.includes(i)),A=d<0?0:M[d].indexOf(i),k=o.fmt.endsWith("srgb")?"-srgb":"",[E,V]=await ul(b),z=Math.min(V.length,o.mips),ee=d>=0?x[d]:a.createTexture({size:[E,E],format:"rgba8unorm"+k,mipLevelCount:z,usage:g});for(let ne=0;ne<z;ne++,E>>=1)c.writeTexture({texture:ee,mipLevel:ne,origin:[0,0,A]},V[ne],{bytesPerRow:E*4},[E,E]);return ee.createView({dimension:"2d",baseArrayLayer:A,arrayLayerCount:1})}let v=Td(t,(i,o)=>{if(i==="lite.json"){_(JSON.parse(new TextDecoder().decode(o)).textures);return}if(m.has(i))return;let b=w++%P.length,d=P[b].then(async()=>f(+i,(await T)[+i],o));m.set(i,d),P[b]=d.catch(()=>{})});v.catch(()=>{});let S=ci.getContext("webgpu"),I=navigator.gpu.getPreferredCanvasFormat();S.configure({device:a,format:I,alphaMode:"opaque"});let N=(i,o,b)=>{let d=a.createBuffer({size:i,usage:o|l.COPY_DST});return b&&c.writeBuffer(d,0,b),d},O=(i,o,b,d=h.TEXTURE_BINDING|h.RENDER_ATTACHMENT)=>a.createTexture({size:[i,o],format:b,usage:d}),X={magFilter:"linear",minFilter:"linear",mipmapFilter:"linear"},Y=a.createSampler({...X,addressModeU:"repeat",addressModeV:"repeat",maxAnisotropy:8}),le=a.createSampler(X),te=a.createSampler({...X,compare:"less-equal"}),Q=(i,...o)=>a.createBindGroup({layout:i,entries:o.map((b,d)=>({binding:d,resource:b instanceof GPUBuffer?{buffer:b}:b instanceof GPUTexture?b.createView():b}))}),ge=(...i)=>a.createBindGroupLayout({entries:i.map((o,b)=>({binding:b,visibility:o==="vz"||o==="vf"?3:o[0]=="v"?p.VERTEX:o[0]=="c"?p.COMPUTE:o=="u"?3:p.FRAGMENT,...o=="u"||o=="cu"?{buffer:{type:"uniform"}}:o=="v"?{buffer:{type:"read-only-storage"}}:o=="s"||o=="d"?{sampler:{type:o=="s"?"filtering":"comparison"}}:o=="c"?{storageTexture:{access:"write-only",format:"rgba16float",viewDimension:"3d"}}:{texture:{sampleType:o.endsWith("z")?"depth":"float",viewDimension:o=="layers"?"2d-array":o=="3"||o=="c3"?"3d":o=="probes"?"cube-array":"2d"}}}))}),ie=ge("u","v","s","t","t","t","t","t","layers","layers"),W=ge("u","t","t","t","t"),Me=ge("u","t"),Te=ge("z","d","t","3","s"),Ee=ge("z","d","t","3","s","probes","t","u"),Qe=ge("t","z","v","vf"),se=ge("u","s","t","vz","t","t","u","t","t","z","u","t","3","vz"),Ue=ge("cu","c","cz","cz","ct","ct","c3"),_e=(...i)=>a.createPipelineLayout({bindGroupLayouts:i});async function je(i){for(let o=0;;o++)try{let b=await fetch(i,{cache:o?"reload":"default"});if(!b.ok)throw Error("\u8D44\u6E90 "+i+" "+b.status);return b}catch(b){if(o>=2)throw b;await new Promise(d=>setTimeout(d,450*2**o))}}let kt=await Promise.all(["valley","light","post"].map(async i=>{let o=a.createShaderModule({code:await(await je(i+".wgsl?v=14")).text()}),d=(await o.getCompilationInfo?.()||{messages:[]}).messages.filter(A=>A.type==="error");if(d.length)throw Error(i+d.map(A=>A.lineNum+": "+A.message).join(`
`));return o})),[wt,Oe,ut]=kt,Re="rgba16float",mt="depth32float",kn=[{arrayStride:20,attributes:["unorm16x4","snorm8x4","float16x2","unorm8x4"].map((i,o)=>({format:i,shaderLocation:o,offset:[0,8,12,16][o]}))},{stepMode:"instance",arrayStride:4,attributes:[{format:"uint32",offset:0,shaderLocation:4}]}],pe=(i,o,b=!1,d=!1,A=!1)=>a.createRenderPipelineAsync({layout:_e(...o),vertex:{module:wt,entryPoint:i==="river"?"vsWater":"vs",constants:d||b||i==="flux"?{rigid:1}:{},buffers:kn},fragment:{module:wt,entryPoint:i,constants:b?{terrain:1}:A?{needles:1}:{},targets:i==="shade"?[]:[{format:i==="flux"?"rgba8unorm":Re}]},depthStencil:{format:mt,depthWriteEnabled:!0,depthCompare:"less",depthBias:i==="shade"||i==="flux"?3:0,depthBiasSlopeScale:i==="shade"||i==="flux"?1.25:0}}),nt=(i,...o)=>a.createRenderPipelineAsync({layout:_e(se),vertex:{module:ut,entryPoint:"screen"},fragment:{module:ut,entryPoint:i,targets:o.map(b=>({format:b}))}}),we=a.createShaderModule({code:`
 @group(0) @binding(0) var<uniform> vp:mat4x4f;
 @vertex fn check(@builtin(vertex_index) i:u32)->@builtin(position)vec4f{
  return vp*vec4f(select(29.69,51.96,(i&1u)>0u),-3.26,select(40.7,184.9,i>1u),1);
 }`}),We=a.createRenderPipeline({layout:"auto",vertex:{module:we,entryPoint:"check"},primitive:{topology:"triangle-strip"},depthStencil:{format:mt,depthWriteEnabled:!1,depthCompare:"less-equal"}}),[ct,gt,aa,vt,Ie,Xi,Kt,na,li,hi,yo,qr,vo,Mo,_o]=await Promise.all([pe("solid",[ie,W,Ee]),pe("mirrored",[ie,W,Ee],!1,!0),pe("mirrored",[ie,W,Ee]),pe("flux",[ie,W]),pe("fs",[ie,W,Ee]),pe("shade",[ie,W]),pe("river",[ie,Me,Te,Qe]),nt("bright",Re),nt("grade",I,Re),nt("transport",Re,Re),pe("solid",[ie,W,Ee],!0),nt("diffuseGlow",Re),a.createComputePipelineAsync({layout:_e(Ue),compute:{module:Oe,entryPoint:"lamps"}}),pe("solid",[ie,W,Ee],!1,!0),pe("fs",[ie,W,Ee],!1,!1,!0)]),wo=a.createRenderPipelineAsync({layout:_e(ie,W),vertex:{module:wt,entryPoint:"vs",buffers:kn},depthStencil:{format:mt,depthWriteEnabled:!0,depthCompare:"less",depthBias:3,depthBiasSlopeScale:1.25}}),So=a.createRenderPipelineAsync({layout:_e(se),vertex:{module:ut,entryPoint:"haloVs"},primitive:{topology:"triangle-strip"},fragment:{module:ut,entryPoint:"haloFs",targets:[{format:Re,blend:{color:{srcFactor:"one",dstFactor:"one",operation:"add"},alpha:{srcFactor:"zero",dstFactor:"one",operation:"add"}}}]}}),Ao=a.createRenderPipelineAsync({layout:_e(se),vertex:{module:ut,entryPoint:"rainVs"},primitive:{topology:"triangle-strip"},fragment:{module:ut,entryPoint:"rainFs",targets:[{format:I,blend:{color:{srcFactor:"src-alpha",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"zero",dstFactor:"one",operation:"add"}}},{format:Re,writeMask:0}]}}),[Eo,Ji,Pn]=await Promise.all([wo,So,Ao]),Vt=await v,Ne=Vt.json(t?"lite":"valley");t&&_(Ne.textures),window.assets=Ne,await qi.ready;let Nn=Na("#status"),wa=Vt.bytes;Nn.textContent="\u6B63\u5728\u8FD8\u539F\u5C71\u6797\u6750\u8D28";async function To(i,o){let b=0;await Promise.all(Array.from({length:6},async()=>{for(;b<i.length;)await o(i[b++])}))}let R=[],F=Ne.meshes,[j,L,J]=await Promise.all(["pose","rig","ground"].map(wa));Ne.clips.push({name:"leap",duration:1.2,count:36},{name:"runJump",duration:1.2,count:36});let $=fl(J.buffer),re=Array.from({length:Ne.chunks},(i,o)=>Vt.take((t?"l":"g")+o+".bin",!1)),me=[];if(t){let i=Vt.json("banner");for(let o of["v","i"]){let b=Vt.take("banner"+o,!1);i[o]=[re.length,0,b.length],re.push(b)}F[59]=i}let ce=ul(Vt.take("bronze",!1));ce.catch(()=>{});function be(i,o,b=!1){let{tx:d,layer:A,format:k,base:E}=me[i],V=Ne.textures[i],z=0;for(let ee=b?0:E;ee<(b?E:V.mips);ee++){let ne=k.startsWith("rgba"),oe=Math.max(ne?1:4,V.w>>ee),de=Math.max(ne?1:4,V.h>>ee),xe=oe*(ne||k.startsWith("bc7")?4:2);c.writeTexture({texture:d,mipLevel:ee,origin:[0,0,A]},o,{offset:z,bytesPerRow:xe},[oe,de]),z+=xe*de/(ne?1:4)}if(z!==o.byteLength)throw Error("\u7EB9\u7406\u5206\u7EA7\u5F02\u5E38 "+i);R[i]=d.createView({dimension:"2d",baseArrayLayer:A,arrayLayerCount:1,baseMipLevel:b?0:E})}await To(Ne.textures.map((i,o)=>i.size?o:-1).filter(i=>i>=0),async i=>{let o=Ne.textures[i],b=t&&m.has(String(i))?null:Vt.take(String(i),!1),d=M.findIndex(z=>z.includes(i)),A=d<0?0:M[d].indexOf(i),k=o.fmt.endsWith("srgb")?"-srgb":"";if(t){R[i]=await(m.get(String(i))||f(i,o,b)),m.delete(String(i));return}let E=o.fmt==="RGBA32"?"rgba8unorm":o.fmt.startsWith("BC4")?"bc4-r-unorm":(o.fmt.startsWith("BC7")?"bc7-rgba-unorm":"bc1-rgba-unorm")+k,V=d>=0?x[d]:a.createTexture({size:[o.w,o.h],format:E,mipLevelCount:o.mips,usage:g});me[i]={tx:V,layer:A,format:E,base:Math.max(0,Math.log2(o.w/512))},be(i,b)});let[ve,Xe]=await ce,Ke=a.createTexture({size:[ve,ve],format:"rgba8unorm",mipLevelCount:Xe.length,usage:g});Xe.forEach((i,o)=>c.writeTexture({texture:Ke,mipLevel:o},i,{bytesPerRow:(ve>>o)*4},[ve>>o,ve>>o])),Nn.textContent="\u8FD8\u539F\u5C71\u6797\u4E0E\u57CE\u9619",await Mm();let qa=Ne.scene.find(([i])=>F[i].name==="\u6EAA\u6D41 \xB7 \u9A6C\u53E3\u9C7C");if(qa){let[i,o,b]=qa;Ne.scene.push([i,o,b,...new He().makeTranslation(-1.31,.009,31.76).elements.slice(0,15)])}let Sa=F.length-1,bt=[],Ki=Vt.json("guards"),di=i=>Ne.materials.push({kind:8,tint:{r:1,g:1,b:1},tx:[i,-1,-1,-1]})-1;for(let i of Ki){i.raw=Bh(await wa("guard"+i.role),i),i.mats=[];for(let[o,b,d]of i.textures){let A=await wa(o),k=1+Math.log2(Math.max(b,d))|0,E=a.createTexture({size:[b,d],format:"rgba8unorm-srgb",mipLevelCount:k,usage:h.TEXTURE_BINDING|h.COPY_DST}),V=0;for(let z=0;z<k;z++)c.writeTexture({texture:E,mipLevel:z},A,{offset:V,bytesPerRow:b*4},[b,d]),V+=b*d*4,b=Math.max(1,b>>1),d=Math.max(1,d>>1);i.mats.push(di(R.push(E)-1))}}for(let[i,o,b]of[[3,-1.6,78],[3,1.6,85],[3,47,108],[3,-4,147],[4,0,104],[2,10,96],[2,9,152]]){let d=Ki[i-2],A={role:i,x:(o-(i===2?2.91:0))*1.2,z:b*1.2,g:d,hp:i===4?528:i===2?112:145,pose:new Uint8Array(20*d.n),id:F.length,idx:Ne.scene.length};A.max=A.hp,bt.push(A);let k=(d.parts[0]+d.parts[1])*4;for(let E=0;E<d.n;E++)A.pose.set(d.raw.subarray(k+E*4,k+E*4+4),E*20+12);F.push({name:"\u5B88\u519B"+i,guard:A,count:d.n,parts:d.parts,lo:[-6,-6,-6],size:[12,12,12]}),Ne.scene.push([A.id,d.mats,0,...new He().elements.slice(0,15)])}let Bd=F.length,Yi={name:"\u5288\u88C2\u6811\u6869",count:37,parts:[108],lo:[-.5,0,-.5],size:[1,1,1]};F.push(Yi);let Dn=new Set,Ro=new Set,Fn=[],Xr=new Map;for(let[i,o]of Ne.scene.entries()){let b=F[o[0]];if(!/^(spruce1|tip39[01])$/.test(b.name))continue;let[d,A,k]=o.slice(-3);if(Math.abs(d)>88||k<5||k>223)continue;let E=Math.hypot(o[7],o[8],o[9])*b.size[1],V=d+"_"+k;Xr.has(V)||Xr.set(V,{p:new he(d,A,k),height:E,parts:[]});let z=Xr.get(V);z.height=Math.max(z.height,E),z.parts.push({i,m:b,mat:new He().fromArray([...o.slice(3),1])})}for(let i of Xr.values())i.height<.74||i.height>7.6||(i.hp=i.max=i.height<1.7?1:i.height<3.75?2:4,i.stump=Ne.scene.length,i.age=-1,i.shake=0,i.diameter=Lt(i.height*.047,.069,.31),Fn.push(i),Ne.scene.push([Bd,[20],0,...new He().makeTranslation(i.p.x,i.p.y,i.p.z).elements.slice(0,15)]));function jd(i,o){let b=new DataView(i.buffer),d=new Uint32Array(o.buffer),A=0,k=(E,V,z,ee,ne,oe,de,xe,C)=>{[V,z,ee].forEach((D,B)=>b.setUint16(E*20+2*B,65535*Lt(D,0,1),!0)),[ne,oe,de].forEach((D,B)=>b.setInt8(E*20+8+B,127*D)),new Uint16Array(i.buffer,E*20+12,2).set([In.toHalfFloat(xe),In.toHalfFloat(C)]),b.setUint32(E*20+16,4294967295)};for(let E=0;E<12;E++){let V=E*Math.PI/6,z=Math.cos(V),ee=Math.sin(V),ne=.88+.11*Math.sin(4.1*E);k(E,.5+.49*z,0,.5+.49*ee,z,0,ee,E/12,0),k(E+12,.5+.39*z,ne,.5+.39*ee,z,0,ee,E/12,1),k(E+24,.5+.39*z,ne,.5+.39*ee,0,1,0,.5+.39*z,.5+.39*ee);let oe=(E+1)%12;d.set([E,E+12,oe,oe,E+12,oe+12,36,oe+24,E+24],A),A+=9}k(36,.5,.86,.5,0,1,0,.5,.5)}let Io=0,Zi=0;for(let i of F)i.vert=Io,i.ind=Zi,Io+=i.count,Zi+=i.parts.reduce((o,b)=>o+b,0);let[_l,Gd]=t?[{},null]:[Vt.json("tiers"),wa("tiers")];for(let[i,o]of Object.entries(_l))F[i].tier=o,o.base=Zi,Zi+=o.n;let[wl,Vd]=t?[{},null]:[Vt.json("focus"),wa("focus")],Co=0;for(let[i,o]of Object.entries(wl))F[i].focus=o,o.base=Co,Co+=o.n;delete F[59].tier,delete F[59].focus;let Sl=N(Math.max(4,Co*4),l.INDEX),Jr=N(Io*20,l.VERTEX),Kr=N(Zi*4,l.INDEX);for(let i of Object.values(_l)){let o=new Uint8Array(i.n*4);qi.decodeIndexBuffer(o,i.n,4,Gd.subarray(i.offset,i.offset+i.length)),c.writeBuffer(Kr,i.base*4,o)}for(let i of Object.values(wl)){let o=new Uint8Array(i.n*4);qi.decodeIndexBuffer(o,i.n,4,Vd.subarray(i.offset,i.offset+i.length)),c.writeBuffer(Sl,i.base*4,o)}let ko=Array.from({length:72},()=>new _a);function Hd(i,o,b){let d=new Uint16Array(o.buffer),A=new Uint32Array(b.buffer),k=Ne.scene.find(ee=>ee[0]===F.indexOf(i)).slice(3),E=new He().fromArray([...k,1]),V=[];for(let ee=0;ee<i.count;ee++)V.push(new he(i.lo[0]+i.size[0]*d[ee*10]/65535,i.lo[1],i.lo[2]+i.size[2]*d[ee*10+2]/65535).applyMatrix4(E));let z=ee=>Lt(Math.floor((ee.z-40.8)/2),0,71);for(let ee=0;ee<A.length;ee+=3){let ne=V[A[ee]],oe=V[A[ee+1]],de=V[A[ee+2]];for(let xe=Math.min(z(ne),z(oe),z(de));xe<=Math.max(z(ne),z(oe),z(de));xe++)ko[xe].expandByPoint(ne).expandByPoint(oe).expandByPoint(de)}for(let ee of ko)ee.expandByVector(new he(.035,.21,.035))}let Al=([i,o,b])=>re[i].subarray(o,o+b);function Wd(i,o,b){let d=Ne.scene.filter(oe=>F[oe[0]]===i);if(d.length!==1||i.tier||i.focus||Math.max(...i.size)<23||b.byteLength<9e4)return;let A=new He().fromArray([...d[0].slice(3),1]),k=new Uint16Array(o.buffer),E=new Uint32Array(b.buffer),V=new Float32Array(i.count*3),z=new he,ee=new Int32Array(i.count);for(let oe=0;oe<i.count;oe++)z.fromArray(k,10*oe),z.set(i.lo[0]+i.size[0]*z.x/65535,i.lo[1]+i.size[1]*z.y/65535,i.lo[2]+i.size[2]*z.z/65535).applyMatrix4(A),z.toArray(V,oe*3),ee[oe]=Math.floor(z.x/10)+Math.floor(z.z/10)*1024;let ne=0;i.tiles=i.parts.map(oe=>{let de=new Map,xe=E.subarray(ne,ne+oe);ne+=oe;for(let H=0;H<xe.length;H+=3){let q=ee[xe[H]],G=de.get(q);G||de.set(q,G={key:q,n:0,box:new _a}),G.n+=3;for(let K=H;K<H+3;K++)G.box.expandByPoint(z.fromArray(V,xe[K]*3))}let C=Array.from(de.values()).sort((H,q)=>H.key-q.key),D=0;for(let H of C)H.box.expandByScalar(.023),H.start=H.next=D,D+=H.n;let B=new Uint32Array(D);for(let H=0;H<xe.length;H+=3){let q=de.get(ee[xe[H]]);B[q.next++]=xe[H],B[q.next++]=xe[H+1],B[q.next++]=xe[H+2]}return xe.set(B),C})}for(let i of F){let o=new Uint8Array(i.count*20),b=i.parts.reduce((A,k)=>A+k,0),d=new Uint8Array(b*4);i===Yi?jd(o,d):i.guard?d.set(i.guard.g.raw.subarray(0,d.length)):(qi.decodeVertexBuffer(o,i.count,20,Al(i.v)),qi.decodeIndexBuffer(d,b,4,Al(i.i))),(i.name==="Ravines46"||i.name.startsWith("Seated39_"))&&Wd(i,o,d),i.name==="Creek"&&Hd(i,o,d),c.writeBuffer(Jr,20*i.vert,o),c.writeBuffer(Kr,4*i.ind,d),t&&i.count>26e4&&await c.onSubmittedWorkDone()}re.length=0;let Po=await wa("banks"),El=F.find(i=>i.name==="Creek");if(Po.length!==El.count*16)throw Error("\u6EAA\u6D41\u6570\u636E\u4E0E\u7F51\u683C\u4E0D\u5339\u914D");let qd=N(Po.length,l.STORAGE,Po),Tl=()=>Ne.materials.map((i,o)=>{let b=i.tint,d=new Float32Array([b.r,b.g,b.b,o===33?6:o===21?5:i.name==="flagGold"?2:i.name==="flagJade"?3:i.name==="flagRed"?4:1,i.kind,+(i.tx[1]>=0),+(i.tx[3]>=0),o===76?El.vert:i.glow||0]);return o===76?Q(Me,N(32,l.UNIFORM,d),R[i.tx[0]]):Q(W,N(32,l.UNIFORM,d),...i.tx.map((A,k)=>k===2&&i.kind===20?Ke:R[A]||R[0]))}),Rl=Tl(),No=new Map,fa=new Float32Array((Ne.scene.length+1)*28);function fi(i,o,b){let d=new Le().getNormalMatrix(o).elements,A=o.clone().multiply(new He().makeTranslation(...b.lo)).scale(new he(...b.size));fa.set(A.elements,i*28);for(let k=0;k<3;k++)fa.set(d.slice(k*3,k*3+3),i*28+16+k*4)}let Yr=Ne.scene.length;Ne.scene.push([Sa,[Ne.clips[0].material],0,...new He().elements.slice(0,15)]);for(let i=0;i<Ne.scene.length;i++){let[o,b,d,...A]=Ne.scene[i],k=F[o],E=o+"/"+b,V=No.get(E);V||(V={m:k,id:o,mats:b,ids:[],isWater:b[0]==76},No.set(E,V));let z=new He().fromArray([...A,1]);fi(i,z,k);let ee=new ji(new he(...k.lo).addScaledVector(new he(...k.size),.5),Math.hypot(...k.size)*.5).applyMatrix4(z),ne=new _a(new he(...k.lo),new he(...k.lo).add(new he(...k.size))).applyMatrix4(z).expandByScalar(.67),oe=(k.tier?.error||0)*z.getMaxScaleOnAxis();/榫门|铜铰箱盖/.test(k.name)&&(ne.expandByScalar(1.7),ee.radius+=1.7),k===Yi&&(ne.expandByScalar(.6),ee.radius+=.6),b[0]===1&&(ne.expandByScalar(4),ee.radius+=4),V.ids.push({i,sphere:ee,box:ne,error:oe,focusError:(k.focus?.error||0)*z.getMaxScaleOnAxis(),lod:!1,max:d==9?36:d==12?62:d==13?76:450})}let Aa=[...No.values()];for(let i of Aa){let o=new Map;for(let d of i.ids){let A=d.sphere.center,k=i.ids.length<36?0:Math.floor(A.x/14)*1e4+Math.floor(A.z/14),E=o.get(k);E||(E={bounds:new _a,objs:[]},o.set(k,E)),E.objs.push(d),E.bounds.union(d.box)}i.batches=Array.from(o.values());for(let d of i.batches){d.reach=new _a,d.limit=0;for(let A of d.objs)d.reach.expandByPoint(A.sphere.center),d.limit=Math.max(d.limit,A.max);d.reach.expandByScalar(Math.max(...d.objs.map(A=>A.sphere.radius)))}i.terrain=i.mats.length===1&&Ne.materials[i.mats[0]]?.kind===1,i.masked=i.mats.some(d=>[2,10,34].includes(Ne.materials[d]?.kind));let b=/劈裂树桩|spruce1|tip39|榫门|铜铰箱盖/.test(i.m.name)||!!i.m.guard||i.id===Sa;i.live=i.mats.map(d=>d===33||b||[2,24,35,14,51,10,47,8].includes(Ne.materials[d]?.kind)),i.dynamic=i.live.some(Boolean),i.fixed=i.live.includes(!1)}Aa.sort((i,o)=>Number(i.masked)-Number(o.masked)||Number(i.terrain)-Number(o.terrain)||Number(o.dynamic)-Number(i.dynamic)||i.mats[0]-o.mats[0]);let Xd=Aa.filter(i=>i.dynamic),Jd=Aa.filter(i=>i.fixed),Kd=Aa.filter(i=>i.isWater);for(let i of Aa){i.spruce=i.m.name==="spruce1";for(let o of i.batches)for(let b of o.objs){let d=b.sphere.center,A=b.sphere.radius;b.minX=d.x-A,b.maxX=d.x+A,b.minZ=d.z-A,b.maxZ=d.z+A}}let ui=N(fa.byteLength,l.STORAGE,fa),bi=a.createTexture({size:[160,48,384],format:Re,dimension:"3d",usage:h.TEXTURE_BINDING|h.STORAGE_BINDING|h.COPY_SRC}),Ln=[0,1,2,3,4].map(()=>N(2160,l.UNIFORM)),Il=i=>Ln.map(o=>Q(ie,o,ui,Y,R[6],R[2],R[10],R[1],R[16],...x.map(b=>b.createView({dimension:"2d-array",baseMipLevel:i})))),Do=Il(t?0:2),Fo=O(2048,2048,mt),Cl=new He().set(1/128,0,0,0,0,0,1/128,-110/128,0,-1/160,0,.75,0,0,0,1),Zr=new He,kl=!1,sn=0,Pl=O(n,n,mt,h.RENDER_ATTACHMENT|h.COPY_SRC),Un=O(n,n,mt,h.TEXTURE_BINDING|h.RENDER_ATTACHMENT|h.COPY_DST),Nl=i=>a.createTexture({size:[r,s],mipLevelCount:i,format:Re,usage:h.RENDER_ATTACHMENT|h.TEXTURE_BINDING}),Lo=Nl(4),Uo=Nl(3),Dl=O(r,s,mt),on=O(2,2,Re),Fl=a.createShaderModule({code:`
 @group(0) @binding(0) var s:sampler;
 @group(0) @binding(1) var img:texture_2d<f32>;
 @vertex fn quad(@builtin(vertex_index) i:u32)->@builtin(position) vec4f{
   return vec4f(vec2f(f32((i<<1u)&2u),f32(i&2u))*2.-1.,0.,1.);
 }
 @fragment fn box(@builtin(position) p:vec4f)->@location(0) vec4f{
   return textureSampleLevel(img,s,p.xy*2./vec2f(textureDimensions(img)),0.);
 }`}),Ll=await a.createRenderPipelineAsync({layout:"auto",vertex:{module:Fl,entryPoint:"quad"},fragment:{module:Fl,entryPoint:"box",targets:[{format:Re}]}}),Yd=[null,null,Lo,Uo].map(i=>{if(!i)return null;let o=Array.from({length:i.mipLevelCount},(b,d)=>i.createView({baseMipLevel:d,mipLevelCount:1}));return o.slice(1).map((b,d)=>({view:b,source:Q(Ll.getBindGroupLayout(0),le,o[d])}))});function Ul(i,o){Ti(i,o);for(let{view:b,source:d}of Yd[o]){let A=i.beginRenderPass({colorAttachments:[{view:b,loadOp:"clear",clearValue:[0,0,0,1],storeOp:"store"}]});A.setPipeline(Ll),A.setBindGroup(0,d),A.draw(3),A.end()}}let Ol=O(n,n,"rgba8unorm"),zl=O(512,512,"rg8unorm",h.TEXTURE_BINDING|h.COPY_DST),Qi=new Uint8Array(512*512*2);for(let i of Aa)if(/^(fir\d|maple|spruce1|tip391)/.test(i.m.name))for(let o of i.ids){let b=o.sphere.center,d=o.box;if(d.max.y-d.min.y-1.34-(/spruce1|tip39/.test(i.m.name)?6:0)<2)continue;let k=Math.max(2,Math.min(16,(d.max.x-d.min.x+d.max.z-d.min.z-2.68-(/spruce1|tip39/.test(i.m.name)?12:0))*.56)),E=256+b.x*2,V=256-(b.z-110)*2;for(let z=Math.max(0,Math.floor(V-k));z<=Math.min(511,V+k);z++)for(let ee=Math.max(0,Math.floor(E-k));ee<=Math.min(511,E+k);ee++){let ne=2*(z*512+ee),oe=Math.max(0,1-((ee-E)**2+(z-V)**2)/(k*k));Qi[ne]=Math.min(255,Qi[ne]+oe*oe*185),oe>0&&(Qi[ne+1]=Math.max(Qi[ne+1],Math.min(255,(d.max.y+8)*4)))}}c.writeTexture({texture:zl},Qi,{bytesPerRow:1024},[512,512]);let Bl=a.createTexture({size:[128,32,64],dimension:"3d",format:Re,usage:h.COPY_DST|h.TEXTURE_BINDING}),jl=Q(Ue,Ln[0],bi,Fo,Un,Ol,zl,Bl),Zd=await a.createComputePipelineAsync({layout:_e(Ue),compute:{module:Oe,entryPoint:"nearField",constants:{taps:t?24:64}}}),Qr=new Uint32Array(512);Ne.lamps.filter(i=>i.w>0).forEach(({x:i,z:o},b)=>{for(let d=0;d<64;d++){let A=1<<(b&31),k=4*d+(b>>5);Math.abs(i-(d*4-126))<6.13&&(Qr[k]|=A),Math.abs(o-(d*4-14))<6.13&&(Qr[256+k]|=A)}});let Gl=N(Qr.byteLength,l.UNIFORM,Qr),Vl=a.createTexture({size:[256,256,18],mipLevelCount:9,format:"rgba16float",usage:h.COPY_DST|h.TEXTURE_BINDING}),Oo=O(128,128,"rg16float",h.COPY_DST|h.TEXTURE_BINDING);{let i=jh(Vt.take("transport.bin",!1)),o=0;for(let b=0;b<3;b++)for(let d=0;d<=8;d++){let A=256>>d;c.writeTexture({texture:Vl,mipLevel:d,origin:[0,0,6*b]},i,{offset:o,bytesPerRow:8*A,rowsPerImage:A},[A,A,6]),o+=48*A*A}if(i.length!==o+65536)throw Error("\u53CD\u5C04\u63A2\u9488\u4E0D\u5B8C\u6574");c.writeTexture({texture:Oo},i,{offset:o,bytesPerRow:512},[128,128])}let Hl=Vl.createView({dimension:"cube-array"}),Qd=Q(Te,Un,te,Lo,bi,le),Wl=Q(Ee,Un,te,Uo,bi,le,Hl,Oo,Gl),$d=Q(Ee,Un,te,on,bi,le,Hl,Oo,Gl),ql=await wa("field"),ef=fl(ql.buffer),Xa=(i,o)=>{let b=Math.floor((i-29)/.09375),d=Math.floor((o-40.8)/.09375);return b>=0&&b<256&&d>=0&&d<1536&&ef[(d*256+b)*4+3]>.008},$i=await Ud(a,ql,await(await je("surge.wgsl?v=14")).text(),le),Xl,$r,Da,cn,es,ts,as,Jl,ns,is,zo,rs,Kl,Yl,St=0,Zl=N(64,l.UNIFORM),Ql=N(64,l.UNIFORM),$l=new He,xt,lt,ln=new Vr(62,16/9,.08,420),ss=new Vi(-41,41,41,-41,.1,212);ln.coordinateSystem=ss.coordinateSystem=Ma;let tf=new He().makeScale(1,1,-1);function Bo(){let i=Math.max(1,innerWidth)/Math.max(1,innerHeight),o=t?Math.max(8,Math.min(1080,Math.round(innerHeight*Lt(devicePixelRatio||1,2.15,3)),Math.round(2260/i))):Number(Na("#res").value),b=ta.has("test")&&!t?2560:Math.min(a.limits.maxTextureDimension2D,Math.max(8,Math.round(o*i)));if(Da&&xt===b&&lt===o)return;if(xt=ci.width=b,lt=ci.height=o,ln.aspect=xt/lt,ln.updateProjectionMatrix(),ss.updateProjectionMatrix(),Da)for(let A of[Da,cn,es,ts,as,ns,is,$r,...rs])A.destroy();Da=O(xt,lt,Re,h.TEXTURE_BINDING|h.RENDER_ATTACHMENT|h.COPY_SRC),cn=O(xt,lt,mt,h.TEXTURE_BINDING|h.RENDER_ATTACHMENT|h.COPY_SRC),es=O(xt,lt,Re,h.TEXTURE_BINDING|h.COPY_DST),ts=O(xt>>3,lt>>3,Re),as=O(xt>>2,lt>>2,Re),rs=[O(xt,lt,Re),O(xt,lt,Re)],$r=O(xt,lt,mt,h.TEXTURE_BINDING|h.COPY_DST),Xl=$i.height.map(A=>Q(Qe,es,$r,qd,A)),ns=O(Math.ceil(xt/3),Math.ceil(lt/3),Re),is=O(Math.ceil(xt/3),Math.ceil(lt/3),Re);let d=(A,k,E,V)=>Q(se,Ln[0],le,Da,cn,A,k,Zl,E,V,Un,Ql,R[163],bi,Fo);zo=d(on,on,on,on),Jl=d(ts,on,on,on),Yl=rs.map(A=>d(as,A,ns,is)),St=0}let eh;Bo(),window.onresize=()=>{clearTimeout(eh),eh=setTimeout(Bo,t?135:40)},t&&window.visualViewport?.addEventListener("resize",window.onresize),Na("#res").onchange=Bo;let th=[0,1,2,3,4].map(()=>N(fa.length*4/28*2+64,l.VERTEX)),os=new Uint32Array(Ne.scene.length*2+16),hn=new si,On=100,U=new he(0,0,10.81),Ce=new he,Ht=new he,er=new he,Yt=new he,cs=Ne.lamps.filter(i=>i.w>0).map(i=>Object.assign(mo(i),{power:i.w})),dn=Array.from({length:6},()=>new Float32Array([0,0,-5,0])),fn=[],zn=0,tr=0,jo=new Float32Array([0,0,-5,0]);function ah(i){let o=As.foot(i).setY(0).clampLength(0,.402).applyAxisAngle(new he(0,1,0),At);return o.lengthSq()<.003&&o.set((i?1:-1)*.124,0,0),o}function ls(i){if(sn<.09||U.y<-3.29||U.y-it(U.x,U.z)>.205)return;let o=ah(dh%2);dn[zn].set([U.x+o.x,U.z+o.z,Ge,-i]),zn=(zn+1)%dn.length}function un(i,o,b,d="strike",A=0){Xa(i,o)&&(fn.length>=12&&fn.shift(),fn.push({x:i,z:o,power:b,type:d,start:Ge+A,axis:d==="strike"?Pt:At}),$i.add(i,o,b),dn[zn].set([i,o,Ge,b]),zn=(zn+1)%dn.length)}let ia=0,Bn=.292,ar=7.1,At=0,jn=14.25,Et=0,hs=1,wm=!1,Wt=-1,Ge=0,Sm=0,oa=0,Se=0,Ut=0,Ot=0,nh=0,pi=4,ke=9,ae=0,mi=0,$e=0,Tt=new Set,af=null,Fa=new he,Am=0;function it(i,o){let b=Lt(i*4+440,0,879.99),d=Lt(o*4+100,0,1159.99),A=(b|0)+881*(d|0);return b%=1,d%=1,Ct(Ct($[A],$[A+1],b),Ct($[A+881],$[A+882],b),d)}let nf=Vt.json("colliders"),ds=new Map,Gn=[],Go=[],rf=(i,o)=>Math.floor(i/5)+64*Math.floor(o/5);Ne.boxes.forEach((i,o)=>{let[b,d,A,k,E,V]=i,z=nf[o];if(/^榫门/.test(z)||E<.46||k*V<.09||z==="\u53F0\u57FA"||/关外新阶/.test(z))return;let ee=/^(fir|maple|shelf|moss|worn|outcrop|叠石|岩根)/.test(z),ne={x:b,z:A,bottom:d-E*.5,top:d+E*.5,rx:k*.48,rz:V*.48,round:ee};for(let oe=Math.floor((b-k/2-.5)/5);oe<=Math.floor((b+k/2+.5)/5);oe++)for(let de=Math.floor((A-V/2-.5)/5);de<=Math.floor((A+V/2+.5)/5);de++){let xe=oe+de*64;ds.has(xe)||ds.set(xe,[]),ds.get(xe).push(ne)}});function Vn(i,o,b,d=.225,A=!1){for(let k of ds.get(rf(i,o))||[]){if(A?k.top<=b||k.bottom>=b:k.top<=b+.445||k.bottom>=b+1.85)continue;let E=Math.abs(i-k.x),V=Math.abs(o-k.z);if(!(E>=k.rx+d||V>=k.rz+d)&&!(!k.round&&E>k.rx&&V>k.rz&&(E-k.rx)**2+(V-k.rz)**2>d*d)&&!(k.round&&(E/(k.rx+d))**2+(V/(k.rz+d))**2>1))return!0}return Gn.some(k=>ch(k,i,o,b,k.f,d))}function Hn(i,o,b=U.y){let d=it(i,o);return Math.abs(i)>88||o<5||o>223||d-b>.59||Vn(i,o,b)}function ua(i,o){let b=Math.ceil(Math.hypot(i.x-o.x,i.z-o.z)/.28);for(let d=1;d<b;d++){let A=d/b,k=Ct(i.x,o.x,A),E=Ct(i.z,o.z,A),V=Ct(i.y,o.y,A)+1;if(it(k,E)>V||Vn(k,E,V,.032,!0))return!0}return!1}function nr(i,o){let b=Math.max(1,Math.ceil(Math.hypot(i,o)/.16));i/=b,o/=b;for(let d=0;d<b;d++){if(!Hn(U.x+i,U.z+o)){U.x+=i,U.z+=o;continue}Hn(U.x+i,U.z)||(U.x+=i),Hn(U.x,U.z+o)||(U.z+=o)}}let Vo=!1,ih=0,ir=0;function sf(i,o){for(let b=5;b<7;b++)if(Math.abs(i-bt[b].x)<1.7&&Math.abs(o-bt[b].z)<2.12)return 3.228;return-100}let Ho=new he,rr=!1;function rh(){if(!(Ot>.03)){if(!Vn(U.x,U.z,U.y)){Ho.copy(U),rr=!0;return}for(let i=1;i<=21;i++)for(let o=0;o<16;o++){let b=o*2.39996,d=U.x+Math.cos(b)*i*.11,A=U.z+Math.sin(b)*i*.11,k=it(d,A);if(Math.abs(k-U.y)<.68&&!Hn(d,A,k)){U.set(d,k+.036,A),Ho.copy(U),rr=!0;return}}rr&&U.copy(Ho)}}let sr=[[-4,24],[-49,77],[52,82],[4,99],[-9,147]].map(([i,o])=>new he(i*1.2,it(i*1.2,o*1.2),o*1.2)),Wo=[[0,180],[60,133]].map(([i,o])=>new he(i*1.2,it(i*1.2,o*1.2),o*1.2)),or=new Set,La=120,bn=0,Wn=0,ba=!1,Ea=0,Ua=9,gi=!1,xi=[],pn=[],Ta=new Float32Array(12),sh={7:1.05,9:4.8,10:1.55,11:5},Em=[],qo=!1,cr=-1,Xo=Ne.scene.map((i,o)=>({o:i,i:o,name:F[i[0]].name})).filter(i=>["\u69AB\u95E8\u5DE6","\u69AB\u95E8\u53F3","\u94DC\u94F0\u7BB1\u76D6"].includes(i.name));for(let i of Xo)i.mat=new He().fromArray([...i.o.slice(3),1]),i.p=new he().setFromMatrixPosition(i.mat),i.sign=i.name==="\u69AB\u95E8\u5DE6"?-1:1,i.name==="\u94DC\u94F0\u7BB1\u76D6"&&Go.push({...i,index:sr.findIndex(o=>Math.abs(o.x-i.p.x)<.1&&Math.abs(o.z-i.p.z)<1),f:0});for(let i of Xo.filter(o=>o.sign<0)){let o=Xo.find(b=>b.name==="\u69AB\u95E8\u53F3"&&b.p.distanceTo(i.p)<3);Gn.push({p:i.p.clone().lerp(o.p,.5),open:!1,f:0,pair:[i,o],name:i.p.x<0?"\u897F\u5761\u9A7F\u820D":i.p.x>40?"\u4E1C\u6EAA\u5BA2\u820D":"\u677E\u5CAD\u8D26\u623F"})}function oh(i,o){return i.sign*Be.smoothstep(o,0,1)*1.815}function ch(i,o,b,d,A,k){if(Math.abs(o-i.p.x)>3||Math.abs(b-i.p.z)>3||d>i.p.y+3||d+1.7<i.p.y)return!1;for(let E of i.pair){let V=oh(E,A),z=E.mat.elements,ee=o-E.p.x,ne=b-E.p.z,oe=-E.sign*(z[0]*Math.cos(V)-z[8]*Math.sin(V))/1.2,de=-E.sign*(z[2]*Math.cos(V)-z[10]*Math.sin(V))/1.2,xe=Lt(ee*oe+ne*de,0,1.36);if((ee-xe*oe)**2+(ne-xe*de)**2<(k+.105)**2)return!0}return!1}function lh(i,o){fi(i.i,i.mat.clone().multiply(o),F[i.o[0]]),c.writeBuffer(ui,i.i*112,fa,i.i*28,28)}function hh(i,o=!1){for(let b of Gn){o&&(b.open=!1);let d=o?0:Lt(b.f+(b.open?1:-1)*i*1.35,0,1);if(!(!o&&(b.f===d||ch(b,U.x,U.z,U.y,d,.227)))){b.f=d;for(let A of b.pair)lh(A,new He().makeRotationY(oh(A,d)))}}for(let b of Go)!o&&(!or.has(b.index)||b.f===1)||(b.f=o?0:Math.min(1,b.f+i*1.7),lh(b,new He().makeRotationX(Be.smoothstep(b.f,0,1)*1.82)))}let ht=(i,o=1,b=1,d=0)=>{u.play(i,o,b,d),ta.has("test")&&window.sfx&&window.sfx.push([window.index,i,o,b,d])},fs=0,Oa=0,Zt=-1,us=0,dh=0;function bs(){Tt.clear(),cr=-1,af=null,Fa.set(0,0,0),Oa=0,gi=!1}let Rt=new uo,ps=[233,219],ms=U.clone(),lr=U.clone(),Jo=[0,1].map(()=>({ranges:new Float32Array(25),seen:!1,stamp:-1}));function of(i,o,b){let{x:d,z:A}=i.pos;for(let k=0;k<=24;k++){let E=b+.488692*(k/12-1),V=Math.sin(E),z=Math.cos(E),ee=i.pos.y+1,ne=(it(d+24*V,A+24*z)+1-ee)/24,oe=.6;for(;oe<24;oe+=.32){let de=d+V*oe,xe=A+z*oe,C=ee+ne*oe;if(it(de,xe)>C||Vn(de,xe,C,.032,!0))break}o.ranges[k]=Math.min(oe,24)}o.stamp=Ge}let Ja=0,Ko=!1,hr="",Yo=0,gs=0,mn=0,yi=!1,qn=0,fh=0,ca={god:!1,instant:!1,freeze:!1,calm:!1,noFX:!1,monitor:!1},Xn=0,uh=0,xs=0,pt=Fd({hero:U,guards:bt,ground:it,chests:sr,exits:Wo,loot:or,play:ht,clear:bs,climate:Rt,cmd:ys,get:()=>({gm:ca,res:xt+" \xD7 "+lt,fps:uh,yaw:ia,hp:La,charge:Yn,cool:Ta,lock:$e,action:ae,elapsed:Wn,finish:ba,observer:Ja,won:Ko,ending:hr,metres:Yo,peak:gs,alarm:mn,seen:yi,faces:ps,notice:bn,text:za("msg").textContent,near:Zt,hold:Oa,door:Gn.find(i=>i.p.distanceTo(U)<2.7),stick:Fa,airborne:bt.some(i=>i.hp>0&&i.lift>0),project(i,o,b){let d=new he(i,o,b).applyMatrix4(ga);return d.z>0&&d.z<1?{x:(d.x+1)*.5,y:(1-d.y)*.5}:null}})});function ys(i,o){switch(i){case"debug":if(o==="reset")for(let b in ca)ca[b]=!1;else Object.prototype.hasOwnProperty.call(ca,o)&&(ca[o]=!ca[o],ca.instant&&Ta.fill(0),ca.freeze&&(pn.length=0));break;case"note":la(o);break;case"reset":dr(-1);break;case"exit":if(pt.page==="hall"){la("\u5173\u95ED\u6D4F\u89C8\u5668\u6807\u7B7E\u9875\u5373\u53EF\u9000\u51FA");return}case"hall":dr(-1),Rt.reset(10.8,0,.086,.48),At=183*Math.PI/180,pt.open("hall");break;case"start":pt.open(""),fh=Math.atan2(Math.sin(At),Math.cos(At)),qn=.36;break;case"spin":At=o==null?183*Math.PI/180:At+o;break;case"observe":Ja=o,St=0,bs();break;case"move":Fa.set(o[0],0,o[1]);break;case"pan":ia+=o[0]*.184*Math.PI/180,Bn=Lt(Bn+o[1]*.147*Math.PI/180,-78*Math.PI/180,56*Math.PI/180),Wt=-1;break;case"zoom":ar=Lt(ar+o*.0048,2.06,8.4),Wt=-1;break;case"sword":cr=o?Ge:-1;break;case"act":br(o);break;case"use":o?(gi=!0,Tt.add("KeyE")):Tt.delete("KeyE");break;case"recover":U.copy(ms),Ot=nh=ir=0,$e=0,Se=0,rh(),lr.copy(U),la("\u5DF2\u8FD4\u56DE\u5B89\u5168\u4F4D\u7F6E");break}}function cf(i){Yo+=Math.hypot(U.x-lr.x,U.z-lr.z),lr.copy(U),!Ot&&rr&&ms.distanceTo(U)>4.2&&!Vn(U.x,U.z,U.y,.51)&&ms.copy(U),pt.record(),yi=!1;for(let o=0;o<2;o++){ps[o]=o?219+56*Math.sin(Wn*.51+2):233+52*Math.sin(Wn*.57);let b=bt[o+5],d=Jo[o],A=U.x-b.x,k=U.z-b.z,E=ps[o]*Math.PI/180;d.seen=b.hp>0&&A*A+k*k<576&&Math.cos(Math.atan2(A,k)-E)>.88295&&!ua(b.pos,U),d.seen&&(yi=!0),b.hp>0&&A*A+k*k<1600&&(Ge-d.stamp>.055||Ge<d.stamp)&&of(b,d,E)}if(mn=Lt(mn+i*(yi?23:-15),0,100),gs=Math.max(gs,mn),mn>=100){mn=41,la("\u54E8\u5854\u793A\u8B66");for(let o of bt)o.role!==2&&o.hp>0&&o.pos.distanceTo(U)<24&&(o.memory=4,o.last.copy(U))}}function lf(i){let o=Gn.find(E=>E.p.distanceTo(U)<2.7),b=sr.findIndex((E,V)=>!or.has(V)&&E.distanceTo(U)<2.65),d=Wo.findIndex(E=>E.distanceTo(U)<2.94);if(d>=0&&(b=5+d),(Zt!==b||Ua<.14||$e||Ot>0)&&(Oa=0),Zt=b,o)return gi&&(o.open=!o.open,ht(8,.75,o.open?.87:.74)),"E\u3000"+(o.open?"\u5173\u95E8":"\u5F00\u95E8")+"\u3000\xB7\u3000"+o.name;if(Zt<0||ba)return"";let A=pt.reason(Zt);if(A)return A;let k=pt.names[Zt];if(Tt.has("KeyE")&&!$e&&!Ot&&Ua>=.14?Oa+=i/(Zt===5?4:Zt===6?2:Zt===3?1.38:.83):Oa=0,Oa>=1){if(Oa=0,ht(8,1),Zt<5){la(pt.take(Zt)),La=Math.min(120,La+25);let E=sr[Zt].clone();E.y+=.8,Qt(14,E,.57,.64,.65).ember=!0}else Ko=ba=!0,hr="\u643A\u5370\u5F52\u6765",la("\u643A\u5370\u5F52\u6765\u3000\xB7\u3000\u4EF7\u503C "+pt.total()+"\u3000\xB7\u3000Enter \u518D\u6218",9999);return""}return"\u957F\u6309 E\u3000"+(Zt<5?"\u5F00\u542F ":"\u64A4\u79BB \xB7 ")+k+(Oa?"\u3000"+Math.round(Oa*100)+"%":"")}function la(i,o=2){za("msg").textContent=i,bn=o}function vs(i,o,b,d){let A=i.p,k=new he(Math.cos(i.dir||0),0,-Math.sin(i.dir||0)),E=new He().makeTranslation(A.x,A.y+.24-b,A.z).multiply(new He().makeRotationAxis(k,o)).multiply(new He().makeTranslation(-A.x,-A.y-.24,-A.z));for(let z of i.parts)o?Dn.add(z.i):Dn.delete(z.i),fi(z.i,new He().multiplyMatrices(E,z.mat),z.m),c.writeBuffer(ui,z.i*112,fa,z.i*28,28);d?Ro.add(i.stump):Ro.delete(i.stump);let V=i.diameter;fi(i.stump,new He().makeScale(V,.43,V).setPosition(A.x,d?A.y-.035:A.y-1.3,A.z),Yi),c.writeBuffer(ui,i.stump*112,fa,i.stump*28,28)}function hf(){for(let i of Fn)i.hp=i.max,i.age=-1,i.shake=0,vs(i,0,0,!1)}function df(){if([3,4,5,6,7,8,10,11].includes(ae))for(let i of Fn){let o=i.p.clone().sub(U);if(!(i.age>=0||Math.abs(o.y)>1.2||o.length()>(ae===7?4.2:3.26)||o.normalize().dot(Je)<(ae===7?.89:.41)||ua(U,i.p)))if(i.dir=Pt+.18*Math.sin(i.p.x),i.shake=.36,i.hp-=ae===11?2:1,i.hp<=0){i.age=0,i.shake=0,ht(13,.97);let b=i.p.clone().addScaledVector(Ra(i.dir),i.height*.78);i.tilt=Lt(Math.PI*.5-Math.atan2(it(b.x,b.z)-i.p.y+.06,.78*i.height),.99,1.76)}else ht(1,.61,1.31)}}function ff(i){for(let o of Fn)if(o.age>=0){let b=o.age;if(o.age+=i,b<.89&&o.age>=.89&&U.distanceTo(o.p)<15&&ht(1,.57,.65),o.age>=24&&U.distanceTo(o.p)>4){o.age=-1,o.hp=o.max,vs(o,0,0,!1);continue}if(b>5.2)continue;let d=Lt(o.age/.89,0,1);vs(o,o.tilt*d*d-.08*Math.sin(Lt((o.age-.89)*14,0,Math.PI)),(o.height+1)*Be.smoothstep(o.age,3.6,5.15),!0)}else o.shake>0&&(o.shake=Math.max(0,o.shake-i),vs(o,.077*Math.sin((.36-o.shake)*18)*o.shake/.36,0,!1))}function uf(){fn.length=0,Jn=0,fs=0,On=100,jo[2]=-5,hf();for(let i of dn)i[2]=-5;hh(0,!0),rr=Vo=!1,ir=0,pt.reset(),us=0,Zt=-1,$i.reset(),tr=0,Qo=0,xn=0,Ta.fill(0),qo=!1,cr=-1,mi=0,Ua=9,rt=dt=null,vi=pa=Yn=_s=gn=ae=0,pr=ma=-1,Qa.length=ra.length=0,La=120,Wn=0,ba=!1,or.clear(),Ea=0,bn=0,Ua=9,xi.length=pn.length=0;for(let i of bt)i.pos=new he(i.x,it(i.x,i.z)+(i.role===2?3.228:0),i.z),i.home=i.pos.clone(),i.last=i.pos.clone(),i.heading=new he(0,0,-1),i.retreat=!1,i.recoil=0,i.memory=0,i.order=null,i.delay=0,i.wrath=!1,i.lift=i.flash=i.up=0,i.hardHit=-5,i.prior=-1,i.transition=null,i.push=null,i.yaw=Math.PI,i.hp=i.max,i.phase=0,i.age=0,i.wait=.62,i.taken=!1,i.hit=!1,i.label||(i.label=document.createElement("div"),i.label.className="enemy",za("hud").append(i.label)),i.label.hidden=!0}let Jn=0;function Ms(i){ca.god||!La||Ua<.56||ke<.42&&ae===11||(ht(1,.86,.7),La=Math.max(0,La-i),Ua=0,pa=.66,La||(Jn=.001,hr="\u5012\u5730",bs(),$e=0,ae=0,Se=0,ke=9,ra.length=0,Qa.length=0))}function bh(i,o,b,d){let A=o.clone().sub(i.pos).setY(0);if(A.lengthSq()<.06)return!1;A.normalize();let k=Math.min(.26,b*d),E=-1/0,V;for(let ee of[0,.56,-.56,1.19,-1.19,1.66,-1.66]){let ne=A.clone().applyAxisAngle(new he(0,1,0),ee),oe=i.pos.clone().addScaledVector(ne,k);if(Hn(oe.x,oe.z,i.pos.y))continue;let de=i.pos.clone().addScaledVector(ne,.64),xe=A.dot(ne)+.13*ne.dot(i.heading)-(Hn(de.x,de.z,i.pos.y)?1.35:0);for(let C of bt)C!==i&&C.hp>0&&(xe-=Math.max(0,1.45-C.pos.distanceTo(de))*1.46);if(xe>E&&(E=xe,V=ne),xe>1.08)break}if(!V)return!1;i.heading.copy(V),i.pos.addScaledVector(V,k),i.pos.y=it(i.pos.x,i.pos.z);let z=Math.atan2(V.x,V.z)-i.yaw;return i.yaw+=Math.atan2(Math.sin(z),Math.cos(z))*(1-Math.exp(-d*13)),!0}function Zo(i){if(ua(i.pos,U))return!1;let o=i.pos.clone().add(new he(0,1,0)),b=new Wr(o,U.clone().add(new he(0,1,0)));return!bt.some(d=>d!==i&&d.hp>0&&b.closestPointToPoint(d.pos,!0,new he).distanceTo(d.pos)<.67)}function bf(i,o,b,d){if(i.delay-=b,i.lift>0)return i.order=null,i.delay=2.1,!1;let A=i.hp<=i.max*.5;if(!i.order&&(i.delay<=0||A&&!i.wrath)&&i.wait<=0&&i.phase!==2&&i.pos.distanceTo(U)<(A?12.5:4.65)&&!ua(i.pos,U)){i.wrath=A;let E=A?[0,-2.92,2.92].map(V=>{let z=U.clone().addScaledVector(new he(o.z,0,-o.x),V).addScaledVector(o,V?.8:0);return z.y=it(z.x,z.z),ua(i.pos,z)&&z.lerp(i.pos,.36),z.y=it(z.x,z.z),z}):[i.pos.clone()];i.order={t:0,targets:E,radius:A?2.02:4.21,next:0},d(i,7),i.yaw=Math.atan2(o.x,o.z),la(A?"\u8D64\u5370\u8FDE\u8BDB\u3000\xB7\u3000\u8FDC\u79BB\u843D\u5370":"\u88C2\u5730\u9707\u519B\u3000\xB7\u3000\u8DF3\u8DC3\u8EB2\u907F",1.14),ht(3,.63,.69)}if(!i.order)return!1;let k=i.order;if(k.t+=b,k.next<k.targets.length&&k.t>=1.13+k.next*.216){let E=k.targets[k.next++];Math.hypot(U.x-E.x,U.z-E.z)<k.radius&&Math.abs(U.y-E.y)<(i.wrath?2.22:.88)&&!ua(E,U)&&!ua(i.pos,E)&&Ms(i.wrath?24:27),ht(1,.96,.72),Qt(12,E.clone().add(new he(0,.28,0)),.58,i.wrath?.67:1,.94,0,i.yaw).ember=!0,Xa(E.x,E.z)&&un(E.x,E.z,1.48)}return k.t>1.63+.216*(k.targets.length-1)&&(i.order=null,i.delay=i.wrath?4.25:5.45,i.wait=1.04,d(i,0)),!0}function pf(i){fs-=i,bn-=i,Wn+=i,Ua+=i,Ea-=i;let o="";if(ba)return;if(Wn>360){ba=!0,hr="\u65F6\u9650\u5DF2\u81F3",la("\u65F6\u9650\u5DF2\u81F3\u3000\xB7\u3000\u6309 Enter \u91CD\u8BD5",9999);return}if(o=lf(i),ba)return;bn<=0&&za("msg").textContent!==o&&(za("msg").textContent=o),gi=!1;let b=(d,A)=>{A!==d.phase&&(d.phase=A,d.age=0,d.hit=!1)};for(let d of bt){d.blendDT=i,d.age+=i,d.wait-=i;let A=d.role===2,k=d.role===4;if(d.hp<=0){d.lift=0,b(d,5);continue}let E=U.clone().sub(d.pos),V=E.length();if(E.y=0,E.normalize(),d.flash=Math.max(0,(d.flash||0)-i),d.lift=Math.max(0,(d.lift||0)-i),d.push&&d.push.lengthSq()>.001){let de=d.pos.clone().addScaledVector(d.push,i);Hn(de.x,de.z,d.pos.y)||(d.pos.copy(de),d.pos.y=it(d.pos.x,d.pos.z)),d.push.multiplyScalar(Math.exp(-i*11))}let z=E.dot(Je),ee=ae===7?4.22:ae===10?1.45:3.58;if(!d.taken&&ae>=3&&ae<=10&&ae!==8&&ae!==9&&ke>=Ka[ae]&&ke<(ae===10?.4:Ka[ae]+.098)&&V<ee&&!ua(U,d.pos)&&(ae===10||z<-(ae===7?.92:ae===6?.65:.24))&&(d.taken=!0,ae===7&&!Ba&&(Yn++,$o=7,Ba++),tc(d,ae===7?58:ae===10?47:ae===6?67:42,ae===6)),d.hp<=0){b(d,5);continue}if(ca.freeze){b(d,0),d.wait=.35;continue}if(k&&bf(d,E,i,b))continue;if(d.flash>.04&&(!k||d.phase!==7)&&b(d,4),d.lift>0){b(d,4);continue}if(d.phase==4&&d.age<.29)continue;if(d.phase===2||d.phase===7){if(d.age>.51&&!d.hit&&(d.hit=!0,k&&(Qt(12,d.pos.clone().add(new he(0,.48,0)),.61,.69,.61,0,d.yaw).ember=!0),A&&Zo(d)?pn.push({p:d.pos.clone().add(new he(0,1,0)),dir:U.clone().sub(d.pos).normalize(),age:0}):!A&&E.dot(Ra(d.yaw))>.09&&V<(k?4.25:2.68)&&Ot<1.1&&!ua(d.pos,U)&&Ms(k?21:10)),d.age<1.04)continue;b(d,0),d.wait=A?2:k?.77:1.18}let ne=A?16:k?14:9;d.pos.distanceTo(d.home)>22.5&&(d.retreat=!0,d.memory=0),d.retreat&&d.pos.distanceTo(d.home)<.52&&(d.retreat=!1);let oe=!d.retreat&&V<ne+(d.memory>0?3.1:0)&&!ua(d.pos,U);if(oe?(d.memory=2.26,d.last.copy(U)):d.memory=Math.max(0,d.memory-i),!oe){let de=d.memory>0?d.last:d.home;!A&&de.distanceTo(d.pos)>.52?b(d,bh(d,de,d.memory?2.71:2.32,i)?1:0):b(d,0);continue}!A&&V>(k?2.45:1.72)?b(d,bh(d,U,k?3.55:3.18,i)?1:0):(d.yaw=Math.atan2(E.x,E.z),d.wait<=0&&(A?Zo(d):fs<=0)?(b(d,2),A||(fs=.81)):b(d,0))}for(let d of pn){if(d.age+=i,d.p.addScaledVector(d.dir,13*i),Ea>0&&zt){let A=d.p.clone().sub(zt),k=Ra(ja);if(Math.abs(A.dot(k))<.65&&Math.abs(A.x*k.z-A.z*k.x)<2.1&&A.y>-.2&&A.y<3.3){Qo++,ht(2,.94),xi.push({p:d.p.clone(),bearing:ja,age:0,side:-1,block:!0}),Qt(17,d.p,.41,.66),d.age=9;continue}}if(d.p.y<-3.332&&Xa(d.p.x,d.p.z)){un(d.p.x,d.p.z,.65),d.age=9;continue}if(it(d.p.x,d.p.z)>d.p.y||Vn(d.p.x,d.p.z,d.p.y,.025,!0)){d.age=9;continue}d.p.distanceTo(U.clone().add(new he(0,.95,0)))<.91&&(Ms(11),d.age=9)}for(let d=pn.length-1;d>=0;d--)pn[d].age>2.3&&pn.splice(d,1)}function mf(i){let{n:o,raw:b,clips:d}=i.g,[A,k,E]=d[i.phase],V=(i.phase<=1?i.age/k%1:Math.min(1,i.age/(i.phase===4?.42:i.phase===5?1.9:1.06)))*(A-1),z=E+Math.floor(V)*o*10,ee=E+Math.min(Math.floor(V)+1,A-1)*o*10,ne=V%1,oe=i.pose;i.prior!==i.phase&&(i.prior>=0&&(i.transition||=new Uint8Array(oe.length),i.transition.set(oe)),i.prior=i.phase,i.fade=i.age>.21||!i.transition?1:0),i.fade=Math.min(1,i.fade+i.blendDT/(i.phase===4?.068:i.phase===5?.108:.15));let de=Be.smoothstep(i.fade,0,1);for(let H=0;H<o;H++)for(let q=0;q<3;q++){let G=H*10+q*2,K=Math.round(Ct(b[z+G]+256*b[z+G+1],b[ee+G]+256*b[ee+G+1],ne));de<1&&(K=Math.round(Ct(yf(i.transition,H*20+q*2),K,de))),oe[H*20+q*2]=K,oe[H*20+q*2+1]=K>>8;let Z=H*10+6+q,fe=Ct(b[z+Z]<<24>>24,b[ee+Z]<<24>>24,ne);oe[H*20+q+8]=Math.round(de<1?Ct(i.transition[H*20+q+8]<<24>>24,fe,de):fe)}let xe=F[i.id];c.writeBuffer(Jr,xe.vert*20,oe);let C=i.pos.clone(),D=i.lift>0?Math.sin(Math.PI*Math.min(1,i.lift/1.1))*1.4:0;i.up=Ct(i.up||0,D,1-Math.exp(-23*i.blendDT)),C.y+=i.up,i.reactionAge=(i.reactionAge??1)+i.blendDT;let B=(i.recoil||0)*Math.sin(Math.min(1,i.reactionAge/.195)*Math.PI)*Math.exp(-7*i.reactionAge)*(i.role===4?.51:1);fi(i.idx,new He().makeRotationY(i.yaw).multiply(new He().makeRotationX(-B)).setPosition(C),xe),fa[i.idx*28+19]=i.hp<=0?-Be.smoothstep(i.age,0,1.3):Be.smoothstep(i.flash,0,.106)*.91,c.writeBuffer(ui,i.idx*112,fa,i.idx*28,28)}let Tm=["\u9A7F\u9053","\u66AE\u96E8","\u6EAA\u6D41","\u591C\u8425"],za=i=>document.getElementById(i);function dr(i){if((!Number.isInteger(i)||i<0||i>=Ne.views.length)&&(i=-1),gi=!1,za("msg").textContent="",Wt=i,uf(),St=0,Ot=nh=$e=oa=Ut=Ge=0,Se=0,ke=pi=9,At=0,i>=0){let o=Ne.views[i];U.copy(mo(o.hero)),Ce.copy(mo(o.pos)),Ht.copy(mo(o.aim)),jn=o.hour,Et=i===1?1:0;let b=Ht.clone().sub(Ce);ia=Math.atan2(b.x,b.z),Bn=Math.asin(-b.normalize().y),ar=Ce.distanceTo(Ht)}else U.set(0,it(0,10.81),10.81),ia=0,Bn=16.95*Math.PI/180,ar=7.34,jn=15.2,Et=0;Rt.reset(jn,Et,Et?.48:.12,Et?1:.56),sn=Et,Ja=Yo=gs=mn=qn=0,yi=Ko=!1,hr="",On=100,ms.copy(U),lr.copy(U),(i>=0||ta.has("test"))&&(Rt.mode=Rt.weather=Rt.wind=-1)}let Kn=[0,0,0,.54,.54,.53,.67,.57,.64,.58,.49,1.58],Ka=[0,0,0,.211,.202,.191,.236,.222,.225,.157,.11,.16],Qo=0,rt=null,Yn=0,$o=0,vi=0,pa=0,ma=-1,fr=0,Ba=0,Pt=0,_s=0,dt=null,Je=new he,ur=new he,ws=0,gn=0,ec=!1,ra=[],Ra=i=>new he(Math.sin(i),0,Math.cos(i));function ph(i){let o=null,b=1/0,d=Ra(ia);for(let A of bt){let k=A.pos.clone().sub(U),E=k.length();if(A.hp<=0||E>(i===11?7:i===10||i===7?6:4)||Math.abs(k.y)>2.2)continue;let V=k.normalize().dot(d);if(V<-.27&&E>2.6||ua(U,A.pos))continue;let z=E-2.2*V+(A===rt?-.53:0);z<b&&(o=A,b=z)}return o}function br(i){if(!(Jn||ba||pt.paused)){if($e>0||Se>=12&&Ut<.96){($e<.34||Se>=12&&Ut>.75)&&(i!==3||ma<0)&&(ma=i,fr=.35);return}if(Ta[i]>.001){Ta[i]<.135&&(ma=i,fr=.15);return}if(i===11&&!ph(i)){la("\u9760\u8FD1\u654C\u4EBA\u540E\u91CA\u653E",.76);return}if(!ca.instant&&sh[i]&&(Ta[i]=sh[i]),qo=Se>=3&&Se<=8&&ke<Kn[Se]+.072,Wt=-1,ma=-1,pr=-1,i===0){ht(0,.33,.62),ae=0,Se=oa>.24||Fa.lengthSq()>.01||["KeyW","KeyS","KeyA","KeyD"].some(o=>Tt.has(o))?13:12,Ut=0,Ot=.001,ih=U.y-.036,Vo=Se===13&&bt.slice(5).some(o=>o.pos.distanceTo(U)<8.4&&o.pos.y-U.y>1.8);return}_s<=0&&(mi=0),rt=i===9?null:ph(i),Se=i===3?3+mi++%4:i===7&&Yn>=2?8:i,Se===8&&(Yn=0),_s=1.26,Ut=ke=0,ae=Se,ac=!1,$e=Kn[Se],Ba=0,ec=!1,Pt=rt?Math.atan2(rt.pos.x-U.x,rt.pos.z-U.z):ia,ur.copy(U),Je.copy(Ra(Pt)),(i===9||i===11)&&ht(3,.47,i===9?1.38:.84);for(let o of bt)o.taken=!1;ra.length=0}}function gf(){ec=!0,pi=0,jo.set([U.x,U.z,Ge,Pt]),df(),U.y>=-3.29&&ls(1.17),ht(0,.65,ae===10?1.3:ae===7?1.12:.91),(ae===8||ae===10)&&ht(3,.7,ae===10?1.68:1.04);let i=U.clone();if(U.y<-3.28&&Xa(U.x,U.z)&&ae!==9){ht(6,.82,.81),un(i.x,i.z,.67,"foot");for(let o=-1;o<=1;o++){let b=Pt+o*(ae===7?.18:.58);un(i.x+Math.sin(b)*.84,i.z+Math.cos(b)*.84,o?.48:.89,"strike",.022*(o+1))}}if(Math.abs(i.y+3.36)<1.42&&i.x>24&&i.x<57){let o=ae===7?3.28:ae===9?1.52:1.87;for(let b of[-1,0,1]){let d=b*(ae===9?1.57:ae===7?.26:.88),A=i.x+Je.x*o+Je.z*d,k=i.z+Je.z*o-Je.x*d;Xa(A,k)&&!ua(i,new he(A,-3.36,k))&&un(A,k,ae===9?.68:b?.52:1.04,"strike",o*.033+.024*b)}}ae===9?(Ea=2.72,zt=i.clone().addScaledVector(Je,1.52),Xa(zt.x,zt.z)&&(zt.y=Math.max(zt.y,-3.4)),ja=Pt,Qt(6,i,.54,.81),Qt(9,zt,2.72,.82,.94,1.21)):ae===10?Qt(7,i,.318,.58,.74):ae===11?(Qt(8,i,.48),Qt(12,(rt?.pos||i.clone().addScaledVector(Je,2)).clone().add(new he(0,1.06,0)),1.24,.89,.76)):ae===8?(Qt(5,i,.5,1.06),dt=Qt(11,i.addScaledVector(Je,.38),1.21,.94,.88,1),dt.hit=new Set):Qt(ae-3,ae===7?i.add(new he(0,.81,0)):i,ae===7?.5:.491,1.07,.89)}function tc(i,o,b,d=!1){let A=Lt(((i.pos.x-U.x)*Math.cos(ia)-(i.pos.z-U.z)*Math.sin(ia))*.17,-.69,.69);ht(1,b?1.15:.87,b?.76:1.02,A),(b||d||ae===6)&&ht(19,b?.57:.38,b?.68:.86,A),i.recoil=b?.168:ae>=7?.101:.077,i.reactionAge=0,ht(b||d||ae===7?2:11,b?.64:.37,b?.78:.96),i.hp=Math.max(0,i.hp-o),!i.hp&&i.role===2&&(mn=0,la("\u5854\u54E8\u5DF2\u89E3\u9664")),i.wait=.59,i.flash=.106,d&&(i.lift=1.1),i.role!==2&&(i.push=i.pos.clone().sub(U).setY(0).normalize().multiplyScalar((b?5:1.9)*(i.role===4?.45:1))),vi=Math.max(vi,b?.082:ae===11?.027:ae===7||ae===6?.053:.032),pa=Math.max(pa,b?1:.48);let k=i.pos.clone().add(new he(0,(i.role===4?1.23:.98)+(i.up||0),0));Qt(ae===11?18:ae===7?16:14+mi%2,k,.43,b?.98:.74,.82),xi.push({p:k,age:0,bearing:Pt,heavy:b||d,side:mi%2?1:-1}),(b||d)&&(i.hardHit=Ge,i.hitAngle=Pt),i.hp||la(i.role===4?"\u76D1\u519B\u5DF2\u5012\u4E0B\u3000\xB7\u3000\u5230\u56DB\u53F7\u7BB1\u53D6\u91D1\u5370":"\u5B88\u536B\u5DF2\u5012\u4E0B")}function xf(i,o){ae===10&&ke<.38&&ke>.14&&U.y>=-3.29&&Math.floor(i*12)!==Math.floor(ke*12)&&ls(.82),$o<=0&&(Yn=0);for(let b=Qa.length-1;b>=0;b--){let d=Qa[b];d.age+=o,d.age>=d.span&&Qa.splice(b,1)}if($e>0||i<Kn[ae]){if(!ac&&ae>=3&&ke>=Ka[ae]-(ae===10?.106:.135)){ac=!0;let b=.2*Math.cos(Pt-ia)*(mi%2?1:-1);ht(ae===9||ae===8?19:ae===7||ae===10?20:18,ae===9?.64:.46,ae===10?1.29:ae===6?.84:1.04,b)}!ec&&ke>=Ka[ae]&&gf(),ae===10&&i<.332&&ke>=.332&&Qt(10,U,.358,.62,.59),ae===11&&Ba<4&&ke>=.38+.295*Ba&&(rt&&rt.hp>0&&rt.pos.distanceTo(U)<4.1&&(tc(rt,Ba===3?126:35,Ba===3),Ba===3?(Qt(13,rt.pos,.92,.82),rt.lift=0):rt.lift=.58),Ba++)}if(dt&&dt.age<1.21){if(dt.p.addScaledVector(Ra(dt.dir),10.85*o),dt.p.y=it(dt.p.x,dt.p.z),dt.age>=(dt.waterTick||0)){dt.waterTick=dt.age+.081;let b=dt.age*14;un(dt.p.x+.38*Math.sin(b),dt.p.z+.38*Math.cos(b),.86)}for(let b of bt)b.hp>0&&!dt.hit.has(b)&&b.pos.distanceTo(dt.p)<1.52&&(tc(b,77,!1,!0),dt.hit.add(b))}}window.onkeydown=i=>{if(i.ctrlKey||i.altKey||i.metaKey||(/^(Tab|F[0-9]+|Space|Arrow)/.test(i.code)&&i.preventDefault(),i.repeat))return;if(pt.key(i.code)){pt.draw(!0);return}if(ta.has("play")&&/^Digit[1-4]$/.test(i.code)){dr(Number(i.key)-1);return}if(["F5","F6"].includes(i.code)){la("\u5B88\u536B\u5728\u573A\uFF0C\u65E0\u6CD5\u5207\u6362\u5BF9\u7EC3");return}i.code==="KeyE"&&(gi=!0),Tt.add(i.code);let o={Space:0,KeyQ:7,KeyF:10,KeyR:11}[i.code];o!=null&&br(o)},window.onkeyup=i=>Tt.delete(i.code),window.onblur=()=>pt.resetPointers(),ci.onwheel=i=>ys("zoom",i.deltaY);let Ss=new Uint8Array(j),As=Od(L,Ss,Ne.clips),yf=(i,o)=>i[o]+256*i[o+1],Es=1,pr=-1,xn=0,Ts=0,ac=!1;function mh(i){let o=F[Sa],b=Ne.clips[Se];Se!==pr&&(((Se===1||Se===2)&&pr<12||Se===13)&&St&&(gn=As.align(Se===13?1:Se)),(Se===13||Se===12)&&(Ts=gn),As.save(),pr=Se,Es=St?0:1);let d=Se>=12?Se===13?.148:.116:Se>=3?qo?.095:Se===10?.073:.094:xn>.04?.147:Se===0?.193:.135;Es=Math.min(1,Es+i/d);let A=Es,k=Ut/b.duration;if((Se===1||Se===2)&&(k=gn),Se>=3&&Se<=11){let de=Ka[Se],xe=Ut-de;k=Se<=8?(xe<0?Ut*1.24:de*1.24+.104*(1-Math.exp(-15*xe))+.53*xe)/b.duration:Ut/Kn[Se]}if(Se>=12){let de=Be.smootherstep(Ut,0,.24),xe=Be.smootherstep(Ut,.68,.93);k=Lt(k+.022*Math.sin(k*Math.PI*2)*de*(1-xe),0,1),Se===13&&(Ts=(Ts+i*Ct(.28,Tt.has("ShiftLeft")?1/1.2:1/.933,xe))%1)}let E=Se>=12?Be.smootherstep(Ut,.708,.982)*oa:0,V=Se>=3&&Se<=11&&ma<0?Be.smoothstep(ke,Kn[Se]-(Se===11?.238:Se===10?.142:.168),Kn[Se]):0,z=Tt.has("KeyW")||Tt.has("KeyS")||Tt.has("KeyA")||Tt.has("KeyD")||Fa.lengthSq()>.012,ee=Ne.clips[z?Tt.has("ShiftLeft")?2:1:0],ne=Se<3&&Ua<.31?Math.sin(Ua*10.13)*Math.exp(-6*Ua):0;Se===13&&z&&(gn=Ts),As.apply(Se,k,A,ee,z?gn:Ge/ee.duration,V,E,ne,Math.min(2,hs)*(.63*Math.sin(Ge*3.2-.29*U.z)+.3*Math.sin(5.5*Ge-.74*U.x))+.29*oa+.39*pa,Math.sin(At-ia)*oa),c.writeBuffer(Jr,o.vert*20,Ss);let oe=new He().makeRotationY(At);if(ne>0&&oe.multiply(new He().makeRotationX(-.115*ne)),oe.setPosition(U),Wt<0&&$e>0&&ae!==9&&i>0&&ke>.062&&ke<Kn[ae]-.055){let de=xe=>{let C=xe*20,D=B=>(Ss[C+B]+Ss[C+B+1]*256)*12/65535;return new he(D(0)-6,D(2)-5,D(4)-6).applyMatrix4(oe)};ra.push({age:0,tip:de(2915),grip:de(1261)})}for(let de of ra)de.age+=i;for(;ra.length&&ra[0].age>.134;)ra.shift();fi(Yr,oe,o),fa[Yr*28+19]=-Be.smoothstep(Jn,0,1.1),c.writeBuffer(ui,Yr*112,fa,Yr*28,28)}function gh(i){let o=pt.page==="hall";if(o?Rt.stream+=i:Rt.tick(i),jn=Rt.v[0]/60,Et=Rt.v[3],sn=Rt.water,hs=ca.calm?0:Rt.v[7],Ja||pt.page==="env"){Ge+=i,Ja&&(Ce.fromArray(Cd[Ja]),Ht.fromArray(kd[Ja]),Yt.copy(Ht).sub(Ce).normalize());return}let b=i;if(u.rain(Et,(1-Be.smoothstep(Math.abs(U.x-40.8-3.24*Math.sin(U.z*.0625)),4,16))*Be.smoothstep(U.z,36,49)*(1-Be.smoothstep(U.z,176,190))),Wt<0&&vi>0){let E=Math.min(i,vi);vi-=E,i-=E*.91}xn*=Math.exp(-b*13);let d=ke;if(pa*=Math.exp(-b*13),$o-=i,_s-=i,fr-=i,Ge+=i,Ut+=i,$e=Math.max(0,$e-i),pi+=i,ke+=i,Jn){if(ba)return;Jn+=b,mh(i),Jn>=1.22&&(ba=!0);return}if(ba){bn<=0&&la("Enter\u3000\u91CD\u8FD4\u9A7F\u9053");return}let A=+Tt.has("KeyD")-Tt.has("KeyA")+Fa.x,k=+Tt.has("KeyW")-Tt.has("KeyS")+Fa.z;(A||k)&&(Wt=-1);for(let E=7;E<=11;E++)Ta[E]=Math.max(0,Ta[E]-i);if(cr>=0&&Ge-cr>.18&&(!$e||ae<=6&&$e<.18)&&ma<0&&br(3),$e>0&&$e<.118&&ae>=3&&ae<=8&&ma>=0&&fr>0&&Ta[ma]<=.001&&($e=0),ma>=0&&fr>0&&!$e&&Ta[ma]<=.001&&!(Se>=12&&Ut<.96)&&br(ma),Wt<0){if($e&&ae>=3&&ae<=8&&ke<Ka[ae]&&rt?.hp>0){let G=rt.pos.clone().sub(U),K=G.y;G.y=0;let Z=G.length();if(G.normalize(),Z<4.56&&Math.abs(K)<1.6&&G.dot(Je)>.67){Je.lerp(G,1-Math.exp(-i*19)).normalize(),Pt=Math.atan2(Je.x,Je.z);let fe=Math.min(Math.max(0,Z-1.91),i*(ae<=6?1.44:2.13));fe>0&&nr(Je.x*fe,Je.z*fe)}}if(oa=Ct(oa,(A||k)&&!$e?1:0,1-Math.exp(-i*17)),A||k||$e){let G=$e?Pt:ia+Math.atan2(A,k),K=G-At;At+=Math.atan2(Math.sin(K),Math.cos(K))*(1-Math.exp(-i*($e?31:Se>=12?10:19)))}let E=Tt.has("ShiftLeft")||Tt.has("ShiftRight")||Fa.length()>.79,V=U.x,z=U.z,ee=oa*(Fa.lengthSq()&&!["KeyW","KeyS","KeyA","KeyD"].some(G=>Tt.has(G))?Fa.length():1)*(U.y<-3.3?2.51:E?7.56:4.12);if(gn=(gn+i*(E?1/1.2:1/.933)*(.38+.62*oa)*(U.y<-3.3?.82:1))%1,ee>.02&&nr(Math.sin(At)*ee*i,Math.cos(At)*ee*i),ae===10&&d<.374){let G=4.22*(Be.smoothstep(ke,.044,.374)-Be.smoothstep(d,.044,.374));nr(Je.x*G,Je.z*G)}if(ae===11&&ke<.34&&rt){let G=Math.min(i*29,Math.max(0,U.distanceTo(rt.pos)-1.26));nr(Je.x*G,Je.z*G)}let ne=it(U.x,U.z);for(let G of Gn){let K=Math.abs(G.p.x)<30?1:0,Z=U.clone().sub(G.p),fe=Math.abs(Z.x*K+Z.z*(1-K)),De=Z.z*K+Z.x*(1-K)*Math.sign(G.p.x);De>-1.08&&De<5.22&&fe<(De<-.13?1.85:5.83)&&(ne=Ct(ne,G.p.y,Be.smoothstep(De,-1.08,-.06)))}let oe=sf(U.x,U.z),de=oe>ne&&U.y>oe-.18?oe:ne;if(Se>=12){let G=Math.min(34.99,Ut*30),K=G|0,Z=Se===13?Ne.stride:Ne.leap,fe=Ct(Z[K],Z[K+1],G-K);Ot>.001&&fe<=.001&&(pi=0,ne>=-3.3&&(ht(5,.69,.86),ls(1.48)),xn=Se===13?1:.69),Ot=fe*(Vo?2.43:1)}let xe=U.y;if(Ot>.01?U.y=Math.max(de,ih+Ot)+.036:(ir+=i*28,U.y=Math.max(de+.036,U.y-ir*i)),(Ot>.01||U.y<=de+.037)&&(ir=0),ne=U.y-Ot-.036,Ot<.04&&U.y>=-3.29&&(us+=Math.hypot(U.x-V,U.z-z),us>(E?1.94:1.51)&&(us=0,ls(E?.91:.73),ht(4+(dh++&1),.4,E?1.09:.97),Et>.32&&sn>.38&&ht(17,.105*sn,1.27))),U.y<-3.29&&Xa(U.x,U.z)){if(xe>=-3.29&&(ht(7,.77,.94),un(U.x,U.z,1.16,"land"),pi=0),tr+=Math.hypot(U.x-V,U.z-z),tr>(ae===10&&$e?.365:.88)){tr%=ae===10&&$e?.365:.88,ht(6,.54,1.05);let G=ah(zn%2),K=Ra(At);G.addScaledVector(K,-Math.max(.062,G.dot(K)+.045));let Z=U.x+G.x,fe=U.z+G.z,De=ae===10&&$e;un(Z,fe,De?.88:.58,De?"dash":"foot");for(let Ve of[-1,1]){let ze=Z-K.x*.21+Ve*K.z*.18,st=fe-K.z*.21-Ve*K.x*.18;Xa(ze,st)&&$i.add(ze,st,De?.52:.25)}}}else tr=0;if(!$e){let G=Se>=12&&Ut<(oa>.13?1.012:1.151)?Se:oa>.13?E?2:1:0;Se!==G&&(Se=G,Ut=0)}xf(d,i),ws=Ct(ws,$e>0&&rt?1:0,1-Math.exp(-i*8));let C=ae===11?Be.smoothstep(ke,.185,.49)*(1-Be.smoothstep(ke,1.12,1.49)):0;Ht.set(U.x,ne+1.52+1.19*C+Ot*.5-.086*xn+pa*.038*Math.cos(Ge*87),U.z),rt&&Ht.addScaledVector(rt.pos.clone().sub(U).setY(0).clampLength(0,3),ws*.14);let D=pa*.089*Math.cos((1-pa)*4.7);Ht.addScaledVector(Je,-.072*pa*pa),Ht.x+=D*Math.cos(Pt),Ht.z-=D*Math.sin(Pt),Ce.copy(Ht).addScaledVector(Yt.set(Math.sin(ia)*Math.cos(Bn),-Math.sin(Bn),Math.cos(ia)*Math.cos(Bn)),-ar-.32*ws-.94*C+.17*pa),Ce.y=Math.max(Ce.y,it(Ce.x,Ce.z)+.42,-3.12);let B=Ce.distanceTo(Ht),H=B,q=new he;for(let G=.44;G<=B+.114;G+=.115)if(q.lerpVectors(Ht,Ce,Math.min(1,G/B)),q.y<it(q.x,q.z)+.23||Vn(q.x,q.z,q.y,.165,!0)){H=Math.min(B,Math.max(.58,G-.24));break}On=Math.min(H,Ct(On,H,1-Math.exp(-i*6.7))),Ce.lerpVectors(Ht,Ce,On/B)}if(qn>0&&(A||k||$e?qn=0:(qn=Math.max(0,qn-i),At=fh*Be.smoothstep(qn,0,.36))),o&&(bn=Math.max(0,bn-i)),Wt<0&&!o){ff(i),rh(),hh(i),pf(i),cf(i);for(let E of bt)E.pos.distanceTo(U)<52&&mf(E)}mh(i),Yt.copy(Ht).sub(Ce).normalize()}let ga=new He,Mi=new He,mr=new He,nc=new He,ic=new jr,rc=new Hr,gr=new Or;gr.add(ln,ss,ic,rc);let tt=new Float32Array(540);function xh(i,o,b,d){i.position.copy(o),i.position.z*=-1,i.lookAt(b.x,b.y,-b.z),i.updateMatrixWorld(),d.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(tf)}let vf=new _a(new he(29.7,-3.4,40.7),new he(51.9,-3.32,184.9)),Zn=0,sc=!1,xr={x:0,y:0,w:0,h:0},yh=new si,yr={x:0,y:0,w:0,h:0};function Mf(i){if(Ce.x>18||Ce.y<i.max.y||Ce.z<0||Ce.z>212)return!1;for(let o=22;o<=30&&o<i.min.x-.5;o+=2){let b=(o-Ce.x)/(i.max.x-Ce.x),d=(o-Ce.x)/(i.min.x-Ce.x),A=Ce.y+(i.max.y-Ce.y)*b+.27,k=i.min.z-Ce.z,E=i.max.z-Ce.z,V=Math.floor((Ce.z+k*(k<0?d:b))*4)-2,z=Math.ceil((Ce.z+E*(E>0?d:b))*4)+2,ee=V;for(;ee<=z&&!($[(100+ee)*881+o*4+440]<A);ee++);if(ee>z)return!0}return!1}function vh(i,o){yh.setFromProjectionMatrix(ga,Ma),i.x=i.y=0,i.w=xt,i.h=lt;let b=1,d=-1,A=-1,k=1;for(let E of ko)if(!(E.isEmpty()||!yh.intersectsBox(E)||o&&E.distanceToPoint(Ce)>43.2||Mf(E)))for(let V=0;V<8;V++){if(_i.set(V&1?E.max.x:E.min.x,V&2?E.max.y:E.min.y,V&4?E.max.z:E.min.z,1).applyMatrix4(ga),_i.w<.06)return!0;let z=_i.x/_i.w,ee=_i.y/_i.w;b=Math.min(b,z-.14),d=Math.max(d,z+.14),k=Math.min(k,ee-.14),A=Math.max(A,ee+.14)}return b>=1||d<=-1||k>=1||A<=-1?!1:(i.x=Math.max(0,Math.floor(.5*xt*(b+1))),i.y=Math.max(0,Math.floor(.5*lt*(1-A))),i.w=Math.min(xt,Math.ceil(.5*xt*(1+d)))-i.x,i.h=Math.min(lt,Math.ceil(.5*lt*(1-k)))-i.y,!0)}let Rs=new He,_i=new Bi;function _f(i){let o=2*xr.x/xt-1,b=o+2*xr.w/xt,d=1-2*xr.y/lt,A=d-2*xr.h/lt,k=b-o,E=d-A;if(k<.001||E<.001)return;let V=Math.max(0,Math.floor(r*.5*(o+1))),z=Math.max(0,Math.floor(s*.5*(1-d)));i.setScissorRect(V,z,Math.min(r,Math.ceil(r*.5*(b+1)))-V,Math.min(s,Math.ceil(s*.5*(1-A)))-z),Rs.set(2/k,0,0,-(b+o)/k,0,2/E,0,-(d+A)/E,0,0,1,0,0,0,0,1).multiply(mr),hn.setFromProjectionMatrix(Rs,Ma)}let oc=za("strength");oc.oninput=()=>{za("level").textContent=Math.round(+oc.value*100)+"%"};let wi=!0,cc=!0,lc=-1,Mh=-1,vr=new he,Si=new he,Ai=new he,Is=!1,hc=!1,dc=!1;function wf(i){let o=Ce.y-tt[63]-.6,b=Math.hypot(Yt.x,Yt.z);if(o<=.02||b<.04)return;let d=40,A=o*-Yt.y+d*b,k=Math.min(1,(o*b+d*Yt.y)*ln.projectionMatrix.elements[5]/A-.16);if(k<=-1)return;let E=Math.min(s-1,Math.floor(s*.5*(1+k)));i.setScissorRect(0,E,r,s-E);let V=1-2*E/s;Rs.set(1,0,0,0,0,2/(1+V),0,(1-V)/(1+V),0,0,1,0,0,0,0,1).multiply(Zr),hn.setFromProjectionMatrix(Rs,Ma)}let fc=new he,Ei=new he,_h=new he;function Sf(){let i=Be.smoothstep(Math.cos((jn-12)*Math.PI/12),-.186,.255),o=(jn-12)*Math.PI/12,b=Math.cos(o),d=Math.max(.083,Math.abs(b)),A=-.955*Math.sin(o),k=.448+.1823*d,E=Math.atan2(A,k)+Math.PI*(1-Be.smoothstep(b,-.109,.109)),V=Math.hypot(A,k);er.set(Math.sin(E)*V,1.23*d,Math.cos(E)*V).normalize(),rc.position.copy(er),rc.intensity=i;let z=1-Be.smoothstep(b,.02,.61),ee=Be.smoothstep(Math.abs(b),0,.175);tt[518]=z*i,tt[519]=ee,ic.color.setRGB(.096,.184,.322).lerp(new ft().setRGB(.194,.224,.252),i).multiplyScalar(1-Et*.23),gr.fog||=new Ur(0),gr.fog.color.setRGB(.104,.223,.427).lerp(new ft().setRGB(.38,.507,.659),i).multiplyScalar(1-.08*Et);let ne=gr.fog;ne.density=.0054+Et*.015+(1-i)*.0091;let oe=it(U.x,U.z),de=U.clone().addScaledVector(Yt,6.2);de.y=1,wi=fc.distanceToSquared(de)>48||Ei.distanceToSquared(er)>7e-6||!St,Ai.copy(U).addScaledVector(Yt,3.75).multiplyScalar(1/1.5).round().multiplyScalar(1.5);let xe=Ai.distanceToSquared(Si),C=i>.01;Is=C&&(!St||!dc||xe>40||!wi&&(hc||xe>=6.75)),hc=C&&!Is&&(wi||hc),Is&&(tt.set([(Ai.x-Si.x)/.375,(Ai.y-Si.y)/.375,(Ai.z-Si.z)/.375,St&&dc?1:0],536),Si.copy(Ai),Si.toArray(tt,532)),dc=C,wi&&(fc.copy(de),Ei.copy(er));let D=(U.x-vr.x)**2+(U.z-vr.z)**2,B=_h.distanceToSquared(Ei),H=B>86e-6||Math.abs(Et-lc)>.017||Math.abs(Mh-i)>.007||D>12.25;cc=!St||Math.abs(U.y-vr.y)>1.6||D>20||B>4e-4||Math.abs(Et-lc)>.065||H&&!wi,cc&&(vr.set(Math.round(U.x/.5875)*.5875,Math.round(U.y/.625)*.625,Math.round(U.z/.5875)*.5875),_h.copy(Ei),vr.toArray(tt,520),Mh=i,lc=Et),de=fc;let q=de.clone().addScaledVector(Ei,98);xh(ss,q,de,Mi);for(let Z of[12,13])Mi.elements[Z]=Math.round(Mi.elements[Z]*n*.5)*2/n;let G=[-.25,.25,-.375,.125,.375,-.125,.0625,-.3125][St%8],K=[.16,-.22,.38,-.055,-.35,.23,-.13,.035][St%8];if(ln.projectionMatrix.elements[8]=G*1.78/xt,ln.projectionMatrix.elements[9]=K*1.78/lt,xh(ln,Ce,Ht,ga),nc.copy(ga).invert(),c.writeBuffer(Ql,0,new Float32Array(nc.elements)),c.writeBuffer(Zl,0,new Float32Array($l.multiply(nc).elements)),$l.copy(ga),Zn=-3.36,Zr.copy(ga).multiply(new He().makeTranslation(0,oe*2,0)).multiply(new He().makeScale(1,-1,1)),mr.copy(ga).multiply(new He().makeTranslation(0,Zn*2,0)).multiply(new He().makeScale(1,-1,1)),tt.set(Mi.elements,16),tt.set(mr.elements,32),tt.set([...Ce,Ge,...er,i,...U,Et,hs,Zn,0,oe,oa,pi,ke,St?1:0,...Yt,Pt,...ic.color,sn,...ne.color,ne.density],48),!St)for(let Z=0;Z<cs.length;Z++)tt.set([...cs[Z],cs[Z].power],80+4*Z);for(let Z=0;Z<6;Z++)tt.set(dn[Z],80+4*(102+Z));tt.set(jo,512),tt[516]=Number(oc.value),tt.set([Rt.v[2],Rt.v[4],Rt.film,Rt.stream,Math.cos(Rt.heading*Math.PI/180),Math.sin(Rt.heading*Math.PI/180),Rt.v[9],pt.page==="hall"?1:0],524),tt[517]=Wt<0&&ae>=3?Math.max(0,1-Math.abs(ke-Ka[ae]-.042)*6.8):0;for(let Z=0;Z<5;Z++)tt.set([ga,Mi,mr,Zr,Cl][Z].elements),tt[62]=+(Z===2||Z===3),tt[61]=Z===3?oe:Zn,tt[49]=tt[62]?2*tt[61]-Ce.y:Ce.y,c.writeBuffer(Ln[Z],0,tt)}let wh=new WeakMap;function yn(i){let o=wh.get(i);return o||(o=i.createView({mipLevelCount:1}),wh.set(i,o)),o}let uc=(i,o=[0,0,0,1])=>({view:yn(i),clearValue:o,loadOp:"clear",storeOp:"store"}),Ya=[],Af=[];function Sh(i,o){let b=Math.max(0,i.min.x-o.x,o.x-i.max.x),d=Math.max(0,i.min.y-o.y,o.y-i.max.y),A=Math.max(0,i.min.z-o.z,o.z-i.max.z);return b*b+d*d+A*A}let Ef=[Aa,Xd,Aa.filter(i=>!i.isWater),Aa.filter(i=>!i.isWater),Aa.filter(i=>i.mats.some(o=>[37,38,39,55].includes(o)))],Qn=0,$n=0;function Ti(i,o,b=!1,d=!1){let A=[cn,d?Pl:Un,Dl,Dl,Fo][o],k=o===0?Da:o===3?Uo:Lo,E=o===1||o===4,V={view:yn(A),depthLoadOp:b||o===1&&!d?"load":"clear",depthStoreOp:o===2||o===3?"discard":"store",depthClearValue:1},z=i.beginRenderPass({colorAttachments:d?[uc(Ol,[0,0,0,0])]:E?[]:[b?{view:yn(Da),loadOp:"load",storeOp:"store"}:uc(k,[...gr.fog.color,1])],depthStencilAttachment:V}),ee=!1,ne=!1,oe=!1;z.setPipeline(d?vt:b?Kt:E?Eo:o>1?aa:ct),z.setVertexBuffer(0,Jr),z.setVertexBuffer(1,th[o],b||d?Ne.scene.length*4:0),z.setIndexBuffer(Kr,"uint32"),z.setBindGroup(0,Do[o]),E||z.setBindGroup(2,o>1?$d:b?Qd:Wl),b&&z.setBindGroup(3,Kl),hn.setFromProjectionMatrix([ga,Mi,mr,Zr,Cl][o],Ma),o===2&&_f(z),o===3&&wf(z);let de=0,xe=-1;for(let C of b?Kd:d?Jd:Ef[o]){if(o===0&&C.id===Sa&&On<.86||C.isWater!==b||o===1&&!(d?C.fixed:C.dynamic)||o===4&&!C.mats.includes(38)&&!C.mats.includes(39)&&!C.mats.includes(55)&&!C.mats.includes(37)||C.m.guard&&(Wt>=0||C.m.guard.pos.distanceTo(U)>51||C.m.guard.pos.distanceTo(Ce)<1.85||C.m.guard.hp<=0&&C.m.guard.age>1.8))continue;let{m:D,mats:B,id:H}=C,q=de,G=C.spruce,K=Af;K.length=Ya.length=0;let Z=o===2||o===3,fe=o===2?70:49,De=!D.guard&&H!==Sa&&!b;for(let Ye of C.batches){if(De&&Ye.objs.length>1&&!(Dn.size&&C.dynamic)){if(Z&&Ye.bounds.max.y<(o===2?Zn:tt[63]))continue;let Fe=Z?Math.min(fe,Ye.limit):Ye.limit;if(o!==4&&!d&&Fe<400&&Sh(Ye.reach,Ce)>Fe*Fe)continue}if(!(!D.guard&&H!==Sa&&Ye.objs.length>1&&!hn.intersectsBox(Ye.bounds)&&!(Dn.size&&C.dynamic&&Ye.objs.some(Fe=>Dn.has(Fe.i))))){for(let Fe of Ye.objs)if(!(D===Yi&&!Ro.has(Fe.i))){if(!D.guard&&H!==Sa&&!b&&!(Dn.size&&Dn.has(Fe.i))){if(o===2||o===3){let jt=o===2?70:49;if(Fe.box.max.y<(o===2?Zn:tt[63])||Fe.minX>Ce.x+jt||Fe.maxX<Ce.x-jt||Fe.minZ>Ce.z+jt||Fe.maxZ<Ce.z-jt)continue}let Ga=Fe.sphere.center,Ft=Fe.sphere.radius;if(!hn.intersectsSphere(Fe.sphere))continue;let et=Ga.distanceTo(Ce);if(o!==4&&!d&&et-Ft>Fe.max||Ft>1.8&&!hn.intersectsBox(Fe.box)||(o===2||o===3)&&et-Ft>(o===2?70:49))continue;let qt=Ft>2.6&&D.tier?Math.max(et-Ft,Math.sqrt(Sh(Fe.box,Ce))):et-Ft,Mt=G&&et>Ft*8;if(G&&o>0&&et-Ft>Math.max(6,(o===2||o===3?3.15:6)*Ft)&&(Mt=!0),D.tier)if(o===0){let jt=Math.max(5.8,Fe.error*lt*.84);Fe.lod=qt>jt*(Fe.lod?.93:1.05),Mt=Fe.lod}else o===1||o===4?Mt=Fe.error<.027||qt>18:Mt=qt>Math.max(3.4,Fe.error*(o===2?290:352));if(D.focus&&o===0&&Mt===D.focus.far){let jt=Math.max(6.2,Fe.focusError*lt*.92);if(Fe.mid=qt>jt*(Fe.mid?.958:1.045),Fe.mid){Ya.push(Fe.i);continue}}if(Mt){K.push(Fe.i);continue}}os[de++]=Fe.i}}}let Ve=de-q;if(K.length&&(os.set(K,de),de+=K.length),Ya.length&&(os.set(Ya,de),de+=Ya.length),de===q)continue;E&&!d&&C.masked&&!ee&&(z.setPipeline(Xi),ee=!0,xe=-1),Z&&ne===C.dynamic&&(ne=!C.dynamic,z.setPipeline(ne?gt:aa),xe=-1),o===0&&!b&&!C.dynamic&&!C.terrain&&!C.masked&&!ne&&(z.setPipeline(Mo),ne=!0,xe=-1),o===0&&C.terrain&&(z.setPipeline(yo),xe=-1),o===0&&!b&&C.masked&&!ee&&(z.setPipeline(Ie),ee=!0,xe=-1);let ze=D.ind,st=D.tier?.base,Bt=D.focus?.base;for(let Ye=0;Ye<D.parts.length;Ye++){let Fe=D.parts[Ye],Ga=D.tier?Ve:G&&Ye>0?Ye===1?Ve:K.length:de-q,Ft=B[G&&Ye==2?1:Math.min(Ye,B.length-1)];if((Ga||D.tier&&K.length||Ya.length)&&Fe&&Ft>=0&&(o!==1||C.live[Math.min(Ye,B.length-1)]!==d)){if(xe!=Ft&&(o===0&&ee&&oe!==(Ne.materials[Ft].kind===2)&&(oe=!oe,z.setPipeline(oe?_o:Ie),z.setBindGroup(0,Do[0]),z.setBindGroup(2,Wl)),z.setBindGroup(1,Rl[Ft]),xe=Ft),Ga&&D.tiles){let et=0,qt=0;for(let Mt of D.tiles[Ye])hn.intersectsBox(Mt.box)&&(!(o===2||o===3)||Mt.box.max.y>=(o===2?Zn:tt[63])+(C.terrain?.074:.012))?(et||(qt=Mt.start),et+=Mt.n):et&&(z.drawIndexed(et,1,ze+qt,D.vert,q),Qn++,$n+=et/3,et=0);et&&(z.drawIndexed(et,1,ze+qt,D.vert,q),Qn++,$n+=et/3)}else Ga&&(z.drawIndexed(Fe,Ga,ze,D.vert,q+(G&&Ye==2?Ve:0)),Qn++,$n+=Fe/3*Ga);if(D.tier&&K.length){let et=D.tier.parts[Ye];z.drawIndexed(et,K.length,st,D.vert,q+Ve),Qn++,$n+=et/3*K.length}if(Ya.length){let et=D.focus.parts[Ye];z.setIndexBuffer(Sl,"uint32"),z.drawIndexed(et,Ya.length,Bt,D.vert,q+Ve+K.length),z.setIndexBuffer(Kr,"uint32"),Qn++,$n+=et*Ya.length/3}}ze+=Fe,D.tier&&(st+=D.tier.parts[Ye]),D.focus&&(Bt+=D.focus.parts[Ye])}}z.end(),de&&c.writeBuffer(th[o],b||d?Ne.scene.length*4:0,os,0,de)}let Cs=await wa("gust"),Tf=new Int32Array(Cs.buffer),Rf=new Float32Array(Cs.buffer),ei=0,sa=()=>Tf[ei++],ks=i=>Rf.subarray(ei,ei+=i),Ah=Array.from({length:sa()},()=>{let i=sa(),o=sa(),b=Array.from({length:i},()=>({mesh:sa(),maps:[sa(),sa(),sa(),sa()],params:ks(23)}));return{count:i,frames:o,parts:b,keys:ks(o*i*29)}}),If=Array.from({length:sa()},()=>{let i=sa(),o=sa();return{len:o,verts:N(i*36,l.VERTEX,ks(i*9)),indices:N(o*4,l.INDEX,new Uint32Array(ks(o).buffer,(ei-o)*4,o))}}),Eh=Array.from({length:sa()},()=>{let i=sa(),o=sa(),b=O(i,o,"rgba8unorm",h.TEXTURE_BINDING|h.COPY_DST);return c.writeTexture({texture:b},Cs,{offset:ei*4,bytesPerRow:i*4},[i,o]),ei+=i*o,b});if(ei*4!==Cs.length)throw Error("WindTrack \u8D44\u6E90\u683C\u5F0F\u4E0D\u4E00\u81F4");let Th=N(256*128,l.UNIFORM),Za=new Float32Array(8192),Rh=a.createBindGroupLayout({entries:[{binding:0,visibility:1,buffer:{type:"uniform"}},{binding:1,visibility:3,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:224}}]}),Ih=ge("s","t","t","t","t");for(let i of Ah)for(let o of i.parts)o.mapsBG=Q(Ih,Y,...o.maps.map(b=>Eh[b]||Eh[0]));let Cf=a.createBindGroup({layout:Rh,entries:[{binding:0,resource:{buffer:Ln[0],size:64}},{binding:1,resource:{buffer:Th,size:224}}]}),Ch=a.createShaderModule({code:await(await je("gust.wgsl?v=14")).text()}),kf=await Promise.all(["one","one-minus-src-alpha"].map(i=>a.createRenderPipelineAsync({layout:_e(Rh,Ih),vertex:{module:Ch,entryPoint:"vert",buffers:[{arrayStride:36,attributes:["float32x3","float32x2","float32x4"].map((o,b)=>({format:o,shaderLocation:b,offset:[0,12,20][b]}))}]},fragment:{module:Ch,entryPoint:"frag",targets:[{format:Re,blend:{color:{srcFactor:"src-alpha",dstFactor:i,operation:"add"},alpha:{srcFactor:"zero",dstFactor:"one",operation:"add"}}}]},depthStencil:{format:mt,depthCompare:"less-equal",depthWriteEnabled:!1}}))),Qa=[];function Qt(i,o,b,d=1,A=1,k=0,E=At){let V={id:i,age:0,span:b,size:d,fade:A,loop:k,dir:E,p:o.clone()};return Qa.push(V),V}function Pf(i){if(!Qa.length)return;let o=i.beginRenderPass({colorAttachments:[{view:yn(Da),loadOp:"load",storeOp:"store"}],depthStencilAttachment:{view:yn(cn),depthLoadOp:"load",depthStoreOp:"store"}}),b=0;for(let d of Qa){let A=Ah[d.id],k=Math.min(A.frames-1.001,30*(d.loop?d.age%d.loop:d.age)),E=new He().makeRotationY(d.dir).scale(new he(d.size,d.size,d.size)).setPosition(d.p);d.id===9&&E.scale(new he(1.03,.9,.94));for(let V=0;V<A.count&&b<128;V++){let z=A.parts[V],ee=If[z.mesh],ne=A.keys,oe=((k|0)*A.count+V)*29,de=oe+A.count*29,xe=b*64;for(let C=0;C<29;C++)Za[xe+C]=Ct(ne[oe+C],ne[de+C],k%1);Za[xe+19]<.001||(Za.set(new He().multiplyMatrices(E,new He().fromArray(Za,xe)).elements,xe),Za[xe+29]=Ge,Za[xe+30]=d.fade*Lt((d.span-d.age)/.12,0,1),Za.set(z.params,xe+32),Za[xe+31]=d.ember?1:0,o.setPipeline(kf[z.params[22]===10?1:0]),o.setBindGroup(0,Cf,[b*256]),o.setBindGroup(1,z.mapsBG),o.setVertexBuffer(0,ee.verts),o.setIndexBuffer(ee.indices,"uint32"),o.drawIndexed(ee.len),b++)}}o.end(),b&&c.writeBuffer(Th,0,Za,0,b*64)}let kh=await Nf();async function Nf(){let i=a.createShaderModule({code:await(await je("wind.wgsl?v=14")).text()}),o={srcFactor:"one",dstFactor:"one",operation:"add"};return await a.createRenderPipelineAsync({layout:"auto",vertex:{module:i,entryPoint:"vert",buffers:[{arrayStride:28,attributes:[{shaderLocation:0,offset:0,format:"float32x3"},{shaderLocation:1,offset:12,format:"float32x4"}]}]},fragment:{module:i,entryPoint:"frag",targets:[{format:Re,blend:{color:o,alpha:o}}]},depthStencil:{format:mt,depthCompare:"less-equal",depthWriteEnabled:!1}})}let Df=Q(kh.getBindGroupLayout(0),Ln[0]),xa=new Float32Array(7*48e3),Ph=N(xa.byteLength,l.VERTEX),zt,ja;function Ff(i,o){let b=0,d=[.16,1.3,2.3],A=[2.9,1.34,.24],k=[2.7,.22,.03];function E(C,D,B){xa[b++]=C.x??C[0],xa[b++]=C.y??C[1],xa[b++]=C.z??C[2],xa[b++]=D[0],xa[b++]=D[1],xa[b++]=D[2],xa[b++]=B}function V(C,D,B,H=40){if(!(B>1e-5))return;let q,G,K;for(let Z=0;Z<=H;Z++){let fe=Z/H,[De,Ve,ze]=C(fe),st=B*ze;Z&&b+42<=xa.length&&(E(q,D,K),E(G,D,0),E(De,D,st),E(G,D,0),E(Ve,D,0),E(De,D,st)),q=De,G=Ve,K=st}}let z=(C,D,B,H,q,G,K,Z,fe=0,De=0)=>V(Ve=>{let ze=Ve*G+q-G/2,st=Math.sin(ze),Bt=Math.cos(ze),Ye=Math.sin(Ve*Math.PI),Fe=C.y+H+(Ve-.5)*fe+De*Math.sin(Ve*11+Ge*7);return[[C.x+st*D,Fe,C.z+Bt*D],[C.x+st*(D-B),Fe+B*.26,C.z+Bt*(D-B)],G>6.27?.88:Ye]},K,Z,56);function ee(C,D,B,H,q){let G=new he().crossVectors(D.clone().sub(C),Yt).normalize();for(let K of[-1,1])V(Z=>{let fe=C.clone().lerp(D,Z);return[fe,fe.clone().addScaledVector(G,K*(.021+.017*Math.sin(Z*Math.PI))),Math.sin(Z*Math.PI)**.44*(.53+.47*Math.max(0,Math.cos(Z*21-q))**4)]},H,B,26)}if(Wt<0){for(let[C,D]of Jo.entries()){let B=bt[5+C],H=B.pos.distanceTo(U);if(B.hp<=0||H>39||D.stamp<0)continue;let q=ps[C]*Math.PI/180,G=(fe,De)=>{let Ve=q+.488692*(fe/12-1),ze=B.x+Math.sin(Ve)*De,st=B.z+Math.cos(Ve)*De;return[ze,Math.max(it(ze,st),Xa(ze,st)?-3.36:-100)+.069,st]},K=D.seen?k:[1.1,.36,.098],Z=(1-Be.smoothstep(H,29,39))*(D.seen?1.28:.79);for(let fe=0;fe<24;fe++){let De=D.ranges[fe],Ve=D.ranges[fe+1],ze=Math.sin(Math.PI*(fe+.5)/24)**.67;for(let st of[0,1])V(Bt=>{let Ye=G(fe,De*Bt),Fe=G(fe+1,Ve*Bt);return[st?Fe:Ye,st?Ye:Fe,ze*Math.sin(Math.PI*Bt)**.64*(.56+.38*Math.exp(-((Bt*4-Ge%4)**2)*7))]},K,.118*Z,14)}for(let fe of[0,24])V(De=>[G(fe,De*D.ranges[fe]),G(fe===0?.2:23.8,De*D.ranges[fe]),Math.sin(Math.PI*De)],K,Z*.33,22);if(D.seen||B.phase===2&&B.age<.51&&Zo(B)){let fe=B.phase===2?Math.min(B.age/.51,1):0;ee(B.pos.clone().add(new he(0,1,0)),U.clone().add(new he(0,1,0)),.35+fe*.93,k,Ge*14)}}for(let C of Go)if(C.f>0&&C.f<1){let D=C.p.clone(),B=Math.sin(Math.PI*C.f);for(let H=0;H<9;H++){let q=H*2.4+C.f,G=D.clone().add(new he(Math.cos(q)*.39,C.f*(.94+.44*Math.cos(H))+.08,Math.sin(q)*.24));de(G,new he(0,1,0),.14+.35*B,.036,A,B*1.62)}}}if(ra.length>=2){let C=ra.length,D=new Gi(ra.map(H=>H.tip)),B=new Gi(ra.map(H=>H.grip));for(let H=0;H<3;H++)V(q=>{let G=q*(C-1),K=ra[G|0],Z=ra[Math.min(C-1,(G|0)+1)],fe=B.getPoint(q),De=D.getPoint(q),Ve=1-Ct(K.age,Z.age,G%1)/.134,ze=.65+.49*Math.exp(-72*(ke-Ka[ae])**2);return[H===2?De.clone().lerp(fe,.12):De,De.clone().lerp(fe,H===2?.157:H?.056:.48),ze*(Ve*Ve*(3-2*Ve))*Math.sin(q*2.51)]},H===2?[.13,.55,.94]:H?[.77,1.77,2.28]:[.073,.49,.91],H?.85:.38,(C-1)*4)}if(xn>.079&&U.y>-3.15&&Wt<0){let C=1-xn;for(let D=0;D<9;D++){let B=At+D*2.4,H=.13+(.21+.31*Math.abs(Math.sin(D)))*C,q=U.clone().add(new he(Math.sin(B)*H,.03+.096*Math.sin(C*3.1),Math.cos(B)*H));it(q.x,q.z)>q.y||V(G=>[q.clone().addScaledVector(Ra(B),.19*G),q.clone().add(new he(.088,.093,.05)),Math.sin(3.14*G)],Et>.33?[.59,.68,.78]:[.37,.234,.103],xn*.59,4)}}let ne=[.64,1.77,2.4],oe=ke-Ka[ae];function de(C,D,B,H,q,G){let K=new he().crossVectors(D,Yt).normalize().multiplyScalar(H);V(Z=>{let fe=C.clone().addScaledVector(D,(Z-.5)*B);return[fe.clone().addScaledVector(K,Z-.83),fe.clone().addScaledVector(K,1-Z),Math.sin(Z*Math.PI)]},q,G,4)}if(dt&&dt.age<1.13){let C=dt.age,D=Math.min(1,C*10,(1.13-C)*4);for(let B=0;B<3;B++)V(H=>{let q=H*1.1,G=q*6.8+B*2.09-C*13,K=.28+.54*q+.084*Math.sin(C*17+B+q*8),Z=dt.p.clone().add(new he(Math.sin(G)*K,2.45*q+.12,Math.cos(G)*K));return[Z,Z.clone().add(new he(0,.27-.15*q,0)),Math.sin(Math.PI*H)]},B===1?ne:d,D*.69,42)}if(ae>=3&&ae<=6&&oe>-.04&&oe<.224){let C=(oe+.04)/.264,D=ae%2?1:-1,B=1.07+.84*Math.sqrt(C),H=Pt+D*(C-.51)*1.81;for(let q=0;q<2;q++)z(U,B-.12*q,q?.34:.045,.94+.18*C,H,2.6,d,(q?.44:.83)*Math.sin(C*Math.PI),D*(ae===6?1.28:.64))}if(ae===7&&oe>0&&oe<.29){let C=U.clone().addScaledVector(Je,.49+Math.min(3.76,oe*26));C.y+=.91,de(C,Je,1.6,.119,ne,2*(1-oe/.29));for(let D=0;D<2;D++)V(B=>{let H=U.clone().lerp(C,B);H.y+=.91*(1-B);let q=(D?.22:.06)*Math.sin(B*Math.PI);return[H,H.clone().add(new he(Je.z*q,q,-Je.x*q)),Math.sin(B*Math.PI)]},ne,1.04*(1-oe/.29),12)}if(ae===7&&oe>=0&&oe<.34)for(let C=0;C<2;C++)V(D=>{let B=D*7.6-19*oe+C*Math.PI,H=.25*Math.sin(D*Math.PI),q=U.clone().addScaledVector(Je,.28+D*Math.min(4.1,2.35+25*oe));return q.x+=Je.z*H*Math.cos(B),q.z-=Je.x*H*Math.cos(B),q.y+=.94+H*Math.sin(B),[q,q.clone().add(new he(0,.094,0)),Math.sin(D*Math.PI)]},ne,1.06*(1-oe/.34));if(Ea>0&&zt){let C=2.72-Ea;C<.38&&z(zt,.18+C*4.75,.18,.09,ja,3.65,ne,1.55*(1-C/.38),.12);let D=(B,H)=>[zt.x+Math.cos(ja)*B,zt.y+H,zt.z-Math.sin(ja)*B,-1,B*.25+.5,H/2.35,Math.min(1,Ea*5,(2.72-Ea)*6)];for(let B=0;B<12;B++){let H=B/3-2,q=H+1/3;b+42<=xa.length&&(xa.set([...D(H,0),...D(H,2.35),...D(q,0),...D(H,2.35),...D(q,2.35),...D(q,0)],b),b+=42)}for(let B of[-1,1])V(H=>{let q=.46*(1-H),G=H*7.6+Ge*3.2+B*1.73,K=B*(1.51+q*Math.cos(G)),Z=zt.clone().add(new he(K*Math.cos(ja),1.13+q*Math.sin(G)+.42*Math.sin(Ge*4+B),-K*Math.sin(ja)));return[Z,Z.clone().add(new he(0,-.128,0)),Math.sin(H*Math.PI)]},ne,.38*Math.min(1,Ea*4));for(let B=0;B<24;B++){let H=(Ge*(.77+.23*Math.sin(B))+.618*B)%1,q=1.86*Math.sin(61*B)+.14*Math.cos(7*H+B),G=ja,K=zt.clone().add(new he(q*Math.cos(G),.12+2.13*H,-q*Math.sin(G)));de(K,new he(Math.cos(G)*Math.sin(B+H*6),1,-Math.sin(G)*Math.sin(B+H*6)),.14,.026,ne,1.3*Math.sin(H*3.14)*Math.min(1,Ea*4))}for(let B=0;B<4;B++){let H=(Ge*.86+B*.31)%1;V(q=>{let G=(q-.5)*3.41,K=ja,Z=zt.y+H*2.17+.19*Math.cos(q*6.28+Ge*4+B)+.18*Math.sin(3.14*q),fe=zt.clone().add(new he(G*Math.cos(K),0,-G*Math.sin(K))).addScaledVector(Ra(K),.26*Math.sin(Math.PI*q)+.11*Math.sin(B+Ge*5+q*7));return[[fe.x,Z,fe.z],[fe.x,Z-.18,fe.z],Math.sin(q*3.14)*Math.sin(H*3.14)]},d,.29*Math.min(1,Ea*5))}}if(ae===10&&ke<.52){if(ke>.058&&U.distanceToSquared(ur)>.32){let C=ke/.52;V(D=>{let B=U.clone().lerp(ur,D);B.y+=.82+.25*Math.sin(D*5.5-C*6);let H=Je.z*.14*Math.sin(D*4),q=-Je.x*.14*Math.sin(D*4);return B.x+=H,B.z+=q,[B,B.clone().add(new he(-H,.069,-q)),Math.sin(D*Math.PI)]},ne,1.71*(1-C),22)}if(ke>.058){let C=(ke-.058)/.462;for(let D=0;D<2;D++)z(U,.47+C*.81,.12-.05*D,.34+C*.82,Pt+Math.PI*(D+C),2.49,ne,1.06*(1-C),D?.58:-.58,.035)}for(let C=-1;C<=1;C++)V(D=>{let B=U.clone().lerp(ur,D),H=Math.sin(D*7.1+ke*7.5+C)*.3+C*.43;return B.x+=Math.cos(Pt)*H,B.z-=Math.sin(Pt)*H,B.y+=.87+.31*C+.38*Math.sin(D*4.34+ke*7+C),[B,B.clone().add(new he(0,.24,0)),Math.sin(D*3.14)]},d,.92*(1-ke/.52));for(let C=0;C<14;C++){let D=(C*.618+ke*.86)%1,B=U.clone().lerp(ur,D);B.x+=Je.z*Math.cos(C*9)*.48,B.z-=Je.x*Math.cos(C*9)*.48,B.y+=.86+.66*Math.sin(C*4+ke*6),de(B,Je,.46,.024,ne,Math.sin(D*Math.PI)*1.7*(1-ke/.52))}}if(ae===11&&ke>.32&&ke<1.52&&rt){let C=(ke-.32)/.295%1;z(rt.pos,1.13+.94*C,.29,.42+1.29*C,At+C*4,4.83,d,1.06*Math.sin(C*3.14),Ba%2?1.62:-1.62)}if(ae===11&&rt&&ke>.25&&ke<1.61){let C=ke-.25,D=rt.pos,B=Math.min(1,C*7,(1.61-ke)*6);for(let H=0;H<3;H++)V(q=>{let G=q*4.18+C*6+H*2.094,K=.83+.36*q+.36*C,Z=D.clone().add(new he(Math.sin(G)*K,.04+q*2.73+.17*Math.cos(Ge*6+H),Math.cos(G)*K));return[Z,Z.clone().add(new he(.07*Math.sin(G),.18,.07*Math.cos(G))),Math.sin(q*Math.PI)*B]},H===2?ne:d,.39,38)}for(let C of bt){let D=Ge-C.hardHit;if(D>=0&&D<.419){let G=D/.419,K=C.hitAngle,Z=(1-G)**1.5;for(let fe=0;fe<3;fe++)z(C.pos,.52+1.48*Math.sqrt(G)+fe*.097,.28-fe*.098,.08+.11*fe,K+fe*2.09-1.9*G,1.65,fe===2?ne:d,.83*Z,.16,.045)}let B=C.pos.clone().add(new he(0,C.role===4?3.04:2.34,0)),H=B.applyMatrix4(ga),q=Wt<0&&C.hp>0&&C.pos.distanceTo(U)<15&&H.z>0&&H.z<1&&Math.abs(H.x)<1&&Math.abs(H.y)<1;if(C.label.hidden===q&&(C.label.hidden=!q),q){let G=C.role===4;C.label.style.transform="translate3d("+(1+H.x)*50+"vw,"+(1-H.y)*50+"vh,0) translate(-50%,-100%)",C.uiHP!==C.hp&&(C.uiHP=C.hp,C.label.innerHTML=(G?"\u76D1\u519B":C.role===2?"\u5F13\u536B":"\u7981\u519B")+'<i style="width:'+C.hp/C.max*100+'%"></i>')}if(C.order&&C.hp>0){let G=C.order;G.targets.forEach((K,Z)=>{let fe=G.t-Z*.216;if(fe<0)return;let De=G.radius,Ve=Math.min(1,fe/1.13);if(fe<1.13){ee(C.pos.clone().add(new he(0,1.54,0)),K.clone().add(new he(0,.13,0)),.29+.73*Ve,k,fe*18),z(K,De,.17,.087,0,6.284,k,.85+Ve*.71),z(K,De*Ve,.14,.111,0,6.284,A,Ve*1.29);for(let ze=0;ze<4;ze++)z(K,De*.88,.062,.125,fe*1.47+ze*1.571,1.31,A,.9)}else if(fe<1.62){let ze=(fe-1.13)/.49;z(K,De*Math.sqrt(ze),.44,.11+.32*(1-ze),fe,6.284,k,(1-ze)*3,.05,.081),z(K,De,.32,.14,fe*3,6.284,A,(1-ze)*1.8)}})}else if(C.phase===2&&C.role!==2&&C.hp>0){let G=C.age/.54;if(C.role===4&&C.age>.43&&C.age<.91){let K=(C.age-.43)/.48;for(let Z=0;Z<2;Z++)z(C.pos,1.12+3.1*Math.sqrt(K)-Z*.19,.34-Z*.21,.14+.4*(1-K),C.yaw,4.76,Z?A:k,1.31*(1-K),-.12,.058)}z(C.pos,C.role===4?4.1:2.4,.22,.085,0,6.284,k,Math.min(G,1)*Math.max(0,1.9-G)),G>.66&&z(C.pos,1.8+(G-.66)*.83,.34,1.03,C.yaw,3.1,C.role===4?A:k,Math.max(0,1.7-G),.83)}}for(let C=xi.length-1;C>=0;C--){let D=xi[C];if(D.age+=o,D.age>.36){xi.splice(C,1);continue}let B=D.age/.36,H=D.heavy?1.38:1;if(!D.block&&B<.72){let G=B/.72;z(D.p,(.19+.72*Math.sqrt(G))*H,.135*H*(1-G),0,D.bearing+D.side*(1.1+G),2.25,D.heavy?[2.5,1.42,.51]:ne,1.21*(1-G)**1.4,D.side*.81*H)}let q=new he(Math.cos(D.bearing),0,-Math.sin(D.bearing));if(B<.6){let G=new he().crossVectors(Yt,q).normalize(),K=(1-B/.6)**1.6;if(B<.36){let Z=q.clone().multiplyScalar(D.side*.83).addScaledVector(G,.57);for(let fe of[-1,1])de(D.p,Z.clone().multiplyScalar(fe),(.31+.78*Math.sqrt(B))*H,.095*(1-B),D.block?ne:[2.5,2.2,1.7],2.8*(1-B/.36))}if(D.heavy||D.block){let Z=H*(.19+1.07*Math.sqrt(B));for(let fe of[-1,1])V(De=>{let Ve=fe*(De*2.17+.45)+B*2.2,ze=q.clone().multiplyScalar(Math.cos(Ve)).addScaledVector(G,Math.sin(Ve));return[D.p.clone().addScaledVector(ze,Z),D.p.clone().addScaledVector(ze,Z-.11*Math.sin(De*Math.PI)),Math.sin(De*Math.PI)]},D.block?ne:A,1.77*K,16)}for(let Z=0;Z<2;Z++)V(fe=>{let De=fe*6.283,Ve=D.side*.82,ze=H*(.06+Math.sqrt(B)*.76)*(Z?.64:1),st=q.clone().multiplyScalar(Math.cos(De)*ze).addScaledVector(G,Math.sin(De)*ze*(D.block?1:.65));return[D.p.clone().add(st),D.p.clone().addScaledVector(st,Z?.39:.86),D.block?1:.61+.37*Math.cos(De*2+Ve)]},Z?A:ne,K*(Z?.72:1.63),24)}if(B<.52)for(let G of[-1,1]){let K=q.clone().multiplyScalar(G*.88).setY(D.side*(G===1?.57:.96)).normalize();de(D.p,K,H*(G===1?1.94:1.06)*Math.sin(Math.PI*Math.sqrt(B/.52)),G===1?.13:.076,G===1?ne:A,5*(1-B/.52))}for(let G=0;G<(D.heavy?15:8);G++){let K=2.39996*G+B*.34,Z=q.clone().multiplyScalar(Math.cos(K)).setY(Math.sin(K)*.85+.25).addScaledVector(Ra(D.bearing),Math.cos(G*1.94)*.58),fe=D.p.clone().addScaledVector(Z,(.17+1.48*B*(1.42-.63*B))*(.7+.39*Math.cos(G*3.22))*H);fe.y-=B*B*.61,Z.y-=B*.6,de(fe,Z,.038+.44*(1-B)**2,.019+.028*(1-B),D.block||G%4===0?ne:A,4*(1-B)**1.35)}}for(let C of Fn)if(!(C.age<0||C.age>1.78))for(let D=0;D<21;D++){let B=(C.age-.014*D)/(1+.46*Math.abs(Math.cos(D*3.7)));if(B<=0||B>=1)continue;let H=C.height*(.37+.51*(D*.618%1)),q=C.age,G=Ra(C.dir+Math.sin(D*4.21)*.83),K=C.p.clone().addScaledVector(G,H*(.12+B*.67));K.y=Ct(C.p.y+H,it(K.x,K.z),B*B),K.x+=.23*Math.sin(q*5+D),G.y=Math.sin(D+8*q),de(K,G,.105,.058,D%3?[.24,.39,.067]:[.46,.29,.084],1-B*B)}for(let C of pn)V(D=>{let B=C.p.clone().addScaledVector(C.dir,-D*1.95);return[B,B.clone().add(new he(0,.126,.04)),1-D]},k,4,8);if(Wt<0){for(let C of Wo)if(C.distanceTo(U)<36)for(let D=0;D<3;D++)z(C,1.7+D*.12,.137,.12+.045*D,Ge,6.284,A,.6+.32*Math.sin(Ge*3+D));for(let[C,D]of sr.entries())!or.has(C)&&D.distanceTo(U)<16&&z(D,.19,.085,1.53+.08*Math.sin(Ge*2),Ge*3,4.7,A,1.32,.21)}for(;fn.length&&Ge-fn[0].start>.73;)fn.shift();for(let{x:C,z:D,power:B,type:H,start:q,axis:G}of fn){let K=Ge-q,Z=H==="foot",fe=H==="strike",De=H==="land",Ve=Math.sqrt(B),ze=C*3.71+D*1.18+q*19.6,st=(Z?.32:fe?.55:.46)*Ve,Bt=K/st;if(Bt>=1||K<0)continue;let Ye=[.64,.87,.97],Fe=.54+.45*Math.sin(Math.PI*Bt),Ga=G+(Z?Math.PI:fe?.12:0),Ft=De?Math.PI:fe?1.55:1.24;for(let et of[-1,1])V(qt=>{let Mt=Ga+et*(.12+Ft*qt),jt=Math.sin(Mt*9.5+ze)*.22+.67+.14*Math.sin(Mt*23+ze),Sr=.065+K*(Z?1.03:2.24)*(.59+.61*jt),Ar=4*Bt*(1-Bt)*jt*(Z?.155:fe?.43:.36)*B,Er=C+Sr*Math.sin(Mt),Ds=D+Sr*Math.cos(Mt)+K*.17;return[[Er,-3.344+Ar,Ds],[Er-.11*Math.sin(Mt),-3.352+Ar*.46,Ds-.11*Math.cos(Mt)],Math.sin(Math.PI*qt)*Be.smoothstep(jt,.41,.81)]},Ye,Fe*(1-Bt)*.93,Z?12:28);for(let et=0;et<(Z?10:fe?33:21);et++){let qt=ze+2.39996*et,Mt=Ga+Math.sin(qt)*Ft+.23*Math.cos(et*5.8),jt=st*(.79+.19*Math.cos(5.23*qt));if(K>jt)continue;let Sr=(Z?1.45:2.88)*(.69+.32*Math.sin(qt*3.7)),Ar=Math.sin(Mt)*Sr,Er=Math.cos(Mt)*Sr+.18,Ds=new he(C+K*Ar,-3.33+K*(jt-K)*7.8,D+K*Er);de(Ds,new he(Ar,7.8*(jt-2*K),Er).normalize(),.045+.055*Math.abs(1-2*K/jt),.014+.014*Math.abs(Math.cos(qt)),Ye,(1-Bt)*2.9)}}if(!b)return;c.writeBuffer(Ph,0,xa,0,b);let xe=i.beginRenderPass({colorAttachments:[{view:yn(Da),loadOp:"load",storeOp:"store"}],depthStencilAttachment:{view:yn(cn),depthLoadOp:"load",depthStoreOp:"store"}});xe.setPipeline(kh),xe.setBindGroup(0,Df),xe.setVertexBuffer(0,Ph),xe.draw(b/7),xe.end()}let Ps=0,Rm=performance.now(),Im=0,Lf=Q(We.getBindGroupLayout(0),Ln[0]),Nh=a.createQuerySet({type:"occlusion",count:1}),Dh=a.createBuffer({size:256,usage:l.QUERY_RESOLVE|l.COPY_SRC}),Uf=Array.from({length:4},()=>a.createBuffer({size:8,usage:l.MAP_READ|l.COPY_DST})),Ns=-100,Mr=!0,Fh=new he,Lh=new he,bc=0;function Of(i){let o=Uf[St%4];if(o.mapState!=="unmapped")return;let b=i.beginRenderPass({colorAttachments:[],depthStencilAttachment:{view:yn(cn),depthReadOnly:!0},occlusionQuerySet:Nh});b.setPipeline(We),b.setBindGroup(0,Lf),b.beginOcclusionQuery(0),b.draw(4),b.endOcclusionQuery(),b.end(),i.resolveQuerySet(Nh,0,1,Dh,0),i.copyBufferToBuffer(Dh,0,o,0,8);let d=bc,A=St,k=Ce.clone(),E=Yt.clone();return()=>o.mapAsync(GPUMapMode.READ).then(()=>{d===bc&&A>Ns&&(Mr=new BigUint64Array(o.getMappedRange())[0]>0n,Ns=A,Fh.copy(k),Lh.copy(E)),o.unmap()}).catch(()=>{Mr=!0})}function Uh(i){gh(i),Sf(),Qn=$n=0;let o=a.createCommandEncoder();if(Kl=Xl[$i.run(o,i)],kl||(Ti(o,4),kl=!0),wi&&Ti(o,1,!1,!0),o.copyTextureToTexture({texture:Pl},{texture:Un},[n,n]),Ti(o,1),Is&&tt[55]>.01){tt[539]&&o.copyTextureToTexture({texture:bi,origin:[0,0,320]},{texture:Bl},[128,32,64]);let E=o.beginComputePass();E.setPipeline(Zd),E.setBindGroup(0,jl),E.dispatchWorkgroups(16,8,16),E.end()}if(cc){let E=o.beginComputePass();E.setPipeline(vo),E.setBindGroup(0,jl),E.dispatchWorkgroups(40,12,40),E.end()}St||(bc++,Mr=!0,Ns=-100);let b=hn.setFromProjectionMatrix(ga,Ma).intersectsBox(vf)&&vh(yr,!1),d=b&&(Mr||St-Ns>6||Ce.x>16||Fh.distanceToSquared(Ce)>.85||Lh.dot(Yt)<.9997);Be.smoothstep(sn,.018,.744)>.015&&Ul(o,3),sc=d&&vh(xr,!0),sc&&Ul(o,2),Ti(o,0);let A=b&&Ce.x<17&&(St%4===0||!Mr)?Of(o):null;if(d){let E=[yr.x,yr.y,0];o.copyTextureToTexture({texture:Da,origin:E},{texture:es,origin:E},[yr.w,yr.h]),o.copyTextureToTexture({texture:cn},{texture:$r},[xt,lt]),Ti(o,0,!0)}ca.noFX||(Pf(o),Ff(o,i));function k(E,V,...z){let ee=o.beginRenderPass({colorAttachments:z.map(ne=>uc(ne))});ee.setPipeline(E),ee.setBindGroup(0,V),ee.draw(3),E===li&&Et>.012&&(ee.setPipeline(Pn),ee.draw(4,Math.ceil((t?5600:17200)*Et))),E===qr&&(ee.setPipeline(Ji),ee.draw(4,cs.length)),ee.end()}k(hi,zo,ns,is),k(na,zo,ts),k(qr,Jl,as),k(li,Yl[Ps],S.getCurrentTexture(),rs[1-Ps]),Ps=1-Ps,c.submit([o.finish()]),A?.(),St++,zd={alertSeen:yi,cone:Jo[0].ranges[12],ripples:dn.filter(E=>Ge-E[2]<.6&&E[3]>0).length,edict:bt[4].order?.targets.length||0,felled:Fn.filter(E=>E.age>=0).length,treeCount:Fn.length,marks:dn.filter(E=>Ge-E[2]<.85&&E[3]<0).length,cameraLength:On,showRiver:d,mirrorNeeded:sc,parries:Qo,bag:[...pt.bag],doors:Gn.map(E=>E.f),sounds:u.ready(),clip:Se,action:ae,charge:Yn,cool:Array.from(Ta),fx:Qa.length,attack:ke,gpu:e.info?.architecture,vendor:e.info?.vendor,W:ci.width,H:ci.height,hp:La,enemy:bt.map(E=>E.hp),drawCount:Qn,faces:$n,eye:Ce.toArray(),hero:U.toArray(),view:Wt,frame:St}}function Oh(){pt.draw(),za("hud").classList.toggle("modal",!!pt.page||!!Ja)}dr(ta.has("view")?Number(ta.get("view")):-1),!ta.has("test")&&!ta.has("play")&&!ta.has("view")&&ys("hall");async function zh(i){let o=Na("#quality");i&&!t&&(o.hidden=!1),await Vt.finish((b,d)=>be(b,d,!0),i),t||(Rl=Tl(),Do=Il(0),Ei.set(5,5,5)),o.hidden=!0}ta.has("test")||ta.has("play")||ta.has("view")?await zh(!1):zh(!0).catch(()=>{Na("#quality").textContent="\u9AD8\u6E05\u6750\u8D28\u8F7D\u5165\u4E2D\u65AD \xB7 \u5F53\u524D\u53EF\u7EE7\u7EED\u6E38\u73A9"}),window.probe={...ta.has("test")?{hurt:Ms}:{},logbook:pt,climate:Rt,command:ys,getState:()=>({elapsed:Wn,hp:La,observer:Ja,heading:At,hold:Oa,yaw:ia,move:oa,clock:jn,wind:hs,rain:Et,standing:sn,air:Ot,near:Zt}),choose:dr,frameDraw:Uh,done:()=>c.onSubmittedWorkDone(),stats:()=>zd,travel:nr,simulate:gh,act:br,hero:U,canvas:ci},Na("#intro").hidden=!0,za("hud").hidden=ta.has("test");let _r=performance.now(),pc=0;document.addEventListener("visibilitychange",()=>{bs(),pt.resetPointers(),_r=performance.now()});function wr(i){if(go)return;if(document.hidden){_r=i,requestAnimationFrame(wr);return}if(ba||pt.page&&!["hall","env"].includes(pt.page)){_r=i,Xn=0,Oh(),requestAnimationFrame(wr);return}if(pc>=(t?2:3)){requestAnimationFrame(wr);return}(!Xn||i-Xn>1600)&&(Xn=i,xs=0),i-Xn>=600&&(uh=Math.round(xs*1e3/(i-Xn)),xs=0,Xn=i),xs++,pc++;let o=Lt((i-_r)*.001,.001,.083);_r=i,Uh(o),c.onSubmittedWorkDone().then(()=>pc--),Oh(),requestAnimationFrame(wr)}ta.has("test")||requestAnimationFrame(wr)}_m().catch(xo);window.addEventListener("error",u=>xo(u.message));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

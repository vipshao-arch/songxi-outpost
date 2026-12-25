function Hh(u,e){let t=e.length/64,a=new Int32Array(t*16),n=new Uint8Array(a.buffer);if(!Number.isInteger(t))throw Error("\u5B9E\u4F8B\u8868\u957F\u5EA6\u4E0D\u6B63\u786E");for(let s=0;s<64;s++)for(let c=0,h=s;c<t;c++,h+=64)n[h]=e[s*t+c];let r=new Array(t);for(let s=0;s<t;s++){let c=s*16,h=u.instanceTypes[a[c]],l=new Array(18);l[0]=h[0],l[1]=h[1].slice(),l[2]=h[2];for(let b=1;b<=15;b++)l[b+2]=a[c+b]*1/1e6;r[s]=l}return delete u.instanceTypes,u.scene=r,u}function Bs(u,e=1,t=!0){let a=new Uint16Array(u.length/2),n=a.length/e;for(let r=0;r<e;r++){let s=r*2*n,c=s+n,h=0;for(let l=0,b=r;l<n;l++,b+=e){let v=u[s+l]|u[c+l]<<8;a[b]=h=t?h+v&65535:v}}return new Uint8Array(a.buffer)}function Wh(u,e){let t=e.clips[0][2],a=(u.length-t)/10,n=e.n*10,r=u.slice(t);for(let s=0;s<10;s++)for(let c=0,h=t+s;c<a;c++,h+=10)u[h]=r[s*a+c];for(let s=t+n;s<u.length;s+=10){for(let c=s;c<s+6;c+=2){let h=u[c]+u[c-n];u[c]=h,u[c+1]+=u[c-n+1]+(h>>8)}for(let c=s+6;c<s+10;c++)u[c]+=u[c-n]}return u}function qh(u){let e=u.length/8,t=new Uint16Array(e*4);for(let a=0;a<4;a++){let n=0;for(let r=0,s=a;r<e;r++,s+=4)n=n+u[2*a*e+r]+(u[(2*a+1)*e+r]<<8)&65535,t[s]=n}return new Uint8Array(t.buffer)}var Ir={core:{c089b47adfda48044:[1501412,{"gust.bin":[0,10391688]}],c8877f74c2dd4dcb9:[493466,{"pose.bin":[0,71580],"rig.bin":[71580,1128716]}],c0d93823de125ae17:[28122,{"understory.bin":[0,77756]}],ceacd79a23da2beb8:[207180,{bronze:[0,207174]}],c36c2d2281462a008:[1939359,{"guard3.bin":[0,3702512]}],ca131e63f16271594:[2100265,{"guard4.bin":[0,4001628],"guards.json":[4001628,1114]}],c5123eae7ec48a2d6:[4801307,{"transport.bin":[0,12648400]}],c8684a67f1d36676b:[3101816,{"arms2.bin":[0,87380],"arms3.bin":[87380,43692],"arms4.bin":[131072,21844],"banks.bin":[152916,1737488],"body2.bin":[1890404,349524],"body3.bin":[2239928,349524],"body4.bin":[2589452,349524],"colliders.json":[2938976,25432],"field.bin":[2964408,3145728]}],c39b22fbd06196caa:[1571052,{"ground.bin":[0,2045682],"guard2.bin":[2045682,2378208]}]},desktop:{dc9f5422787c274ca:[2078323,{"focus.bin":[0,11854035]}],d0ed53da5595617c7:[2885306,{"tiers.bin":[0,6724176]}],d7d6d76fd14279d11:[13896615,{"g0.bin":[0,23285043]}],dd782a7656dd03345:[11608133,{"g1.bin":[0,23471243]}],d4ece8a79161939e4:[10344355,{"g2.bin":[0,22468433]}],d18c8ecc7912f43b5:[9725765,{"g3.bin":[0,23004476]}],df99c6d724b4c97b0:[10041683,{"g4.bin":[0,23971441]}],dea3afb506d3c8070:[10642975,{"g5.bin":[0,23944298]}],ddff360ab6a69cac7:[3779424,{"g6.bin":[0,3782429],0:[3782429,349552],1:[4131981,174776],2:[4306757,174776],3:[4481533,174776],4:[4656309,349552],5:[5005861,349552],6:[5355413,174776],7:[5530189,349552],9:[5879741,174776]}],d767cfbe6ef9c89ad:[4536617,{10:[0,349552],12:[349552,349552],13:[699104,174776],14:[873880,349552],16:[1223432,349552],17:[1572984,174776],18:[1747760,174776],19:[1922536,349552],21:[2272088,349552],23:[2621640,349552],24:[2971192,174776],26:[3145968,349552],27:[3495520,174776],29:[3670296,349552],30:[4019848,174776],31:[4194624,174776],32:[4369400,174776],33:[4544176,174776],34:[4718952,349552],35:[5068504,349552],36:[5418056,174776],37:[5592832,349552],38:[5942384,174776]}],d6e11a92f0465fa50:[4751095,{39:[0,174776],40:[174776,349552],41:[524328,174776],42:[699104,174776],43:[873880,349552],44:[1223432,174776],45:[1398208,174776],46:[1572984,349552],47:[1922536,349552],48:[2272088,174776],49:[2446864,349552],50:[2796416,174776],51:[2971192,174776],52:[3145968,349552],53:[3495520,349552],54:[3845072,174776],57:[4019848,349552],58:[4369400,349552],59:[4718952,174776],60:[4893728,174776],61:[5068504,349552],62:[5418056,174776],63:[5592832,174776],64:[5767608,349552]}],db09ce92f819ca8fa:[4742505,{65:[0,174776],66:[174776,174776],67:[349552,349552],68:[699104,174776],69:[873880,174776],70:[1048656,349552],71:[1398208,174776],72:[1572984,174776],73:[1747760,349552],74:[2097312,174776],75:[2272088,174776],76:[2446864,349552],77:[2796416,174776],78:[2971192,174776],79:[3145968,349552],80:[3495520,174776],81:[3670296,174776],83:[3845072,174776],84:[4019848,174776],85:[4194624,349552],86:[4544176,174776],87:[4718952,174776],89:[4893728,174776],90:[5068504,349552],91:[5418056,174776],92:[5592832,174776],93:[5767608,349552]}],d7b96a90520983c7d:[4861666,{94:[0,174776],95:[174776,349552],96:[524328,174776],97:[699104,349552],98:[1048656,174776],99:[1223432,174776],100:[1398208,349552],101:[1747760,174776],102:[1922536,174776],103:[2097312,349552],104:[2446864,174776],105:[2621640,174776],106:[2796416,349552],107:[3145968,174776],108:[3320744,174776],109:[3495520,174776],110:[3670296,349552],111:[4019848,174776],112:[4194624,174776],113:[4369400,349552],114:[4718952,174776],115:[4893728,174776],116:[5068504,349552],117:[5418056,174776],118:[5592832,174776],119:[5767608,349552]}],d51f46304867487dc:[4672603,{120:[0,174776],121:[174776,174776],122:[349552,349552],123:[699104,174776],124:[873880,174776],125:[1048656,349552],126:[1398208,174776],127:[1572984,174776],128:[1747760,349552],129:[2097312,174776],130:[2272088,174776],131:[2446864,349552],132:[2796416,174776],133:[2971192,174776],134:[3145968,349552],135:[3495520,174776],136:[3670296,174776],137:[3845072,349552],138:[4194624,174776],139:[4369400,174776],140:[4544176,349552],141:[4893728,174776],142:[5068504,174776],143:[5243280,349552],144:[5592832,174776],145:[5767608,174776]}],d8c524d79541aeb60:[4861355,{146:[0,349552],147:[349552,174776],148:[524328,174776],149:[699104,349552],150:[1048656,174776],151:[1223432,174776],152:[1398208,349552],153:[1747760,174776],154:[1922536,174776],155:[2097312,349552],156:[2446864,174776],157:[2621640,174776],158:[2796416,349552],159:[3145968,174776],160:[3320744,174776],161:[3495520,349552],162:[3845072,174776],163:[4019848,1398100],164:[5417948,174776],165:[5592724,174776],166:[5767500,349552]}],d24ad7c008dd723b7:[338505,{167:[0,174776],168:[174776,174776],169:[349552,174776],170:[524328,43704]}],de5d17022f082de50:[978495,{placements:[0,1702272],"valley.json":[1702272,286658],"focus.json":[1988930,5224],"tiers.json":[1994154,13573]}]},lite:{labb392d658afa17e:[4337862,{"l0.bin":[0,5858322]}],l76ab4cd9da833944:[3895712,{"l1.bin":[0,5994543]}],l025160c4765f033b:[235958,{"l10.bin":[0,345062]}],l25c50055230f3300:[4125070,{"l2.bin":[0,5918416]}],lc036cede94771bcf:[4046266,{"l3.bin":[0,5999859]}],l0f0c9f4827ae6c32:[4244243,{"l4.bin":[0,5997649]}],l8b1023c61f7d4791:[4241064,{"l5.bin":[0,5956795]}],l9bff7e119f33803e:[4133308,{"l6.bin":[0,5966005]}],l8452f0d70a3709a5:[3558597,{"l7.bin":[0,5992828]}],l36a646bb7ba08ba5:[3744662,{"l8.bin":[0,5786593]}],lfec4c4ae4b0f2c81:[3518644,{"l9.bin":[0,5892114],0:[5892114,168242]}],l1bb14dd115e17577:[6176114,{1:[0,190950],2:[190950,144896],3:[335846,29334],4:[365180,267220],5:[632400,334782],6:[967182,169856],7:[1137038,242892],9:[1379930,28848],10:[1408778,87818],12:[1496596,283574],13:[1780170,90256],14:[1870426,184982],16:[2055408,241568],17:[2296976,30416],18:[2327392,212658],19:[2540050,166766],21:[2706816,37950],23:[2744766,32812],24:[2777578,44524],26:[2822102,69534],27:[2891636,60558],29:[2952194,26222],30:[2978416,26972],31:[3005388,24414],32:[3029802,174968],33:[3204770,27108],34:[3231878,35978],35:[3267856,54406],36:[3322262,43266],37:[3365528,20606],38:[3386134,19290],39:[3405424,71800],40:[3477224,26708],41:[3503932,15612],42:[3519544,106464],43:[3626008,40898],44:[3666906,27018],45:[3693924,163218],46:[3857142,52002],47:[3909144,87346],48:[3996490,139528],49:[4136018,48598],50:[4184616,39578],51:[4224194,43212],52:[4267406,90488],53:[4357894,10780],54:[4368674,16308],57:[4384982,125992],58:[4510974,26428],59:[4537402,24812],60:[4562214,138936],61:[4701150,6380],62:[4707530,20124],63:[4727654,157868],64:[4885522,49960],65:[4935482,39872],66:[4975354,141728],67:[5117082,50846],68:[5167928,33512],69:[5201440,86370],70:[5287810,37988],71:[5325798,26504],72:[5352302,107362],73:[5459664,47690],74:[5507354,18230],75:[5525584,114962],76:[5640546,49472],77:[5690018,33058],78:[5723076,100732],79:[5823808,35896],80:[5859704,26798],81:[5886502,179992],83:[6066494,37266],84:[6103760,76114]}],lc3c307a25d0ce7a9:[6187755,{85:[0,31408],86:[31408,18234],87:[49642,167480],89:[217122,120078],90:[337200,50514],91:[387714,38970],92:[426684,104668],93:[531352,42652],94:[574004,24152],95:[598156,77314],96:[675470,64224],97:[739694,34044],98:[773738,29800],99:[803538,175670],100:[979208,53734],101:[1032942,35498],102:[1068440,122218],103:[1190658,48170],104:[1238828,26430],105:[1265258,163116],106:[1428374,30334],107:[1458708,32438],108:[1491146,24722],109:[1515868,143870],110:[1659738,53578],111:[1713316,41390],112:[1754706,116320],113:[1871026,19540],114:[1890566,57918],115:[1948484,128594],116:[2077078,53584],117:[2130662,42142],118:[2172804,118546],119:[2291350,38958],120:[2330308,18622],121:[2348930,123084],122:[2472014,49626],123:[2521640,35630],124:[2557270,136150],125:[2693420,42288],126:[2735708,30700],127:[2766408,124026],128:[2890434,46458],129:[2936892,31076],130:[2967968,120960],131:[3088928,15404],132:[3104332,32672],133:[3137004,161846],134:[3298850,58236],135:[3357086,44588],136:[3401674,154934],137:[3556608,58934],138:[3615542,13618],139:[3629160,159932],140:[3789092,42210],141:[3831302,32816],142:[3864118,94186],143:[3958304,26944],144:[3985248,28620],145:[4013868,109100],146:[4122968,42614],147:[4165582,31506],148:[4197088,75242],149:[4272330,40914],150:[4313244,15124],151:[4328368,155470],152:[4483838,26794],153:[4510632,35508],154:[4546140,83696],155:[4629836,30460],156:[4660296,38506],157:[4698802,112074],158:[4810876,30512],159:[4841388,49816],160:[4891204,134344],161:[5025548,36274],162:[5061822,26782],163:[5088604,788718],164:[5877322,16746],165:[5894068,106808],166:[6000876,15750],167:[6016626,21276],168:[6037902,95158],169:[6133060,49404],170:[6182464,5900]}],l77d03c0eb1253a75:[67543,{bannerv:[0,123800],banneri:[123800,65045],"banner.json":[188845,285]}],lb50e0f50afd94fb6:[972414,{placements:[0,1702272],"lite.json":[1702272,284678]}]},upgrade:{ue1e1a4fae96678ef:[21293040,{0:[0,22020096]}],u73234acabab8ab4e:[3749096,{1:[0,2621440],2:[2621440,2621440],3:[5242880,524288]}],ucbef3f87931a5914:[5134662,{4:[0,5242880]}],u896f0ecba4699fa6:[5183268,{5:[0,5242880]}],ube7ddd90ca4fb14b:[1753006,{6:[0,2621440]}],uaa1958c3dd4efe1b:[21289340,{7:[0,22020096]}],u1208b7bf1a190c47:[1575047,{9:[0,2621440]}],u7464e3995279d50b:[19549511,{10:[0,22020096]}],ue4e2325ca9adf2bb:[5113807,{12:[0,5242880]}],uf38f0bbcc1eb0c30:[1544405,{13:[0,2621440]}],ue1045af1e1678eba:[4931447,{14:[0,5242880]}],ud9f8672db81cc0c7:[5454483,{16:[0,5242880],17:[5242880,524288]}],uace48fc40a4c6d56:[1811928,{18:[0,2621440]}],u1515861c1277ff78:[5137802,{19:[0,5242880]}],uc49eade53c0345c2:[4754254,{21:[0,5242880]}],ua20940f812432fea:[1277544,{23:[0,1048576],24:[1048576,524288]}],uf2fd9d4cd9bd91cf:[2920748,{26:[0,5242880]}],u51d95bae248fe994:[1288122,{27:[0,2621440],29:[2621440,1048576],30:[3670016,524288],31:[4194304,524288]}],u5cf95e6d11c48b2d:[2194853,{32:[0,2621440],33:[2621440,524288]}],ucd4b31ec5c5f3707:[4784928,{34:[0,5242880]}],ucc29208228c35aa9:[2177618,{35:[0,5242880]}],uc255cfc595c7f765:[562211,{36:[0,11010048]}],u01e917fdf8e9a906:[2766324,{37:[0,5242880],38:[5242880,524288]}],uecdd8ed62f4b0a71:[1862802,{39:[0,2621440],40:[2621440,1048576],41:[3670016,524288]}],u3aa1a83375e42c3e:[1304021,{42:[0,2621440]}],ucf2e093245492c6d:[4088624,{43:[0,5242880],44:[5242880,524288]}],u362cf260ebe23899:[1729317,{45:[0,2621440]}],u3b16ce665eb2d72a:[4871630,{46:[0,5242880]}],u00d70fe290b096bb:[1856090,{47:[0,5242880]}],u49f2b17d9fa8c33c:[2479098,{48:[0,2621440],49:[2621440,1048576],50:[3670016,524288],51:[4194304,524288]}],u9bf1e1646487345f:[4698181,{52:[0,5242880]}],uf4893a3e32110ae0:[4819043,{53:[0,5242880]}],u514e7695057c45d8:[1646977,{54:[0,2621440]}],u1a7456ab5656b3c9:[4865973,{57:[0,5242880]}],u6d0c1b0fe6b11132:[5084417,{58:[0,5242880],59:[5242880,524288]}],u9b12bea8b3937cdb:[1640967,{60:[0,2621440]}],u6ef1eed22e39b43f:[4614393,{61:[0,5242880],62:[5242880,524288]}],ua3622f3e2a81017c:[1593035,{63:[0,2621440]}],uc991b9bacc53afea:[4925243,{64:[0,5242880],65:[5242880,524288]}],uf9096fa8e61b3e01:[1611526,{66:[0,2621440]}],u90f18f5dbf8e0f21:[5201216,{67:[0,5242880],68:[5242880,524288]}],u0c42bed13f49ef23:[1794519,{69:[0,2621440],70:[2621440,1048576],71:[3670016,524288]}],ud796ba23976592f0:[16e5,{72:[0,2621440]}],u20c19c6671b8408c:[5170555,{73:[0,5242880],74:[5242880,524288]}],ucde8755aafed7194:[1548385,{75:[0,2621440]}],ubd49bf81b266578a:[5152839,{76:[0,5242880],77:[5242880,524288]}],u92437dc63dddcce4:[1764353,{78:[0,2621440],79:[2621440,1048576],80:[3670016,524288]}],uaeab63884bd90160:[2853431,{81:[0,2621440],83:[2621440,524288],84:[3145728,2621440]}],u913bffc49334d96b:[3567683,{85:[0,1048576],86:[1048576,524288],87:[1572864,2621440]}],ua62b969a6b1f8d61:[2946624,{89:[0,2621440],90:[2621440,1048576],91:[3670016,524288]}],uec217818d50fd7a5:[1283405,{92:[0,2621440]}],u1751116d991a2211:[4270864,{93:[0,5242880],94:[5242880,524288]}],uaf26bd1e58a5763c:[1995294,{95:[0,5242880]}],u988f3e2f732948fe:[1553210,{96:[0,2621440],97:[2621440,1048576],98:[3670016,524288]}],u5707caa4720169d2:[1807201,{99:[0,2621440]}],u16c3d0aa5cc095ce:[5372987,{100:[0,5242880],101:[5242880,524288]}],u6fdb816e559ef38e:[1619639,{102:[0,2621440]}],u80e71e4737cee6bf:[5273505,{103:[0,5242880],104:[5242880,524288]}],u9ecf31f975d57851:[1783117,{105:[0,2621440]}],u74361cfc9776d688:[5192670,{106:[0,5242880],107:[5242880,524288]}],u743bb6bcc490e9fa:[3264508,{108:[0,524288],109:[524288,2621440],110:[3145728,1048576],111:[4194304,524288]}],u651e98198e1c1ef7:[2720573,{112:[0,2621440],113:[2621440,1048576],114:[3670016,524288]}],uafeec3ff424678be:[2954798,{115:[0,2621440],116:[2621440,1048576],117:[3670016,524288]}],ueeb46045848bf9ad:[1299465,{118:[0,2621440]}],uc04b19cca6d48070:[4247483,{119:[0,5242880],120:[5242880,524288]}],ufd4dbd0d64e10d79:[2802249,{121:[0,2621440],122:[2621440,1048576],123:[3670016,524288]}],u96ab0adcd560d510:[1659227,{124:[0,2621440]}],u0eb82f570f71c69b:[5069375,{125:[0,5242880],126:[5242880,524288]}],u5058d78e00b0f08e:[1682085,{127:[0,2621440]}],ud4d2de10f8a0764b:[4879672,{128:[0,5242880]}],u753dec1f79db6f2f:[2790474,{129:[0,2621440],130:[2621440,2621440]}],u59e77b061c6008b7:[3731069,{131:[0,1048576],132:[1048576,524288],133:[1572864,2621440],134:[4194304,1048576],135:[5242880,524288]}],ub0908348107636b6:[1719702,{136:[0,2621440]}],u49fd115f3c286da6:[5347964,{137:[0,5242880],138:[5242880,524288]}],u753269a386bf8a5a:[1726476,{139:[0,2621440]}],u5fe1b7b17ea8ce61:[5194556,{140:[0,5242880],141:[5242880,524288]}],u6983667c195ac17c:[2456675,{142:[0,2621440],143:[2621440,1048576],144:[3670016,524288]}],u91663844478d5813:[1899233,{145:[0,2621440],146:[2621440,1048576],147:[3670016,524288]}],u9b695a92c8fb61ab:[1437180,{148:[0,2621440]}],u08c78b96ef31ffc8:[5168780,{149:[0,5242880],150:[5242880,524288]}],ua4346e62bfdd0c0e:[1710837,{151:[0,2621440]}],u81c88f717ba31cc0:[5029100,{152:[0,5242880],153:[5242880,524288]}],ubf4c12f2ca8b90f2:[1264548,{154:[0,2621440]}],ub68539aeb5ee58b3:[4161989,{155:[0,5242880],156:[5242880,524288]}],u8bae236c25136727:[2809338,{157:[0,2621440],158:[2621440,1048576],159:[3670016,524288]}],ua1c94b47df13d7b5:[1728331,{160:[0,2621440]}],ua1e7b8792e53a260:[4774857,{161:[0,5242880]}],u1380ffa844cbbd68:[3291692,{162:[0,2621440],164:[2621440,524288],165:[3145728,2621440]}],u0c824d8acfce57a9:[913121,{166:[0,1048576],167:[1048576,524288]}]}};var pd=1;var md=3;var Lc=0,Uc=1,Oc=2,zc=3,Bc=4,jc=5,Gc=6,Vc=7,gd=0,xd=1,yd=2;var al=1,nl=2,il=3,rl=4,sl=5,ol=6,cl=7;var ll=300;var vd=302;var Hc=1e3,Nr=1001,Wc=1002;var Md=1006;var _d=1008;var hl=1009;var wd=1023;var Lr=2300,eo=2301,Qs=2302,qc=2303,Xc=2400,Jc=2401,Kc=2402;var dl="",_a="srgb",Yc="srgb-linear",Zc="linear",$s="srgb";var Nn=2e3,wa=2001;var Xf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Xf.Float16Array=Float16Array);function Jf(u){return ArrayBuffer.isView(u)&&!(u instanceof DataView)}function Qc(u){return document.createElementNS("http://www.w3.org/1999/xhtml",u)}var Xh={},to=null;function Sd(u){let e=u[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=u[1];t&&t.isStackTrace?u[0]+=" "+t.getLocation():u[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return u}function Ft(...u){u=Sd(u);let e="THREE."+u.shift();if(to)to("warn",e,...u);else{let t=u[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...u)}}function Ct(...u){u=Sd(u);let e="THREE."+u.shift();if(to)to("error",e,...u);else{let t=u[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...u)}}function Dn(...u){let e=u.join(" ");e in Xh||(Xh[e]=!0,Ft(...u))}var Kf={[Lc]:Lc,[Oc]:Gc,[Bc]:Bc,[zc]:jc,[Uc]:Uc,[Gc]:Oc,[Vc]:Vc,[jc]:zc},Ur=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let a=this._listeners;a[e]===void 0&&(a[e]=[]),a[e].indexOf(t)===-1&&a[e].push(t)}hasEventListener(e,t){let a=this._listeners;return a===void 0?!1:a[e]!==void 0&&a[e].indexOf(t)!==-1}removeEventListener(e,t){let a=this._listeners;if(a===void 0)return;let n=a[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let a=t[e.type];if(a!==void 0){e.target=this;let n=a.slice(0);for(let r=0,s=n.length;r<s;r++)n[r].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jh=1234567,Dr=Math.PI/180,Or=180/Math.PI;function xo(){let u=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(Jt[u&255]+Jt[u>>8&255]+Jt[u>>16&255]+Jt[u>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[a&255]+Jt[a>>8&255]+Jt[a>>16&255]+Jt[a>>24&255]).toLowerCase()}function Le(u,e,t){return Math.max(e,Math.min(t,u))}function fl(u,e){return(u%e+e)%e}function Yf(u,e,t,a,n){return a+(u-e)*(n-a)/(t-e)}function Zf(u,e,t){return u!==e?(t-u)/(e-u):0}function Fr(u,e,t){return(1-t)*u+t*e}function Qf(u,e,t,a){return Fr(u,e,1-Math.exp(-t*a))}function $f(u,e=1){return e-Math.abs(fl(u,e*2)-e)}function eu(u,e,t){return u<=e?0:u>=t?1:(u=(u-e)/(t-e),u*u*(3-2*u))}function tu(u,e,t){return u<=e?0:u>=t?1:(u=(u-e)/(t-e),u*u*u*(u*(u*6-15)+10))}function au(u,e){return u+Math.floor(Math.random()*(e-u+1))}function nu(u,e){return u+Math.random()*(e-u)}function iu(u){return u*(.5-Math.random())}function ru(u){u!==void 0&&(Jh=u);let e=Jh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function su(u){return u*Dr}function ou(u){return u*Or}function cu(u){return u>0&&Number.isInteger(u)&&2**Math.round(Math.log2(u))===u}function lu(u){return Math.pow(2,Math.ceil(Math.log2(u)))}function Ad(u){return Math.pow(2,Math.floor(Math.log2(u)))}function hu(u,e,t,a,n){let r=Math.cos,s=Math.sin,c=r(t/2),h=s(t/2),l=r((e+a)/2),b=s((e+a)/2),v=r((e-a)/2),y=s((e-a)/2),g=r((a-e)/2),x=s((a-e)/2);switch(n){case"XYX":u.set(c*b,h*v,h*y,c*l);break;case"YZY":u.set(h*y,c*b,h*v,c*l);break;case"ZXZ":u.set(h*v,h*y,c*b,c*l);break;case"XZX":u.set(c*b,h*x,h*g,c*l);break;case"YXY":u.set(h*g,c*b,h*x,c*l);break;case"ZYZ":u.set(h*x,h*g,c*b,c*l);break;default:Ft("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Ed(u){switch(u.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function du(u,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return u;let t=Ed(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(u/t,-1)}function fu(u,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return u;let t=Ed(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(u*t)}var je={DEG2RAD:Dr,RAD2DEG:Or,generateUUID:xo,clamp:Le,euclideanModulo:fl,mapLinear:Yf,inverseLerp:Zf,lerp:Fr,damp:Qf,pingpong:$f,smoothstep:eu,smootherstep:tu,randInt:au,randFloat:nu,randFloatSpread:iu,seededRandom:ru,degToRad:su,radToDeg:ou,isPowerOfTwo:cu,ceilPowerOfTwo:lu,floorPowerOfTwo:Ad,setQuaternionFromProperEuler:hu,normalize:fu,denormalize:du},Vt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,a=this.y,n=e.elements;return this.x=n[0]*t+n[3]*a+n[6],this.y=n[1]*t+n[4]*a+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Le(this.x,e.x,t.x),this.y=Le(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Le(this.x,e,t),this.y=Le(this.y,e,t),this}clampLength(e,t){let a=this.length();return this.divideScalar(a||1).multiplyScalar(Le(a,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let a=this.dot(e)/t;return Math.acos(Le(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,a=this.y-e.y;return t*t+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,a){return this.x=e.x+(t.x-e.x)*a,this.y=e.y+(t.y-e.y)*a,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let a=Math.cos(t),n=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*a-s*n+e.x,this.y=r*n+s*a+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class{constructor(e=0,t=0,a=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=a,this._w=n}static slerpFlat(e,t,a,n,r,s,c){let h=a[n+0],l=a[n+1],b=a[n+2],v=a[n+3],y=r[s+0],g=r[s+1],x=r[s+2],m=r[s+3];if(v!==m||h!==y||l!==g||b!==x){let w=h*y+l*g+b*x+v*m;w<0&&(y=-y,g=-g,x=-x,m=-m,w=-w);let _=1-c;if(w<.9995){let T=Math.acos(w),P=Math.sin(T);_=Math.sin(_*T)/P,c=Math.sin(c*T)/P,h=h*_+y*c,l=l*_+g*c,b=b*_+x*c,v=v*_+m*c}else{h=h*_+y*c,l=l*_+g*c,b=b*_+x*c,v=v*_+m*c;let T=1/Math.sqrt(h*h+l*l+b*b+v*v);h*=T,l*=T,b*=T,v*=T}}e[t]=h,e[t+1]=l,e[t+2]=b,e[t+3]=v}static multiplyQuaternionsFlat(e,t,a,n,r,s){let c=a[n],h=a[n+1],l=a[n+2],b=a[n+3],v=r[s],y=r[s+1],g=r[s+2],x=r[s+3];return e[t]=c*x+b*v+h*g-l*y,e[t+1]=h*x+b*y+l*v-c*g,e[t+2]=l*x+b*g+c*y-h*v,e[t+3]=b*x-c*v-h*y-l*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,a,n){return this._x=e,this._y=t,this._z=a,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let a=e._x,n=e._y,r=e._z,s=e._order,c=Math.cos,h=Math.sin,l=c(a/2),b=c(n/2),v=c(r/2),y=h(a/2),g=h(n/2),x=h(r/2);switch(s){case"XYZ":this._x=y*b*v+l*g*x,this._y=l*g*v-y*b*x,this._z=l*b*x+y*g*v,this._w=l*b*v-y*g*x;break;case"YXZ":this._x=y*b*v+l*g*x,this._y=l*g*v-y*b*x,this._z=l*b*x-y*g*v,this._w=l*b*v+y*g*x;break;case"ZXY":this._x=y*b*v-l*g*x,this._y=l*g*v+y*b*x,this._z=l*b*x+y*g*v,this._w=l*b*v-y*g*x;break;case"ZYX":this._x=y*b*v-l*g*x,this._y=l*g*v+y*b*x,this._z=l*b*x-y*g*v,this._w=l*b*v+y*g*x;break;case"YZX":this._x=y*b*v+l*g*x,this._y=l*g*v+y*b*x,this._z=l*b*x-y*g*v,this._w=l*b*v-y*g*x;break;case"XZY":this._x=y*b*v-l*g*x,this._y=l*g*v-y*b*x,this._z=l*b*x+y*g*v,this._w=l*b*v+y*g*x;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let a=t/2,n=Math.sin(a);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,a=t[0],n=t[4],r=t[8],s=t[1],c=t[5],h=t[9],l=t[2],b=t[6],v=t[10],y=a+c+v;if(y>0){let g=.5/Math.sqrt(y+1);this._w=.25/g,this._x=(b-h)*g,this._y=(r-l)*g,this._z=(s-n)*g}else if(a>c&&a>v){let g=2*Math.sqrt(1+a-c-v);this._w=(b-h)/g,this._x=.25*g,this._y=(n+s)/g,this._z=(r+l)/g}else if(c>v){let g=2*Math.sqrt(1+c-a-v);this._w=(r-l)/g,this._x=(n+s)/g,this._y=.25*g,this._z=(h+b)/g}else{let g=2*Math.sqrt(1+v-a-c);this._w=(s-n)/g,this._x=(r+l)/g,this._y=(h+b)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let a=e.dot(t)+1;return a<1e-8?(a=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=a):(this._x=0,this._y=-e.z,this._z=e.y,this._w=a)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=a),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Le(this.dot(e),-1,1)))}rotateTowards(e,t){let a=this.angleTo(e);if(a===0)return this;let n=Math.min(1,t/a);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let a=e._x,n=e._y,r=e._z,s=e._w,c=t._x,h=t._y,l=t._z,b=t._w;return this._x=a*b+s*c+n*l-r*h,this._y=n*b+s*h+r*c-a*l,this._z=r*b+s*l+a*h-n*c,this._w=s*b-a*c-n*h-r*l,this._onChangeCallback(),this}slerp(e,t){let a=e._x,n=e._y,r=e._z,s=e._w,c=this.dot(e);c<0&&(a=-a,n=-n,r=-r,s=-s,c=-c);let h=1-t;if(c<.9995){let l=Math.acos(c),b=Math.sin(l);h=Math.sin(h*l)/b,t=Math.sin(t*l)/b,this._x=this._x*h+a*t,this._y=this._y*h+n*t,this._z=this._z*h+r*t,this._w=this._w*h+s*t,this._onChangeCallback()}else this._x=this._x*h+a*t,this._y=this._y*h+n*t,this._z=this._z*h+r*t,this._w=this._w*h+s*t,this.normalize();return this}slerpQuaternions(e,t,a){return this.copy(e).slerp(t,a)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),a=Math.random(),n=Math.sqrt(1-a),r=Math.sqrt(a);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ue=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,a=0){this.x=e,this.y=t,this.z=a}set(e,t,a){return a===void 0&&(a=this.z),this.x=e,this.y=t,this.z=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,a=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*a+r[6]*n,this.y=r[1]*t+r[4]*a+r[7]*n,this.z=r[2]*t+r[5]*a+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,a=this.y,n=this.z,r=e.elements,s=1/(r[3]*t+r[7]*a+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*a+r[8]*n+r[12])*s,this.y=(r[1]*t+r[5]*a+r[9]*n+r[13])*s,this.z=(r[2]*t+r[6]*a+r[10]*n+r[14])*s,this}applyQuaternion(e){let t=this.x,a=this.y,n=this.z,r=e.x,s=e.y,c=e.z,h=e.w,l=2*(s*n-c*a),b=2*(c*t-r*n),v=2*(r*a-s*t);return this.x=t+h*l+s*v-c*b,this.y=a+h*b+c*l-r*v,this.z=n+h*v+r*b-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,a=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*a+r[8]*n,this.y=r[1]*t+r[5]*a+r[9]*n,this.z=r[2]*t+r[6]*a+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Le(this.x,e.x,t.x),this.y=Le(this.y,e.y,t.y),this.z=Le(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Le(this.x,e,t),this.y=Le(this.y,e,t),this.z=Le(this.z,e,t),this}clampLength(e,t){let a=this.length();return this.divideScalar(a||1).multiplyScalar(Le(a,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,a){return this.x=e.x+(t.x-e.x)*a,this.y=e.y+(t.y-e.y)*a,this.z=e.z+(t.z-e.z)*a,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let a=e.x,n=e.y,r=e.z,s=t.x,c=t.y,h=t.z;return this.x=n*h-r*c,this.y=r*s-a*h,this.z=a*c-n*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let a=e.dot(this)/t;return this.copy(e).multiplyScalar(a)}projectOnPlane(e){return vc.copy(this).projectOnVector(e),this.sub(vc)}reflect(e){return this.sub(vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let a=this.dot(e)/t;return Math.acos(Le(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,a=this.y-e.y,n=this.z-e.z;return t*t+a*a+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,a){let n=Math.sin(t)*e;return this.x=n*Math.sin(a),this.y=Math.cos(t)*e,this.z=n*Math.cos(a),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,a){return this.x=e*Math.sin(t),this.y=a,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),a=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=a,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,a=Math.sqrt(1-t*t);return this.x=a*Math.cos(e),this.y=t,this.z=a*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vc=new ue,Kh=new $t,Ue=class{static{this.prototype.isMatrix3=!0}constructor(e,t,a,n,r,s,c,h,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,a,n,r,s,c,h,l)}set(e,t,a,n,r,s,c,h,l){let b=this.elements;return b[0]=e,b[1]=n,b[2]=c,b[3]=t,b[4]=r,b[5]=h,b[6]=a,b[7]=s,b[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,a=e.elements;return t[0]=a[0],t[1]=a[1],t[2]=a[2],t[3]=a[3],t[4]=a[4],t[5]=a[5],t[6]=a[6],t[7]=a[7],t[8]=a[8],this}extractBasis(e,t,a){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let a=e.elements,n=t.elements,r=this.elements,s=a[0],c=a[3],h=a[6],l=a[1],b=a[4],v=a[7],y=a[2],g=a[5],x=a[8],m=n[0],w=n[3],_=n[6],T=n[1],P=n[4],f=n[7],M=n[2],S=n[5],R=n[8];return r[0]=s*m+c*T+h*M,r[3]=s*w+c*P+h*S,r[6]=s*_+c*f+h*R,r[1]=l*m+b*T+v*M,r[4]=l*w+b*P+v*S,r[7]=l*_+b*f+v*R,r[2]=y*m+g*T+x*M,r[5]=y*w+g*P+x*S,r[8]=y*_+g*f+x*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],a=e[1],n=e[2],r=e[3],s=e[4],c=e[5],h=e[6],l=e[7],b=e[8];return t*s*b-t*c*l-a*r*b+a*c*h+n*r*l-n*s*h}invert(){let e=this.elements,t=e[0],a=e[1],n=e[2],r=e[3],s=e[4],c=e[5],h=e[6],l=e[7],b=e[8],v=b*s-c*l,y=c*h-b*r,g=l*r-s*h,x=t*v+a*y+n*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/x;return e[0]=v*m,e[1]=(n*l-b*a)*m,e[2]=(c*a-n*s)*m,e[3]=y*m,e[4]=(b*t-n*h)*m,e[5]=(n*r-c*t)*m,e[6]=g*m,e[7]=(a*h-l*t)*m,e[8]=(s*t-a*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,a,n,r,s,c){let h=Math.cos(r),l=Math.sin(r);return this.set(a*h,a*l,-a*(h*s+l*c)+s+e,-n*l,n*h,-n*(-l*s+h*c)+c+t,0,0,1),this}scale(e,t){return Dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mc.makeScale(e,t)),this}rotate(e){return Dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mc.makeRotation(-e)),this}translate(e,t){return Dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),a=Math.sin(e);return this.set(t,-a,0,a,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,a=e.elements;for(let n=0;n<9;n++)if(t[n]!==a[n])return!1;return!0}fromArray(e,t=0){for(let a=0;a<9;a++)this.elements[a]=e[a+t];return this}toArray(e=[],t=0){let a=this.elements;return e[t]=a[0],e[t+1]=a[1],e[t+2]=a[2],e[t+3]=a[3],e[t+4]=a[4],e[t+5]=a[5],e[t+6]=a[6],e[t+7]=a[7],e[t+8]=a[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Mc=new Ue,Yh=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zh=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uu(){let u={enabled:!0,workingColorSpace:Yc,spaces:{},convert:function(n,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===$s&&(n.r=hn(n.r),n.g=hn(n.g),n.b=hn(n.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===$s&&(n.r=Vi(n.r),n.g=Vi(n.g),n.b=Vi(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===dl?Zc:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,s){return n.copy(this.spaces[s].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],a=[.3127,.329];return u.define({[Yc]:{primaries:e,whitePoint:a,transfer:Zc,toXYZ:Yh,fromXYZ:Zh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_a},outputColorSpaceConfig:{drawingBufferColorSpace:_a}},[_a]:{primaries:e,whitePoint:a,transfer:$s,toXYZ:Yh,fromXYZ:Zh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_a}}}),u}var Ma=uu();function hn(u){return u<.04045?u*.0773993808:Math.pow(u*.9478672986+.0521327014,2.4)}function Vi(u){return u<.0031308?u*12.92:1.055*Math.pow(u,.41666)-.055}var Ni,ao=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let a;if(e instanceof HTMLCanvasElement)a=e;else{Ni===void 0&&(Ni=Qc("canvas")),Ni.width=e.width,Ni.height=e.height;let n=Ni.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),a=Ni}return a.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qc("canvas");t.width=e.width,t.height=e.height;let a=t.getContext("2d");a.drawImage(e,0,0,e.width,e.height);let n=a.getImageData(0,0,e.width,e.height),r=n.data;for(let s=0;s<r.length;s++)r[s]=hn(r[s]/255)*255;return a.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let a=0;a<t.length;a++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[a]=Math.floor(hn(t[a]/255)*255):t[a]=hn(t[a]);return{data:t,width:e.width,height:e.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bu=0,no=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=xo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let a={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let s=0,c=n.length;s<c;s++)n[s].isDataTexture?r.push(_c(n[s].image)):r.push(_c(n[s]))}else r=_c(n);a.url=r}return t||(e.images[this.uuid]=a),a}};function _c(u){return typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&u instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&u instanceof ImageBitmap?ao.getDataURL(u):u.data?{data:Array.from(u.data),width:u.width,height:u.height,type:u.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var pu=0,wc=new ue,Hi=class u extends Ur{constructor(e=u.DEFAULT_IMAGE,t=u.DEFAULT_MAPPING,a=Nr,n=Nr,r=Md,s=_d,c=wd,h=hl,l=u.DEFAULT_ANISOTROPY,b=dl){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=xo(),this.name="",this.source=new no(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=a,this.wrapT=n,this.magFilter=r,this.minFilter=s,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=h,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=b,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wc).x}get height(){return this.source.getSize(wc).y}get depth(){return this.source.getSize(wc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let a=e[t];if(a===void 0){Ft(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Ft(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&a&&n.isVector2&&a.isVector2||n&&a&&n.isVector3&&a.isVector3||n&&a&&n.isMatrix3&&a.isMatrix3?n.copy(a):this[t]=a}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),t||(e.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ll)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hc:e.x=e.x-Math.floor(e.x);break;case Nr:e.x=e.x<0?0:1;break;case Wc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hc:e.y=e.y-Math.floor(e.y);break;case Nr:e.y=e.y<0?0:1;break;case Wc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Hi.DEFAULT_IMAGE=null;Hi.DEFAULT_MAPPING=ll;Hi.DEFAULT_ANISOTROPY=1;var Wi=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,a=0,n=1){this.x=e,this.y=t,this.z=a,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,a,n){return this.x=e,this.y=t,this.z=a,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,a=this.y,n=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*a+s[8]*n+s[12]*r,this.y=s[1]*t+s[5]*a+s[9]*n+s[13]*r,this.z=s[2]*t+s[6]*a+s[10]*n+s[14]*r,this.w=s[3]*t+s[7]*a+s[11]*n+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Le(e.w,-1,1);this.w=2*Math.acos(t);let a=Math.sqrt(1-t*t);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/a,this.y=e.y/a,this.z=e.z/a),this}setAxisAngleFromRotationMatrix(e){let t,a,n,r,h=e.elements,l=h[0],b=h[4],v=h[8],y=h[1],g=h[5],x=h[9],m=h[2],w=h[6],_=h[10];if(Math.abs(b-y)<.01&&Math.abs(v-m)<.01&&Math.abs(x-w)<.01){if(Math.abs(b+y)<.1&&Math.abs(v+m)<.1&&Math.abs(x+w)<.1&&Math.abs(l+g+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let P=(l+1)/2,f=(g+1)/2,M=(_+1)/2,S=(b+y)/4,R=(v+m)/4,k=(x+w)/4;return P>f&&P>M?P<.01?(a=0,n=.707106781,r=.707106781):(a=Math.sqrt(P),n=S/a,r=R/a):f>M?f<.01?(a=.707106781,n=0,r=.707106781):(n=Math.sqrt(f),a=S/n,r=k/n):M<.01?(a=.707106781,n=.707106781,r=0):(r=Math.sqrt(M),a=R/r,n=k/r),this.set(a,n,r,t),this}let T=Math.sqrt((w-x)*(w-x)+(v-m)*(v-m)+(y-b)*(y-b));return Math.abs(T)<.001&&(T=1),this.x=(w-x)/T,this.y=(v-m)/T,this.z=(y-b)/T,this.w=Math.acos((l+g+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Le(this.x,e.x,t.x),this.y=Le(this.y,e.y,t.y),this.z=Le(this.z,e.z,t.z),this.w=Le(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Le(this.x,e,t),this.y=Le(this.y,e,t),this.z=Le(this.z,e,t),this.w=Le(this.w,e,t),this}clampLength(e,t){let a=this.length();return this.divideScalar(a||1).multiplyScalar(Le(a,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,a){return this.x=e.x+(t.x-e.x)*a,this.y=e.y+(t.y-e.y)*a,this.z=e.z+(t.z-e.z)*a,this.w=e.w+(t.w-e.w)*a,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var it=class u{static{this.prototype.isMatrix4=!0}constructor(e,t,a,n,r,s,c,h,l,b,v,y,g,x,m,w){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,a,n,r,s,c,h,l,b,v,y,g,x,m,w)}set(e,t,a,n,r,s,c,h,l,b,v,y,g,x,m,w){let _=this.elements;return _[0]=e,_[4]=t,_[8]=a,_[12]=n,_[1]=r,_[5]=s,_[9]=c,_[13]=h,_[2]=l,_[6]=b,_[10]=v,_[14]=y,_[3]=g,_[7]=x,_[11]=m,_[15]=w,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new u().fromArray(this.elements)}copy(e){let t=this.elements,a=e.elements;return t[0]=a[0],t[1]=a[1],t[2]=a[2],t[3]=a[3],t[4]=a[4],t[5]=a[5],t[6]=a[6],t[7]=a[7],t[8]=a[8],t[9]=a[9],t[10]=a[10],t[11]=a[11],t[12]=a[12],t[13]=a[13],t[14]=a[14],t[15]=a[15],this}copyPosition(e){let t=this.elements,a=e.elements;return t[12]=a[12],t[13]=a[13],t[14]=a[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,a){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),a.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this)}makeBasis(e,t,a){return this.set(e.x,t.x,a.x,0,e.y,t.y,a.y,0,e.z,t.z,a.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,a=e.elements,n=1/Di.setFromMatrixColumn(e,0).length(),r=1/Di.setFromMatrixColumn(e,1).length(),s=1/Di.setFromMatrixColumn(e,2).length();return t[0]=a[0]*n,t[1]=a[1]*n,t[2]=a[2]*n,t[3]=0,t[4]=a[4]*r,t[5]=a[5]*r,t[6]=a[6]*r,t[7]=0,t[8]=a[8]*s,t[9]=a[9]*s,t[10]=a[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,a=e.x,n=e.y,r=e.z,s=Math.cos(a),c=Math.sin(a),h=Math.cos(n),l=Math.sin(n),b=Math.cos(r),v=Math.sin(r);if(e.order==="XYZ"){let y=s*b,g=s*v,x=c*b,m=c*v;t[0]=h*b,t[4]=-h*v,t[8]=l,t[1]=g+x*l,t[5]=y-m*l,t[9]=-c*h,t[2]=m-y*l,t[6]=x+g*l,t[10]=s*h}else if(e.order==="YXZ"){let y=h*b,g=h*v,x=l*b,m=l*v;t[0]=y+m*c,t[4]=x*c-g,t[8]=s*l,t[1]=s*v,t[5]=s*b,t[9]=-c,t[2]=g*c-x,t[6]=m+y*c,t[10]=s*h}else if(e.order==="ZXY"){let y=h*b,g=h*v,x=l*b,m=l*v;t[0]=y-m*c,t[4]=-s*v,t[8]=x+g*c,t[1]=g+x*c,t[5]=s*b,t[9]=m-y*c,t[2]=-s*l,t[6]=c,t[10]=s*h}else if(e.order==="ZYX"){let y=s*b,g=s*v,x=c*b,m=c*v;t[0]=h*b,t[4]=x*l-g,t[8]=y*l+m,t[1]=h*v,t[5]=m*l+y,t[9]=g*l-x,t[2]=-l,t[6]=c*h,t[10]=s*h}else if(e.order==="YZX"){let y=s*h,g=s*l,x=c*h,m=c*l;t[0]=h*b,t[4]=m-y*v,t[8]=x*v+g,t[1]=v,t[5]=s*b,t[9]=-c*b,t[2]=-l*b,t[6]=g*v+x,t[10]=y-m*v}else if(e.order==="XZY"){let y=s*h,g=s*l,x=c*h,m=c*l;t[0]=h*b,t[4]=-v,t[8]=l*b,t[1]=y*v+m,t[5]=s*b,t[9]=g*v-x,t[2]=x*v-g,t[6]=c*b,t[10]=m*v+y}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mu,e,gu)}lookAt(e,t,a){let n=this.elements;return fa.subVectors(e,t),fa.lengthSq()===0&&(fa.z=1),fa.normalize(),In.crossVectors(a,fa),In.lengthSq()===0&&(Math.abs(a.z)===1?fa.x+=1e-4:fa.z+=1e-4,fa.normalize(),In.crossVectors(a,fa)),In.normalize(),js.crossVectors(fa,In),n[0]=In.x,n[4]=js.x,n[8]=fa.x,n[1]=In.y,n[5]=js.y,n[9]=fa.y,n[2]=In.z,n[6]=js.z,n[10]=fa.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let a=e.elements,n=t.elements,r=this.elements,s=a[0],c=a[4],h=a[8],l=a[12],b=a[1],v=a[5],y=a[9],g=a[13],x=a[2],m=a[6],w=a[10],_=a[14],T=a[3],P=a[7],f=a[11],M=a[15],S=n[0],R=n[4],k=n[8],B=n[12],K=n[1],Q=n[5],le=n[9],ee=n[13],$=n[2],ge=n[6],ne=n[10],q=n[14],ve=n[3],ke=n[7],Te=n[11],Qe=n[15];return r[0]=s*S+c*K+h*$+l*ve,r[4]=s*R+c*Q+h*ge+l*ke,r[8]=s*k+c*le+h*ne+l*Te,r[12]=s*B+c*ee+h*q+l*Qe,r[1]=b*S+v*K+y*$+g*ve,r[5]=b*R+v*Q+y*ge+g*ke,r[9]=b*k+v*le+y*ne+g*Te,r[13]=b*B+v*ee+y*q+g*Qe,r[2]=x*S+m*K+w*$+_*ve,r[6]=x*R+m*Q+w*ge+_*ke,r[10]=x*k+m*le+w*ne+_*Te,r[14]=x*B+m*ee+w*q+_*Qe,r[3]=T*S+P*K+f*$+M*ve,r[7]=T*R+P*Q+f*ge+M*ke,r[11]=T*k+P*le+f*ne+M*Te,r[15]=T*B+P*ee+f*q+M*Qe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],a=e[4],n=e[8],r=e[12],s=e[1],c=e[5],h=e[9],l=e[13],b=e[2],v=e[6],y=e[10],g=e[14],x=e[3],m=e[7],w=e[11],_=e[15],T=h*g-l*y,P=c*g-l*v,f=c*y-h*v,M=s*g-l*b,S=s*y-h*b,R=s*v-c*b;return t*(m*T-w*P+_*f)-a*(x*T-w*M+_*S)+n*(x*P-m*M+_*R)-r*(x*f-m*S+w*R)}determinantAffine(){let e=this.elements,t=e[0],a=e[4],n=e[8],r=e[1],s=e[5],c=e[9],h=e[2],l=e[6],b=e[10];return t*(s*b-c*l)-a*(r*b-c*h)+n*(r*l-s*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,a){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=a),this}invert(){let e=this.elements,t=e[0],a=e[1],n=e[2],r=e[3],s=e[4],c=e[5],h=e[6],l=e[7],b=e[8],v=e[9],y=e[10],g=e[11],x=e[12],m=e[13],w=e[14],_=e[15],T=t*c-a*s,P=t*h-n*s,f=t*l-r*s,M=a*h-n*c,S=a*l-r*c,R=n*l-r*h,k=b*m-v*x,B=b*w-y*x,K=b*_-g*x,Q=v*w-y*m,le=v*_-g*m,ee=y*_-g*w,$=T*ee-P*le+f*Q+M*K-S*B+R*k;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ge=1/$;return e[0]=(c*ee-h*le+l*Q)*ge,e[1]=(n*le-a*ee-r*Q)*ge,e[2]=(m*R-w*S+_*M)*ge,e[3]=(y*S-v*R-g*M)*ge,e[4]=(h*K-s*ee-l*B)*ge,e[5]=(t*ee-n*K+r*B)*ge,e[6]=(w*f-x*R-_*P)*ge,e[7]=(b*R-y*f+g*P)*ge,e[8]=(s*le-c*K+l*k)*ge,e[9]=(a*K-t*le-r*k)*ge,e[10]=(x*S-m*f+_*T)*ge,e[11]=(v*f-b*S-g*T)*ge,e[12]=(c*B-s*Q-h*k)*ge,e[13]=(t*Q-a*B+n*k)*ge,e[14]=(m*P-x*M-w*T)*ge,e[15]=(b*M-v*P+y*T)*ge,this}scale(e){let t=this.elements,a=e.x,n=e.y,r=e.z;return t[0]*=a,t[4]*=n,t[8]*=r,t[1]*=a,t[5]*=n,t[9]*=r,t[2]*=a,t[6]*=n,t[10]*=r,t[3]*=a,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],a=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,a,n))}makeTranslation(e,t,a){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,a,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),a=Math.sin(e);return this.set(1,0,0,0,0,t,-a,0,0,a,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),a=Math.sin(e);return this.set(t,0,a,0,0,1,0,0,-a,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),a=Math.sin(e);return this.set(t,-a,0,0,a,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let a=Math.cos(t),n=Math.sin(t),r=1-a,s=e.x,c=e.y,h=e.z,l=r*s,b=r*c;return this.set(l*s+a,l*c-n*h,l*h+n*c,0,l*c+n*h,b*c+a,b*h-n*s,0,l*h-n*c,b*h+n*s,r*h*h+a,0,0,0,0,1),this}makeScale(e,t,a){return this.set(e,0,0,0,0,t,0,0,0,0,a,0,0,0,0,1),this}makeShear(e,t,a,n,r,s){return this.set(1,a,r,0,e,1,s,0,t,n,1,0,0,0,0,1),this}compose(e,t,a){let n=this.elements,r=t._x,s=t._y,c=t._z,h=t._w,l=r+r,b=s+s,v=c+c,y=r*l,g=r*b,x=r*v,m=s*b,w=s*v,_=c*v,T=h*l,P=h*b,f=h*v,M=a.x,S=a.y,R=a.z;return n[0]=(1-(m+_))*M,n[1]=(g+f)*M,n[2]=(x-P)*M,n[3]=0,n[4]=(g-f)*S,n[5]=(1-(y+_))*S,n[6]=(w+T)*S,n[7]=0,n[8]=(x+P)*R,n[9]=(w-T)*R,n[10]=(1-(y+m))*R,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,a){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let r=this.determinantAffine();if(r===0)return a.set(1,1,1),t.identity(),this;let s=Di.set(n[0],n[1],n[2]).length(),c=Di.set(n[4],n[5],n[6]).length(),h=Di.set(n[8],n[9],n[10]).length();r<0&&(s=-s),Ca.copy(this);let l=1/s,b=1/c,v=1/h;return Ca.elements[0]*=l,Ca.elements[1]*=l,Ca.elements[2]*=l,Ca.elements[4]*=b,Ca.elements[5]*=b,Ca.elements[6]*=b,Ca.elements[8]*=v,Ca.elements[9]*=v,Ca.elements[10]*=v,t.setFromRotationMatrix(Ca),a.x=s,a.y=c,a.z=h,this}makePerspective(e,t,a,n,r,s,c=Nn,h=!1){let l=this.elements,b=2*r/(t-e),v=2*r/(a-n),y=(t+e)/(t-e),g=(a+n)/(a-n),x,m;if(h)x=r/(s-r),m=s*r/(s-r);else if(c===Nn)x=-(s+r)/(s-r),m=-2*s*r/(s-r);else if(c===wa)x=-s/(s-r),m=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=b,l[4]=0,l[8]=y,l[12]=0,l[1]=0,l[5]=v,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,a,n,r,s,c=Nn,h=!1){let l=this.elements,b=2/(t-e),v=2/(a-n),y=-(t+e)/(t-e),g=-(a+n)/(a-n),x,m;if(h)x=1/(s-r),m=s/(s-r);else if(c===Nn)x=-2/(s-r),m=-(s+r)/(s-r);else if(c===wa)x=-1/(s-r),m=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=b,l[4]=0,l[8]=0,l[12]=y,l[1]=0,l[5]=v,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=x,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,a=e.elements;for(let n=0;n<16;n++)if(t[n]!==a[n])return!1;return!0}fromArray(e,t=0){for(let a=0;a<16;a++)this.elements[a]=e[a+t];return this}toArray(e=[],t=0){let a=this.elements;return e[t]=a[0],e[t+1]=a[1],e[t+2]=a[2],e[t+3]=a[3],e[t+4]=a[4],e[t+5]=a[5],e[t+6]=a[6],e[t+7]=a[7],e[t+8]=a[8],e[t+9]=a[9],e[t+10]=a[10],e[t+11]=a[11],e[t+12]=a[12],e[t+13]=a[13],e[t+14]=a[14],e[t+15]=a[15],e}},Di=new ue,Ca=new it,mu=new ue(0,0,0),gu=new ue(1,1,1),In=new ue,js=new ue,fa=new ue,Qh=new it,$h=new $t,di=class u{constructor(e=0,t=0,a=0,n=u.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=a,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,a,n=this._order){return this._x=e,this._y=t,this._z=a,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,a=!0){let n=e.elements,r=n[0],s=n[4],c=n[8],h=n[1],l=n[5],b=n[9],v=n[2],y=n[6],g=n[10];switch(t){case"XYZ":this._y=Math.asin(Le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-b,g),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(y,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Le(b,-1,1)),Math.abs(b)<.9999999?(this._y=Math.atan2(c,g),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-v,r),this._z=0);break;case"ZXY":this._x=Math.asin(Le(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-v,g),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Le(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(y,g),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(Le(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-b,l),this._y=Math.atan2(-v,r)):(this._x=0,this._y=Math.atan2(c,g));break;case"XZY":this._z=Math.asin(-Le(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(y,l),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-b,g),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,a===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,a){return Qh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qh,t,a)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $h.setFromEuler(this),this.setFromQuaternion($h,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};di.DEFAULT_ORDER="XYZ";var io=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},xu=0,ed=new ue,Fi=new $t,sn=new it,Gs=new ue,Cr=new ue,yu=new ue,vu=new $t,td=new ue(1,0,0),ad=new ue(0,1,0),nd=new ue(0,0,1),id={type:"added"},Mu={type:"removed"},Li={type:"childadded",child:null},Sc={type:"childremoved",child:null},Ac=!0,Ec=!0,Xa=class u extends Ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=xo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=u.DEFAULT_UP.clone();let e=new ue,t=new di,a=new $t,n=new ue(1,1,1);function r(){a.setFromEuler(t,!1)}function s(){t.setFromQuaternion(a,void 0,!1)}t._onChange(r),a._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new it},normalMatrix:{value:new Ue}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=Ac,this.matrixWorldAutoUpdate=Ec,this.matrixWorldNeedsUpdate=!1,this.layers=new io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.premultiply(Fi),this}rotateX(e){return this.rotateOnAxis(td,e)}rotateY(e){return this.rotateOnAxis(ad,e)}rotateZ(e){return this.rotateOnAxis(nd,e)}translateOnAxis(e,t){return ed.copy(e).applyQuaternion(this.quaternion),this.position.add(ed.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(td,e)}translateY(e){return this.translateOnAxis(ad,e)}translateZ(e){return this.translateOnAxis(nd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(sn.copy(this.matrixWorld).invert())}lookAt(e,t,a){e.isVector3?Gs.copy(e):Gs.set(e,t,a);let n=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sn.lookAt(Cr,Gs,this.up):sn.lookAt(Gs,Cr,this.up),this.quaternion.setFromRotationMatrix(sn),n&&(sn.extractRotation(n.matrixWorld),Fi.setFromRotationMatrix(sn),this.quaternion.premultiply(Fi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(id),Li.child=e,this.dispatchEvent(Li),Li.child=null):Ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mu),Sc.child=e,this.dispatchEvent(Sc),Sc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),sn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),sn.multiply(e.parent.matrixWorld)),e.applyMatrix4(sn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(id),Li.child=e,this.dispatchEvent(Li),Li.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let a=0,n=this.children.length;a<n;a++){let s=this.children[a].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,a=[]){this[e]===t&&a.push(this);let n=this.children;for(let r=0,s=n.length;r<s;r++)n[r].getObjectsByProperty(e,t,a);return a}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,e,yu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,vu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let a=0,n=t.length;a<n;a++)t[a].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let a=0,n=t.length;a<n;a++)t[a].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,a=e.y,n=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*a-r[8]*n,r[13]+=a-r[1]*t-r[5]*a-r[9]*n,r[14]+=n-r[2]*t-r[6]*a-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let a=0,n=t.length;a<n;a++)t[a].updateMatrixWorld(e)}updateWorldMatrix(e,t,a=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(a=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||a)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,a=!0),t===!0){let r=this.children;for(let s=0,c=r.length;s<c;s++)r[s].updateWorldMatrix(!1,!0,a)}return a}toJSON(e){let t=e===void 0||typeof e=="string",a={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(c=>({...c})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(c,h){return c[h.uuid]===void 0&&(c[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let h=c.shapes;if(Array.isArray(h))for(let l=0,b=h.length;l<b;l++){let v=h[l];r(e.shapes,v)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let h=0,l=this.material.length;h<l;h++)c.push(r(e.materials,this.material[h]));n.material=c}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let c=0;c<this.children.length;c++)n.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let c=0;c<this.animations.length;c++){let h=this.animations[c];n.animations.push(r(e.animations,h))}}if(t){let c=s(e.geometries),h=s(e.materials),l=s(e.textures),b=s(e.images),v=s(e.shapes),y=s(e.skeletons),g=s(e.animations),x=s(e.nodes);c.length>0&&(a.geometries=c),h.length>0&&(a.materials=h),l.length>0&&(a.textures=l),b.length>0&&(a.images=b),v.length>0&&(a.shapes=v),y.length>0&&(a.skeletons=y),g.length>0&&(a.animations=g),x.length>0&&(a.nodes=x)}return a.object=n,a;function s(c){let h=[];for(let l in c){let b=c[l];delete b.metadata,h.push(b)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let a=0;a<e.children.length;a++){let n=e.children[a];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ac}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ac=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ec}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ec=e}};Xa.DEFAULT_UP=new ue(0,1,0);var Td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ka={h:0,s:0,l:0},oi={h:0,s:0,l:0};function Tc(u,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?u+(e-u)*6*t:t<1/2?e:t<2/3?u+(e-u)*6*(2/3-t):u}var bt=class{constructor(e,t,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,a)}set(e,t,a){if(t===void 0&&a===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,a);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_a){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ma.colorSpaceToWorking(this,t),this}setRGB(e,t,a,n=Ma.workingColorSpace){return this.r=e,this.g=t,this.b=a,Ma.colorSpaceToWorking(this,n),this}setHSL(e,t,a,n=Ma.workingColorSpace){if(e=fl(e,1),t=Le(t,0,1),a=Le(a,0,1),t===0)this.r=this.g=this.b=a;else{let r=a<=.5?a*(1+t):a+t-a*t,s=2*a-r;this.r=Tc(s,r,e+1/3),this.g=Tc(s,r,e),this.b=Tc(s,r,e-1/3)}return Ma.colorSpaceToWorking(this,n),this}setStyle(e,t=_a){function a(r){r!==void 0&&parseFloat(r)<1&&Ft("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,s=n[1],c=n[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return a(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return a(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return a(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ft("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);Ft("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_a){let a=Td[e.toLowerCase()];return a!==void 0?this.setHex(a,t):Ft("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hn(e.r),this.g=hn(e.g),this.b=hn(e.b),this}copyLinearToSRGB(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_a){return Ma.workingToColorSpace(Kt.copy(this),e),Math.round(Le(Kt.r*255,0,255))*65536+Math.round(Le(Kt.g*255,0,255))*256+Math.round(Le(Kt.b*255,0,255))}getHexString(e=_a){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ma.workingColorSpace){Ma.workingToColorSpace(Kt.copy(this),t);let a=Kt.r,n=Kt.g,r=Kt.b,s=Math.max(a,n,r),c=Math.min(a,n,r),h,l,b=(c+s)/2;if(c===s)h=0,l=0;else{let v=s-c;switch(l=b<=.5?v/(s+c):v/(2-s-c),s){case a:h=(n-r)/v+(n<r?6:0);break;case n:h=(r-a)/v+2;break;case r:h=(a-n)/v+4;break}h/=6}return e.h=h,e.s=l,e.l=b,e}getRGB(e,t=Ma.workingColorSpace){return Ma.workingToColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=_a){Ma.workingToColorSpace(Kt.copy(this),e);let t=Kt.r,a=Kt.g,n=Kt.b;return e!==_a?`color(${e} ${t.toFixed(3)} ${a.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(a*255)},${Math.round(n*255)})`}offsetHSL(e,t,a){return this.getHSL(ka),this.setHSL(ka.h+e,ka.s+t,ka.l+a)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,a){return this.r=e.r+(t.r-e.r)*a,this.g=e.g+(t.g-e.g)*a,this.b=e.b+(t.b-e.b)*a,this}lerpHSL(e,t){this.getHSL(ka),e.getHSL(oi),ka.s===0&&(ka.h=oi.h),oi.s===0&&(oi.h=ka.h);let a=Fr(ka.h,oi.h,t),n=Fr(ka.s,oi.s,t),r=Fr(ka.l,oi.l,t);return this.setHSL(a,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,a=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*a+r[6]*n,this.g=r[1]*t+r[4]*a+r[7]*n,this.b=r[2]*t+r[5]*a+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new bt;bt.NAMES=Td;var zr=class u{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new bt(e),this.density=t}clone(){return new u(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Br=class extends Xa{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Sa=class{constructor(e=new ue(1/0,1/0,1/0),t=new ue(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,a=e.length;t<a;t+=3)this.expandByPoint(Pa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,a=e.count;t<a;t++)this.expandByPoint(Pa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,a=e.length;t<a;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let a=Pa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(a),this.max.copy(e).add(a),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let a=e.geometry;if(a!==void 0){let r=a.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,c=r.count;s<c;s++)e.isMesh===!0?e.getVertexPosition(s,Pa):Pa.fromBufferAttribute(r,s),Pa.applyMatrix4(e.matrixWorld),this.expandByPoint(Pa);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vs.copy(e.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),Vs.copy(a.boundingBox)),Vs.applyMatrix4(e.matrixWorld),this.union(Vs)}let n=e.children;for(let r=0,s=n.length;r<s;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Pa),Pa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,a;return e.normal.x>0?(t=e.normal.x*this.min.x,a=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,a=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,a+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,a+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,a+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,a+=e.normal.z*this.min.z),t<=-e.constant&&a>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(kr),Hs.subVectors(this.max,kr),Ui.subVectors(e.a,kr),Oi.subVectors(e.b,kr),zi.subVectors(e.c,kr),!Rc(_u,Ui,Oi,zi,Hs)))return!1;Cn.subVectors(Oi,Ui),kn.subVectors(zi,Oi),ci.subVectors(Ui,zi);let t=[0,-Cn.z,Cn.y,0,-kn.z,kn.y,0,-ci.z,ci.y,Cn.z,0,-Cn.x,kn.z,0,-kn.x,ci.z,0,-ci.x,-Cn.y,Cn.x,0,-kn.y,kn.x,0,-ci.y,ci.x,0];return Rc(t,Ui,Oi,zi,Hs)?(Ws.crossVectors(Cn,kn),t=[Ws.x,Ws.y,Ws.z],Rc(t,Ui,Oi,zi,Hs)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(on[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),on[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),on[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),on[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),on[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),on[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),on[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),on[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(on),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},on=[new ue,new ue,new ue,new ue,new ue,new ue,new ue,new ue],Pa=new ue,Vs=new Sa,Ui=new ue,Oi=new ue,zi=new ue,Cn=new ue,kn=new ue,ci=new ue,kr=new ue,Hs=new ue,Ws=new ue,li=new ue,_u=[1,0,0,0,1,0,0,0,1];function Rc(u,e,t,a,n){for(let r=0,s=u.length-3;r<=s;r+=3){li.fromArray(u,r);let c=n.x*Math.abs(li.x)+n.y*Math.abs(li.y)+n.z*Math.abs(li.z),h=e.dot(li),l=t.dot(li),b=a.dot(li);if(Math.max(-Math.max(h,l,b),Math.min(h,l,b))>c)return!1}return!0}var wu=new Sa,Pr=new ue,Ic=new ue,qi=class{constructor(e=new ue,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let a=this.center;t!==void 0?a.copy(t):wu.setFromPoints(e).getCenter(a);let n=0;for(let r=0,s=e.length;r<s;r++)n=Math.max(n,a.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let a=this.center.distanceToSquared(e);return t.copy(e),a>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pr.subVectors(e,this.center);let t=Pr.lengthSq();if(t>this.radius*this.radius){let a=Math.sqrt(t),n=(a-this.radius)*.5;this.center.addScaledVector(Pr,n/a),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ic.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pr.copy(e.center).add(Ic)),this.expandByPoint(Pr.copy(e.center).sub(Ic))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};var Cc=new ue,Su=new ue,Au=new Ue,cn=class{constructor(e=new ue(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,a,n){return this.normal.set(e,t,a),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,a){let n=Cc.subVectors(a,t).cross(Su.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,a=!0){let n=e.delta(Cc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return a===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),a=this.distanceToPoint(e.end);return t<0&&a>0||a<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let a=t||Au.getNormalMatrix(e),n=this.coplanarPoint(Cc).applyMatrix4(e),r=this.normal.applyMatrix3(a).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}};var hi=new qi,Eu=new Vt(.5,.5),qs=new ue,fi=class{constructor(e=new cn,t=new cn,a=new cn,n=new cn,r=new cn,s=new cn){this.planes=[e,t,a,n,r,s]}set(e,t,a,n,r,s){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(a),c[3].copy(n),c[4].copy(r),c[5].copy(s),this}copy(e){let t=this.planes;for(let a=0;a<6;a++)t[a].copy(e.planes[a]);return this}setFromProjectionMatrix(e,t=Nn,a=!1){let n=this.planes,r=e.elements,s=r[0],c=r[1],h=r[2],l=r[3],b=r[4],v=r[5],y=r[6],g=r[7],x=r[8],m=r[9],w=r[10],_=r[11],T=r[12],P=r[13],f=r[14],M=r[15];if(n[0].setComponents(l-s,g-b,_-x,M-T).normalize(),n[1].setComponents(l+s,g+b,_+x,M+T).normalize(),n[2].setComponents(l+c,g+v,_+m,M+P).normalize(),n[3].setComponents(l-c,g-v,_-m,M-P).normalize(),a)n[4].setComponents(h,y,w,f).normalize(),n[5].setComponents(l-h,g-y,_-w,M-f).normalize();else if(n[4].setComponents(l-h,g-y,_-w,M-f).normalize(),t===Nn)n[5].setComponents(l+h,g+y,_+w,M+f).normalize();else if(t===wa)n[5].setComponents(h,y,w,f).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hi)}intersectsSprite(e){hi.center.set(0,0,0);let t=Eu.distanceTo(e.center);return hi.radius=.7071067811865476+t,hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(hi)}intersectsSphere(e){let t=this.planes,a=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(a)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let a=0;a<6;a++){let n=t[a];if(qs.x=n.normal.x>0?e.max.x:e.min.x,qs.y=n.normal.y>0?e.max.y:e.min.y,qs.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(qs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let a=0;a<6;a++)if(t[a].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ro=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ft("Curve: .getPoint() not implemented.")}getPointAt(e,t){let a=this.getUtoTmapping(e);return this.getPoint(a,t)}getPoints(e=5){let t=[];for(let a=0;a<=e;a++)t.push(this.getPoint(a/e));return t}getSpacedPoints(e=5){let t=[];for(let a=0;a<=e;a++)t.push(this.getPointAt(a/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],a,n=this.getPoint(0),r=0;t.push(0);for(let s=1;s<=e;s++)a=this.getPoint(s/e),r+=a.distanceTo(n),t.push(r),n=a;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let a=this.getLengths(),n=0,r=a.length,s;t?s=t:s=e*a[r-1];let c=0,h=r-1,l;for(;c<=h;)if(n=Math.floor(c+(h-c)/2),l=a[n]-s,l<0)c=n+1;else if(l>0)h=n-1;else{h=n;break}if(n=h,a[n]===s)return n/(r-1);let b=a[n],y=a[n+1]-b,g=(s-b)/y;return(n+g)/(r-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let s=this.getPoint(n),c=this.getPoint(r),h=t||(s.isVector2?new Vt:new ue);return h.copy(c).sub(s).normalize(),h}getTangentAt(e,t){let a=this.getUtoTmapping(e);return this.getTangent(a,t)}computeFrenetFrames(e,t=!1){let a=new ue,n=[],r=[],s=[],c=new ue,h=new it;for(let g=0;g<=e;g++){let x=g/e;n[g]=this.getTangentAt(x,new ue)}r[0]=new ue,s[0]=new ue;let l=Number.MAX_VALUE,b=Math.abs(n[0].x),v=Math.abs(n[0].y),y=Math.abs(n[0].z);b<=l&&(l=b,a.set(1,0,0)),v<=l&&(l=v,a.set(0,1,0)),y<=l&&a.set(0,0,1),c.crossVectors(n[0],a).normalize(),r[0].crossVectors(n[0],c),s[0].crossVectors(n[0],r[0]);for(let g=1;g<=e;g++){if(r[g]=r[g-1].clone(),s[g]=s[g-1].clone(),c.crossVectors(n[g-1],n[g]),c.length()>Number.EPSILON){c.normalize();let x=Math.acos(Le(n[g-1].dot(n[g]),-1,1));r[g].applyMatrix4(h.makeRotationAxis(c,x))}s[g].crossVectors(n[g],r[g])}if(t===!0){let g=Math.acos(Le(r[0].dot(r[e]),-1,1));g/=e,n[0].dot(c.crossVectors(r[0],r[e]))>0&&(g=-g);for(let x=1;x<=e;x++)r[x].applyMatrix4(h.makeRotationAxis(n[x],g*x)),s[x].crossVectors(n[x],r[x])}return{tangents:n,normals:r,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function ul(){let u=0,e=0,t=0,a=0;function n(r,s,c,h){u=r,e=c,t=-3*r+3*s-2*c-h,a=2*r-2*s+c+h}return{initCatmullRom:function(r,s,c,h,l){n(s,c,l*(c-r),l*(h-s))},initNonuniformCatmullRom:function(r,s,c,h,l,b,v){let y=(s-r)/l-(c-r)/(l+b)+(c-s)/b,g=(c-s)/b-(h-s)/(b+v)+(h-c)/v;y*=b,g*=b,n(s,c,y,g)},calc:function(r){let s=r*r,c=s*r;return u+e*r+t*s+a*c}}}var rd=new ue,sd=new ue,kc=new ul,Pc=new ul,Nc=new ul,Xi=class extends ro{constructor(e=[],t=!1,a="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=a,this.tension=n}getPoint(e,t=new ue){let a=t,n=this.points,r=n.length,s=(r-(this.closed?0:1))*e,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:h===0&&c===r-1&&(c=r-2,h=1);let l,b;this.closed||c>0?l=n[(c-1)%r]:(sd.subVectors(n[0],n[1]).add(n[0]),l=sd);let v=n[c%r],y=n[(c+1)%r];if(this.closed||c+2<r?b=n[(c+2)%r]:(rd.subVectors(n[r-1],n[r-2]).add(n[r-1]),b=rd),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(v),g),m=Math.pow(v.distanceToSquared(y),g),w=Math.pow(y.distanceToSquared(b),g);m<1e-4&&(m=1),x<1e-4&&(x=m),w<1e-4&&(w=m),kc.initNonuniformCatmullRom(l.x,v.x,y.x,b.x,x,m,w),Pc.initNonuniformCatmullRom(l.y,v.y,y.y,b.y,x,m,w),Nc.initNonuniformCatmullRom(l.z,v.z,y.z,b.z,x,m,w)}else this.curveType==="catmullrom"&&(kc.initCatmullRom(l.x,v.x,y.x,b.x,this.tension),Pc.initCatmullRom(l.y,v.y,y.y,b.y,this.tension),Nc.initCatmullRom(l.z,v.z,y.z,b.z,this.tension));return a.set(kc.calc(h),Pc.calc(h),Nc.calc(h)),a}copy(e){super.copy(e),this.points=[];for(let t=0,a=e.points.length;t<a;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,a=this.points.length;t<a;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,a=e.points.length;t<a;t++){let n=e.points[t];this.points.push(new ue().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Rd(u){let e={};for(let t in u){e[t]={};for(let a in u[t]){let n=u[t][a];if(od(n))n.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][a]=null):e[t][a]=n.clone();else if(Array.isArray(n))if(od(n[0])){let r=[];for(let s=0,c=n.length;s<c;s++)r[s]=n[s].clone();e[t][a]=r}else e[t][a]=n.slice();else e[t][a]=n}}return e}function ea(u){let e={};for(let t=0;t<u.length;t++){let a=Rd(u[t]);for(let n in a)e[n]=a[n]}return e}function od(u){return u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)}function Bi(u,e){return!u||u.constructor===e?u:typeof e.BYTES_PER_ELEMENT=="number"?new e(u):Array.prototype.slice.call(u)}function Xs(u){return u!==void 0&&u.inTangents!==void 0&&u.outTangents!==void 0}var Fn=class{constructor(e,t,a,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(a),this.sampleValues=t,this.valueSize=a,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,a=this._cachedIndex,n=t[a],r=t[a-1];a:{e:{let s;t:{n:if(!(e<n)){for(let c=a+2;;){if(n===void 0){if(e<r)break n;return a=t.length,this._cachedIndex=a,this.copySampleValue_(a-1)}if(a===c)break;if(r=n,n=t[++a],e<n)break e}s=t.length;break t}if(!(e>=r)){let c=t[1];e<c&&(a=2,r=c);for(let h=a-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===h)break;if(n=r,r=t[--a-1],e>=r)break e}s=a,a=0;break t}break a}for(;a<s;){let c=a+s>>>1;e<t[c]?s=c:a=c+1}if(n=t[a],r=t[a-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return a=t.length,this._cachedIndex=a,this.copySampleValue_(a-1)}this._cachedIndex=a,this.intervalChanged_(a,r,n)}return this.interpolate_(a,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,a=this.sampleValues,n=this.valueSize,r=e*n;for(let s=0;s!==n;++s)t[s]=a[r+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},so=class extends Fn{constructor(e,t,a,n){super(e,t,a,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xc,endingEnd:Xc}}intervalChanged_(e,t,a){let n=this.parameterPositions,r=e-2,s=e+1,c=n[r],h=n[s];if(c===void 0)switch(this.getSettings_().endingStart){case Jc:r=e,c=2*t-a;break;case Kc:r=n.length-2,c=t+n[r]-n[r+1];break;default:r=e,c=a}if(h===void 0)switch(this.getSettings_().endingEnd){case Jc:s=e,h=2*a-t;break;case Kc:s=1,h=a+n[1]-n[0];break;default:s=e-1,h=t}let l=(a-t)*.5,b=this.valueSize;this._weightPrev=l/(t-c),this._weightNext=l/(h-a),this._offsetPrev=r*b,this._offsetNext=s*b}interpolate_(e,t,a,n){let r=this.resultBuffer,s=this.sampleValues,c=this.valueSize,h=e*c,l=h-c,b=this._offsetPrev,v=this._offsetNext,y=this._weightPrev,g=this._weightNext,x=(a-t)/(n-t),m=x*x,w=m*x,_=-y*w+2*y*m-y*x,T=(1+y)*w+(-1.5-2*y)*m+(-.5+y)*x+1,P=(-1-g)*w+(1.5+g)*m+.5*x,f=g*w-g*m;for(let M=0;M!==c;++M)r[M]=_*s[b+M]+T*s[l+M]+P*s[h+M]+f*s[v+M];return r}},oo=class extends Fn{constructor(e,t,a,n){super(e,t,a,n)}interpolate_(e,t,a,n){let r=this.resultBuffer,s=this.sampleValues,c=this.valueSize,h=e*c,l=h-c,b=(a-t)/(n-t),v=1-b;for(let y=0;y!==c;++y)r[y]=s[l+y]*v+s[h+y]*b;return r}},co=class extends Fn{constructor(e,t,a,n){super(e,t,a,n)}interpolate_(e){return this.copySampleValue_(e-1)}},lo=class extends Fn{interpolate_(e,t,a,n){let r=this.resultBuffer,s=this.sampleValues,c=this.valueSize,h=e*c,l=h-c,b=this.inTangents,v=this.outTangents;if(!b||!v){let x=(a-t)/(n-t),m=1-x;for(let w=0;w!==c;++w)r[w]=s[l+w]*m+s[h+w]*x;return r}let y=c*2,g=e-1;for(let x=0;x!==c;++x){let m=s[l+x],w=s[h+x],_=g*y+x*2,T=v[_],P=v[_+1],f=e*y+x*2,M=b[f],S=b[f+1],R=Ru(a,t,T,M,n);r[x]=Id(R,m,P,S,w)}return r}};function Id(u,e,t,a,n){let r=1-u;return r*r*r*e+3*r*r*u*t+3*r*u*u*a+u*u*u*n}function Tu(u,e,t,a,n){let r=1-u;return 3*r*r*(t-e)+6*r*u*(a-t)+3*u*u*(n-a)}function Ru(u,e,t,a,n){let r=(u-e)/(n-e);for(let s=0;s<8;s++){let c=Id(r,e,t,a,n)-u;if(Math.abs(c)<1e-10)break;let h=Tu(r,e,t,a,n);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-c/h))}return r}var ua=class{constructor(e,t,a,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Bi(t,this.TimeBufferType),this.values=Bi(a,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,a;if(t.toJSON!==this.toJSON)a=t.toJSON(e);else{a={name:e.name,times:Bi(e.times,Array),values:Bi(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(a.interpolation=n),Xs(e.settings)&&(a.settings={inTangents:Bi(e.settings.inTangents,Array),outTangents:Bi(e.settings.outTangents,Array)})}return a.type=e.ValueTypeName,a}InterpolantFactoryMethodDiscrete(e){return new co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new so(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new lo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Lr:t=this.InterpolantFactoryMethodDiscrete;break;case eo:t=this.InterpolantFactoryMethodLinear;break;case Qs:t=this.InterpolantFactoryMethodSmooth;break;case qc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let a="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(a);return Ft("KeyframeTrack:",a),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lr;case this.InterpolantFactoryMethodLinear:return eo;case this.InterpolantFactoryMethodSmooth:return Qs;case this.InterpolantFactoryMethodBezier:return qc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let a=0,n=t.length;a!==n;++a)t[a]+=e;Xs(this.settings)&&(cd(this.settings.inTangents,e),cd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let a=0,n=t.length;a!==n;++a)t[a]*=e;Xs(this.settings)&&(ld(this.settings.inTangents,e),ld(this.settings.outTangents,e))}return this}trim(e,t){let a=this.times,n=a.length,r=0,s=n-1;for(;r!==n&&a[r]<e;)++r;for(;s!==-1&&a[s]>t;)--s;if(++s,r!==0||s!==n){r>=s&&(s=Math.max(s,1),r=s-1);let c=this.getValueSize();this.times=a.slice(r,s),this.values=this.values.slice(r*c,s*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ct("KeyframeTrack: Invalid value size in track.",this),e=!1);let a=this.times,n=this.values,r=a.length;r===0&&(Ct("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let c=0;c!==r;c++){let h=a[c];if(typeof h=="number"&&isNaN(h)){Ct("KeyframeTrack: Time is not a valid number.",this,c,h),e=!1;break}if(s!==null&&s>h){Ct("KeyframeTrack: Out of order keys.",this,c,h,s),e=!1;break}s=h}if(n!==void 0&&Jf(n))for(let c=0,h=n.length;c!==h;++c){let l=n[c];if(isNaN(l)){Ct("KeyframeTrack: Value is not a valid number.",this,c,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),a=this.getValueSize(),n=this.getInterpolation()===Qs,r=e.length-1,s=1;for(let c=1;c<r;++c){let h=!1,l=e[c],b=e[c+1];if(l!==b&&(c!==1||l!==e[0]))if(n)h=!0;else{let v=c*a,y=v-a,g=v+a;for(let x=0;x!==a;++x){let m=t[v+x];if(m!==t[y+x]||m!==t[g+x]){h=!0;break}}}if(h){if(c!==s){e[s]=e[c];let v=c*a,y=s*a;for(let g=0;g!==a;++g)t[y+g]=t[v+g]}++s}}if(r>0){e[s]=e[r];for(let c=r*a,h=s*a,l=0;l!==a;++l)t[h+l]=t[c+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*a)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),a=this.constructor,n=new a(this.name,e,t);return n.createInterpolant=this.createInterpolant,Xs(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function cd(u,e){for(let t=0,a=u.length;t!==a;t+=2)u[t]+=e}function ld(u,e){for(let t=0,a=u.length;t!==a;t+=2)u[t]*=e}ua.prototype.ValueTypeName="";ua.prototype.TimeBufferType=Float32Array;ua.prototype.ValueBufferType=Float32Array;ua.prototype.DefaultInterpolation=eo;var Ln=class extends ua{constructor(e,t,a){super(e,t,a)}};Ln.prototype.ValueTypeName="bool";Ln.prototype.ValueBufferType=Array;Ln.prototype.DefaultInterpolation=Lr;Ln.prototype.InterpolantFactoryMethodLinear=void 0;Ln.prototype.InterpolantFactoryMethodSmooth=void 0;var ho=class extends ua{constructor(e,t,a,n){super(e,t,a,n)}};ho.prototype.ValueTypeName="color";var fo=class extends ua{constructor(e,t,a,n){super(e,t,a,n)}};fo.prototype.ValueTypeName="number";var uo=class extends Fn{constructor(e,t,a,n){super(e,t,a,n)}interpolate_(e,t,a,n){let r=this.resultBuffer,s=this.sampleValues,c=this.valueSize,h=(a-t)/(n-t),l=e*c;for(let b=l+c;l!==b;l+=4)$t.slerpFlat(r,0,s,l-c,s,l,h);return r}},jr=class extends ua{constructor(e,t,a,n){super(e,t,a,n)}InterpolantFactoryMethodLinear(e){return new uo(this.times,this.values,this.getValueSize(),e)}};jr.prototype.ValueTypeName="quaternion";jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Un=class extends ua{constructor(e,t,a){super(e,t,a)}};Un.prototype.ValueTypeName="string";Un.prototype.ValueBufferType=Array;Un.prototype.DefaultInterpolation=Lr;Un.prototype.InterpolantFactoryMethodLinear=void 0;Un.prototype.InterpolantFactoryMethodSmooth=void 0;var bo=class extends ua{constructor(e,t,a,n){super(e,t,a,n)}};bo.prototype.ValueTypeName="vector";var po=class{constructor(e,t,a){let n=this,r=!1,s=0,c=0,h,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=a,this._abortController=null,this.itemStart=function(b){c++,r===!1&&n.onStart!==void 0&&n.onStart(b,s,c),r=!0},this.itemEnd=function(b){s++,n.onProgress!==void 0&&n.onProgress(b,s,c),s===c&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(b){n.onError!==void 0&&n.onError(b)},this.resolveURL=function(b){return b=b.normalize("NFC"),h?h(b):b},this.setURLModifier=function(b){return h=b,this},this.addHandler=function(b,v){return l.push(b,v),this},this.removeHandler=function(b){let v=l.indexOf(b);return v!==-1&&l.splice(v,2),this},this.getHandler=function(b){for(let v=0,y=l.length;v<y;v+=2){let g=l[v],x=l[v+1];if(g.global&&(g.lastIndex=0),g.test(b))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cd=new po,mo=class{constructor(e){this.manager=e!==void 0?e:Cd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let a=this;return new Promise(function(n,r){a.load(e,n,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};mo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gr=class extends Xa{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Vr=class extends Gr{constructor(e,t,a){super(e,a),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xa.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Dc=new it,hd=new ue,dd=new ue,go=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.mapType=hl,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fi,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new Wi(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;hd.setFromMatrixPosition(e.matrixWorld),t.position.copy(hd),dd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,a,n){Dc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),a.setFromProjectionMatrix(Dc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,s=n?n.z/r.x:1,c=n?n.w/r.y:1,h=n?n.x/r.x:0,l=n?n.y/r.y:0;e.coordinateSystem===wa||e.reversedDepth?t.set(.5*s,0,0,.5*s+h,0,.5*c,0,.5*c+l,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+h,0,.5*c,0,.5*c+l,0,0,.5,.5,0,0,0,1),t.multiply(Dc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Js=new ue,Ks=new $t,qa=new ue,Hr=class extends Xa{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Js,Ks,qa),qa.x===1&&qa.y===1&&qa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Js,Ks,qa.set(1,1,1)).invert()}updateWorldMatrix(e,t,a=!1){let n=super.updateWorldMatrix(e,t,a);return this.matrixWorld.decompose(Js,Ks,qa),qa.x===1&&qa.y===1&&qa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Js,Ks,qa.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Pn=new ue,fd=new Vt,ud=new Vt,Wr=class extends Hr{constructor(e=50,t=1,a=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=a,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Dr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(Dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,a){Pn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pn.x,Pn.y).multiplyScalar(-e/Pn.z),Pn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(Pn.x,Pn.y).multiplyScalar(-e/Pn.z)}getViewSize(e,t){return this.getViewBounds(e,fd,ud),t.subVectors(ud,fd)}setViewOffset(e,t,a,n,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=a,this.view.offsetY=n,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Dr*.5*this.fov)/this.zoom,a=2*t,n=this.aspect*a,r=-.5*n,s=this.view;if(this.view!==null&&this.view.enabled){let h=s.fullWidth,l=s.fullHeight;r+=s.offsetX*n/h,t-=s.offsetY*a/l,n*=s.width/h,a*=s.height/l}let c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-a,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ji=class extends Hr{constructor(e=-1,t=1,a=1,n=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=a,this.bottom=n,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,a,n,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=a,this.view.offsetY=n,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=a-e,s=a+e,c=n+t,h=n-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,b=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,s=r+l*this.view.width,c-=b*this.view.offsetY,h=c-b*this.view.height}this.projectionMatrix.makeOrthographic(r,s,c,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$c=class extends go{constructor(){super(new Ji(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qr=class extends Gr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xa.DEFAULT_UP),this.updateMatrix(),this.target=new Xa,this.shadow=new $c}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var bl="\\[\\]\\.:\\/",Iu=new RegExp("["+bl+"]","g"),pl="[^"+bl+"]",Cu="[^"+bl.replace("\\.","")+"]",ku=/((?:WC+[\/:])*)/.source.replace("WC",pl),Pu=/(WCOD+)?/.source.replace("WCOD",Cu),Nu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pl),Du=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pl),Fu=new RegExp("^"+ku+Pu+Nu+Du+"$"),Lu=["material","materials","bones","map"],Ys=["__proto__","constructor","prototype"],el=class{constructor(e,t,a){let n=a||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let a=this._targetGroup.nCachedObjects_,n=this._bindings[a];n!==void 0&&n.getValue(e,t)}setValue(e,t){let a=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=a.length;n!==r;++n)a[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,a=e.length;t!==a;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,a=e.length;t!==a;++t)e[t].unbind()}},lt=class u{constructor(e,t,a){this.path=t,this.parsedPath=a||u.parseTrackName(t),this.node=u.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,a){return e&&e.isAnimationObjectGroup?new u.Composite(e,t,a):new u(e,t,a)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Iu,"")}static parseTrackName(e){let t=Fu.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let a={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=a.nodeName&&a.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=a.nodeName.substring(n+1);Lu.indexOf(r)!==-1&&(a.nodeName=a.nodeName.substring(0,n),a.objectName=r)}if(a.propertyName===null||a.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return a}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let a=e.skeleton.getBoneByName(t);if(a!==void 0)return a}if(e.children){let a=function(r){for(let s=0;s<r.length;s++){let c=r[s];if(c.name===t||c.uuid===t)return c;let h=a(c.children);if(h)return h}return null},n=a(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let a=this.resolvedProperty;for(let n=0,r=a.length;n!==r;++n)e[t++]=a[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let a=this.resolvedProperty;for(let n=0,r=a.length;n!==r;++n)a[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let a=this.resolvedProperty;for(let n=0,r=a.length;n!==r;++n)a[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let a=this.resolvedProperty;for(let n=0,r=a.length;n!==r;++n)a[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,a=t.objectName,n=t.propertyName,r=t.propertyIndex;if(e||(e=u.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ys.includes(a)||Ys.includes(t.objectIndex)||Ys.includes(n)||Ys.includes(r)){Ct("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(a){let l=t.objectIndex;switch(a){case"materials":if(!e.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let b=0;b<e.length;b++)if(e[b].name===l){l=b;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[a]===void 0){Ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[a]}if(l!==void 0){if(e[l]===void 0){Ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let s=e[n];if(s===void 0){let l=t.nodeName;Ct("PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(s[r]===void 0){Ct("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}h=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(h=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=n;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lt.Composite=el;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jm=new Float32Array(1);var tl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,a,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,a,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let a=0;a<4;a++)this.elements[a]=e[a+t];return this}set(e,t,a,n){let r=this.elements;return r[0]=e,r[2]=t,r[1]=a,r[3]=n,this}};var bd=new ue,Zs=new ue,ji=new ue,Gi=new ue,Fc=new ue,Uu=new ue,Ou=new ue,Xr=class{constructor(e=new ue,t=new ue){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){bd.subVectors(e,this.start),Zs.subVectors(this.end,this.start);let a=Zs.dot(Zs);if(a===0)return 0;let r=Zs.dot(bd)/a;return t&&(r=Le(r,0,1)),r}closestPointToPoint(e,t,a){let n=this.closestPointToPointParameter(e,t);return this.delta(a).multiplyScalar(n).add(this.start)}distanceSqToLine3(e,t=Uu,a=Ou){let n=10000000000000001e-32,r,s,c=this.start,h=e.start,l=this.end,b=e.end;ji.subVectors(l,c),Gi.subVectors(b,h),Fc.subVectors(c,h);let v=ji.dot(ji),y=Gi.dot(Gi),g=Gi.dot(Fc);if(v<=n&&y<=n)return t.copy(c),a.copy(h),t.distanceToSquared(a);if(v<=n)r=0,s=g/y,s=Le(s,0,1);else{let x=ji.dot(Fc);if(y<=n)s=0,r=Le(-x/v,0,1);else{let m=ji.dot(Gi),w=v*y-m*m;w!==0?r=Le((m*g-x*y)/w,0,1):r=0,s=(m*r+g)/y,s<0?(s=0,r=Le(-x/v,0,1)):s>1&&(s=1,r=Le((m-x)/v,0,1))}}return t.copy(c).addScaledVector(ji,r),a.copy(h).addScaledVector(Gi,s),t.distanceToSquared(a)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var ln=zu();function zu(){let u=new ArrayBuffer(4),e=new Float32Array(u),t=new Uint32Array(u),a=new Uint32Array(512),n=new Uint32Array(512);for(let h=0;h<256;++h){let l=h-127;l<-27?(a[h]=0,a[h|256]=32768,n[h]=24,n[h|256]=24):l<-14?(a[h]=1024>>-l-14,a[h|256]=1024>>-l-14|32768,n[h]=-l-1,n[h|256]=-l-1):l<=15?(a[h]=l+15<<10,a[h|256]=l+15<<10|32768,n[h]=13,n[h|256]=13):l<128?(a[h]=31744,a[h|256]=64512,n[h]=24,n[h|256]=24):(a[h]=31744,a[h|256]=64512,n[h]=13,n[h|256]=13)}let r=new Uint32Array(2048),s=new Uint32Array(64),c=new Uint32Array(64);for(let h=1;h<1024;++h){let l=h<<13,b=0;for(;(l&8388608)===0;)l<<=1,b-=8388608;l&=-8388609,b+=947912704,r[h]=l|b}for(let h=1024;h<2048;++h)r[h]=939524096+(h-1024<<13);for(let h=1;h<31;++h)s[h]=h<<23;s[31]=1199570944,s[32]=2147483648;for(let h=33;h<63;++h)s[h]=2147483648+(h-32<<23);s[63]=3347054592;for(let h=1;h<64;++h)h!==32&&(c[h]=1024);return{floatView:e,uint32View:t,baseTable:a,shiftTable:n,mantissaTable:r,exponentTable:s,offsetTable:c}}function Bu(u){Math.abs(u)>65504&&Ft("DataUtils.toHalfFloat(): Value out of range."),u=Le(u,-65504,65504),ln.floatView[0]=u;let e=ln.uint32View[0],t=e>>23&511;return ln.baseTable[t]+((e&8388607)>>ln.shiftTable[t])}function ju(u){let e=u>>10;return ln.uint32View[0]=ln.mantissaTable[ln.offsetTable[e]+(u&1023)]+ln.exponentTable[e],ln.floatView[0]}var On=class{static toHalfFloat(e){return Bu(e)}static fromHalfFloat(e){return ju(e)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");var Gu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vu=`#ifdef USE_ALPHAHASH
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
#endif`,Hu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ju=`#ifdef USE_AOMAP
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
#endif`,Ku=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yu=`#ifdef USE_BATCHING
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
#endif`,Zu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$u=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,eb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tb=`#ifdef USE_IRIDESCENCE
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
#endif`,ab=`#ifdef USE_BUMPMAP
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
#endif`,nb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ib=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ob=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,db=`#define PI 3.141592653589793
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
} // validated`,fb=`vec3 transformedNormal = objectNormal;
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
#endif`,ub=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gb="gl_FragColor = linearToOutputTexel( gl_FragColor );",xb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yb=`#ifdef USE_ENVMAP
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
#endif`,vb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mb=`#ifdef USE_ENVMAP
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
#endif`,_b=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wb=`#ifdef USE_ENVMAP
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
#endif`,Sb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ab=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Eb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rb=`#ifdef USE_GRADIENTMAP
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
}`,Ib=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Nb=`#ifdef USE_ANISOTROPY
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
#endif`,Db=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ub=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ob=`PhysicalMaterial material;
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
#endif`,zb=`uniform sampler2D dfgLUT;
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
}`,Bb=`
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
#endif`,jb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zb=`#if defined( USE_POINTS_UV )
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
#endif`,Qb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$b=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ep=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tp=`#if defined( USE_MORPHCOLORS )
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
#endif`,ap=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,np=`#ifdef USE_MORPHTARGETS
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
#endif`,ip=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hp=`#ifdef USE_NORMALMAP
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
#endif`,dp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,up=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_p=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ap=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ep=`float getShadowMask() {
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
}`,Tp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rp=`#ifdef USE_SKINNING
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
#endif`,Ip=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cp=`#ifdef USE_SKINNING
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
#endif`,kp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Np=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fp=`#ifdef USE_TRANSMISSION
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
#endif`,Lp=`#ifdef USE_TRANSMISSION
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
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gp=`uniform sampler2D t2D;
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
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hp=`uniform float backgroundBlurriness;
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
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xp=`#include <common>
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
}`,Jp=`#if DEPTH_PACKING == 3200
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
}`,Kp=`#define DISTANCE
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
}`,Yp=`#define DISTANCE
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
}`,Zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`uniform float scale;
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
}`,em=`uniform vec3 diffuse;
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
}`,tm=`#include <common>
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
}`,am=`uniform vec3 diffuse;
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
}`,nm=`#define LAMBERT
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
}`,im=`#define LAMBERT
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
}`,rm=`#define MATCAP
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
}`,sm=`#define MATCAP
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
}`,om=`#define NORMAL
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
}`,cm=`#define NORMAL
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
}`,lm=`#define PHONG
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
}`,hm=`#define PHONG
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
}`,dm=`#define STANDARD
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
}`,fm=`#define STANDARD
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
}`,um=`#define TOON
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
}`,bm=`#define TOON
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
}`,pm=`uniform float size;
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
}`,mm=`uniform vec3 diffuse;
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
}`,gm=`#include <common>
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
}`,xm=`uniform vec3 color;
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
}`,ym=`uniform float rotation;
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
}`,vm=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:Gu,alphahash_pars_fragment:Vu,alphamap_fragment:Hu,alphamap_pars_fragment:Wu,alphatest_fragment:qu,alphatest_pars_fragment:Xu,aomap_fragment:Ju,aomap_pars_fragment:Ku,batching_pars_vertex:Yu,batching_vertex:Zu,begin_vertex:Qu,beginnormal_vertex:$u,bsdfs:eb,iridescence_fragment:tb,bumpmap_pars_fragment:ab,clipping_planes_fragment:nb,clipping_planes_pars_fragment:ib,clipping_planes_pars_vertex:rb,clipping_planes_vertex:sb,color_fragment:ob,color_pars_fragment:cb,color_pars_vertex:lb,color_vertex:hb,common:db,defaultnormal_vertex:fb,displacementmap_pars_vertex:ub,displacementmap_vertex:bb,emissivemap_fragment:pb,emissivemap_pars_fragment:mb,colorspace_fragment:gb,colorspace_pars_fragment:xb,envmap_fragment:yb,envmap_common_pars_fragment:vb,envmap_pars_fragment:Mb,envmap_pars_vertex:_b,envmap_physical_pars_fragment:Nb,envmap_vertex:wb,fog_vertex:Sb,fog_pars_vertex:Ab,fog_fragment:Eb,fog_pars_fragment:Tb,gradientmap_pars_fragment:Rb,lightmap_pars_fragment:Ib,lights_lambert_fragment:Cb,lights_lambert_pars_fragment:kb,lights_pars_begin:Pb,lights_toon_fragment:Db,lights_toon_pars_fragment:Fb,lights_phong_fragment:Lb,lights_phong_pars_fragment:Ub,lights_physical_fragment:Ob,lights_physical_pars_fragment:zb,lights_fragment_begin:Bb,lights_fragment_maps:jb,lights_fragment_end:Gb,lightprobes_pars_fragment:Vb,logdepthbuf_fragment:Hb,logdepthbuf_pars_fragment:Wb,logdepthbuf_pars_vertex:qb,logdepthbuf_vertex:Xb,map_fragment:Jb,map_pars_fragment:Kb,map_particle_fragment:Yb,map_particle_pars_fragment:Zb,metalnessmap_fragment:Qb,metalnessmap_pars_fragment:$b,morphinstance_vertex:ep,morphcolor_vertex:tp,morphnormal_vertex:ap,morphtarget_pars_vertex:np,morphtarget_vertex:ip,normal_fragment_begin:rp,normal_fragment_maps:sp,normal_pars_fragment:op,normal_pars_vertex:cp,normal_vertex:lp,normalmap_pars_fragment:hp,clearcoat_normal_fragment_begin:dp,clearcoat_normal_fragment_maps:fp,clearcoat_pars_fragment:up,iridescence_pars_fragment:bp,opaque_fragment:pp,packing:mp,premultiplied_alpha_fragment:gp,project_vertex:xp,dithering_fragment:yp,dithering_pars_fragment:vp,roughnessmap_fragment:Mp,roughnessmap_pars_fragment:_p,shadowmap_pars_fragment:wp,shadowmap_pars_vertex:Sp,shadowmap_vertex:Ap,shadowmask_pars_fragment:Ep,skinbase_vertex:Tp,skinning_pars_vertex:Rp,skinning_vertex:Ip,skinnormal_vertex:Cp,specularmap_fragment:kp,specularmap_pars_fragment:Pp,tonemapping_fragment:Np,tonemapping_pars_fragment:Dp,transmission_fragment:Fp,transmission_pars_fragment:Lp,uv_pars_fragment:Up,uv_pars_vertex:Op,uv_vertex:zp,worldpos_vertex:Bp,background_vert:jp,background_frag:Gp,backgroundCube_vert:Vp,backgroundCube_frag:Hp,cube_vert:Wp,cube_frag:qp,depth_vert:Xp,depth_frag:Jp,distance_vert:Kp,distance_frag:Yp,equirect_vert:Zp,equirect_frag:Qp,linedashed_vert:$p,linedashed_frag:em,meshbasic_vert:tm,meshbasic_frag:am,meshlambert_vert:nm,meshlambert_frag:im,meshmatcap_vert:rm,meshmatcap_frag:sm,meshnormal_vert:om,meshnormal_frag:cm,meshphong_vert:lm,meshphong_frag:hm,meshphysical_vert:dm,meshphysical_frag:fm,meshtoon_vert:um,meshtoon_frag:bm,points_vert:pm,points_frag:mm,shadow_vert:gm,shadow_frag:xm,sprite_vert:ym,sprite_frag:vm};var ye={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},kd={basic:{uniforms:ea([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:ea([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new bt(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:ea([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:ea([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:ea([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new bt(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:ea([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:ea([ye.points,ye.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:ea([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:ea([ye.common,ye.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:ea([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:ea([ye.sprite,ye.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:ea([ye.common,ye.displacementmap,{referencePosition:{value:new ue},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:ea([ye.lights,ye.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};kd.physical={uniforms:ea([kd.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var Mm=new Ue;Mm.set(-1,0,0,0,1,0,0,0,1);var c8={[al]:"LINEAR_TONE_MAPPING",[nl]:"REINHARD_TONE_MAPPING",[il]:"CINEON_TONE_MAPPING",[rl]:"ACES_FILMIC_TONE_MAPPING",[ol]:"AGX_TONE_MAPPING",[cl]:"NEUTRAL_TONE_MAPPING",[sl]:"CUSTOM_TONE_MAPPING"};var l8=new Float32Array(16),h8=new Float32Array(9),d8=new Float32Array(4);var f8={[al]:"Linear",[nl]:"Reinhard",[il]:"Cineon",[rl]:"ACESFilmic",[ol]:"AgX",[cl]:"Neutral",[sl]:"Custom"};var u8={[pd]:"SHADOWMAP_TYPE_PCF",[md]:"SHADOWMAP_TYPE_VSM"};var b8={[vd]:"ENVMAP_MODE_REFRACTION"};var p8={[gd]:"ENVMAP_BLENDING_MULTIPLY",[xd]:"ENVMAP_BLENDING_MIX",[yd]:"ENVMAP_BLENDING_ADD"};var _m=new Ue;_m.set(-1,0,0,0,1,0,0,0,1);var m8=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function ml(u){return typeof Float16Array<"u"?new Float16Array(u):Float32Array.from(new Uint16Array(u),e=>On.fromHalfFloat(e))}async function Pd(u,e){let t=Object.entries({...Ir.core,...u?Ir.lite:Ir.desktop}).sort((x,m)=>m[1][0]-x[1][0]);u&&t.sort((x,m)=>+("lite.json"in m[1][1])-+("lite.json"in x[1][1])||Number(Object.keys(m[1][1]).some(w=>/^\d+$/.test(w)))-Number(Object.keys(x[1][1]).some(w=>/^\d+$/.test(w))));let a=new Map,n=document.querySelector("#status"),r=document.querySelector("#bar"),s=t.reduce((x,m)=>x+m[1][0],0),c=0,h=0,l;try{l=await caches.open("sx12-runtime")}catch{}let b=window.delivery={total:s,lite:u,network:h,loaded:c,full:!1};async function v(x,m,w){let _=0;await Promise.all(Array.from({length:m},async()=>{for(;_<x.length;){let[T,[P,f]]=x[_++],M="data/"+T+".bin";for(let S=0;;S++)try{let R=!S&&l&&await l.match(M).catch(()=>null),k=R||await fetch(M,{cache:S?"reload":"default"});if(!k.ok)throw Error("HTTP "+k.status);let B=l&&!R?k.clone():null,K=0,Q;if(typeof DecompressionStream=="function"&&typeof TransformStream=="function"&&k.body?.pipeThrough){let le=k.body.pipeThrough(new TransformStream({transform(ee,$){K+=ee.byteLength,$.enqueue(ee)}})).pipeThrough(new DecompressionStream("gzip"));Q=await new Response(le).arrayBuffer()}else{let le=await k.arrayBuffer();K=le.byteLength;let{gunzipSync:ee}=await import("./inflate.js?v=15"),$=ee(new Uint8Array(le));Q=$.buffer.slice($.byteOffset,$.byteOffset+$.byteLength)}if(K!==P)throw Error("\u4E0B\u8F7D\u4E0D\u5B8C\u6574");R||(b.network+=K),B&&l.put(M,B).catch(()=>{}),await w(f,Q),b.loaded=c+=P;break}catch(R){if(S===2)throw Error("\u8D44\u6E90 "+T+" \xB7 "+R.message);await new Promise(k=>setTimeout(k,500+S*800))}}}))}let y=()=>{r.value=c/s,n.textContent="\u8F7D\u5165\u573A\u666F  \xB7  "+(c/1e6).toFixed(1)+" / "+(s/1e6).toFixed(1)+" MB"};y(),await v(t,u?4:7,(x,m)=>{for(let[w,[_,T]]of Object.entries(x)){let P=new Uint8Array(m,_,T);if(u&&/^\d+$/.test(w)){e(w,P);continue}a.set(w,P),u&&w==="lite.json"&&e(w,P)}c<s&&setTimeout(()=>{c<s&&y()},0)}),r.value=1;function g(x,m=!0){if(!a.has(x))throw Error("\u7F3A\u5C11\u8D44\u6E90 "+x);let w=a.get(x);return a.delete(x),m?w.slice():w}return{take:g,bytes:x=>g(x+".bin"),json:x=>JSON.parse(new TextDecoder().decode(g(x+".json",!1))),async finish(x,m){if(!u){let w=Object.entries(Ir.upgrade),_=w.reduce((T,P)=>T+P[1][0],0);b.total+=_,await v(w,m?2:6,async(T,P)=>{m&&await new Promise(f=>requestAnimationFrame(f)),m&&(document.getElementById("quality").textContent="\u9AD8\u6E05\u6750\u8D28  "+Math.round(100*(c-s)/_)+"%");for(let[f,[M,S]]of Object.entries(T))x(+f,new Uint8Array(P,M,S))})}b.full=!0}}}async function gl(u){let e=new Blob([u],{type:"image/webp"}),t;try{t=await createImageBitmap(e,{colorSpaceConversion:"none"})}catch{t=new Image,t.src=URL.createObjectURL(e);try{await t.decode()}finally{URL.revokeObjectURL(t.src)}}let a=t.width,n=t.height,r=n/2,s,c;try{s=new OffscreenCanvas(a,n),c=s.getContext("2d",{willReadFrequently:!0})}catch{}if(c||(s=document.createElement("canvas"),s.width=a,s.height=n,c=s.getContext("2d",{willReadFrequently:!0})),!c)throw t.close?.(),Error("\u7EB9\u7406\u89E3\u7801\u5185\u5B58\u4E0D\u8DB3");c.drawImage(t,0,0),t.close?.();let h=c.getImageData(0,0,a,n).data;s.width=s.height=1;let l=[];for(let b=r;b;b>>=1){let v=new Uint8Array(b*b*4);for(let y=0;y<b;y++){let g=(n-2*b+y)*a*4;if(v.set(h.subarray(g,g+4*b),y*b*4),a>r)for(let x=0;x<b;x++)v[(y*b+x)*4+3]=h[g+4*(r+x)]}l.push(v)}return[r,l]}var yl=["\u5317","\u4E1C\u5317","\u4E1C","\u4E1C\u5357","\u5357","\u897F\u5357","\u897F","\u897F\u5317"],Ki=u=>String(u).padStart(2,"0"),vo=u=>Ki(Math.floor(u/60))+" : "+Ki(u%60),Sm=[15.2,7.12,12.23,17.43,22.8,15.2],Am=["\u663C\u591C\u6D41\u8F6C","\u6E05\u6668","\u65E5\u4E2D","\u843D\u65E5","\u6708\u591C","\u659C\u9633"],Em=["\u5929\u6C14\u6D41\u8F6C","\u653E\u6674","\u5C71\u5C9A","\u9635\u96E8","\u96E8\u540E"],Tm=["\u5C71\u98CE","\u52B2\u98CE","\u9759\u98CE"],zn=u=>Math.min(1,Math.max(u,0)),xl=u=>zn(u)**2*(3-2*zn(u)),Nd=u=>"Songxi.Zone01.Environment."+(u+1),Yi=["\u65F6\u523B","\u663C\u591C\u5468\u671F","\u66DD\u5149","\u96E8\u91CF","\u96FE\u91CF","\u5730\u9762\u6E7F\u5EA6","\u5929\u6C14\u5468\u671F","\u57FA\u7840\u98CE\u529B","\u5439\u5411","\u9635\u98CE\u5E45\u5EA6","\u6C34\u6D41\u901F\u5EA6"].map((u,e)=>({name:u,y:[154,196,238,334,376,418,460,556,598,640,682][e],min:[0,30,-1.5,0,0,0,30,0,0,0,.2][e],max:[1439,900,1.5,1,1,1,900,2,359,1.5,2][e],step:[1,5,.05,.01,.01,.01,5,.01,1,.01,.05][e]}));function Dd(u,e){switch(u){case 0:return vo(Math.round(e));case 1:case 6:return e+" \u79D2";case 2:return(e>0?"+":"")+e.toFixed(2);case 8:return yl[Math.round(e/45)%8]+" "+e+"\xB0";case 10:return e.toFixed(2)+"\xD7";default:return Math.round(e*100)+"%"}}var yo=class{constructor(){this.slot=0,this.reset(),this.saved=Array.from({length:6},(e,t)=>{try{return!!localStorage.getItem(Nd(t))}catch{return!1}})}reset(e=15.2,t=0,a=.12,n=.56){this.v=[e*60,180,0,t,a,n,180,.86,70,1,1],this.mode=this.weather=this.wind=this.phase=this.t=this.stream=0,this.film=zn(.96*t**.69+.48*n),this.water=zn(.907*t+.165*t*t+.48*zn((n-.59)/.41)),this.heading=20,this.velocity=[],this.saveAs=!1,this.note=""}get modes(){return[Am[this.mode]||"\u5B9A\u65F6",Em[this.weather]||"\u81EA\u5B9A",Tm[this.wind]||"\u81EA\u5B9A"]}get summary(){return vo(Math.floor(this.v[0]))+"     F7  "+this.modes.join("     F@  ").replace("@","8").replace("@","9")+"     F2  \u73AF\u5883\u8C03\u8282"}set(e,t){let{min:a,max:n,step:r}=Yi[e];this.v[e]=+Math.max(a,Math.min(n,Math.round(t/r)*r)).toFixed(3),this.note="",e===0&&(this.mode=-1),e>=3&&e<=5&&(this.weather=-1,this.velocity.fill(0,3,6)),e===7&&(this.wind=-1)}cycle(e){e===0&&(this.mode=(this.mode+1)%6,this.start=this.v[0],this.blend=0),e===1&&(this.weather=(this.weather+1)%5,this.phase=0),e===2&&(this.wind=(this.wind+1)%3)}button(e){this.note="",e===1&&(this.mode=this.mode===0?-1:0),e===2&&(this.weather=this.weather===0?-1:0),e===3&&this.cycle(2),e===4&&(this.saveAs=!this.saveAs),e===5&&(this.saveAs=!1,this.select(this.slot)),e===6&&(this.reset(),this.tell("\u5DF2\u6062\u590D\u663C\u591C\u548C\u5929\u6C14\u6D41\u8F6C"))}tell(e){this.note=e,this.until=performance.now()+1800}select(e){this.slot=e;let t=Nd(e),a=Ki(e+1);try{if(this.saveAs)return this.saveAs=!1,localStorage.setItem(t,JSON.stringify({values:this.v,timeAuto:this.mode===0,weatherAuto:this.weather===0,phase:this.phase,wind:this.wind})),this.saved[e]=!0,this.tell("\u5DF2\u4FDD\u5B58\u5230\u9884\u8BBE "+a);let n=JSON.parse(localStorage.getItem(t));if(!n)return this.tell("\u7A7A\u4F4D   \xB7   \u70B9\u4FDD\u5B58\u5230\uFF0C\u518D\u70B9\u76EE\u6807\u7F16\u53F7");if(!Array.isArray(n.values)||n.values.length!==11||!n.values.every(Number.isFinite)||!Number.isFinite(n.phase)||![-1,0,1,2].includes(n.wind))throw Error();n.values.forEach((r,s)=>this.set(s,r)),this.mode=n.timeAuto?0:-1,this.weather=n.weatherAuto?0:-1,this.phase=n.phase%180,this.wind=n.wind,this.tell("\u5DF2\u8F7D\u5165\u9884\u8BBE "+a)}catch{this.tell("\u9884\u8BBE\u4E0D\u53EF\u7528\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u672C\u5730\u5B58\u50A8")}}tick(e){let t=this.v,a=this.phase;this.t+=e,this.stream+=e*t[10];let n=(b,v,y,g,x=1)=>{let m=2*e/g,w=1/(1+m+.48*m*m+.235*m*m*m),_=Math.max(-x*g,Math.min(x*g,v-y)),T=((this.velocity[b]||0)+2/g*_)*e;return this.velocity[b]=((this.velocity[b]||0)-2/g*T)*w,v-_+(_+T)*w};if(this.mode||(t[0]=(t[0]+e*1440/t[1])%1440),this.mode>0){let b=(Sm[this.mode]*60-this.start+2160)%1440-720;this.blend+=e/(1.45+.015*Math.abs(b)/4),t[0]=(this.start+b*xl(this.blend)+1440)%1440}let r=this.weather;r||(this.phase=a=(a+e*180/t[6])%180);let s=(b,v,y,g)=>xl((a-b)/(v-b))*xl((g-a)/(g-y));if(r>=0){let b=r===3?1:r===0?Math.max(s(11,26,47,64),.72*s(99,112,124,138)):0,v=r===2?1:r===3?.48:r===1?.035:.12+Math.max(.56*s(15,52,62,82),.85*s(93,119,130,156)),y=r===3?1:r===2?.66:r===1?.18:.56+Math.max(.44*s(13,32,59,98),.34*s(99,119,136,168));t[3]=n(3,t[3],b,1.26),t[4]=n(4,t[4],v,2.07),t[5]=n(5,t[5],y,y>t[5]?2.56:5.2)}let c=zn(.96*t[3]**.69+.48*t[5]),h=zn(.907*t[3]+.165*t[3]**2+.48*zn((t[5]-.59)/.41));this.film+=(c-this.film)*(1-Math.exp(-e/(c>this.film?.93:6.8))),this.water+=(h-this.water)*(1-Math.exp(-e/(h>this.water?2.44:12.32)));let l=90-t[8]+57.296*t[9]*(.34*Math.sin(this.t*.114)+.23*Math.sin(this.t*.248+1.9)+(this.wind<0?0:t[3]*.24));this.heading=n(8,this.heading,this.heading+((l-this.heading+5400+180)%360-180),.68,96),this.wind>=0&&(t[7]=n(7,t[7],[.86+.57*t[3]-.21*t[4]+t[9]*.17*Math.sin(.39*this.t),1.76,0][this.wind],.72,1.55))}};var Fd=[[0,0,0],[0,213.6,80.39999999999999],[-52.8,14.399999999999999,85.2],[-7.26,13.607999999999999,99.24],[36,.432,106.8],[2.616,3.0119999999999996,12.96],[-1.488,.49199999999999994,12.9],[2.592,1.788,5.04],[39.6,-2.7432,107.244],[1.884,1.8239999999999998,103.116],[5.412,1.6440000000000001,15.672],[29.22,-1.0572,117.612],[-28.02,1.3128,98.52],[-1.224,2.6039999999999996,109.848],[-1.8239999999999998,.9432,109.608],[.156,2.784,84.36],[1.32,5.232,108.75599999999999],[38.58,2.124,115.092],[38.016,3.2039999999999997,112.52399999999999],[-1.2,4.296,174],[-.264,3.468,119.844],[52.559999999999995,-.66,114.18],[29.16,-.732,64.44],[-13.08,2.688,118.8],[0,5.808,102.84],[16.139999999999997,1.9799999999999998,113.75999999999999],[57.599999999999994,-.24,118.8],[2.856,1.884,104.28],[-2.6039999999999996,1.8239999999999998,103.68],[3.876,2.076,119.904],[10.5,2.7479999999999998,109.38000000000001],[-10.415999999999999,2.028,106.572],[7.571999999999999,2.796,120.94800000000001],[-3.7319999999999998,1.8479999999999999,119.36399999999999],[23.544,5.4959999999999996,206.988],[20.628,7.884,126.32399999999998]],Ld=[[0,0,0],[0,0,115.19999999999999],[3.5999999999999996,1.2,115.19999999999999],[7.199999999999999,2.496,120],[42,-1.68,115.19999999999999],[5.688,5.556,16.188],[0,.22799999999999998,19.2],[8.112,.9839999999999999,8.196],[43.199999999999996,-3.1319999999999997,113.196],[5.712,1.8239999999999998,108],[6.5280000000000005,1.9919999999999998,16.727999999999998],[30.924,-1.6320000000000001,120.49199999999999],[-25.104000000000003,1.788,103.28399999999999],[12,5.0352,115.19999999999999],[.84,.168,115.19999999999999],[0,5.832,90.48],[-9.216,2.784,102.6],[31.668,-2.208,117.624],[41.124,-3.2640000000000002,107.172],[12.719999999999999,3.948,180.936],[7.116,2.5559999999999996,107.72399999999999],[47.136,-2.1024,115.52399999999999],[34.8,-2.28,62.4],[-20.4,1.464,122.39999999999999],[10.799999999999999,1.68,116.39999999999999],[21.36,1.8719999999999999,108.24],[69.6,1.2,120],[6.5760000000000005,1.2,108],[-6.48,1.2,108],[7.74,.78,123.6],[15.888,4.044,98.592],[-15.347999999999999,2.328,98.508],[15.491999999999999,3.168,131.964],[-7.776,.9839999999999999,123.6],[18.552,5.412,219.6],[-8.52,4.644,109.692]],vl=["","\u5168\u533A\u9E1F\u77B0","\u897F\u5761\u89C6\u91CE","\u8425\u9662\u5165\u53E3","\u4E1C\u5CB8\u6865\u5934","\u6A90\u4E0B\u6597\u62F1","\u6E7F\u77F3\u53E4\u9053","\u6797\u4E0B\u6839\u77F3","\u6865\u4E0B\u56DE\u6D41","\u8425\u5899\u85E4\u8513","\u6731\u67F1\u6F06\u75D5","\u6797\u7F18\u65B0\u53F6","\u9752\u82D4\u7816\u5899","\u671B\u7BAD\u697C","\u6821\u573A\u77F3\u523B","\u8425\u95E8\u724C\u533E","\u53A9\u820D\u6728\u5792","\u6865\u5934\u6750\u8D28","\u6EAA\u77F3\u6C34\u5149","\u5317\u5173\u54E8\u5854","\u6B66\u5907\u8425\u623F","\u6865\u4E1C\u77F3\u69DB","\u6EAA\u6865\u897F\u5CB8","\u5C04\u5703","\u5357\u95E8\u7EB5\u89C8","\u5175\u5668\u67B6","\u4E1C\u5CB8\u5C71\u811A","\u8F8E\u91CD\u8F66","\u5357\u95E8\u62D2\u9A6C","\u5317\u4FA7\u77F3\u5792","\u4E1C\u5357\u9F13\u4EAD","\u897F\u53A9","\u53CC\u5C42\u9A7F\u820D","\u8349\u6599\u69FD","\u5317\u5173\u504F\u95E8","\u897F\u5CAD"];var Ml=[],_l=new Map;function wl(u,e){let t=u+e;if(_l.has(t))return _l.get(t);let a=document.createElement("canvas"),n=u===6?416:128;a.width=a.height=n;let r=a.getContext("2d");if(!Ml[u]){let x=function(f,M,S){return S=Math.max(0,Math.min(1,S)),S*S*(3-2*S)},m=function([f,M],S,R=1){f=f*h+n/2,M=n/2-M*h,S*=h;for(let k=Math.max(0,Math.floor(M-S-1));k<Math.min(n,M+S+2);k++)for(let B=Math.max(0,Math.floor(f-S-1));B<Math.min(n,f+S+2);B++){let K=255*R*Math.min(1,S+.52-Math.hypot(f-B,M-k));K>c[k*n+B]&&(c[k*n+B]=K)}},_=function(f,M,S,R,k,B,K,Q=.14){for(let le=0;le<=212;le++){let ee=le/212,$=1-ee;m([f*$*$+2*S*ee*$+k*ee*ee,M*$*$+2*R*ee*$+B*ee*ee],K*$+Q*ee)}},T=function(f,M,S,R,k){_(f,M,(f+S)/2,(M+R)/2,S,R,k,k)},P=function(f,M,S,R){for(let k=0;k<=420;k++)m(w(f+(M-f)*k/420,S),R)},c=Ml[u]=new Uint8ClampedArray(n*n),h=n*.01,{sin:l,cos:b,abs:v,max:y,PI:g}=Math,w=(f,M)=>[b(f)*M,l(f)*M];if(u==7||u==8)for(let f=0;f<n;f++)for(let M=0;M<n;M++){let S=M/n,R=v(f*2/n-1),k=u==7?(1-x(0,1,S))*(1-x(0,1,y(0,R*1.7-.7))):1-x(0,1,S);c[f*n+M]=Math.floor(k*255)}else if(u==6){for(let f=0;f<85;f++)for(let M=0;M<710;M++){let S=M/710,R=-1.79+S*(5.28+.74*l(f*9.14))+.16*l(f*52),k=43+2.62*l(812.43*f)+1.3*l(49*f)*(1-S)+.42*l(7*R);m(w(R,k),.22+.27*b(f)*b(f),(.19+.68*v(l(f*139)))*(1-.64*S))}for(let f=0;f<69;f++)m(w(f*.07-1.3,44+4.21*l(f*51)),.19+.48*v(b(f)),.77)}else if(u==5){P(.39,2.75,44,1.1),P(3.54,5.89,44,1.1);for(let f=0;f<3;f++){let M=f*2.094;for(let S=0;S<180;S++){let R=S/180;m(w(M+2.97*R,4+32*R),.41+3.71*l(R*g))}}}else if(u==0)_(-26,29,15,5,33,-34,5),_(-27,18,6,1,23,-28,1.55),T(-30,11,-14,34,2),T(-24,23,-38,34,2.8),_(-35,1,4,6,32,32,2.4);else if(u==1)_(-31,29,-7,9,37,-34,4.8),_(-35,10,-11,0,14,-24,2.5),_(-7,29,16,6,38,-12,2.2),T(20,-21,35,-34,1),T(37,-34,31,-19,2);else if(u==2){for(let f=0;f<3;f++){let M=-25+f*18;_(M,30,M+28,-5,M+4,-35,4.1)}_(-35,2,-5,-14,35,0,2),_(-36,16,-2,1,34,12,1.7)}else if(u==3)_(-35,-23,14,-19,36,-1,3),_(36,-1,12,18,-27,34,3.2),_(9,0,-9,-12,-35,-9,3),_(9,0,-5,12,-32,18,3),T(-13,2,-34,3,1.3);else if(u==4)T(0,-36,0,32,2.5),_(0,-36,14,-5,1,11,3),_(-24,15,0,28,24,15,2.6),_(-29,-17,-51,17,1,30,3),_(27,25,51,-7,12,-22,3);else if(u==9){T(-23,-31,23,-31,3),T(-23,31,23,31,3);for(let f=-1;f<=1;f+=2)_(18*f,-28,19*f,-16,0,0,2.8,2),_(0,0,19*f,16,19*f,29,2,2.8);T(-11,23,11,23,2),T(-9,-17,9,-17,3)}else for(let f=-1;f<=1;f+=2)T(0,-36,36*f,0,2),T(0,36,36*f,0,2),T(5*f,-14,5*f,14,2.4),T(14*f,-5,14*f,5,2.4)}let s=r.createImageData(n,n);for(let c=0;c<n*n;c++)s.data[4*c+3]=Ml[u][c];return r.putImageData(s,0,0),r.globalCompositeOperation="source-in",r.fillStyle=e,r.fillRect(0,0,n,n),_l.set(t,a),a}var Ud=["\u4E9A\u7D22","\u6C38\u6069","\u963F\u5361\u4E3D","\u614E","\u52AB","\u827E\u745E\u8389\u5A05","\u674E\u9752","\u8D75\u4FE1","\u6613","\u5B59\u609F\u7A7A"],Rm=["\u8FDE\u65A9","\u65A9\u94A2\u95EA","\u98CE\u5899","\u8E0F\u524D\u65A9","\u72C2\u98CE\u7EDD\u606F\u65A9"],Od=[3,7,9,10,11,0,-1],zd=[[149,739],[318,765],[304,627],[188,531],[70,568],[465,786],[453,636]],Ze="#faf6e0",Ee="#fccd83",wt="#96ead0",vt="#a6b8b5",Na="#ff6638",Ja="#0a1418e0",Lt="#c0a16475",dn="#08121300",Mo="#051014f6",ui=(u,e,t)=>Math.max(e,Math.min(u,t)),Sl=u=>(u%360+540)%360-180,Al=Math.PI/180;function Bd({hero:u,guards:e,ground:t,chests:a,exits:n,loot:r,play:s,clear:c,climate:h,cmd:l,get:b}){let v=document.querySelector("#overlay"),y=v.getContext("2d"),g=new Image,x=new Image;g.src="seal.png",x.onload=()=>{Te=!0},g.onload=()=>{Te=!0};let m=[],w=["\u9A7F\u888B","\u677E\u8102","\u6E21\u53E3\u8D27\u7269","\u5FA1\u53A9\u91D1\u5370","\u5BC6\u672D","\u5317\u5173","\u4E1C\u6E21","\u5B88\u5370\u76D1\u519B"],_=[60,140,120,320,200],T=()=>m.reduce((C,F)=>C+_[F],0),P=()=>m.reduce((C,F)=>_[C]<=_[F]?C:F),f="",M=!0,S=navigator.maxTouchPoints>1||/Android|iPhone|iPad/.test(navigator.userAgent)||matchMedia("(pointer:coarse)").matches||new URLSearchParams(location.search).has("touch"),R=0,k=0,B=-1,K=!1,Q=[],le=[],ee=[-99,-99],$=1,ge=0,ne=1600,q=800,ve=0,ke=0,Te=!0,Qe=120,se,Oe,Me,Ge=0,Pt=()=>parseFloat(getComputedStyle(v).paddingLeft)||0;function St(){Pe(),le=[],Te=!0}function Be(C){f=f===C?"":C,St(),h.saveAs=!1,h.note="",document.pointerLockElement&&document.exitPointerLock()}let pt=C=>C===0?!e[4].hp:C===1?m.includes(3):C===4&&r.has(4),Ce=()=>B<0?-1:B===4?4:B===3&&!r.has(2)?2:e[4].hp?7:m.includes(3)?B===3?6:5:3;function mt(C){return C===3&&e[4].hp?"\u5148\u51FB\u8D25\u5B88\u5370\u76D1\u519B":C>=5&&!m.includes(3)?e[4].hp?"\u5148\u51FB\u8D25\u5B88\u5370\u76D1\u519B":"\u53D6\u56DE\u5FA1\u53A9\u91D1\u5370\u540E\u64A4\u79BB":C===6&&!r.has(2)?"\u4E1C\u6E21\u9700\u8981\u6E21\u724C":C<5&&m.length===3&&_[C]<=_[P()]?"\u80CC\u5305\u5DF2\u6EE1\uFF0C\u73B0\u6709\u7269\u8D44\u4EF7\u503C\u66F4\u9AD8":""}function Bn(C){if(pt(C))return;let F=C===4?4:C===3&&!r.has(2)?2:-1;if(C!==B&&F>=0&&mt(F)){l("note","\u65E0\u6CD5\u66FF\u6362\u66F4\u9AD8\u4EF7\u503C\u7269\u8D44"),Be("");return}B=B===C?-1:C,K=B>=0,Be("")}function pe(C,F,L,D,Y){y.fillStyle=Y,y.fillRect(C,F,L,D)}function rt(C,F,L,D,Y,te){let re=y.createLinearGradient(0,F,0,F+D);re.addColorStop(0,Y),re.addColorStop(1,te),pe(C,F,L,D,re)}function we(C,F,L,D,Y,te=Ze,re="center",be=!1){let ce=F+(re==="center"?D/2:re==="right"?D:0),me=L+1.139*Y;y.font=Y+"px "+(be?'"STXingkai","KaiTi","STKaiti","SimSun",serif':'"Microsoft YaHei","PingFang SC",sans-serif'),y.textAlign=re,y.fillStyle="#000a",y.fillText(C,ce+1,me+1,D),y.fillStyle=te,y.fillText(C,ce,me,D)}let qe=(C,F,L,D,Y=Ze,te=470)=>we(C,F,L,te,D,Y,"left"),ht=(C,F,L,D,Y,te=Ze,re="center")=>we(C,F,L,D,Y,te,re,!0);function yt(C,F,L,D,Y){y.drawImage(wl(C,Y),F-D/2,L-D/2,D,D)}function aa(C,F,L,D,Y=!1){y.save(),y.translate(C+(Y?L:0),F),y.scale(Y?-1:1,1),y.drawImage(wl(7,"#061013db"),0,0,L,D),y.restore()}function Mt(C,F,L,D){y.save(),y.translate(C,F),y.rotate(Math.PI/4),pe(-L/2,-L/2,L,L,D),y.restore()}function Ne(C,F,L,D=7){Mt(C,F,1.6*D,L),Mt(C,F,D,Ja),Mt(C,F,.43*D,L)}function Qi(C,F,L,D){if(x.src||(x.src="goods.png"),!x.naturalWidth)return;let Y=x.naturalWidth/3,te=x.naturalHeight/2;y.drawImage(x,(C%3+.008)*Y,(Math.floor(C/3)+.008)*te,Y*.984,te*.984,F-D/2,L-D/2,D,D)}function Yt(C,F,L,D,Y,te="",re=!1){return le.push({x:C,y:F,w:L,h:D,action:Y,title:te,round:re}),ee[0]>=C&&ee[0]<=C+L&&ee[1]>=F&&ee[1]<=F+D}function na(C,F,L,D,Y,te,re=!1,be=21){let ce=Yt(F,L,D,Y,te,C);pe(F,L,D,Y,re||ce?Ee:"#c8af7a80"),rt(F+1,L+1,D-2,Y-2,re?"#d2aa67":ce?"#38423a":"#132124f0",re?Ee:Ja),we(C,F,L+Y/2-be*.74,D,be,re?"#19120b":Ze)}function pi(C,F,L,D,Y,te,re,be){pe(C-2,F-2,L+4,D+4,"#020a0cd9"),pe(C,F,L,D,"#54352d"),pe(C,F,L*te,D,"#deac77"),pe(C,F,L*Y,D,re);for(let ce=1;ce<be;ce++)pe(C+L*ce/be,F,1,D,"#0005")}let mi=C=>{R=(C+10)%10,k=R?performance.now()+1800:0,Te=!0};function Ao(){let C=450+innerHeight/(2*$),F=900-C,L=q-652,D=C-163,Y="#f1cb86",te="#fff1cf";rt(0,F,ne,162,"#030708bd",dn),aa(-12,F-8,396,128),yt(6,65,F+58,59,Y),ht("\u58F9",41,F+34,48,27,te),ht("\u677E\u6EAA\u524D\u54E8",111,F+24,226,38,te,"left"),qe("\u5FA1\u9A6C\u76D1   /   \u5916\u5C71\u9053",115,F+76,15,Y),we(S?"\u8F7B\u89E6\u9009\u62E9\u884C\u8005    \xB7    \u62D6\u52A8\u8F6C\u8EAB":"\u62D6\u52A8\u65CB\u8F6C\u89D2\u8272     \xB7     \u53F3\u952E\u590D\u4F4D",ne-444,F+36,395,16,Ze,"right"),rt(0,C-317,ne,176,dn,"#050b0ced"),aa(L-42,C-247,353,89),rt(0,C-141,ne,141,Ja,Mo),pe(L,D,1304,1,Lt),Ne(L,D,Y,4),Ne(L+1304,D,Y,4),ht("\u4E9A\u7D22",L,D-69,242,44,te,"left"),pe(L+104,D-43,1,21,Lt),qe("\u75BE\u98CE\u5251\u8C6A",L+123,D-47,19,Y),se.notice>0?we(se.text,L+534,D-47,465,22,Y,"right"):Me<k?(y.globalAlpha=ui((k-Me)/250,0,1),we(Ud[R]+"   \xB7   \u656C\u8BF7\u671F\u5F85",L+534,D-47,465,22,Y,"right"),y.globalAlpha=1):we(S?"\u8F7B\u89E6\u9875\u7B7E\u67E5\u770B":"A    /    D     \u6D4F\u89C8\u884C\u8005",L+652,D-42,350,16,Ze,"right"),Ud.forEach((me,_e)=>{let He=L+101*_e,Ke=C-141,Ka=Yt(He,Ke,94,104,()=>mi(_e),me),gi=Me<k&&_e===R,Fa=gi||!_e?Y:Ka?Ee:"#948c7358",dt=gi?te:Ka?Y:"#a8b5acd1";pe(He,Ke,94,104,Fa);let Gn=_e?1:2;pe(He+Gn,Ke+Gn,94-Gn*2,104-Gn*2,Mo),_e?(rt(He+1,Ke+1,92,74,gi?"#614523b0":"#323e3a71",dn),yt(6,He+47,Ke+38,62,"#cab88530"),ht(me[0],He,Ke+18,94,32,dt),yt(9,He+82,Ke+13,15,Fa)):(g.naturalWidth&&y.drawImage(g,He+2,Ke+2,90,73),rt(He+2,Ke+39,90,37,dn,"#24190fb0"),rt(He+2,Ke+66,90,36,"#5c391b2a","#795324ed"),Ne(He+47,Ke-2,Y)),we(me,He,Ke+73,94,17,_e?dt:te)});let re=L+1042,be=C-132,ce=Yt(re,be,262,65,()=>l("start"),"\u8FDB\u5165\u677E\u6EAA");pe(re-4,be-4,270,73,Lt),pe(re-3,be-3,268,71,Mo),rt(re,be,262,65,ce?te:Y,ce?Y:"#ce9d52"),Ne(re+21,be+32,Ja,5),Ne(re+241,be+32,Ja,5),ht("\u8FDB\u5165\u677E\u6EAA",re,be+7,262,31,Mo),we(S?"\u8F7B\u89E6\u51FA\u53D1":"ENTER   \u51FA\u53D1       ESC   \u9000\u51FA",re,be+77,262,15)}function Jr(){let C=f==="pack",F=r.has(2);if(pe(0,-500,ne,1900,"#030809bf"),pe(q-461,76,922,707,"#0a1517f9"),rt(q-461,76,922,166,"#223130e6",dn),pe(q-461,76,922,2,Ee),pe(q-461,781,922,1,Lt),na("\u968F\u8EAB\u884C\u56CA   B",q-438,101,187,70,()=>{C||Be("pack")},C,24),na("\u524D\u54E8\u4EFB\u52A1   J",q-241,101,187,70,()=>{C&&Be("job")},!C,24),we(C?"\u5DF2\u643A\u5E26   "+m.length+" / 3     \xB7     \u4EF7\u503C   "+T():"\u593A\u5370    /    "+Oe,q+49,116,355,24,Ee,"right"),C){pe(q-413,215,826,1,Lt);for(let L=0;L<3;L++){let D=q+278*(L-1),Y=m[L],te=Y===3?Ee:Y===2?wt:Ze,re=Y!=null;if(pe(D-129,256,258,330,re?Ee:"#6e948c54"),pe(D-128,257,256,328,"#0b1617"),rt(D-126,259,252,231,re?"#45462e9e":"#1e313066",dn),qe("0"+(L+1),D-106,270,18,re?Ee:vt),!re){Mt(D,395,60,Lt),Mt(D,395,58,Ja),Ne(D,395,Lt,6),we("\u7A7A \u4F4D",D-120,484,240,20,vt);continue}yt(6,D,370,209,te+"19"),Qi(Y,D,367,169),we(w[Y],D-122,456,244,26,te),pe(D-85,510,170,1,Lt),Ne(D,510,Ee,4),we("\u4EF7\u503C   "+_[Y],D-125,526,250,20,te)}F&&Qi(5,q-213,623,60),we(m.length?m.includes(3)?"\u5DF2\u83B7\u5FA1\u53A9\u91D1\u5370\uFF0C\u53EF\u524D\u5F80\u5317\u5173\u64A4\u79BB":F?"\u5DF2\u53D6\u5F97\u4E1C\u6E21\u6E21\u724C":"\u641C\u53D6\u7269\u8D44\u53EF\u56DE\u590D\u6C14\u8840":"\u5C1A\u672A\u641C\u53D6\u7269\u8D44",q-400,607,800,20,wt),pe(q-413,669,826,1,Lt),we("\u884C\u56CA\u88C5\u6EE1\u540E\uFF0C\u4EF7\u503C\u66F4\u9AD8\u7684\u65B0\u7269\u8D44\u4F1A\u66FF\u6362\u4EF7\u503C\u6700\u4F4E\u7684\u4E00\u4EF6\u3002",q-420,705,840,19,vt)}else{let L=["\u51FB\u8D25\u6821\u573A\u76D1\u519B\uFF0C\u89E3\u9664\u91D1\u5370\u5C01\u9501","\u51FB\u8D25\u76D1\u519B\u540E\uFF0C\u641C\u53D6\u56DB\u53F7\u7BB1\u7684\u5FA1\u53A9\u91D1\u5370","\u643A\u5FA1\u53A9\u91D1\u5370\u51FA\u5317\u5173\uFF0C\u5B88\u4F4F 4 \u79D2",F?"\u643A\u5FA1\u53A9\u91D1\u5370\u548C\u6E21\u724C\u64A4\u79BB\uFF0C\u5B88\u4F4F 2 \u79D2":"\u4ECE\u4E1C\u6EAA\u4E09\u53F7\u7BB1\u53D6\u6E21\u724C\uFF0C\u518D\u643A\u91D1\u5370\u6E21\u6CB3","\u641C\u53D6\u5317\u5854\u9644\u8FD1\u4E94\u53F7\u7BB1\u7684\u5BC6\u672D"];["\u65A9\u5C06","\u593A\u5370","\u5317\u5173","\u4E1C\u6E21","\u5BC6\u672D"].forEach((D,Y)=>{let te=224+87*Y,re=pt(Y),be=B===Y;be&&rt(q-413,te-3,826,85,"#634b2069",dn),pe(q-413,te-4,826,1,Lt),Ne(q-390,te+37,re?wt:be?Ee:vt,10),ht(D,q-354,te+11,119,29,re?wt:Ze,"left"),Y&&Qi(Y===4?4:Y===3?5:3,q-249,te+38,56),qe(L[Y],q-203,te+21,20,re?wt:Ze,442),re?we(Y===4&&!m.includes(4)?"\u5DF2\u641C\u53D6":"\u5DF2\u5B8C\u6210",q+247,te+20,164,21,wt):na(be?"\u53D6\u6D88\u8FFD\u8E2A":"\u8FFD\u8E2A",q+247,te+11,164,65,()=>Bn(Y),be)}),pe(q-413,655,826,1,Lt),qe(B<0?"\u9009\u62E9\u4E00\u9879\u76EE\u6807\u540E\uFF0C\u5730\u9762\u4F1A\u663E\u793A\u884C\u8FDB\u65B9\u5411\u3002":"\u518D\u6B21\u70B9\u51FB\u53EF\u53D6\u6D88\u8FFD\u8E2A\uFF0C\u7F3A\u5C11\u51ED\u8BC1\u65F6\u5148\u6307\u5411\u83B7\u53D6\u5730\u70B9\u3002",q-407,708,19,vt),B>=0&&na("\u5730\u9762\u8DEF\u5F15   "+(K?"\u5F00":"\u5173"),q+211,689,204,67,()=>{K=!K})}}function Eo(){pe(0,-500,ne,1900,"#05090ae3");let C=q-471,F=102,L=ce=>C+(ce+72)*3.7,D=ce=>F+(192-ce)*3.7;ht("\u677E\u6EAA\u524D\u54E8",C,29,176,38,Ze,"left"),pe(C,98,942,1,Ee),pe(C,817,942,1,Ee),qe("\u4E0A\u5317\u4E0B\u5357     \xB7     \u8303\u56F4  144 \xD7 192 m",C+608,50,17,vt),pe(C,F,533,711,"#192a2d");for(let ce=0;ce<24;ce++)for(let me=0;me<24;me++){let _e=t((6*me-69)*1.2,(ce*8+4)*1.2)/1.2;_e>1&&pe(C+me*22.2,F+(23-ce)*29.6,22.7,30,"rgba(156,150,79,"+_e*.031+")")}for(let ce=0;ce<=6;ce++)pe(C+ce*88.8,F,1,711,"#ffffff0e");for(let ce=0;ce<=8;ce++)pe(C,F+ce*88.8,533,1,"#ffffff0e");function Y(ce,me,_e){y.strokeStyle=_e,y.lineWidth=me,y.beginPath();for(let[He,Ke]of ce)y.lineTo(L(He),D(Ke));y.stroke()}Y(Array.from({length:38},(ce,me)=>[34+2.7*Math.sin((39+me*3)*.075),39+me*3]),24,"#215c66");for(let ce of[[[0,2],[0,190]],[[0,27],[-23,42],[-44,60],[-45,96],[-43,124],[-28,147],[0,167]],[[0,27],[24,52],[47,52],[48,96],[49,133],[22,133],[0,167]],[[-45,96],[48,96]],[[49,133],[66,133]],[[-28,147],[13,147]]])Y(ce,6,"#8f8a6e");for(let ce of[52,96,133])Y([[27,ce],[41,ce]],12,"#bf9e6b");for(let ce of[-1,1])for(let me of[-1,1])Y([[6*me,96+19*ce],[20*me,96+19*ce],[20*me,96+ce*4]],6,Na);n.forEach((ce,me)=>Ne(L(ce.x/1.2),D(ce.z/1.2),!me||r.has(2)?wt:vt,11)),e.slice(5,7).map(ce=>[ce.x/1.2,ce.z/1.2]).forEach(([ce,me],_e)=>{if(e[5+_e]?.hp){for(let He=-28;He<=28;He+=3){let Ke=(se.faces[_e]+He)*Al;Y([[ce,me],[ce+20*Math.sin(Ke),me+20*Math.cos(Ke)]],2.5,"#ff401255")}pe(L(ce)-5,D(me)-5,10,10,Na)}}),Y(Q,2.5,Ze),a.forEach((ce,me)=>{let _e=L(ce.x/1.2),He=D(ce.z/1.2);Mt(_e,He,20,Ja),we(me+1,_e-16,He-12,32,16,r.has(me)?vt:Ee)}),qe("\u5317\u5173",C+285,F+24,16,wt),qe("\u4E1C\u6E21",C+447,F+231,16,r.has(2)?wt:vt),qe("\u677E\u810A",C+42,F+310,17),qe("\u519B\u8425",C+190,F+302,17),qe("\u6EAA\u9053",C+443,F+290,17);let te=u.x/1.2,re=u.z/1.2;Ne(L(te),D(re),Ze,10),Y([[te,re],[te+6.48*Math.sin(se.yaw),re+6.48*Math.cos(se.yaw)]],4,Ze);let be=C+586;qe("\u643A\u5E26\u7269\u8D44     "+m.length+" / 3       \u4EF7\u503C "+T(),be,107,21),_.forEach((ce,me)=>{let _e=166+40*me;qe(me+1+"    "+w[me],be,_e,18,r.has(me)?vt:Ee),qe(ce,be+170,_e,18),qe(m.includes(me)?"\u643A\u5E26\u4E2D":r.has(me)?"\u5DF2\u820D\u5F03":"\u672A\u641C\u53D6",be+270,_e,16,m.includes(me)?wt:vt)}),qe("\u641C\u53D6\u7269\u8D44\u56DE\u590D 25 \u6C14\u8840\uFF0C\u91D1\u5370\u5728 4 \u53F7\u7BB1\u3002",be,374,16,vt),pe(be,425,355,1,vt),qe("\u5317\u5173     4 \u79D2     \u643A\u5E26\u5FA1\u53A9\u91D1\u5370",be,448,19,wt),qe("\u4E1C\u6E21     2 \u79D2     "+(r.has(2)?"\u5DF2\u53D6\u5F97\u6E21\u724C":"\u9700\u5148\u641C\u53D6 3 \u53F7\u8D27\u7269"),be,493,19,r.has(2)?wt:Ee),qe("\u7EA2\u6247\u533A\u4E3A\u5854\u54E8\u89C6\u91CE\uFF0C\u8B66\u6212\u6EE1\u683C\u4F1A\u62DB\u6765\u652F\u63F4\u3002",be,566,16,Na),qe("\u8DF3\u4E0A\u5854\u53F0\u51FB\u8D25\u5178\u7C3F\uFF0C\u53EF\u89E3\u9664\u8BE5\u5854\u8B66\u6212\u3002",be,601,16),qe("\u767D\u7EBF\u8BB0\u5F55\u884C\u8D70\u8F68\u8FF9\uFF0C\u767D\u6807\u77ED\u7EBF\u6307\u5411\u955C\u5934\u524D\u65B9\u3002",be,667,16,vt),qe("\u5269\u4F59  "+Oe+"     \u770B\u56FE\u65F6\u6682\u505C\u8BA1\u65F6",be,736,19),we(h.summary+"          Tab   /   M      \u6536\u8D77\u5730\u56FE",0,840,ne,17,Ee)}function Kr(){let C=ne-444,F=h.modes;pe(C-4,25,426,854,"#0507077d"),pe(C,29,418,846,"#091618f3"),pe(C,29,418,2,Ee),pe(C,873,418,1,Lt),ht("\u6EAA\u5C71\u6C14\u8C61",C+21,37,201,32,Ze,"left"),we("\u5B9E\u65F6\u9884\u89C8   \xB7   \u8BA1\u65F6\u6682\u505C",C+164,55,166,14,vt);let L=[[337,47,60,33],[242,97,154,34],[242,277,154,34],[242,499,154,34],[22,790,108,41],[139,790,108,41],[256,790,140,41]];["\u5173\u95ED","F7    "+(h.mode?"\u56FA\u5B9A\u65F6\u523B":"\u663C\u591C\u6D41\u8F6C"),"F8    "+F[1],"F9    "+F[2],h.saveAs?"\u53D6\u6D88\u4FDD\u5B58":"\u4FDD\u5B58\u5230","\u91CD\u65B0\u8F7D\u5165","\u6062\u590D\u9ED8\u8BA4"].forEach((D,Y)=>{let[te,re,be,ce]=L[Y],me=Yt(C+te,re,be,ce,()=>Y?h.button(Y):Be(""),D),_e=[!1,!h.mode,!h.weather,h.wind!==2,h.saveAs][Y];Y>0&&Y<=3&&(pe(C+22,re-11,374,1,Lt),Ne(C+29,re+ce/2,Ee,4),qe(["\u65F6\u8FB0\u4E0E\u5149\u7167","\u6C14\u5019\u4E0E\u5730\u8868","\u98CE\u5411\u4E0E\u6EAA\u6D41"][Y-1],C+46,re+3,18,Ee)),pe(C+te,re,be,ce,me?"#39463a":_e?"#133935":"#182728"),pe(C+te,re+ce-1,be,1,me?Ee:Lt),we(D,C+te,re+ce/2-12,be,16,_e?wt:me?Ee:Ze)}),Yi.forEach(({name:D,min:Y,max:te,y:re},be)=>{let ce=h.v[be],me=Yt(C+110,re-20,208,40,"slider"+be,D),_e=me?Ee:wt,He=195*ui((ce-Y)/(te-Y),0,1);me&&pe(C+12,re-20,394,40,"#5e7d6e22"),qe(D,C+23,re-13,17),pe(C+116,re-3,195,6,"#34494a"),pe(C+116,re-3,He,6,_e),pe(C+116+He-(me?7:5.5),re-(me?12:9.5),me?14:11,me?24:19,_e),we(Dd(be,ce),C+315,re-12,80,16,_e,"right")}),pe(C+22,708,374,1,Lt),qe(h.saveAs?"\u8BF7\u9009\u62E9\u4FDD\u5B58\u4F4D\u7F6E   \xB7   \u5DF2\u6709\u9884\u8BBE\u5C06\u88AB\u8986\u76D6":"\u672C\u673A\u9884\u8BBE   \xB7   \u70B9\u7F16\u53F7\u5207\u6362",C+22,711,15,h.saveAs?Ee:vt);for(let D=0;D<6;D++){let Y=C+22+D*63,te=D===h.slot,re=h.saved[D],be=Yt(Y,739,58,37,()=>h.select(D),"\u9884\u8BBE "+Ki(D+1))?Ze:te||h.saveAs?Ee:re?wt:vt;pe(Y,739,58,37,te?"#473a24":"#17292b"),pe(Y,774,58,2,te?be:Lt),we(Ki(D+1),Y,744,re?45:58,17,be),re&&Ne(Y+44,757,be,3.4)}we(h.note&&Me<h.until?h.note:"\u62D6\u52A8\u8C03\u8282    \xB7    \u6EDA\u8F6E\u5FAE\u8C03    \xB7    F2 / Esc \u6536\u8D77",C,839,418,15,vt)}function To(){let C=!se.finish;pe(0,-500,ne,1900,"#04080ccc"),yt(6,q,369,446,"#c9ad6b2b"),yt(5,q,148,58,Ee),we("\u677E \u6EAA \u524D \u54E8     /     01",0,196,ne,20,Ee),ht(C?"\u6682\u65F6\u4F11\u6574":se.ending,0,255,ne,46,C?Ze:se.won?wt:Na),we("\u643A\u5E26   "+(m.length?m.map(F=>w[F]).join("   \xB7   "):"\u7A7A"),0,377,ne,19),we((C?"\u5F53\u524D\u4EF7\u503C  "+T():"\u6210\u529F\u5E26\u51FA  "+(se.won?T():0))+"       \u8DEF\u7A0B  "+Math.round(se.metres)+" m       \u7528\u65F6  "+Math.round(se.elapsed)+" \u79D2       \u6700\u9AD8\u8B66\u6212  "+Math.round(se.peak)+"%",0,442,ne,21),C&&(we(h.summary,0,506,ne,17),S&&Yt(q-380,480,760,87,()=>Be("env"),"\u6C14\u8C61")),["\u7EE7\u7EED   Esc","\u91CD\u5F00   R","\u6362\u89D2\u8272   C","\u9000\u51FA   Q"].forEach((F,L)=>{(L||C)&&na(F,q-412+L*211,590,192,72,()=>L?l(["","reset","hall","exit"][L]):Be(""),L===1)})}function Ro(){let C=ne-ke-73,F="#fff1cf";["\u6682\u505C","\u8131\u56F0","GM"].forEach((te,re)=>{let be=142+re*111,ce=re===1?()=>l("recover"):()=>Be(re?"gm":"pause"),me=Yt(C-53,be-53,106,106,ce,te,!0);if(y.save(),y.translate(C,be),y.fillStyle=me?"#394541ec":"#09161bc9",y.strokeStyle="#ebca8baf",y.lineWidth=2,y.beginPath(),y.arc(0,0,45,0,Math.PI*2),y.fill(),y.stroke(),Ne(0,-45,Ee,4),!re)for(let _e of[-11,4])pe(_e,-24,7,23,F);re===1&&(y.beginPath(),y.lineWidth=4,y.strokeStyle=F,y.arc(0,-13,12,-3.05,1.85),y.stroke(),y.fillStyle=F,y.fill(new Path2D("M-19 -18L-12 -7L-4 -18Z"))),we(te,-45,re===2?-21:1,90,re===2?26:20,re===2?Ee:F),y.restore()});let L=Math.max(423+ve,Math.min(q-25,ne-ke-700)),D=ne-ve-ke<1340?437:826,Y=D<500?ve+198:L;rt(Y-174,D-42,348,84,"#142524cf","#060e13cc");for(let te of[-42,41])pe(Y-174,D+te,348,1,"#e6bd7488");["\u5730\u56FE","\u80CC\u5305","\u4EFB\u52A1"].forEach((te,re)=>{let be=Y+(re-1)*116;Yt(be-58,D-51,116,102,()=>Be(["map","pack","job"][re]),te),re&&pe(be-58,D-23,1,46,"#e9c88b77"),y.save(),y.translate(be-27,D),y.strokeStyle=Ee,y.lineWidth=2.3,y.lineJoin="round",y.stroke(new Path2D(["M-16 -12L-5 -16L5 -11L16 -15V12L5 16L-5 11L-16 15ZM-5 -16V11M5 -11V16","M-14 15V-6Q-14 -12 -7 -12H7Q14 -12 14 -6V15ZM-6 -12V-17H6V-12M-9 3H9V11H-9Z","M-12 -16H12V16H-12ZM-6 -8H6M-6 -1H6M-6 6H2"][re])),y.restore(),we(te,be-7,D-17,62,23)})}function Io(){let C=q-434;rt(C,108,868,684,"#152627fb","#060f12fb");for(let F of[108,791])pe(C,F,868,2,"#d6ad68");ht("\u677E\u6EAA  \xB7  \u8C03\u8BD5",C+44,143,300,35,Ee),we(se.res+"     "+se.fps+" FPS   \xB7   \u6682\u505C\u4E2D",C+367,157,451,20,Ze,"right"),[["god","\u89D2\u8272\u65E0\u654C"],["instant","\u6280\u80FD\u65E0\u51B7\u5374"],["freeze","\u51BB\u7ED3\u654C\u4EBA"],["calm","\u505C\u6B62\u98CE\u573A"],["noFX","\u9690\u85CF\u6218\u6597\u7279\u6548"],["monitor","\u663E\u793A\u5E27\u7387"]].forEach(([F,L],D)=>{let Y=se.gm[F];na(L+"    "+(Y?"\u5F00":"\u5173"),C+46+D%2*398,232+Math.floor(D/2)*101,378,82,()=>l("debug",F),Y,24)}),na("\u6C14\u8C61\u4E0E\u73AF\u5883\u53C2\u6570",C+46,555,378,84,()=>Be("env"),!1,24),na("\u5207\u6362\u89C2\u5BDF\u89C6\u89D2",C+444,555,378,84,()=>{Be(""),l("observe",1)},!1,24),na("\u6062\u590D\u8C03\u8BD5\u9ED8\u8BA4\u503C",C+46,677,378,74,()=>l("debug","reset")),na("\u7EE7\u7EED\u6E38\u620F",C+444,677,378,74,()=>Be(""),!0,24)}function Co(){let C=se.hp>36?wt:Na;if(S){Ro();let F=198+ve,L=694;yt(6,F,L,255,"#d1bd94b0"),Mt(F,L,136,"#02060742"),Yt(F-172,L-172,344,344,"stick","\u6447\u6746",!0),F+=87*se.stick.x,L-=87*se.stick.z,yt(6,F,L,91,Ze),Ne(F,L,Ee,23),we(se.stick.length()>.79?"\u75BE\u8DD1":"\u79FB\u52A8",134+ve,821,128,20),ht("\u4E9A\u7D22",51+ve,196,158,26,Ze,"left"),we(se.hp+" / 120",183+ve,205,148,19,Ze,"right"),pi(51+ve,246,280,9,se.hp/120,Qe/120,C,6)}else{aa(-15,722,488,190),aa(ne-512,731,524,178,!0);let F=Math.min(239,ne*.203);yt(6,78,810,84,"#dcb877bf"),yt(5,78,810,53,Ze),ht("\u4E9A\u7D22",132,760,174,28,Ze,"left"),we(se.hp+"  /  120",132,775,F,15,Ze,"right"),pi(132,805,F,8,se.hp/120,Qe/120,C,6),Ne(129,809,Ee,3.7),Ne(134+F,809,Ee,3.7);for(let L=0;L<2;L++)pe(132+(F+5)*L*.5,820,(F-5)*.5,3,L<se.charge?Ee:"#f2d19647");se.elapsed<22&&qe("\u7A7A\u683C  \u8DF3\u8DC3    \xB7    Shift  \u75BE\u8DD1    \xB7    E  \u4EA4\u4E92",132,836,14)}for(let F=0;F<(S?7:5);F++){let L=S?ne-ke-zd[F][0]:ne-77-(4-F)*83,D=S?zd[F][1]:802,Y=F?56:83,te=Od[F],re=F>0&&F<5?se.cool[te]:0,be=se.lock&&(se.action===te||!F&&se.action<7||F===1&&se.action===8),ce=F===1&&se.charge===2||F===4&&se.airborne||F===6&&(se.door||se.near>=0),me=re>0||F===4&&!se.airborne,_e=me?vt:ce||be?wt:Ee,He=F===5?"\u8DF3\u8DC3":F===6?se.door?"\u5F00\u5173\u95E8":"\u957F\u6309\u4EA4\u4E92":F===1&&se.charge===2?"\u65CB\u98CE":Rm[F];if(S){let Ke=F?62:88;Yt(L-Ke,D-Ke,Ke*2,Ke*2,"skill"+F,He,!0),Mt(L,D,Y*1.39,"#060e0fae"),yt(6,L,D,Y*2.19,_e),re>0?we(re.toFixed(1),L-Y,D-18,Y*2,24):F<5?yt(F,L,D,F?62:92,me?vt:Ze):ht(F===5?"\u8DC3":se.door?"\u95E8":se.near>=5?"\u64A4":"\u53D6",L-Y,D-25,Y*2,34,_e),F&&we(He,L-77,D+47,154,17)}else yt(6,L,D,be?74:67,_e),Mt(L,D,40,"#050b0bde"),re>0?(we(re.toFixed(1),L-31,D-14,62,18),pe(L-19,D+19,38*(1-re/[1,1.05,4.8,1.55,5][F]),2,Ee)):yt(F,L,D,41,me?vt:ce||be?wt:Ze),we(["\u5DE6\u952E","Q","\u53F3\u952E","F","R"][F],L-39,D-62,78,15,_e),(ce||be)&&Ne(L,D+31,_e,3.7),we(He,L-43,D+38,86,15,me?vt:Ze)}}function ko(){if(se.observer){we(h.summary,0,847,ne,17,Ee),we("F3   "+vl[se.observer]+"     /     Esc   \u56DE\u5230\u89D2\u8272     \xB7     \u8BA1\u65F6\u6682\u505C",0,806,ne,19),S&&na("\u8FD4\u56DE",ne-135-ke,26,104,69,()=>l("observe",0));return}rt(0,-ge/$,ne,102,"#05080a87",dn),aa(-10,-16,403,194),aa(ne-254,-10,260,116,!0),yt(6,57+ve,51,49,Ee),ht("\u58F9",37+ve,31,40,22),ht("\u677E\u6EAA\u524D\u54E8",94+ve,23,194,32,Ze,"left"),pe(40+ve,83,206,1,Lt),Ne(40+ve,83,Ee,3.7);for(let D=0;D<3;D++)Mt(49+ve+D*20,106,10,D<m.length?Ee:Lt),Mt(49+ve+D*20,106,7,D<m.length?Ee:Ja);qe("\u7269\u8D44  "+m.length+"/3    \xB7    "+T()+(r.has(2)?"    \u6E21\u724C":""),110+ve,93,16),yt(9,ne-155-ke,49,32,se.elapsed<325?Ee:Na),we(Oe.replaceAll(" ",""),ne-145-ke,23,114,29,se.elapsed<325?Ze:Na),Yt(ne-195-ke,13,190,70,()=>Be("env"),"\u6C14\u8C61"),!S&&se.elapsed<35&&we("B \u80CC\u5305    J \u4EFB\u52A1    G \u8DEF\u5F15    Tab \u5730\u56FE    F4 GM   F10 \u89E6\u63A7",ne-478,74,436,14,Ze,"right");let C=se.yaw/Al;for(let D=-10;D<=10;D++){let Y=Math.round(C/5)+D,te=Sl(Y*5-C),re=Y%3?3:7;y.globalAlpha=ui((51-Math.abs(te))/27,0,1),pe(q+te*4.65,58-re,1,re,"#ffeabfab")}yl.forEach((D,Y)=>{let te=Sl(45*Y-C);Math.abs(te)>52||(y.globalAlpha=ui((52-Math.abs(te))/15,0,1),we(D,q+te*4.65-45,17,90,18,Y?Ze:Ee))}),y.globalAlpha=1,Ne(q,63,Ee,4);let F=Ce();if(F>=0){let D=F===7?e[4].pos:F<5?a[F]:n[F-5],Y=Sl(Math.atan2(D.x-u.x,D.z-u.z)/Al-C),te=Math.hypot(D.x-u.x,D.z-u.z),re={7:"\u51FB\u8D25\u76D1\u519B",3:"\u53D6\u56DE\u91D1\u5370",4:"\u641C\u53D6\u5BC6\u672D",2:"\u53D6\u5F97\u6E21\u724C",5:"\u5317\u5173\u64A4\u79BB",6:"\u4E1C\u6E21\u64A4\u79BB"}[F];if(Ne(49+ve,141,Ee,6),qe(re+"     "+Math.ceil(te)+" m",72+ve,127,17,Ee),Ne(q+ui(Y,-68,68)*4.65,65,Ee,5),te<27&&se.near!==F){let be=se.project(D.x,D.y+(F>=5?4.3:2.14),D.z);if(be&&be.x>.06&&be.x<.94&&be.y>.12&&be.y<.84){let ce=be.x*ne,me=(be.y*innerHeight-ge)/$;Ne(ce,me,Ee),we(w[F]+"   "+Math.ceil(te)+" m",ce-100,me-42,200,16,Ee)}}if(K&&te>2.1)for(let be=1;be<=6;be++){let ce=1.15+be*.83;if(ce>=te)break;let me=u.x+(D.x-u.x)*ce/te,_e=u.z+(D.z-u.z)*ce/te,He=Math.max(t(me,_e),-3.36)+.1,Ke=se.project(me,He,_e),Ka=se.project(me+(D.x-u.x)*.35/te,He,_e+(D.z-u.z)*.35/te);!Ke||!Ka||Ke.y>.85||(y.save(),y.translate(Ke.x*ne,(Ke.y*innerHeight-ge)/$),y.rotate(Math.atan2((Ka.y-Ke.y)*innerHeight,(Ka.x-Ke.x)*innerWidth)),y.globalAlpha=.45+.42*Math.cos(be*1.1-Me*.005),y.lineWidth=3,y.strokeStyle=Ee,y.beginPath(),y.moveTo(-6,-10),y.lineTo(2,0),y.lineTo(-6,10),y.stroke(),y.restore())}}Co();let L=e[4];if(L.hp>0&&(L.memory||L.order)&&u.distanceTo(L.pos)<20){let D=Math.min(446,ne*.36);rt(q-D*.65,121,D*1.3,71,"#050808ba",dn),we("\u5FA1 \u9A6C \u76D1 \u519B   \xB7   "+(L.hp*2<=L.max?"\u7834\u9635":"\u5B88\u5370"),q-D/2,124,D,22),pi(q-D/2,161,D,7,L.hp/L.max,L.hp/L.max,Na,8),L.order&&(pe(q-145,179,290,39,Ja),we(L.wrath?"\u4E09\u91CD\u843D\u5370    \u8FDC\u79BB\u843D\u5370":"\u9707\u5730    \u8DF3\u8DC3\u8EB2\u907F",q-145,182,290,21,Ee),pe(q-145,217,290*ui(1-L.order.t/1.13,0,1),3,Na))}if(se.alarm>0&&(we((se.seen?"\u54E8\u5854\u8B66\u6212":"\u8B66\u6212\u4E0B\u964D")+"    "+Math.ceil(se.alarm)+"%",q-160,86,320,16,se.seen?Na:Ze),pe(q-87,117,174,3,Ja),pe(q-87,117,se.alarm*1.74,3,Na)),se.door||se.near>=0){let D=se.near,Y=se.door?"":mt(D);if(pe(q-193,673,386,54,"#050c0ce3"),Ne(q-193,700,Ee,4),Ne(q+193,700,Ee,4),Y)we(Y,q-191,685,382,18,Ee);else{let te=se.door?(se.door.open?"\u5173\u95E8":"\u5F00\u95E8")+"  \xB7  "+se.door.name:"\u957F\u6309   "+w[D]+(D>=5?"\u64A4\u79BB":"   "+_[D]+(m.length<3?"":"    \u66FF\u6362"+w[P()]));pe(q-147,688,30,27,"#252923"),we(S?se.door?"\u95E8":"\u53D6":"E",q-147,688,30,17,Ee),we(te,q-116,684,278,18)}pe(q-192,726,384,1,Lt),pe(q-192,725,384*se.hold,3,D<5?Ee:wt),S||Yt(q-193,673,386,54,"skill6","\u4EA4\u4E92")}else se.notice>0&&we(se.text,0,705,ne,18,Ee)}function $i(C=!1){if(Me=performance.now(),se=b(),se.finish&&f!=="end"&&(Te=!0,f="end",St()),!C&&!Te&&(f&&f!=="env"&&f!=="hall"||Me-Ge<(f?32:15)))return;let F=Math.min(devicePixelRatio||1,2),L=innerHeight,D=innerWidth;if((v.width!==Math.round(D*F)||v.height!==Math.round(L*F))&&(v.width=Math.round(D*F),v.height=Math.round(L*F)),$=Math.min(L/900,D/(f==="hall"?1420:1120)),ge=(L-900*$)/2,ne=D/$,q=ne/2,C||Te){let te=getComputedStyle(document.documentElement);ve=(parseFloat(te.getPropertyValue("--left"))||0)/$,ke=(parseFloat(te.getPropertyValue("--right"))||0)/$}le=[],y.setTransform(F*$,0,0,F*$,0,F*ge),y.clearRect(-1,-ge/$-1,ne+2,L/$+2);let Y=Math.ceil(Math.max(0,360-se.elapsed));Oe=vo(Y),Qe=Math.max(se.hp,Qe-Math.min(50,Me-Ge)*.026),Ge=Me,Te=!1,f==="hall"?Ao():f==="gm"?Io():f==="env"?Kr():f==="pause"||f==="end"?To():f?(f==="map"?Eo():Jr(),na("\u6536\u8D77",ne-135-ke,26,104,69,()=>Be(""))):M&&(ko(),se.gm.monitor&&we(se.res+"  \xB7  "+se.fps+" FPS",q-160,97,320,20,wt))}let jn=new Map;function Yr(C){return[C.clientX/$,(C.clientY-ge)/$]}function Nt(C){let F=C.pointerId,L=jn.get(F);L&&(jn.delete(F),L.type==="stick"&&l("move",[0,0]),L.type==="skill6"&&l("use",!1),(L.type==="skill0"||L.type==="mouse")&&(l("sword",!1),L.type==="mouse"&&L.travel<6&&C.type==="pointerup"&&Me-L.at<180&&l("act",L.bt===2?9:3)))}function Pe(){jn.clear(),c(),Te=!0}function er(C,F=!1){let[L,D]=ee=Yr(C),Y=C.pointerId;if(F){C.pointerType==="touch"&&(!S||!M)&&(S=M=!0,$i(!0)),v.setPointerCapture(Y);let ce=le.find(_e=>_e.round?Math.hypot(L-_e.x-_e.w/2,D-_e.y-_e.h/2)<_e.w/2:L>=_e.x&&L<=_e.x+_e.w&&D>=_e.y&&D<=_e.y+_e.h);if(Te=!0,typeof ce?.action=="function"){ce.action(),$i(!0);return}if(f==="hall"&&C.button===2){l("spin",null);return}let me=ce?.action||(f==="hall"?"spin":f?"":S?"pan":"mouse");if(!me)return;jn.set(Y,{type:me,x:L,y:D,travel:0,bt:C.button,at:performance.now()}),me==="skill6"?l("use",!0):me==="skill0"?(l("act",3),l("sword",!0)):me.startsWith("skill")&&l("act",Od[+me.slice(5)]),me==="mouse"&&C.button===0&&l("sword",!0)}let te=jn.get(Y);if(!te){f&&(Te=!0);return}let re=L-te.x,be=D-te.y;if(te.x=L,te.y=D,te.travel+=Math.abs(re)+Math.abs(be),te.type==="stick"){let ce=L-198-ve,me=694-D,_e=Math.max(102,Math.hypot(ce,me));l("move",[ce/_e,me/_e])}if(te.type==="spin"&&l("spin",-re*.007),(te.type==="pan"||te.type==="mouse"&&te.travel>2)&&(te.type==="mouse"&&l("sword",!1),l("pan",[re,be])),te.type.startsWith("slider")){let ce=+te.type.slice(6),me=Yi[ce];h.set(ce,me.min+ui((L-ne+328)/195,0,1)*(me.max-me.min)),Te=!0}}v.onpointerdown=C=>er(C,!0),v.onpointermove=C=>er(C),v.onpointerup=v.onpointercancel=v.onlostpointercapture=Nt,v.oncontextmenu=C=>C.preventDefault(),v.onwheel=C=>{if(C.preventDefault(),!f)l("zoom",C.deltaY);else if(f==="env"){let[F,L]=Yr(C),D=Yi.findIndex(Y=>Math.abs(L-Y.y)<20);D>=0&&F>ne-425&&F<ne-45&&h.set(D,h.v[D]-Math.sign(C.deltaY)*Yi[D].step)}},window.addEventListener("resize",()=>Te=!0);function fn(C){if(Te=!0,C==="F10")return S=navigator.maxTouchPoints>1&&/Android|iPhone|iPad/.test(navigator.userAgent)||!S,M=!0,Pe(),!0;if(f==="hall")return/^Digit/.test(C)&&mi((+C.slice(-1)+9)%10),["KeyD","ArrowRight"].includes(C)&&mi(R+1),["KeyA","ArrowLeft"].includes(C)&&mi(R-1),C==="Enter"&&l("start"),C==="Escape"&&l("exit"),!0;if(f==="pause"||f==="end")return C==="Escape"&&f==="pause"&&Be(""),C==="KeyC"&&l("hall"),(C==="KeyR"||C==="Enter"&&f==="end")&&l("reset"),C==="KeyQ"&&l("exit"),C==="F2"&&f==="pause"&&Be("env"),!0;if(C==="Escape")return!f&&b().observer?l("observe",0):Be(f?"":"pause"),!0;if(C==="F2")return Be("env"),!0;if(C==="F4")return Be("gm"),!0;if(f==="gm")return!0;if(["F7","F8","F9"].includes(C))return h.cycle(+C.slice(1)-7),l("note",h.modes.join("   \xB7   ")),!0;if(f==="env")return!0;if(C==="F1")return M=S||!M,!0;if(C==="F3")return Be(""),l("observe",(b().observer+1)%vl.length),!0;let F={KeyB:"pack",KeyJ:"job",KeyM:"map",Tab:"map"}[C];return F?(Be(F),!0):C==="KeyG"?(B>=0&&(K=!K),l("note",B<0?"\u8BF7\u5728\u4EFB\u52A1\u63CF\u8FF0\u4E2D\u9009\u62E9\u8FFD\u8E2A\u76EE\u6807":K?"\u5DF2\u5F00\u542F\u5730\u9762\u8DEF\u5F15":"\u5DF2\u6536\u8D77\u8DEF\u5F15"),!0):C==="KeyT"&&!f?(l("recover"),!0):!!f||!!b().observer}return{names:w,bag:m,total:T,reason:mt,key:fn,draw:$i,open:Be,resetPointers:Pe,get page(){return f},get pad(){return S},get paused(){return!!f},get tracking(){return B},get guide(){return K},get buttons(){return le},reset(){B=-1,K=!1,m.length=0,Q=[],R=k=0,Qe=120,f="",M=!0,Pe()},record(){let C=u.x/1.2,F=u.z/1.2,L=Q.at(-1);(!L||Math.hypot(C-L[0],F-L[1])>=1.2)&&Q.push([C,F]),pt(B)&&(B=-1,K=!1)},take(C){let F=C===2?"\u3000\u83B7\u5F97\u6E21\u724C":"";if(m.length>=3){let L=P();m.splice(m.indexOf(L),1),F+="\u3000\u66FF\u6362"+w[L]}return r.add(C),m.push(C),"\u53D6\u5F97 "+w[C]+"\u3000+"+_[C]+F}}}function jd(){let u=!1,e,t,a,n,r=-1,s=-1,c=!1,h=[],l=[],b=document.getElementById("audio"),v=()=>{b.textContent=c?"\u58F0\u97F3\u3000\u5F00":"\u58F0\u97F3\u3000\u5173",b.setAttribute("aria-pressed",String(c))};v();function y(){if(!window.AudioContext||!c||e)return;e=new AudioContext,e.suspend().catch(()=>{}),t=e.createGain(),t.gain.value=.75;let P=e.createDynamicsCompressor();P.threshold.value=-10,P.knee.value=8,P.ratio.value=5,P.attack.value=.003,P.release.value=.15,t.connect(P),P.connect(e.destination),Promise.all(Array.from({length:21},async(f,M)=>{let S=await fetch("f"+M+".wav");if(!S.ok)throw Error("\u7F3A\u5C11\u97F3\u6548 "+M);h[M]=await e.decodeAudioData(await S.arrayBuffer())})).then(()=>{function f(M){let S=e.createBufferSource(),R=e.createGain();return S.loop=!0,S.buffer=h[M],R.gain.value=0,S.connect(R),R.connect(t),S.start(),R}a=f(9),n=f(10),s=r=-1}).catch(f=>{console.warn(f),b.textContent="\u58F0\u97F3\u672A\u8F7D\u5165"})}function g(P){P&&!P.isTrusted||(y(),e&&!u&&(u=!0,e.resume().catch(()=>{u=!1})))}y();let x=()=>t?.gain.setTargetAtTime(c&&!document.hidden?.58:0,e.currentTime,.055);b.onclick=()=>{c=!c,g(),x(),v()},document.addEventListener("visibilitychange",x);for(let P of["pointerdown","keydown"])addEventListener(P,g,!0);let m=0,w=0,_=0;function T(P,f=1,M=1,S=0){if((P===4||P===5)&&(P=[4,5,15,16][m++%4]),P===6&&(P=[6,17,12][w++%3]),P===0&&_++%2&&(P=14),!c||!h[P]||document.hidden||e.currentTime-l[P]<.043)return;if(l[P]=e.currentTime,P===1||P===2||P===11){let K=e.currentTime;for(let Q of[n,a])if(Q){let le=Q===n?.32*Math.max(0,r):.52*Math.max(0,s);Q.gain.cancelScheduledValues(K),Q.gain.setTargetAtTime(.61*le,K,.012),Q.gain.setTargetAtTime(le,K+.081,.115)}}let R=e.createBufferSource(),k=e.createGain(),B=e.createStereoPanner();R.buffer=h[P],R.playbackRate.value=M*(.962+Math.random()*.076),B.pan.value=Math.max(-.8,Math.min(.8,S)),k.gain.value=f*(P===3?.47:P===1?.55:P===2?.52:.69),R.connect(k),k.connect(B),B.connect(t),R.start()}return{play:T,rain(P,f=0){n&&Math.abs(f-r)>.01&&(r=f,n.gain.setTargetAtTime(.32*r,e.currentTime,.23)),a&&Math.abs(P-s)>.005&&(s=P,a.gain.setTargetAtTime(.52*s,e.currentTime,.42))},ready:()=>h.filter(Boolean).length}}async function Gd(u,e,t,a){let n=GPUTextureUsage,r=GPUBufferUsage,s=[256,1536],c=M=>u.createTexture({size:s,format:"rgba16float",usage:n.TEXTURE_BINDING|M}),h=c(n.COPY_DST),l=[0,1].map(()=>c(n.STORAGE_BINDING|n.RENDER_ATTACHMENT));u.queue.writeTexture({texture:h},e,{bytesPerRow:2048},s);let b=u.createShaderModule({code:t}),v=await u.createComputePipelineAsync({layout:"auto",compute:{module:b,entryPoint:"propagate"}}),y=()=>u.createBuffer({size:128,usage:r.UNIFORM|r.COPY_DST}),g=[y(),y()],x=new Float32Array(32),m=g.map(M=>l.map((S,R)=>u.createBindGroup({layout:v.getBindGroupLayout(0),entries:[S.createView(),l[1-R].createView(),h.createView(),a,{buffer:M}].map((k,B)=>({resource:k,binding:B}))}))),w=0,_=0,T=0,P=0,f=!0;return{height:l,reset(){T=_=P=0,x.fill(0),f=!0},add(M,S,R){P>=32||(x.set([M,S,R>.95?.091:.037,R*.104],P),P+=4,T=3.6)},run(M,S){if(f){for(let k of l)M.beginRenderPass({colorAttachments:[{view:k.createView(),clearValue:[0,0,0,0],loadOp:"clear",storeOp:"store"}]}).end();f=!1}if(T<=0)return w;_=Math.min(_+S,.0835),T-=S;let R=!0;for(;_>=1/60;){R&&P&&u.queue.writeBuffer(g[1],0,x);let k=M.beginComputePass();k.setPipeline(v),k.setBindGroup(0,m[+(R&&P>0)][w]),k.dispatchWorkgroups(32,192),k.end(),w=1-w,_-=1/60,R=!1}return!R&&P&&(x.fill(0),P=0),T<=0&&(f=!0),w}}}function Vd(u,e,t){let a=new Float32Array(u.buffer),n=new Int32Array(u.buffer),r=n[0],s=n[1],c=2+r*17,h=c+s*14;for(let R of t)R.start=h,h+=R.count*r*10;if(h!==a.length||e.length!==20*s)throw Error("\u89D2\u8272\u9AA8\u67B6\u6216\u52A8\u4F5C\u6570\u636E\u4E0D\u7B26");let l=new $t,b=new ue,v=new ue,y=new $t,g=new $t,x=new $t,m=Array.from({length:r},(R,k)=>({bind:new it().fromArray(a,2+r+k*16),world:new it,skin:new it,parent:n[2+k],lower:[19,21,31,32,36,37].includes(k)})),w=a.slice(t[0].start,t[0].start+r*10),_=w.slice(),T=new Uint16Array(e.buffer),P=je.lerp;function f(R,k,B=!1){let K=(B?k%1:Math.min(1,k))*(B?R.count:R.count-1),Q=Math.floor(K);return[R.start+Q*r*10,R.start+(B?(Q+1)%R.count:Math.min(R.count-1,Q+1))*r*10,K-Q]}function M(R){let k=t[R],B=1/0,K=0;for(let Q=0;Q<k.count;Q++){let le=0;for(let ee of[19,21,31,32,37,36]){let $=ee*10+3;le+=(1-Math.abs(l.fromArray(w,$).dot(y.fromArray(a,k.start+Q*r*10+$))))*(ee<30?3:1)}le<B&&(B=le,K=Q/k.count)}return K}function S(R,k,B,K,Q,le,ee,$,ge=0,ne=0){let[q,ve,ke]=f(t[R],k,R<3),[Te,Qe,se]=f(K,Q,!0);for(let Oe=0;Oe<r;Oe++,q+=10,ve+=10,Te+=10,Qe+=10){let Me=m[Oe],Ge=Oe*10,Pt=R===13?je.smoothstep(k,.12,.37)*(1-je.smoothstep(k,.56,.8)):0,St=ee*(Me.lower?.976:Oe===3?.64:.17),Be=Math.min(1,St+(Me.lower?Pt*(Oe===19||Oe===21?.28:.19):0)+le*(Me.lower?1:Oe===3?.86:.57)),pt=je.smootherstep(Math.min(1,B*(Me.lower?R>=3&&R<12?1:R===13?.93:1.14:1)),0,1);l.fromArray(a,q+3).normalize().slerp(y.fromArray(a,ve+3).normalize(),ke),Be>0&&l.slerp(y.fromArray(a,Te+3).normalize().slerp(g.fromArray(a,Qe+3).normalize(),se),Be),pt<1?y.fromArray(_,Ge+3).normalize().slerp(l,pt).toArray(w,Ge+3):l.toArray(w,Ge+3),l.fromArray(w,Ge+3);for(let Ce=0;Ce<10;Ce++){Ce===3&&(Ce=7);let mt=P(a[q+Ce],a[ve+Ce],ke);Be>0&&(mt=P(mt,P(a[Te+Ce],a[Qe+Ce],se),Be)),w[Ge+Ce]=P(_[Ge+Ce],mt,pt)}if(Oe===4&&ne&&l.multiply(x.set(0,ne*.064,0,1).normalize()),(Oe===13||Oe===14||Oe===15)&&ge){let Ce=ge*(1+.17*(Oe-13));l.multiply(x.set(0,Ce*.036,Ce*.016,1).normalize())}$&&Oe===4&&l.multiply(x.set(0,0,$*.19,1).normalize()),Me.world.compose(b.fromArray(w,Ge),l,v.fromArray(w,Ge+7)),Oe&&Me.world.premultiply(m[Me.parent].world),Me.skin.multiplyMatrices(Me.world,Me.bind)}if(R>=12){let Oe=new ue().setFromMatrixPosition(m[3].world),Me=new ue().setFromMatrixPosition(m[9].world).sub(Oe),Ge=je.clamp(Math.atan2(Me.x,Math.max(.16,Me.y)),-.331,.331)*je.smoothstep(k,.05,.24)*(1-je.smoothstep(k,.68,.87))*.84,Pt=new it().makeTranslation(...Oe).multiply(new it().makeRotationZ(Ge*.39)).multiply(new it().makeTranslation(-Oe.x,-Oe.y,-Oe.z)),St=new ue().setFromMatrixPosition(m[4].world),Be=Pt.clone().multiply(new it().makeTranslation(...St)).multiply(new it().makeRotationZ(Ge*.68)).multiply(new it().makeTranslation(-St.x,-St.y,-St.z));for(let pt=3;pt<r;pt++){let Ce=pt;for(;Ce>4;)Ce=m[Ce].parent;(Ce===3||Ce===4)&&m[pt].skin.premultiply(Ce===4?Be:Pt)}}for(let Oe=0,Me=c;Oe<s;Oe++,Me+=14){let Ge=a[Me],Pt=a[Me+1],St=a[Me+2],Be=a[Me+3],pt=a[Me+4],Ce=a[Me+5],mt=0,Bn=0,pe=0,rt=0,we=0,qe=0;for(let aa=0;aa<4;aa++){let Mt=a[Me+10+aa];if(!Mt)continue;let Ne=m[n[Me+6+aa]].skin.elements;mt+=(Ne[0]*Ge+Ne[4]*Pt+Ne[8]*St+Ne[12])*Mt,Bn+=(Ne[1]*Ge+Ne[5]*Pt+Ne[9]*St+Ne[13])*Mt,pe+=(Ne[2]*Ge+Ne[6]*Pt+Ne[10]*St+Ne[14])*Mt,rt+=(Ne[0]*Be+Ne[4]*pt+Ne[8]*Ce)*Mt,we+=(Ne[1]*Be+Ne[5]*pt+Ne[9]*Ce)*Mt,qe+=(Ne[2]*Be+Ne[6]*pt+Ne[10]*Ce)*Mt}let ht=10*Oe;T[ht]=Math.round((mt+6)*5461.25),T[ht+1]=Math.round((Bn+5)*5461.25),T[ht+2]=Math.round((pe+6)*5461.25);let yt=127/Math.sqrt(rt*rt+we*we+qe*qe+1e-10);e[ht*2+8]=Math.round(rt*yt),e[ht*2+9]=Math.round(we*yt),e[ht*2+10]=Math.round(qe*yt)}}return{align:M,apply:S,foot:R=>new ue().setFromMatrixPosition(m[R?37:36].world),save:()=>_.set(w)}}var P8=(function(){var u="b9H79Tebbbe9ok9Geueu9Geub9Gbb9Gruuuuuuueu9Gvuuuuueu9Gduueu9Gluuuueu9Gvuuuuub9Gouuuuuub9Gluuuub9GiuuueuiE8AdilveoveovrrwrrrDDoDrbqqbelve9Weiiviebeoweuecj:Gdkr:PlCo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8F9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWV9mW4W2be8A9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWVbd8F9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWV9c9V919U9KbiE9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949wWV79P9V9UblY9TW79O9V9Wt9FW9U9J9V9KW69U9KW949c919M9MWVbv8E9TW79O9V9Wt9FW9U9J9V9KW69U9KW949c919M9MWV9c9V919U9Kbo8A9TW79O9V9Wt9FW9U9J9V9KW69U9KW949wWV79P9V9UbrE9TW79O9V9Wt9FW9U9J9V9KW69U9KW949tWG91W9U9JWbwa9TW79O9V9Wt9FW9U9J9V9KW69U9KW949tWG91W9U9JW9c9V919U9KbDL9TW79O9V9Wt9FW9U9J9V9KWS9P2tWV9p9JtbqK9TW79O9V9Wt9FW9U9J9V9KWS9P2tWV9r919HtbkL9TW79O9V9Wt9FW9U9J9V9KWS9P2tWVT949WbxY9TW79O9V9Wt9FW9U9J9V9KWS9P2tWVJ9V29VVbmE9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94J9H9J9OWbza9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94J9H9J9OW9ttV9P9WbHa9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9WbOK9TW79O9V9Wt9F79W9Ht9P9H29t9VVt9sW9T9H9WbAl79IV9RbXDwebcekdKYq:Nf8Adbk;wadhud9:8Jjjjjbc;qw9Rgr8KjjjjbcbhwdnaeTmbabcbyd;i:I:cjbaoaocb9iEgDc:GeV86bbarc;adfcbcjdz:xjjjb8AdnaiTmbarc;adfadalz:wjjjb8Akarc;abfalfcbcbcjdal9RalcFe0Ez:xjjjb8Aarc;abfarc;adfalz:wjjjb8Aar9cb83iUar9cb83i8War9cb83iyar9cb83iaar9cb83iKar9cb83izar9cb83iwar9cb83ibcj;abal9Uc;WFbGcjdalca0Ehqdnaicd6mbavcd9imbaDTmbadcefhkaqci2gxal2hmarc;alfclfhParc;qlfceVhsarc;qofclVhzcbhHincdhOcbhAdnavci6mbar9cb83i;Ooar9cb83i;Goar9cb83i;yoar9cb83i;qoadaHfgoybbhCcbhXincbhwcbhQdninaoalfhLaoybbgKaC7aQVhQawcP0meaLhoaKhCawcefgwaXfai6mbkkcbhCarc;qofhwincwhYcwh8AdnaQaC93gocFeGgEcs0mbclh8AaEci0mbcdcbaEEh8Akdnaocw4cFeGgEcs0mbclhYaEci0mbcdcbaEEhYkaYa8AfhEawydbh3cwhYcwh8Adnaocz4cFeGg5cs0mbclh8Aa5ci0mbcdcba5Eh8AkaEa3fhEdnaocFFFFb0mbclhYaocFFF8F0mbcbcdaocjjjw6EhYkawaEa8AfaYfBdbawclfhwaCcefgCcw9hmbkaLhoaKhCaXczfgXai6mbkcbhocehwazhQinawaoaQydbarc;qofaocdtfydb6EhoaQclfhQawcefgwcw9hmbkaoclthAcihOkcbhEarc;qlfcbcjdz:xjjjb8AarcbBd;ilar9cb83i;aladh8Eaqh8Fakh3inarc;qlfadaEaEcb9h9Ral2falz:wjjjb8Aaia8Faia8F6EhadnaqaiaE9RaEaqfai6EgKcsfc9WGgoaK9nmbarc;qofaKfcbaoaK9Rz:xjjjb8AkadaEal2fhhcbhginagaAVcl4hXarc;alfagcdtfh8JaHh8Kcbh8Lina8LaHfhwdndndndndndndnagPlbedibkaKTmvahawfhoarc;qlfawfRbbhQarc;qofhwaahCinawaoRbbgYaQ9RgQcetaQcKtc8F91786bbawcefhwaoalfhoaYhQaEaCcufgC9hmbxvkkaKTmla8Kc9:Ghoa8LcitcwGh8Aarc;qlfawceVfRbbcwtarc;qlfawc9:GfRbbVhQarc;qofhwaahCinawa3aofRbbcwta8EaofRbbVgYaQ9RgQcetaQcztc8F917cFFiGa8A486bbaoalfhoawcefhwaYhQaEaCcufgC9hmbxlkkasa8Kc98GgQfhoa3aQfhYarc;qlfawc98GgQfRbbhCcwhwinaoRbbawtaCVhCaocefhoawcwfgwca9hmbxdkkaKTmdxekaKTmea8Lcith5ahaQfh8AcbhLina8ARbbhQcwhoaYhwinawRbbaotaQVhQawcefhwaocwfgoca9hmbkarc;qofaLfaQaC7aX93a5486bbaYalfhYa8Aalfh8AaQhCaLcefgLaK9hmbkka8Jydbh8AcbhLarc;qofhoincdhQcbhwinaQaoawfRbbcb9hfhQawcefgwcz9hmbkclhCcbhwinaCaoawfRbbcd0fhCawcefgwcz9hmbkcwhYcbhwinaYaoawfRbbcP0fhYawcefgwcz9hmbkaQaCaQaC6EgwaYawaY6Egwczawcz6Ea8Afh8AaoczfhoaLczfgLaK6mbka8Ja8ABdbka8Kcefh8Ka8Lcefg8Lcl9hmbkagcefggaO9hmbka8Eamfh8Ea8Faxfh8Fa3amfh3aEaxfgEai6mbkcbhocehwaPhQinawaoaQydbarc;alfaocdtfydb6EhoaQclfhQaOawcefgw9hmbkaraHcd4faAcdVaoaocdSE86bbaHclfgHal6mbkkabaefhgabcefhoalcd4g8McbaDEhkadcefh8Narc;abfceVhecbhmdndninaiam9nmearc;qofcbcjdz:xjjjb8Aagao9Rak6mdadamal2gwfhxcbhHa8Nawfhzaocbakz:xjjjbg8Fakfh3aqaiam9Ramaqfai6Egscsfgocl4cifcd4hOaoc9WGg8JThPindndndndndndndndndndnaDTmbaraHcd4fRbbgQciGPlbedlbkasTmdaxaHfhoarc;abfaHfRbbhQarc;qofhwashCinawaoRbbgYaQ9RgQcetaQcKtc8F91786bbawcefhwaoalfhoaYhQaCcufgCmbxikkasTmiaHcitcwGh8Aarc;abfaHceVfRbbcwtarc;abfaHc9:GgofRbbVhQaxaofhoarc;qofhwashCinawao8VbbgYaQ9RgQcetaQcztc8F917cFFiGa8A486bbawcefhwaoalfhoaYhQaCcufgCmbxikkaeaHc98Gg8Afhoaza8AfhYarc;abfa8AfRbbhCcwhwinaoRbbawtaCVhCaocefhoawcwfgwca9hmbkasTmdaQcl4hKaHcitcKGhEaxa8Afh8AcbhLina8ARbbhQcwhoaYhwinawRbbaotaQVhQawcefhwaocwfgoca9hmbkarc;qofaLfaQaC7aK93aE486bbaYalfhYa8Aalfh8AaQhCaLcefgLas9hmbkkaDmbcbhoxlka8JTmbcbhodninarc;qofaofgwcwf8Pibaw8Pib:e9qTmeaoczfgoa8J9pmdxbkkdnavmbcehoxikcbh8AaOhLaOhKinarc;qofa8Afgocwf8Pibhyao8Pibh8PcdhQcbhwinaQaoawfRbbcb9hfhQawcefgwcz9hmbkclhCcbhwinaCaoawfRbbcd0fhCawcefgwcz9hmbkcwhYcbhwinaYaoawfRbbcP0fhYawcefgwcz9hmbkaQaCaQaC6EgoaYaoaY6Egoczaocz6EaKfhKaocucbaya8P:e9cb9sEgwaoaw6EaLfhLa8Aczfg8Aa8J9pmdxbkka8FaHcd4fgoaoRbbcdaHcetcoGtV86bbxikdnaLas6mbaKas6mba8FaHcd4fgoaoRbbciaHcetcoGtV86bbaga39Ras6mra3arc;qofasz:wjjjbasfh3xikaLaK9phoka8FaHcd4fgwawRbbaoaHcetcoGtV86bbkaga39RaO6mla3cbaOz:xjjjbgaaOfhKdndna8JmbaPhoxekdnagaK9RcK9pmbaPhoxekaocdtc:q:G:cjbfcj:G:cjbaDEg3ydxghcetc;:FFFeGhAcuhEcuahtcu7cFeGh8Ecbh8Karc;qofhQinarc;qofa8KfhXczh8AdndndnahPDbeeeeeeedekcucbaXcwf8PibaX8Pib:e9cb9sEh8AxekcbhoaAh8Aina8Aa8EaQaofRbb9nfh8Aaocefgocz9hmbkkcih5cbhYinczhwdndndna3aYcdtfydbgLPDbeeeeeeedekcucbaXcwf8PibaX8Pib:e9cb9sEhwxekaLcetc;:FFFeGhwcuaLtcu7cFeGhCcbhoinawaCaQaofRbb9nfhwaocefgocz9hmbkkdndnawa8A6mbaLaE9hmeawa8A9hmea3a5cdtfydbcwSmekaYh5awh8AkaYcefgYci9hmbkaaa8Kco4fgoaoRbba5a8Kci4coGtV86bbdndndna3a5cdtfydbgEPDdbbbbbbbebkdncwaE9Tg5TmbcuaEtcu7hwdndnaEceSmbcbh8LaQhXinaXhoa5hYcbhCinaoRbbg8AawcFeGgLa8AaL6EaCaEtVhCaocefhoaYcufgYmbkaKaC86bbaXa5fhXaKcefhKa8La5fg8Lcz6mbxdkkcbh8LaQhXinaXhoa5hYcbhCinaoRbbg8AawcFeGgLa8AaL6EaCcetVhCaocefhoaYcufgYmbkaKaC:T9cFe:d9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:9ca188bbaXa5fhXaKcefhKa8La5fg8Lcz6mbkkcbhoinaKaQaofRbbgC86bbaKaCawcFeG9pfhKaocefgocz9hmbxikkdnaEceSmbinaKcb86bbaKcefhKxbkkinaKcb86bbaKcefhKxbkkaKaX8Pbw83bwaKaX8Pbb83bbaKczfhKka8Kczfg8Ka8J9pgomeaQczfhQagaK9RcK9pmbkkaoTmlaKh3aKTmlkaHcefgHal9hmbkarc;abfaxascufal2falz:wjjjb8Aasamfhma3hoa3mbkcbhwxdkdnagao9RakalfgwcKcaaDEgQawaQ0EgC9pmbcbhwxdkdnawaQ9pmbaocbaCaw9Rgwz:xjjjbawfhokaoarc;adfalz:wjjjbalfhodnaDTmbaoara8Mz:wjjjba8Mfhokaoab9Rhwxekcbhwkarc;qwf8Kjjjjbawk5babaeadaialcdcbyd;i:I:cjbz:bjjjbk9reduaecd4gdaefgicaaica0Ecj;abae9Uc;WFbGcjdaeca0Egicl4cifcd4aifae2adfabaifcufai9U2fcefkmbcbabBd;i:I:cjbk;HPeLu8Jjjjjbc;ae9Rgl8Kjjjjbcbhvdnaeaici9UgocHf6mbabcbyd;m:I:cjbgrc;GeV86bbalc;abfcFecjez:xjjjb8Aal9cu83iUal9cu83i8Wal9cu83iyal9cu83iaal9cu83iKal9cu83izal9cu83iwal9cu83ibabaefc9WfhwabcefgDaofhednaiTmbcmcsarcb9kgqEhkcbhxcbhmcbhPcbhscbhzindnaeaw9nmbcbhvxikazcufhvadaPcdtfgHydbhOaHcwfydbhAaHclfydbhCcbhXdndndninalc;abfavcsGcitfgoydlhQdndndnaoydbgoaO9hmbaQaCSmekdnaoaC9hmbaQaA9hmbaXcefhXxekaoaA9hmeaQaO9hmeaXcdfhXkaXc870mdascufhvaHaXcdtgAcxGgoyd:4:G:cjbcdtfydbhQaHaoyd:0:G:cjbcdtfydbhCaHaoyd:W:G:cjbcdtfydbhOcbhodnindnalavcsGcdtfydbaQ9hmbaohXxdkcuhXavcufhvaocefgocz9hmbkkaxaQaxSgvaXce9iaXak9oVgoGfhxdndndncbcsavEaXaoEgvcs9hmbarce9imbaQaQamaQcefamSgvEgmcefSmecmcsavEhvkaDavaAc;WeGV86bbavcs9hmeaQam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaQhmxvkcPhvaDaAcPV86bbaQhmkavTmiavak9omicdhocehXazhAxlkavcufhvaXclfgXc;ab9hmbkkdnaHcecdcbaAaxSEaCaxSEcdtgvyd:W:G:cjbcdtfydbgOTaHavyd:0:G:cjbcdtfydbgCceSGaHavyd:4:G:cjbcdtfydbgQcdSGaxcb9hGaqGgLce9hmbal9cu83iUal9cu83i8Wal9cu83iyal9cu83iaal9cu83iKal9cu83izal9cu83iwal9cu83ibcbhxkcbhXascufgvhodnindnalaocsGcdtfydbaC9hmbaXhAxdkcuhAaocufhoaXcefgXcz9hmbkkcbhodnindnalavcsGcdtfydbaQ9hmbaohXxdkcuhXavcufhvaocefgocz9hmbkkaxaOaxSgKfhHdndnaAcm0mbaAcefhAxekcbcsaCaHSgvEhAaHavfhHkdndnaXcm0mbaXcefhXxekcbcsaQaHSgvEhXaHavfhHkc9:cuaKEhYcbhvaXaAcltVg8AcFeGhodndndninavc;q:G:cjbfRbbaoSmeavcefgvcz9hmbxdkkaLaOax9havcm0VVmbaDavc;WeV86bbxekaDaY86bbaea8A86bbaecefhekdnaKmbaOam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaOhmkdnaAcs9hmbaCam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaChmkdnaXcs9hmbaQam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaQhmkalascdtfaOBdbascefcsGhvdndnaAPzbeeeeeeeeeeeeeebekalavcdtfaCBdbascdfcsGhvkdndnaXPzbeeeeeeeeeeeeeebekalavcdtfaQBdbavcefcsGhvkcihoalc;abfazcitfgXaOBdlaXaCBdbazcefcsGhAcdhXavhsaHhxxekcdhoalascdtfaQBdbcehXascefcsGhsazhAkalc;abfaAcitfgvaCBdlavaQBdbalc;abfazaXfcsGcitfgvaQBdlavaOBdbaDcefhDazaofcsGhzaPcifgPai6mbkkdnaeaw9nmbcbhvxekcbhvinaeavfavc;q:G:cjbfRbb86bbavcefgvcz9hmbkaeab9Ravfhvkalc;aef8KjjjjbavkZeeucbhddninadcefgdc8F0meaeceadt0mbkkadcrfcFeGcr9Uci2cdfabci9U2cHfkmbcbabBd;m:I:cjbk:zderu8Jjjjjbcz9Rhlcbhvdnaeaicvf6mbabcbRb;m:I:cjbc;qeV86bbal9cb83iwabcefhvabaefc98fhodnaiTmbcbhecbhrcbhwindnavao6mbcbskadawcdtfydbgDalcwfaraDae9Rgeaec8F91ge7ae9Rc507grcdtfgqydb9Rgec8E91c9:Gaecdt7arVheinavcbcjeaecje6EaecFbGV86bbavcefhvaecr4gembkaqaDBdbaDheawcefgwai9hmbkkdnavao9nmbcbskavcbBbbavab9RclfhvkavkBeeucbhddninadcefgdc8F0meaeceadt0mbkkabadcwfcFeGcr9U2cvfk:dvli99dui99ludnaeTmbcuadcetcuftcu7:Zhvdndncuaicuftcu7:ZgoJbbbZMgr:lJbbb9p9DTmbar:Ohwxekcjjjj94hwkcbhicbhDinalclfIdbgrJbbbbJbbjZalIdbgq:lar:lMalcwfIdbgk:lMgr:varJbbbb9BEgrNhxaqarNhralcxfIdbhqdndnakJbbbb9GTmbaxhkxekJbbjZar:l:tgkak:maxJbbbb9GEhkJbbjZax:l:tgxax:marJbbbb9GEhrkdndnaqJbbj:;aqJbbj:;9GEgxJbbjZaxJbbjZ9FEavNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohmxekcjjjj94hmkdndnakJbbj:;akJbbj:;9GEgqJbbjZaqJbbjZ9FEaoNJbbbZJbbb:;akJbbbb9GEMgq:lJbbb9p9DTmbaq:OhPxekcjjjj94hPkdndnarJbbj:;arJbbj:;9GEgqJbbjZaqJbbjZ9FEaoNJbbbZJbbb:;arJbbbb9GEMgr:lJbbb9p9DTmbar:Ohsxekcjjjj94hskdndnadcl9hmbabaDfgzas86bbazcifam86bbazcdfaw86bbazcefaP86bbxekabaifgzas87ebazcofam87ebazclfaw87ebazcdfaP87ebkaicwfhiaDclfhDalczfhlaecufgembkkk;hlld99eud99eudnaeTmbdndncuaicuftcu7:ZgvJbbbZMgo:lJbbb9p9DTmbao:Ohixekcjjjj94hikaic;8FiGhrinabcofcicdalclfIdb:lalIdb:l9EgialcwfIdb:lalaicdtfIdb:l9EEgialcxfIdb:lalaicdtfIdb:l9EEgiarV87ebdndnJbbj:;JbbjZalaicdtfIdbJbbbb9DEgoalaicd7cdtfIdbJ;Zl:1ZNNgwJbbj:;awJbbj:;9GEgDJbbjZaDJbbjZ9FEavNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohqxekcjjjj94hqkabcdfaq87ebdndnalaicefciGcdtfIdbJ;Zl:1ZNaoNgwJbbj:;awJbbj:;9GEgDJbbjZaDJbbjZ9FEavNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohqxekcjjjj94hqkabaq87ebdndnaoalaicufciGcdtfIdbJ;Zl:1ZNNgoJbbj:;aoJbbj:;9GEgwJbbjZawJbbjZ9FEavNJbbbZJbbb:;aoJbbbb9GEMgo:lJbbb9p9DTmbao:Ohixekcjjjj94hikabclfai87ebabcwfhbalczfhlaecufgembkkk;uvdDue998Jjjjjbcjd9Rgo8Kjjjjbdndndnadcd4grTmbc:CucbavEhwaohdarhDinadawBdbadclfhdaDcufgDmbkavcd9hmbaeTmbarcdthqcbhkalhxinaohdaxhDarhwinadadydbgmaDydbcL4cFeGc:cufgPamaP9kEBdbaDclfhDadclfhdawcufgwmbkaxaqfhxakcefgkae9hmbxdkkaeTmekarcdthxavce9hhqcbhkindndndnaqmbarTmdc:CuhwalhdarhDinawadydbcL4cFeGc:cufgmawam9kEhwadclfhdaDcufgDmbxdkkdndndndnavPleddbdkarTmlaohdalhDarhwinadcbaDydbcL4cFeGgmc:cufgPaPam0EBdbadclfhdaDclfhDawcufgwmbxikkarTmicbhdarhDindnaladfIdbgsJbbbb9Bmbaoadfas:8cL4cFeGgwc8Aawc8A0Ec:cufBdbkadclfhdaDcufgDmbxdkkarTmdkc:CuhwkcbhdarhminawhDdnavceSmbaoadfydbhDkdndnaladfIdbgscjjj;8iaDai9RcefgPcLt9R::NJbbbZJbbb:;asJbbbb9GEMgs:lJbbb9p9DTmbas:OhDxekcjjjj94hDkabadfaDcFFFiaDcFFFi9iEcFFFrGaPcKtVBdbadclfhdamcufgmmbkkabaxfhbalaxfhlakcefgkae9hmbkkaocjdf8Kjjjjbk:Olveue99iue99iudnaeTmbceaicufthvcuaitcu7:Zhocbhradcl9hhwcbhDindndnalcwfIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohixekcjjjj94hikdndnalIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkadai9Rcd9TgkaifhidndnalclfIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkadai9Rcd9ThddndnalcxfIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohxxekcjjjj94hxkadaifhiaxce91avVhxdndnawmbabaDfgmai86bbamcifax86bbamcdfad86bbamcefak86bbxekabarfgmai87ebamcofax87ebamclfad87ebamcdfak87ebkarcwfhraDclfhDalczfhlaecufgembkkk;mqdQui998Jjjjjbc:qd9Rgv8Kjjjjbavc:Sefcbc;Kbz:xjjjb8AdnadTmbaiTmbdndnabaeSmbaehoxekavcuadcdtgradcFFFFi0Ecbyd;q:I:cjbHjjjjbbgoBd:SeavceBd:mdaoaearz:wjjjb8AkavcbBd:Oeav9cb83i:Geavc:Gefaoadaiavc:Sefz:pjjjbavyd:Gehwadci9UgDcbyd;q:I:cjbHjjjjbbheavc:Sefavyd:mdgqcdtfaeBdbavaqcefgrBd:mdaecbaDz:xjjjbhkavc:SefarcdtfcuaicdtaicFFFFi0Ecbyd;q:I:cjbHjjjjbbgxBdbavaqcdfgmBd:mdalc;ebfhPawheaxhrinaralIdbaPaeydbgscwascw6EcdtfIdbMUdbaeclfhearclfhraicufgimbkavc:SefamcdtfcuaDcdtadcFFFF970Ecbyd;q:I:cjbHjjjjbbgmBdbdnadci6mbaoheamhraDhiinaraxaeydbcdtfIdbaxaeclfydbcdtfIdbMaxaecwfydbcdtfIdbMUdbaecxfhearclfhraicufgimbkkaqcifhzalc;ebfhHavc;qbfhOavheavyd:KehAavyd:OehCcbhscbhrcbhXcehQinaehLaoarcx2fgKydbhPaKclfydbhdabaXcx2fgecwfaKcwfydbgYBdbaeclfadBdbaeaPBdbakarfce86bbaOaYBdwaOadBdlaOaPBdbamarcdtfcbBdbcih8AdnasTmbaLhiinaOa8AcdtfaiydbgeBdba8AaeaY9haeaP9haead9hGGfh8AaiclfhiascufgsmbkkaXcefhXcbhsinaCaAaKascdtfydbcdtgifydbcdtfgYheawaifgdydbgPhidnaPTmbdninaeydbarSmeaeclfheaicufgiTmdxbkkaeaYaPcdtfc98fydbBdbadadydbcufBdbkascefgsci9hmbkdndndna8ATmbcuhrJbbbbhEcbhdavyd:KehYavyd:OehKindnawaOadcdtfydbcdtgsfydbgeTmbaxasfgiIdbh3aialcuadadcs0EcdtfclfIdbaHaecwaecw6EcdtfIdbMg5Udba5a3:th5aecdthiaKaYasfydbcdtfheinamaeydbgscdtfgPa5aPIdbMg3Udba3aEaEa39DgPEhEasaraPEhraeclfheaic98fgimbkkadcefgda8A9hmbkarcu9hmekaQaD9pmeindnakaQfRbbmbaQhrxdkaDaQcefgQ9hmbxdkka8Acza8Acz6EhsaOheaLhOarcu9hmekkazTmbaqcdtavc:Seffcwfheinaeydbcbyd;u:I:cjbH:bjjjbbaec98fheazcufgzmbkkavc:qdf8Kjjjjbk:0leoucuaicdtgvaicFFFFi0Egocbyd;q:I:cjbHjjjjbbhralalyd9GgwcdtfarBdbalawcefBd9GabarBdbaocbyd;q:I:cjbHjjjjbbhralalyd9GgocdtfarBdbalaocefBd9GabarBdlcuadcdtadcFFFFi0Ecbyd;q:I:cjbHjjjjbbhralalyd9GgocdtfarBdbalaocefBd9GabarBdwabydbcbavz:xjjjb8AabydbhraehladhvinaralydbcdtfgoaoydbcefBdbalclfhlavcufgvmbkcbhvabydlglhoarhwaihDinaoavBdbaoclfhoawydbavfhvawclfhwaDcufgDmbkadci9Uhqdnadcd9nmbabydwhocbhvinaecwfydbhwaeclfydbhDalaeydbcdtfgbabydbgbcefBdbaoabcdtfavBdbalaDcdtfgDaDydbgDcefBdbaoaDcdtfavBdbalawcdtfgwawydbgwcefBdbaoawcdtfavBdbaecxfheaqavcefgv9hmbkkinalalydbarydb9RBdbarclfhralclfhlaicufgimbkkQbabaeadaic;G:G:cjbz:ojjjbkQbabaeadaic;i:H:cjbz:ojjjbk9DeeuabcFeaicdtz:xjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk:3vioud9:du8Jjjjjbc;Wa9Rgl8Kjjjjbcbhvalcxfcbc;Kbz:xjjjb8AalcuadcitgoadcFFFFe0Ecbyd;q:I:cjbHjjjjbbgrBdxalceBd2araeadaicezNjjjbalcuaoadcjjjjoGEcbyd;q:I:cjbHjjjjbbgwBdzadcdthednadTmbabhiinaiavBdbaiclfhiadavcefgv9hmbkkawaefhDalabBdwalawBdl9cbhqindnadTmbaq9cq9:hkarhvaDhiadheinaiav8Pibak1:NcFrG87ebavcwfhvaicdfhiaecufgembkkalclfaq:NceGcdtfydbhxalclfaq9ce98gq:NceGcdtfydbhmalc;Wbfcbcjaz:xjjjb8AaDhvadhidnadTmbinalc;Wbfav8VebcdtfgeaeydbcefBdbavcdfhvaicufgimbkkcbhvcbhiinalc;WbfavfgeydbhoaeaiBdbaoaifhiavclfgvcja9hmbkadhvdndnadTmbinalc;WbfaDamydbgicetf8VebcdtfgeaeydbgecefBdbaxaecdtfaiBdbamclfhmavcufgvmbkaq9cv9smdcbhvinabawydbcdtfavBdbawclfhwadavcefgv9hmbxdkkaq9cv9smekkcwhvcbhiinalcxfavfc98fydbcbyd;u:I:cjbH:bjjjbbaiceGheclhvcehiaeTmbkalc;Waf8Kjjjjbk:Awliuo99iud9:cbhv8Jjjjjbca9Rgocbyd:4:I:cjbBdKaocb8Pd:W:I:cjb83izaocbyd;e:I:cjbBdwaocb8Pd:8:I:cjb83ibaicd4hrdndnadmbJFFuFhwJFFuuhDJFFuuhqJFFuFhkJFFuuhxJFFuFhmxekarcdthPaehsincbhiinaoczfaifgzasaifIdbgwazIdbgDaDaw9EEUdbaoaifgzawazIdbgDaDaw9DEUdbaiclfgicx9hmbkasaPfhsavcefgvad9hmbkaoIdKhDaoIdwhwaoIdChqaoIdlhkaoIdzhxaoIdbhmkdnadTmbJbbbbJbFu9hJbbbbamax:tgmamJbbbb9DEgmakaq:tgkakam9DEgkawaD:tgwawak9DEgw:vawJbbbb9BEhwdnalmbarcdthoindndnaeclfIdbaq:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikai:S9cC:ghHdndnaeIdbax:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikaHai:S:ehHdndnaecwfIdbaD:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabaHai:T9cy:g:e83ibaeaofheabcwfhbadcufgdmbxdkkarcdthoindndnaeIdbax:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikai:SgH9ca:gaH9cz:g9cjjj;4s:d:eaH9cFe:d:e9cF:bj;4:pj;ar:d9c:bd9:9c:p;G:d;4j:E;ar:d9cH9:9c;d;H:W:y:m:g;d;Hb:d9cv9:9c;j:KM;j:KM;j:Kd:dhOdndnaeclfIdbaq:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikai:SgH9ca:gaH9cz:g9cjjj;4s:d:eaH9cFe:d:e9cF:bj;4:pj;ar:d9c:bd9:9c:p;G:d;4j:E;ar:d9cH9:9c;d;H:W:y:m:g;d;Hb:d9cq9:9cM;j:KM;j:KM;jl:daO:ehOdndnaecwfIdbaD:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabaOai:SgH9ca:gaH9cz:g9cjjj;4s:d:eaH9cFe:d:e9cF:bj;4:pj;ar:d9c:bd9:9c:p;G:d;4j:E;ar:d9cH9:9c;d;H:W:y:m:g;d;Hb:d9cC9:9c:KM;j:KM;j:KMD:d:e83ibaeaofheabcwfhbadcufgdmbkkk9teiucbcbyd;y:I:cjbgeabcifc98GfgbBd;y:I:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;y:I:cjbgeabcrfc94GfgbBd;y:I:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd;y:I:cjbge9Rcifc98GaefgbBd;y:I:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akkk;Sddbcj:Gdk;idbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbbbbbbbbbbbbbbbbebbbdbbbbbbbebbbbbbbbbbbbbbbb4:h9w9N94:P:gW:j9O:ye9Pbbbbbb:l29hZ;69:9kZ;N;76Z;rg97Z;z;o9xZ8J;B85Z;:;u9yZ;b;k9HZ:2;Z9DZ9e:l9mZ59A8KZ:r;T3Z:A:zYZ79OHZ;j4::8::Y:D9V8:bbbb9s:49:Z8R:hBZ9M9M;M8:L;z;o8:;8:PG89q;x:J878R:hQ8::M:B;e87bbbbbbjZbbjZbbjZ:E;V;N8::Y:DsZ9i;H;68:xd;R8:;h0838:;W:NoZbbbb:WV9O8:uf888:9i;H;68:9c9G;L89;n;m9m89;D8Ko8:bbbbf:8tZ9m836ZS:2AZL;zPZZ818EZ9e:lxZ;U98F8:819E;68:FFuuFFuuFFuuFFuFFFuFFFuFbc;i:IdkCebbbebbbebbbdbbb9G:rbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,a=WebAssembly.instantiate(n(u),{}).then(function(g){t=g.instance,t.exports.__wasm_call_ctors(),t.exports.meshopt_encodeVertexVersion(1),t.exports.meshopt_encodeIndexVersion(1)});function n(g){for(var x=new Uint8Array(g.length),m=0;m<g.length;++m){var w=g.charCodeAt(m);x[m]=w>96?w-97:w>64?w-39:w+4}for(var _=0,m=0;m<g.length;++m)x[_++]=x[m]<60?e[x[m]]:(x[m]-60)*64+x[++m];return x.buffer.slice(0,_)}function r(g){if(!g)throw new Error("Assertion failed")}function s(g){return new Uint8Array(g.buffer,g.byteOffset,g.byteLength)}function c(g,x,m,w){var _=t.exports.sbrk,T=_(x.length*4),P=_(m*4),f=new Uint8Array(t.exports.memory.buffer),M=s(x);f.set(M,T),w&&w(T,T,x.length,m);var S=g(P,T,x.length,m);f=new Uint8Array(t.exports.memory.buffer);var R=new Uint32Array(m);new Uint8Array(R.buffer).set(f.subarray(P,P+m*4)),M.set(f.subarray(T,T+x.length*4)),_(T-_(0));for(var k=0;k<x.length;++k)x[k]=R[x[k]];return[R,S]}function h(g,x,m,w){var _=t.exports.sbrk,T=_(m*4),P=_(m*w),f=new Uint8Array(t.exports.memory.buffer);f.set(s(x),P),g(T,P,m,w),f=new Uint8Array(t.exports.memory.buffer);var M=new Uint32Array(m);return new Uint8Array(M.buffer).set(f.subarray(T,T+m*4)),_(T-_(0)),M}function l(g,x,m,w,_,T,P){var f=t.exports.sbrk,M=f(x),S=f(w*_),R=new Uint8Array(t.exports.memory.buffer);R.set(s(m),S);var k=g(M,x,S,w,_,T,P),B=new Uint8Array(k);return B.set(R.subarray(M,M+k)),f(M-f(0)),B}function b(g){for(var x=0,m=0;m<g.length;++m){var w=g[m];x=x<w?w:x}return x}function v(g,x){if(r(x==2||x==4),x==4)return new Uint32Array(g.buffer,g.byteOffset,g.byteLength/4);var m=new Uint16Array(g.buffer,g.byteOffset,g.byteLength/2);return new Uint32Array(m)}function y(g,x,m,w,_,T,P){var f=t.exports.sbrk,M=f(m*w),S=f(m*T),R=new Uint8Array(t.exports.memory.buffer);R.set(s(x),S),g(M,m,w,_,S,P);var k=new Uint8Array(m*w);return k.set(R.subarray(M,M+m*w)),f(M-f(0)),k}return{ready:a,supported:!0,reorderMesh:function(g,x,m){r(g instanceof Uint32Array||g instanceof Int32Array),r(!x||g.length%3==0);var w=x?m?t.exports.meshopt_optimizeVertexCacheStrip:t.exports.meshopt_optimizeVertexCache:void 0;return c(t.exports.meshopt_optimizeVertexFetchRemap,g,b(g)+1,w)},reorderPoints:function(g,x){return r(g instanceof Float32Array),r(g.length%x==0),r(x>=3),h(t.exports.meshopt_spatialSortRemap,g,g.length/x,x*4)},encodeVertexBuffer:function(g,x,m){r(m>0&&m<=256),r(m%4==0);var w=t.exports.meshopt_encodeVertexBufferBound(x,m);return l(t.exports.meshopt_encodeVertexBuffer,w,g,x,m)},encodeVertexBufferLevel:function(g,x,m,w,_){r(m>0&&m<=256),r(m%4==0),r(w>=0&&w<=3),r(_===void 0||_==0||_==1);var T=t.exports.meshopt_encodeVertexBufferBound(x,m);return l(t.exports.meshopt_encodeVertexBufferLevel,T,g,x,m,w,_===void 0?-1:_)},encodeIndexBuffer:function(g,x,m){r(m==2||m==4),r(x%3==0);var w=v(g,m),_=t.exports.meshopt_encodeIndexBufferBound(x,b(w)+1);return l(t.exports.meshopt_encodeIndexBuffer,_,w,x,4)},encodeIndexSequence:function(g,x,m){r(m==2||m==4);var w=v(g,m),_=t.exports.meshopt_encodeIndexSequenceBound(x,b(w)+1);return l(t.exports.meshopt_encodeIndexSequence,_,w,x,4)},encodeGltfBuffer:function(g,x,m,w,_){var T={ATTRIBUTES:this.encodeVertexBufferLevel,TRIANGLES:this.encodeIndexBuffer,INDICES:this.encodeIndexSequence};return r(T[w]),T[w](g,x,m,2,_===void 0?0:_)},encodeFilterOct:function(g,x,m,w){return r(m==4||m==8),r(w>=2&&w<=16),y(t.exports.meshopt_encodeFilterOct,g,x,m,w,16)},encodeFilterQuat:function(g,x,m,w){return r(m==8),r(w>=4&&w<=16),y(t.exports.meshopt_encodeFilterQuat,g,x,m,w,16)},encodeFilterExp:function(g,x,m,w,_){r(m>0&&m%4==0),r(w>=1&&w<=24);var T={Separate:0,SharedVector:1,SharedComponent:2,Clamped:3};return r(!_||_ in T),y(t.exports.meshopt_encodeFilterExp,g,x,m,w,m,_?T[_]:1)},encodeFilterColor:function(g,x,m,w){return r(m==4||m==8),r(w>=2&&w<=16),y(t.exports.meshopt_encodeFilterColor,g,x,m,w,16)}}})();var Zi=(function(){var u="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),a=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var n=WebAssembly.validate(t)?c(e):c(u),r,s=WebAssembly.instantiate(n,{}).then(function(_){r=_.instance,r.exports.__wasm_call_ctors()});function c(_){for(var T=new Uint8Array(_.length),P=0;P<_.length;++P){var f=_.charCodeAt(P);T[P]=f>96?f-97:f>64?f-39:f+4}for(var M=0,P=0;P<_.length;++P)T[M++]=T[P]<60?a[T[P]]:(T[P]-60)*64+T[++P];return T.buffer.slice(0,M)}function h(_,T,P,f,M,S,R){var k=_.exports.sbrk,B=f+3&-4,K=k(B*M),Q=k(S.length),le=new Uint8Array(_.exports.memory.buffer);le.set(S,Q);var ee=T(K,f,M,Q,S.length);if(ee==0&&R&&R(K,B,M),P.set(le.subarray(K,K+f*M)),k(K-k(0)),ee!=0)throw new Error("Malformed buffer data: "+ee)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},b={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},v=[],y=0;function g(_){var T={object:new Worker(_),pending:0,requests:{}};return T.object.onmessage=function(P){var f=P.data;T.pending-=f.count,T.requests[f.id][f.action](f.value),delete T.requests[f.id]},T}function x(_){for(var T="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(n)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+w.name+";"+h.toString()+w.toString(),P=new Blob([T],{type:"text/javascript"}),f=URL.createObjectURL(P),M=v.length;M<_;++M)v[M]=g(f);for(var M=_;M<v.length;++M)v[M].object.postMessage({});v.length=_,URL.revokeObjectURL(f)}function m(_,T,P,f,M){for(var S=v[0],R=1;R<v.length;++R)v[R].pending<S.pending&&(S=v[R]);return new Promise(function(k,B){var K=new Uint8Array(P),Q=++y;S.pending+=_,S.requests[Q]={resolve:k,reject:B},S.object.postMessage({id:Q,count:_,size:T,source:K,mode:f,filter:M},[K.buffer])})}function w(_){var T=_.data;self.ready.then(function(P){if(!T.id)return self.close();try{var f=new Uint8Array(T.count*T.size);h(P,P.exports[T.mode],f,T.count,T.size,T.source,P.exports[T.filter]),self.postMessage({id:T.id,count:T.count,action:"resolve",value:f},[f.buffer])}catch(M){self.postMessage({id:T.id,count:T.count,action:"reject",value:M})}})}return{ready:s,supported:!0,useWorkers:function(_){x(_)},decodeVertexBuffer:function(_,T,P,f,M){h(r,r.exports.meshopt_decodeVertexBuffer,_,T,P,f,r.exports[l[M]])},decodeIndexBuffer:function(_,T,P,f){h(r,r.exports.meshopt_decodeIndexBuffer,_,T,P,f)},decodeIndexSequence:function(_,T,P,f){h(r,r.exports.meshopt_decodeIndexSequence,_,T,P,f)},decodeGltfBuffer:function(_,T,P,f,M,S){h(r,r.exports[b[M]],_,T,P,f,r.exports[l[S]])},decodeGltfBufferAsync:function(_,T,P,f,M){return v.length>0?m(_,T,P,b[f],l[M]):s.then(function(){var S=new Uint8Array(_*T);return h(r,r.exports[b[f]],S,_,T,P,r.exports[l[M]]),S})}}})();var F8=(function(){var u="b9H79Tebbbe;veC9Geueu9Geub9Gbb9Gsuuuuuuuuuuuu99uueu9Gvuuuuub9Gruuuuuuub9Gouuuuuue999Gvuuuuueu9Gzuuuuuuuuuuu99uuuub9Gquuuuuuu99uueu9GPuuuuuuuuuuu99uueu9Gquuuuuuuu99ueu9Gruuuuuu99eu9Gwuuuuuu99ueu9Giuuue999GDuuuuuuuuueu9Gkuuuuuuuu99uub9Gluuuueu9Gluuuub9Giuuueui3EdilvorlwDiqkrxmPszdHObAAbeAlve9Weiiviebeoweuecj:Gdkr:Sdmo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbz9TW79O9V9Wt9F79P9T9W29P9M95bw8E9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9OcttV9P9I91tW7bD8A9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9O9v9W9K9HtWbqQ9TW79O9V9Wt9F79P9T9W29P9M959t29V9W9W95bkX9TW79O9V9Wt9F79P9T9W29P9M959qV919UWbmQ9TW79O9V9Wt9F79P9T9W29P9M959q9V9P9Ut7bPX9TW79O9V9Wt9F79P9T9W29P9M959t9J9H2WbsP9TW79O9V9Wt9FVW9TW79Obza9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9WbA59TW79O9V9Wt9F9NW9UWV9HtW9q9V79Pt9P9V9U9sW9T9H9WbCl79IV9RbXDwebcekdKYq:p:1dElbzOk:Q:tekYue99iuQ99eui99Due99xue9:w998Jjjjjbcj;sb9Rgs8Kjjjjbcbhzasc:Cefcbc;Kbz:xjjjb8AdnabaeSmbabaeadcdtz:wjjjb8AkdnamcdGTmbalcrfci4cbyd;y:L:cjbHjjjjbbhHasc:Cefasyd;8egecdtfaHBdbasaecefBd;8ecbhlcbhednadTmbabheadhOinaHaeydbci4fcb86bbaeclfheaOcufgOmbkcbhlabheadhOinaHaeydbgAci4fgCaCRbbgCceaAcrGgAtV86bbaCcu7aA4ceGalfhlaeclfheaOcufgOmbkcualcdtalcFFFFi0Ehekaecbyd;y:L:cjbHjjjjbbhzasc:Cefasyd;8egecdtfazBdbasaecefBd;8ealcd4alfhOcehHinaHgecethHaeaO6mbkcbhXcuaecdtgOaecFFFFi0Ecbyd;y:L:cjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8eaHcFeaOz:xjjjbhQdnadTmbaecufhLcbhKindndnaQabaKcdtfgYydbgAc:v;t;h;Ev2aLGgOcdtfgCydbgHcuSmbceheinazaHcdtfydbaASmdaOaefhHaecefheaQaHaLGgOcdtfgCydbgHcu9hmbkkazaXcdtfaABdbaCaXBdbaXhHaXcefhXkaYaHBdbaKcefgKad9hmbkkaQcbyd;C:L:cjbH:bjjjbbasasyd;8ecufBd;8ekcbh8AcualcefgecdtaecFFFFi0Ecbyd;y:L:cjbHjjjjbbhKasc:Cefasyd;8egecdtfaKBdbasaKBdNeasaecefBd;8ecuadcitadcFFFFe0Ecbyd;y:L:cjbHjjjjbbhEasc:Cefasyd;8egecdtfaEBdbasaEBd:yeasaecefBd;8eascNefabadalcbz:cjjjbcualcdtgealcFFFFi0Eg3cbyd;y:L:cjbHjjjjbbhHasc:Cefasyd;8egOcdtfaHBdbasaOcefBd;8ea3cbyd;y:L:cjbHjjjjbbhXasc:Cefasyd;8egOcdtfaXBdbasaOcefBd;8eaHaXaialavazasc:Cefz:djjjbalcbyd;y:L:cjbHjjjjbbh5asc:Cefasyd;8egOcdtfa5BdbasaOcefBd;8ea3cbyd;y:L:cjbHjjjjbbhOasc:Cefasyd;8egAcdtfaOBdbasaAcefBd;8ea3cbyd;y:L:cjbHjjjjbbhAasc:Cefasyd;8egCcdtfaABdbasaCcefBd;8eaOcFeaez:xjjjbh8EaAcFeaez:xjjjbh8FdnalTmbindnaKa8AgAcefg8AcdtfydbgCaKaAcdtgefydbgOSmbaCaO9RhYaEaOcitfhaa8Faefhha8EaefhLcbhCindndnaaaCcitfydbgQaA9hmbaLaABdbahaABdbxekdnaKaQcdtggfgeclfydbgOaeydbgeSmbaOae9RhOaEaecitfheinaeydbaASmdaecwfheaOcufgOmbkka8FagfgeaAaQaeydbcuSEBdbaLaQaAaLydbcuSEBdbkaCcefgCaY9hmbkka8Aal9hmbkaHhOaXhAa8EhQa8FhCcbheindndnaeaOydbgL9hmbdnaeaAydbgL9hmbaQydbhLdnaCydbgYcu9hmbaLcu9hmba5aefcb86bbxikdnaYcuSmbaLcuSmbaeaYSmbaHaYcdtfydbaHaLcdtfydb9hmba5aefcd86bbxika5aefhadnaeaYSmbaeaLSmbaace86bbxikaacv86bbxdkdnaeaXaLcdtgYfydb9hmbdnaCydbgacuSmbaeaaSmbaQydbggcuSmbaeagSmba8FaYfydbghcuSmbahaLSmba8EaYfydbgYcuSmbaYaLSmbaHaacdtfydbgLaHaYcdtfydb9hmbaLaHagcdtfydbgYSmbaYaHahcdtfydb9hmba5aefcd86bbxika5aefcv86bbxdka5aefcv86bbxeka5aefa5aLfRbb86bbkaOclfhOaAclfhAaQclfhQaCclfhCalaecefge9hmbkdnamcaGTmbcbh8Jindndna5a8Jfg8KRbbg8Lc9:fPlbeebekdndndnaHa8Jcdtfydbgea8J9hmbcbhYcbh8MaqTmednazTmbcbh8Ma8JheinaqazaecdtgefydbfRbbce4a8MVceGh8MaXaefydbgea8J9hmbxikkcbh8Ma8JheinaqaefRbbce4a8MVceGh8MaXaecdtfydbgea8J9hmbxdkka5aefRbbhexeka8JheindnaKaecdtg8AfgeclfydbgOaeydbgeSmbaOae9RhgaEaecitfhhaHa8AfhacbhLinahaLcitfydbgQhednindnaKaecdtgCfgeclfydbgOaeydbgeSmbaOae9RhOaEaecitfheaaydbhAdninaHaeydbcdtfydbaASmeaecwfheaOcufgOTmdxbkkcbhexdkaXaCfydbgeaQ9hmbkcehekaYaeVhYaLcefgLag9hmbkkaXa8Afydbgea8J9hmbka8LclciaYceGEa8MEheka8Kae86bbka8Jcefg8Jal9hmbkkdnaqTmbdndnazTmbazheaHhOalhAindnaqaeydbfRbbceGTmba5aOydbfcv86bbkaeclfheaOclfhOaAcufgAmbxdkkaqheaHhOalhAindnaeRbbceGTmba5aOydbfcv86bbkaecefheaOclfhOaAcufgAmbkkaHhealhAa5hOindna5aeydbfRbbcv9hmbaOcv86bbkaeclfheaOcefhOaAcufgAmbkkamceGTmba5healhOindndnaeRbbcufPlbeebekaecv86bbkaecefheaOcufgOmbkkcbh8Ncualcx2alc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbh8Kasc:Cefasyd;8egecdtfa8KBdbasaecefBd;8eascbBd:qeas9cb83i1ea8Kaialavazasc1efz:ejjjbhydndnaDmbcbh8PcbhaxekcbhaawhecbhOindnaeIdbJbbbb9ETmbasaacdtfaOBdbaacefhakaeclfheaDaOcefgO9hmbkcuaaal2gecdtaecFFFFi0Ecbyd;y:L:cjbHjjjjbbh8Pasc:Cefasyd;8egecdtfa8PBdbasaecefBd;8ealTmbdnaambcbhaxekarcd4hgdnazTmbaacdthhcbhLa8PhYinaoazaLcdtfydbag2cdtfhQasheaYhOaahAinaOaQaeydbcdtgCfIdbawaCfIdbNUdbaeclfheaOclfhOaAcufgAmbkaYahfhYaLcefgLal9hmbxdkkaacdthhcbhLa8PhYinaoaLag2cdtfhQasheaYhOaahAinaOaQaeydbcdtgCfIdbawaCfIdbNUdbaeclfheaOclfhOaAcufgAmbkaYahfhYaLcefgLal9hmbkkcualc8S2gOalc;D;O;f8U0EgCcbyd;y:L:cjbHjjjjbbheasc:Cefasyd;8egAcdtfaeBdbasaAcefBd;8eaecbaOz:xjjjbhIcbh8RcbhgdnaaTmbcbh8NaCcbyd;y:L:cjbHjjjjbbhgasc:Cefasyd;8egecdtfagBdbasaecefBd;8eagcbaOz:xjjjb8Acuaaal2gecltgOaecFFFFb0Ecbyd;y:L:cjbHjjjjbbh8Rasc:Cefasyd;8egecdtfa8RBdbasaecefBd;8ea8RcbaOz:xjjjb8AamcjjjjdGTmbcualcltgealcFFFFb0Ecbyd;y:L:cjbHjjjjbbh8Nasc:Cefasyd;8egOcdtfa8NBdbasaOcefBd;8ea8Ncbaez:xjjjb8AkdnadTmbcbhQabhOina8KaOclfydbgLcx2fgeIdba8KaOydbgYcx2fgAIdbg8S:tgRa8KaOcwfydbghcx2fgCIdlaAIdlg8U:tg8VNaeIdla8U:tg8WaCIdba8S:tg8XN:tg8Ya8YNa8WaCIdwaAIdwg8Z:tg80NaeIdwa8Z:tg8Wa8VN:tg81a81Na8Wa8XNaRa80N:tg80a80NMMg8V:rhBa8Yh8Xa80h8Wa81hRdna8VJbbbb9EgATmba8YaB:vh8Xa80aB:vh8Wa81aB:vhRkaIaHaYcdtfydbgCc8S2fgeaRaB:rg8VaRNNg83aeIdbMUdbaea8Wa8Va8WNgUNg85aeIdlMUdlaea8Xa8Va8XNg86Ng87aeIdwMUdwaeaRaUNgUaeIdxMUdxaea86aRNg88aeIdzMUdzaea8Wa86Ng89aeIdCMUdCaeaRa8Va8Xa8ZNaRa8SNa8Ua8WNMM:mg8:Ng86NgRaeIdKMUdKaea8Wa86Ng8WaeId3MUd3aea8Xa86Ng8XaeIdaMUdaaea86a8:Ng86aeId8KMUd8Kaea8VaeIdyMUdyaIaHaLcdtfydbgLc8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdyaIaHahcdtfydbgYc8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdydna8NTmbdnaATmba8YaB:vh8Ya80aB:vh80a81aB:vh81ka8NaCcltfgeaBJbbbZNgRa80Ng8VaeIdlMUdlaeaRa8YNg8WaeIdwMUdwaeaRa81Ng8XaeIdbMUdbaeaRa8S:ma81Na8Ua80N:ta8Za8YN:tNgRaeIdxMUdxa8NaLcltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxa8NaYcltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxkaOcxfhOaQcifgQad6mbkkdnalTmbJq;x8J88J;n;m;m89J:v:;;w8ZamczGEamc;abGEh80cbhOaHhCazhQaIhea8KhAindnaOaCydb9hmbaOhLdnazTmbaQydbhLka80hRdnaqTmbJbbjZa80aqaLfRbbclGEhRkaecxfgLaLIdbJbbbbMUdbaeczfgLaLIdbJbbbbMUdbaecCfgLaLIdbJbbbbMUdbaeaRaecyfgLIdbg8YNgRaeIdbMUdbaeclfgYaRaYIdbMUdbaecwfgYaRaYIdbMUdbaecKfgYaYIdbaAIdbg8WaRN:tUdbaAcwfIdbh8Vaec3fgYaYIdbaRaAclfIdbg8XN:tUdbaecafgYaYIdbaRa8VN:tUdbaec8KfgYIdbh81aLa8YaRMUdbaYa81aRa8Va8VNa8Wa8WNa8Xa8XNMMNMUdbkaCclfhCaQclfhQaec8SfheaAcxfhAalaOcefgO9hmbkkdnadTmbcbh8AabhLinaba8AcdtfhYcbheindna5aLaefydbgCfRbbgOTmba5aYaec:G:G:cjbfydbcdtfydbgQfRbbcFeGgATmbdnaOclSghmbaOci6mbaAclSmbaAcd0mekdnaOcd0mba8EaCcdtfydbaQ9hmekdnaAcd0mba8FaQcdtfydbaC9hmekdndnahmbaAcl9hmekaOciSmeaAciSmekJbbbZJbbbZJbbacaAcdSEaOcdSEhUdna8KaYaec:K:G:cjbfydbcdtfydbcx2fgOIdwa8KaCcx2fgAIdwg86:tg8Sa8KaQcx2fghIdwa86:tg8Xa8XNahIdbaAIdbg8U:tg80a80NahIdlaAIdlg8Z:tg8Va8VNMMg81Na8Xa8Sa8XNaOIdba8U:tg83a80Na8VaOIdla8Z:tg85NMMg8WN:tg8Ya8YNa83a81Na80a8WN:tgRaRNa85a81Na8Va8WN:tg8Wa8WNMMgBJbbbb9ETmba8YaB:rgB:vh8Ya8WaB:vh8WaRaB:vhRkaUa81:rNgBa8Ya86NaRa8UNa8Za8WNMM:mg81Ng87a81Nh88a80a85Na8Va83N:tg81a81Na8Va8SNa8Xa85N:tg8Va8VNa8Xa83Na80a8SN:tg8Xa8XNMMg83:rh80a8Ya87Nh85a8Wa87Nh89aRa87Nh87a8WaBa8YNg8SNh8:a8SaRNhZaRaBa8WNgnNhca8Ya8SNh8Ya8WanNh8WaRaBaRNNh8Sdna83Jbbbb9ETmba81a80:vh81a8Xa80:vh8Xa8Va80:vh8VkaIaHaCcdtfydbc8S2fgOaOIdba8Sa8VaUa80:rNgRa8VNNMg80MUdbaOa8Wa8XaRa8XNg8SNMg83aOIdlMUdlaOa8Ya81aRa81Ng8WNMg8YaOIdwMUdwaOaca8Va8SNMg8SaOIdxMUdxaOaZa8Wa8VNMgUaOIdzMUdzaOa8:a8Xa8WNMg8WaOIdCMUdCaOa87a8VaRa81a86Na8Va8UNa8Za8XNMMg86:mNgRNMg8VaOIdKMUdKaOa89a8XaRNMg8XaOId3MUd3aOa85a81aRNMg81aOIdaMUdaaOa88a86aRN:tgRaOId8KMUd8KaOaBaOIdyMUdyaIaHaQcdtfydbc8S2fgOa80aOIdbMUdbaOa83aOIdlMUdlaOa8YaOIdwMUdwaOa8SaOIdxMUdxaOaUaOIdzMUdzaOa8WaOIdCMUdCaOa8VaOIdKMUdKaOa8XaOId3MUd3aOa81aOIdaMUdaaOaRaOId8KMUd8KaOaBaOIdyMUdykaeclfgecx9hmbkaLcxfhLa8Acifg8Aad6mbkkdnamcjeGTmbalTmbcbh9cindnaKa9cgecdtgOfydbghaKaecefg9ccdtfydbg8M9pmba8Kaecx2fhDaIaHaOfydbgCc8S2fh8AindnaHaEahcitfgeydbgLcdtfydbg8JaC0mbaeydlh8LcuhAaLheindnaKaecdtgYfgeclfydbgOaeydbgeSmbaOae9RhOaEaecitfheindnaHaeydbcdtfydbaC9hmbaAcu9hhQaLhAaQmbaeclfydbhAkaecwfheaOcufgOmbkkaXaYfydbgeaL9hmbkaAaLSmbaAcuSmba8KaLcx2fgeIdbaDIdbg81:tgRa8Ka8Lcx2fgOIdlaDIdlg80:tg8XNaeIdla80:tg8VaOIdba81:tg8YN:tg86a8KaAcx2fgAIdba81:tg8Za8VNaAIdla80:tg83aRN:tg8SNa8VaOIdwaDIdwgB:tg8UNaeIdwaB:tg8Wa8XN:tg85a83a8WNaAIdwaB:tg87a8VN:tgUNa8Wa8YNaRa8UN:tg88a87aRNa8Za8WN:tg89NMMa86a86Na85a85Na88a88NMM:rJ:A:z9z:;Na8Sa8SNaUaUNa89a89NMM:rN9Gmbdna8Ua8Wa8WNaRaRNa8Va8VNMMg8SNa8Wa8Ua8WNa8YaRNa8Va8XNMMg86N:tg8Ua8UNa8Ya8SNaRa86N:tg8Ya8YNa8Xa8SNa8Va86N:tg86a86NMMg8XJbbbb9ETmba8Ua8X:rg8X:vh8Ua86a8X:vh86a8Ya8X:vh8Yka8S:rg8Xa8UaBNa8Ya81Na80a86NMM:mgUNg85aUNhUa8Ua85Nh88a86a85Nh89a8Ya85Nh8:a86a8Xa8UNg85NhZa85a8YNhna8Ya8Xa86NgcNhJa8Ua85Nh8Ua86acNh86a8Ya8Xa8YNNh85dna87a8SNa8Wa87a8WNa8ZaRNa8Va83NMMg8YN:tg8Wa8WNa8Za8SNaRa8YN:tgRaRNa83a8SNa8Va8YN:tg8Va8VNMMg8YJbbbb9ETmba8Wa8Y:rg8Y:vh8Wa8Va8Y:vh8VaRa8Y:vhRka8Aa8AIdba85aRa8XaRNNMg8SMUdba8Aa86a8Va8Xa8VNg8ZNMg86a8AIdlMUdla8Aa8Ua8Wa8Xa8WNg8YNMg8Ua8AIdwMUdwa8AaJaRa8ZNMg8Za8AIdxMUdxa8Aana8YaRNMg83a8AIdzMUdza8AaZa8Va8YNMg85a8AIdCMUdCa8Aa8:aRa8Xa8WaBNaRa81Na80a8VNMMg81:mNg8YNMgRa8AIdKMUdKa8Aa89a8Va8YNMg8Va8AId3MUd3a8Aa88a8Wa8YNMg8Wa8AIdaMUdaa8AaUa81a8YN:tg8Ya8AId8KMUd8Ka8Aa8Xa8XMg8Xa8AIdyMUdyaIa8Jc8S2fgea8SaeIdbMUdbaea86aeIdlMUdlaea8UaeIdwMUdwaea8ZaeIdxMUdxaea83aeIdzMUdzaea85aeIdCMUdCaeaRaeIdKMUdKaea8VaeId3MUd3aea8WaeIdaMUdaaea8YaeId8KMUd8Kaea8XaeIdyMUdykahcefgha8M9hmbkka9cal9hmbkkdnadTmbaaTmbcbhYinJbbbbh80a8KabaYcdtfgeclfydbgLcx2fgOIdwa8Kaeydbghcx2fgAIdwg8Z:tg8Va8VNaOIdbaAIdbg83:tg8Wa8WNaOIdlaAIdlg85:tg8Xa8XNMMg8Sa8Kaecwfydbg8Acx2fgeIdwa8Z:tg8YNa8Va8YNa8WaeIdba83:tg81Na8XaeIdla85:tgBNMMgRa8VN:tJbbbbJbbjZa8Sa8Ya8YNa81a81NaBaBNMMg8UNaRaRN:tg86:va86Jbbbb9BEg86Nh88a8Ua8VNaRa8YN:ta86Nh89a8SaBNaRa8XN:ta86Nh8:a8Ua8XNaRaBN:ta86NhZa8Sa81NaRa8WN:ta86Nhna8Ua8WNaRa81N:ta86Nhca8WaBNa8Xa81N:tgRaRNa8Xa8YNa8VaBN:tgRaRNa8Va81Na8Wa8YN:tgRaRNMM:rJbbbZNhRa8Pahaa2g8JcdtfhOa8Pa8Aaa2g8McdtfhAa8PaLaa2gDcdtfhCa8Z:mhJa85:mh9ea83:mhTascjdfheaahQJbbbbhBJbbbbh86Jbbbbh8SJbbbbh8UJbbbbh8ZJbbbbh83Jbbbbh85Jbbbbh87JbbbbhUinaecwfaRa89aCIdbaOIdbg8Y:tg8XNa88aAIdba8Y:tg81NMg8VNUdbaeclfaRaZa8XNa8:a81NMg8WNUdbaeaRaca8XNana81NMg8XNUdbaecxfaRaJa8VNa9ea8WNa8YaTa8XNMMMg8YNUdbaRa8Va8WNNa8ZMh8ZaRa8Va8XNNa8UMh8UaRa8Wa8XNNa8SMh8SaRa8Ya8YNNaUMhUaRa8Va8YNNa87Mh87aRa8Wa8YNNa85Mh85aRa8Xa8YNNa83Mh83aRa8Va8VNNa86Mh86aRa8Wa8WNNaBMhBaRa8Xa8XNNa80Mh80aOclfhOaCclfhCaAclfhAaeczfheaQcufgQmbkagahc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyagaLc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyaga8Ac8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdya8Ra8JcltfhLcbhOaahCinaLaOfgeascjdfaOfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbka8RaDcltfhLcbhOaahCinaLaOfgeascjdfaOfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbka8Ra8McltfhLcbhOaahCinaLaOfgeascjdfaOfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbkaYcifgYad6mbkkcbhAdndnamcwGgSmbJbbbbh86cbh9hcbh9icbh6xekcbh9ha3cbyd;y:L:cjbHjjjjbbh6asc:Cefasyd;8egecdtfa6BdbasaecefBd;8ecua6alabadaHz:fjjjbgCcltaCcjjjjiGEcbyd;y:L:cjbHjjjjbbh9iasc:Cefasyd;8egecdtfa9iBdbasaecefBd;8ea9iaCa6a8Kalz:gjjjbJFFuuh86aCTmba9iheaChOinaeIdbgRa86a86aR9EEh86aeclfheaOcufgOmbkaCh9hkdnalTmbaKclfheaKydbhCa5hOalhQcbhAincbaeydbgLaC9RaORbbcpeGEaAfhAaOcefhOaeclfheaLhCaQcufgQmbkaAce4hAkcuadaA9Rcifg9kcx2a9kc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbh0asc:Cefasyd;8egecdtfa0BdbasaecefBd;8ecua9kcdta9kcFFFFi0Ecbyd;y:L:cjbHjjjjbbh9masc:Cefasyd;8egecdtfa9mBdbasaecefBd;8ea3cbyd;y:L:cjbHjjjjbbh9nasc:Cefasyd;8egecdtfa9nBdbasaecefBd;8ealcbyd;y:L:cjbHjjjjbbh9oasc:Cefasyd;8egecdtfa9oBdbasaecefBd;8eaxaxNayJbbjZamclGEg9pa9pN:vh87JbbbbhUdnadak9nmbdna9kci6mbamcjdGh9qaaclth9ra0cwfh9sJbbbbh85JbbbbhUinascNefabadalaHz:cjjjbabh8Acbh3cbh9tinaba9tcdtfh8McbheindnaHa8AaefydbgAcdtghfydbgCaHa8Maec:W:G:cjbfydbcdtfydbgOcdtg8JfydbgQSmba5aOfRbbgYco2a5aAfRbbgLfRb;a:G:cjbg8LaLco2aYfgDRb;a:G:cjbg9cVcFeGTmbdnaQaC9nmbaDRb;W:G:cjbcFeGmekdnaLcufcFeGce0mbaYTmba8EahfydbaO9hmekdnaLTmbaYcufcFeGce0mba8Fa8JfydbaA9hmeka0a3cx2fgCaOaAa9ccFeGgQEBdlaCaAaOaQEBdbaCaQa8LGcb9hBdwa3cefh3kaeclfgecx9hmbkdna9tcifg9tad9pmba8Acxfh8Aa3cifa9k9nmekka3TmdcbhDinaIaHa0aDcx2fghydbgLcdtgCfydbg8Jc8S2fgeIdwa8KahydlgYcx2fgOIdwg8WNaeIdzaOIdbg8XNaeIdaMgRaRMMa8WNaeIdlaOIdlg8YNaeIdCa8WNaeId3MgRaRMMa8YNaeIdba8XNaeIdxa8YNaeIdKMgRaRMMa8XNaeId8KMMM:lhRJbbbbJbbjZaeIdyg8V:va8VJbbbb9BEh8Vdndnahydwg8MmbJFFuuhBxekJbbbbJbbjZaIaHaYcdtfydbc8S2fgeIdyg81:va81Jbbbb9BEaeIdwa8KaLcx2fgOIdwg81NaeIdzaOIdbg80NaeIdaMgBaBMMa81NaeIdlaOIdlgBNaeIdCa81NaeId3Mg81a81MMaBNaeIdba80NaeIdxaBNaeIdKMg81a81MMa80NaeId8KMMM:lNhBka8VaRNh80dnaaTmbagaLc8S2fgAIdwa8WNaAIdza8XNaAIdaMgRaRMMa8WNaAIdla8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaYaa2gQcdtfhOa8RaLaa2g8AcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEh8Sdndna8MmbJbbbbhRxekagaYc8S2fgAIdwa8KaLcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Pa8AcdtfhOa8RaQcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEhRka80a8SMh80aBaRMhBdndndna5aLfRbbc9:fPibeedkdna8Fa8Ea8EaCfydbaYSEaXaCfydbgQcdtfydbgCcu9hmbaXaYcdtfydbhCkagaQc8S2fgAIdwa8KaCcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaCaa2g8AcdtfhOa8RaQaa2g8JcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEh8Sdndna8MmbJbbbbhRxekagaCc8S2fgAIdwa8KaQcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Pa8JcdtfhOa8Ra8AcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEhRka80a8SMh80aBaRMhBxdkaXaCfydbgCaLSmbaHaYcdtfydbh8Aindndna8EaCcdtgQfydbgecuSmbaHaecdtfydba8ASmekdna8FaQfydbgecuSmbaHaecdtfydba8ASmekaYhekagaCc8S2fgAIdwa8Kaecx2fgOIdwg8WNaAIdzaOIdbg8XNaAIdaMgRaRMMa8WNaAIdlaOIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Paeaa2cdtfhOa8RaCaa2cltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbka80aR:lgRa81aRa819DEaRa9qEMh80aXaQfydbgCaL9hmbkkdna5aYfRbbgeciSmbaecl9hmeka8MTmbaXaYcdtfydbgCaYSmbindndna8EaCcdtgQfydbgecuSmbaHaecdtfydba8JSmekdna8FaQfydbgecuSmbaHaecdtfydba8JSmekaLhekagaCc8S2fgAIdwa8Kaecx2fgOIdwg8WNaAIdzaOIdbg8XNaAIdaMgRaRMMa8WNaAIdlaOIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Paeaa2cdtfhOa8RaCaa2cltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaBaR:lgRa81aRa819DEaRa9qEMhBaXaQfydbgCaY9hmbkkahaBa80aBa809DgeEUdwahaLaYaea8Mcb9hGgeEBdlahaYaLaeEBdbaDcefgDa39hmbkascjdfcbcj;qbz:xjjjb8Aa9shea3hOinascjdfaeydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbcefBdbaecxfheaOcufgOmbkcbhecbhOinascjdfaefgAydbhCaAaOBdbaCaOfhOaeclfgecj;qb9hmbkcbhea9shOinascjdfaOydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbgAcefBdba9maAcdtfaeBdbaOcxfhOa3aecefge9hmbkadak9RgAci9Uh9udnalTmbcbhea9nhOinaOaeBdbaOclfhOalaecefge9hmbkkcbh9va9ocbalz:xjjjbh9caAcO9Uh9wa9uce4h9tcbh8Lcbh8Mdnina0a9ma8Mcdtfydbcx2fg8JIdwgRa879Emea8La9u9pmeJFFuuh8Vdna9ta39pmba0a9ma9tcdtfydbcx2fIdwJbb;aZNh8VkdnaRa8V9ETmbaRaU9ETmba8La9w0mdkdna9caHa8JydlgDcdtg9xfg8AydbgAfg9yRbba9caHa8Jydbghcdtg9zfydbgefg9ARbbVmba5ahfRbbh9BdndnaKaecdtfgOclfydbgCaOydbgOSmbaCaO9RhCa8KaAcx2fhLa8Kaecx2fhYaEaOcitfheindna9naeydbcdtfydbgOaASmba9naeclfydbcdtfydbgQaASmbaOaQSmba8KaQcx2fgQIdba8KaOcx2fgOIdbg8W:tgRaYIdlaOIdlg8X:tg80NaQIdla8X:tg8VaYIdba8W:tgBN:tg8YaRaLIdla8X:tg8SNa8VaLIdba8W:tg8UN:tg8XNa8VaYIdwaOIdwg81:tg8ZNaQIdwa81:tg8Wa80N:tg80a8VaLIdwa81:tg83Na8Wa8SN:tg8VNa8WaBNaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9FmikaecwfheaCcufgCmbkkdndna9Bc99fcFeGce0mba9na9zfaDBdbaXa9zfydbgeahSmeina8AydbhAdndna8EaecdtgOfydbgecuSmbaHaecdtfydbaASmekdna8FaOfydbgecuSmbaHaecdtfydbaASmekaDheka9naOfaeBdbaXaOfydbgeah9hmbxdkkdndna9BcFeGcdSmbaDhexekdna8Fa8Ea8Ea9zfydbaDSEaXa9zfydbghcdtfydbgecu9hmbaXa9xfydbheka9na9zfaDBdbka9nahcdtfaeBdbka9Ace86bba9yce86bba8JIdwgRaUaUaR9DEhUa9vcefh9vcecda9BcFeGceSEa8Lfh8Lxeka9tcefh9tka8Mcefg8Ma39hmbkka9vTmddnalTmbcbhLcbhhindna9nahcdtgefydbgAahSmbaHaAcdtfydbh8AdnahaHaefydb9hg8JmbaIa8Ac8S2fgeaIahc8S2fgOIdbaeIdbMUdbaeaOIdlaeIdlMUdlaeaOIdwaeIdwMUdwaeaOIdxaeIdxMUdxaeaOIdzaeIdzMUdzaeaOIdCaeIdCMUdCaeaOIdKaeIdKMUdKaeaOId3aeId3MUd3aeaOIdaaeIdaMUdaaeaOId8KaeId8KMUd8KaeaOIdyaeIdyMUdya8NTmba8Na8Acltfgea8NahcltfgOIdbaeIdbMUdbaeaOIdlaeIdlMUdlaeaOIdwaeIdwMUdwaeaOIdxaeIdxMUdxkaaTmbagaAc8S2fgeagahc8S2g8MfgOIdbaeIdbMUdbaeaOIdlaeIdlMUdlaeaOIdwaeIdwMUdwaeaOIdxaeIdxMUdxaeaOIdzaeIdzMUdzaeaOIdCaeIdCMUdCaeaOIdKaeIdKMUdKaeaOId3aeId3MUd3aeaOIdaaeIdaMUdaaeaOId8KaeId8KMUd8KaeaOIdyaeIdyMUdya9raA2hYa8RhOaahCinaOaYfgeaOaLfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbka8JmbJbbbbJbbjZaIa8MfgeIdygR:vaRJbbbb9BEaeIdwa8Ka8Acx2fgOIdwgRNaeIdzaOIdbg8VNaeIdaMg8Wa8WMMaRNaeIdlaOIdlg8WNaeIdCaRNaeId3MgRaRMMa8WNaeIdba8VNaeIdxa8WNaeIdKMgRaRMMa8VNaeId8KMMM:lNgRa85a85aR9DEh85kaLa9rfhLahcefghal9hmbkcbhOa8EheindnaeydbgAcuSmbdnaOa9naAcdtgCfydbgA9hmbcuhAa8EaCfydbgCcuSmba9naCcdtfydbhAkaeaABdbkaeclfhealaOcefgO9hmbkcbhOa8FheindnaeydbgAcuSmbdnaOa9naAcdtgCfydbgA9hmbcuhAa8FaCfydbgCcuSmba9naCcdtfydbhAkaeaABdbkaeclfhealaOcefgO9hmbkka85aUaaEh85cbhOabhecbhAindnaHa9naeydbcdtfydbgLcdtfydbgCaHa9naeclfydbcdtfydbgYcdtfydbgQSmbaCaHa9naecwfydbcdtfydbg8AcdtfydbghSmbaQahSmbabaOcdtfgCaLBdbaCcwfa8ABdbaCclfaYBdbaOcifhOkaecxfheaAcifgAad6mbkdndnaSmbaOhdxekdnaOak0mbaOhdxekdna86a859FmbaOhdxekJFFuuh86cbhdabhecbhAindna9ia6aeydbgCcdtfydbcdtfIdbgRa859ETmbaeclf8Pdbh9CabadcdtfgQaCBdbaQclfa9C83dbaRa86a86aR9EEh86adcifhdkaecxfheaAcifgAaO6mbkkadak0mbxdkkascNefabadalaHz:cjjjbkdndnadak0mbadhYxekdnaSmbadhYxekdna86a879FmbadhYxekcehQina86Jbb;aZNgRa87aRa879DEh8WJbbbbhRdna9hTmba9ihea9hhOinaeIdbg8VaRa8Va8W9FEaRa8VaR9EEhRaeclfheaOcufgOmbkkJFFuuh86cbhYabhecbhOindna9ia6aeydbgAcdtfydbcdtfIdbg8Va8W9ETmbaeclf8Pdbh9CabaYcdtfgCaABdbaCclfa9C83dba8Va86a86a8V9EEh86aYcifhYkaecxfheaOcifgOad6mbkdnaQaYad9hVceGmbadhYxdkaRaUaUaR9DEhUaYak9nmecbhQaYhda86a879FmbkkdnamcjjjjdGTmba9ocbalz:xjjjbh8AdnaYTmbabheaYhOina8AaeydbgAfce86bba8AaHaAcdtfydbfce86bbaeclfheaOcufgOmbkkascNefabaYalaHz:cjjjbdndnalTmbcbhCindna8AaCfRbbTmbdna5aCfRbbPlbeebekdnaHaCcdtgLfydbgeaCSmba8KaCcx2fgOa8Kaecx2fgeydwBdwaOae8Pdb83dbxekaIaCc8S2fgQIdygnanJL:3;rUNgRMh87aQIdwgxaRMh8SaQIdlg9DaRMh8UaQIdbg9EaRMh81aQIdag9FaRa8KaCcx2fg8JIdwg88N:th8ZaQId3g9GaRa8JIdlg89N:th83aQIdKg9Ha8JIdbg8:aRN:th80JbbbbhZaQIdCg9IJbbbbMh85aQIdzg9JJbbbbMhBaQIdxg9KJbbbbMh86dndnaaTmbaChAinJbbbba87agaAc8S2fgOIdygR:vaRJbbbb9BEhRa8RaAaa2cltfheaOIdaa87Na8ZMh8ZaOId3a87Na83Mh83aOIdKa87Na80Mh80aOIdCa87Na85Mh85aOIdza87NaBMhBaOIdxa87Na86Mh86aOIdwa87Na8SMh8SaOIdla87Na8UMh8UaOIdba87Na81Mh81aahOina8ZaecwfIdbg8VaecxfIdbg8YNaRN:th8Za83aeclfIdbg8Wa8YNaRN:th83a85a8Wa8VNaRN:th85a81aeIdbg8Xa8XNaRN:th81a80a8Xa8YNaRN:th80aBa8Xa8VNaRN:thBa86a8Xa8WNaRN:th86a8Sa8Va8VNaRN:th8Sa8Ua8Wa8WNaRN:th8UaeczfheaOcufgOmbkaXaAcdtfydbgAaC9hmbka8NTmba8NaCcltfgeIdxhTaeIdwhcaeIdlhJaeIdbhRxekJbbbbhTJbbbbhcJbbbbhJJbbbbhRkaBa81:vg8Wa80Na8Z:ta85aBa86a81:vg8VN:tg8Za8Ua86a8VN:tg8Y:vg8Xa8Va80Na83:tg8UN:th83acaRa8WN:taJaRa8VN:tg86a8XN:tg85a8SaBa8WN:ta8Za8XN:tgB:vg8S:mh8Za86a8Y:vgc:mhJdnJbbbbaRaRa81:vg9eN:ta86acN:ta85a8SN:tg86:la87J:983:g81NgR9ETmba8Za83NaJa8UNa9ea80NaT:tMMa86:vhZka81:laR9ETmba8Y:laR9ETmbaB:laR9ETmba9e:maZNa8W:ma8ZaZNa83aB:vMgBNa8V:maJaZNa8X:maBNa8Ua8Y:vMMg85Na80:ma81:vMMMh87aKaLfgeclfydbgOaeydbge9RhhaEaecitfhLJbbbbhRdnaOaeSg8MmbJbbbbhRaLheahhAina8Kaeclfydbcx2fgOIdwa88:tg8Va8VNaOIdba8::tg8Va8VNaOIdla89:tg8Va8VNMMg8Va8Kaeydbcx2fgOIdwa88:tg8Wa8WNaOIdba8::tg8Wa8WNaOIdla89:tg8Wa8WNMMg8WaRaRa8W9DEgRaRa8V9DEhRaecwfheaAcufgAmbkaR:rgRaRNhRkaBa88:tg8Va8VNa87a8::tg8Va8VNa85a89:tg8Va8VNMMaR9EmbaQId8KhZdna8Mmbina8KaLclfydbcx2fgeIdba8KaLydbcx2fgOIdbg8W:tgRa89aOIdlg8X:tg80NaeIdla8X:tg8Va8:a8W:tg86N:tg8YaRa85a8X:tg8SNa8Va87a8W:tg8UN:tg8XNa8Va88aOIdwg81:tg8ZNaeIdwa81:tg8Wa80N:tg80a8VaBa81:tg83Na8Wa8SN:tg8VNa8Wa86NaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9FmdaLcwfhLahcufghmbkkJbbbbJbbjZan:vanJbbbb9BEgRaxaBNa9Ja87Na9FMg8Va8VMMaBNa9Da85Na9IaBNa9GMg8Va8VMMa85Na9Ea87Na9Ka85Na9HMg8Va8VMMa87NaZMMM:lNaRaxa88Na9Ja8:Na9FMg8Va8VMMa88Na9Da89Na9Ia88Na9GMg8Va8VMMa89Na9Ea8:Na9Ka89Na9HMg8Va8VMMa8:NaZMMM:lNJbb;aZNJ:983:g81M9Emba8JaBUdwa8Ja85Udla8Ja87UdbkaCcefgCal9hmbkdnaambcbhaxdkcbhQindna8AaQfRbbTmbaHaQcdtgefydbaQ9hmba5aQfhhaXaefh8Ja8KaQcx2fhAa8PaQaa2cdtfh8McbhEincuhCdnahRbbc99fcFeGce0mbaQhCa8JydbgeaQSmba8PaEcdtgOfhLa8MaOfIdbhRaQhCinaChOcuhCdnaLaeaa2cdtfIdbaR9CmbaOcuSmbaOhCagaec8S2fIdyagaOc8S2fIdy9ETmbaehCkaXaecdtfydbgeaQ9hmbkka8PaEcdtfhLa8RaEcltfhKaQheinaLaeaa2cdtfJbbbbJbbjZagaeaCaCcuSEgOc8S2fIdygR:vaRJbbbb9BEaKaOaa2cltfgOIdwaAIdwNaOIdbaAIdbNaOIdlaAIdlNMMaOIdxMNUdbaXaecdtfydbgeaQ9hmbkaEcefgEaa9hmbkkaQcefgQal9hmbxdkkaambcbhakaiavaoarawaaala8Ka8Pazasayasc1efa5a8Aaqz:hjjjbkdnamcjjjjlGTmbazmbaYTmbabhecbhLina5aeydbgAfRbbc3thQaecwfgXydbhHcjjjj94hCdna8EaAcdtgEfydbaeclfgKydbgOSmbcjjjj94cba8FaOcdtfydbaASEhCkaeaQaCVaAVBdba5aOfRbbc3thacjjjj94hCcjjjj94hQdna8EaOcdtfydbaHSmbcjjjj94cba8FaHcdtfydbaOSEhQkaKaaaQVaOVBdba5aHfRbbc3thOdna8EaHcdtfydbaASmbcjjjj94cba8FaEfydbaHSEhCkaXaOaCVaHVBdbaecxfheaLcifgLaY6mbkkdnazTmbaYTmbaYheinabazabydbcdtfydbBdbabclfhbaecufgembkkdnaPTmbaPa9paU:rNUdbkdnasyd;8egHTmbaHcdtasc:Ceffc98fheinaeydbcbyd;C:L:cjbH:bjjjbbaec98fheaHcufgHmbkkascj;sbf8KjjjjbaYk;Yieouabydlhvabydbclfcbaicdtz:xjjjbhoadci9UhrdnadTmbdnalTmbaehwadhDinaoalawydbcdtfydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbxdkkaehwadhDinaoawydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbkkdnaiTmbcbhDaohwinawydbhqawaDBdbawclfhwaqaDfhDaicufgimbkkdnadci6mbinaecwfydbhwaeclfydbhDaeydbhidnalTmbalawcdtfydbhwalaDcdtfydbhDalaicdtfydbhikavaoaicdtfgqydbcitfaDBdbavaqydbcitfawBdlaqaqydbcefBdbavaoaDcdtfgqydbcitfawBdbavaqydbcitfaiBdlaqaqydbcefBdbavaoawcdtfgwydbcitfaiBdbavawydbcitfaDBdlawawydbcefBdbaecxfhearcufgrmbkkabydbcbBdbk:todDue99aicd4aifhrcehwinawgDcethwaDar6mbkcuaDcdtgraDcFFFFi0Ecbyd;y:L:cjbHjjjjbbhwaoaoyd9GgqcefBd9GaoaqcdtfawBdbawcFearz:xjjjbhkdnaiTmbalcd4hlaDcufhxcbhminamhDdnavTmbavamcdtfydbhDkcbadaDal2cdtfgDydlgwawcjjjj94SEgwcH4aw7c:F:b:DD2cbaDydbgwawcjjjj94SEgwcH4aw7c;D;O:B8J27cbaDydwgDaDcjjjj94SEgDcH4aD7c:3F;N8N27axGhwamcdthPdndndnavTmbakawcdtfgrydbgDcuSmeadavaPfydbal2cdtfgsIdbhzcehqinaqhrdnadavaDcdtfydbal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmlkarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbxdkkakawcdtfgrydbgDcuSmbadamal2cdtfgsIdbhzcehqinaqhrdnadaDal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmikarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbkkaramBdbamhDkabaPfaDBdbamcefgmai9hmbkkakcbyd;C:L:cjbH:bjjjbbaoaoyd9GcufBd9GdnaeTmbaiTmbcbhDaehwinawaDBdbawclfhwaiaDcefgD9hmbkcbhDaehwindnaDabydbgrSmbawaearcdtfgrydbBdbaraDBdbkabclfhbawclfhwaiaDcefgD9hmbkkk;:odvuv998Jjjjjbca9Rgocbyd1:G:cjbBdKaocb8Pdj:G:cjb83izaocbydN:G:cjbBdwaocb8Pd:m:G:cjb83ibdnadTmbaicd4hrdnabmbdnalTmbcbhwinaealawcdtfydbar2cdtfhDcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxikkarcdthwcbhDincbhiinaoczfaifgqaeaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaeawfheaDcefgDad9hmbxdkkdnalTmbcbhwinabawcx2fgiaealawcdtfydbar2cdtfgDIdbUdbaiaDIdlUdlaiaDIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxdkkarcdthlcbhwaehDinabawcx2fgiaeawar2cdtfgqIdbUdbaiaqIdlUdlaiaqIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaDalfhDawcefgwad9hmbkkJbbbbaoIdbaoIdzgx:tgkakJbbbb9DEgkaoIdlaoIdCgm:tgPaPak9DEgkaoIdwaoIdKgP:tgsasak9DEhsdnabTmbadTmbJbbbbJbbjZas:vasJbbbb9BEhkinabakabIdbax:tNUdbabclfgoakaoIdbam:tNUdbabcwfgoakaoIdbaP:tNUdbabcxfhbadcufgdmbkkdnavTmbavaPUdwavamUdlavaxUdbkask:WlewudnaeTmbcbhvabhoinaoavBdbaoclfhoaeavcefgv9hmbkkdnaiTmbcbhrinadarcdtfhwcbhDinalawaDcdtgvyd:G:G:cjbcdtfydbcdtfydbhodnalawavfydbcdtfydbgqabaqcdtfgkydbgvSmbinakabavgqcdtfgxydbgvBdbaxhkaqav9hmbkkdnaoabaocdtfgkydbgvSmbinakabavgocdtfgxydbgvBdbaxhkaoav9hmbkkdnaqaoSmbabaqaoaqao0Ecdtfaqaoaqao6EBdbkaDcefgDci9hmbkarcifgrai6mbkkdnaembcbskcbhxindnalaxcdtgvfydbax9hmbaxhodnaxabavfgDydbgvSmbaDhqinaqabavgocdtfgkydbgvBdbakhqaoav9hmbkkaDaoBdbkaxcefgxae9hmbkcbhkabhvcbhoindndnaoalydbgq9hmbdnaoavydbgq9hmbavakBdbakcefhkxdkavabaqcdtfydbBdbxekavabaqcdtfydbBdbkalclfhlavclfhvaeaocefgo9hmbkakk;jiilud99euabcbaecltz:xjjjbhvdnalTmbadhoaihralhwinarcwfIdbhDarclfIdbhqavaoydbcltfgkarIdbakIdbMUdbakaqakIdlMUdlakaDakIdwMUdwakakIdxJbbjZMUdxaoclfhoarcxfhrawcufgwmbkkdnaeTmbavhkaehrinakcxfgoIdbhDaocbBdbakakIdbJbbbbJbbjZaD:vaDJbbbb9BEgDNUdbakclfgoaDaoIdbNUdbakcwfgoaDaoIdbNUdbakczfhkarcufgrmbkkdnalTmbinavadydbcltfgkaicwfIdbakIdw:tgDaDNaiIdbakIdb:tgDaDNaiclfIdbakIdl:tgDaDNMMgDakIdxgqaqaD9DEUdxadclfhdaicxfhialcufglmbkkdnaeTmbavcxfhkinabakIdbUdbakczfhkabclfhbaecufgembkkk:moerudnaoTmbaecd4hzdnavTmbaicd4hHavcdthOcbhAindnaPaAfRbbTmbaAhednaDTmbaDaAcdtfydbhekdnasTmbasaefRbbceGmekdnamaAfRbbcvSmbabaeaz2cdtfgiaraAcx2fgCIdbakNaxIdbMUdbaiaCIdlakNaxIdlMUdlaiaCIdwakNaxIdwMUdwkadaeaH2cdtfhXaqheawhiavhCinaXaeydbcdtgQfaiIdbalaQfIdb:vUdbaeclfheaiclfhiaCcufgCmbkkawaOfhwaAcefgAao9hmbxdkkdnasmbcbheaDhiindnaPaefRbbTmbaehCdnaDTmbaiydbhCkamaefRbbcvSmbabaCaz2cdtfgCarIdbakNaxIdbMUdbaCarclfIdbakNaxIdlMUdlaCarcwfIdbakNaxIdwMUdwkaiclfhiarcxfhraoaecefge9hmbxdkkdnaDTmbindnaPRbbTmbasaDydbgefRbbceGmbamRbbcvSmbabaeaz2cdtfgearIdbakNaxIdbMUdbaearclfIdbakNaxIdlMUdlaearcwfIdbakNaxIdwMUdwkaPcefhPaDclfhDamcefhmarcxfhraocufgombxdkkazcdthicbheindnaPaefRbbTmbasaefRbbceGmbamaefRbbcvSmbabarIdbakNaxIdbMUdbabclfarclfIdbakNaxIdlMUdbabcwfarcwfIdbakNaxIdwMUdbkarcxfhrabaifhbaoaecefge9hmbkkk8MbabaeadaialavcbcbcbcbcbaoarawaDz:bjjjbk8MbabaeadaialavaoarawaDaqakaxamaPz:bjjjbkRbababaeadaialavaoarawaDaqakaxcjjjjdVamz:bjjjbk:vgoque99due99duq998Jjjjjbc;Wb9Rgq8Kjjjjbcbhkaqcxfcbc;Kbz:xjjjb8Aaqcualcx2alc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbgxBdxaqceBd2axaialavcbcbz:ejjjb8AaqcualcdtalcFFFFi0Egmcbyd;y:L:cjbHjjjjbbgiBdzaqcdBd2dndnJFF959eJbbjZawJbbjZawJbbjZ9DE:vawJ9VO:d869DEgw:lJbbb9p9DTmbaw:OhPxekcjjjj94hPkadci9Uhsarco9UhzdndnaombaPcd9imekdnalTmbaPcuf:YhwdnaoTmbcbhvaihHaxhOindndnaoavfRbbceGTmbavcjjjjlVhAxekdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHaOcxfhOalavcefgv9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkadTmbcbhkaehvcbhOinakaiavclfydbcdtfydbgHaiavcwfydbcdtfydbgA9haiavydbcdtfydbgXaH9haXaA9hGGfhkavcxfhvaOcifgOad6mbkkarci9UhQdndnaz:Z:rJbbbZMgw:lJbbb9p9DTmbaw:Ohvxekcjjjj94hvkaQ:ZhLcbhKc:bwhzdninakaQ9pmeazaP9Rcd9imeavazcufgOavaO9iEaPcefavaP9kEhYdnalTmbaYcuf:YhwdnaoTmbcbhOaihHaxhvindndnaoaOfRbbceGTmbaOcjjjjlVhAxekdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHavcxfhvalaOcefgO9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkcbhOdnadTmbaehvcbhHinaOaiavclfydbcdtfydbgAaiavcwfydbcdtfydbgX9haiavydbcdtfydbgraA9haraX9hGGfhOavcxfhvaHcifgHad6mbkkdnas:ZgCaL:taY:Ygwaz:Y:tg8ANak:ZgEaO:Zg3:tNaEaL:tawaP:Y:tg5Na3aC:tNMg8EJbbbb9BmbaCaE:ta5a8Aa3aL:tNNNa8E:vawMhwkdndnaOaQ0mbaOhkaYhPxekaOhsaYhzkdndnaKcl0mbdnawJbbbZMgw:lJbbb9p9DTmbaw:Ohvxdkcjjjj94hvxekaPazfcd9ThvkaKcefgKcs9hmbkkdndndnakmbJbbjZhwcbhOcdhvaDmexdkalcd4alfhHcehOinaOgvcethOavaH6mbkaqcuavcdtavcFFFFi0Ecbyd;y:L:cjbHjjjjbbgYBdCaqciBd2aqamcbyd;y:L:cjbHjjjjbbgzBdKaqclBd2dnalTmbaPcuf:YhwdnaoTmbcbhOaihAaxhHindndnaoaOfRbbceGTmbaOcjjjjlVhXxekdndnaHclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqthXdndnaHcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarVhXdndnaHIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarcCtVhXkaAaXBdbaAclfhAaHcxfhHalaOcefgO9hmbxdkkaxhOaihHalhAindndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcCthXdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkarcqtaXVhXdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaHaXarVBdbaOcxfhOaHclfhHaAcufgAmbkkaqcuaYavazaialz:mjjjbgXc8S2gvaXc;D;O;f8U0Ecbyd;y:L:cjbHjjjjbbgiBd3aqcvBd2aicbavz:xjjjbhOdnadTmbcbhraehiinaxaiclfydbgocx2fgvIdbaxaiydbgPcx2fgHIdbg3:tgCaxaicwfydbgYcx2fgAIdlaHIdlg8A:tgwNavIdla8A:tgEaAIdba3:tg8EN:tgLaLNaEaAIdwaHIdwg5:tg8FNavIdwa5:tgEawN:tgwawNaEa8ENaCa8FN:tgCaCNMMg8E:rhEJbbnnJbbjZazaPcdtfydbgvazaocdtfydbgASavazaYcdtfydbgoSGgHEh8Fdna8EJbbbb9ETmbaLaE:vhLaCaE:vhCawaE:vhwkaOavc8S2fgvavIdbawa8FaE:rNgEawNNg8FMUdbavaCaEaCNgaNghavIdlMUdlavaLaEaLNg8ENggavIdwMUdwavawaaNgaavIdxMUdxava8EawNg8JavIdzMUdzavaCa8ENg8EavIdCMUdCavawaEaLa5Nawa3Na8AaCNMM:mg8ANg3NgwavIdKMUdKavaCa3NgCavId3MUd3avaLa3NgLavIdaMUdaava3a8ANg3avId8KMUd8KavaEavIdyMUdydnaHmbaOaAc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdyaOaoc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdykaicxfhiarcifgrad6mbkkcbhAaqcuaXcdtgvaXcFFFFi0Egicbyd;y:L:cjbHjjjjbbgHBdaaqcoBd2aqaicbyd;y:L:cjbHjjjjbbgiBd8KaqcrBd2aHcFeavz:xjjjbhPdnalTmbazhHinJbbbbJbbjZaOaHydbgrc8S2fgvIdygw:vawJbbbb9BEavIdwaxcwfIdbgwNavIdzaxIdbgCNavIdaMgLaLMMawNavIdlaxclfIdbgLNavIdCawNavId3MgwawMMaLNavIdbaCNavIdxaLNavIdKMgwawMMaCNavId8KMMM:lNhwdndnaParcdtgvfgrydbcuSmbaiavfIdbaw9ETmekaraABdbaiavfawUdbkaHclfhHaxcxfhxalaAcefgA9hmbkkdndnaXmbJbbbbhwxekJbbbbhwinaiIdbgCawawaC9DEhwaiclfhiaXcufgXmbkaw:rhwkakcd4akfhOcehiinaigvcethiavaO6mbkcbhOaqcuavcdtgiavcFFFFi0Ecbyd;y:L:cjbHjjjjbbgHBdyaHcFeaiz:xjjjbhXdnadTmbavcufhrcbhkcbhxindnazaeaxcdtfgvydbcdtfydbgiazavclfydbcdtfydbgOSmbaiazavcwfydbcdtfydbgvSmbaOavSmbaPavcdtfydbhAdndnaPaOcdtfydbgvaPaicdtfydbgi9pmbavaA9pmbaAhlaihoavhAxekdnaAai9pmbaAav9pmbaihlavhoxekavhlaAhoaihAkabakcx2fgvaABdbavcwfaoBdbavclfalBdbdnaXaoc:3F;N8N2alc:F:b:DD27aAc;D;O:B8J27arGgOcdtfgvydbgicuSmbcehHinaHhvdnabaicx2fgiydbaA9hmbaiydlal9hmbaiydwaoSmikavcefhHaXaOavfarGgOcdtfgvydbgicu9hmbkkavakBdbakcefhkkaxcifgxad6mbkakci2hOkcwhvaDTmekaDawUdbkavcdthvaqcxfc98fhiinaiavfydbcbyd;C:L:cjbH:bjjjbbavc98fgvmbkaqc;Wbf8KjjjjbaOk:0iewuabcFeaecdtz:xjjjbhbdnalmbcbskaecufhvdndnaiTmbcbhocbhrindndndnabaiarcdtgwfydbgDcm4aD7c:v;t;h;Ev2gecs4ae7avGgqcdtfgkydbgxcuSmbceheinaiaxcdtgxfydbaDSmdaqaefhxaecefheabaxavGgqcdtfgkydbgxcu9hmbkkakarBdbaoheaocefhoxekadaxfydbhekadawfaeBdbarcefgral9hmbxdkkcbhocbhDindnabaDcm4aD7c:v;t;h;Ev2gecs4ae7avGgqcdtfgkydbgxcuSmbaxaDSmbceheinabaqaefavGgqcdtfgkydbgxcuSmeaecefheaxaD9hmbkkdndnaxcu9hmbakaDBdbaoheaocefhoxekadaxcdtfydbhekadaDcdtfaeBdbaDcefgDal9hmbkkaok:3ldrue9:8Jjjjjbc;Wb9Rgr8Kjjjjbcbhwarcxfcbc;Kbz:xjjjb8AdnabaeSmbabaeadcdtz:wjjjb8AkarcualcdtalcFFFFi0EgDcbyd;y:L:cjbHjjjjbbgqBdxarceBd2aqcbaialavcbarcxfz:djjjbcualcx2alc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbhkarcxfaryd2gxcdtfakBdbaraxcefgmBd2akaialavcbcbz:ejjjb8AarcxfamcdtfaDcbyd;y:L:cjbHjjjjbbgiBdbaraxcdfgvBd2arcxfavcdtfcuaialaeadaqz:fjjjbgecltaecjjjjiGEcbyd;y:L:cjbHjjjjbbgqBdbaqaeaiakalz:gjjjbaxcifhkdnadTmbaoaoNhocbhwabhlcbheindnaqaialydbgvcdtfydbcdtfIdbao9ETmbalclf8PdbhPabawcdtfgDavBdbaDclfaP83dbawcifhwkalcxfhlaecifgead6mbkkdnakTmbaxcdtarcxffcwfhlinalydbcbyd;C:L:cjbH:bjjjbbalc98fhlakcufgkmbkkarc;Wbf8Kjjjjbawk;lOoDud99oue99vuv998Jjjjjbc;Wb9Rgw8KjjjjbdndnarmbcbhDxekawcxfcbc;Kbz:xjjjb8Aawcuadcx2adc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbgqBdxawceBd2aqaeadaicbcbz:ejjjb8AawcuadcdtadcFFFFi0Egkcbyd;y:L:cjbHjjjjbbgxBdzawcdBd2adcd4adfhecehiinaigmcethiamae6mbkcbhPawcuamcdtgsamcFFFFi0Ecbyd;y:L:cjbHjjjjbbgzBdCawciBd2dndnar:ZgH:rJbbbZMgO:lJbbb9p9DTmbaO:Ohixekcjjjj94hikamcufhAc:bwhCcbhXadhQcbhLinaiaCcufgeaiae9iEaPcefaiaP9kEhDdndnadTmbaDcuf:YhOaqhiaxheadhKindndnaiIdbaONJbbbZMgY:lJbbb9p9DTmbaY:Oh8Axekcjjjj94h8Aka8AcCth8AdndnaiclfIdbaONJbbbZMgY:lJbbb9p9DTmbaY:OhExekcjjjj94hEkaEcqta8AVh8AdndnaicwfIdbaONJbbbZMgY:lJbbb9p9DTmbaY:OhExekcjjjj94hEkaea8AaEVBdbaicxfhiaeclfheaKcufgKmbkazcFeasz:xjjjbh3cbh5cbh8Eindna3axa8Ecdtfydbg8Acm4a8A7c:v;t;h;Ev2gics4ai7aAGgKcdtfgEydbgecuSmbaea8ASmbcehiina3aKaifaAGgKcdtfgEydbgecuSmeaicefhiaea8A9hmbkkaEa8ABdba5aecuSfh5a8Ecefg8Ead9hmbxdkkazcFeasz:xjjjb8Acbh5kdnaQ:ZgYaH:taD:YgOaC:Y:tg8FNaX:Zgaa5:Zgh:tNaaaH:taOaP:Y:tggNahaY:tNMg8JJbbbb9BmbaYaa:taga8FahaH:tNNNa8J:vaOMhOkaPaDa5ar0geEhPaXa5aeEhXdna5arSmbaDaCaeEgCaP9Rcd9imbdndnaLcl0mbdnaOJbbbZMgO:lJbbb9p9DTmbaO:Ohixdkcjjjj94hixekaPaCfcd9Thika5aQaeEhQaLcefgLcs9hmekkdndnaXmbcihicbhDxekawakcbyd;y:L:cjbHjjjjbbg8ABdKawclBd2aPcuf:YhYdnadTmbaqhiaxheadhKindndnaiIdbaYNJbbbZMgO:lJbbb9p9DTmbaO:OhExekcjjjj94hEkaEcCthEdndnaiclfIdbaYNJbbbZMgO:lJbbb9p9DTmbaO:Oh3xekcjjjj94h3ka3cqtaEVhEdndnaicwfIdbaYNJbbbZMgO:lJbbb9p9DTmbaO:Oh3xekcjjjj94h3kaeaEa3VBdbaicxfhiaeclfheaKcufgKmbkkawcuazama8Aaxadz:mjjjbgDc32giaDc;j:KM;jb0Ecbyd;y:L:cjbHjjjjbbgeBd3awcvBd2aecbaiz:xjjjbh3avcd4hxdnadTmbdnalTmbaxcdth8Ea8AhEaqhealhKadhAina3aEydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaKIdbaiIdxMUdxaiaKclfIdbaiIdzMUdzaiaKcwfIdbaiIdCMUdCaiaiIdKJbbjZMUdKaEclfhEaecxfheaKa8EfhKaAcufgAmbxdkka8AhKaqheadhEina3aKydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaiIdxJbbbbMUdxaiaiIdzJbbbbMUdzaiaiIdCJbbbbMUdCaiaiIdKJbbjZMUdKaKclfhKaecxfheaEcufgEmbkkdnaDTmba3hiaDheinaiaiIdbJbbbbJbbjZaicKfIdbgO:vaOJbbbb9BEgONUdbaiclfgKaOaKIdbNUdbaicwfgKaOaKIdbNUdbaicxfgKaOaKIdbNUdbaiczfgKaOaKIdbNUdbaicCfgKaOaKIdbNUdbaic3fhiaecufgembkkcbhEawcuaDcdtgCaDcFFFFi0Egicbyd;y:L:cjbHjjjjbbgeBdaawcoBd2awaicbyd;y:L:cjbHjjjjbbg8EBd8KaecFeaCz:xjjjbh5dnadTmbaoJbbjZJbbjZaY:vaPceSENgOaONhYaxcdthxalheinaYaecN:H:cjbalEgKIdwa3a8AydbgAc32fgiIdC:tgOaONaKIdbaiIdx:tgOaONaKIdlaiIdz:tgOaONMMNaqcwfIdbaiIdw:tgOaONaqIdbaiIdb:tgOaONaqclfIdbaiIdl:tgOaONMMMhOdndna5aAcdtgifgKydbcuSmba8EaifIdbaO9ETmekaKaEBdba8EaifaOUdbka8Aclfh8AaqcxfhqaeaxfheadaEcefgE9hmbkkaba5aCz:wjjjb8Acrhikaicdthiawcxfc98fheinaeaifydbcbyd;C:L:cjbH:bjjjbbaic98fgimbkkawc;Wbf8KjjjjbaDk:Pdidui99ducbhi8Jjjjjbca9Rglcbyd1:G:cjbBdKalcb8Pdj:G:cjb83izalcbydN:G:cjbBdwalcb8Pd:m:G:cjb83ibdndnaembJbbjFhvJbbjFhoJbbjFhrxekadcd4cdthwincbhdinalczfadfgDabadfIdbgvaDIdbgoaoav9EEUdbaladfgDavaDIdbgoaoav9DEUdbadclfgdcx9hmbkabawfhbaicefgiae9hmbkalIdwalIdK:thralIdlalIdC:thoalIdbalIdz:thvkJbbbbavavJbbbb9DEgvaoaoav9DEgvararav9DEk:H8Modui99lud99Aus998Jjjjjbcji9RgD8KjjjjbcbhqaDcxfcbc;Kbz:xjjjb8AaDcbBdwaD9cb83ibaDcbyd;i:L:cjbBd1eaDcb8Pd;a:L:cjb83ijeaDcbyd;u:L:cjbBd94aDcb8Pd;m:L:cjb83i9WdndnavmbJbbjFhkJbbjFhxJbbjFhmxekaocd4cdthPalhsincbhzinaDcjefazfgHasazfIdbgkaHIdbgxaxak9EEUdbaDc;WbfazfgHakaHIdbgxaxak9DEUdbazclfgzcx9hmbkasaPfhsaqcefgqav9hmbkaDId94aDId1e:thmaDIdtaDId:ee:thxaDId9WaDIdje:thkkJbbbbhOdnar:YgAJq;x8J88MaA:vJbbbbakakJbbbb9DEgkaxaxak9DEgkamamak9DENgxJbbbb9Bmbarc9:f:Yax:vhOkaDcCfhCaDcxfcxfhXcbhzinaDazfaDcjefazfIdbgkaxaDc;WbfazfIdbak:t:tJbbb:;NMUdbazclfgzcx9hmbkcbhQaDarar2gLar2gzcbyd;y:L:cjbHjjjjbbgHBdxaDceBd2aHcbazz:xjjjbgKcbcbadaialaoaraOaDawz:rjjjbcdhYaDcuaLcdtaLcFFFFi0Eg8Acbyd;y:L:cjbHjjjjbbgEBdzaDcdBd2aDcjefcbarz:xjjjb8Acbh3dnaLTmbdnarcb9kmbaKhzaEhHaLhsincbh3aHcbcuazaDcjefarz:AjjjbEBdbazarfhzaHclfhHascufgsmbxdkkaKhPcbh3cbhvindndnaKavar2faDcjefarz:AjjjbTmbcbhHaPhzarhsinazaHazRbbgqfgHcbaqE86bbazcefhzascufgsmbkaEavcdtfa3BdbaHa3fh3xekaEavcdtfcuBdbkaParfhPavcefgvaL9hmbkkdnabTmbaDcua3cotgza3cFFF8F0Ecbyd;y:L:cjbHjjjjbbgQBdCcihYaDciBd2aQcbazz:xjjjb8AaXhCkdnawceGmbaCa8Acbyd;y:L:cjbHjjjjbbg5BdbaDaYcefgzBd2aDcxfazcdtfaLcbyd;y:L:cjbHjjjjbbgzBdbaDaYcdfgYBd2azcbaLz:xjjjbh8EarcufhXdnarci9imbarc9:fhCararcef2aKfcefh8Aceh8Fina8Far2hPa8AhvcehqindnaEaqaPfcdtfydbcuSmbavhzaChHinazazRbbgscuasE86bbazcefhzaHcufgHmbkkavarfhvaqcefgqaX9hmbka8AaLfh8Aa8Fcefg8FaX9hmbkkarce9imbcbh8Acbhqcbhvina8EaqfhscbhzindnasazfgHRbbmbaHce86bba5a8AcdtfaqazfBdba8Acefh8Akarazcefgz9hmbkaqarfhqavcefgvar9hmbka8ATmbaKcefhaaKc9:fhharc9:fhgarci9ih8Jina8Ea5a8Acufg8Acdtfydbgvfcb86bbavar2hPdna8JmbaEavcdtfydbcuSmbaKaPfhHaghqindnaHcefgzRbbgscFe9hmbaHRbbmbcbhskazas86bbazhHaqcufgqmbkaharavcef2fhzaXhsindnazRbbgHcFe9hmbazcefRbbmbcbhHkazaH86bbazcufhzascufgsce9kmbkkaaaPfh8Kavavar9Ug8Lar29Rh8FcbhCindnaCceScuaCEa8Ffgzce9imbazaX9ombcuaCciSaCcdSEa8LfgHce9imbaHaX9ombaEaHar2azfg8McdtfydbcuSmba8Jmbaaa8Mar2fhzcbhqa8KhsaghvinazazRbbgHcbaHaHcFeSEasRbbEgP86bbascefhsazcefhzaPaH7aqVhqavcufgvmbkaqcFeGTmba8Ea8MfgzRbbmbazce86bba5a8Acdtfa8MBdba8Acefh8AkaCcefgCcl9hmbka8AmbkkdnaQTmbaKaEaQadaialaoaraOaDawz:rjjjba3TmbJbbjZaO:vhkawcjjjjlGhPdnawcdGTmbJbbnnaOaON:vh8NakJbbbZNhyaQhzinazczfgsIdbg8PazcCfIdbgx:vhmazcxfgqIdbgIax:vhAazcwfgvIdbg8Rax:vh8SakazydbgHcFrG:ZNhRakaHcq4cFrG:ZNh8UakaHcC4cFrG:ZNh8VdnaxJ:p;c;188Ng8WazcKfIdbMg8X:laxJ:983:g81Ngx9ETmba8Wazc3fIdbMazc8KfIdbg8Ya8Ya8X:vg8YN:tg8Z:lax9ETmba8WazcafIdbMazcyfIdbg8Wa8Wa8X:vg80N:tazc8SfIdba8Wa8YN:tg8Wa8Wa8Z:vg8WN:tg81:lax9ETmba8PJ:p;c;188NazcUfIdb:ta80a8RJ:p;c;188Nazc8WfIdb:tg8PN:ta8WaIJ:p;c;188Nazc80fIdb:ta8Ya8PN:tgIN:ta81:vgxam:tg8Ra8RNa8Pa8X:va8YaIa8Z:va8WaxN:tg8XN:ta80axN:tg8Wa8S:tg8Ya8YNa8XaA:tg8Ya8YNMMa8N9DTmbaxaRaxaR9EEgxakaRMgmaxam9DEhma8Xa8Ua8Xa8U9EEgxaka8UMgAaxaA9DEhAa8Wa8Va8Wa8V9EEgxaka8VMg8Saxa8S9DEh8SkdnaPTmbayaRMhmaya8UMhAaya8VMh8SkasamUdbaqaAUdbava8SUdbazc;abfhza3cufg3mbxdkkdnaPTmbakJbbbZNhxaQhzinazczfaxakazydbgHcFrG:ZNMUdbazcxfaxakaHcq4cFrG:ZNMUdbazcwfaxakaHcC4cFrG:ZNMUdbazc;abfhza3cufg3mbxdkkaQcCfhzinazc98fgHaHIdbazIdbgk:vUdbazc94fgHaHIdbak:vUdbazctfgHaHIdbak:vUdbazc;abfhza3cufg3mbkkcbhsdndnarcd9imbarcufh3aEarcdtfhadnabmbaKcefg8Mararcefgz2fh8JaKazfhba8MaLfh8Ecbhscbh8Kina8Kar2h8La8Mheabh8Aa8Eh8Fa8Jh5cbhXindnaEaXa8LfgqcdtgzfgHclfydbaHydbGaaazfgzydbGazclfydbGcuSmbclcbaKaqar2fgzarfRbbEazRbbcb9hVczcbazaLfgzRbbEVc;abcbazarfRbbEVhPaehza8AhHa8Fhqa5hva3hQindnaPclcbaHRbbEazRbbcb9hVczcbaqRbbEVc;abcbavRbbEVgPcetVgCTmbaCcFeSmbasaCRb;W;p:cjbfhskazcefhzaHcefhHaqcefhqavcefhvaQcufgQmbkkaearfhea8Aarfh8Aa8Farfh8Fa5arfh5aXcefgXa39hmbka8MaLfh8MabaLfhba8EaLfh8Ea8JaLfh8Ja8Kcefg8Ka39hmbxdkkJbbjZaO:vgkakJk;x8J88NNh8RawcdGh8EaDIdwhkaDIdlhxaDIdbhmcbhscbhPinaPar2h8KcbhvindnaEava8KfgqcdtgzfgHclfydbaHydbGaaazfgzydbGazclfydbGcuSmbcbh8AclcbaKaqar2fgYarfRbbEaYRbbcb9hVczcbaYaLfg8JRbbEVc;abcba8JarfRbbEVh8Lindna8LclcbaYa8Ag8Mcefg8AfgzarfRbbEazRbbcb9hVczcba8Ja8AfgzRbbEVc;abcbazarfRbbEVg8LcetVgCTmbaCcFeSmbcbhqdndndnaCRb;W;n:cjbcufPdebdka8ETmeaCcC2gz8Ve;W:L:cjbcltaz8Ve;Y:L:cjbcsGVh8FaKa8Mfh5cxhzaDcjefhHinaHaQaEa8Faz4gqce4ceGavfaqcd4ceGaPfar2fgXcdtfydbcotfa5aqceGfaXar2fRbbcotfcnfBdbaHclfhHazc98fgzc989hmbkaDydjegzIdyaDyd:megHIdyMaDyd:eegqIdyaDyd1egXIdyMMg8XaqIdwaXIdwMJbbbZNgANazIdUaHIdUMaqIdUaXIdUMMg8WMg8Sa8SMazIdaaHIdaMaqIdaaXIdaMMg8YaqIdzaXIdzMJbbbZNg8SNMa8SNazId8SaHId8SMaqId8SaXId8SMMgRa8SNazId80aHId80MaqId80aXId80MMg8UMg8Sa8SMazId3aHId3MaqId3aXId3MMg8VaqIdxaXIdxMJbbbZNg8SNMa8SNazId8KaHId8KMaqId8KaXId8KMMg8Za8SNazId8WaHId8WMaqId8WaXId8WMMg80Mg8Sa8SMazIdKaHIdKMaqIdKaXIdKMMgyaANMaANazId88aHId88MaqId88aXId88MMg8PMMM:lgIa8RazIdCaHIdCMaqIdCaXIdCMMN9Ea8XazIdwaHIdwMJbbbZNgANa8WMg8Sa8SMa8YazIdzaHIdzMJbbbZNg8SNMa8SNaRa8SNa8UMg8Sa8SMa8VazIdxaHIdxMJbbbZNg8SNMa8SNa8Za8SNa80Mg8Sa8SMayaANMaANa8PMMM:laIJ;d;1UZN9DGhqxekaKa8Mfh8FcbhzcrhHindnaCaz4ceGTmba8FazceGfazce4ceGavfazcd4aPfar2fgqar2fRbbgXcFeSmbaQaEaqcdtfydbcotfaXcotfc9efRbbaH4ceGTmbcbhqxdkaHcufhHcehqazcefgzcw9hmbkkaCcC2aqcq2fgH8Ve;W:L:cjbgzTmbaHc;Y:L:cjbfhqaKa8MfhCabasc8K2fhHindnasae9pmbaHaQaEazcD4ceGavfazcq4ceGaPfar2fgXcdtfydbcotfaCazcw4ceGfaXar2fRbbcotfgXc9ifIdbamMUdbaHclfaXc9mfIdbaxMUdbaHcwfaXc9qfIdbakMUdbaHcxfamaQaEazcv4ceGavfazco4ceGaPfar2fgXcdtfydbcotfaCazcl4ceGfaXar2fRbbcotfgXc9ifIdbMUdbaHczfaxaXc9mfIdbMUdbaHcCfakaXc9qfIdbMUdbaHcKfamaQaEazce4ceGavfazcd4ceGaPfar2fgXcdtfydbcotfaCazceGfaXar2fRbbcotfgzc9ifIdbMUdbaHc3faxazc9mfIdbMUdbaHcafakazc9qfIdbMUdbkaHc8KfhHascefhsaq8Vebhzaqcdfhqazmbkka8Aa39hmbkkavcefgva39hmbkaPcefgPa39hmbkaDyd2gYTmekaYcdtaDcxffc98fhzinazydbcbyd;C:L:cjbH:bjjjbbazc98fhzaYcufgYmbkkaDcjif8Kjjjjbask;Kxmiue99due99euz99eui99eud99dud99oudnalTmbaocd4hkaqcdGhxarc99fhqarcethmawawMhPcbhsindndnawavaiascdtfgoclfydbak2cdtfgzIdwgHavaoydbak2cdtfgOIdwgA:tgCaCNazIdbgXaOIdbgQ:tgLaLNazIdlgKaOIdlgY:tg8Aa8ANMMgEavaocwfydbak2cdtfgoIdwg3aA:tg5a5NaoIdbg8EaQ:tg8Fa8FNaoIdlgaaY:tghahNMMggaEag9EEgEa3aH:tgHaHNa8EaX:tgHaHNaaaK:tgHaHNMMgHaEaH9EE:rNgHaHMgH:lJbbb9p9DTmbaH:Ohoxekcjjjj94hokdnaLahNa8Aa8FN:tgHaHNa8Aa5NaCahN:tgXaXNaCa8FNaLa5N:tgKaKNMMg3Jbbbb9BmbJbbjZhEdnaoceaoce9kEgoamaoam9iEg8Jcd9imbJbbjZa8J:Z:vhEkarcb9imbaAaDIdw:th8KaYaDIdl:th8LaQaDIdb:th8Ma8Jcba8Jcb9kEh8NdnadTmbaHJbbjZa3:rgA:vgQNg3aAa8Jcefa8Jcdf2:Y:vgANh8EaKaQNgKaANhyaXaQNgXaXaANNh8PcbhIina8Jcba8Jcb9kEcefh8RaEaI:ZNgQaCNa8KMhgaQa8ANa8LMh8SaQaLNa8MMhRcbhzindndnaPaEaz:ZNgQahNa8SMgYNgH:lJbbb9p9DTmbaH:OhOxekcjjjj94hOkaOce91goaqaoaq6Eh8UdndnaPaQa5NagMgHNga:lJbbb9p9DTmbaa:Oh8Vxekcjjjj94h8Vka8Ua8Vce91goaqaoaq6Eg8Wcefar2fcefgoar2h8XdndnaPaQa8FNaRMgQNga:lJbbb9p9DTmbaa:Oh8Yxekcjjjj94h8Ykadaeaocdtfydbcotfaba8Yce91goaqaoaq6Eg8Zfa8XfcefRbbcotfgocnfa8Ucqta8ZcCtVa8WVBdbaoc9efg8Ua8URbbcea8YceGaOcetcdGVa8VcdtclGVtV86bbaoc9ifgOaQaANaOIdbMUdbaoc9mfgOaYaANaOIdbMUdbaoc9qfgOaHaANaOIdbMUdbaoc9ufgOaAaOIdbMUdbdnaxTmbaoc9yfgOa8PaOIdbMUdbaoc9CfgOaKayNaOIdbMUdbaoc9GfgOa3a8ENaOIdbMUdbaoc9KfgOaXayNaOIdbMUdbaoc9OfgOaXa8ENaOIdbMUdbaoc2fgOaKa8ENaOIdbMUdbaoc9WfgOaXaAa3aHNaXaQNaKaYNMMgY:mNgQNaOIdbMUdbaoctfgOaKaQNaOIdbMUdbaoc94fgOa3aQNaOIdbMUdbaoc98fgoaoIdbaYaQN:tUdbka8Razcefgz9hmbka8Jcufh8JaIa8NShoaIcefhIaoTmbxdkkcbh8Vina8Jcba8Jcb9kEcefh8UaEa8V:ZNgAaCNa8KMhYaAa8ANa8LMhHaAaLNa8MMhXcbhoindndnaPaEao:ZNgAahNaHMNgQ:lJbbb9p9DTmbaQ:Ohzxekcjjjj94hzkazce91gzaqazaq6EhzdndnaPaAa5NaYMNgQ:lJbbb9p9DTmbaQ:OhOxekcjjjj94hOkazaOce91gOaqaOaq6Ecefar2fcefar2hzdndnaPaAa8FNaXMNgA:lJbbb9p9DTmbaA:OhOxekcjjjj94hOkabaOce91gOaqaOaq6Efazfcefce86bba8Uaocefgo9hmbka8Jcufh8Ja8Va8NShoa8Vcefh8VaoTmbkkascifgsal6mbkkk:Nvezu8Jjjjjbcjd9Rgb8Kjjjjbcbheabcbcjdz:xjjjbhdc:W:H:cjbhbinabRbbgicC2glabcqf8Veb87e;4:L:cjbalabcdfgv8Peb83e;W:L:cjbaiabcefRbb86b;W;n:cjbadaifce86bbalavabcxfceaetc:F:d;avGEgi8Peb83e;6:L:cjbalai8Vew87e:c:M:cjbabcQfhbaecefgecK9hmbkcbhoinc;Y:L:cjbhrcbhvindnadavfgwRbbce9hmbavcC2c;W:L:cjbfhDcbhbcehqavc;W;n:cjbfhkinabcitc:G:H:cjbfhlcbhbcbheinaeavab4ceGalabfRbbtVheabcefgbcw9hmbkdnadaecFeGgxfgmRbbmbaxcC2c;W:L:cjbfhPcbhbcehsindnaDabcq2gif8VebgbTmbaraifheaPaifhiinaialabcl4csGfRbbcltalabcw4csGfRbbcwtValabcsGfRbbV87ebaicdfhiae8VebhbaecdfheabmbkkcehbasceGhecbhsaembkamce86bbaxakRbb86b;W;n:cjbkcehbaqceGhlcbhqalmbkawcd86bbkarcCfhravcefgvcjd9hmbkaocefgoci9hmbkcbhic;W:L:cjbhvincuhlavhbinalcefhlab8Vebheabcdfhbaembkaial86b;W;p:cjbavcCfhvaicefgicjd9hmbkadcjdf8Kjjjjbk9DeeuabcFeaicdtz:xjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk;Bidqui998Jjjjjbc;Wb9Rgl8Kjjjjbalcxfcbc;Kbz:xjjjb8Aadcd4adfhvcehoinaogrcethoarav6mbkalcuarcdtgoarcFFFFi0Ecbyd;y:L:cjbHjjjjbbgvBdxavcFeaoz:xjjjbhwdnadTmbaicd4hDarcufhqcbhkindndnawcbaeakaD2cdtfgrydlgiaicjjjj94SEgocH4ao7c:F:b:DD2cbarydbgxaxcjjjj94SEgocH4ao7c;D;O:B8J27cbarydwgmamcjjjj94SEgrcH4ar7c:3F;N8N27aqGgvcdtfgrydbgocuSmbam::hPai::hsax::hzcehiinaihrdnaeaoaD2cdtfgiIdbaz9CmbaiIdlas9CmbaiIdwaP9BmikarcefhiawavarfaqGgvcdtfgrydbgocu9hmbkkarakBdbakhokabakcdtfaoBdbakcefgkad9hmbkkalydxcbyd;C:L:cjbH:bjjjbbalc;Wbf8Kjjjjbk9teiucbcbyd;G:L:cjbgeabcifc98GfgbBd;G:L:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;G:L:cjbgeabcrfc94GfgbBd;G:L:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd;G:L:cjbge9Rcifc98GaefgbBd;G:L:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akk6eiucbhidnadTmbdninabRbbglaeRbbgv9hmeaecefheabcefhbadcufgdmbxdkkalav9Rhikaikk;0vdbcj:Gdk;yvFFuuFFuuFFuuFFuFFFuFFFuFbbbbbbbbebbbdbbbbbbbebbbebbbdbbbbbbbbbbbeeeeeebebbeebbebbebbbeeebbbbebbbbbbbbbbbbbbbbbbbeeeeeeebebbbeeebbeebbbbbebbbbbebebbbbbbbbbbbbbbbdiorbelvlbodveribbbbbbbbbbbbbbbbbbbbbbebbbbbbbbbbbbbbbbbbbbbibbbbbbbbbbbbbbbbbbbbbobbbbbbbbbbbbbbbbbbbbbrbaebbbbbbbbbbbbbbbbbbsd8We8YbbbbbbbhiaebbbbbbQe8Ke9cebbbbbbbbbbbbbbbbLb8KebbbbbbbbbbbbbbbbbbKbbbbbbbbbbbbbbbbbbbbbYeJbilbbbbbbbbbbbbbbbbEe80e8WlbbbbbbzlAbbbbbbb5eJdnibbbbbbai8Kbbbbbbb8Ee9ce8Ylcibbbb8Yebbbbbbbb8FdOlAdbbbbbb80e8Ylbbbbbb88eTi8KiJv8Jlbbbbbbbbbbbb89e9td8Kv9qibbbbndlvaibbbbZd8Li8KvbbbbbbJdTibbbbbb9Pe81b9GvoiBvbbbbbbbbbbbb9Re9JbvoWibbbbvibbbbbbbb9VeWi9Gvbbbbbb8WvBbbbbbbb9:b9ceBvbbbbbbbbbbbbbbbbubWibbbbbbbbbbbbbbbbbb;Wd9hvSrbbbbbbWl9NvbbbbbbFbbbbbbbbbbbbbbbbbbbbbFFuuFFuuFFuuFFuFFFuFFFuFbc;y:Ldkxebbbdbbb;W:Obb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,a=WebAssembly.instantiate(n(u),{}).then(function(f){t=f.instance,t.exports.__wasm_call_ctors()});function n(f){for(var M=new Uint8Array(f.length),S=0;S<f.length;++S){var R=f.charCodeAt(S);M[S]=R>96?R-97:R>64?R-39:R+4}for(var k=0,S=0;S<f.length;++S)M[k++]=M[S]<60?e[M[S]]:(M[S]-60)*64+M[++S];return M.buffer.slice(0,k)}function r(f){if(!f)throw new Error("Assertion failed")}function s(f){return new Uint8Array(f.buffer,f.byteOffset,f.byteLength)}function c(f,M,S,R){var k=t.exports.sbrk,B=k(S*4),K=k(S*R*4),Q=new Uint8Array(t.exports.memory.buffer);Q.set(s(M),K),f(B,K,S,R*4),Q=new Uint8Array(t.exports.memory.buffer);var le=new Uint32Array(S);return new Uint8Array(le.buffer).set(Q.subarray(B,B+S*4)),k(B-k(0)),le}function h(f,M,S){var R=t.exports.sbrk,k=R(M.length*4),B=R(S*4),K=new Uint8Array(t.exports.memory.buffer),Q=s(M);K.set(Q,k);var le=f(B,k,M.length,S);K=new Uint8Array(t.exports.memory.buffer);var ee=new Uint32Array(S);new Uint8Array(ee.buffer).set(K.subarray(B,B+S*4)),R(k-R(0));for(var $=0;$<M.length;++$)M[$]=ee[M[$]];return[ee,le]}function l(f){for(var M=0,S=0;S<f.length;++S){var R=f[S];M=M<R?R:M}return M}function b(f,M,S,R,k,B,K,Q,le){var ee=t.exports.sbrk,$=ee(4),ge=ee(S*4),ne=ee(k*B),q=ee(S*4),ve=new Uint8Array(t.exports.memory.buffer);ve.set(s(R),ne),ve.set(s(M),q);var ke=f(ge,q,S,ne,k,B,K,Q,le,$);ve=new Uint8Array(t.exports.memory.buffer);var Te=new Uint32Array(ke);s(Te).set(ve.subarray(ge,ge+ke*4));var Qe=new Float32Array(1);return s(Qe).set(ve.subarray($,$+4)),ee($-ee(0)),[Te,Qe[0]]}function v(f,M,S,R,k,B,K,Q,le,ee,$,ge,ne){var q=t.exports.sbrk,ve=q(4),ke=q(S*4),Te=q(k*B),Qe=q(k*Q),se=q(le.length*4),Oe=q(S*4),Me=ee?q(k):0,Ge=new Uint8Array(t.exports.memory.buffer);Ge.set(s(R),Te),Ge.set(s(K),Qe),Ge.set(s(le),se),Ge.set(s(M),Oe),ee&&Ge.set(s(ee),Me);var Pt=f(ke,Oe,S,Te,k,B,Qe,Q,se,le.length,Me,$,ge,ne,ve);Ge=new Uint8Array(t.exports.memory.buffer);var St=new Uint32Array(Pt);s(St).set(Ge.subarray(ke,ke+Pt*4));var Be=new Float32Array(1);return s(Be).set(Ge.subarray(ve,ve+4)),q(ve-q(0)),[St,Be[0]]}function y(f,M,S,R,k,B,K,Q,le,ee,$,ge,ne){var q=t.exports.sbrk,ve=q(4),ke=q(k*B),Te=q(k*Q),Qe=q(le.length*4),se=q(S*4),Oe=ee?q(k):0,Me=new Uint8Array(t.exports.memory.buffer);Me.set(s(R),ke),Me.set(s(K),Te),Me.set(s(le),Qe),Me.set(s(M),se),ee&&Me.set(s(ee),Oe);var Ge=f(se,S,ke,k,B,Te,Q,Qe,le.length,Oe,$,ge,ne,ve);Me=new Uint8Array(t.exports.memory.buffer),s(M).set(Me.subarray(se,se+Ge*4)),s(R).set(Me.subarray(ke,ke+k*B)),s(K).set(Me.subarray(Te,Te+k*Q));var Pt=new Float32Array(1);return s(Pt).set(Me.subarray(ve,ve+4)),q(ve-q(0)),[Ge,Pt[0]]}function g(f,M,S,R){var k=t.exports.sbrk,B=k(S*R),K=new Uint8Array(t.exports.memory.buffer);K.set(s(M),B);var Q=f(B,S,R);return k(B-k(0)),Q}function x(f,M,S,R,k,B,K,Q){var le=t.exports.sbrk,ee=le(Q*4),$=le(S*R),ge=k?le(S*B):0,ne=new Uint8Array(t.exports.memory.buffer);ne.set(s(M),$),k&&ne.set(s(k),ge);var q=f(ee,$,S,R,ge,B,K,Q);ne=new Uint8Array(t.exports.memory.buffer);var ve=new Uint32Array(q);return s(ve).set(ne.subarray(ee,ee+q*4)),le(ee-le(0)),ve}function m(f,M,S,R,k,B,K,Q,le){var ee=t.exports.sbrk,$=ee(4),ge=ee(S*4),ne=ee(k*B),q=ee(S*4),ve=K?ee(k):0,ke=new Uint8Array(t.exports.memory.buffer);ke.set(s(R),ne),ke.set(s(M),q),K&&ke.set(s(K),ve);var Te=f(ge,q,S,ne,k,B,ve,Q,le,$);ke=new Uint8Array(t.exports.memory.buffer);var Qe=new Uint32Array(Te);s(Qe).set(ke.subarray(ge,ge+Te*4));var se=new Float32Array(1);return s(se).set(ke.subarray($,$+4)),ee($-ee(0)),[Qe,se[0]]}function w(f,M,S,R,k,B,K){var Q=t.exports.sbrk,le=Q(S*4),ee=Q(k*B),$=Q(S*4),ge=new Uint8Array(t.exports.memory.buffer);ge.set(s(R),ee),ge.set(s(M),$);var ne=f(le,$,S,ee,k,B,K);ge=new Uint8Array(t.exports.memory.buffer);var q=new Uint32Array(ne);return s(q).set(ge.subarray(le,le+ne*4)),Q(le-Q(0)),q}function _(f,M,S,R,k,B){var K=t.exports.sbrk,Q=K(S.byteLength),le=K(M.byteLength),ee=new Uint8Array(t.exports.memory.buffer);ee.set(s(S),Q),ee.set(s(M),le);var $=S.byteLength/R,ge=f(0,0,le,M.length,Q,$,R,k,B),ne=K(ge*9*4),q=f(ne,ge,le,M.length,Q,$,R,k,B);r(q<=ge),ee=new Uint8Array(t.exports.memory.buffer);var ve=new Float32Array(q*9);return s(ve).set(ee.subarray(ne,ne+ve.byteLength)),K(Q-K(0)),ve}var T={LockBorder:1,Sparse:2,ErrorAbsolute:4,Prune:8,Regularize:16,Permissive:32,RegularizeLight:64,PreserveFolds:128,ErrorClamped:256,_InternalDebug:1<<30},P={Shell:1,Solve:2,Thicken:0,_InternalDebug:1<<30};return{ready:a,supported:!0,compactMesh:function(f){r(f instanceof Uint32Array||f instanceof Int32Array||f instanceof Uint16Array||f instanceof Int16Array),r(f.length%3==0);var M=f.BYTES_PER_ELEMENT==4?f:new Uint32Array(f),S=h(t.exports.meshopt_optimizeVertexFetchRemap,M,l(f)+1);if(f!==M)for(var R=0;R<M.length;++R)f[R]=M[R];return S},generatePositionRemap:function(f,M){return r(f instanceof Float32Array),r(f.length%M==0),r(M>=3),c(t.exports.meshopt_generatePositionRemap,f,f.length/M,M)},simplify:function(f,M,S,R,k,B){r(f instanceof Uint32Array||f instanceof Int32Array||f instanceof Uint16Array||f instanceof Int16Array),r(f.length%3==0),r(M instanceof Float32Array),r(M.length%S==0),r(S>=3),r(R>=0&&R<=f.length),r(R%3==0),r(k>=0);for(var K=0,Q=0;Q<(B?B.length:0);++Q)r(B[Q]in T),K|=T[B[Q]];var le=f.BYTES_PER_ELEMENT==4?f:new Uint32Array(f),ee=b(t.exports.meshopt_simplify,le,f.length,M,M.length/S,S*4,R,k,K);return ee[0]=f instanceof Uint32Array?ee[0]:new f.constructor(ee[0]),ee},simplifyWithAttributes:function(f,M,S,R,k,B,K,Q,le,ee){r(f instanceof Uint32Array||f instanceof Int32Array||f instanceof Uint16Array||f instanceof Int16Array),r(f.length%3==0),r(M instanceof Float32Array),r(M.length%S==0),r(S>=3),r(R instanceof Float32Array),r(R.length==k*(M.length/S)),r(k>=0),r(K==null||K instanceof Uint8Array),r(K==null||K.length==M.length/S),r(Q>=0&&Q<=f.length),r(Q%3==0),r(le>=0),r(Array.isArray(B)),r(k>=B.length),r(B.length<=32);for(var $=0;$<B.length;++$)r(B[$]>=0);for(var ge=0,$=0;$<(ee?ee.length:0);++$)r(ee[$]in T),ge|=T[ee[$]];var ne=f.BYTES_PER_ELEMENT==4?f:new Uint32Array(f),q=v(t.exports.meshopt_simplifyWithAttributes,ne,f.length,M,M.length/S,S*4,R,k*4,new Float32Array(B),K,Q,le,ge);return q[0]=f instanceof Uint32Array?q[0]:new f.constructor(q[0]),q},simplifyWithUpdate:function(f,M,S,R,k,B,K,Q,le,ee){r(f instanceof Uint32Array||f instanceof Int32Array||f instanceof Uint16Array||f instanceof Int16Array),r(f.length%3==0),r(M instanceof Float32Array),r(M.length%S==0),r(S>=3),r(R instanceof Float32Array),r(R.length==k*(M.length/S)),r(k>=0),r(K==null||K instanceof Uint8Array),r(K==null||K.length==M.length/S),r(Q>=0&&Q<=f.length),r(Q%3==0),r(le>=0),r(Array.isArray(B)),r(k>=B.length),r(B.length<=32);for(var $=0;$<B.length;++$)r(B[$]>=0);for(var ge=0,$=0;$<(ee?ee.length:0);++$)r(ee[$]in T),ge|=T[ee[$]];var ne=f.BYTES_PER_ELEMENT==4?f:new Uint32Array(f),q=y(t.exports.meshopt_simplifyWithUpdate,ne,f.length,M,M.length/S,S*4,R,k*4,new Float32Array(B),K,Q,le,ge);if(f!==ne)for(var $=0;$<q[0];++$)f[$]=ne[$];return q},getScale:function(f,M){return r(f instanceof Float32Array),r(f.length%M==0),r(M>=3),g(t.exports.meshopt_simplifyScale,f,f.length/M,M*4)},simplifyPoints:function(f,M,S,R,k,B){return r(f instanceof Float32Array),r(f.length%M==0),r(M>=3),r(S>=0&&S<=f.length/M),R?(r(R instanceof Float32Array),r(R.length%k==0),r(k>=3),r(f.length/M==R.length/k),x(t.exports.meshopt_simplifyPoints,f,f.length/M,M*4,R,k*4,B||0,S)):x(t.exports.meshopt_simplifyPoints,f,f.length/M,M*4,void 0,0,0,S)},simplifySloppy:function(f,M,S,R,k,B){r(f instanceof Uint32Array||f instanceof Int32Array||f instanceof Uint16Array||f instanceof Int16Array),r(f.length%3==0),r(M instanceof Float32Array),r(M.length%S==0),r(S>=3),r(R==null||R instanceof Uint8Array),r(R==null||R.length==M.length/S),r(k>=0&&k<=f.length),r(k%3==0),r(B>=0);var K=f.BYTES_PER_ELEMENT==4?f:new Uint32Array(f),Q=m(t.exports.meshopt_simplifySloppy,K,f.length,M,M.length/S,S*4,R,k,B);return Q[0]=f instanceof Uint32Array?Q[0]:new f.constructor(Q[0]),Q},simplifyPrune:function(f,M,S,R){r(f instanceof Uint32Array||f instanceof Int32Array||f instanceof Uint16Array||f instanceof Int16Array),r(f.length%3==0),r(M instanceof Float32Array),r(M.length%S==0),r(S>=3),r(R>=0);var k=f.BYTES_PER_ELEMENT==4?f:new Uint32Array(f),B=w(t.exports.meshopt_simplifyPrune,k,f.length,M,M.length/S,S*4,R);return B=f instanceof Uint32Array?B:new f.constructor(B),B},remesh:function(f,M,S,R,k){r(f instanceof Uint32Array||f instanceof Int32Array||f instanceof Uint16Array||f instanceof Int16Array),r(f.length%3==0),r(M instanceof Float32Array),r(M.length%S==0),r(S>=3),r(R>=4&&R<=256);for(var B=0,K=0;K<(k?k.length:0);++K)r(k[K]in P),B|=P[k[K]];var Q=f.BYTES_PER_ELEMENT==4?f:new Uint32Array(f);return _(t.exports.meshopt_remesh,Q,M,S*4,R,B)}}})();var U8=(function(){var u="b9H79Tebbbe:neP9Geueu9Geub9Gbb9Giuuueu9Gmuuuuuuuuuuu9999eu9Gouuuuuueu9Gruuuuuuub9Gxuuuuuuuuuuuueu9Gxuuuuuuuuuuu99eu9GPuuuuuuuuuuuuu99b9Gouuuuuub9Gwuuuuuuuub9Gvuuuuub9GluuuubiQXdilvorwDqokoqxmbiibeilve9Weiiviebeoweuecj:Gdkr;Zeqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9I919P29K9nW79O2Wt79c9V919U9KbeY9TW79O9V9Wt9F9I919P29K9nW79O2Wt7S2W94bd39TW79O9V9Wt9F9I919P29K9nW79O2Wt79t9W9Ht9P9H2bo39TW79O9V9Wt9F9J9V9T9W91tWJ2917tWV9c9V919U9K7bw39TW79O9V9Wt9F9J9V9T9W91tW9nW79O2Wt9c9V919U9K7bkE9TW79O9V9Wt9F9J9V9T9W91tW9t9W9OWVW9c9V919U9K7bxL9TW79O9V9Wt9F9V9Wt9P9T9P96W9nW79O2WtbPl79IV9RbsDwebcekdOAq;W:leXdbkIbabaec9:fgefcufae9Ugeabci9Uadfcufad9Ugbaeab0Ek:88JDPue99eux99due99euo99iu8Jjjjjbc:WD9Rgm8KjjjjbdndnalmbcbhPxekamc:Cwfcbc;Kbz:rjjjb8AcuaocdtgsaocFFFFi0Ehzcbyd;0:G:cjbhHdndnalcb9imbaoal9nmbamazaHHjjjjbbgHBd:CwamceBd;8wamazcbyd;0:G:cjbHjjjjbbgOBd:GwamcdBd;8wamcualcdtalcFFFFi0Ecbyd;0:G:cjbHjjjjbbgABd:KwamciBd;8waihzalhsinaHazydbcdtfcbBdbazclfhzascufgsmbkaihzalhsinaHazydbcdtfgCaCydbcefBdbazclfhzascufgsmbkaihzalhCcbhXindnaHazydbcdtgQfgsydbcb9imbaOaQfaXBdbasasydbgQcjjjj94VBdbaQaXfhXkazclfhzaCcufgCmbkalci9UhLdnalci6mbcbhzaihsinascwfydbhCasclfydbhXaOasydbcdtfgQaQydbgQcefBdbaAaQcdtfazBdbaOaXcdtfgXaXydbgXcefBdbaAaXcdtfazBdbaOaCcdtfgCaCydbgCcefBdbaAaCcdtfazBdbascxfhsaLazcefgz9hmbkkaihzalhsindnaHazydbcdtgCfgXydbgQcu9kmbaXaQcFFFFrGgQBdbaOaCfgCaCydbaQ9RBdbkazclfhzascufgsmbxdkkamazaHHjjjjbbgHBd:CwamceBd;8wamazcbyd;0:G:cjbHjjjjbbgOBd:GwamcdBd;8wamcualcdtalcFFFFi0Ecbyd;0:G:cjbHjjjjbbgABd:KwamciBd;8waHcbasz:rjjjbhXaihzalhsinaXazydbcdtfgCaCydbcefBdbazclfhzascufgsmbkalci9UhLdnaoTmbcbhzaOhsaXhCaohQinasazBdbasclfhsaCydbazfhzaCclfhCaQcufgQmbkkdnalci6mbcbhzaihsinascwfydbhCasclfydbhQaOasydbcdtfgKaKydbgKcefBdbaAaKcdtfazBdbaOaQcdtfgQaQydbgQcefBdbaAaQcdtfazBdbaOaCcdtfgCaCydbgCcefBdbaAaCcdtfazBdbascxfhsaLazcefgz9hmbkkaoTmbcbhzaohsinaOazfgCaCydbaXazfydb9RBdbazclfhzascufgsmbkkamaLcbyd;0:G:cjbHjjjjbbgzBd:OwamclBd;8wazcbaLz:rjjjbhYamcuaLcK2alcjjjjd0Ecbyd;0:G:cjbHjjjjbbg8ABd:SwamcvBd;8wJbbbbhEdnalci6g3mbarcd4hKaihsa8AhzaLhrJbbbbh5inavasclfydbaK2cdtfgCIdlh8EavasydbaK2cdtfgXIdlhEavascwfydbaK2cdtfgQIdlh8FaCIdwhaaXIdwhhaQIdwhgazaCIdbg8JaXIdbg8KMaQIdbg8LMJbbnn:vUdbazclfaXIdlaCIdlMaQIdlMJbbnn:vUdbaQIdwh8MaCIdwh8NaXIdwhyazcxfa8EaE:tg8Eagah:tggNaaah:tgaa8FaE:tghN:tgEJbbbbJbbjZa8Ja8K:tg8FahNa8Ea8La8K:tg8KN:tghahNaEaENaaa8KNa8FagN:tgEaENMMg8K:rg8E:va8KJbbbb9BEg8KNUdbazczfaEa8KNUdbazcCfaha8KNUdbazcwfa8Maya8NMMJbbnn:vUdba5a8EMh5ascxfhsazcKfhzarcufgrmbka5aL:Z:vJbbbZNhEkamcuaLcdtalcFFFF970Ecbyd;0:G:cjbHjjjjbbgCBd:WwamcoBd;8waq:Zhhdna3mbcbhzaChsinasazBdbasclfhsaLazcefgz9hmbkkaEahNhhamcuaLcltalcFFFFd0Ecbyd;0:G:cjbHjjjjbbg8PBd:0wamcrBd;8wcba8Pa8AaCaLcbz:djjjb8AJFFuuh8MJFFuuh8NJFFuuhydnalci6mbJFFuuhya8AhzaLhsJFFuuh8NJFFuuh8MinazcwfIdbgEa8Ma8MaE9EEh8MazclfIdbgEa8Na8NaE9EEh8NazIdbgEayayaE9EEhyazcKfhzascufgsmbkkah:rhEamaocetgzcuaocu9kEcbyd;0:G:cjbHjjjjbbgCBd:4wdndnaoal9nmbaihzalhsinaCazydbcetfcFFi87ebazclfhzascufgsmbxdkkaCcFeazz:rjjjb8AkaEJbbbZNh8JcuhIdnalci6mbcbhsJFFuuhEa8AhzcuhIinazcwfIdba8M:tghahNazIdbay:tghahNazclfIdba8N:tghahNMM:rghaEaIcuSahaE9DVgXEhEasaIaXEhIazcKfhzaLascefgs9hmbkkamczfcbcjwz:rjjjb8Aam9cb83iwam9cb83ibaxa8JNh8RJbbjZak:th8Lcbh8SJbbbbhRJbbbbh8UJbbbbh8VJbbbbh8WJbbbbh8XJbbbbh8Ycbh8ZcbhPinJbbbbhEdna8STmbJbbjZa8S:Z:vhEkJbbbbhhdna8Ya8YNa8Wa8WNa8Xa8XNMMg8KJbbbb9BmbJbbjZa8K:r:vhhka8VaENh8Ka8UaENh5aRaENh8EaIhLdndndndndna8SaPVTmbamydwg80Tmea8YahNh8Fa8XahNhaa8WahNhgaeamydbcdtfh81cbh3JFFuuhEcvhQcuhLindnaHa81a3cdtfydbcdtgzfydbgvTmbaAaOazfydbcdtfhsindndnaCaiasydbgKcx2fgzclfydbgrcetf8Vebcs4aCazydbgXcetf8Vebcs4faCazcwfydbglcetf8Vebcs4fgombcbhzxekcehzaHaXcdtfydbgXceSmbcehzaHarcdtfydbgrceSmbcehzaHalcdtfydbglceSmbdnarcdSaXcdSfalcdSfcd6mbaocefhzxekaocdfhzkdnazaQ9kmba8AaKcK2fgXIdwa8K:tghahNaXIdba8E:tghahNaXIdla5:tghahNMM:ra8J:va8LNJbbjZMJ9VO:d86JbbjZaXIdCa8FNaXIdxagNaaaXIdzNMMakN:tghahJ9VO:d869DENghaEazaQ6ahaE9DVgXEhEaKaLaXEhLazaQaXEhQkasclfhsavcufgvmbkka3cefg3a809hmbkkaLcu9hmekama8KUd:ODama5Ud:KDama8EUd:GDamcuBd:qDamcFFF;7rBdjDa8Pcba8AaYamc:GDfamc:qDfamcjDfz:ejjjbamyd:qDhLdndnaxJbbbb9ETmba8SaD6mbaLcuSmeceh3amIdjDa8R9EmixdkaLcu9hmekdna8STmbabaPcltfgHam8Piw83dwaHam8Pib83dbaPcefhPkc3hHinamc:CwfaHfydbcbyd;4:G:cjbH:bjjjbbaHc98fgHc989hmbxvkkcbh3a8Saq9pmbamydwaCaiaLcx2fgzydbcetf8Vebcs4aCazcwfydbcetf8Vebcs4faCazclfydbcetf8Vebcs4ffaw9nmekcbhzcbhsdna8ZTmbcbhsamczfhXinamczfascdtfaXydbgQBdbaXclfhXasaYaQfRbbTfhsa8Zcufg8ZmbkkamydwhlamydbhXam9cu83i:GDam9cu83i:ODam9cu83i:qDam9cu83i:yDinamcjDfazfcFFF;7rBdbazclfgzcz9hmbkasc;8easclfc:bd6Eg8Zcdth80dnalTmbaeaXcdtfhocbhrindnaHaoarcdtfydbcdtgzfydbgvTmbaAaOazfydbcdtfhscuhQcuhzinaHaiasydbgKcx2fgXclfydbcdtfydbaHaXydbcdtfydbfaHaXcwfydbcdtfydbfgXazaXaz6gXEhzaKaQaXEhQasclfhsavcufgvmbkaQcuSmba8AaQcK2fgsIdwa8M:tgEaENasIdbay:tgEaENasIdla8N:tgEaENMM:rhEcbhsindndnazamc:qDfasfgvydbgX6mbazaX9hmeaEamcjDfasfIdb9FTmekavazBdbamc:GDfasfaQBdbamcjDfasfaEUdbxdkasclfgscz9hmbkkarcefgral9hmbkkamczfa80fhQcbhzcbhsindnamc:GDfazfydbgXcuSmbaQascdtfaXBdbascefhskazclfgzcz9hmbkasa8Zfg8ZTmbJFFuuhhcuhKamczfhza8ZhvcuhQina8AazydbgXcK2fgsIdwa8M:tgEaENasIdbay:tgEaENasIdla8N:tgEaENMM:rhEdndnaHaiaXcx2fgsclfydbcdtfydbaHasydbcdtfydbfaHascwfydbcdtfydbfgsaQ6mbasaQ9hmeaEah9DTmekaEhhashQaXhKkazclfhzavcufgvmbkaKcuSmbaKhLkdnamaiaLcx2fgrydbarclfydbarcwfydbaCabaeadaPawaqa3z:fjjjbTmbaPcefhPJbbbbhRJbbbbh8UJbbbbh8VJbbbbh8WJbbbbh8XJbbbbh8YkcbhXinaAaOaraXcdtfydbcdtgsfydbcdtfgKhzaHasfgvydbgQhsdnaQTmbdninazydbaLSmeazclfhzascufgsTmdxbkkazaKaQcdtfc98fydbBdbavavydbcufBdbkaXcefgXci9hmbka8AaLcK2fgzIdbhEazIdlhhazIdwh8KazIdxh5azIdzh8EazIdCh8FaYaLfce86bba8Ya8FMh8Ya8Xa8EMh8Xa8Wa5Mh8Wa8Va8KMh8Va8UahMh8UaRaEMhRamydxh8Sxbkkamc:WDf8KjjjjbaPkjoivuv99lu8Jjjjjbca9Rgo8Kjjjjbdndnalcw0mbaiydbhraeabcitfgwalcdtciVBdlawarBdbdnalcd6mbaiclfhralcufhDawcxfhwinarydbhqawcuBdbawc98faqBdbawcwfhwarclfhraDcufgDmbkkalabfhwxekcbhqaocbBdKao9cb83izaocbBdwao9cb83ibJbbjZhkJbbjZhxinadaiaqcdtfydbcK2fhDcbhwinaoczfawfgraDawfIdbgmarIdbgP:tgsaxNaPMgPUdbaoawfgrasamaP:tNarIdbMUdbawclfgwcx9hmbkJbbjZakJbbjZMgk:vhxaqcefgqal9hmbkcbhradcbcecdaoIdlgmaoIdwgP9GEgwaoIdbgsaP9GEawasam9GEgzcdtgwfhHaoczfawfIdbhmaihwalhDinaiarcdtfgqydbhOaqawydbgABdbawaOBdbawclfhwaraHaAcK2fIdbam9DfhraDcufgDmbkdndnarcv6mbavc8X9kmbaralc98f6mekaiydbhraeabcitfgwalcdtciVBdlawarBdbaiclfhralcufhDawcxfhwinarydbhqawcuBdbawc98faqBdbawcwfhwarclfhraDcufgDmbkalabfhwxekaeabcitfgwamUdbawawydlc98GazVBdlabcefaeadaiaravcefgqz:djjjbhDawawydlciGaDabcu7fcdtVBdlaDaeadaiarcdtfalar9Raqz:djjjbhwkaocaf8Kjjjjbawk;Oddvue99dninabaecitfgrydlgwcd4gDTmednawciGgqci9hmbcihqdnawcl6mbabaecitfhbcbheawhqcehkindnaiabydbgDfRbbmbcbhkadaDcK2fgwIdwalIdw:tgxaxNawIdbalIdb:tgxaxNawIdlalIdl:tgxaxNMM:rgxaoIdb9DTmbaoaxUdbavaDBdbarydlhqkabcwfhbaecefgeaqcd46mbkakceGTmikaraqciGBdlskdnabcbaDalaqcdtfIdbarIdb:tgxJbbbb9FEgwaD7aecefgDfgecitfydlabawaDfgDcitfydlVci0mbaraqBdlkabaDadaialavaoz:ejjjbax:laoIdb9Fmbkkkjlevudndnabydwgxaladcetfgm8Vebcs4alaecetfgP8Vebgscs4falaicetfgz8Vebcs4ffaD0mbakmbcbhDabydxaq6mekavawcltfgxab8Pdw83dwaxab8Pdb83dbabydbhDdnabydwgwTmbaoaDcdtfhxawhsinalaxydbcetfcFFi87ebaxclfhxascufgsmbkkabaDawfBdbabydxhxab9cb83dwababydlaxci2fBdlaP8VebhscehDcbhxkdnascztcz91cu9kmbabaxcefBdwaPax87ebaoabydbcdtfaxcdtfaeBdbkdnam8Uebcu9kmbababydwgxcefBdwamax87ebaoabydbcdtfaxcdtfadBdbkdnaz8Uebcu9kmbababydwgxcefBdwazax87ebaoabydbcdtfaxcdtfaiBdbkarabydlfabydxci2faPRbb86bbarabydlfabydxci2fcefamRbb86bbarabydlfabydxci2fcdfazRbb86bbababydxcefBdxaDk:mPrHue99eue99eue99iu8Jjjjjbc;W;Gb9Rgx8KjjjjbdndnalmbcbhmxekcbhPaxc:m;Gbfcbc;Kbz:rjjjb8Aaxcualci9UgscltascjjjjiGEcbyd;0:G:cjbHjjjjbbgzBd:m9GaxceBd;S9GaxcuascK2gHcKfalcpFFFe0Ecbyd;0:G:cjbHjjjjbbgOBd:q9GaxcdBd;S9Gdnalci6gAmbarcd4hCascdthXaOhQazhLinavaiaPcx2fgrydwaC2cdtfhKavarydlaC2cdtfhYavarydbaC2cdtfh8AcbhraLhEinaQarfgma8Aarfg3Idbg5aYarfg8EIdbg8Fa5a8F9DEg5UdbamaKarfgaIdbg8Fa5a8Fa59DEg8FUdbamcxfgma3Idbg5a8EIdbgha5ah9EEg5UdbamaaIdbgha5aha59EEg5UdbaEa8Fa5MJbbbZNUdbaEaXfhEarclfgrcx9hmbkaQcKfhQaLclfhLaPcefgPas9hmbkkaOaHfgr9cb83dbar9cb83dzar9cb83dwaxcuascx2gralc:bjjjl0Ecbyd;0:G:cjbHjjjjbbgHBdN9GaxciBd;S9GascdthgazarfhvaxcwVhPaxclVhCaHh8Jazh8KcbhLinaxcbcj;Gbz:rjjjbhEaLas2cdthadnaAmba8Khrash3inaEarydbgmc8F91cjjjj94Vam7gmcQ4cx2fg8Ea8EydwcefBdwaEamcd4cFrGcx2fg8Ea8EydbcefBdbaEamcx4cFrGcx2fgmamydlcefBdlarclfhra3cufg3mbkkazaafh8AaHaafhXcbhmcbh3cbh8EcbhainaEamfgrydbhQara3BdbarcwfgKydbhYaKaaBdbarclfgrydbhKara8EBdbaQa3fh3aYaafhaaKa8Efh8Eamcxfgmcj;Gb9hmbkdnaAmbcbhravhminamarBdbamclfhmasarcefgr9hmbkavhrashminaEa8Aarydbg3cdtfydbg8Ec8F91a8E7cd4cFrGcx2fg8Ea8Eydbg8EcefBdbaXa8Ecdtfa3Bdbarclfhramcufgmmbka8JhrashminaCa8Aarydbg3cdtfydbg8Ec8F91a8E7cx4cFrGcx2fg8Ea8Eydbg8EcefBdbava8Ecdtfa3BdbarclfhramcufgmmbkavhrashminaPa8Aarydbg3cdtfydbg8Ec8F91cjjjj94Va8E7cQ4cx2fg8Ea8Eydbg8EcefBdbaXa8Ecdtfa3Bdbarclfhramcufgmmbkka8Jagfh8Ja8Kagfh8KaLcefgLci9hmbkaEaocetgrcuaocu9kEcbyd;0:G:cjbHjjjjbbgKBd:y9GaEclBd;S9Gdndnaoal9nmbaihralhminaKarydbcetfcFFi87ebarclfhramcufgmmbxdkkaKcFearz:rjjjb8Akcbh8EaEascbyd;0:G:cjbHjjjjbbg8ABd:C9GaOaHaHascdtfaHascitfa8AascbazaKaiawaDaqakz:hjjjbdndnalci6mba8Ahrashmina8EarRbbfh8EarcefhramcufgmmbkaE9cb83iwaE9cb83ibalawc9:fgrfcufar9UgrasaDfcufaD9Ugmaram0EhYcbhmcbhra8Ehaincbh3dnarTmba8AarfRbbceSh3kamaEaiaHydbcx2fgQydbaQclfydbaQcwfydbaKabaeadamawaqa3a3ce7a8EaY9nVaaamfaY6VGz:fjjjbfhmaHclfhHaaa8AarfRbb9Rhaasarcefgr9hmbkaEydxTmeabamcltfgraE8Piw83dwaraE8Pib83dbamcefhmxekaE9cb83iwaE9cb83ibcbhmkczhrinaEc:m;Gbfarfydbcbyd;4:G:cjbH:bjjjbbarc98fgrc989hmbkkaxc;W;Gbf8Kjjjjbamk:wKDQue99iue99iul9:euw99iu8Jjjjjbc;qb9RgP8Kjjjjbaxhsaxhzdndnavax0gHmbdnavTmbcbhOaehzavhAinawaDazydbcx2fgCcwfydbcetfgX8VebhQawaCclfydbcetfgL8VebhKawaCydbcetfgC8VebhYaXce87ebaLce87ebaCce87ebaOaKcs4aYcs4faQcs4ffhOazclfhzaAcufgAmbkaehzavhAinawaDazydbcx2fgCcwfydbcetfcFFi87ebawaCclfydbcetfcFFi87ebawaCydbcetfcFFi87ebazclfhzaAcufgAmbkcehzaqhsaOaq0mekalce86bbalcefcbavcufz:rjjjb8AxekaPaiBdxaPadBdwaPaeBdlavakaqci9Ug8Aaka8Aak6EaHEgK9RhEaxaK9Rh3aKcufh5aKceth8EaKcdtgCc98fh8FavcitgOaC9Rarfc98fhaascufhhavcufhgaraOfh8JJbbjZas:Y:vh8KcbazceakaxSEg8Lcdtg8M9Rh8NJFFuuhycuh8PcbhIcbh8RinaPclfa8RcdtfydbhQaPcb8Pd:y:G:cjbg8S83i9iaPcb8Pd:q:G:cjbgR83inaPcb8Pd1:G:cjbg8U83iUaPcb8Pdj:G:cjbg8V83i8WaPa8S83iyaPaR83iaaPa8U83iKaPa8V83izaQavcdtgYfh8WcbhXinabaQaXcdtgLfydbcK2fhAcbhzinaPc8WfazfgCaAazfgOIdbg8XaCIdbg8Ya8Xa8Y9DEUdbaCczfgCaOcxfIdbg8XaCIdbg8Ya8Xa8Y9EEUdbazclfgzcx9hmbkaba8WaXcu7cdtfydbcK2fhAcbhzaPIdUh8ZaPId9ih80aPId80h81aPId9ehBaPId8Wh83aPIdnhUinaPczfazfgCaAazfgOIdbg8XaCIdbg8Ya8Xa8Y9DEUdbaCczfgCaOcxfIdbg8XaCIdbg8Ya8Xa8Y9EEUdbazclfgzcx9hmbkaraLfgza80a8Z:tg8XaUa83:tg8YNa8YaBa81:tg8ZNa8Za8XNMMUdbazaYfaPIdyaPIdK:tg8XaPIdaaPIdz:tg8YNa8YaPId8KaPIdC:tg8ZNa8Za8XNMMUdbaXcefgXav9hmbkcbh85dnaHmbcbhAaQhza8JhCavhXinawaDazydbcx2fgOcwfydbcetfgL8Vebh8WawaOclfydbcetfg858Vebh86awaOydbcetfgO8Vebh87aLce87eba85ce87ebaOce87ebaCaAa86cs4a87cs4fa8Wcs4ffgABdbazclfhzaCclfhCaXcufgXmbkavhCinawaDaQydbcx2fgzcwfydbcetfcFFi87ebawazclfydbcetfcFFi87ebawazydbcetfcFFi87ebaQclfhQaCcufgCmbka8Jh85kdndndndndndndndndndndnava8E6mba8Eax9nmeavavaK9UgzaK29Raza320mda5aE9pmqa85Th87ceh8WaEhQxwka5ag9pmDa8Eax9nmixokavaK6mea5aE9pmwcehQaEhXa85Tmixlka5ag6mlxrka5ag9pmokcbhQaghXa85mekJFFuuh8XcbhLa5hzindnazcefgCaK6mbaQavaC9RgOaK6GmbarazcdtfIdbg8YaC:YNaravaz9RcdtfaYfc94fIdbg8ZaO:YNMg80a8X9Embdndna8KaOahf:YNg81:lJbbb9p9DTmba81:OhAxekcjjjj94hAka8ZasaA2aO9R:YNh8Zdndna8Kazasf:YNg81:lJbbb9p9DTmba81:OhOxekcjjjj94hOkamasaO2aC9R:Ya8YNa8ZMNa80Mg8Ya8Xa8Ya8X9DgOEh8XaCaLaOEhLkaza8LfgzaX6mbxlkkJFFuuh8XcbhLaEhCaahAa8FhOaKhzindnazaK6mbaQaCaK6GmbaraOfIdbg8Yaz:YNaAIdbg8ZaC:YNMg80a8X9Embdndna8Ka85aOfydbgYahf:YNg81:lJbbb9p9DTmba81:Oh8Wxekcjjjj94h8Wkamasa8W2aY9R:Yg81a8YNa8Za81NMNa80Mg8Ya8Xa8Ya8X9DgYEh8XazaLaYEhLkaCa8L9RhCaAa8NfhAaOa8MfhOaza8LfgzcufaX6mbxikka85Th87cbh8WaghQkJFFuuh8XcbhLaEhCaahAa8FhOaKhzindnazazaK9UgXaK29RaXa320mbdna8WTmbaCaCaK9UgXaK29RaXa320mekaraOfIdbg8Yaz:YNaAIdbg8ZaC:YNMg80a8X9EmbazhXaChYdna87mba85aOfydbgXhYkdndna8KaYahf:YNg81:lJbbb9p9DTmba81:Oh86xekcjjjj94h86ka8Zasa862aY9R:YNh8Zdndna8KaXahf:YNg81:lJbbb9p9DTmba81:OhYxekcjjjj94hYkamasaY2aX9R:Ya8YNa8ZMNa80Mg8Ya8Xa8Ya8X9DgXEh8XazaLaXEhLkaCa8L9RhCaAa8NfhAaOa8MfhOaza8LfgzcufaQ6mbkkaLTmba8Xay9DTmba8XhyaLhIa8Rh8Pka8Rcefg8Rci9hmbkdndnaoc8X9kmba8Pcb9omeka8Acufh85cbhYindndndnavaY9RaxaYaxfav0Eg8WTmbcbhAaeaYcdtfgzhCa8WhXinawaDaCydbcx2fgOcwfydbcetfgQ8VebhbawaOclfydbcetfgL8VebhrawaOydbcetfgO8VebhKaQce87ebaLce87ebaOce87ebaAarcs4aKcs4fabcs4ffhAaCclfhCaXcufgXmbka8WhOinawaDazydbcx2fgCcwfydbcetfcFFi87ebawaCclfydbcetfcFFi87ebawaCydbcetfcFFi87ebazclfhzaOcufgOmbkaAaq0mekalaYfgzce86bbazcefcba8Wcufz:rjjjb8AxekalaYfgzce86bbazcefcba85z:rjjjb8Aa8Ah8Wka8WaYfgYav9pmdxbkkaravcdtg8WfhLdnaITmbaPclfa8PcdtfydbhzaIhCinaLazydbfcb86bbazclfhzaCcufgCmbkkdnavaI9nmbaPclfa8PcdtfydbaIcdtfhzavaI9RhCinaLazydbfce86bbazclfhzaCcufgCmbkkcbhYindnaYa8PSmbcbhzaraPclfaYcdtfydbgKa8Wz:qjjjbhCavhXaIhOinaKaOazaLaCydbgQfRbbgAEcdtfaQBdbaCclfhCaOaAfhOazaA9RcefhzaXcufgXmbkkaYcefgYci9hmbkabaeadaialaIaocefgCarawaDaqakaxamz:hjjjbabaeaIcdtgzfadazfaiazfalaIfavaI9RaCarawaDaqakaxamz:hjjjbkaPc;qbf8Kjjjjbk:Seeru8Jjjjjbc:q;ab9Rgo8Kjjjjbaoc:q8WfcFecjzz:rjjjb8AcbhrdnadTmbaehwadhDinaoarcdtfawydbgqBdbaoc:q8WfaqcFiGcdtfgkydbhxakaqBdbawclfhwaraxaq9hfhraDcufgDmbkkabaeadaoaraiavz:jjjjbaoc:q;abf8Kjjjjbk;Sqloud99euD998Jjjjjbc:W;ab9Rgr8KjjjjbdndnadTmbaocd4hwcbhDcbhqindnavaeclfydbaw2cdtfgkIdbavaeydbaw2cdtfgxIdbgm:tgPavaecwfydbaw2cdtfgsIdlaxIdlgz:tgHNakIdlaz:tgOasIdbam:tgAN:tgCaCNaOasIdwaxIdwgX:tgQNakIdwaX:tgOaHN:tgHaHNaOaANaPaQN:tgPaPNMMgOJbbbb9Bmbarc8WfaDcltfgkaCaO:rgO:vgCUdwakaPaO:vgPUdlakaHaO:vgHUdbakaCaXNaHamNazaPNMM:mUdxaDcefhDkaecxfheaqcifgqad6mbkab9cb83dyab9cb83daab9cb83dKab9cb83dzab9cb83dwab9cb83dbaDTmearcbBd8Sar9cb83iKar9cb83izarczfavalaoarc8Sfcbcraiz:kjjjbarIdKhQarIdChLarIdzhKar9cb83iwar9cb83ibararc8WfaDczarc8Sfcbcicbz:kjjjbJbbbbhmdnarIdwgzazNarIdbgHaHNarIdlgXaXNMMgCJbbbb9BmbJbbjZaC:r:vhmkazamNhCaXamNhXaHamNhHJbbjZhmarc8WfheaDhvinaecwfIdbaCNaeIdbaHNaXaeclfIdbNMMgzamazam9DEhmaeczfheavcufgvmbkabaQUdwabaLUdlabaKUdbabarId3UdxdndnamJ;n;m;m899FmbJbbbbhzarc8WfheinaecxfIdbaQaecwfIdbgPNaKaeIdbgONaLaeclfIdbgANMMMaCaPNaHaONaXaANMM:vgPazaPaz9EEhzaeczfheaDcufgDmbkabaCUd8KabaXUdaabaHUd3abaQaCazN:tUdKabaLaXazN:tUdCabaKaHazN:tUdzabJbbjZamamN:t:rgmUdydndnaCJbbj:;aCJbbj:;9GEgzJbbjZazJbbjZ9FEJbb;:9cNJbbbZJbbb:;aCJbbbb9GEMgz:lJbbb9p9DTmbaz:Ohexekcjjjj94hekabae86b8UdndnaXJbbj:;aXJbbj:;9GEgzJbbjZazJbbjZ9FEJbb;:9cNJbbbZJbbb:;aXJbbbb9GEMgz:lJbbb9p9DTmbaz:Ohvxekcjjjj94hvkabav86bRdndnaHJbbj:;aHJbbj:;9GEgzJbbjZazJbbjZ9FEJbb;:9cNJbbbZJbbb:;aHJbbbb9GEMgz:lJbbb9p9DTmbaz:Ohwxekcjjjj94hwkabaw86b8SdndnaecKtcK91:YJbb;:9c:vaC:t:lavcKtcK91:YJbb;:9c:vaX:t:lawcKtcK91:YJbb;:9c:vaH:t:lamMMMJbb;:9cNJbbjZMgm:lJbbb9p9DTmbam:Ohexekcjjjj94hekaecFbaecFb9iEhexekabcjjj;8iBdycFbhekabae86b8Vxekab9cb83dyab9cb83daab9cb83dKab9cb83dzab9cb83dwab9cb83dbkarc:W;abf8Kjjjjbk;7woDuo99eue99euv998Jjjjjbcje9Rgw8Kjjjjbawc;abfcbaocdtgDz:rjjjb8Aawc;GbfcbaDz:rjjjb8AawcafhDawhqaohkinaqcFFF97BdbaDcFFF;7rBdbaqclfhqaDclfhDakcufgkmbkavcd4hxaicd4hmdnadTmbaocx2hPcbhsinashzdnarTmbarascdtfydbhzkaeazam2cdtfgDIdwhHaDIdlhOaDIdbhAalazax2cdtfIdbhCcbhDawcafhqawc;Gbfhvawhkawc;abfhiinaCaDc:O:G:cjbfIdbaHNaDc:G:G:cjbfIdbaANaDc:K:G:cjbfIdbaONMMgXMhQazhLdnaXaC:tgXaqIdbgK9DgYmbavydbhLkavaLBdbazhLdnaQakIdbg8A9EmbaiydbhLa8AhQkaiaLBdbakaQUdbaqaXaKaYEUdbaiclfhiakclfhkavclfhvaqclfhqaPaDcxfgD9hmbkascefgsad9hmbkkJbbbbhQcbhLawc;GbfhDawc;abfhqcbhkinalaqydbgvax2cdtfIdbalaDydbgiax2cdtfIdbaeavam2cdtfgvIdwaeaiam2cdtfgiIdw:tgCaCNavIdbaiIdb:tgCaCNavIdlaiIdl:tgCaCNMM:rMMgCaQaCaQ9EgvEhQakaLavEhLaqclfhqaDclfhDaoakcefgk9hmbkJbbbbhCdnaeawc;abfaLcdtgqfydbgkam2cdtfgDIdwaeawc;Gbfaqfydbgvam2cdtfgqIdwgH:tgXaXNaDIdbaqIdbgA:tg8Aa8ANaDIdlaqIdlgE:tgOaONMMgKJbbbb9ETmbaK:rgCalakax2cdtfIdbMalavax2cdtfIdb:taCaCM:vhCkaQJbbbZNhKaXaCNaHMhHaOaCNaEMhOa8AaCNaAMhAdnadTmbcbhqarhkinaqhDdnarTmbakydbhDkdnalaDax2cdtfIdbg3aeaDam2cdtfgDIdwaH:tgQaQNaDIdbaA:tgCaCNaDIdlaO:tgXaXNMMg5:rgEMg8EaK9ETmbJbbbbh8Adna5Jbbbb9ETmba8EaK:taEaEM:vh8Aka8AaQNaHMhHa8AaXNaOMhOa8AaCNaAMhAa3aKaEMMJbbbZNhKkakclfhkadaqcefgq9hmbkkabaKUdxabaHUdwabaOUdlabaAUdbawcjef8Kjjjjbk:reevu8Jjjjjbcj8W9Rgr8Kjjjjbaici2hwcbhDdnaiTmbarhiawhqinaiaeadRbbgkcdtfydbBdbaDakcefgkaDak0EhDaiclfhiadcefhdaqcufgqmbkkabarawaeaDalaoz:jjjjbarcj8Wf8Kjjjjbk:Eeeeu8Jjjjjbca9Rgo8Kjjjjbab9cb83dyab9cb83daab9cb83dKab9cb83dzab9cb83dwab9cb83dbdnadTmbaocbBd3ao9cb83iwao9cb83ibaoaeadaialaoc3falEavcbalEcrcbz:kjjjbabao8Pib83dbabao8Piw83dwkaocaf8Kjjjjbk::meQu8Jjjjjbcjz9Rgv8KjjjjbcbhoavcjPfcbaez:rjjjb8Aavcjxfcbaez:rjjjb8AdnaiTmbadhoaihrinavcjxfaoRbbfgwawRbbcef86bbavcjxfaocefRbbfgwawRbbcef86bbavcjxfaocdfRbbfgwawRbbcef86bbaocifhoarcufgrmbkcbhDcjehoadhqcehkindndnalTmbcbhxcuhmaqhrakhwcuhPinawcufamaoavcjPfarcefRbbgsfRbb9RcFeGgzci6aoavcjPfarRbbgHfRbb9RcFeGgOci6faoavcjPfarcdfRbbgAfRbb9RcFeGgCci6fgXcOtaOcFr7azaCf9RcwtVavcjxfaAfRbbgzavcjxfaHfRbbgHavcjxfasfRbbgsaHas6Egsazas6EcFe7VgsaP9kgzEhmaXcd6gHaxcefgOal9iVce9hmdasaPazEhPaxaOaHEhxarcifhrawai6hsawcefhwasmbxdkkcuhmaqhrakhwcuhxinawcufamaoavcjPfarcefRbbfRbb9RcFeGci6aoavcjPfarRbbfRbb9RcFeGci6faoavcjPfarcdfRbbfRbb9RcFeGci6fgPax9kgsEhmaPce0meaPaxasEhxarcifhrawai6hPawcefhwaPmbkkadamci2fgrcdfRbbhwarcefRbbhxarRbbhPadaDci2fgrcifaramaD9Rci2zNjjjb8AaPavcjPffaocefgo86bbaPavcjxffgmamRbbcuf86bbaxavcjPffao86bbaxavcjxffgmamRbbcuf86bbarcdfaw86bbarcefax86bbaraP86bbawavcjPffao86bbawavcjxffgrarRbbcuf86bbaqcifhqakcefhkaDcefgDai9hmbkcbhzdnalcb9mmbcbhsavcjPfcbaez:rjjjb8Aadcvfhlinadasci2fgxcefgDRbbhoaxcdfgqRbbhrdndnavcjPfaxRbbgmfRbbmbavcjPfarfRbbhwdndndnavcjPfaofRbbTmbawcFeGTmexikawcFeGmdascefgAai9pmdasc980mdascifhQcbhLarcFeGhCamcFeGhXalhwcbhKcbhYinawcufRbbhPawRbbhOcehkdndnawc9:fRbbgHao9hmbaPcFeGamSmekdnaPcFeGao9hmbaOcFeGamSmekaHamSaOcFeGaoSGhkkceh8AaYceGhYdndnaHar9hmbaPcFeGaoSmekdnaPcFeGar9hmbaOcFeGaoSmekaHaoSaOcFeGarSGh8AkakaYVhYaLaHcFeGgHaXSaPcFeGgPaCSGaPaXSaOcFeGgPaCSGVaHaCSaPaXSGVVhLa8AaKceGVhKdnaAcefgPai9pmbawcifhwaAaQ6hHaPhAaHmekkaYTmeaKmekarhwaohPaohHarhOamhrxdkdnaYTaLVceGTmbaYaKTVaLVceGmekamhwarhParhHamhOaohrxekaohwamhPamhHaohOkavcjPfarfce86bbavcjPfawfce86bbaxaH86bbaqar86bbaDaO86bbavcjPfaPfce86bbalcifhlascefgsai9hmbkkavcFeaecetz:rjjjbhwaici2hrindnawadRbbgmcetfgx8Uebgocu9kmbaxaz87ebawcjlfazcdtfabamcdtfydbBdbazhoazcefhzkadao86bbadcefhdarcufgrmbkazcdthokabavcjlfaoz:qjjjb8Aavcjzf8KjjjjbkObabaiaeadcbz:njjjbk9teiucbcbyd;8:G:cjbgeabcifc98GfgbBd;8:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;8:G:cjbgeabcrfc94GfgbBd;8:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd;8:G:cjbge9Rcifc98GaefgbBd;8:G:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akk:3qeludndnadch6mbadTmeabaead;8qbbabskabaeSmbdnaeadabfgi9Rcbadcet9R0mbadTmeabaead;8qbbabskaeab7ciGhldndndnabae9pmbdnalTmbadhvabhixikdnabciGmbadhvabhixdkadTmiabaeRbb86bbadcufhvdnabcefgiciGmbaecefhexdkavTmiabaeRbe86beadc9:fhvdnabcdfgiciGmbaecdfhexdkavTmiabaeRbd86bdadc99fhvdnabcifgiciGmbaecifhexdkavTmiabaeRbi86biabclfhiaeclfheadc98fhvxekdnalmbdnaiciGTmbadTmlabadcufgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc9:fgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc99fgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc98fgdfaeadfRbb86bbkadcl6mbdnadc98fgocxGcxSmbaocd4cefciGhiaec98fhlabc98fhvinavadfaladfydbBdbadc98fhdaicufgimbkkaocx6mbaec9Wfhvabc9WfhoinaoadfgicxfavadfglcxfydbBdbaicwfalcwfydbBdbaiclfalclfydbBdbaialydbBdbadc9Wfgdci0mbkkadTmdadhidnadciGglTmbaecufhvabcufhoadhiinaoaifavaifRbb86bbaicufhialcufglmbkkadcl6mdaec98fhlabc98fhvinavaifgecifalaifgdcifRbb86bbaecdfadcdfRbb86bbaecefadcefRbb86bbaeadRbb86bbaic98fgimbxikkavcl6mbdnavc98fglc3Gc3Smbavalcd4cefcrGgdcdt9RhvinaiaeydbBdbaeclfheaiclfhiadcufgdmbkkalc36mbinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfaeczfydbBdbaicCfaecCfydbBdbaicKfaecKfydbBdbaic3faec3fydbBdbaecafheaicafhiavc9Gfgvci0mbkkavTmbdndnavcrGgdmbavhlxekavc94GhlinaiaeRbb86bbaicefhiaecefheadcufgdmbkkavcw6mbinaiaeRbb86bbaicefaecefRbb86bbaicdfaecdfRbb86bbaicifaecifRbb86bbaiclfaeclfRbb86bbaicvfaecvfRbb86bbaicofaecofRbb86bbaicrfaecrfRbb86bbaicwfhiaecwfhealc94fglmbkkabkk:pedbcj:GdktFFuuFFuuFFuubbbbFFuFFFuFFFuFbbbbbbjZbbbbbbbbbbbbbbjZbbbbbbbbbbbbbbjZ86;nAZ86;nAZ86;nAZ86;nA:;86;nAZ86;nAZ86;nAZ86;nA:;86;nAZ86;nAZ86;nAZ86;nA:;bc;0:Gdkxebbbdbbbj:qbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,a=WebAssembly.instantiate(n(u),{}).then(function(m){t=m.instance,t.exports.__wasm_call_ctors()});function n(m){for(var w=new Uint8Array(m.length),_=0;_<m.length;++_){var T=m.charCodeAt(_);w[_]=T>96?T-97:T>64?T-39:T+4}for(var P=0,_=0;_<m.length;++_)w[P++]=w[_]<60?e[w[_]]:(w[_]-60)*64+w[++_];return w.buffer.slice(0,P)}function r(m){if(!m)throw new Error("Assertion failed")}function s(m){return new Uint8Array(m.buffer,m.byteOffset,m.byteLength)}var c=48,h=16;function l(m,w){var _=m.meshlets[w*4+0],T=m.meshlets[w*4+1],P=m.meshlets[w*4+2],f=m.meshlets[w*4+3];return{vertices:m.vertices.subarray(_,_+P),triangles:m.triangles.subarray(T,T+f*3)}}function b(m,w,_,T,P,f,M,S,R,k){var B=t.exports.sbrk,K=t.exports.meshopt_buildMeshletsBound(w.length,f,M),Q=B(K*h),le=B(w.length*4),ee=B(w.length),$=B(w.byteLength),ge=B(_.byteLength),ne=new Uint8Array(t.exports.memory.buffer);ne.set(s(w),$),ne.set(s(_),ge);var q=m(Q,le,ee,$,w.length,ge,T,P,f,M,S,R,k);ne=new Uint8Array(t.exports.memory.buffer);for(var ve=ne.subarray(Q,Q+q*h),ke=new Uint32Array(ve.buffer,ve.byteOffset,ve.byteLength/4).slice(),Te=0;Te<q;++Te){var Qe=ke[Te*4+0],se=ke[Te*4+1],T=ke[Te*4+2],Oe=ke[Te*4+3];t.exports.meshopt_optimizeMeshlet(le+Qe*4,ee+se,Oe,T)}var Me=q?ke[(q-1)*4+0]+ke[(q-1)*4+2]:0,Ge=q?ke[(q-1)*4+1]+ke[(q-1)*4+3]*3:0,Pt={meshlets:ke,vertices:new Uint32Array(ne.buffer,le,Me).slice(),triangles:new Uint8Array(ne.buffer,ee,Ge).slice(),meshletCount:q};return B(Q-B(0)),Pt}function v(m){var w=new Float32Array(t.exports.memory.buffer,m,c/4);return{centerX:w[0],centerY:w[1],centerZ:w[2],radius:w[3],coneApexX:w[4],coneApexY:w[5],coneApexZ:w[6],coneAxisX:w[7],coneAxisY:w[8],coneAxisZ:w[9],coneCutoff:w[10]}}function y(m,w,_,T){var P=t.exports.sbrk,f=[],M=P(w.byteLength),S=P(m.vertices.byteLength),R=P(m.triangles.byteLength),k=P(c),B=new Uint8Array(t.exports.memory.buffer);B.set(s(w),M),B.set(s(m.vertices),S),B.set(s(m.triangles),R);for(var K=0;K<m.meshletCount;++K){var Q=m.meshlets[K*4+0],le=m.meshlets[K*4+1],ee=m.meshlets[K*4+3];t.exports.meshopt_computeMeshletBounds(k,S+Q*4,R+le,ee,M,_,T),f.push(v(k))}return P(M-P(0)),f}function g(m,w,_,T){var P=t.exports.sbrk,f=P(c),M=P(m.byteLength),S=P(w.byteLength),R=new Uint8Array(t.exports.memory.buffer);R.set(s(m),M),R.set(s(w),S),t.exports.meshopt_computeClusterBounds(f,M,m.length,S,_,T);var k=v(f);return P(f-P(0)),k}function x(m,w,_,T,P){var f=t.exports.sbrk,M=f(c),S=f(m.byteLength),R=T?f(T.byteLength):0,k=new Uint8Array(t.exports.memory.buffer);k.set(s(m),S),T&&k.set(s(T),R),t.exports.meshopt_computeSphereBounds(M,S,w,_,R,T?P:0);var B=v(M);return f(M-f(0)),B}return{ready:a,supported:!0,buildMeshlets:function(m,w,_,T,P,f){r(m.length%3==0),r(w instanceof Float32Array),r(w.length%_==0),r(_>=3),r(T>=3&&T<=256),r(P>=1&&P<=512),f=f||0;var M=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m);return b(t.exports.meshopt_buildMeshletsFlex,M,w,w.length/_,_*4,T,P,P,f,0)},buildMeshletsFlex:function(m,w,_,T,P,f,M,S){r(m.length%3==0),r(w instanceof Float32Array),r(w.length%_==0),r(_>=3),r(T>=3&&T<=256),r(P>=1&&f<=512),r(P<=f),M=M||0,S=S||0;var R=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m);return b(t.exports.meshopt_buildMeshletsFlex,R,w,w.length/_,_*4,T,P,f,M,S)},buildMeshletsSpatial:function(m,w,_,T,P,f,M){r(m.length%3==0),r(w instanceof Float32Array),r(w.length%_==0),r(_>=3),r(T>=3&&T<=256),r(P>=1&&f<=512),r(P<=f),M=M||0;var S=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m);return b(t.exports.meshopt_buildMeshletsSpatial,S,w,w.length/_,_*4,T,P,f,M)},extractMeshlet:function(m,w){return r(w>=0&&w<m.meshletCount),l(m,w)},computeClusterBounds:function(m,w,_){r(m.length%3==0),r(m.length/3<=512),r(w instanceof Float32Array),r(w.length%_==0),r(_>=3);var T=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m);return g(T,w,w.length/_,_*4)},computeMeshletBounds:function(m,w,_){return r(w instanceof Float32Array),r(w.length%_==0),r(_>=3),y(m,w,w.length/_,_*4)},computeSphereBounds:function(m,w,_,T){return r(m instanceof Float32Array),r(m.length%w==0),r(w>=3),r(!_||_ instanceof Float32Array),r(!_||_.length%T==0),r(!_||T>=1),r(!_||m.length/w==_.length/T),T=T||0,x(m,m.length/w,w*4,_,T*4)}}})();var z8=(function(){var u="b9H79Tebbbe9vx9Geueu9Geub9Gbb9Gkuuuuuuuuuuub9Gouuuuuub9Gwuuuuuu9999b9Giuuueu9Ge98e999Gvuuuuueu9Gd99ueu9Ge99e999Gd98ue98isPdilvboberrwDqklve9Weiiviebeoweuecj:Gdkr9Avo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbK9TW79O9V9Wt9F9NW9UWV9HtW9u9H9U9NW9Ut7beL9TW79O9V9Wt9F9NW9UWV9HtW9o9VV9T9H27bil79IV9RblDwebcekdorq;X9PPdbk;e8EvHuw99euv99wu8Jjjjjbc;Wb9Rgk8Kjjjjbakcxfcbc;Kbz:fjjjb8AakcualcdtalcFFFFi0Ecbyd:W:2:cjbHjjjjbbgxBdxakceBd2adci9Uhmalcd4alfhPcehsinasgzcethsazaP6mbkakcuazcdtgsazcFFFFi0Ecbyd:W:2:cjbHjjjjbbgPBdzakcdBd2aPcFeasz:fjjjbhHaDcd4hOarcd4hAavcd4hCdnalTmbazcufhrcbhvindndnaHcbaiavaC2cdtfgzydlgDaDcjjjj94SEgPcH4cbaoavaA2cdtfgsydlgXcs4aXcjjjj94SE7aP7c:F:b:DD2cbazydbgQaQcjjjj94SEgPcH4cbasydbgLcs4aLcjjjj94SE7aP7c;D;O:B8J27cbazydwgKaKcjjjj94SEgzcH4cbasydwgYcs4aYcjjjj94SE7az7c:3F;N8N27awavaO2cdtfgzydlg8AazydbgE7cFFFFrGgzcm4az7c:fjjK27arGgPcdtfgzydbgscuSmba8A::h3aE::h5aY::h8EaX::h8FaL::haaK::hhaD::hgaQ::h8JcehDinaDhzdnaiasaC2cdtfgDIdba8J9CmbaDIdlag9CmbaDIdwah9CmbaoasaA2cdtfgDIdbaa9CmbaDIdla8F9CmbaDIdwa8E9CmbawasaO2cdtfgDIdba59CmbaDIdla39BmikazcefhDaHaPazfarGgPcdtfgzydbgscu9hmbkkazavBdbavhskaxavcdtfasBdbavcefgval9hmbkkcbhPaHcbyd:0:2:cjbH:bjjjbbakceBd2ak9cb83ibakaeadaxalakcxfz:cjjjbcuamcltadcFFFFd0Ecbyd:W:2:cjbHjjjjbbh8Kakcxfakyd2gKcdtfa8KBdbakaKcefgYBd2dnadci6mbaehsa8KhzamhvindndnaeTmbascwfydbhDasclfydbhHasydbhrxekaPcdfhDaPcefhHaPhrkJbbbbh8JJbbbbJbbbbJbbbbJbbbbJbbjZJbbj:;awaHaO2cdtfgXIdbawaraO2cdtfgQIdbga:tawaDaO2cdtfgLIdlaQIdlgh:tggNaXIdlah:tghaLIdbaa:tN:tgaJbbbb9EEaaJbbbb9BEg5aiaraC2cdtfgrIdwgaaiaHaC2cdtfgHIdwg39BEa5arIdlg8FaHIdlg8L9BEa5arIdbg8EaHIdbg8M9BEg5aaaiaDaC2cdtfgDIdwg8N9BEa5a8FaDIdlgy9BEa5a8EaDIdbg8P9BEg5a3a8N9BEa5a8Lay9BEa5a8Ma8P9BEh5dnaga3aa:tNaha8Naa:tN:tgaaaNaga8Ma8E:tNaha8Pa8E:tN:tg8Ea8ENaga8La8F:tNahaya8F:tN:tggagNMMghJbbbb9Bmba5ah:r:vh8Jkazcxfa5Udbazcwfaaa8JNUdbazclfaga8JNUdbaza8Ea8JNUdbascxfhsazczfhzaPcifhPavcufgvmbkkcbhzakcxfaYcdtfcuadcdtadcFFFFi0Ecbyd:W:2:cjbHjjjjbbgDBdbakaKcdfgPBd2dnadTmbaDhsinasazBdbasclfhsadazcefgz9hmbkkakcxfaPcdtfcuamcdtadcFFFF970Ecbyd:W:2:cjbHjjjjbbgvBdbakaKcifgzBd2akcxfazcdtfamcbyd:W:2:cjbHjjjjbbgYBdbakaKclfBd2dnadci6mba8KcxfhsavhPcbhzinaPazBdbaYazfcdcbasIdbg8JJbbbb9DEa8JJbbbb9EV86bbaPclfhPasczfhsamazcefgz9hmbkkdnalTmbcbhIakydlh8Rakydbh8SinaIcdthzdna8SaIcefgIcdtfydbgsa8SazfydbgzSmbasaz9RhQa8RazcdtfhLcbhRinaLaRcdtfg8Uydbgzcd4g8Vci2g8WazciGcdtgsyd:e:G:cjbfhza8Wasydj:G:cjbfhsdnaeTmbaeazcdtfydbhzaeascdtfydbhskdnaRcefgRaQ9pmbaxazcdtfydbhKaxascdtfydbhEaYa8Vfh8Aava8Vcdtfh8XaRhwinaLawcdtfgXydbgzcd4gsci2gOazciGcdtgzyd:e:G:cjbfhPaOazydj:G:cjbfhzdnaeTmbaeaPcdtfydbhPaeazcdtfydbhzkdndnaxazcdtfydbaKSmbaxaPcdtfydbaE9hmekaYasfRbbgza8ARbbgPVciSmbdnazaPGmba8VhPdna8Va8XydbgzSmba8XhHinaHavazgPcdtfgrydbgzBdbarhHaPaz9hmbkkdnasavascdtfgHydbgzSmbinaHavazgscdtfgrydbgzBdbarhHasaz9hmbkkaPasSmbaYasfgHRbbaYaPfgzRbbVciSmeavascdtfaPBdbazazRbbaHRbbV86bbkdna8UydbciGa8WfgsaDascdtfgPydbgzSmbinaPaDazgscdtfgHydbgzBdbaHhPasaz9hmbkkdnaXydbciGaOfgPaDaPcdtfgHydbgzSmbinaHaDazgPcdtfgrydbgzBdbarhHaPaz9hmbkkasaPSmbaDaPcdtfasBdbkawcefgwaQ9hmbkkaRaQ9hmbkkaIal9hmbkkdnadTmbcbhrinarhsdnaraDarcdtfgwydbgzSmbawhPinaPaDazgscdtfgHydbgzBdbaHhPasaz9hmbkkawasBdbarcefgrad9hmbkcbh8Vabcbadcltz:fjjjbhQdnadci6mbaqceGhKaDhLaeh8Acbh8Windna8Ka8WcltfgPIdxJbbbb9Bmbaea8Wci2gEcdtfhXcbhsa8VhwinaQaLasfydbcltfhzdndnaeTmba8AasfydbhHaXasc:e:G:cjbfydbcdtfydbhOaXascj:G:cjbfydbcdtfydbhxxekasc:e:G:cjbfydbaEfhOascj:G:cjbfydbaEfhxawhHkazaPIdbghaoaHaA2cdtfgrIdbg8JaPIdwg8EarIdwggNaha8JNaPIdlg5arIdlghNMMgaN:tg8FJbbbbJbbjZa8EagaaN:tg8Ea8ENa8Fa8FNa5ahaaN:tgaaaNMMg8F:r:va8FJbbbb9BEJ;As6nJbbjZaiaxaC2cdtfgrIdwaiaHaC2cdtfgHIdwg3:tg8Faga8FagNarIdbaHIdbg8L:tg8Ma8JNaharIdlaHIdlg8N:tgyNMMg8FN:tg5aiaOaC2cdtfgHIdwa3:tg3aga3agNaHIdba8L:tg8Pa8JNahaHIdla8N:tg8NNMMg3N:tggNa8Ma8Ja8FN:tg8La8Pa8Ja3N:tg8JNayaha8FN:tg8Fa8Naha3N:tghNMMJbbbbJbbjZa5a5Na8La8LNa8Fa8FNMMagagNa8Ja8JNahahNMMNg8J:rgg:va8JJbbbb9BENgh:lg8Ja8JJbbjZ9EEg8Ja8JJ7;A9s89NJ:L9t9s::MNJ;ob;jZMJbbjZa8J:t:rNg8J:ta8JahJbbbb9DENg8Jaga8JNaKEg8JNazIdbMUdbazaaa8JNazIdlMUdlaza8Ea8JNazIdwMUdwawcefhwasclfgscx9hmbkkaLcxfhLa8Acxfh8Aa8Vcifh8Va8Wcefg8Wam9hmbkcbhrinarhsdnaravarcdtfgPydbgzSmbinaPavazgscdtfgHydbgzBdbaHhPasaz9hmbkkaQarc8W2fgzc3fJbbjZJbbj:;aYasfRbbceGEg8JUdbazc8Sfa8JUdbaza8JUdxarcefgram9hmbkkaqcdGhvcbhsaDhPaQhzindnasaPydb9hmbdndnazcwfgHIdbg8Ja8JNazIdbggagNazclfgrIdbghahNMMgaJbbbb9BmbaHa8JJbbjZaa:r:vgaNUdbarahaaNUdbazagaaNg8JUdbxekaHa8JJbbbbNUdbarahJbbbbNUdbazagJbbbbNg8JUdba8JJbbjZavEh8Jkaza8JUdbkaPclfhPazczfhzadascefgs9hmbkcbhzaQhsindnazaDydbgPSmbasaQaPcltfgPydwBdwasaP8Pdb83dbkaDclfhDasczfhsadazcefgz9hmbkkdnakyd2gsTmbascdtakcxffc98fhzinazydbcbyd:0:2:cjbH:bjjjbbazc98fhzascufgsmbkkakc;Wbf8Kjjjjbk;:levucualcefgocdtaocFFFFi0Ecbyd:W:2:cjbHjjjjbbhoavavyd9GgrcdtfaoBdbavarcefBd9GabaoBdbcuadcdtadcFFFFi0Ecbyd:W:2:cjbHjjjjbbhoavavyd9GgrcdtfaoBdbavarcefBd9GabaoBdlabydbclfcbalcdtz:fjjjbhoadci9UhwdnadTmbdnaeTmbaehvadhrinaoaiavydbcdtfydbcdtfgDaDydbcefBdbavclfhvarcufgrmbxdkkadhraihvinaoavydbcdtfgDaDydbcefBdbavclfhvarcufgrmbkkdnalTmbcbhraohvinavydbhDavarBdbavclfhvaDarfhralcufglmbkkdnadci6mbabydlhrcbhlcdhvindndnaeTmbaiaealfgqydbcdtfhDaiaqcwfydbcdtfhdaiaqclfydbcdtfhqxekaialfgDcwfhdaDclfhqkadydbhdaqydbhqaoaDydbcdtfgDaDydbgDcefBdbaraDcdtfavc9:fBdbaoaqcdtfgDaDydbgDcefBdbaraDcdtfavcufBdbaoadcdtfgDaDydbgDcefBdbaraDcdtfavBdbalcxfhlavclfhvawcufgwmbkkabydbcbBdbk:SEvxui99duv99xu8Jjjjjbc;Wb9Rgw8Kjjjjbawcxfcbc;Kbz:fjjjb8AawcualcdtalcFFFFi0Ecbyd:W:2:cjbHjjjjbbgDBdxawceBd2adci9Uhqalcd4alfhkaoz:mjjjbhocehxinaxgmcethxamak6mbkawcuamcdtgxamcFFFFi0Ecbyd:W:2:cjbHjjjjbbgkBdzawcdBd2akcFeaxz:fjjjbhPavcd4hsdnalTmbamcufhzcbhHindndnaPcbaiaHas2cdtfgmydlgvavcjjjj94SEgxcH4ax7c:F:b:DD2cbamydbgOaOcjjjj94SEgxcH4ax7c;D;O:B8J27cbamydwgAaAcjjjj94SEgmcH4am7c:3F;N8N27azGgkcdtfgmydbgxcuSmbaA::hCav::hXaO::hQcehvinavhmdnaiaxas2cdtfgvIdbaQ9CmbavIdlaX9CmbavIdwaC9BmikamcefhvaPakamfazGgkcdtfgmydbgxcu9hmbkkamaHBdbaHhxkaDaHcdtfaxBdbaHcefgHal9hmbkkcbhkaPcbyd:0:2:cjbH:bjjjbbawceBd2aw9cb83ibawaeadaDalawcxfz:cjjjbcuaqcltadcFFFFd0Ecbyd:W:2:cjbHjjjjbbhLawcxfawyd2gKcdtfaLBdbawaKcefgOBd2dnadci6mbaehxaLhmaqhHindndnaeTmbaxcwfydbhzaxclfydbhvaxydbhPxekakcdfhzakcefhvakhPkJbbbbhQdnaiavas2cdtfgvIdbaiaPas2cdtfgPIdbgX:tgYaiazas2cdtfgzIdlaPIdlgC:tg8ANavIdlaC:tgCazIdbaX:tgEN:tgXaXNaCazIdwaPIdwg3:tg5NavIdwa3:tg3a8AN:tgCaCNa3aENaYa5N:tgYaYNMMg8AJbbbb9BmbJbbjZa8A:r:vhQkamcxfa8AJbbbb9CBdbamcwfaXaQNUdbamclfaYaQNUdbamaCaQNUdbaxcxfhxamczfhmakcifhkaHcufgHmbkkcbhmawcxfaOcdtfcuadcdtg8EadcFFFFi0Ecbyd:W:2:cjbHjjjjbbgvBdbawaKcdfg8FBd2dnadTmbavhxinaxamBdbaxclfhxadamcefgm9hmbkkdnalTmbcbhaawydlhhawydbhginaacdthmdnagaacefgacdtfydbgxagamfydbgmSmbaxam9RhAahamcdtfh8Jcbh8Kina8Ja8Kcdtfg8Lydbgmcd4gkci2g8MamciGcdtgxyd:e:G:cjbfhma8Maxydj:G:cjbfhxdnaeTmbaeamcdtfydbhmaeaxcdtfydbhxkdna8Kcefg8KaA9pmbaLakcltfhOaDamcdtfydbh8NaDaxcdtfydbhya8KhHina8JaHcdtfg8Pydbgmcd4gkci2gzamciGgPcdtgmyd:e:G:cjbfhxazamydj:G:cjbfhmdnaeTmbaeaxcdtfydbhxaeamcdtfydbhmkdndnaDamcdtfydba8NSmbaDaxcdtfydbay9hmekaOIdwaLakcltfgmIdwNaOIdbamIdbNaOIdlamIdlNMMao9ETmbaOydxamydx9hmbdna8LydbciGa8MfgxavaxcdtfgkydbgmSmbinakavamgxcdtfgPydbgmBdbaPhkaxam9hmbka8PydbciGhPkdnaPazfgkavakcdtfgPydbgmSmbinaPavamgkcdtfgzydbgmBdbazhPakam9hmbkkaxakSmbavakcdtfaxBdbkaHcefgHaA9hmbkka8KaA9hmbkkaaal9hmbkkdndndnadTmbcbhzinazhxdnazavazcdtfgHydbgmSmbaHhkinakavamgxcdtfgPydbgmBdbaPhkaxam9hmbkkaHaxBdbazcefgzad9hmbkcbh8Mabcbadcx2z:fjjjbh8Padcd9nmeavhAaeh8NcbhyinaLaycltfhkaeayci2g8JcdtfhDcbhxa8MhHina8PaAaxfydbcx2fhmdndnaeTmba8NaxfydbhzaDaxc:e:G:cjbfydbcdtfydbhOaDaxcj:G:cjbfydbcdtfydbhPxekaxc:e:G:cjbfydba8JfhOaxcj:G:cjbfydba8JfhPaHhzkamakIdbaiaPas2cdtfgPIdwaiazas2cdtfgzIdwgC:tgoaoNaPIdbazIdbgY:tgQaQNaPIdlazIdlg8A:tgXaXNMMaiaOas2cdtfgPIdwaC:tgCaCNaPIdbaY:tgYaYNaPIdla8A:tg8Aa8ANMMNgE:rg3J;As6nJbbjZaoaCNaQaYNaXa8ANMMJbbbbJbbjZa3:vaEJbbbb9BENgQ:lgoaoJbbjZ9EEgoaoJ7;A9s89NJ:L9t9s::MNJ;ob;jZMJbbjZao:t:rNgo:taoaQJbbbb9DENgoNamIdbMUdbamakIdlaoNamIdlMUdlamakIdwaoNamIdwMUdwaHcefhHaxclfgxcx9hmbkaAcxfhAa8Ncxfh8Na8Mcifh8MaycefgyaqSmdxbkkabcbadcx2z:fjjjb8Axekcbhxavhka8Phmindnaxakydb9hmbJbbbbhodnamcwfgPIdbgQaQNamIdbgXaXNamclfgzIdbgCaCNMMgYJbbbb9BmbJbbjZaY:r:vhokaPaQaoNUdbazaCaoNUdbamaXaoNUdbkakclfhkamcxfhmadaxcefgx9hmbkkdnarJbbbb9ETmbawcxfa8Fcdtfcuadcltg8Pa8EcFFFFi0Ecbyd:W:2:cjbHjjjjbbg8JBdbdndnar:ngo:lJbbb9p9DTmbao:Ohmxekcjjjj94hmkaKcifh8Famce9imbamcqamcq9iEh8Nadci6hLcbhAina8Jcba8Pz:fjjjbhPdnaLmbcbhDavhOinavaDcx2fhecbhxinabaOaxfydbgzcx2fgmIdwhoabaeaxcj:G:cjbfydbcdtfydbgHcx2fgkIdwhQamIdbhXakIdbhCamIdlhYakIdlh8AaPazcltfgmamIdxJbbjZMUdxamamIdbaCaX:taoaQNaXaCNaYa8ANMMgXaXNJbbbbaXJbbbb9EEgXNgCMUdbamamIdla8AaY:taXNgYMUdlamaQao:taXNgoamIdwMUdwaPaHcltfgmamIdxJbbjZMUdxamamIdbaC:tUdbamamIdlaY:tUdlamamIdwao:tUdwaxclfgxcx9hmbkaOcxfhOaDcefgDaq9hmbkkdnadTmbaraA:Z:tgoJbbjZaoJbbjZ9DEJbbbZNh8AcbhxavhkabhzaPhmindnaxakydb9hmbamcxfIdbgQJbbbb9ETmbJbbbbhodnamcwfIdba8AaQ:vgQNazcwfgPIdbMgXaXNamIdbaQNazIdbMgCaCNamclfIdbaQNazclfgHIdbMgQaQNMMgYJbbbb9BmbJbbjZaY:r:vhokaPaXaoNUdbaHaQaoNUdbazaCaoNUdbkakclfhkazcxfhzamczfhmadaxcefgx9hmbkkaAcefgAa8N9hmbkkdnadTmbcbhmabhxindnamavydbgkSmbaxabakcx2fgkydwBdwaxak8Pdb83dbkavclfhvaxcxfhxadamcefgm9hmbkkdna8FTmba8Fcdtawcxffc98fhminamydbcbyd:0:2:cjbH:bjjjbbamc98fhma8Fcufg8Fmbkkawc;Wbf8Kjjjjbk9teiucbcbyd:4:2:cjbgeabcifc98GfgbBd:4:2:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd:4:2:cjbgeabcrfc94GfgbBd:4:2:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd:4:2:cjbge9Rcifc98GaefgbBd:4:2:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akk9pee98abab:Igbabab:Ige:Iab9e9P9q;U;G9c:t;58::I9e8N8Es;O:h;a9w:;:G:Iae9e9c86v;H9t9v:LZ:Iab9e:b9ExpFF;F:;:I9ebbbbbb;WZ:G:G:G:2k0ed98ababab:Ige:Igdaeae:I:Iae9e:NS87:m:h;n;g8::I9et;N;k;I;5bI:;:G:Iadae9e:Y;79U:jzH:bZ:I9e93:S;l9u9v9v;f:;:G:Iab:G:G:2k:K8Flqud98zul988Jjjjjbc:Wl9Rgv8Kjjjjbcbhoadc99fcK9Tgrcbarcb9kEgwc9O2adfhDdnalcdtc:q:G:cjbfydbgqaicufgkfgdcb9imbawak9RhxdnadTmbaqaifgdceGhmawcdtaicdt9Rc:O:G:cjbfhradc9:GhPavc;adfhdcbhoin9ebbbbbbbbhs9ebbbbbbbbhzdnaxaofgHcb9imbarc98fydb:3hzkadaz85ibdnaHcu9imbarydb:3hskadcwfas85ibadczfhdarcwfhraPaocdfgo9hmbkamTmeaxaofhxkdndnaxcb9omb9ebbbbbbbbhzxekaxcdtyd:G:G:cjb:3hzkavc;adfaocitfaz85ibkaDc9OfhOcbhdaqcbaqcb9kEhmaic;:FFFrGhHaiceGhAaicitavc;adffc9WfhPinadhxdndnaice9omb9ebbbbbbbbhzxekcbhr9ebbbbbbbbhzdnakTmbaPhdabhoinaocwf8Ribad8Rib:Iao8Ribadcwf8Rib:Iaz:G:Ghzadc9WfhdaoczfhoaHarcdfgr9hmbkaATmekabarcitf8Ribavc;adfaxakfar9Rcitf8Rib:Iaz:Ghzkavaxcitfaz85ibaPcwfhPaxcefhdaxam9hmbkaic;:FFFrGhHaiceGhCc8VaD9RhXc8WaD9RhQavc;Gifc98fgLaqcdtfhKawcdtc:G:G:cjbfhwavc;adfc94fhYavc;Gifc9Wfh8Aavc9WfhEaDc9Nfh3aqhxdninavaxcitgdf8Ribhzdnaxce9imbcbhrdndnaxce9hmbaxhdxekaxceGhmaxc;:FFFrGhPaEadfhdcbhravc;Gifhoinaoaz9ebbbbbb9W8::I;8d:3gs9ebbbbbb9W;b:Iaz:G;8dBdbaoclfadcwf8Ribas:Ggz9ebbbbbb9W8::I;8d:3gs9ebbbbbb9W;b:Iaz:G;8dBdbad8Ribas:Ghzaocwfhoadc9WfhdaParcdfgr9hmbkamTmeaxar9Rhdkavc;Gifarcdtfaz9ebbbbbb9W8::I;8d:3gs9ebbbbbb9W;b:Iaz:G;8dBdbavadcitfc94f8Ribas:GhzkazaOz:njjjbgz9ebbbbbb;aZ:I:C9ebbbbbba;a:Iaz:Ggzaz;8dg5:3:HhzdndndndndnaOce9ig8Embavc;Gifaxcdtfc98fgdadydbgdadaQ91gdaQt9RgoBdbaoaX91h8Fada5fh5xekaOmeavc;Gifaxcdtfc98fydbcL91h8Fka8Fce9imdxekcdh8Faz9ebbbbbb;GZ9Mmbcbh8Fxekcehodnaxce9imbcbhrcbhPdnaxceSmbaxceGhaaxc;:FFFrGhAcbhravc;GifhdcbhPinadydbhodndndndnaPTmbcFFFrhPxekaoTmecjjjwhPkadaPao9RBdbcbhPxekcehPkadclfgmydbhodndndndnaPmbcFFFrhPxekaoTmecjjjwhPkamaPao9RBdbcehPcbhoxekcbhPcehokadcwfhdaAarcdfgr9hmbkaaTmekavc;GifarcdtfgrydbhddndnaPTmbcFFFrhoxekcehoadTmecjjjwhokaraoad9RBdbcbhokdna8EmbcFFFihddndna3PdebdkcFFFehdkavc;Gifaxcdtfc98fgrarydbadGBdbka5cefh5a8Fcd9hmb9ebbbbbb;WZaz:Hhzcdh8Faombaz9ebbbbbb;WZaOz:njjjb:Hhzkdnaz9ebbbbbbbb9Imbdnaxaq9mmbaxaq9RgdciGhrcbhoaxhPdndnaqax9Rc980mbadc98Ghma8AaxcdtfhdcbhoaxhPinadydbadclfydbadcwfydbadcxfydbaoVVVVhoadc9WfhdaPc98fhPamc98fgmmbkarTmekaLaPcdtfhdinadydbaoVhoadc98fhdarcufgrmbkkaoTmbavc;Gifaxcdtfc98fhdinaxcufhxaOc9OfhOadydbhoadc98fhdaoTmbxlkkaKhdaxhPinaPcefhPadydbhoadc98fhdaoTmbkaYaiaxfcitfhminavc;adfaxaifgAcitfawaxcefgxcdtfydb:385ibdndnaice9omb9ebbbbbbbbhzxekcbhr9ebbbbbbbbhzdnakTmbamhdabhoinaocwf8Ribad8Rib:Iao8Ribadcwf8Rib:Iaz:G:Ghzadc9WfhdaoczfhoaHarcdfgr9hmbkaCTmekabarcitf8Ribavc;adfaAar9Rcitf8Rib:Iaz:Ghzkavaxcitfaz85ibamcwfhmaxaP9imbkaPhxxekkdndnazcKaD9Rz:njjjbgz9ebbbbbb9Wc9MTmbavc;Gifaxcdtfaz9ebbbbbb9W8::I;8dgd:39ebbbbbb9W;b:Iaz:G;8dBdbaxcefhxaDhOxekaz;8dhdkavc;GifaxcdtfadBdbkdnaxcb9imb9ebbbbbb;WZaOz:njjjbhzdndnaxceGTmbaxhoxekavaxcitfazavc;Gifaxcdtfydb:3:I85ibaxcufhoaz9ebbbbbb9W8::IhzkdnaxTmbaocefhraocdtavc;Giffc98fhdaocitavfc94fhoinaoaz9ebbbbbb9W8::Igsadydb:3:I85ibaocwfazadclfydb:3:I85ibadc94fhdaoc9Wfhoas9ebbbbbb9W8::Ihzarc9:fgrmbkkavaxcitfhHaxhdindndnaqaxadgi9RgAaqaA9iEgdcb9omb9ebbbbbbbbhzxekadcefgociGhrdndnadci9pmbcbhd9ebbbbbbbbhzxekcbhPcbaoc98G9Rhm9ebbbbbbbbhzcbhdinadc1:2:cjbf8RibaHadfgocKf8Rib:Iadcj:2:cjbf8Ribaoczf8Rib:Iadc;4:1:cjbf8Ribaocwf8Rib:Iadc;W:1:cjbf8Ribao8Rib:Iaz:G:G:G:GhzadcafhdamaPc98fgP9hmbkarTmecbaP9Rhdkadcithdinadc;W:1:cjbf8RibaHadf8Rib:Iaz:Ghzadcwfhdarcufgrmbkkavc:GefaAcitfaz85ibaHc94fhHaicufhdaicb9kmbkkdndndndndnalPleddblk9ebbbbbbbbhhdnaxce9imbaxhddnaxceGTmbavc:Gefaxcitfgdc94fgoao8Ribgzad8Ribgs:Ggg85ibadasazag:H:G85ibaxcufhdkaxceSmbadcdfhoadcitavc:Geffc9Wfhdinadad8Ribgsadcwfgr8RibggadczfgH8Ribg8J:Ggz:Gg8K85ibaHa8Jagaz:H:G85ibarazasa8K:H:G85ibadc9Wfhdaoc9:fgocd9kmbkaxceSmbaxcefhoaxcitavc:Geffc94fhdinadad8Ribgzadcwfgr8Ribgs:Ggg85ibarasazag:H:G85ibadc94fhdaocufgocd0mbkaxcefhoavc:Gefaxcitfhd9ebbbbbbbbhhinahad8Rib:Ghhadc94fhdaocufgocd0mbkkav8Ri:Gehza8Fmdaeaz85ibaeah85izaeav8Ri:Oe85iwxikdndnaxcb9omb9ebbbbbbbbhzxekdndnaxciGci9hmb9ebbbbbbbbhzaxhoxekaxcefciGhravc:Gefaxcitfhd9ebbbbbbbbhzaxhoinaocufhoazad8Rib:Ghzadc94fhdarcufgrmbkkaxci6mbaocefhraocitavc:Geffc9OfhdinazadcKf8Rib:Gadczf8Rib:Gadcwf8Rib:Gad8Rib:Ghzadc9Gfhdarc98fgrmbkkaeaz:Aaza8FE85ibxdkdndnaxcb9omb9ebbbbbbbbhzxekdndnaxciGci9hmb9ebbbbbbbbhzaxhoxekaxcefciGhravc:Gefaxcitfhd9ebbbbbbbbhzaxhoinaocufhoazad8Rib:Ghzadc94fhdarcufgrmbkkaxci6mbaocefhraocitavc:Geffc9OfhdinazadcKf8Rib:Gadczf8Rib:Gadcwf8Rib:Gad8Rib:Ghzadc9Gfhdarc98fgrmbkkaeaz:Aaza8FE85ibav8Ri:Geaz:Hhzcehddnaxce9imbaxciGhodnaxcufci6mbaxc;8FFFrGhHavc:Gefcafhdcbhrinazadc9Of8Rib:Gadc9Wf8Rib:Gadc94f8Rib:Gad8Rib:GhzadcafhdaHarclfgr9hmbkaoTmearcefhdkavc:Gefadcitfhdinazad8Rib:Ghzadcwfhdaocufgombkkaeaz:Aaza8FE85iwxekaeaz:A85ibaeah:A85izaeav8Ri:Oe:A85iwkavc:Wlf8Kjjjjba5crGk:ediiue98eu8Jjjjjbcz9Rgd8Kjjjjbdndnab:8gicFFFFrGglc;A:F:K;Ul0mbaeab:7gvav9e:d;i;j9T8W9F;KZ:I9ebbbbbbUJ:G9ebbbbbbU;d:Ggv9ebbb9q;7h;5:;:I:Gav9e9J9I8A9H:0z9r:::I:G85ibav;8dhlxekdnalcjjj;8r6mbaeabab:t:785ibcbhlxekadalalcL4c;Q9:fgocLt9R:::785iwadcwfadaocecbz:kjjjbhlad8Ribhvdnaicu9kmbaeav:A85ibcbal9Rhlxekaeav85ibkadczf8Kjjjjbalk;piiiue99e988Jjjjjbcz9Rge8Kjjjjbdndnab:8gdcFFFFrGgic;A:F:K;6i0mbJbbjZhlaicjjj;mi6meab:7z1jjjbhlxekdnaic;r:N;T:dl0mbdnaic;K:x;Bjl6mb9eKR9e9u;7hDn9eKR9e9u;7hD;aadcb9iEab:7:Gz1jjjb:mhlxdkab:7hvdnadcu9kmbav9eKR9e9u;7h;5Z:Gz:jjjjbhlxdk9eKR9e9u;7h;5Zav:Hz:jjjjbhlxekdnaic;v;J1:hl0mbdnaic;G;B:;:fl6mb9eKR9e9u;7hYn9eKR9e9u;7hY;aadcb9iEab:7:Gz1jjjbhlxdkdnadcu9kmb9e;sh8Zu98;zO;aab:7:Hz:jjjjbhlxdkab:79e;sh8Zu98;zO;a:Gz:jjjjbhlxekdnaicjjj;8r6mbabab:thlxekabaecwfz:ljjjbhiae8RiwhvdndndndnaiciGPlbedibkavz1jjjbhlxikav:Az:jjjjbhlxdkavz1jjjb:mhlxekavz:jjjjbhlkaeczf8Kjjjjbalk:Uebdndnaecjw9imbab9ebbbbbb;Gu:IhbdnaecFs9pmbaec:b94fhexdkab9ebbbbbb;Gu:IhbaecpLaecpL6Ec:c9Wfhexekaec:b949kmbab9ebbbbbb9Gi:Ihbdnaec:49W9nmbaec;jrfhexekab9ebbbbbb9Gi:Ihbaec;W9Oaec;W9O0EcMsfhekabaecFrf:T9c80:g:;:Ikk;mQdbcj:Gdk:WQebbbdbbbbbbbebbbibbblbbblbbbobbb:d;5:Ib9e9o9Ub;88PXb;r9x8Nb;D80;1b9I;B;ab88:z:vbc:qJb9J9r;:b:7;E:Rb:39H;fb869U8Kb;s9n9cb6o;GbD;Q8Ub3M;rb;R5;:b8P:X3b;O8::Nb;181:cb9e:78Ub:C;P:eb:08M9Wbc9:9Fb;w:r85b9t:d85b:C;085b:l9F:eby;5:9b;48F87b;EF:xbs:yvbH8V;Vbq9A:lb9T8F9Tb;p9:BbD;l8NbS9p:3b:E9MZbR;Q9Fb:68N91b;L;R;hb8997;Xb;385rbM9s:kb;79R;Qb8F:X9Fbw9D:nb8Wi9wb97;8Sb;W:R9Rba:8;pbB;0:Ab;J:P5b9E9H:rbwE;Mb:f:zWb:GC9Fb:nn9Obj;yFb8N79nboo8Xb;k9wXb;j:O7b97;I9Gb9R:m;abY;e9hb;n9N;dbD;O;Cb9z:dIb:l4;eb:M3:wb9e:V;DbY9x;rb:L8:vbvrFb8Z9:Zb;c8Y;Ob:y9p;Eb:7998Yb8M89;db8E9R;Vb:F;49Eb818F86bu;Y;kb;X:h5b98:qhbf8K98b;v9U;6b8WR93bX87Jb:1C;gb;dY:Db:T;e;cb8S9ncbxb9Db:g99Sb;JGRb:B;g:Ab8Z9Ibb:0;s98b:0:N:xb839v;vb;x8:;2b:JzKb9n4;8b9K:DIb9W;x:Rb9J98;4b96:W9xbLX;Nb;a69wb87;w;zb:N:eUb8K8J;lb;w:k93b9A9u8Jbb8F:5b;XqEbY;o;Fb:F8XFb9M8Efb:z9x9Hb:S;79hb9:u;ybgW:3b8Y;O:jb;M:;9Gb;V;e;nb2BDb9DZ;ubQ;E;xb9y87;Eb;E:BMb;sgyby:g;Ob;I9y9nb;g;k8Ybw;JQb;G99;lbL;a9qb;Z5:NbK;G9Bb8UA80b:dO9Ib:d9ieb;1:o9Bb:T:Wub8E;P;Yb9i9kJbz9N;tb:Q;D;yb:U9F9cbf9H;obqy:Kb;t:z:0bo:M;Yb9C93ub:J;c:db9H881b:k794b:V:m9Ab9V;x:9bR:M9Jb;0:;;lb:n:b;Vb8M;b9Nb9v;kTb;k;zBby:O;sb;c9H:nbO;j93bl8MCbOS:Bb;e9z;eb;i;f9eb9n:Y:rbbL;Zb;uJ:Tb8P6;Lbp;vzbb::;8b8EN;mb9W;o;UbA8:;1b;S;Xjb:Z;N;db;h;4yb:tvNb;bG8:b8UD:ZbkT;Zb1O:Cb:Ra97b8U:1:Fb9hM;cb978Y8Vbx9v9TbV:N:qb9R;N8Fb8X;l:wb95Q9kbc95;Ib;0;F:jb;ON:xb;I;M:eb:z8X:xb1;T9Rb9F9FBb:7pPb9i:A:0b9N:K2bGV9cb:n9D8Yb:FX:4b:8;LDb:n8X8Lb;3t85b8Wv3bmxeb0w9Ob8S;U9yb9h:Q:qbt;Ndb:9;w8Kb;399:Mb9U9iVb:FQ;Vb:oN:Mb:0:r;2b;r9t9rb;pq;Yba:y8Zb;109:b:Y9J9Ob;D8:9Fbn9Dib:f:jub9v9s8Pb839K;ab9T;yzb8Y9i8Yb9B9m91b9oG;ubT9u9UbkD;bbI;19PbC9M;vb8Nr:Db9Dl9qb:087;Bb;Q4;fb:h;5Lb69R99b58N:6b:w9P8Pb;g;m:Sb:TC9ub:q;Ifb1;z:jb8SV9qbl:K::b93rNb;Z8W9Wbb;88Nb;QG:Ob9M;c6b9K;G89b:x;D:db:JZ:xbJNpbm:g:mb8Xc;EbM85:Db;D9W:mbL:3;Nbw;F87bX838Rb9Cj:Gb9Aj:tbzHMbs;O;yb2j:Vb;BF0bU:qsb9zK4b9I:LXb9H;l:7b;h:j:5bzn:9b;s;Ylb6918Nb;R:2;2b;Bg:7bqC:Qb:j8M8Vb9K:d4bD878ZbPN8Ab9r86:Qb5:J;cb:V;T:Ub9C8MOb9T;c9nbR96:Cb;a9w:xbiZ:dbD;W;2b8Rn:mb9T8X:zb85:0rbxaXb;y;d9Bb;1M;eb;g:T0b9o;k:Lb:N83;nb;M:PBb:RMNb;D9c9ObY9J;Eb4:m;Vb9O:l9sb;8;B83b:U:H:Rb;FX8Xbb:U:Hbx;7;Ab9K9n9Mb;Tv:3b8PW8Wb9x9w:;b9hF86bf;5:5b91::;Zby:t;Fb:Rj8Wb9M:m;2bl;lXb;6gob;z;K5b89:Z:Kb9xE:pbB;nDb9o9c;PbA:::Kb8Z8J:1b;W:Q8Ab9pW:Ob;s;b:LbkZsb9B94;nb8J;54b97:llb:jLVb;g:M9tb9V9U;Ib;V;Rbb:B9k9yb;e;A:3b:Q9M:6b4;p;pb;rd5b:X;XRb:m:z;bb;d:T93b:g9i;Ab;39D:Gb;gj;0b:S;W8Vb;D;S:AbZ9C:8b;q;E9Tb:q;h8FbI;B:2b:J8L86bb:V:Ab:T9t:tb:29xlb8PR:0b0j9:b;Ar:Nb4:QPb979z:HbQOIb;C:3Rb;6;Lpb:j;B;:b:j::pb;K42bo:P;8b8:j9Wb:f9UXbp:hFby8:rb9H9N8ZbIK:gb9n:9;Qb:Z;N:Vb:p9T9Ub:v9N85b8X:;9Bb:e;x9ib8W;FQb;hRJb8L9H81b;j9W;ob8W;l:4b:;2pb:Kb:Ibv2;Kb9A;D:Gbh9V9hb9IO;sb:59C:eb9W9H6b9R9w;Gb:z9seb9q9v83b8E;v:3b8Z;X;ebA9U9Fb9D8W;Kb:f8U:Pb5:Y;db:H8YBbw:3:Kb;Q:X;ubQ;3hb:p9P;Kb8NF93bxijb:nnRb9p;n:Gba:L:zb:Z:I;tb8V9Dqb:0;59cbH;A;lb99::;qb:B;B;bb:RL:9b;k:I:bbwf9Cb8U9vLb8Nb9vbuC;Wb;Hr:gbCk9Kb:wc:nb:h::;Eb;ApIb9R8L:2b97:j80bv;Z;:b:5:;:Eb9Of9pb9kI:Ob9p;e9AbR;4:8b;x9A:yb;0;h:vbm9n:nba86:Mb:K9x9FbCZ:XbjU:vb;maebG;D:gb;j;E:2b:;9G;1b9nWHber9Rb:m:W:Sb:Y;a;qb9r9v9ib8E;7Pb:vV;db:Jo87b;an81bo;C97b;GT;mb9o8P;6b;w;k;ib;O;Zcb989K;Eb:B9K;yb;z::8Xb:K:x;db939y;ub9P;J;fb;W;AAb:68688bSKSb9v919Fb;s:9;1b9UM;gb:S8U9DbP9e;Tb38:9cb9H;e:hb8Pp;Pb;N;w;Zbg98;kb9V:r81bw;G;fbF;x:nb9Uf;Ib:Wp;gb:tw;bb989Dtb9R:T:Yb;n9U:Db8:V97b;gHfb;3;p:Pb8P7;Fb:1;j:6b:3b9rb;I:Ymbt:68Kb;L999Gbt;y:kbmX8Sb:bKxb9:9MNbe8PQb:F964bpp::b9wT;Vb;z9:Bb;S;zAb:l:6:5b;e:x;8b8X:O8Nb;X9U;dbN;fBb;y:O9wb:0:O:1b;p;mPbO:jRb9V9x80b8S9w:jb:z;o;Jb;wa:5b9R9E:Qb8:I:CbH9F;mbpk9kb;H;0;7b:o879Tb;I:g8Sb;P;u:eb;8:0:Pb;V;U;rb8U81;jb8V859HbUh9ebE;z;ib:b;8qb;79kfb8V3;yb9t:0:eb9o:z:mb9ug;mbI9v;Cb;a;g;wbkY:wb8A9W:4b9P:v9Kb8M9A9GbZ9s;UbuHsb;0:1Hb;8;l;1b80:8Rb80:8;Ub;O9D;mb;D9E9Gb9N:o:BbM8Z;Vb;jL:4b9H9y:Bb;H9x:8b9r:d;gb;y8:zb;DG9ibR3;Db:VK:Hbh8SSb9z;Z;xb;z96:yb:E9u;ab9p:g;6b9wo;8b;L95:Ub:jgBbU:Tgb9N:t;Cb9v;O:Qb:c8MUb;k;N:Bb9rm:Kb:z8Z:Xb:P;xPb9Pv9ibW:Y;Wbu1:Nb19m:xb;5;rBbhM:Zb97:c9kb:y;phbn:F;Cb;C9h9vb;Ht86b9N;R9cb;::D;Fb9E;u9Fb979N:Kb:6:S96b9v;2:Ib8R18Jbc:69vb9z9UwbhI:gb859h:db:j;J;Mb;L:E;ub6;7nbF9w;Pb3s;kb;f9z:kbN;68Rb;t;b;fbs;f;pb;B9A:Ub9h;f:gb:fJ9Ibh:g87b8S95Nbz9H:hbI9m97bj8S8AbJ:;Ob18M:qb9488:jb:O;e;Kb;L;B97b;e86;cb8M;0;Qb;39N:kbmM:;bW:J8Rb89:t:Xb:998kb:K9r;Cb8N;D9Jb9P;H;Db:ANYb:O8P:vb9O;oybD;T:0b9e:Fab9o:y;kb9W:c9Jb9:988Jbs:58Yb:N;1:obC9w;Nbh;Xwb:1:DIb9V9:9nb:LY9rb:1;5:Rb:c;F;wb:w;D9HbQBdb;e86:Fb:d:I:HbV;T9Tb85:n96b:c:4:Pb9R8Y9CbS8N9Bbb80;Tb;sb93b;8;09vbe9z9nb;GGjbbbbbbbbbbbbn;7h;5ZbbbbR9et8:bbbj:yS;488bbb9G9r;m9487bbbj:dE;W85bbbna8L96Ubbbjg:c;JBbbbb5;Z9P81bc:W:2dkxebbbdbbbn:Bbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,a=WebAssembly.instantiate(n(u),{}).then(function(b){t=b.instance,t.exports.__wasm_call_ctors()});function n(b){for(var v=new Uint8Array(b.length),y=0;y<b.length;++y){var g=b.charCodeAt(y);v[y]=g>96?g-97:g>64?g-39:g+4}for(var x=0,y=0;y<b.length;++y)v[x++]=v[y]<60?e[v[y]]:(v[y]-60)*64+v[++y];return v.buffer.slice(0,x)}function r(b){if(!b)throw new Error("Assertion failed")}function s(b){return new Uint8Array(b.buffer,b.byteOffset,b.byteLength)}function c(b,v,y,g,x,m,w,_,T,P){var f=t.exports.sbrk,M=f(v*16),S=b?f(b.byteLength):0,R=f(y.byteLength),k=f(m.byteLength),B=f(_.byteLength),K=new Uint8Array(t.exports.memory.buffer);b&&K.set(s(b),S),K.set(s(y),R),K.set(s(m),k),K.set(s(_),B),t.exports.meshopt_generateTangents(M,S,v,R,g,x*4,k,w*4,B,T*4,P),K=new Uint8Array(t.exports.memory.buffer);var Q=new Float32Array(K.buffer,M,v*4).slice();return f(M-f(0)),Q}function h(b,v,y,g,x,m,w){var _=t.exports.sbrk,T=_(v*12),P=b?_(b.byteLength):0,f=_(y.byteLength),M=new Uint8Array(t.exports.memory.buffer);b&&M.set(s(b),P),M.set(s(y),f),t.exports.meshopt_generateNormals(T,P,v,f,g,x*4,m,w),M=new Uint8Array(t.exports.memory.buffer);var S=new Float32Array(M.buffer,T,v*3).slice();return _(T-_(0)),S}var l={Compatible:1,ZeroFallback:2};return{ready:a,supported:!0,generateTangents:function(b,v,y,g,x,m,w,_){r(b===null||b instanceof Uint32Array||b instanceof Int32Array||b instanceof Uint16Array||b instanceof Int16Array),r(b===null||b.length%3==0),r(v instanceof Float32Array),r(v.length%y==0),r(y>=3),r(g instanceof Float32Array),r(g.length%x==0),r(x>=3),r(m instanceof Float32Array),r(m.length%w==0),r(w>=2),r(v.length/y==g.length/x),r(v.length/y==m.length/w),r(b!==null||v.length/y%3==0);for(var T=0,P=0;P<(_?_.length:0);++P)r(_[P]in l),T|=l[_[P]];var f=v.length/y,M=b?b.length:f,S=b===null||b.BYTES_PER_ELEMENT==4?b:new Uint32Array(b);return c(S,M,v,f,y,g,x,m,w,T)},generateNormals:function(b,v,y,g,x){r(b===null||b instanceof Uint32Array||b instanceof Int32Array||b instanceof Uint16Array||b instanceof Int16Array),r(b===null||b.length%3==0),r(v instanceof Float32Array),r(v.length%y==0),r(y>=3),r(b!==null||v.length/y%3==0),r(g>=0&&g<=Math.PI),x=x||0;var m=v.length/y,w=b?b.length:m,_=b===null||b.BYTES_PER_ELEMENT==4?b:new Uint32Array(b);return h(_,w,v,m,y,g,x)}}})();var Da=u=>document.querySelector(u),bi=Da("canvas"),ta=new URLSearchParams(location.search),fe=ue,We=it,_o=u=>new fe(u.x,u.y,u.z),Ot=je.clamp,kt=je.lerp,Im=()=>new Promise(u=>requestAnimationFrame(u));function So(u){if(console.error(u),window.issue=String(u),Da("#intro").hidden=!1,Da("#status").textContent="\u52A0\u8F7D\u4E2D\u65AD \xB7 "+String(u).slice(0,450),wo=!0,!Da("#retry")){let e=document.createElement("button");e.id="retry",e.style.cssText="display:block;margin:20px auto;padding:10px 28px;background:#142025;color:#f2deb4;border:1px solid #af8e5f;touch-action:manipulation",e.textContent="\u91CD\u65B0\u52A0\u8F7D",e.onclick=()=>location.reload(),Da("#status").after(e)}}var wo=!1,Hd={};async function Cm(){let u=jd();if(!navigator.gpu)throw Error("\u8BF7\u5728\u652F\u6301 WebGPU \u7684 Edge \u6216 Chrome \u4E2D\u901A\u8FC7\u672C\u5730\u542F\u52A8\u5668\u6216 HTTPS \u6253\u5F00");let e=await navigator.gpu.requestAdapter({powerPreference:"high-performance"}).catch(()=>null)||await navigator.gpu.requestAdapter();if(!e)throw Error("\u65E0\u6CD5\u4F7F\u7528 WebGPU\uFF0C\u8BF7\u6253\u5F00\u786C\u4EF6\u52A0\u901F\u6216\u6362\u7528\u652F\u6301 WebGPU \u7684\u6D4F\u89C8\u5668");let t=!e.features.has("texture-compression-bc")||!!navigator.userAgentData?.mobile||/Android|iPhone|iPad/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,a=await e.requestDevice({requiredFeatures:t?[]:["texture-compression-bc"]}),n=t?2048:4096,r=t?640:1280,s=t?360:720;a.onuncapturederror=i=>{wo||So(i.error.message)},a.lost.then(i=>{wo||So("\u56FE\u5F62\u8BBE\u5907\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u8BF7\u5173\u95ED\u5360\u7528\u663E\u5B58\u7684\u5E94\u7528\u540E\u91CD\u8BD5\u3002"+(i.message||""))});let c=a.queue,h=GPUBufferUsage,l=GPUTextureUsage,b=GPUShaderStage,v=[[13,18],[14,5,12,4]],y=t?512:2048,g=l.TEXTURE_BINDING|l.COPY_DST,x=v.map((i,o)=>a.createTexture({size:[y,y,i.length],format:t?o?"rgba8unorm":"rgba8unorm-srgb":o?"bc7-rgba-unorm":"bc1-rgba-unorm-srgb",mipLevelCount:t?10:12,usage:g})),m=new Map,w=0,_,T=new Promise(i=>{_=i}),P=Array.from({length:(navigator.deviceMemory||8)<=4?2:3},()=>Promise.resolve());async function f(i,o,p){let d=v.findIndex(X=>X.includes(i)),A=d<0?0:v[d].indexOf(i),I=o.fmt.endsWith("srgb")?"-srgb":"",[E,H]=await gl(p),j=Math.min(H.length,o.mips),oe=d>=0?x[d]:a.createTexture({size:[E,E],format:"rgba8unorm"+I,mipLevelCount:j,usage:g});for(let X=0;X<j;X++,E>>=1)c.writeTexture({texture:oe,mipLevel:X,origin:[0,0,A]},H[X],{bytesPerRow:E*4},[E,E]);return oe.createView({dimension:"2d",baseArrayLayer:A,arrayLayerCount:1})}let M=Pd(t,(i,o)=>{if(i==="lite.json"){_(JSON.parse(new TextDecoder().decode(o)).textures);return}if(m.has(i))return;let p=w++%P.length,d=P[p].then(async()=>f(+i,(await T)[+i],o));m.set(i,d),P[p]=d.catch(()=>{})});M.catch(()=>{});let S=bi.getContext("webgpu"),R=navigator.gpu.getPreferredCanvasFormat();S.configure({device:a,format:R,alphaMode:"opaque"});let k=(i,o,p)=>{let d=a.createBuffer({size:i,usage:o|h.COPY_DST});return p&&c.writeBuffer(d,0,p),d},B=(i,o,p,d=l.TEXTURE_BINDING|l.RENDER_ATTACHMENT)=>a.createTexture({size:[i,o],format:p,usage:d}),K={magFilter:"linear",minFilter:"linear",mipmapFilter:"linear"},Q=a.createSampler({...K,addressModeU:"repeat",addressModeV:"repeat",maxAnisotropy:8}),le=a.createSampler(K),ee=a.createSampler({...K,compare:"less-equal"}),$=(i,...o)=>a.createBindGroup({layout:i,entries:o.map((p,d)=>({binding:d,resource:p instanceof GPUBuffer?{buffer:p}:p instanceof GPUTexture?p.createView():p}))}),ge=(...i)=>a.createBindGroupLayout({entries:i.map((o,p)=>({binding:p,visibility:o==="vz"||o==="vf"?3:o[0]=="v"?b.VERTEX:o[0]=="c"?b.COMPUTE:o=="u"?3:b.FRAGMENT,...o=="u"||o=="cu"?{buffer:{type:"uniform"}}:o=="v"?{buffer:{type:"read-only-storage"}}:o=="s"||o=="d"?{sampler:{type:o=="s"?"filtering":"comparison"}}:o=="c"?{storageTexture:{access:"write-only",format:"rgba16float",viewDimension:"3d"}}:{texture:{sampleType:o.endsWith("z")?"depth":"float",viewDimension:o=="layers"?"2d-array":o=="3"||o=="c3"?"3d":o=="probes"?"cube-array":"2d"}}}))}),ne=ge("u","v","s","t","t","t","t","t","layers","layers"),q=ge("u","t","t","t","t"),ve=ge("u","t"),ke=ge("z","d","t","3","s"),Te=ge("z","d","t","3","s","probes","t","u"),Qe=ge("t","z","v","vf"),se=ge("u","s","t","vz","t","t","u","t","t","z","u","t","3","vz"),Oe=ge("cu","c","cz","cz","ct","ct","c3","cz"),Me=(...i)=>a.createPipelineLayout({bindGroupLayouts:i});async function Ge(i){for(let o=0;;o++)try{let p=await fetch(i,{cache:o?"reload":"default"});if(!p.ok)throw Error("\u8D44\u6E90 "+i+" "+p.status);return p}catch(p){if(o>=2)throw p;await new Promise(d=>setTimeout(d,450*2**o))}}let Pt=await Promise.all(["valley","light","post"].map(async i=>{let o=a.createShaderModule({code:await(await Ge(i+".wgsl?v=15")).text()}),d=(await o.getCompilationInfo?.()||{messages:[]}).messages.filter(A=>A.type==="error");if(d.length)throw Error(i+d.map(A=>A.lineNum+": "+A.message).join(`
`));return o})),[St,Be,pt]=Pt,Ce="rgba16float",mt="depth32float",Bn=[{arrayStride:20,attributes:["unorm16x4","snorm8x4","float16x2","unorm8x4"].map((i,o)=>({format:i,shaderLocation:o,offset:[0,8,12,16][o]}))},{stepMode:"instance",arrayStride:4,attributes:[{format:"uint32",offset:0,shaderLocation:4}]}],pe=(i,o,p=!1,d=!1,A=!1,I=!1)=>a.createRenderPipelineAsync({layout:Me(...o),vertex:{module:St,entryPoint:i==="river"?"vsWater":"vs",constants:d||p||i==="flux"?{rigid:1}:{},buffers:Bn},fragment:{module:St,entryPoint:i,constants:p?{terrain:1}:A?{needles:1}:I?{stone23:1}:{},targets:i==="shade"?[]:[{format:i==="flux"?"rgba8unorm":Ce}]},depthStencil:{format:mt,depthWriteEnabled:!0,depthCompare:"less",depthBias:i==="shade"||i==="flux"?3:0,depthBiasSlopeScale:i==="shade"||i==="flux"?1.25:0}}),rt=(i,...o)=>a.createRenderPipelineAsync({layout:Me(se),vertex:{module:pt,entryPoint:"screen"},fragment:{module:pt,entryPoint:i,targets:o.map(p=>({format:p}))}}),we=a.createShaderModule({code:`
 @group(0) @binding(0) var<uniform> vp:mat4x4f;
 @vertex fn check(@builtin(vertex_index) i:u32)->@builtin(position)vec4f{
  return vp*vec4f(select(29.69,51.96,(i&1u)>0u),-3.26,select(40.7,184.9,i>1u),1);
 }`}),qe=a.createRenderPipeline({layout:"auto",vertex:{module:we,entryPoint:"check"},primitive:{topology:"triangle-strip"},depthStencil:{format:mt,depthWriteEnabled:!1,depthCompare:"less-equal"}}),[ht,yt,aa,Mt,Ne,Qi,Yt,na,pi,mi,Ao,Jr,Eo,Kr,To,Ro]=await Promise.all([pe("solid",[ne,q,Te]),pe("mirrored",[ne,q,Te],!1,!0),pe("mirrored",[ne,q,Te]),pe("flux",[ne,q]),pe("fs",[ne,q,Te]),pe("shade",[ne,q]),pe("river",[ne,ve,ke,Qe]),rt("bright",Ce),rt("grade",R,Ce),rt("transport",Ce,Ce),pe("solid",[ne,q,Te],!0),rt("diffuseGlow",Ce),a.createComputePipelineAsync({layout:Me(Oe),compute:{module:Be,entryPoint:"lamps"}}),pe("solid",[ne,q,Te],!1,!0),pe("fs",[ne,q,Te],!1,!1,!0),pe("solid",[ne,q,Te],!1,!0,!1,!0)]),Io=a.createRenderPipelineAsync({layout:Me(ne,q),vertex:{module:St,entryPoint:"vs",buffers:Bn},depthStencil:{format:mt,depthWriteEnabled:!0,depthCompare:"less",depthBias:3,depthBiasSlopeScale:1.25}}),Co=a.createRenderPipelineAsync({layout:Me(se),vertex:{module:pt,entryPoint:"haloVs"},primitive:{topology:"triangle-strip"},fragment:{module:pt,entryPoint:"haloFs",targets:[{format:Ce,blend:{color:{srcFactor:"one",dstFactor:"one",operation:"add"},alpha:{srcFactor:"zero",dstFactor:"one",operation:"add"}}}]}}),ko=a.createRenderPipelineAsync({layout:Me(se),vertex:{module:pt,entryPoint:"rainVs"},primitive:{topology:"triangle-strip"},fragment:{module:pt,entryPoint:"rainFs",targets:[{format:R,blend:{color:{srcFactor:"src-alpha",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"zero",dstFactor:"one",operation:"add"}}},{format:Ce,writeMask:0}]}}),[$i,jn,Yr]=await Promise.all([Io,Co,ko]),Nt=await M,Pe=Hh(Nt.json(t?"lite":"valley"),Nt.take("placements",!1));t&&_(Pe.textures),window.assets=Pe,await Zi.ready;let er=Da("#status"),fn=Nt.bytes;er.textContent="\u6B63\u5728\u8FD8\u539F\u5C71\u6797\u6750\u8D28";async function C(i,o){let p=0;await Promise.all(Array.from({length:6},async()=>{for(;p<i.length;)await o(i[p++])}))}let F=[],L=Pe.meshes,D=Bs(Nt.take("ground.bin",!1)),[Y,te]=await Promise.all(["pose","rig"].map(fn));Pe.clips.push({name:"leap",duration:1.2,count:36},{name:"runJump",duration:1.2,count:36});let re=ml(D.buffer),be=Array.from({length:Pe.chunks},(i,o)=>Nt.take((t?"l":"g")+o+".bin",!1)),ce=[];if(t){let i=Nt.json("banner");for(let o of["v","i"]){let p=Nt.take("banner"+o,!1);i[o]=[be.length,0,p.length],be.push(p)}L[59]=i}let me=gl(Nt.take("bronze",!1));me.catch(()=>{});function _e(i,o,p=!1){let{tx:d,layer:A,format:I,base:E}=ce[i],H=Pe.textures[i],j=0;for(let oe=p?0:E;oe<(p?E:H.mips);oe++){let X=I.startsWith("rgba"),de=Math.max(X?1:4,H.w>>oe),ae=Math.max(X?1:4,H.h>>oe),xe=de*(X||I.startsWith("bc7")?4:2);c.writeTexture({texture:d,mipLevel:oe,origin:[0,0,A]},o,{offset:j,bytesPerRow:xe},[de,ae]),j+=xe*ae/(X?1:4)}if(j!==o.byteLength)throw Error("\u7EB9\u7406\u5206\u7EA7\u5F02\u5E38 "+i);F[i]=d.createView({dimension:"2d",baseArrayLayer:A,arrayLayerCount:1,baseMipLevel:p?0:E})}await C(Pe.textures.map((i,o)=>i.size?o:-1).filter(i=>i>=0),async i=>{let o=Pe.textures[i],p=t&&m.has(String(i))?null:Nt.take(String(i),!1),d=v.findIndex(j=>j.includes(i)),A=d<0?0:v[d].indexOf(i),I=o.fmt.endsWith("srgb")?"-srgb":"";if(t){F[i]=await(m.get(String(i))||f(i,o,p)),m.delete(String(i));return}let E=o.fmt==="RGBA32"?"rgba8unorm":o.fmt.startsWith("BC4")?"bc4-r-unorm":(o.fmt.startsWith("BC7")?"bc7-rgba-unorm":"bc1-rgba-unorm")+I,H=d>=0?x[d]:a.createTexture({size:[o.w,o.h],format:E,mipLevelCount:o.mips,usage:g});ce[i]={tx:H,layer:A,format:E,base:Math.max(0,Math.log2(o.w/512))},_e(i,p)});let[He,Ke]=await me,Ka=a.createTexture({size:[He,He],format:"rgba8unorm",mipLevelCount:Ke.length,usage:g});Ke.forEach((i,o)=>c.writeTexture({texture:Ka,mipLevel:o},i,{bytesPerRow:(He>>o)*4},[He>>o,He>>o])),er.textContent="\u8FD8\u539F\u5C71\u6797\u4E0E\u57CE\u9619",await Im();let gi=Pe.scene.find(([i])=>L[i].name==="\u6EAA\u6D41 \xB7 \u9A6C\u53E3\u9C7C");if(gi){let[i,o,p]=gi;Pe.scene.push([i,o,p,...new We().makeTranslation(-1.31,.009,31.76).elements.slice(0,15)])}let Fa=L.length-1,dt=[],Gn=Nt.json("guards"),Wd=i=>Pe.materials.push({kind:8,tint:{r:1,g:1,b:1},tx:[i,-1,-1,-1]})-1;for(let i of Gn){i.raw=Wh(await fn("guard"+i.role),i),i.mats=[];for(let[o,p,d]of i.textures){let A=await fn(o),I=1+Math.log2(Math.max(p,d))|0,E=a.createTexture({size:[p,d],format:"rgba8unorm-srgb",mipLevelCount:I,usage:l.TEXTURE_BINDING|l.COPY_DST}),H=0;for(let j=0;j<I;j++)c.writeTexture({texture:E,mipLevel:j},A,{offset:H,bytesPerRow:p*4},[p,d]),H+=p*d*4,p=Math.max(1,p>>1),d=Math.max(1,d>>1);i.mats.push(Wd(F.push(E)-1))}}for(let[i,o,p]of[[3,-1.6,78],[3,1.6,85],[3,47,108],[3,-4,147],[4,0,104],[2,10,96],[2,9,152]]){let d=Gn[i-2],A={role:i,x:(o-(i===2?2.91:0))*1.2,z:p*1.2,g:d,hp:i===4?528:i===2?112:145,pose:new Uint8Array(20*d.n),id:L.length,idx:Pe.scene.length};A.max=A.hp,dt.push(A);let I=(d.parts[0]+d.parts[1])*4;for(let E=0;E<d.n;E++)A.pose.set(d.raw.subarray(I+E*4,I+E*4+4),E*20+12);L.push({name:"\u5B88\u519B"+i,guard:A,count:d.n,parts:d.parts,lo:[-6,-6,-6],size:[12,12,12]}),Pe.scene.push([A.id,d.mats,0,...new We().elements.slice(0,15)])}let qd=L.length,tr={name:"\u5288\u88C2\u6811\u6869",count:37,parts:[108],lo:[-.5,0,-.5],size:[1,1,1]};L.push(tr);let un=new Set,Zr=new Set,Vn=[],Qr=new Map;for(let[i,o]of Pe.scene.entries()){let p=L[o[0]];if(!/^(spruce1|tip39[01])$/.test(p.name))continue;let[d,A,I]=o.slice(-3);if(Math.abs(d)>88||I<5||I>223)continue;let E=Math.hypot(o[7],o[8],o[9])*p.size[1],H=d+"_"+I;Qr.has(H)||Qr.set(H,{p:new fe(d,A,I),height:E,parts:[]});let j=Qr.get(H);j.height=Math.max(j.height,E),j.parts.push({i,m:p,mat:new We().fromArray([...o.slice(3),1])})}for(let i of Qr.values())i.height<.74||i.height>7.6||(i.hp=i.max=i.height<1.7?1:i.height<3.75?2:4,i.stump=Pe.scene.length,i.age=-1,i.shake=0,i.diameter=Ot(i.height*.047,.069,.31),Vn.push(i),Pe.scene.push([qd,[20],0,...new We().makeTranslation(i.p.x,i.p.y,i.p.z).elements.slice(0,15)]));function Xd(i,o){let p=new DataView(i.buffer),d=new Uint32Array(o.buffer),A=0,I=(E,H,j,oe,X,de,ae,xe,N)=>{[H,j,oe].forEach((z,G)=>p.setUint16(E*20+2*G,65535*Ot(z,0,1),!0)),[X,de,ae].forEach((z,G)=>p.setInt8(E*20+8+G,127*z)),new Uint16Array(i.buffer,E*20+12,2).set([On.toHalfFloat(xe),On.toHalfFloat(N)]),p.setUint32(E*20+16,4294967295)};for(let E=0;E<12;E++){let H=E*Math.PI/6,j=Math.cos(H),oe=Math.sin(H),X=.88+.11*Math.sin(4.1*E);I(E,.5+.49*j,0,.5+.49*oe,j,0,oe,E/12,0),I(E+12,.5+.39*j,X,.5+.39*oe,j,0,oe,E/12,1),I(E+24,.5+.39*j,X,.5+.39*oe,0,1,0,.5+.39*j,.5+.39*oe);let de=(E+1)%12;d.set([E,E+12,de,de,E+12,de+12,36,de+24,E+24],A),A+=9}I(36,.5,.86,.5,0,1,0,.5,.5)}let Po=0,ar=0;for(let i of L)i.vert=Po,i.ind=ar,Po+=i.count,ar+=i.parts.reduce((o,p)=>o+p,0);let[El,Jd]=t?[{},null]:[Nt.json("tiers"),fn("tiers")];for(let[i,o]of Object.entries(El))L[i].tier=o,o.base=ar,ar+=o.n;let[Tl,Kd]=t?[{},null]:[Nt.json("focus"),fn("focus")],No=0;for(let[i,o]of Object.entries(Tl))L[i].focus=o,o.base=No,No+=o.n;delete L[59].tier,delete L[59].focus;let Rl=k(Math.max(4,No*4),h.INDEX),$r=k(Po*20,h.VERTEX),es=k(ar*4,h.INDEX);for(let i of Object.values(El)){let o=new Uint8Array(i.n*4);Zi.decodeIndexBuffer(o,i.n,4,Jd.subarray(i.offset,i.offset+i.length)),c.writeBuffer(es,i.base*4,o)}for(let i of Object.values(Tl)){let o=new Uint8Array(i.n*4);Zi.decodeIndexBuffer(o,i.n,4,Kd.subarray(i.offset,i.offset+i.length)),c.writeBuffer(Rl,i.base*4,o)}let Il=Array.from({length:72},()=>new Sa);function Yd(i,o,p){let d=new Uint16Array(o.buffer),A=new Uint32Array(p.buffer),I=new We().fromArray([...Pe.scene.find(ae=>ae[0]===L.indexOf(i)).slice(3),1]),E=new Float32Array(i.count*3),H=new Uint8Array(i.count),j=new fe;for(let ae=0;ae<i.count;ae++)j.set(i.lo[0]+i.size[0]*d[ae*10]/65535,i.lo[1],i.lo[2]+i.size[2]*d[ae*10+2]/65535).applyMatrix4(I),j.toArray(E,3*ae),H[ae]=Ot(Math.floor((j.z-40.8)/2),0,71);if(i.parts.length!==1)throw Error("\u6EAA\u6D41\u5206\u533A\u9700\u8981\u5355\u4E2A\u6750\u8D28");let oe=Il.map(ae=>({box:ae,n:0})),X=new Uint32Array(A.length);for(let ae=0;ae<A.length;ae+=3){let xe=oe[H[A[ae]]];xe.n+=3;for(let N=ae;N<ae+3;N++)xe.box.expandByPoint(j.fromArray(E,A[N]*3))}let de=0;for(let ae of oe)ae.box.expandByVector(new fe(.06,.52,.06)),ae.start=ae.next=de,de+=ae.n;for(let ae=0;ae<A.length;ae+=3){let xe=oe[H[A[ae]]];X[xe.next++]=A[ae],X[xe.next++]=A[ae+1],X[xe.next++]=A[ae+2]}A.set(X),i.tiles=[oe.filter(ae=>ae.n)]}let Cl=([i,o,p])=>be[i].subarray(o,o+p);function Zd(i,o,p){let d=Pe.scene.filter(de=>L[de[0]]===i);if(d.length!==1||i.tier||i.focus||Math.max(...i.size)<23||p.byteLength<9e4)return;let A=new We().fromArray([...d[0].slice(3),1]),I=new Uint16Array(o.buffer),E=new Uint32Array(p.buffer),H=new Float32Array(i.count*3),j=new fe,oe=new Int32Array(i.count);for(let de=0;de<i.count;de++)j.fromArray(I,10*de),j.set(i.lo[0]+i.size[0]*j.x/65535,i.lo[1]+i.size[1]*j.y/65535,i.lo[2]+i.size[2]*j.z/65535).applyMatrix4(A),j.toArray(H,de*3),oe[de]=Math.floor(j.x/10)+Math.floor(j.z/10)*1024;let X=0;i.tiles=i.parts.map(de=>{let ae=new Map,xe=E.subarray(X,X+de);X+=de;for(let V=0;V<xe.length;V+=3){let J=oe[xe[V]],U=ae.get(J);U||ae.set(J,U={key:J,n:0,box:new Sa}),U.n+=3;for(let W=V;W<V+3;W++)U.box.expandByPoint(j.fromArray(H,xe[W]*3))}let N=Array.from(ae.values()).sort((V,J)=>V.key-J.key),z=0;for(let V of N)V.box.expandByScalar(.023),V.start=V.next=z,z+=V.n;let G=new Uint32Array(z);for(let V=0;V<xe.length;V+=3){let J=ae.get(oe[xe[V]]);G[J.next++]=xe[V],G[J.next++]=xe[V+1],G[J.next++]=xe[V+2]}return xe.set(G),N})}for(let i of L){let o=new Uint8Array(i.count*20),p=i.parts.reduce((A,I)=>A+I,0),d=new Uint8Array(p*4);i===tr?Xd(o,d):i.guard?d.set(i.guard.g.raw.subarray(0,d.length)):(Zi.decodeVertexBuffer(o,i.count,20,Cl(i.v)),Zi.decodeIndexBuffer(d,p,4,Cl(i.i))),(i.name==="Ravines46"||i.name.startsWith("Seated39_"))&&Zd(i,o,d),i.name==="Creek"&&Yd(i,o,d),c.writeBuffer($r,20*i.vert,o),c.writeBuffer(es,4*i.ind,d),t&&i.count>26e4&&await c.onSubmittedWorkDone()}be.length=0;let Do=Bs(Nt.take("banks.bin",!1),8),kl=L.find(i=>i.name==="Creek");if(Do.length!==kl.count*16)throw Error("\u6EAA\u6D41\u6570\u636E\u4E0E\u7F51\u683C\u4E0D\u5339\u914D");let Qd=k(Do.length,h.STORAGE,Do),Pl=()=>Pe.materials.map((i,o)=>{let p=i.tint,d=new Float32Array([p.r,p.g,p.b,o===33?6:o===21?5:i.name==="flagGold"?2:i.name==="flagJade"?3:i.name==="flagRed"?4:1,i.kind,+(i.tx[1]>=0),+(i.tx[3]>=0),o===76?kl.vert:i.glow||0]);return o===76?$(ve,k(32,h.UNIFORM,d),F[i.tx[0]]):$(q,k(32,h.UNIFORM,d),...i.tx.map((A,I)=>I===2&&i.kind===20?Ka:F[A]||F[0]))}),ts=Pl(),Fo=new Map,ba=new Float32Array((Pe.scene.length+1)*28);function xi(i,o,p){let d=new Ue().getNormalMatrix(o).elements,A=o.clone().multiply(new We().makeTranslation(...p.lo)).scale(new fe(...p.size));ba.set(A.elements,i*28);for(let I=0;I<3;I++)ba.set(d.slice(I*3,I*3+3),i*28+16+I*4)}let as=Pe.scene.length;Pe.scene.push([Fa,[Pe.clips[0].material],0,...new We().elements.slice(0,15)]);for(let i=0;i<Pe.scene.length;i++){let[o,p,d,...A]=Pe.scene[i],I=L[o],E=o+"/"+p,H=Fo.get(E);H||(H={m:I,id:o,mats:p,ids:[],isWater:p[0]==76},Fo.set(E,H));let j=new We().fromArray([...A,1]);xi(i,j,I);let oe=new qi(new fe(...I.lo).addScaledVector(new fe(...I.size),.5),Math.hypot(...I.size)*.5).applyMatrix4(j),X=new Sa(new fe(...I.lo),new fe(...I.lo).add(new fe(...I.size))).applyMatrix4(j).expandByScalar(.67),de=(I.tier?.error||0)*j.getMaxScaleOnAxis();/榫门|铜铰箱盖/.test(I.name)&&(X.expandByScalar(1.7),oe.radius+=1.7),I===tr&&(X.expandByScalar(.6),oe.radius+=.6),p[0]===1&&(X.expandByScalar(4),oe.radius+=4),H.ids.push({i,sphere:oe,box:X,error:de,focusError:(I.focus?.error||0)*j.getMaxScaleOnAxis(),lod:!1,max:d==9?36:d==12?62:d==13?76:450})}let Aa=[...Fo.values()];for(let i of Aa){let o=new Map;for(let d of i.ids){let A=d.sphere.center,I=i.ids.length<36?0:Math.floor(A.x/14)*1e4+Math.floor(A.z/14),E=o.get(I);E||(E={bounds:new Sa,objs:[]},o.set(I,E)),E.objs.push(d),E.bounds.union(d.box)}i.batches=Array.from(o.values());for(let d of i.batches){d.reach=new Sa,d.limit=0;for(let A of d.objs)d.reach.expandByPoint(A.sphere.center),d.limit=Math.max(d.limit,A.max);d.reach.expandByScalar(Math.max(...d.objs.map(A=>A.sphere.radius)))}i.rock=i.mats.every(d=>Pe.materials[d]?.kind===23),i.terrain=i.mats.length===1&&Pe.materials[i.mats[0]]?.kind===1,i.masked=i.mats.some(d=>[2,10,34].includes(Pe.materials[d]?.kind));let p=/劈裂树桩|spruce1|tip39|榫门|铜铰箱盖/.test(i.m.name)||!!i.m.guard||i.id===Fa;if(i.live=i.mats.map(d=>d===33||p||[2,24,35,14,51,10,47,8].includes(Pe.materials[d]?.kind)),i.dynamic=i.live.some(Boolean),i.fixed=i.live.includes(!1),!i.dynamic&&!i.terrain&&!i.isWater&&!i.mats.some(d=>Pe.materials[d]?.kind===16))for(let d of i.ids)d.tight=d.box.clone().expandByScalar(-.63)}Aa.sort((i,o)=>Number(i.masked)-Number(o.masked)||Number(i.terrain)-Number(o.terrain)||Number(o.dynamic)-Number(i.dynamic)||Number(i.rock)-Number(o.rock)||i.mats[0]-o.mats[0]);let $d=Aa.filter(i=>i.dynamic),ef=Aa.filter(i=>i.fixed),tf=Aa.filter(i=>i.isWater);for(let i of Aa){i.spruce=i.m.name==="spruce1";for(let o of i.batches)for(let p of o.objs){let d=p.sphere.center,A=p.sphere.radius;p.minX=d.x-A,p.maxX=d.x+A,p.minZ=d.z-A,p.maxZ=d.z+A}}let yi=k(ba.byteLength,h.STORAGE,ba),vi=a.createTexture({size:[160,48,384],format:Ce,dimension:"3d",usage:l.TEXTURE_BINDING|l.STORAGE_BINDING|l.COPY_SRC}),Hn=[0,1,2,3,4].map(()=>k(2160,h.UNIFORM)),Nl=i=>Hn.map(o=>$(ne,o,yi,Q,F[6],F[2],F[10],F[1],F[16],...x.map(p=>p.createView({dimension:"2d-array",baseMipLevel:i})))),Lo=Nl(t?0:2),Uo=B(2048,2048,mt),Dl=new We().set(1/128,0,0,0,0,0,1/128,-110/128,0,-1/160,0,.75,0,0,0,1),ns=new We,Fl=!1,bn=0,Oo=B(n,n,mt,l.RENDER_ATTACHMENT|l.COPY_SRC|l.TEXTURE_BINDING),Wn=B(n,n,mt,l.TEXTURE_BINDING|l.RENDER_ATTACHMENT|l.COPY_DST),Ll=i=>a.createTexture({size:[r,s],mipLevelCount:i,format:Ce,usage:l.RENDER_ATTACHMENT|l.TEXTURE_BINDING}),zo=Ll(4),Bo=Ll(4),Ul=B(r,s,mt),pn=B(2,2,Ce),Ol=a.createShaderModule({code:`
 @group(0) @binding(0) var s:sampler;
 @group(0) @binding(1) var img:texture_2d<f32>;
 @vertex fn quad(@builtin(vertex_index) i:u32)->@builtin(position) vec4f{
   return vec4f(vec2f(f32((i<<1u)&2u),f32(i&2u))*2.-1.,0.,1.);
 }
 @fragment fn box(@builtin(position) p:vec4f)->@location(0) vec4f{
   return textureSampleLevel(img,s,p.xy*2./vec2f(textureDimensions(img)),0.);
 }`}),zl=await a.createRenderPipelineAsync({layout:"auto",vertex:{module:Ol,entryPoint:"quad"},fragment:{module:Ol,entryPoint:"box",targets:[{format:Ce}]}}),af=[null,null,zo,Bo].map(i=>{if(!i)return null;let o=Array.from({length:i.mipLevelCount},(p,d)=>i.createView({baseMipLevel:d,mipLevelCount:1}));return o.slice(1).map((p,d)=>({view:p,source:$(zl.getBindGroupLayout(0),le,o[d])}))});function Bl(i,o){Pi(i,o);for(let{view:p,source:d}of af[o]){let A=i.beginRenderPass({colorAttachments:[{view:p,loadOp:"clear",clearValue:[0,0,0,1],storeOp:"store"}]});A.setPipeline(zl),A.setBindGroup(0,d),A.draw(3),A.end()}}let jl=B(n,n,"rgba8unorm"),Gl=B(512,512,"rg8unorm",l.TEXTURE_BINDING|l.COPY_DST),nr=new Uint8Array(512*512*2);for(let i of Aa)if(/^(fir\d|maple|spruce1|tip391)/.test(i.m.name))for(let o of i.ids){let p=o.sphere.center,d=o.box;if(d.max.y-d.min.y-1.34-(/spruce1|tip39/.test(i.m.name)?6:0)<2)continue;let I=Math.max(2,Math.min(16,(d.max.x-d.min.x+d.max.z-d.min.z-2.68-(/spruce1|tip39/.test(i.m.name)?12:0))*.56)),E=256+p.x*2,H=256-(p.z-110)*2;for(let j=Math.max(0,Math.floor(H-I));j<=Math.min(511,H+I);j++)for(let oe=Math.max(0,Math.floor(E-I));oe<=Math.min(511,E+I);oe++){let X=2*(j*512+oe),de=Math.max(0,1-((oe-E)**2+(j-H)**2)/(I*I));nr[X]=Math.min(255,nr[X]+de*de*185),de>0&&(nr[X+1]=Math.max(nr[X+1],Math.min(255,(d.max.y+8)*4)))}}c.writeTexture({texture:Gl},nr,{bytesPerRow:1024},[512,512]);let Vl=a.createTexture({size:[128,32,64],dimension:"3d",format:Ce,usage:l.COPY_DST|l.TEXTURE_BINDING}),jo=$(Oe,Hn[0],vi,Uo,Wn,jl,Gl,Vl,Oo),nf=t?null:a.createComputePipelineAsync({layout:Me(Oe),compute:{module:Be,entryPoint:"relay"}}),rf=await a.createComputePipelineAsync({layout:Me(Oe),compute:{module:Be,entryPoint:"nearField",constants:{taps:t?24:64}}}),Hl=await nf,is=new Uint32Array(512);Pe.lamps.filter(i=>i.w>0).forEach(({x:i,z:o},p)=>{for(let d=0;d<64;d++){let A=1<<(p&31),I=4*d+(p>>5);Math.abs(i-(d*4-126))<6.13&&(is[I]|=A),Math.abs(o-(d*4-14))<6.13&&(is[256+I]|=A)}});let Wl=k(is.byteLength,h.UNIFORM,is),ql=a.createTexture({size:[256,256,18],mipLevelCount:9,format:"rgba16float",usage:l.COPY_DST|l.TEXTURE_BINDING}),Go=B(128,128,"rg16float",l.COPY_DST|l.TEXTURE_BINDING);{let i=qh(Nt.take("transport.bin",!1)),o=0;for(let p=0;p<3;p++)for(let d=0;d<=8;d++){let A=256>>d;c.writeTexture({texture:ql,mipLevel:d,origin:[0,0,6*p]},i,{offset:o,bytesPerRow:8*A,rowsPerImage:A},[A,A,6]),o+=48*A*A}if(i.length!==o+65536)throw Error("\u53CD\u5C04\u63A2\u9488\u4E0D\u5B8C\u6574");c.writeTexture({texture:Go},i,{offset:o,bytesPerRow:512},[128,128])}let Xl=ql.createView({dimension:"cube-array"}),sf=$(ke,Wn,ee,zo,vi,le),Jl=$(Te,Wn,ee,Bo,vi,le,Xl,Go,Wl),of=$(Te,Wn,ee,pn,vi,le,Xl,Go,Wl),Kl=Bs(Nt.take("field.bin",!1),1,!1),cf=ml(Kl.buffer),Ya=(i,o)=>{let p=Math.floor((i-29)/.09375),d=Math.floor((o-40.8)/.09375);return p>=0&&p<256&&d>=0&&d<1536&&cf[(d*256+p)*4+3]>.008},ir=await Gd(a,Kl,await(await Ge("surge.wgsl?v=15")).text(),le),Yl,rs,La,mn,ss,os,cs,Zl,ls,hs,Vo,ds,Ql,$l,At=0,eh=k(64,h.UNIFORM),th=k(64,h.UNIFORM),ah=new We,st,nt,Ea=new Wr(62,16/9,.08,420),fs=new Ji(-41,41,41,-41,.1,212);Ea.coordinateSystem=fs.coordinateSystem=wa;let lf=new We().makeScale(1,1,-1);function Ho(){let i=Math.max(1,innerWidth)/Math.max(1,innerHeight),o=t?Math.max(8,Math.min(1080,Math.round(innerHeight*Ot(devicePixelRatio||1,2.15,3)),Math.round(2260/i))):Number(Da("#res").value),p=ta.has("test")&&!t?2560:Math.min(a.limits.maxTextureDimension2D,Math.max(8,Math.round(o*i)));if(La&&st===p&&nt===o)return;if(st=bi.width=p,nt=bi.height=o,Ea.aspect=st/nt,Ea.updateProjectionMatrix(),fs.updateProjectionMatrix(),La)for(let A of[La,mn,ss,os,cs,ls,hs,rs,...ds])A.destroy();La=B(st,nt,Ce,l.TEXTURE_BINDING|l.RENDER_ATTACHMENT|l.COPY_SRC),mn=B(st,nt,mt,l.TEXTURE_BINDING|l.RENDER_ATTACHMENT|l.COPY_SRC),ss=B(st,nt,Ce,l.TEXTURE_BINDING|l.COPY_DST),os=B(st>>3,nt>>3,Ce),cs=B(st>>2,nt>>2,Ce),ds=[B(st,nt,Ce),B(st,nt,Ce)],rs=B(st,nt,mt,l.TEXTURE_BINDING|l.COPY_DST),Yl=ir.height.map(A=>$(Qe,ss,rs,Qd,A)),ls=B(Math.ceil(st/3),Math.ceil(nt/3),Ce),hs=B(Math.ceil(st/3),Math.ceil(nt/3),Ce);let d=(A,I,E,H)=>$(se,Hn[0],le,La,mn,A,I,eh,E,H,Wn,th,F[163],vi,Uo);Vo=d(pn,pn,pn,pn),Zl=d(os,pn,pn,pn),$l=ds.map(A=>d(cs,A,ls,hs)),At=0}let nh;Ho(),window.onresize=()=>{clearTimeout(nh),nh=setTimeout(Ho,t?135:40)},t&&window.visualViewport?.addEventListener("resize",window.onresize),Da("#res").onchange=Ho;let ih=[0,1,2,3,4].map(()=>k(ba.length*4/28*2+64,h.VERTEX)),us=new Uint32Array(Pe.scene.length*2+16),Za=new fi,gn=100,O=new fe(0,0,10.81),Re=new fe,Ht=new fe,rr=new fe,gt=new fe,bs=Pe.lamps.filter(i=>i.w>0).map(i=>Object.assign(_o(i),{power:i.w})),xn=Array.from({length:6},()=>new Float32Array([0,0,-5,0])),yn=[],qn=0,sr=0,Wo=new Float32Array([0,0,-5,0]);function rh(i){let o=ks.foot(i).setY(0).clampLength(0,.402).applyAxisAngle(new fe(0,1,0),Et);return o.lengthSq()<.003&&o.set((i?1:-1)*.124,0,0),o}function ps(i){if(bn<.09||O.y<-3.29||O.y-ot(O.x,O.z)>.205)return;let o=rh(bh%2);xn[qn].set([O.x+o.x,O.z+o.z,Ve,-i]),qn=(qn+1)%xn.length}function vn(i,o,p,d="strike",A=0){Ya(i,o)&&(yn.length>=12&&yn.shift(),yn.push({x:i,z:o,power:p,type:d,start:Ve+A,axis:d==="strike"?Dt:Et}),ir.add(i,o,p),xn[qn].set([i,o,Ve,p]),qn=(qn+1)%xn.length)}let ia=0,Xn=.292,or=7.1,Et=0,Jn=14.25,Tt=0,ms=1,km=!1,Wt=-1,Ve=0,Pm=0,ca=0,Ae=0,zt=0,Bt=0,sh=0,Mi=4,Fe=9,ie=0,_i=0,$e=0,Rt=new Set,hf=null,Ua=new fe,Nm=0;function ot(i,o){let p=Ot(i*4+440,0,879.99),d=Ot(o*4+100,0,1159.99),A=(p|0)+881*(d|0);return p%=1,d%=1,kt(kt(re[A],re[A+1],p),kt(re[A+881],re[A+882],p),d)}let df=Nt.json("colliders"),gs=new Map,Kn=[],qo=[],ff=(i,o)=>Math.floor(i/5)+64*Math.floor(o/5);Pe.boxes.forEach((i,o)=>{let[p,d,A,I,E,H]=i,j=df[o];if(/^榫门/.test(j)||E<.46||I*H<.09||j==="\u53F0\u57FA"||/关外新阶/.test(j))return;let oe=/^(fir|maple|shelf|moss|worn|outcrop|叠石|岩根)/.test(j),X={x:p,z:A,bottom:d-E*.5,top:d+E*.5,rx:I*.48,rz:H*.48,round:oe};for(let de=Math.floor((p-I/2-.5)/5);de<=Math.floor((p+I/2+.5)/5);de++)for(let ae=Math.floor((A-H/2-.5)/5);ae<=Math.floor((A+H/2+.5)/5);ae++){let xe=de+ae*64;gs.has(xe)||gs.set(xe,[]),gs.get(xe).push(X)}});function Yn(i,o,p,d=.225,A=!1){for(let I of gs.get(ff(i,o))||[]){if(A?I.top<=p||I.bottom>=p:I.top<=p+.445||I.bottom>=p+1.85)continue;let E=Math.abs(i-I.x),H=Math.abs(o-I.z);if(!(E>=I.rx+d||H>=I.rz+d)&&!(!I.round&&E>I.rx&&H>I.rz&&(E-I.rx)**2+(H-I.rz)**2>d*d)&&!(I.round&&(E/(I.rx+d))**2+(H/(I.rz+d))**2>1))return!0}return Kn.some(I=>dh(I,i,o,p,I.f,d))}function Zn(i,o,p=O.y){let d=ot(i,o);return Math.abs(i)>88||o<5||o>223||d-p>.59||Yn(i,o,p)}function pa(i,o){let p=Math.ceil(Math.hypot(i.x-o.x,i.z-o.z)/.28);for(let d=1;d<p;d++){let A=d/p,I=kt(i.x,o.x,A),E=kt(i.z,o.z,A),H=kt(i.y,o.y,A)+1;if(ot(I,E)>H||Yn(I,E,H,.032,!0))return!0}return!1}function cr(i,o){let p=Math.max(1,Math.ceil(Math.hypot(i,o)/.16));i/=p,o/=p;for(let d=0;d<p;d++){if(!Zn(O.x+i,O.z+o)){O.x+=i,O.z+=o;continue}Zn(O.x+i,O.z)||(O.x+=i),Zn(O.x,O.z+o)||(O.z+=o)}}let Xo=!1,oh=0,lr=0;function uf(i,o){for(let p=5;p<7;p++)if(Math.abs(i-dt[p].x)<1.7&&Math.abs(o-dt[p].z)<2.12)return 3.228;return-100}let Jo=new fe,hr=!1;function ch(){if(!(Bt>.03)){if(!Yn(O.x,O.z,O.y)){Jo.copy(O),hr=!0;return}for(let i=1;i<=21;i++)for(let o=0;o<16;o++){let p=o*2.39996,d=O.x+Math.cos(p)*i*.11,A=O.z+Math.sin(p)*i*.11,I=ot(d,A);if(Math.abs(I-O.y)<.68&&!Zn(d,A,I)){O.set(d,I+.036,A),Jo.copy(O),hr=!0;return}}hr&&O.copy(Jo)}}let dr=[[-4,24],[-49,77],[52,82],[4,99],[-9,147]].map(([i,o])=>new fe(i*1.2,ot(i*1.2,o*1.2),o*1.2)),Ko=[[0,180],[60,133]].map(([i,o])=>new fe(i*1.2,ot(i*1.2,o*1.2),o*1.2)),fr=new Set,Oa=120,Mn=0,Qn=0,ma=!1,Ta=0,za=9,wi=!1,Si=[],_n=[],Ra=new Float32Array(12),lh={7:1.05,9:4.8,10:1.55,11:5},Dm=[],Yo=!1,ur=-1,Zo=Pe.scene.map((i,o)=>({o:i,i:o,name:L[i[0]].name})).filter(i=>["\u69AB\u95E8\u5DE6","\u69AB\u95E8\u53F3","\u94DC\u94F0\u7BB1\u76D6"].includes(i.name));for(let i of Zo)i.mat=new We().fromArray([...i.o.slice(3),1]),i.p=new fe().setFromMatrixPosition(i.mat),i.sign=i.name==="\u69AB\u95E8\u5DE6"?-1:1,i.name==="\u94DC\u94F0\u7BB1\u76D6"&&qo.push({...i,index:dr.findIndex(o=>Math.abs(o.x-i.p.x)<.1&&Math.abs(o.z-i.p.z)<1),f:0});for(let i of Zo.filter(o=>o.sign<0)){let o=Zo.find(p=>p.name==="\u69AB\u95E8\u53F3"&&p.p.distanceTo(i.p)<3);Kn.push({p:i.p.clone().lerp(o.p,.5),open:!1,f:0,pair:[i,o],name:i.p.x<0?"\u897F\u5761\u9A7F\u820D":i.p.x>40?"\u4E1C\u6EAA\u5BA2\u820D":"\u677E\u5CAD\u8D26\u623F"})}function hh(i,o){return i.sign*je.smoothstep(o,0,1)*1.815}function dh(i,o,p,d,A,I){if(Math.abs(o-i.p.x)>3||Math.abs(p-i.p.z)>3||d>i.p.y+3||d+1.7<i.p.y)return!1;for(let E of i.pair){let H=hh(E,A),j=E.mat.elements,oe=o-E.p.x,X=p-E.p.z,de=-E.sign*(j[0]*Math.cos(H)-j[8]*Math.sin(H))/1.2,ae=-E.sign*(j[2]*Math.cos(H)-j[10]*Math.sin(H))/1.2,xe=Ot(oe*de+X*ae,0,1.36);if((oe-xe*de)**2+(X-xe*ae)**2<(I+.105)**2)return!0}return!1}function fh(i,o){xi(i.i,i.mat.clone().multiply(o),L[i.o[0]]),c.writeBuffer(yi,i.i*112,ba,i.i*28,28)}function uh(i,o=!1){for(let p of Kn){o&&(p.open=!1);let d=o?0:Ot(p.f+(p.open?1:-1)*i*1.35,0,1);if(!(!o&&(p.f===d||dh(p,O.x,O.z,O.y,d,.227)))){p.f=d;for(let A of p.pair)fh(A,new We().makeRotationY(hh(A,d)))}}for(let p of qo)!o&&(!fr.has(p.index)||p.f===1)||(p.f=o?0:Math.min(1,p.f+i*1.7),fh(p,new We().makeRotationX(je.smoothstep(p.f,0,1)*1.82)))}let ft=(i,o=1,p=1,d=0)=>{u.play(i,o,p,d),ta.has("test")&&window.sfx&&window.sfx.push([window.index,i,o,p,d])},xs=0,Ba=0,Zt=-1,ys=0,bh=0;function vs(){Rt.clear(),ur=-1,hf=null,Ua.set(0,0,0),Ba=0,wi=!1}let It=new yo,Ms=[233,219],_s=O.clone(),br=O.clone(),Qo=[0,1].map(()=>({ranges:new Float32Array(25),seen:!1,stamp:-1}));function bf(i,o,p){let{x:d,z:A}=i.pos;for(let I=0;I<=24;I++){let E=p+.488692*(I/12-1),H=Math.sin(E),j=Math.cos(E),oe=i.pos.y+1,X=(ot(d+24*H,A+24*j)+1-oe)/24,de=.6;for(;de<24;de+=.32){let ae=d+H*de,xe=A+j*de,N=oe+X*de;if(ot(ae,xe)>N||Yn(ae,xe,N,.032,!0))break}o.ranges[I]=Math.min(de,24)}o.stamp=Ve}let Qa=0,$o=!1,pr="",ec=0,ws=0,wn=0,Ai=!1,$n=0,ph=0,la={god:!1,instant:!1,freeze:!1,calm:!1,noFX:!1,monitor:!1},ei=0,mh=0,Ss=0,xt=Bd({hero:O,guards:dt,ground:ot,chests:dr,exits:Ko,loot:fr,play:ft,clear:vs,climate:It,cmd:As,get:()=>({gm:la,res:st+" \xD7 "+nt,fps:mh,yaw:ia,hp:Oa,charge:ni,cool:Ra,lock:$e,action:ie,elapsed:Qn,finish:ma,observer:Qa,won:$o,ending:pr,metres:ec,peak:ws,alarm:wn,seen:Ai,faces:Ms,notice:Mn,text:ja("msg").textContent,near:Zt,hold:Ba,door:Kn.find(i=>i.p.distanceTo(O)<2.7),stick:Ua,airborne:dt.some(i=>i.hp>0&&i.lift>0),project(i,o,p){let d=new fe(i,o,p).applyMatrix4(ya);return d.z>0&&d.z<1?{x:(d.x+1)*.5,y:(1-d.y)*.5}:null}})});function As(i,o){switch(i){case"debug":if(o==="reset")for(let p in la)la[p]=!1;else Object.prototype.hasOwnProperty.call(la,o)&&(la[o]=!la[o],la.instant&&Ra.fill(0),la.freeze&&(_n.length=0));break;case"note":ha(o);break;case"reset":mr(-1);break;case"exit":if(xt.page==="hall"){ha("\u5173\u95ED\u6D4F\u89C8\u5668\u6807\u7B7E\u9875\u5373\u53EF\u9000\u51FA");return}case"hall":mr(-1),It.reset(10.8,0,.086,.48),Et=183*Math.PI/180,xt.open("hall");break;case"start":xt.open(""),ph=Math.atan2(Math.sin(Et),Math.cos(Et)),$n=.36;break;case"spin":Et=o==null?183*Math.PI/180:Et+o;break;case"observe":Qa=o,At=0,vs();break;case"move":Ua.set(o[0],0,o[1]);break;case"pan":ia+=o[0]*.184*Math.PI/180,Xn=Ot(Xn+o[1]*.147*Math.PI/180,-78*Math.PI/180,56*Math.PI/180),Wt=-1;break;case"zoom":or=Ot(or+o*.0048,2.06,8.4),Wt=-1;break;case"sword":ur=o?Ve:-1;break;case"act":yr(o);break;case"use":o?(wi=!0,Rt.add("KeyE")):Rt.delete("KeyE");break;case"recover":O.copy(_s),Bt=sh=lr=0,$e=0,Ae=0,ch(),br.copy(O),ha("\u5DF2\u8FD4\u56DE\u5B89\u5168\u4F4D\u7F6E");break}}function pf(i){ec+=Math.hypot(O.x-br.x,O.z-br.z),br.copy(O),!Bt&&hr&&_s.distanceTo(O)>4.2&&!Yn(O.x,O.z,O.y,.51)&&_s.copy(O),xt.record(),Ai=!1;for(let o=0;o<2;o++){Ms[o]=o?219+56*Math.sin(Qn*.51+2):233+52*Math.sin(Qn*.57);let p=dt[o+5],d=Qo[o],A=O.x-p.x,I=O.z-p.z,E=Ms[o]*Math.PI/180;d.seen=p.hp>0&&A*A+I*I<576&&Math.cos(Math.atan2(A,I)-E)>.88295&&!pa(p.pos,O),d.seen&&(Ai=!0),p.hp>0&&A*A+I*I<1600&&(Ve-d.stamp>.055||Ve<d.stamp)&&bf(p,d,E)}if(wn=Ot(wn+i*(Ai?23:-15),0,100),ws=Math.max(ws,wn),wn>=100){wn=41,ha("\u54E8\u5854\u793A\u8B66");for(let o of dt)o.role!==2&&o.hp>0&&o.pos.distanceTo(O)<24&&(o.memory=4,o.last.copy(O))}}function mf(i){let o=Kn.find(E=>E.p.distanceTo(O)<2.7),p=dr.findIndex((E,H)=>!fr.has(H)&&E.distanceTo(O)<2.65),d=Ko.findIndex(E=>E.distanceTo(O)<2.94);if(d>=0&&(p=5+d),(Zt!==p||za<.14||$e||Bt>0)&&(Ba=0),Zt=p,o)return wi&&(o.open=!o.open,ft(8,.75,o.open?.87:.74)),"E\u3000"+(o.open?"\u5173\u95E8":"\u5F00\u95E8")+"\u3000\xB7\u3000"+o.name;if(Zt<0||ma)return"";let A=xt.reason(Zt);if(A)return A;let I=xt.names[Zt];if(Rt.has("KeyE")&&!$e&&!Bt&&za>=.14?Ba+=i/(Zt===5?4:Zt===6?2:Zt===3?1.38:.83):Ba=0,Ba>=1){if(Ba=0,ft(8,1),Zt<5){ha(xt.take(Zt)),Oa=Math.min(120,Oa+25);let E=dr[Zt].clone();E.y+=.8,Qt(14,E,.57,.64,.65).ember=!0}else $o=ma=!0,pr="\u643A\u5370\u5F52\u6765",ha("\u643A\u5370\u5F52\u6765\u3000\xB7\u3000\u4EF7\u503C "+xt.total()+"\u3000\xB7\u3000Enter \u518D\u6218",9999);return""}return"\u957F\u6309 E\u3000"+(Zt<5?"\u5F00\u542F ":"\u64A4\u79BB \xB7 ")+I+(Ba?"\u3000"+Math.round(Ba*100)+"%":"")}function ha(i,o=2){ja("msg").textContent=i,Mn=o}function Es(i,o,p,d){let A=i.p,I=new fe(Math.cos(i.dir||0),0,-Math.sin(i.dir||0)),E=new We().makeTranslation(A.x,A.y+.24-p,A.z).multiply(new We().makeRotationAxis(I,o)).multiply(new We().makeTranslation(-A.x,-A.y-.24,-A.z));for(let j of i.parts)o?un.add(j.i):un.delete(j.i),xi(j.i,new We().multiplyMatrices(E,j.mat),j.m),c.writeBuffer(yi,j.i*112,ba,j.i*28,28);d?Zr.add(i.stump):Zr.delete(i.stump);let H=i.diameter;xi(i.stump,new We().makeScale(H,.43,H).setPosition(A.x,d?A.y-.035:A.y-1.3,A.z),tr),c.writeBuffer(yi,i.stump*112,ba,i.stump*28,28)}function gf(){for(let i of Vn)i.hp=i.max,i.age=-1,i.shake=0,Es(i,0,0,!1)}function xf(){if([3,4,5,6,7,8,10,11].includes(ie))for(let i of Vn){let o=i.p.clone().sub(O);if(!(i.age>=0||Math.abs(o.y)>1.2||o.length()>(ie===7?4.2:3.26)||o.normalize().dot(Je)<(ie===7?.89:.41)||pa(O,i.p)))if(i.dir=Dt+.18*Math.sin(i.p.x),i.shake=.36,i.hp-=ie===11?2:1,i.hp<=0){i.age=0,i.shake=0,ft(13,.97);let p=i.p.clone().addScaledVector(Ia(i.dir),i.height*.78);i.tilt=Ot(Math.PI*.5-Math.atan2(ot(p.x,p.z)-i.p.y+.06,.78*i.height),.99,1.76)}else ft(1,.61,1.31)}}function yf(i){for(let o of Vn)if(o.age>=0){let p=o.age;if(o.age+=i,p<.89&&o.age>=.89&&O.distanceTo(o.p)<15&&ft(1,.57,.65),o.age>=24&&O.distanceTo(o.p)>4){o.age=-1,o.hp=o.max,Es(o,0,0,!1);continue}if(p>5.2)continue;let d=Ot(o.age/.89,0,1);Es(o,o.tilt*d*d-.08*Math.sin(Ot((o.age-.89)*14,0,Math.PI)),(o.height+1)*je.smoothstep(o.age,3.6,5.15),!0)}else o.shake>0&&(o.shake=Math.max(0,o.shake-i),Es(o,.077*Math.sin((.36-o.shake)*18)*o.shake/.36,0,!1))}function vf(){yn.length=0,ti=0,xs=0,gn=100,Wo[2]=-5,gf();for(let i of xn)i[2]=-5;uh(0,!0),hr=Xo=!1,lr=0,xt.reset(),ys=0,Zt=-1,ir.reset(),sr=0,ac=0,An=0,Ra.fill(0),Yo=!1,ur=-1,_i=0,za=9,ct=ut=null,Ei=ga=ni=Rs=Sn=ie=0,vr=xa=-1,an.length=ra.length=0,Oa=120,Qn=0,ma=!1,fr.clear(),Ta=0,Mn=0,za=9,Si.length=_n.length=0;for(let i of dt)i.pos=new fe(i.x,ot(i.x,i.z)+(i.role===2?3.228:0),i.z),i.home=i.pos.clone(),i.last=i.pos.clone(),i.heading=new fe(0,0,-1),i.retreat=!1,i.recoil=0,i.memory=0,i.order=null,i.delay=0,i.wrath=!1,i.lift=i.flash=i.up=0,i.hardHit=-5,i.prior=-1,i.transition=null,i.push=null,i.yaw=Math.PI,i.hp=i.max,i.phase=0,i.age=0,i.wait=.62,i.taken=!1,i.hit=!1,i.label||(i.label=document.createElement("div"),i.label.className="enemy",ja("hud").append(i.label)),i.label.hidden=!0}let ti=0;function Ts(i){la.god||!Oa||za<.56||Fe<.42&&ie===11||(ft(1,.86,.7),Oa=Math.max(0,Oa-i),za=0,ga=.66,Oa||(ti=.001,pr="\u5012\u5730",vs(),$e=0,ie=0,Ae=0,Fe=9,ra.length=0,an.length=0))}function gh(i,o,p,d){let A=o.clone().sub(i.pos).setY(0);if(A.lengthSq()<.06)return!1;A.normalize();let I=Math.min(.26,p*d),E=-1/0,H;for(let oe of[0,.56,-.56,1.19,-1.19,1.66,-1.66]){let X=A.clone().applyAxisAngle(new fe(0,1,0),oe),de=i.pos.clone().addScaledVector(X,I);if(Zn(de.x,de.z,i.pos.y))continue;let ae=i.pos.clone().addScaledVector(X,.64),xe=A.dot(X)+.13*X.dot(i.heading)-(Zn(ae.x,ae.z,i.pos.y)?1.35:0);for(let N of dt)N!==i&&N.hp>0&&(xe-=Math.max(0,1.45-N.pos.distanceTo(ae))*1.46);if(xe>E&&(E=xe,H=X),xe>1.08)break}if(!H)return!1;i.heading.copy(H),i.pos.addScaledVector(H,I),i.pos.y=ot(i.pos.x,i.pos.z);let j=Math.atan2(H.x,H.z)-i.yaw;return i.yaw+=Math.atan2(Math.sin(j),Math.cos(j))*(1-Math.exp(-d*13)),!0}function tc(i){if(pa(i.pos,O))return!1;let o=i.pos.clone().add(new fe(0,1,0)),p=new Xr(o,O.clone().add(new fe(0,1,0)));return!dt.some(d=>d!==i&&d.hp>0&&p.closestPointToPoint(d.pos,!0,new fe).distanceTo(d.pos)<.67)}function Mf(i,o,p,d){if(i.delay-=p,i.lift>0)return i.order=null,i.delay=2.1,!1;let A=i.hp<=i.max*.5;if(!i.order&&(i.delay<=0||A&&!i.wrath)&&i.wait<=0&&i.phase!==2&&i.pos.distanceTo(O)<(A?12.5:4.65)&&!pa(i.pos,O)){i.wrath=A;let E=A?[0,-2.92,2.92].map(H=>{let j=O.clone().addScaledVector(new fe(o.z,0,-o.x),H).addScaledVector(o,H?.8:0);return j.y=ot(j.x,j.z),pa(i.pos,j)&&j.lerp(i.pos,.36),j.y=ot(j.x,j.z),j}):[i.pos.clone()];i.order={t:0,targets:E,radius:A?2.02:4.21,next:0},d(i,7),i.yaw=Math.atan2(o.x,o.z),ha(A?"\u8D64\u5370\u8FDE\u8BDB\u3000\xB7\u3000\u8FDC\u79BB\u843D\u5370":"\u88C2\u5730\u9707\u519B\u3000\xB7\u3000\u8DF3\u8DC3\u8EB2\u907F",1.14),ft(3,.63,.69)}if(!i.order)return!1;let I=i.order;if(I.t+=p,I.next<I.targets.length&&I.t>=1.13+I.next*.216){let E=I.targets[I.next++];Math.hypot(O.x-E.x,O.z-E.z)<I.radius&&Math.abs(O.y-E.y)<(i.wrath?2.22:.88)&&!pa(E,O)&&!pa(i.pos,E)&&Ts(i.wrath?24:27),ft(1,.96,.72),Qt(12,E.clone().add(new fe(0,.28,0)),.58,i.wrath?.67:1,.94,0,i.yaw).ember=!0,Ya(E.x,E.z)&&vn(E.x,E.z,1.48)}return I.t>1.63+.216*(I.targets.length-1)&&(i.order=null,i.delay=i.wrath?4.25:5.45,i.wait=1.04,d(i,0)),!0}function _f(i){xs-=i,Mn-=i,Qn+=i,za+=i,Ta-=i;let o="";if(ma)return;if(Qn>360){ma=!0,pr="\u65F6\u9650\u5DF2\u81F3",ha("\u65F6\u9650\u5DF2\u81F3\u3000\xB7\u3000\u6309 Enter \u91CD\u8BD5",9999);return}if(o=mf(i),ma)return;Mn<=0&&ja("msg").textContent!==o&&(ja("msg").textContent=o),wi=!1;let p=(d,A)=>{A!==d.phase&&(d.phase=A,d.age=0,d.hit=!1)};for(let d of dt){d.blendDT=i,d.age+=i,d.wait-=i;let A=d.role===2,I=d.role===4;if(d.hp<=0){d.lift=0,p(d,5);continue}let E=O.clone().sub(d.pos),H=E.length();if(E.y=0,E.normalize(),d.flash=Math.max(0,(d.flash||0)-i),d.lift=Math.max(0,(d.lift||0)-i),d.push&&d.push.lengthSq()>.001){let ae=d.pos.clone().addScaledVector(d.push,i);Zn(ae.x,ae.z,d.pos.y)||(d.pos.copy(ae),d.pos.y=ot(d.pos.x,d.pos.z)),d.push.multiplyScalar(Math.exp(-i*11))}let j=E.dot(Je),oe=ie===7?4.22:ie===10?1.45:3.58;if(!d.taken&&ie>=3&&ie<=10&&ie!==8&&ie!==9&&Fe>=$a[ie]&&Fe<(ie===10?.4:$a[ie]+.098)&&H<oe&&!pa(O,d.pos)&&(ie===10||j<-(ie===7?.92:ie===6?.65:.24))&&(d.taken=!0,ie===7&&!Ga&&(ni++,nc=7,Ga++),rc(d,ie===7?58:ie===10?47:ie===6?67:42,ie===6)),d.hp<=0){p(d,5);continue}if(la.freeze){p(d,0),d.wait=.35;continue}if(I&&Mf(d,E,i,p))continue;if(d.flash>.04&&(!I||d.phase!==7)&&p(d,4),d.lift>0){p(d,4);continue}if(d.phase==4&&d.age<.29)continue;if(d.phase===2||d.phase===7){if(d.age>.51&&!d.hit&&(d.hit=!0,I&&(Qt(12,d.pos.clone().add(new fe(0,.48,0)),.61,.69,.61,0,d.yaw).ember=!0),A&&tc(d)?_n.push({p:d.pos.clone().add(new fe(0,1,0)),dir:O.clone().sub(d.pos).normalize(),age:0}):!A&&E.dot(Ia(d.yaw))>.09&&H<(I?4.25:2.68)&&Bt<1.1&&!pa(d.pos,O)&&Ts(I?21:10)),d.age<1.04)continue;p(d,0),d.wait=A?2:I?.77:1.18}let X=A?16:I?14:9;d.pos.distanceTo(d.home)>22.5&&(d.retreat=!0,d.memory=0),d.retreat&&d.pos.distanceTo(d.home)<.52&&(d.retreat=!1);let de=!d.retreat&&H<X+(d.memory>0?3.1:0)&&!pa(d.pos,O);if(de?(d.memory=2.26,d.last.copy(O)):d.memory=Math.max(0,d.memory-i),!de){let ae=d.memory>0?d.last:d.home;!A&&ae.distanceTo(d.pos)>.52?p(d,gh(d,ae,d.memory?2.71:2.32,i)?1:0):p(d,0);continue}!A&&H>(I?2.45:1.72)?p(d,gh(d,O,I?3.55:3.18,i)?1:0):(d.yaw=Math.atan2(E.x,E.z),d.wait<=0&&(A?tc(d):xs<=0)?(p(d,2),A||(xs=.81)):p(d,0))}for(let d of _n){if(d.age+=i,d.p.addScaledVector(d.dir,13*i),Ta>0&&Gt){let A=d.p.clone().sub(Gt),I=Ia(Wa);if(Math.abs(A.dot(I))<.65&&Math.abs(A.x*I.z-A.z*I.x)<2.1&&A.y>-.2&&A.y<3.3){ac++,ft(2,.94),Si.push({p:d.p.clone(),bearing:Wa,age:0,side:-1,block:!0}),Qt(17,d.p,.41,.66),d.age=9;continue}}if(d.p.y<-3.332&&Ya(d.p.x,d.p.z)){vn(d.p.x,d.p.z,.65),d.age=9;continue}if(ot(d.p.x,d.p.z)>d.p.y||Yn(d.p.x,d.p.z,d.p.y,.025,!0)){d.age=9;continue}d.p.distanceTo(O.clone().add(new fe(0,.95,0)))<.91&&(Ts(11),d.age=9)}for(let d=_n.length-1;d>=0;d--)_n[d].age>2.3&&_n.splice(d,1)}function wf(i){let{n:o,raw:p,clips:d}=i.g,[A,I,E]=d[i.phase],H=(i.phase<=1?i.age/I%1:Math.min(1,i.age/(i.phase===4?.42:i.phase===5?1.9:1.06)))*(A-1),j=E+Math.floor(H)*o*10,oe=E+Math.min(Math.floor(H)+1,A-1)*o*10,X=H%1,de=i.pose;i.prior!==i.phase&&(i.prior>=0&&(i.transition||=new Uint8Array(de.length),i.transition.set(de)),i.prior=i.phase,i.fade=i.age>.21||!i.transition?1:0),i.fade=Math.min(1,i.fade+i.blendDT/(i.phase===4?.068:i.phase===5?.108:.15));let ae=je.smoothstep(i.fade,0,1);for(let V=0;V<o;V++)for(let J=0;J<3;J++){let U=V*10+J*2,W=Math.round(kt(p[j+U]+256*p[j+U+1],p[oe+U]+256*p[oe+U+1],X));ae<1&&(W=Math.round(kt(Ef(i.transition,V*20+J*2),W,ae))),de[V*20+J*2]=W,de[V*20+J*2+1]=W>>8;let Z=V*10+6+J,he=kt(p[j+Z]<<24>>24,p[oe+Z]<<24>>24,X);de[V*20+J+8]=Math.round(ae<1?kt(i.transition[V*20+J+8]<<24>>24,he,ae):he)}let xe=L[i.id];c.writeBuffer($r,xe.vert*20,de);let N=i.pos.clone(),z=i.lift>0?Math.sin(Math.PI*Math.min(1,i.lift/1.1))*1.4:0;i.up=kt(i.up||0,z,1-Math.exp(-23*i.blendDT)),N.y+=i.up,i.reactionAge=(i.reactionAge??1)+i.blendDT;let G=(i.recoil||0)*Math.sin(Math.min(1,i.reactionAge/.195)*Math.PI)*Math.exp(-7*i.reactionAge)*(i.role===4?.51:1);xi(i.idx,new We().makeRotationY(i.yaw).multiply(new We().makeRotationX(-G)).setPosition(N),xe),ba[i.idx*28+19]=i.hp<=0?-je.smoothstep(i.age,0,1.3):je.smoothstep(i.flash,0,.106)*.91,c.writeBuffer(yi,i.idx*112,ba,i.idx*28,28)}let Fm=["\u9A7F\u9053","\u66AE\u96E8","\u6EAA\u6D41","\u591C\u8425"],ja=i=>document.getElementById(i);function mr(i){if((!Number.isInteger(i)||i<0||i>=Pe.views.length)&&(i=-1),wi=!1,ja("msg").textContent="",Wt=i,vf(),At=0,Bt=sh=$e=ca=zt=Ve=0,Ae=0,Fe=Mi=9,Et=0,i>=0){let o=Pe.views[i];O.copy(_o(o.hero)),Re.copy(_o(o.pos)),Ht.copy(_o(o.aim)),Jn=o.hour,Tt=i===1?1:0;let p=Ht.clone().sub(Re);ia=Math.atan2(p.x,p.z),Xn=Math.asin(-p.normalize().y),or=Re.distanceTo(Ht)}else O.set(0,ot(0,10.81),10.81),ia=0,Xn=16.95*Math.PI/180,or=7.34,Jn=15.2,Tt=0;It.reset(Jn,Tt,Tt?.48:.12,Tt?1:.56),bn=Tt,Qa=ec=ws=wn=$n=0,Ai=$o=!1,pr="",gn=100,_s.copy(O),br.copy(O),(i>=0||ta.has("test"))&&(It.mode=It.weather=It.wind=-1)}let ai=[0,0,0,.54,.54,.53,.67,.57,.64,.58,.49,1.58],$a=[0,0,0,.211,.202,.191,.236,.222,.225,.157,.11,.16],ac=0,ct=null,ni=0,nc=0,Ei=0,ga=0,xa=-1,gr=0,Ga=0,Dt=0,Rs=0,ut=null,Je=new fe,xr=new fe,Is=0,Sn=0,ic=!1,ra=[],Ia=i=>new fe(Math.sin(i),0,Math.cos(i));function xh(i){let o=null,p=1/0,d=Ia(ia);for(let A of dt){let I=A.pos.clone().sub(O),E=I.length();if(A.hp<=0||E>(i===11?7:i===10||i===7?6:4)||Math.abs(I.y)>2.2)continue;let H=I.normalize().dot(d);if(H<-.27&&E>2.6||pa(O,A.pos))continue;let j=E-2.2*H+(A===ct?-.53:0);j<p&&(o=A,p=j)}return o}function yr(i){if(!(ti||ma||xt.paused)){if($e>0||Ae>=12&&zt<.96){($e<.34||Ae>=12&&zt>.75)&&(i!==3||xa<0)&&(xa=i,gr=.35);return}if(Ra[i]>.001){Ra[i]<.135&&(xa=i,gr=.15);return}if(i===11&&!xh(i)){ha("\u9760\u8FD1\u654C\u4EBA\u540E\u91CA\u653E",.76);return}if(!la.instant&&lh[i]&&(Ra[i]=lh[i]),Yo=Ae>=3&&Ae<=8&&Fe<ai[Ae]+.072,Wt=-1,xa=-1,vr=-1,i===0){ft(0,.33,.62),ie=0,Ae=ca>.24||Ua.lengthSq()>.01||["KeyW","KeyS","KeyA","KeyD"].some(o=>Rt.has(o))?13:12,zt=0,Bt=.001,oh=O.y-.036,Xo=Ae===13&&dt.slice(5).some(o=>o.pos.distanceTo(O)<8.4&&o.pos.y-O.y>1.8);return}Rs<=0&&(_i=0),ct=i===9?null:xh(i),Ae=i===3?3+_i++%4:i===7&&ni>=2?8:i,Ae===8&&(ni=0),Rs=1.26,zt=Fe=0,ie=Ae,sc=!1,$e=ai[Ae],Ga=0,ic=!1,Dt=ct?Math.atan2(ct.pos.x-O.x,ct.pos.z-O.z):ia,xr.copy(O),Je.copy(Ia(Dt)),(i===9||i===11)&&ft(3,.47,i===9?1.38:.84);for(let o of dt)o.taken=!1;ra.length=0}}function Sf(){ic=!0,Mi=0,Wo.set([O.x,O.z,Ve,Dt]),xf(),O.y>=-3.29&&ps(1.17),ft(0,.65,ie===10?1.3:ie===7?1.12:.91),(ie===8||ie===10)&&ft(3,.7,ie===10?1.68:1.04);let i=O.clone();if(O.y<-3.28&&Ya(O.x,O.z)&&ie!==9){ft(6,.82,.81),vn(i.x,i.z,.67,"foot");for(let o=-1;o<=1;o++){let p=Dt+o*(ie===7?.18:.58);vn(i.x+Math.sin(p)*.84,i.z+Math.cos(p)*.84,o?.48:.89,"strike",.022*(o+1))}}if(Math.abs(i.y+3.36)<1.42&&i.x>24&&i.x<57){let o=ie===7?3.28:ie===9?1.52:1.87;for(let p of[-1,0,1]){let d=p*(ie===9?1.57:ie===7?.26:.88),A=i.x+Je.x*o+Je.z*d,I=i.z+Je.z*o-Je.x*d;Ya(A,I)&&!pa(i,new fe(A,-3.36,I))&&vn(A,I,ie===9?.68:p?.52:1.04,"strike",o*.033+.024*p)}}ie===9?(Ta=2.72,Gt=i.clone().addScaledVector(Je,1.52),Ya(Gt.x,Gt.z)&&(Gt.y=Math.max(Gt.y,-3.4)),Wa=Dt,Qt(6,i,.54,.81),Qt(9,Gt,2.72,.82,.94,1.21)):ie===10?Qt(7,i,.318,.58,.74):ie===11?(Qt(8,i,.48),Qt(12,(ct?.pos||i.clone().addScaledVector(Je,2)).clone().add(new fe(0,1.06,0)),1.24,.89,.76)):ie===8?(Qt(5,i,.5,1.06),ut=Qt(11,i.addScaledVector(Je,.38),1.21,.94,.88,1),ut.hit=new Set):Qt(ie-3,ie===7?i.add(new fe(0,.81,0)):i,ie===7?.5:.491,1.07,.89)}function rc(i,o,p,d=!1){let A=Ot(((i.pos.x-O.x)*Math.cos(ia)-(i.pos.z-O.z)*Math.sin(ia))*.17,-.69,.69);ft(1,p?1.15:.87,p?.76:1.02,A),(p||d||ie===6)&&ft(19,p?.57:.38,p?.68:.86,A),i.recoil=p?.168:ie>=7?.101:.077,i.reactionAge=0,ft(p||d||ie===7?2:11,p?.64:.37,p?.78:.96),i.hp=Math.max(0,i.hp-o),!i.hp&&i.role===2&&(wn=0,ha("\u5854\u54E8\u5DF2\u89E3\u9664")),i.wait=.59,i.flash=.106,d&&(i.lift=1.1),i.role!==2&&(i.push=i.pos.clone().sub(O).setY(0).normalize().multiplyScalar((p?5:1.9)*(i.role===4?.45:1))),Ei=Math.max(Ei,p?.082:ie===11?.027:ie===7||ie===6?.053:.032),ga=Math.max(ga,p?1:.48);let I=i.pos.clone().add(new fe(0,(i.role===4?1.23:.98)+(i.up||0),0));Qt(ie===11?18:ie===7?16:14+_i%2,I,.43,p?.98:.74,.82),Si.push({p:I,age:0,bearing:Dt,heavy:p||d,side:_i%2?1:-1}),(p||d)&&(i.hardHit=Ve,i.hitAngle=Dt),i.hp||ha(i.role===4?"\u76D1\u519B\u5DF2\u5012\u4E0B\u3000\xB7\u3000\u5230\u56DB\u53F7\u7BB1\u53D6\u91D1\u5370":"\u5B88\u536B\u5DF2\u5012\u4E0B")}function Af(i,o){ie===10&&Fe<.38&&Fe>.14&&O.y>=-3.29&&Math.floor(i*12)!==Math.floor(Fe*12)&&ps(.82),nc<=0&&(ni=0);for(let p=an.length-1;p>=0;p--){let d=an[p];d.age+=o,d.age>=d.span&&an.splice(p,1)}if($e>0||i<ai[ie]){if(!sc&&ie>=3&&Fe>=$a[ie]-(ie===10?.106:.135)){sc=!0;let p=.2*Math.cos(Dt-ia)*(_i%2?1:-1);ft(ie===9||ie===8?19:ie===7||ie===10?20:18,ie===9?.64:.46,ie===10?1.29:ie===6?.84:1.04,p)}!ic&&Fe>=$a[ie]&&Sf(),ie===10&&i<.332&&Fe>=.332&&Qt(10,O,.358,.62,.59),ie===11&&Ga<4&&Fe>=.38+.295*Ga&&(ct&&ct.hp>0&&ct.pos.distanceTo(O)<4.1&&(rc(ct,Ga===3?126:35,Ga===3),Ga===3?(Qt(13,ct.pos,.92,.82),ct.lift=0):ct.lift=.58),Ga++)}if(ut&&ut.age<1.21){if(ut.p.addScaledVector(Ia(ut.dir),10.85*o),ut.p.y=ot(ut.p.x,ut.p.z),ut.age>=(ut.waterTick||0)){ut.waterTick=ut.age+.081;let p=ut.age*14;vn(ut.p.x+.38*Math.sin(p),ut.p.z+.38*Math.cos(p),.86)}for(let p of dt)p.hp>0&&!ut.hit.has(p)&&p.pos.distanceTo(ut.p)<1.52&&(rc(p,77,!1,!0),ut.hit.add(p))}}window.onkeydown=i=>{if(i.ctrlKey||i.altKey||i.metaKey||(/^(Tab|F[0-9]+|Space|Arrow)/.test(i.code)&&i.preventDefault(),i.repeat))return;if(xt.key(i.code)){xt.draw(!0);return}if(ta.has("play")&&/^Digit[1-4]$/.test(i.code)){mr(Number(i.key)-1);return}if(["F5","F6"].includes(i.code)){ha("\u5B88\u536B\u5728\u573A\uFF0C\u65E0\u6CD5\u5207\u6362\u5BF9\u7EC3");return}i.code==="KeyE"&&(wi=!0),Rt.add(i.code);let o={Space:0,KeyQ:7,KeyF:10,KeyR:11}[i.code];o!=null&&yr(o)},window.onkeyup=i=>Rt.delete(i.code),window.onblur=()=>xt.resetPointers(),bi.onwheel=i=>As("zoom",i.deltaY);let Cs=new Uint8Array(Y),ks=Vd(te,Cs,Pe.clips),Ef=(i,o)=>i[o]+256*i[o+1],Ps=1,vr=-1,An=0,Ns=0,sc=!1;function yh(i){let o=L[Fa],p=Pe.clips[Ae];Ae!==vr&&(((Ae===1||Ae===2)&&vr<12||Ae===13)&&At&&(Sn=ks.align(Ae===13?1:Ae)),(Ae===13||Ae===12)&&(Ns=Sn),ks.save(),vr=Ae,Ps=At?0:1);let d=Ae>=12?Ae===13?.148:.116:Ae>=3?Yo?.095:Ae===10?.073:.094:An>.04?.147:Ae===0?.193:.135;Ps=Math.min(1,Ps+i/d);let A=Ps,I=zt/p.duration;if((Ae===1||Ae===2)&&(I=Sn),Ae>=3&&Ae<=11){let ae=$a[Ae],xe=zt-ae;I=Ae<=8?(xe<0?zt*1.24:ae*1.24+.104*(1-Math.exp(-15*xe))+.53*xe)/p.duration:zt/ai[Ae]}if(Ae>=12){let ae=je.smootherstep(zt,0,.24),xe=je.smootherstep(zt,.68,.93);I=Ot(I+.022*Math.sin(I*Math.PI*2)*ae*(1-xe),0,1),Ae===13&&(Ns=(Ns+i*kt(.28,Rt.has("ShiftLeft")?1/1.2:1/.933,xe))%1)}let E=Ae>=12?je.smootherstep(zt,.708,.982)*ca:0,H=Ae>=3&&Ae<=11&&xa<0?je.smoothstep(Fe,ai[Ae]-(Ae===11?.238:Ae===10?.142:.168),ai[Ae]):0,j=Rt.has("KeyW")||Rt.has("KeyS")||Rt.has("KeyA")||Rt.has("KeyD")||Ua.lengthSq()>.012,oe=Pe.clips[j?Rt.has("ShiftLeft")?2:1:0],X=Ae<3&&za<.31?Math.sin(za*10.13)*Math.exp(-6*za):0;Ae===13&&j&&(Sn=Ns),ks.apply(Ae,I,A,oe,j?Sn:Ve/oe.duration,H,E,X,Math.min(2,ms)*(.63*Math.sin(Ve*3.2-.29*O.z)+.3*Math.sin(5.5*Ve-.74*O.x))+.29*ca+.39*ga,Math.sin(Et-ia)*ca),c.writeBuffer($r,o.vert*20,Cs);let de=new We().makeRotationY(Et);if(X>0&&de.multiply(new We().makeRotationX(-.115*X)),de.setPosition(O),Wt<0&&$e>0&&ie!==9&&i>0&&Fe>.062&&Fe<ai[ie]-.055){let ae=xe=>{let N=xe*20,z=G=>(Cs[N+G]+Cs[N+G+1]*256)*12/65535;return new fe(z(0)-6,z(2)-5,z(4)-6).applyMatrix4(de)};ra.push({age:0,tip:ae(2915),grip:ae(1261)})}for(let ae of ra)ae.age+=i;for(;ra.length&&ra[0].age>.134;)ra.shift();xi(as,de,o),ba[as*28+19]=-je.smoothstep(ti,0,1.1),c.writeBuffer(yi,as*112,ba,as*28,28)}function vh(i){let o=xt.page==="hall";if(o?It.stream+=i:It.tick(i),Jn=It.v[0]/60,Tt=It.v[3],bn=It.water,ms=la.calm?0:It.v[7],Qa||xt.page==="env"){Ve+=i,Qa&&(Re.fromArray(Fd[Qa]),Ht.fromArray(Ld[Qa]),gt.copy(Ht).sub(Re).normalize());return}let p=i;if(u.rain(Tt,(1-je.smoothstep(Math.abs(O.x-40.8-3.24*Math.sin(O.z*.0625)),4,16))*je.smoothstep(O.z,36,49)*(1-je.smoothstep(O.z,176,190))),Wt<0&&Ei>0){let E=Math.min(i,Ei);Ei-=E,i-=E*.91}An*=Math.exp(-p*13);let d=Fe;if(ga*=Math.exp(-p*13),nc-=i,Rs-=i,gr-=i,Ve+=i,zt+=i,$e=Math.max(0,$e-i),Mi+=i,Fe+=i,ti){if(ma)return;ti+=p,yh(i),ti>=1.22&&(ma=!0);return}if(ma){Mn<=0&&ha("Enter\u3000\u91CD\u8FD4\u9A7F\u9053");return}let A=+Rt.has("KeyD")-Rt.has("KeyA")+Ua.x,I=+Rt.has("KeyW")-Rt.has("KeyS")+Ua.z;(A||I)&&(Wt=-1);for(let E=7;E<=11;E++)Ra[E]=Math.max(0,Ra[E]-i);if(ur>=0&&Ve-ur>.18&&(!$e||ie<=6&&$e<.18)&&xa<0&&yr(3),$e>0&&$e<.118&&ie>=3&&ie<=8&&xa>=0&&gr>0&&Ra[xa]<=.001&&($e=0),xa>=0&&gr>0&&!$e&&Ra[xa]<=.001&&!(Ae>=12&&zt<.96)&&yr(xa),Wt<0){if($e&&ie>=3&&ie<=8&&Fe<$a[ie]&&ct?.hp>0){let U=ct.pos.clone().sub(O),W=U.y;U.y=0;let Z=U.length();if(U.normalize(),Z<4.56&&Math.abs(W)<1.6&&U.dot(Je)>.67){Je.lerp(U,1-Math.exp(-i*19)).normalize(),Dt=Math.atan2(Je.x,Je.z);let he=Math.min(Math.max(0,Z-1.91),i*(ie<=6?1.44:2.13));he>0&&cr(Je.x*he,Je.z*he)}}if(ca=kt(ca,(A||I)&&!$e?1:0,1-Math.exp(-i*17)),A||I||$e){let U=$e?Dt:ia+Math.atan2(A,I),W=U-Et;Et+=Math.atan2(Math.sin(W),Math.cos(W))*(1-Math.exp(-i*($e?31:Ae>=12?10:19)))}let E=Rt.has("ShiftLeft")||Rt.has("ShiftRight")||Ua.length()>.79,H=O.x,j=O.z,oe=ca*(Ua.lengthSq()&&!["KeyW","KeyS","KeyA","KeyD"].some(U=>Rt.has(U))?Ua.length():1)*(O.y<-3.3?2.51:E?7.56:4.12);if(Sn=(Sn+i*(E?1/1.2:1/.933)*(.38+.62*ca)*(O.y<-3.3?.82:1))%1,oe>.02&&cr(Math.sin(Et)*oe*i,Math.cos(Et)*oe*i),ie===10&&d<.374){let U=4.22*(je.smoothstep(Fe,.044,.374)-je.smoothstep(d,.044,.374));cr(Je.x*U,Je.z*U)}if(ie===11&&Fe<.34&&ct){let U=Math.min(i*29,Math.max(0,O.distanceTo(ct.pos)-1.26));cr(Je.x*U,Je.z*U)}let X=ot(O.x,O.z);for(let U of Kn){let W=Math.abs(U.p.x)<30?1:0,Z=O.clone().sub(U.p),he=Math.abs(Z.x*W+Z.z*(1-W)),Se=Z.z*W+Z.x*(1-W)*Math.sign(U.p.x);Se>-1.08&&Se<5.22&&he<(Se<-.13?1.85:5.83)&&(X=kt(X,U.p.y,je.smoothstep(Se,-1.08,-.06)))}let de=uf(O.x,O.z),ae=de>X&&O.y>de-.18?de:X;if(Ae>=12){let U=Math.min(34.99,zt*30),W=U|0,Z=Ae===13?Pe.stride:Pe.leap,he=kt(Z[W],Z[W+1],U-W);Bt>.001&&he<=.001&&(Mi=0,X>=-3.3&&(ft(5,.69,.86),ps(1.48)),An=Ae===13?1:.69),Bt=he*(Xo?2.43:1)}let xe=O.y;if(Bt>.01?O.y=Math.max(ae,oh+Bt)+.036:(lr+=i*28,O.y=Math.max(ae+.036,O.y-lr*i)),(Bt>.01||O.y<=ae+.037)&&(lr=0),X=O.y-Bt-.036,Bt<.04&&O.y>=-3.29&&(ys+=Math.hypot(O.x-H,O.z-j),ys>(E?1.94:1.51)&&(ys=0,ps(E?.91:.73),ft(4+(bh++&1),.4,E?1.09:.97),Tt>.32&&bn>.38&&ft(17,.105*bn,1.27))),O.y<-3.29&&Ya(O.x,O.z)){if(xe>=-3.29&&(ft(7,.77,.94),vn(O.x,O.z,1.16,"land"),Mi=0),sr+=Math.hypot(O.x-H,O.z-j),sr>(ie===10&&$e?.365:.88)){sr%=ie===10&&$e?.365:.88,ft(6,.54,1.05);let U=rh(qn%2),W=Ia(Et);U.addScaledVector(W,-Math.max(.062,U.dot(W)+.045));let Z=O.x+U.x,he=O.z+U.z,Se=ie===10&&$e;vn(Z,he,Se?.88:.58,Se?"dash":"foot");for(let ze of[-1,1]){let Ie=Z-W.x*.21+ze*W.z*.18,tt=he-W.z*.21-ze*W.x*.18;Ya(Ie,tt)&&ir.add(Ie,tt,Se?.52:.25)}}}else sr=0;if(!$e){let U=Ae>=12&&zt<(ca>.13?1.012:1.151)?Ae:ca>.13?E?2:1:0;Ae!==U&&(Ae=U,zt=0)}Af(d,i),Is=kt(Is,$e>0&&ct?1:0,1-Math.exp(-i*8));let N=ie===11?je.smoothstep(Fe,.185,.49)*(1-je.smoothstep(Fe,1.12,1.49)):0;Ht.set(O.x,X+1.52+1.19*N+Bt*.5-.086*An+ga*.038*Math.cos(Ve*87),O.z),ct&&Ht.addScaledVector(ct.pos.clone().sub(O).setY(0).clampLength(0,3),Is*.14);let z=ga*.089*Math.cos((1-ga)*4.7);Ht.addScaledVector(Je,-.072*ga*ga),Ht.x+=z*Math.cos(Dt),Ht.z-=z*Math.sin(Dt),Re.copy(Ht).addScaledVector(gt.set(Math.sin(ia)*Math.cos(Xn),-Math.sin(Xn),Math.cos(ia)*Math.cos(Xn)),-or-.32*Is-.94*N+.17*ga),Re.y=Math.max(Re.y,ot(Re.x,Re.z)+.42,-3.12);let G=Re.distanceTo(Ht),V=G,J=new fe;for(let U=.44;U<=G+.114;U+=.115)if(J.lerpVectors(Ht,Re,Math.min(1,U/G)),J.y<ot(J.x,J.z)+.23||Yn(J.x,J.z,J.y,.165,!0)){V=Math.min(G,Math.max(.58,U-.24));break}gn=Math.min(V,kt(gn,V,1-Math.exp(-i*6.7))),Re.lerpVectors(Ht,Re,gn/G)}if($n>0&&(A||I||$e?$n=0:($n=Math.max(0,$n-i),Et=ph*je.smoothstep($n,0,.36))),o&&(Mn=Math.max(0,Mn-i)),Wt<0&&!o){yf(i),ch(),uh(i),_f(i),pf(i);for(let E of dt)E.pos.distanceTo(O)<52&&wf(E)}yh(i),gt.copy(Ht).sub(Re).normalize()}let ya=new We,Ti=new We,Mr=new We,oc=new We,cc=new Vr,lc=new qr,_r=new Br;_r.add(Ea,fs,cc,lc);let et=new Float32Array(540);function Mh(i,o,p,d){i.position.copy(o),i.position.z*=-1,i.lookAt(p.x,p.y,-p.z),i.updateMatrixWorld(),d.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(lf)}let Tf=new Sa(new fe(29.7,-3.4,40.7),new fe(51.9,-3.32,184.9)),En=0,hc=!1,jt={x:0,y:0,w:0,h:0},_h=new fi,wr={x:0,y:0,w:0,h:0};function Rf(i){if(Re.x>18||Re.y<i.max.y||Re.z<0||Re.z>212)return!1;for(let o=22;o<=30&&o<i.min.x-.5;o+=2){let p=(o-Re.x)/(i.max.x-Re.x),d=(o-Re.x)/(i.min.x-Re.x),A=Re.y+(i.max.y-Re.y)*p+.27,I=i.min.z-Re.z,E=i.max.z-Re.z,H=Math.floor((Re.z+I*(I<0?d:p))*4)-2,j=Math.ceil((Re.z+E*(E>0?d:p))*4)+2,oe=H;for(;oe<=j&&!(re[(100+oe)*881+o*4+440]<A);oe++);if(oe>j)return!0}return!1}function wh(i,o){_h.setFromProjectionMatrix(ya,wa),i.x=i.y=0,i.w=st,i.h=nt;let p=1,d=-1,A=-1,I=1;for(let E of Il)if(!(E.isEmpty()||!_h.intersectsBox(E)||o&&E.distanceToPoint(Re)>43.2||Rf(E)))for(let H=0;H<8;H++){if(Ri.set(H&1?E.max.x:E.min.x,H&2?E.max.y:E.min.y,H&4?E.max.z:E.min.z,1).applyMatrix4(ya),Ri.w<.06)return!0;let j=Ri.x/Ri.w,oe=Ri.y/Ri.w;p=Math.min(p,j-.14),d=Math.max(d,j+.14),I=Math.min(I,oe-.14),A=Math.max(A,oe+.14)}return p>=1||d<=-1||I>=1||A<=-1?!1:(i.x=Math.max(0,Math.floor(.5*st*(p+1))),i.y=Math.max(0,Math.floor(.5*nt*(1-A))),i.w=Math.min(st,Math.ceil(.5*st*(1+d)))-i.x,i.h=Math.min(nt,Math.ceil(.5*nt*(1-I)))-i.y,!0)}let Ds=new We,Ri=new Wi;function If(i){let o=2*jt.x/st-1,p=o+2*jt.w/st,d=1-2*jt.y/nt,A=d-2*jt.h/nt,I=p-o,E=d-A;if(I<.001||E<.001)return;let H=Math.max(0,Math.floor(r*.5*(o+1))),j=Math.max(0,Math.floor(s*.5*(1-d)));i.setScissorRect(H,j,Math.min(r,Math.ceil(r*.5*(p+1)))-H,Math.min(s,Math.ceil(s*.5*(1-A)))-j),Ds.set(2/I,0,0,-(p+o)/I,0,2/E,0,-(d+A)/E,0,0,1,0,0,0,0,1).multiply(Mr),Za.setFromProjectionMatrix(Ds,wa)}let dc=ja("strength");dc.oninput=()=>{ja("level").textContent=Math.round(+dc.value*100)+"%"};let ii=!0,fc=!0,uc=-1,Sh=-1,Sr=new fe,Ii=new fe,Ci=new fe,Fs=!1,bc=!1,pc=!1;function Cf(i){let o=Re.y-et[63]-.6,p=Math.hypot(gt.x,gt.z);if(o<=.02||p<.04)return;let d=31,A=o*-gt.y+d*p,I=Math.min(1,(o*p+d*gt.y)*Ea.projectionMatrix.elements[5]/A-.16);if(I<=-1)return;let E=Math.min(s-1,Math.floor(s*.5*(1+I)));i.setScissorRect(0,E,r,s-E);let H=1-2*E/s;Ds.set(1,0,0,0,0,2/(1+H),0,(1-H)/(1+H),0,0,1,0,0,0,0,1).multiply(ns),Za.setFromProjectionMatrix(Ds,wa)}let mc=new fe,ki=new fe,Ah=new fe;function kf(){let i=je.smoothstep(Math.cos((Jn-12)*Math.PI/12),-.186,.255),o=(Jn-12)*Math.PI/12,p=Math.cos(o),d=Math.max(.083,Math.abs(p)),A=-.955*Math.sin(o),I=.448+.1823*d,E=Math.atan2(A,I)+Math.PI*(1-je.smoothstep(p,-.109,.109)),H=Math.hypot(A,I);rr.set(Math.sin(E)*H,1.23*d,Math.cos(E)*H).normalize(),lc.position.copy(rr),lc.intensity=i;let j=1-je.smoothstep(p,.02,.61),oe=je.smoothstep(Math.abs(p),0,.175);et[518]=j*i,et[519]=oe,cc.color.setRGB(.096,.184,.322).lerp(new bt().setRGB(.194,.224,.252),i).multiplyScalar(1-Tt*.23),_r.fog||=new zr(0),_r.fog.color.setRGB(.104,.223,.427).lerp(new bt().setRGB(.38,.507,.659),i).multiplyScalar(1-.08*Tt);let X=_r.fog;X.density=.0054+Tt*.015+(1-i)*.0091;let de=ot(O.x,O.z),ae=O.clone().addScaledVector(gt,6.2);ae.y=1,ii=mc.distanceToSquared(ae)>48||ki.distanceToSquared(rr)>7e-6||!At,Ci.copy(O).addScaledVector(gt,3.75).multiplyScalar(1/1.5).round().multiplyScalar(1.5);let xe=Ci.distanceToSquared(Ii),N=i>.01;Fs=N&&(!At||!pc||xe>40||!ii&&(bc||xe>=6.75)),bc=N&&!Fs&&(ii||bc),Fs&&(et.set([(Ci.x-Ii.x)/.375,(Ci.y-Ii.y)/.375,(Ci.z-Ii.z)/.375,At&&pc?1:0],536),Ii.copy(Ci),Ii.toArray(et,532)),pc=N,ii&&(mc.copy(ae),ki.copy(rr));let z=(O.x-Sr.x)**2+(O.z-Sr.z)**2,G=Ah.distanceToSquared(ki),V=G>86e-6||Math.abs(Tt-uc)>.017||Math.abs(Sh-i)>.007||z>12.25;fc=!At||Math.abs(O.y-Sr.y)>1.6||z>20||G>4e-4||Math.abs(Tt-uc)>.065||V&&!ii,fc&&(Sr.set(Math.round(O.x/.5875)*.5875,Math.round(O.y/.625)*.625,Math.round(O.z/.5875)*.5875),Ah.copy(ki),Sr.toArray(et,520),Sh=i,uc=Tt),ae=mc;let J=ae.clone().addScaledVector(ki,98);Mh(fs,J,ae,Ti);for(let Z of[12,13])Ti.elements[Z]=Math.round(Ti.elements[Z]*n*.5)*2/n;let U=[-.25,.25,-.375,.125,.375,-.125,.0625,-.3125][At%8],W=[.16,-.22,.38,-.055,-.35,.23,-.13,.035][At%8];if(Ea.projectionMatrix.elements[8]=U*1.78/st,Ea.projectionMatrix.elements[9]=W*1.78/nt,Mh(Ea,Re,Ht,ya),oc.copy(ya).invert(),c.writeBuffer(th,0,new Float32Array(oc.elements)),c.writeBuffer(eh,0,new Float32Array(ah.multiply(oc).elements)),ah.copy(ya),En=-3.36,ns.copy(ya).multiply(new We().makeTranslation(0,de*2,0)).multiply(new We().makeScale(1,-1,1)),Mr.copy(ya).multiply(new We().makeTranslation(0,En*2,0)).multiply(new We().makeScale(1,-1,1)),et.set(Ti.elements,16),et.set(Mr.elements,32),et.set([...Re,Ve,...rr,i,...O,Tt,ms,En,0,de,ca,Mi,Fe,At?1:0,...gt,Dt,...cc.color,bn,...X.color,X.density],48),!At)for(let Z=0;Z<bs.length;Z++)et.set([...bs[Z],bs[Z].power],80+4*Z);for(let Z=0;Z<6;Z++)et.set(xn[Z],80+4*(102+Z));et.set(Wo,512),et[516]=Number(dc.value),et.set([It.v[2],It.v[4],It.film,It.stream,Math.cos(It.heading*Math.PI/180),Math.sin(It.heading*Math.PI/180),It.v[9],xt.page==="hall"?1:0],524),et[517]=Wt<0&&ie>=3?Math.max(0,1-Math.abs(Fe-$a[ie]-.042)*6.8):0;for(let Z=0;Z<5;Z++)et.set([ya,Ti,Mr,ns,Dl][Z].elements),et[62]=+(Z===2||Z===3),et[61]=Z===3?de:En,et[49]=et[62]?2*et[61]-Re.y:Re.y,c.writeBuffer(Hn[Z],0,et)}let Eh=new WeakMap;function Tn(i){let o=Eh.get(i);return o||(o=i.createView({mipLevelCount:1}),Eh.set(i,o)),o}let gc=(i,o=[0,0,0,1])=>({view:Tn(i),clearValue:o,loadOp:"clear",storeOp:"store"}),en=[],Pf=[];function Th(i,o){let p=Math.max(0,i.min.x-o.x,o.x-i.max.x),d=Math.max(0,i.min.y-o.y,o.y-i.max.y),A=Math.max(0,i.min.z-o.z,o.z-i.max.z);return p*p+d*d+A*A}let Nf=[Aa,$d,Aa.filter(i=>!i.isWater),Aa.filter(i=>!i.isWater),Aa.filter(i=>i.mats.some(o=>[37,38,39,55].includes(o)))],Va=0,Ha=0,Df=Array.from({length:4},()=>({eye:new fe,dir:new fe,age:0}));function Rh(i){return Wt<0&&i.pos.distanceToSquared(O)<=2601&&i.pos.distanceToSquared(Re)>=3.4225&&!(i.hp<=0&&i.age>1.8)}function Pi(i,o,p=!1,d=!1){let A=[mn,d?Oo:Wn,Ul,Ul,Uo][o],I=o===0?La:o===3?Bo:zo,E=o===1||o===4,H={view:Tn(A),depthLoadOp:p||o===1&&!d?"load":"clear",depthStoreOp:o===2||o===3?"discard":"store",depthClearValue:1},j=i.beginRenderPass({colorAttachments:d?[gc(jl,[0,0,0,0])]:E?[]:[p?{view:Tn(La),loadOp:"load",storeOp:"store"}:gc(I,[..._r.fog.color,1])],depthStencilAttachment:H}),oe=j,X=!d&&!p&&o<4?Df[o]:null,de=Va,ae=Ha;if(Za.setFromProjectionMatrix([ya,Ti,Mr,ns,Dl][o],wa),o===2&&If(oe),o===3&&Cf(oe),X){let U=o===1,W=gn<.86?1:0;for(let Se of dt)W=W<<1|Number(Rh(Se));let Z=!un.size&&!Zr.size&&a.createRenderBundleEncoder,he=Z&&X.materials===ts&&X.mask===W&&(U?!ii&&X.eye.distanceToSquared(Re)<.0625:X.eye.distanceToSquared(Re)<1e-10&&X.dir.distanceToSquared(gt)<1e-12&&X.width===st&&X.height===nt&&X.fov===Ea.projectionMatrix.elements[5]&&(o!==3||X.plane===et[63])&&(o!==2||jt.x>=X.x&&jt.y>=X.y&&jt.x+jt.w<=X.right&&jt.y+jt.h<=X.bottom));if(he&&X.bundle){oe.executeBundles([X.bundle]),oe.end(),Va+=X.draws,Ha+=X.faces;return}if(!he)X.age=0,X.bundle=null,X.eye.copy(Re),X.dir.copy(gt),X.mask=W,X.materials=Z?ts:null,X.width=st,X.height=nt,X.fov=Ea.projectionMatrix.elements[5],X.plane=et[63],X.x=jt.x,X.y=jt.y,X.right=jt.x+jt.w,X.bottom=jt.y+jt.h;else if(++X.age>=2){if(!U){let Se=2/Math.min(st,nt)/Ea.projectionMatrix.elements[5];for(let ze=0;ze<4;ze++){let Ie=Za.planes[ze],tt=o===0?gt.y:-gt.y,Ut=o===0?Re.y:2*(o===2?En:et[63])-Re.y;Ie.normal.x+=Se*gt.x,Ie.normal.y+=Se*tt,Ie.normal.z+=Se*gt.z,Ie.constant-=Se*(Re.x*gt.x+Ut*tt+Re.z*gt.z),Ie.normalize()}}j=a.createRenderBundleEncoder({colorFormats:U?[]:[Ce],depthStencilFormat:mt})}}let xe=!1,N=!1,z=!1,G=!1;j.setPipeline(d?Mt:p?Yt:E?$i:o>1?aa:ht),j.setVertexBuffer(0,$r),j.setVertexBuffer(1,ih[o],p||d?Pe.scene.length*4:0),j.setIndexBuffer(es,"uint32"),j.setBindGroup(0,Lo[o]),E||j.setBindGroup(2,o>1?of:p?sf:Jl),p&&j.setBindGroup(3,Ql);let V=0,J=-1;for(let U of p?tf:d?ef:Nf[o]){if(o===0&&U.id===Fa&&gn<.86||U.isWater!==p||o===1&&!(d?U.fixed:U.dynamic)||o===4&&!U.mats.includes(38)&&!U.mats.includes(39)&&!U.mats.includes(55)&&!U.mats.includes(37)||U.m.guard&&!Rh(U.m.guard))continue;let{m:W,mats:Z,id:he}=U,Se=V,ze=U.spruce,Ie=Pf;Ie.length=en.length=0;let tt=o===2||o===3,Ut=o===2?70:49,nn=!W.guard&&he!==Fa&&!p;for(let Ye of U.batches){if(nn&&Ye.objs.length>1&&!(un.size&&U.dynamic)){if(tt&&Ye.bounds.max.y<(o===2?En:et[63]))continue;let De=tt?Math.min(Ut,Ye.limit):Ye.limit;if(o!==4&&!d&&De<400&&Th(Ye.reach,Re)>De*De)continue}if(!(!W.guard&&he!==Fa&&Ye.objs.length>1&&!Za.intersectsBox(Ye.bounds)&&!(un.size&&U.dynamic&&Ye.objs.some(De=>un.has(De.i))))){for(let De of Ye.objs)if(!(W===tr&&!Zr.has(De.i))){if(!W.guard&&he!==Fa&&!p&&!(un.size&&un.has(De.i))){if(o===2||o===3){let Rn=o===2?70:49;if(De.box.max.y<(o===2?En:et[63])||De.minX>Re.x+Rn||De.maxX<Re.x-Rn||De.minZ>Re.z+Rn||De.maxZ<Re.z-Rn)continue}let qt=De.sphere.center,_t=De.sphere.radius;if(!Za.intersectsSphere(De.sphere))continue;let at=qt.distanceTo(Re);if(o!==4&&!d&&at-_t>De.max||(_t>1.8||!U.dynamic)&&!Za.intersectsBox(De.tight||De.box)||(o===2||o===3)&&at-_t>(o===2?70:49))continue;let oa=_t>2.6&&W.tier?Math.max(at-_t,Math.sqrt(Th(De.box,Re))):at-_t,Xt=ze&&at>_t*8;if(ze&&o>0&&at-_t>Math.max(6,(o===2||o===3?3.15:6)*_t)&&(Xt=!0),W.tier)if(o===0){let Rn=Math.max(5.8,De.error*nt*.84);De.lod=oa>Rn*(De.lod?.93:1.05),Xt=De.lod}else o===1||o===4?Xt=De.error<.027||oa>18:Xt=oa>Math.max(3.4,De.error*(o===2?290:352));if(W.focus&&o===0&&Xt===W.focus.far){let Rn=Math.max(6.2,De.focusError*nt*.92);if(De.mid=oa>Rn*(De.mid?.958:1.045),De.mid){en.push(De.i);continue}}if(Xt){Ie.push(De.i);continue}}us[V++]=De.i}}}let da=V-Se;if(Ie.length&&(us.set(Ie,V),V+=Ie.length),en.length&&(us.set(en,V),V+=en.length),V===Se)continue;E&&!d&&U.masked&&!xe&&(j.setPipeline(Qi),xe=!0,J=-1),tt&&N===U.dynamic&&(N=!U.dynamic,j.setPipeline(N?yt:aa),J=-1),o===0&&!p&&!U.dynamic&&!U.terrain&&!U.masked&&!N&&(j.setPipeline(Kr),N=!0,J=-1),o===0&&N&&!U.masked&&!U.terrain&&!p&&G!==U.rock&&(G=U.rock,j.setPipeline(G?Ro:Kr),J=-1),o===0&&U.terrain&&(j.setPipeline(Ao),J=-1),o===0&&!p&&U.masked&&!xe&&(j.setPipeline(Ne),xe=!0,J=-1);let si=W.ind,Rr=W.tier?.base,rn=W.focus?.base;for(let Ye=0;Ye<W.parts.length;Ye++){let De=W.parts[Ye],qt=W.tier?da:ze&&Ye>0?Ye===1?da:Ie.length:V-Se,_t=Z[ze&&Ye==2?1:Math.min(Ye,Z.length-1)];if((qt||W.tier&&Ie.length||en.length)&&De&&_t>=0&&(o!==1||U.live[Math.min(Ye,Z.length-1)]!==d)){if(J!=_t&&(o===0&&xe&&z!==(Pe.materials[_t].kind===2)&&(z=!z,j.setPipeline(z?To:Ne),j.setBindGroup(0,Lo[0]),j.setBindGroup(2,Jl)),j.setBindGroup(1,ts[_t]),J=_t),qt&&W.tiles){let at=0,oa=0;for(let Xt of W.tiles[Ye])Za.intersectsBox(Xt.box)&&(!(o===2||o===3)||Xt.box.max.y>=(o===2?En:et[63])+(U.terrain?.074:.012))?(at||(oa=Xt.start),at+=Xt.n):at&&(j.drawIndexed(at,1,si+oa,W.vert,Se),Va++,Ha+=at/3,at=0);at&&(j.drawIndexed(at,1,si+oa,W.vert,Se),Va++,Ha+=at/3)}else qt&&(j.drawIndexed(De,qt,si,W.vert,Se+(ze&&Ye==2?da:0)),Va++,Ha+=De/3*qt);if(W.tier&&Ie.length){let at=W.tier.parts[Ye];j.drawIndexed(at,Ie.length,Rr,W.vert,Se+da),Va++,Ha+=at/3*Ie.length}if(en.length){let at=W.focus.parts[Ye];j.setIndexBuffer(Rl,"uint32"),j.drawIndexed(at,en.length,rn,W.vert,Se+da+Ie.length),j.setIndexBuffer(es,"uint32"),Va++,Ha+=at*en.length/3}}si+=De,W.tier&&(Rr+=W.tier.parts[Ye]),W.focus&&(rn+=W.focus.parts[Ye])}}j!==oe&&(X.bundle=j.finish(),X.draws=Va-de,X.faces=Ha-ae,oe.executeBundles([X.bundle])),oe.end(),V&&c.writeBuffer(ih[o],p||d?Pe.scene.length*4:0,us,0,V)}let Ls=await fn("gust"),Ff=new Int32Array(Ls.buffer),Lf=new Float32Array(Ls.buffer),ri=0,sa=()=>Ff[ri++],Us=i=>Lf.subarray(ri,ri+=i),Ih=Array.from({length:sa()},()=>{let i=sa(),o=sa(),p=Array.from({length:i},()=>({mesh:sa(),maps:[sa(),sa(),sa(),sa()],params:Us(23)}));return{count:i,frames:o,parts:p,keys:Us(o*i*29)}}),Uf=Array.from({length:sa()},()=>{let i=sa(),o=sa();return{len:o,verts:k(i*36,h.VERTEX,Us(i*9)),indices:k(o*4,h.INDEX,new Uint32Array(Us(o).buffer,(ri-o)*4,o))}}),Ch=Array.from({length:sa()},()=>{let i=sa(),o=sa(),p=B(i,o,"rgba8unorm",l.TEXTURE_BINDING|l.COPY_DST);return c.writeTexture({texture:p},Ls,{offset:ri*4,bytesPerRow:i*4},[i,o]),ri+=i*o,p});if(ri*4!==Ls.length)throw Error("WindTrack \u8D44\u6E90\u683C\u5F0F\u4E0D\u4E00\u81F4");let kh=k(256*128,h.UNIFORM),tn=new Float32Array(8192),Ph=a.createBindGroupLayout({entries:[{binding:0,visibility:1,buffer:{type:"uniform"}},{binding:1,visibility:3,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:224}}]}),Nh=ge("s","t","t","t","t");for(let i of Ih)for(let o of i.parts)o.mapsBG=$(Nh,Q,...o.maps.map(p=>Ch[p]||Ch[0]));let Of=a.createBindGroup({layout:Ph,entries:[{binding:0,resource:{buffer:Hn[0],size:64}},{binding:1,resource:{buffer:kh,size:224}}]}),Dh=a.createShaderModule({code:await(await Ge("gust.wgsl?v=15")).text()}),zf=await Promise.all(["one","one-minus-src-alpha"].map(i=>a.createRenderPipelineAsync({layout:Me(Ph,Nh),vertex:{module:Dh,entryPoint:"vert",buffers:[{arrayStride:36,attributes:["float32x3","float32x2","float32x4"].map((o,p)=>({format:o,shaderLocation:p,offset:[0,12,20][p]}))}]},fragment:{module:Dh,entryPoint:"frag",targets:[{format:Ce,blend:{color:{srcFactor:"src-alpha",dstFactor:i,operation:"add"},alpha:{srcFactor:"zero",dstFactor:"one",operation:"add"}}}]},depthStencil:{format:mt,depthCompare:"less-equal",depthWriteEnabled:!1}}))),an=[];function Qt(i,o,p,d=1,A=1,I=0,E=Et){let H={id:i,age:0,span:p,size:d,fade:A,loop:I,dir:E,p:o.clone()};return an.push(H),H}function Bf(i){if(!an.length)return;let o=i.beginRenderPass({colorAttachments:[{view:Tn(La),loadOp:"load",storeOp:"store"}],depthStencilAttachment:{view:Tn(mn),depthLoadOp:"load",depthStoreOp:"store"}}),p=0;for(let d of an){let A=Ih[d.id],I=Math.min(A.frames-1.001,30*(d.loop?d.age%d.loop:d.age)),E=new We().makeRotationY(d.dir).scale(new fe(d.size,d.size,d.size)).setPosition(d.p);d.id===9&&E.scale(new fe(1.03,.9,.94));for(let H=0;H<A.count&&p<128;H++){let j=A.parts[H],oe=Uf[j.mesh],X=A.keys,de=((I|0)*A.count+H)*29,ae=de+A.count*29,xe=p*64;for(let N=0;N<29;N++)tn[xe+N]=kt(X[de+N],X[ae+N],I%1);tn[xe+19]<.001||(tn.set(new We().multiplyMatrices(E,new We().fromArray(tn,xe)).elements,xe),tn[xe+29]=Ve,tn[xe+30]=d.fade*Ot((d.span-d.age)/.12,0,1),tn.set(j.params,xe+32),tn[xe+31]=d.ember?1:0,o.setPipeline(zf[j.params[22]===10?1:0]),o.setBindGroup(0,Of,[p*256]),o.setBindGroup(1,j.mapsBG),o.setVertexBuffer(0,oe.verts),o.setIndexBuffer(oe.indices,"uint32"),o.drawIndexed(oe.len),p++)}}o.end(),p&&c.writeBuffer(kh,0,tn,0,p*64)}let Fh=await jf();async function jf(){let i=a.createShaderModule({code:await(await Ge("wind.wgsl?v=15")).text()}),o={srcFactor:"one",dstFactor:"one",operation:"add"};return await a.createRenderPipelineAsync({layout:"auto",vertex:{module:i,entryPoint:"vert",buffers:[{arrayStride:28,attributes:[{shaderLocation:0,offset:0,format:"float32x3"},{shaderLocation:1,offset:12,format:"float32x4"}]}]},fragment:{module:i,entryPoint:"frag",targets:[{format:Ce,blend:{color:o,alpha:o}}]},depthStencil:{format:mt,depthCompare:"less-equal",depthWriteEnabled:!1}})}let Gf=$(Fh.getBindGroupLayout(0),Hn[0]),va=new Float32Array(7*48e3),Lh=k(va.byteLength,h.VERTEX),Gt,Wa;function Vf(i,o){let p=0,d=[.16,1.3,2.3],A=[2.9,1.34,.24],I=[2.7,.22,.03];function E(N,z,G){va[p++]=N.x??N[0],va[p++]=N.y??N[1],va[p++]=N.z??N[2],va[p++]=z[0],va[p++]=z[1],va[p++]=z[2],va[p++]=G}function H(N,z,G,V=40){if(!(G>1e-5))return;let J,U,W;for(let Z=0;Z<=V;Z++){let he=Z/V,[Se,ze,Ie]=N(he),tt=G*Ie;Z&&p+42<=va.length&&(E(J,z,W),E(U,z,0),E(Se,z,tt),E(U,z,0),E(ze,z,0),E(Se,z,tt)),J=Se,U=ze,W=tt}}let j=(N,z,G,V,J,U,W,Z,he=0,Se=0)=>H(ze=>{let Ie=ze*U+J-U/2,tt=Math.sin(Ie),Ut=Math.cos(Ie),nn=Math.sin(ze*Math.PI),da=N.y+V+(ze-.5)*he+Se*Math.sin(ze*11+Ve*7);return[[N.x+tt*z,da,N.z+Ut*z],[N.x+tt*(z-G),da+G*.26,N.z+Ut*(z-G)],U>6.27?.88:nn]},W,Z,56);function oe(N,z,G,V,J){let U=new fe().crossVectors(z.clone().sub(N),gt).normalize();for(let W of[-1,1])H(Z=>{let he=N.clone().lerp(z,Z);return[he,he.clone().addScaledVector(U,W*(.021+.017*Math.sin(Z*Math.PI))),Math.sin(Z*Math.PI)**.44*(.53+.47*Math.max(0,Math.cos(Z*21-J))**4)]},V,G,26)}if(Wt<0){for(let[N,z]of Qo.entries()){let G=dt[5+N],V=G.pos.distanceTo(O);if(G.hp<=0||V>39||z.stamp<0)continue;let J=Ms[N]*Math.PI/180,U=(he,Se)=>{let ze=J+.488692*(he/12-1),Ie=G.x+Math.sin(ze)*Se,tt=G.z+Math.cos(ze)*Se;return[Ie,Math.max(ot(Ie,tt),Ya(Ie,tt)?-3.36:-100)+.069,tt]},W=z.seen?I:[1.1,.36,.098],Z=(1-je.smoothstep(V,29,39))*(z.seen?1.28:.79);for(let he=0;he<24;he++){let Se=z.ranges[he],ze=z.ranges[he+1],Ie=Math.sin(Math.PI*(he+.5)/24)**.67;for(let tt of[0,1])H(Ut=>{let nn=U(he,Se*Ut),da=U(he+1,ze*Ut);return[tt?da:nn,tt?nn:da,Ie*Math.sin(Math.PI*Ut)**.64*(.56+.38*Math.exp(-((Ut*4-Ve%4)**2)*7))]},W,.118*Z,14)}for(let he of[0,24])H(Se=>[U(he,Se*z.ranges[he]),U(he===0?.2:23.8,Se*z.ranges[he]),Math.sin(Math.PI*Se)],W,Z*.33,22);if(z.seen||G.phase===2&&G.age<.51&&tc(G)){let he=G.phase===2?Math.min(G.age/.51,1):0;oe(G.pos.clone().add(new fe(0,1,0)),O.clone().add(new fe(0,1,0)),.35+he*.93,I,Ve*14)}}for(let N of qo)if(N.f>0&&N.f<1){let z=N.p.clone(),G=Math.sin(Math.PI*N.f);for(let V=0;V<9;V++){let J=V*2.4+N.f,U=z.clone().add(new fe(Math.cos(J)*.39,N.f*(.94+.44*Math.cos(V))+.08,Math.sin(J)*.24));ae(U,new fe(0,1,0),.14+.35*G,.036,A,G*1.62)}}}if(ra.length>=2){let N=ra.length,z=new Xi(ra.map(V=>V.tip)),G=new Xi(ra.map(V=>V.grip));for(let V=0;V<3;V++)H(J=>{let U=J*(N-1),W=ra[U|0],Z=ra[Math.min(N-1,(U|0)+1)],he=G.getPoint(J),Se=z.getPoint(J),ze=1-kt(W.age,Z.age,U%1)/.134,Ie=.65+.49*Math.exp(-72*(Fe-$a[ie])**2);return[V===2?Se.clone().lerp(he,.12):Se,Se.clone().lerp(he,V===2?.157:V?.056:.48),Ie*(ze*ze*(3-2*ze))*Math.sin(J*2.51)]},V===2?[.13,.55,.94]:V?[.77,1.77,2.28]:[.073,.49,.91],V?.85:.38,(N-1)*4)}if(An>.079&&O.y>-3.15&&Wt<0){let N=1-An;for(let z=0;z<9;z++){let G=Et+z*2.4,V=.13+(.21+.31*Math.abs(Math.sin(z)))*N,J=O.clone().add(new fe(Math.sin(G)*V,.03+.096*Math.sin(N*3.1),Math.cos(G)*V));ot(J.x,J.z)>J.y||H(U=>[J.clone().addScaledVector(Ia(G),.19*U),J.clone().add(new fe(.088,.093,.05)),Math.sin(3.14*U)],Tt>.33?[.59,.68,.78]:[.37,.234,.103],An*.59,4)}}let X=[.64,1.77,2.4],de=Fe-$a[ie];function ae(N,z,G,V,J,U){let W=new fe().crossVectors(z,gt).normalize().multiplyScalar(V);H(Z=>{let he=N.clone().addScaledVector(z,(Z-.5)*G);return[he.clone().addScaledVector(W,Z-.83),he.clone().addScaledVector(W,1-Z),Math.sin(Z*Math.PI)]},J,U,4)}if(ut&&ut.age<1.13){let N=ut.age,z=Math.min(1,N*10,(1.13-N)*4);for(let G=0;G<3;G++)H(V=>{let J=V*1.1,U=J*6.8+G*2.09-N*13,W=.28+.54*J+.084*Math.sin(N*17+G+J*8),Z=ut.p.clone().add(new fe(Math.sin(U)*W,2.45*J+.12,Math.cos(U)*W));return[Z,Z.clone().add(new fe(0,.27-.15*J,0)),Math.sin(Math.PI*V)]},G===1?X:d,z*.69,42)}if(ie>=3&&ie<=6&&de>-.04&&de<.224){let N=(de+.04)/.264,z=ie%2?1:-1,G=1.07+.84*Math.sqrt(N),V=Dt+z*(N-.51)*1.81;for(let J=0;J<2;J++)j(O,G-.12*J,J?.34:.045,.94+.18*N,V,2.6,d,(J?.44:.83)*Math.sin(N*Math.PI),z*(ie===6?1.28:.64))}if(ie===7&&de>0&&de<.29){let N=O.clone().addScaledVector(Je,.49+Math.min(3.76,de*26));N.y+=.91,ae(N,Je,1.6,.119,X,2*(1-de/.29));for(let z=0;z<2;z++)H(G=>{let V=O.clone().lerp(N,G);V.y+=.91*(1-G);let J=(z?.22:.06)*Math.sin(G*Math.PI);return[V,V.clone().add(new fe(Je.z*J,J,-Je.x*J)),Math.sin(G*Math.PI)]},X,1.04*(1-de/.29),12)}if(ie===7&&de>=0&&de<.34)for(let N=0;N<2;N++)H(z=>{let G=z*7.6-19*de+N*Math.PI,V=.25*Math.sin(z*Math.PI),J=O.clone().addScaledVector(Je,.28+z*Math.min(4.1,2.35+25*de));return J.x+=Je.z*V*Math.cos(G),J.z-=Je.x*V*Math.cos(G),J.y+=.94+V*Math.sin(G),[J,J.clone().add(new fe(0,.094,0)),Math.sin(z*Math.PI)]},X,1.06*(1-de/.34));if(Ta>0&&Gt){let N=2.72-Ta;N<.38&&j(Gt,.18+N*4.75,.18,.09,Wa,3.65,X,1.55*(1-N/.38),.12);let z=(G,V)=>[Gt.x+Math.cos(Wa)*G,Gt.y+V,Gt.z-Math.sin(Wa)*G,-1,G*.25+.5,V/2.35,Math.min(1,Ta*5,(2.72-Ta)*6)];for(let G=0;G<12;G++){let V=G/3-2,J=V+1/3;p+42<=va.length&&(va.set([...z(V,0),...z(V,2.35),...z(J,0),...z(V,2.35),...z(J,2.35),...z(J,0)],p),p+=42)}for(let G of[-1,1])H(V=>{let J=.46*(1-V),U=V*7.6+Ve*3.2+G*1.73,W=G*(1.51+J*Math.cos(U)),Z=Gt.clone().add(new fe(W*Math.cos(Wa),1.13+J*Math.sin(U)+.42*Math.sin(Ve*4+G),-W*Math.sin(Wa)));return[Z,Z.clone().add(new fe(0,-.128,0)),Math.sin(V*Math.PI)]},X,.38*Math.min(1,Ta*4));for(let G=0;G<24;G++){let V=(Ve*(.77+.23*Math.sin(G))+.618*G)%1,J=1.86*Math.sin(61*G)+.14*Math.cos(7*V+G),U=Wa,W=Gt.clone().add(new fe(J*Math.cos(U),.12+2.13*V,-J*Math.sin(U)));ae(W,new fe(Math.cos(U)*Math.sin(G+V*6),1,-Math.sin(U)*Math.sin(G+V*6)),.14,.026,X,1.3*Math.sin(V*3.14)*Math.min(1,Ta*4))}for(let G=0;G<4;G++){let V=(Ve*.86+G*.31)%1;H(J=>{let U=(J-.5)*3.41,W=Wa,Z=Gt.y+V*2.17+.19*Math.cos(J*6.28+Ve*4+G)+.18*Math.sin(3.14*J),he=Gt.clone().add(new fe(U*Math.cos(W),0,-U*Math.sin(W))).addScaledVector(Ia(W),.26*Math.sin(Math.PI*J)+.11*Math.sin(G+Ve*5+J*7));return[[he.x,Z,he.z],[he.x,Z-.18,he.z],Math.sin(J*3.14)*Math.sin(V*3.14)]},d,.29*Math.min(1,Ta*5))}}if(ie===10&&Fe<.52){if(Fe>.058&&O.distanceToSquared(xr)>.32){let N=Fe/.52;H(z=>{let G=O.clone().lerp(xr,z);G.y+=.82+.25*Math.sin(z*5.5-N*6);let V=Je.z*.14*Math.sin(z*4),J=-Je.x*.14*Math.sin(z*4);return G.x+=V,G.z+=J,[G,G.clone().add(new fe(-V,.069,-J)),Math.sin(z*Math.PI)]},X,1.71*(1-N),22)}if(Fe>.058){let N=(Fe-.058)/.462;for(let z=0;z<2;z++)j(O,.47+N*.81,.12-.05*z,.34+N*.82,Dt+Math.PI*(z+N),2.49,X,1.06*(1-N),z?.58:-.58,.035)}for(let N=-1;N<=1;N++)H(z=>{let G=O.clone().lerp(xr,z),V=Math.sin(z*7.1+Fe*7.5+N)*.3+N*.43;return G.x+=Math.cos(Dt)*V,G.z-=Math.sin(Dt)*V,G.y+=.87+.31*N+.38*Math.sin(z*4.34+Fe*7+N),[G,G.clone().add(new fe(0,.24,0)),Math.sin(z*3.14)]},d,.92*(1-Fe/.52));for(let N=0;N<14;N++){let z=(N*.618+Fe*.86)%1,G=O.clone().lerp(xr,z);G.x+=Je.z*Math.cos(N*9)*.48,G.z-=Je.x*Math.cos(N*9)*.48,G.y+=.86+.66*Math.sin(N*4+Fe*6),ae(G,Je,.46,.024,X,Math.sin(z*Math.PI)*1.7*(1-Fe/.52))}}if(ie===11&&Fe>.32&&Fe<1.52&&ct){let N=(Fe-.32)/.295%1;j(ct.pos,1.13+.94*N,.29,.42+1.29*N,Et+N*4,4.83,d,1.06*Math.sin(N*3.14),Ga%2?1.62:-1.62)}if(ie===11&&ct&&Fe>.25&&Fe<1.61){let N=Fe-.25,z=ct.pos,G=Math.min(1,N*7,(1.61-Fe)*6);for(let V=0;V<3;V++)H(J=>{let U=J*4.18+N*6+V*2.094,W=.83+.36*J+.36*N,Z=z.clone().add(new fe(Math.sin(U)*W,.04+J*2.73+.17*Math.cos(Ve*6+V),Math.cos(U)*W));return[Z,Z.clone().add(new fe(.07*Math.sin(U),.18,.07*Math.cos(U))),Math.sin(J*Math.PI)*G]},V===2?X:d,.39,38)}for(let N of dt){let z=Ve-N.hardHit;if(z>=0&&z<.419){let U=z/.419,W=N.hitAngle,Z=(1-U)**1.5;for(let he=0;he<3;he++)j(N.pos,.52+1.48*Math.sqrt(U)+he*.097,.28-he*.098,.08+.11*he,W+he*2.09-1.9*U,1.65,he===2?X:d,.83*Z,.16,.045)}let G=N.pos.clone().add(new fe(0,N.role===4?3.04:2.34,0)),V=G.applyMatrix4(ya),J=Wt<0&&N.hp>0&&N.pos.distanceTo(O)<15&&V.z>0&&V.z<1&&Math.abs(V.x)<1&&Math.abs(V.y)<1;if(N.label.hidden===J&&(N.label.hidden=!J),J){let U=N.role===4;N.label.style.transform="translate3d("+(1+V.x)*50+"vw,"+(1-V.y)*50+"vh,0) translate(-50%,-100%)",N.uiHP!==N.hp&&(N.uiHP=N.hp,N.label.innerHTML=(U?"\u76D1\u519B":N.role===2?"\u5F13\u536B":"\u7981\u519B")+'<i style="width:'+N.hp/N.max*100+'%"></i>')}if(N.order&&N.hp>0){let U=N.order;U.targets.forEach((W,Z)=>{let he=U.t-Z*.216;if(he<0)return;let Se=U.radius,ze=Math.min(1,he/1.13);if(he<1.13){oe(N.pos.clone().add(new fe(0,1.54,0)),W.clone().add(new fe(0,.13,0)),.29+.73*ze,I,he*18),j(W,Se,.17,.087,0,6.284,I,.85+ze*.71),j(W,Se*ze,.14,.111,0,6.284,A,ze*1.29);for(let Ie=0;Ie<4;Ie++)j(W,Se*.88,.062,.125,he*1.47+Ie*1.571,1.31,A,.9)}else if(he<1.62){let Ie=(he-1.13)/.49;j(W,Se*Math.sqrt(Ie),.44,.11+.32*(1-Ie),he,6.284,I,(1-Ie)*3,.05,.081),j(W,Se,.32,.14,he*3,6.284,A,(1-Ie)*1.8)}})}else if(N.phase===2&&N.role!==2&&N.hp>0){let U=N.age/.54;if(N.role===4&&N.age>.43&&N.age<.91){let W=(N.age-.43)/.48;for(let Z=0;Z<2;Z++)j(N.pos,1.12+3.1*Math.sqrt(W)-Z*.19,.34-Z*.21,.14+.4*(1-W),N.yaw,4.76,Z?A:I,1.31*(1-W),-.12,.058)}j(N.pos,N.role===4?4.1:2.4,.22,.085,0,6.284,I,Math.min(U,1)*Math.max(0,1.9-U)),U>.66&&j(N.pos,1.8+(U-.66)*.83,.34,1.03,N.yaw,3.1,N.role===4?A:I,Math.max(0,1.7-U),.83)}}for(let N=Si.length-1;N>=0;N--){let z=Si[N];if(z.age+=o,z.age>.36){Si.splice(N,1);continue}let G=z.age/.36,V=z.heavy?1.38:1;if(!z.block&&G<.72){let U=G/.72;j(z.p,(.19+.72*Math.sqrt(U))*V,.135*V*(1-U),0,z.bearing+z.side*(1.1+U),2.25,z.heavy?[2.5,1.42,.51]:X,1.21*(1-U)**1.4,z.side*.81*V)}let J=new fe(Math.cos(z.bearing),0,-Math.sin(z.bearing));if(G<.6){let U=new fe().crossVectors(gt,J).normalize(),W=(1-G/.6)**1.6;if(G<.36){let Z=J.clone().multiplyScalar(z.side*.83).addScaledVector(U,.57);for(let he of[-1,1])ae(z.p,Z.clone().multiplyScalar(he),(.31+.78*Math.sqrt(G))*V,.095*(1-G),z.block?X:[2.5,2.2,1.7],2.8*(1-G/.36))}if(z.heavy||z.block){let Z=V*(.19+1.07*Math.sqrt(G));for(let he of[-1,1])H(Se=>{let ze=he*(Se*2.17+.45)+G*2.2,Ie=J.clone().multiplyScalar(Math.cos(ze)).addScaledVector(U,Math.sin(ze));return[z.p.clone().addScaledVector(Ie,Z),z.p.clone().addScaledVector(Ie,Z-.11*Math.sin(Se*Math.PI)),Math.sin(Se*Math.PI)]},z.block?X:A,1.77*W,16)}for(let Z=0;Z<2;Z++)H(he=>{let Se=he*6.283,ze=z.side*.82,Ie=V*(.06+Math.sqrt(G)*.76)*(Z?.64:1),tt=J.clone().multiplyScalar(Math.cos(Se)*Ie).addScaledVector(U,Math.sin(Se)*Ie*(z.block?1:.65));return[z.p.clone().add(tt),z.p.clone().addScaledVector(tt,Z?.39:.86),z.block?1:.61+.37*Math.cos(Se*2+ze)]},Z?A:X,W*(Z?.72:1.63),24)}if(G<.52)for(let U of[-1,1]){let W=J.clone().multiplyScalar(U*.88).setY(z.side*(U===1?.57:.96)).normalize();ae(z.p,W,V*(U===1?1.94:1.06)*Math.sin(Math.PI*Math.sqrt(G/.52)),U===1?.13:.076,U===1?X:A,5*(1-G/.52))}for(let U=0;U<(z.heavy?15:8);U++){let W=2.39996*U+G*.34,Z=J.clone().multiplyScalar(Math.cos(W)).setY(Math.sin(W)*.85+.25).addScaledVector(Ia(z.bearing),Math.cos(U*1.94)*.58),he=z.p.clone().addScaledVector(Z,(.17+1.48*G*(1.42-.63*G))*(.7+.39*Math.cos(U*3.22))*V);he.y-=G*G*.61,Z.y-=G*.6,ae(he,Z,.038+.44*(1-G)**2,.019+.028*(1-G),z.block||U%4===0?X:A,4*(1-G)**1.35)}}for(let N of Vn)if(!(N.age<0||N.age>1.78))for(let z=0;z<21;z++){let G=(N.age-.014*z)/(1+.46*Math.abs(Math.cos(z*3.7)));if(G<=0||G>=1)continue;let V=N.height*(.37+.51*(z*.618%1)),J=N.age,U=Ia(N.dir+Math.sin(z*4.21)*.83),W=N.p.clone().addScaledVector(U,V*(.12+G*.67));W.y=kt(N.p.y+V,ot(W.x,W.z),G*G),W.x+=.23*Math.sin(J*5+z),U.y=Math.sin(z+8*J),ae(W,U,.105,.058,z%3?[.24,.39,.067]:[.46,.29,.084],1-G*G)}for(let N of _n)H(z=>{let G=N.p.clone().addScaledVector(N.dir,-z*1.95);return[G,G.clone().add(new fe(0,.126,.04)),1-z]},I,4,8);if(Wt<0){for(let N of Ko)if(N.distanceTo(O)<36)for(let z=0;z<3;z++)j(N,1.7+z*.12,.137,.12+.045*z,Ve,6.284,A,.6+.32*Math.sin(Ve*3+z));for(let[N,z]of dr.entries())!fr.has(N)&&z.distanceTo(O)<16&&j(z,.19,.085,1.53+.08*Math.sin(Ve*2),Ve*3,4.7,A,1.32,.21)}for(;yn.length&&Ve-yn[0].start>.73;)yn.shift();for(let{x:N,z,power:G,type:V,start:J,axis:U}of yn){let W=Ve-J,Z=V==="foot",he=V==="strike",Se=V==="land",ze=Math.sqrt(G),Ie=N*3.71+z*1.18+J*19.6,tt=(Z?.32:he?.55:.46)*ze,Ut=W/tt;if(Ut>=1||W<0)continue;let nn=[.64,.87,.97],da=.54+.45*Math.sin(Math.PI*Ut),si=U+(Z?Math.PI:he?.12:0),Rr=Se?Math.PI:he?1.55:1.24;for(let rn of[-1,1])H(Ye=>{let De=si+rn*(.12+Rr*Ye),qt=Math.sin(De*9.5+Ie)*.22+.67+.14*Math.sin(De*23+Ie),_t=.065+W*(Z?1.03:2.24)*(.59+.61*qt),at=4*Ut*(1-Ut)*qt*(Z?.155:he?.43:.36)*G,oa=N+_t*Math.sin(De),Xt=z+_t*Math.cos(De)+W*.17;return[[oa,-3.344+at,Xt],[oa-.11*Math.sin(De),-3.352+at*.46,Xt-.11*Math.cos(De)],Math.sin(Math.PI*Ye)*je.smoothstep(qt,.41,.81)]},nn,da*(1-Ut)*.93,Z?12:28);for(let rn=0;rn<(Z?10:he?33:21);rn++){let Ye=Ie+2.39996*rn,De=si+Math.sin(Ye)*Rr+.23*Math.cos(rn*5.8),qt=tt*(.79+.19*Math.cos(5.23*Ye));if(W>qt)continue;let _t=(Z?1.45:2.88)*(.69+.32*Math.sin(Ye*3.7)),at=Math.sin(De)*_t,oa=Math.cos(De)*_t+.18,Xt=new fe(N+W*at,-3.33+W*(qt-W)*7.8,z+W*oa);ae(Xt,new fe(at,7.8*(qt-2*W),oa).normalize(),.045+.055*Math.abs(1-2*W/qt),.014+.014*Math.abs(Math.cos(Ye)),nn,(1-Ut)*2.9)}}if(!p)return;c.writeBuffer(Lh,0,va,0,p);let xe=i.beginRenderPass({colorAttachments:[{view:Tn(La),loadOp:"load",storeOp:"store"}],depthStencilAttachment:{view:Tn(mn),depthLoadOp:"load",depthStoreOp:"store"}});xe.setPipeline(Fh),xe.setBindGroup(0,Gf),xe.setVertexBuffer(0,Lh),xe.draw(p/7),xe.end()}let Os=0,Lm=performance.now(),Um=0,Hf=$(qe.getBindGroupLayout(0),Hn[0]),Uh=a.createQuerySet({type:"occlusion",count:1}),Oh=a.createBuffer({size:256,usage:h.QUERY_RESOLVE|h.COPY_SRC}),Wf=Array.from({length:4},()=>a.createBuffer({size:8,usage:h.MAP_READ|h.COPY_DST})),zs=-100,Ar=!0,zh=new fe,Bh=new fe,xc=0;function qf(i){let o=Wf[At%4];if(o.mapState!=="unmapped")return;let p=i.beginRenderPass({colorAttachments:[],depthStencilAttachment:{view:Tn(mn),depthReadOnly:!0},occlusionQuerySet:Uh});p.setPipeline(qe),p.setBindGroup(0,Hf),p.beginOcclusionQuery(0),p.draw(4),p.endOcclusionQuery(),p.end(),i.resolveQuerySet(Uh,0,1,Oh,0),i.copyBufferToBuffer(Oh,0,o,0,8);let d=xc,A=At,I=Re.clone(),E=gt.clone();return()=>o.mapAsync(GPUMapMode.READ).then(()=>{d===xc&&A>zs&&(Ar=new BigUint64Array(o.getMappedRange())[0]>0n,zs=A,zh.copy(I),Bh.copy(E)),o.unmap()}).catch(()=>{Ar=!0})}function jh(i){vh(i),kf(),Va=Ha=0;let o=a.createCommandEncoder();if(Ql=Yl[ir.run(o,i)],Fl||(Pi(o,4),Fl=!0),ii&&Pi(o,1,!1,!0),o.copyTextureToTexture({texture:Oo},{texture:Wn},[n,n]),Pi(o,1),Fs&&et[55]>.01){let E=o.beginComputePass();if(E.setPipeline(rf),E.setBindGroup(0,jo),E.dispatchWorkgroups(16,8,16),E.end(),o.copyTextureToTexture({texture:vi,origin:[0,0,320]},{texture:Vl},[128,32,64]),Hl){let H=o.beginComputePass();H.setPipeline(Hl),H.setBindGroup(0,jo),H.dispatchWorkgroups(16,8,16),H.end()}}if(fc){let E=o.beginComputePass();E.setPipeline(Eo),E.setBindGroup(0,jo),E.dispatchWorkgroups(40,12,40),E.end()}At||(xc++,Ar=!0,zs=-100);let p=Za.setFromProjectionMatrix(ya,wa).intersectsBox(Tf)&&wh(wr,!1),d=p&&(Ar||At-zs>6||Re.x>16||zh.distanceToSquared(Re)>.85||Bh.dot(gt)<.9997);je.smoothstep(bn,.018,.744)>.01&&Bl(o,3),hc=d&&wh(jt,!0),hc&&Bl(o,2),Pi(o,0);let A=p&&Re.x<17&&(At%4===0||!Ar)?qf(o):null;if(d){let E=[wr.x,wr.y,0];o.copyTextureToTexture({texture:La,origin:E},{texture:ss,origin:E},[wr.w,wr.h]),o.copyTextureToTexture({texture:mn},{texture:rs},[st,nt]),Pi(o,0,!0)}la.noFX||(Bf(o),Vf(o,i));function I(E,H,...j){let oe=o.beginRenderPass({colorAttachments:j.map(X=>gc(X))});oe.setPipeline(E),oe.setBindGroup(0,H),oe.draw(3),E===pi&&Tt>.012&&(oe.setPipeline(Yr),oe.draw(4,Math.ceil((t?5600:17200)*Tt))),E===Jr&&(oe.setPipeline(jn),oe.draw(4,bs.length)),oe.end()}I(mi,Vo,ls,hs),I(na,Vo,os),I(Jr,Zl,cs),I(pi,$l[Os],S.getCurrentTexture(),ds[1-Os]),Os=1-Os,c.submit([o.finish()]),A?.(),At++,Hd={alertSeen:Ai,cone:Qo[0].ranges[12],ripples:xn.filter(E=>Ve-E[2]<.6&&E[3]>0).length,edict:dt[4].order?.targets.length||0,felled:Vn.filter(E=>E.age>=0).length,treeCount:Vn.length,marks:xn.filter(E=>Ve-E[2]<.85&&E[3]<0).length,cameraLength:gn,showRiver:d,mirrorNeeded:hc,parries:ac,bag:[...xt.bag],doors:Kn.map(E=>E.f),sounds:u.ready(),clip:Ae,action:ie,charge:ni,cool:Array.from(Ra),fx:an.length,attack:Fe,gpu:e.info?.architecture,vendor:e.info?.vendor,W:bi.width,H:bi.height,hp:Oa,enemy:dt.map(E=>E.hp),drawCount:Va,faces:Ha,eye:Re.toArray(),hero:O.toArray(),view:Wt,frame:At}}function Gh(){xt.draw(),ja("hud").classList.toggle("modal",!!xt.page||!!Qa)}mr(ta.has("view")?Number(ta.get("view")):-1),!ta.has("test")&&!ta.has("play")&&!ta.has("view")&&As("hall");async function Vh(i){let o=Da("#quality");i&&!t&&(o.hidden=!1),await Nt.finish((p,d)=>_e(p,d,!0),i),t||(ts=Pl(),Lo=Nl(0),ki.set(5,5,5)),o.hidden=!0}ta.has("test")||ta.has("play")||ta.has("view")?await Vh(!1):Vh(!0).catch(()=>{Da("#quality").textContent="\u9AD8\u6E05\u6750\u8D28\u8F7D\u5165\u4E2D\u65AD \xB7 \u5F53\u524D\u53EF\u7EE7\u7EED\u6E38\u73A9"}),window.probe={...ta.has("test")?{hurt:Ts}:{},logbook:xt,climate:It,command:As,getState:()=>({elapsed:Qn,hp:Oa,observer:Qa,heading:Et,hold:Ba,yaw:ia,move:ca,clock:Jn,wind:ms,rain:Tt,standing:bn,air:Bt,near:Zt}),choose:mr,frameDraw:jh,done:()=>c.onSubmittedWorkDone(),stats:()=>Hd,travel:cr,simulate:vh,act:yr,hero:O,canvas:bi},Da("#intro").hidden=!0,ja("hud").hidden=ta.has("test");let Er=performance.now(),yc=0;document.addEventListener("visibilitychange",()=>{vs(),xt.resetPointers(),Er=performance.now()});function Tr(i){if(wo)return;if(document.hidden){Er=i,requestAnimationFrame(Tr);return}if(ma||xt.page&&!["hall","env"].includes(xt.page)){Er=i,ei=0,Gh(),requestAnimationFrame(Tr);return}if(yc>=(t?2:3)){requestAnimationFrame(Tr);return}(!ei||i-ei>1600)&&(ei=i,Ss=0),i-ei>=600&&(mh=Math.round(Ss*1e3/(i-ei)),Ss=0,ei=i),Ss++,yc++;let o=Ot((i-Er)*.001,.001,.083);Er=i,jh(o),c.onSubmittedWorkDone().then(()=>yc--),Gh(),requestAnimationFrame(Tr)}ta.has("test")||requestAnimationFrame(Tr)}Cm().catch(So);window.addEventListener("error",u=>So(u.message));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

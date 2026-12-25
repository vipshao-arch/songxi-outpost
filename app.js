function Zh(u,e){let t=e.length/64,a=new Int32Array(t*16),i=new Uint8Array(a.buffer);if(!Number.isInteger(t))throw Error("\u5B9E\u4F8B\u8868\u957F\u5EA6\u4E0D\u6B63\u786E");for(let s=0;s<64;s++)for(let c=0,h=s;c<t;c++,h+=64)i[h]=e[s*t+c];let r=new Array(t);for(let s=0;s<t;s++){let c=s*16,h=u.instanceTypes[a[c]],l=new Array(18);l[0]=h[0],l[1]=h[1].slice(),l[2]=h[2];for(let p=1;p<=15;p++)l[p+2]=a[c+p]*1/1e6;r[s]=l}return delete u.instanceTypes,u.scene=r,u}function Ws(u,e=1,t=!0){let a=new Uint16Array(u.length/2),i=a.length/e;for(let r=0;r<e;r++){let s=r*2*i,c=s+i,h=0;for(let l=0,p=r;l<i;l++,p+=e){let M=u[s+l]|u[c+l]<<8;a[p]=h=t?h+M&65535:M}}return new Uint8Array(a.buffer)}function Qh(u,e){let t=e.clips[0][2],a=(u.length-t)/10,i=e.n*10,r=u.slice(t);for(let s=0;s<10;s++)for(let c=0,h=t+s;c<a;c++,h+=10)u[h]=r[s*a+c];for(let s=t+i;s<u.length;s+=10){for(let c=s;c<s+6;c+=2){let h=u[c]+u[c-i];u[c]=h,u[c+1]+=u[c-i+1]+(h>>8)}for(let c=s+6;c<s+10;c++)u[c]+=u[c-i]}return u}function $h(u){let e=u.length/8,t=new Uint16Array(e*4);for(let a=0;a<4;a++){let i=0;for(let r=0,s=a;r<e;r++,s+=4)i=i+u[2*a*e+r]+(u[(2*a+1)*e+r]<<8)&65535,t[s]=i}return new Uint8Array(t.buffer)}var Oi={core:{c089b47adfda48044:[1501412,{"gust.bin":[0,10391688]}],c8877f74c2dd4dcb9:[493466,{"pose.bin":[0,71580],"rig.bin":[71580,1128716]}],c0d93823de125ae17:[28122,{"understory.bin":[0,77756]}],ceacd79a23da2beb8:[207180,{bronze:[0,207174]}],c36c2d2281462a008:[1939359,{"guard3.bin":[0,3702512]}],ca131e63f16271594:[2100265,{"guard4.bin":[0,4001628],"guards.json":[4001628,1114]}],c5123eae7ec48a2d6:[4801307,{"transport.bin":[0,12648400]}],c8684a67f1d36676b:[3101816,{"arms2.bin":[0,87380],"arms3.bin":[87380,43692],"arms4.bin":[131072,21844],"banks.bin":[152916,1737488],"body2.bin":[1890404,349524],"body3.bin":[2239928,349524],"body4.bin":[2589452,349524],"colliders.json":[2938976,25432],"field.bin":[2964408,3145728]}],c39b22fbd06196caa:[1571052,{"ground.bin":[0,2045682],"guard2.bin":[2045682,2378208]}]},desktop:{dc9f5422787c274ca:[2078323,{"focus.bin":[0,11854035]}],d0ed53da5595617c7:[2885306,{"tiers.bin":[0,6724176]}],d7d6d76fd14279d11:[13896615,{"g0.bin":[0,23285043]}],dd782a7656dd03345:[11608133,{"g1.bin":[0,23471243]}],d4ece8a79161939e4:[10344355,{"g2.bin":[0,22468433]}],d18c8ecc7912f43b5:[9725765,{"g3.bin":[0,23004476]}],df99c6d724b4c97b0:[10041683,{"g4.bin":[0,23971441]}],dea3afb506d3c8070:[10642975,{"g5.bin":[0,23944298]}],ddff360ab6a69cac7:[3779424,{0:[3782429,349552],1:[4131981,174776],2:[4306757,174776],3:[4481533,174776],4:[4656309,349552],5:[5005861,349552],6:[5355413,174776],7:[5530189,349552],9:[5879741,174776],"g6.bin":[0,3782429]}],d767cfbe6ef9c89ad:[4536617,{10:[0,349552],12:[349552,349552],13:[699104,174776],14:[873880,349552],16:[1223432,349552],17:[1572984,174776],18:[1747760,174776],19:[1922536,349552],21:[2272088,349552],23:[2621640,349552],24:[2971192,174776],26:[3145968,349552],27:[3495520,174776],29:[3670296,349552],30:[4019848,174776],31:[4194624,174776],32:[4369400,174776],33:[4544176,174776],34:[4718952,349552],35:[5068504,349552],36:[5418056,174776],37:[5592832,349552],38:[5942384,174776]}],d6e11a92f0465fa50:[4751095,{39:[0,174776],40:[174776,349552],41:[524328,174776],42:[699104,174776],43:[873880,349552],44:[1223432,174776],45:[1398208,174776],46:[1572984,349552],47:[1922536,349552],48:[2272088,174776],49:[2446864,349552],50:[2796416,174776],51:[2971192,174776],52:[3145968,349552],53:[3495520,349552],54:[3845072,174776],57:[4019848,349552],58:[4369400,349552],59:[4718952,174776],60:[4893728,174776],61:[5068504,349552],62:[5418056,174776],63:[5592832,174776],64:[5767608,349552]}],db09ce92f819ca8fa:[4742505,{65:[0,174776],66:[174776,174776],67:[349552,349552],68:[699104,174776],69:[873880,174776],70:[1048656,349552],71:[1398208,174776],72:[1572984,174776],73:[1747760,349552],74:[2097312,174776],75:[2272088,174776],76:[2446864,349552],77:[2796416,174776],78:[2971192,174776],79:[3145968,349552],80:[3495520,174776],81:[3670296,174776],83:[3845072,174776],84:[4019848,174776],85:[4194624,349552],86:[4544176,174776],87:[4718952,174776],89:[4893728,174776],90:[5068504,349552],91:[5418056,174776],92:[5592832,174776],93:[5767608,349552]}],d7b96a90520983c7d:[4861666,{94:[0,174776],95:[174776,349552],96:[524328,174776],97:[699104,349552],98:[1048656,174776],99:[1223432,174776],100:[1398208,349552],101:[1747760,174776],102:[1922536,174776],103:[2097312,349552],104:[2446864,174776],105:[2621640,174776],106:[2796416,349552],107:[3145968,174776],108:[3320744,174776],109:[3495520,174776],110:[3670296,349552],111:[4019848,174776],112:[4194624,174776],113:[4369400,349552],114:[4718952,174776],115:[4893728,174776],116:[5068504,349552],117:[5418056,174776],118:[5592832,174776],119:[5767608,349552]}],d51f46304867487dc:[4672603,{120:[0,174776],121:[174776,174776],122:[349552,349552],123:[699104,174776],124:[873880,174776],125:[1048656,349552],126:[1398208,174776],127:[1572984,174776],128:[1747760,349552],129:[2097312,174776],130:[2272088,174776],131:[2446864,349552],132:[2796416,174776],133:[2971192,174776],134:[3145968,349552],135:[3495520,174776],136:[3670296,174776],137:[3845072,349552],138:[4194624,174776],139:[4369400,174776],140:[4544176,349552],141:[4893728,174776],142:[5068504,174776],143:[5243280,349552],144:[5592832,174776],145:[5767608,174776]}],d8c524d79541aeb60:[4861355,{146:[0,349552],147:[349552,174776],148:[524328,174776],149:[699104,349552],150:[1048656,174776],151:[1223432,174776],152:[1398208,349552],153:[1747760,174776],154:[1922536,174776],155:[2097312,349552],156:[2446864,174776],157:[2621640,174776],158:[2796416,349552],159:[3145968,174776],160:[3320744,174776],161:[3495520,349552],162:[3845072,174776],163:[4019848,1398100],164:[5417948,174776],165:[5592724,174776],166:[5767500,349552]}],d24ad7c008dd723b7:[338505,{167:[0,174776],168:[174776,174776],169:[349552,174776],170:[524328,43704]}],de5d17022f082de50:[978495,{placements:[0,1702272],"valley.json":[1702272,286658],"focus.json":[1988930,5224],"tiers.json":[1994154,13573]}],d096e950cd0350d5f:[1988740,{"mirror.bin":[0,3452764],"mirror.json":[3452764,16942]}]},lite:{l1bb14dd115e17577:[6176114,{1:[0,190950],2:[190950,144896],3:[335846,29334],4:[365180,267220],5:[632400,334782],6:[967182,169856],7:[1137038,242892],9:[1379930,28848],10:[1408778,87818],12:[1496596,283574],13:[1780170,90256],14:[1870426,184982],16:[2055408,241568],17:[2296976,30416],18:[2327392,212658],19:[2540050,166766],21:[2706816,37950],23:[2744766,32812],24:[2777578,44524],26:[2822102,69534],27:[2891636,60558],29:[2952194,26222],30:[2978416,26972],31:[3005388,24414],32:[3029802,174968],33:[3204770,27108],34:[3231878,35978],35:[3267856,54406],36:[3322262,43266],37:[3365528,20606],38:[3386134,19290],39:[3405424,71800],40:[3477224,26708],41:[3503932,15612],42:[3519544,106464],43:[3626008,40898],44:[3666906,27018],45:[3693924,163218],46:[3857142,52002],47:[3909144,87346],48:[3996490,139528],49:[4136018,48598],50:[4184616,39578],51:[4224194,43212],52:[4267406,90488],53:[4357894,10780],54:[4368674,16308],57:[4384982,125992],58:[4510974,26428],59:[4537402,24812],60:[4562214,138936],61:[4701150,6380],62:[4707530,20124],63:[4727654,157868],64:[4885522,49960],65:[4935482,39872],66:[4975354,141728],67:[5117082,50846],68:[5167928,33512],69:[5201440,86370],70:[5287810,37988],71:[5325798,26504],72:[5352302,107362],73:[5459664,47690],74:[5507354,18230],75:[5525584,114962],76:[5640546,49472],77:[5690018,33058],78:[5723076,100732],79:[5823808,35896],80:[5859704,26798],81:[5886502,179992],83:[6066494,37266],84:[6103760,76114]}],lc3c307a25d0ce7a9:[6187755,{85:[0,31408],86:[31408,18234],87:[49642,167480],89:[217122,120078],90:[337200,50514],91:[387714,38970],92:[426684,104668],93:[531352,42652],94:[574004,24152],95:[598156,77314],96:[675470,64224],97:[739694,34044],98:[773738,29800],99:[803538,175670],100:[979208,53734],101:[1032942,35498],102:[1068440,122218],103:[1190658,48170],104:[1238828,26430],105:[1265258,163116],106:[1428374,30334],107:[1458708,32438],108:[1491146,24722],109:[1515868,143870],110:[1659738,53578],111:[1713316,41390],112:[1754706,116320],113:[1871026,19540],114:[1890566,57918],115:[1948484,128594],116:[2077078,53584],117:[2130662,42142],118:[2172804,118546],119:[2291350,38958],120:[2330308,18622],121:[2348930,123084],122:[2472014,49626],123:[2521640,35630],124:[2557270,136150],125:[2693420,42288],126:[2735708,30700],127:[2766408,124026],128:[2890434,46458],129:[2936892,31076],130:[2967968,120960],131:[3088928,15404],132:[3104332,32672],133:[3137004,161846],134:[3298850,58236],135:[3357086,44588],136:[3401674,154934],137:[3556608,58934],138:[3615542,13618],139:[3629160,159932],140:[3789092,42210],141:[3831302,32816],142:[3864118,94186],143:[3958304,26944],144:[3985248,28620],145:[4013868,109100],146:[4122968,42614],147:[4165582,31506],148:[4197088,75242],149:[4272330,40914],150:[4313244,15124],151:[4328368,155470],152:[4483838,26794],153:[4510632,35508],154:[4546140,83696],155:[4629836,30460],156:[4660296,38506],157:[4698802,112074],158:[4810876,30512],159:[4841388,49816],160:[4891204,134344],161:[5025548,36274],162:[5061822,26782],163:[5088604,788718],164:[5877322,16746],165:[5894068,106808],166:[6000876,15750],167:[6016626,21276],168:[6037902,95158],169:[6133060,49404],170:[6182464,5900]}],l77d03c0eb1253a75:[67543,{bannerv:[0,123800],banneri:[123800,65045],"banner.json":[188845,285]}],l1db34e56827df08f:[1141809,{0:[0,168242],"lite.json":[168242,292231],placements:[460473,1702272]}],ld1c9f4173ae9140d:[3419408,{"l0.bin":[0,4305005]}],l8a5a0b35c404beb7:[2673010,{"l1.bin":[0,4270419]}],lcdba4f933909838b:[3250702,{"l2.bin":[0,4328218]}],l79ef7bfb74e7e738:[3122774,{"l3.bin":[0,4210946]}],l5b314e9eab5cfd81:[3087195,{"l4.bin":[0,4224114]}],lbd6de435241794aa:[2621651,{"l5.bin":[0,4209141]}],l7e6c135d0cba85bd:[3444770,{"l6.bin":[0,5106788]}],l716910c338789655:[1690338,{"l7.bin":[0,3345946]}]},upgrade:{ue1e1a4fae96678ef:[21293040,{0:[0,22020096]}],u73234acabab8ab4e:[3749096,{1:[0,2621440],2:[2621440,2621440],3:[5242880,524288]}],ucbef3f87931a5914:[5134662,{4:[0,5242880]}],u896f0ecba4699fa6:[5183268,{5:[0,5242880]}],ube7ddd90ca4fb14b:[1753006,{6:[0,2621440]}],uaa1958c3dd4efe1b:[21289340,{7:[0,22020096]}],u1208b7bf1a190c47:[1575047,{9:[0,2621440]}],u7464e3995279d50b:[19549511,{10:[0,22020096]}],ue4e2325ca9adf2bb:[5113807,{12:[0,5242880]}],uf38f0bbcc1eb0c30:[1544405,{13:[0,2621440]}],ue1045af1e1678eba:[4931447,{14:[0,5242880]}],ud9f8672db81cc0c7:[5454483,{16:[0,5242880],17:[5242880,524288]}],uace48fc40a4c6d56:[1811928,{18:[0,2621440]}],u1515861c1277ff78:[5137802,{19:[0,5242880]}],uc49eade53c0345c2:[4754254,{21:[0,5242880]}],ua20940f812432fea:[1277544,{23:[0,1048576],24:[1048576,524288]}],uf2fd9d4cd9bd91cf:[2920748,{26:[0,5242880]}],u51d95bae248fe994:[1288122,{27:[0,2621440],29:[2621440,1048576],30:[3670016,524288],31:[4194304,524288]}],u5cf95e6d11c48b2d:[2194853,{32:[0,2621440],33:[2621440,524288]}],ucd4b31ec5c5f3707:[4784928,{34:[0,5242880]}],ucc29208228c35aa9:[2177618,{35:[0,5242880]}],uc255cfc595c7f765:[562211,{36:[0,11010048]}],u01e917fdf8e9a906:[2766324,{37:[0,5242880],38:[5242880,524288]}],uecdd8ed62f4b0a71:[1862802,{39:[0,2621440],40:[2621440,1048576],41:[3670016,524288]}],u3aa1a83375e42c3e:[1304021,{42:[0,2621440]}],ucf2e093245492c6d:[4088624,{43:[0,5242880],44:[5242880,524288]}],u362cf260ebe23899:[1729317,{45:[0,2621440]}],u3b16ce665eb2d72a:[4871630,{46:[0,5242880]}],u00d70fe290b096bb:[1856090,{47:[0,5242880]}],u49f2b17d9fa8c33c:[2479098,{48:[0,2621440],49:[2621440,1048576],50:[3670016,524288],51:[4194304,524288]}],u9bf1e1646487345f:[4698181,{52:[0,5242880]}],uf4893a3e32110ae0:[4819043,{53:[0,5242880]}],u514e7695057c45d8:[1646977,{54:[0,2621440]}],u1a7456ab5656b3c9:[4865973,{57:[0,5242880]}],u6d0c1b0fe6b11132:[5084417,{58:[0,5242880],59:[5242880,524288]}],u9b12bea8b3937cdb:[1640967,{60:[0,2621440]}],u6ef1eed22e39b43f:[4614393,{61:[0,5242880],62:[5242880,524288]}],ua3622f3e2a81017c:[1593035,{63:[0,2621440]}],uc991b9bacc53afea:[4925243,{64:[0,5242880],65:[5242880,524288]}],uf9096fa8e61b3e01:[1611526,{66:[0,2621440]}],u90f18f5dbf8e0f21:[5201216,{67:[0,5242880],68:[5242880,524288]}],u0c42bed13f49ef23:[1794519,{69:[0,2621440],70:[2621440,1048576],71:[3670016,524288]}],ud796ba23976592f0:[16e5,{72:[0,2621440]}],u20c19c6671b8408c:[5170555,{73:[0,5242880],74:[5242880,524288]}],ucde8755aafed7194:[1548385,{75:[0,2621440]}],ubd49bf81b266578a:[5152839,{76:[0,5242880],77:[5242880,524288]}],u92437dc63dddcce4:[1764353,{78:[0,2621440],79:[2621440,1048576],80:[3670016,524288]}],uaeab63884bd90160:[2853431,{81:[0,2621440],83:[2621440,524288],84:[3145728,2621440]}],u913bffc49334d96b:[3567683,{85:[0,1048576],86:[1048576,524288],87:[1572864,2621440]}],ua62b969a6b1f8d61:[2946624,{89:[0,2621440],90:[2621440,1048576],91:[3670016,524288]}],uec217818d50fd7a5:[1283405,{92:[0,2621440]}],u1751116d991a2211:[4270864,{93:[0,5242880],94:[5242880,524288]}],uaf26bd1e58a5763c:[1995294,{95:[0,5242880]}],u988f3e2f732948fe:[1553210,{96:[0,2621440],97:[2621440,1048576],98:[3670016,524288]}],u5707caa4720169d2:[1807201,{99:[0,2621440]}],u16c3d0aa5cc095ce:[5372987,{100:[0,5242880],101:[5242880,524288]}],u6fdb816e559ef38e:[1619639,{102:[0,2621440]}],u80e71e4737cee6bf:[5273505,{103:[0,5242880],104:[5242880,524288]}],u9ecf31f975d57851:[1783117,{105:[0,2621440]}],u74361cfc9776d688:[5192670,{106:[0,5242880],107:[5242880,524288]}],u743bb6bcc490e9fa:[3264508,{108:[0,524288],109:[524288,2621440],110:[3145728,1048576],111:[4194304,524288]}],u651e98198e1c1ef7:[2720573,{112:[0,2621440],113:[2621440,1048576],114:[3670016,524288]}],uafeec3ff424678be:[2954798,{115:[0,2621440],116:[2621440,1048576],117:[3670016,524288]}],ueeb46045848bf9ad:[1299465,{118:[0,2621440]}],uc04b19cca6d48070:[4247483,{119:[0,5242880],120:[5242880,524288]}],ufd4dbd0d64e10d79:[2802249,{121:[0,2621440],122:[2621440,1048576],123:[3670016,524288]}],u96ab0adcd560d510:[1659227,{124:[0,2621440]}],u0eb82f570f71c69b:[5069375,{125:[0,5242880],126:[5242880,524288]}],u5058d78e00b0f08e:[1682085,{127:[0,2621440]}],ud4d2de10f8a0764b:[4879672,{128:[0,5242880]}],u753dec1f79db6f2f:[2790474,{129:[0,2621440],130:[2621440,2621440]}],u59e77b061c6008b7:[3731069,{131:[0,1048576],132:[1048576,524288],133:[1572864,2621440],134:[4194304,1048576],135:[5242880,524288]}],ub0908348107636b6:[1719702,{136:[0,2621440]}],u49fd115f3c286da6:[5347964,{137:[0,5242880],138:[5242880,524288]}],u753269a386bf8a5a:[1726476,{139:[0,2621440]}],u5fe1b7b17ea8ce61:[5194556,{140:[0,5242880],141:[5242880,524288]}],u6983667c195ac17c:[2456675,{142:[0,2621440],143:[2621440,1048576],144:[3670016,524288]}],u91663844478d5813:[1899233,{145:[0,2621440],146:[2621440,1048576],147:[3670016,524288]}],u9b695a92c8fb61ab:[1437180,{148:[0,2621440]}],u08c78b96ef31ffc8:[5168780,{149:[0,5242880],150:[5242880,524288]}],ua4346e62bfdd0c0e:[1710837,{151:[0,2621440]}],u81c88f717ba31cc0:[5029100,{152:[0,5242880],153:[5242880,524288]}],ubf4c12f2ca8b90f2:[1264548,{154:[0,2621440]}],ub68539aeb5ee58b3:[4161989,{155:[0,5242880],156:[5242880,524288]}],u8bae236c25136727:[2809338,{157:[0,2621440],158:[2621440,1048576],159:[3670016,524288]}],ua1c94b47df13d7b5:[1728331,{160:[0,2621440]}],ua1e7b8792e53a260:[4774857,{161:[0,5242880]}],u1380ffa844cbbd68:[3291692,{162:[0,2621440],164:[2621440,524288],165:[3145728,2621440]}],u0c824d8acfce57a9:[913121,{166:[0,1048576],167:[1048576,524288]}]},distance:{rf9fed2bb8d35d784:[1897967,{111:[0,29876],119:[29876,548498],137:[578374,81641],142:[660015,69139],148:[729154,39820],150:[768974,22976],151:[791950,65411],218:[857361,25422],254:[882783,26326],295:[909109,29590],301:[938699,25997],305:[964696,26764],312:[991460,163692],341:[1155152,163218],351:[1318370,27677],422:[1346047,27722],472:[1373769,25382],488:[1399151,1066166],513:[2465317,33428],522:[2498745,26066],544:[2524811,107479],550:[2632290,180529]}],r02a87ac2e75740dc:[2136018,{42:[0,199767],82:[199767,51803],116:[251570,25548],157:[277118,25186],167:[302304,35055],188:[337359,130436],199:[467795,291676],206:[759471,164607],232:[924078,164864],236:[1088942,34264],251:[1123206,24537],253:[1147743,31836],267:[1179579,64967],277:[1244546,25957],279:[1270503,547250],306:[1817753,29551],314:[1847304,25337],350:[1872641,69305],372:[1941946,27555],378:[1969501,26311],393:[1995812,35981],401:[2031793,568907],413:[2600700,24862],414:[2625562,49819],423:[2675381,25782],439:[2701163,30135],456:[2731298,32251],502:[2763549,62930],508:[2826479,25593],511:[2852072,31965],517:[2884037,45615]}],r0d83f4b99e791dac:[2399285,{102:[0,152418],123:[152418,147985],231:[300403,23164],260:[323567,454420],276:[777987,151436],287:[929423,160930],290:[1090353,38312],322:[1128665,34228],323:[1162893,631658],327:[1794551,39545],338:[1834096,153330],344:[1987426,37390],345:[2024816,53124],377:[2077940,24147],426:[2102087,200133],438:[2302220,1063416],468:[3365636,36684],477:[3402320,83789],504:[3486109,165644],505:[3651753,40240],507:[3691993,49903],539:[3741896,18731],545:[3760627,25079]}],r4a3f0f9dd73e0ceb:[2154720,{43:[0,49282],64:[49282,53505],117:[102787,727991],124:[830778,24567],154:[855345,60722],162:[916067,87353],208:[1003420,138044],240:[1141464,65876],242:[1207340,25832],269:[1233172,38377],270:[1271549,69108],271:[1340657,278142],274:[1618799,52237],324:[1671036,130742],355:[1801778,23585],370:[1825363,165227],376:[1990590,163794],385:[2154384,39853],411:[2194237,591859],435:[2786096,35757],443:[2821853,43144],449:[2864997,26901],451:[2891898,38764],467:[2930662,19932],479:[2950594,24028],489:[2974622,25307],551:[2999929,182495]}],re099feb578b876eb:[1947896,{103:[0,25492],108:[25492,25928],135:[51420,25745],186:[77165,110622],190:[187787,23979],192:[211766,34526],194:[246292,1066616],202:[1312908,81440],237:[1394348,26086],243:[1420434,34481],259:[1454915,62946],286:[1517861,33275],298:[1551136,76381],300:[1627517,164748],302:[1792265,28831],337:[1821096,21606],346:[1842702,28917],380:[1871619,31955],394:[1903574,25212],404:[1928786,62927],408:[1991713,27907],416:[2019620,200477],455:[2220097,25765],469:[2245862,27502],482:[2273364,25296],497:[2298660,35329],498:[2333989,68935],510:[2402924,29369],516:[2432293,23753],523:[2456046,25873],525:[2481919,164019],537:[2645938,25485],546:[2671423,115021],555:[2786444,29800],557:[2816244,36857]}],r1e84ab360f749c23:[2365486,{133:[0,60380],173:[60380,23524],179:[83904,165400],189:[249304,898060],257:[1147364,50873],349:[1198237,1182401],384:[2380638,278095],452:[2658733,148895],457:[2807628,148975],462:[2956603,163280],464:[3119883,138845],493:[3258728,25184],495:[3283912,24325],526:[3308237,67335]}],r5af9b044c334c4b5:[2147108,{80:[0,353902],95:[353902,25451],191:[379353,289365],211:[668718,126681],227:[795399,199970],266:[995369,158250],273:[1153619,198149],309:[1351768,203120],325:[1554888,63338],391:[1618226,52928],397:[1671154,160092],399:[1831246,19802],429:[1851048,50259],431:[1901307,50771],444:[1952078,184962],471:[2137040,579416],549:[2716456,158680]}],rf022914eed340d5e:[2078098,{70:[0,289995],275:[289995,1208793],353:[1498788,1188609],361:[2687397,159990]}],rc4cc2cf6f5fa729b:[1888350,{184:[0,160547],185:[160547,166068],193:[326615,106657],207:[433272,247679],226:[680951,159984],235:[840935,162152],238:[1003087,109404],316:[1112491,164935],319:[1277426,219849],491:[1497275,752513],494:[2249788,590324]}],rebd700fe6f51a791:[1707201,{130:[0,152228],161:[152228,161353],175:[313581,157384],182:[470965,164117],205:[635082,156300],220:[791382,161905],225:[953287,157860],244:[1111147,162371],264:[1273518,160522],317:[1434040,164627],343:[1598667,164510],364:[1763177,149789],400:[1912966,163588],424:[2076554,160262],425:[2236816,150182],466:[2386998,160384],476:[2547382,163312],509:[2710694,164756]}],ree765535d26685ad:[1652947,{112:[0,158238],132:[158238,146691],141:[304929,160874],255:[465803,162199],293:[628002,153655],320:[781657,159211],395:[940868,156897],419:[1097765,155978],430:[1253743,158356],436:[1412099,159179],465:[1571278,148702],474:[1719980,157008],484:[1876988,162887],485:[2039875,155185],492:[2195060,164856],531:[2359916,151729],533:[2511645,150606],536:[2662251,156819]}],r3c8cf24342c23f5b:[276977,{134:[0,156216],176:[156216,157519],216:[313735,157359]}]}};var _d=1;var wd=3;var jc=0,Gc=1,Vc=2,Hc=3,Wc=4,qc=5,Xc=6,Jc=7,Sd=0,Ad=1,Ed=2;var ol=1,cl=2,ll=3,hl=4,dl=5,fl=6,ul=7;var bl=300;var Td=302;var Kc=1e3,Br=1001,Yc=1002;var Rd=1006;var Id=1008;var pl=1009;var Cd=1023;var Vr=2300,ro=2301,no=2302,Zc=2303,Qc=2400,$c=2401,el=2402;var ml="",Sa="srgb",tl="srgb-linear",al="linear",io="srgb";var Ln=2e3,Aa=2001;var iu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(iu.Float16Array=Float16Array);function ru(u){return ArrayBuffer.isView(u)&&!(u instanceof DataView)}function nl(u){return document.createElementNS("http://www.w3.org/1999/xhtml",u)}var ed={},so=null;function kd(u){let e=u[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=u[1];t&&t.isStackTrace?u[0]+=" "+t.getLocation():u[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return u}function Ft(...u){u=kd(u);let e="THREE."+u.shift();if(so)so("warn",e,...u);else{let t=u[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...u)}}function Pt(...u){u=kd(u);let e="THREE."+u.shift();if(so)so("error",e,...u);else{let t=u[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...u)}}function Un(...u){let e=u.join(" ");e in ed||(ed[e]=!0,Ft(...u))}var su={[jc]:jc,[Vc]:Xc,[Wc]:Wc,[Hc]:qc,[Gc]:Gc,[Xc]:Vc,[Jc]:Jc,[qc]:Hc},Hr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let a=this._listeners;a[e]===void 0&&(a[e]=[]),a[e].indexOf(t)===-1&&a[e].push(t)}hasEventListener(e,t){let a=this._listeners;return a===void 0?!1:a[e]!==void 0&&a[e].indexOf(t)!==-1}removeEventListener(e,t){let a=this._listeners;if(a===void 0)return;let i=a[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let a=t[e.type];if(a!==void 0){e.target=this;let i=a.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],td=1234567,jr=Math.PI/180,Wr=180/Math.PI;function wo(){let u=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(qt[u&255]+qt[u>>8&255]+qt[u>>16&255]+qt[u>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[a&255]+qt[a>>8&255]+qt[a>>16&255]+qt[a>>24&255]).toLowerCase()}function Le(u,e,t){return Math.max(e,Math.min(t,u))}function gl(u,e){return(u%e+e)%e}function ou(u,e,t,a,i){return a+(u-e)*(i-a)/(t-e)}function cu(u,e,t){return u!==e?(t-u)/(e-u):0}function Gr(u,e,t){return(1-t)*u+t*e}function lu(u,e,t,a){return Gr(u,e,1-Math.exp(-t*a))}function hu(u,e=1){return e-Math.abs(gl(u,e*2)-e)}function du(u,e,t){return u<=e?0:u>=t?1:(u=(u-e)/(t-e),u*u*(3-2*u))}function fu(u,e,t){return u<=e?0:u>=t?1:(u=(u-e)/(t-e),u*u*u*(u*(u*6-15)+10))}function uu(u,e){return u+Math.floor(Math.random()*(e-u+1))}function bu(u,e){return u+Math.random()*(e-u)}function pu(u){return u*(.5-Math.random())}function mu(u){u!==void 0&&(td=u);let e=td+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gu(u){return u*jr}function xu(u){return u*Wr}function yu(u){return u>0&&Number.isInteger(u)&&2**Math.round(Math.log2(u))===u}function vu(u){return Math.pow(2,Math.ceil(Math.log2(u)))}function Pd(u){return Math.pow(2,Math.floor(Math.log2(u)))}function Mu(u,e,t,a,i){let r=Math.cos,s=Math.sin,c=r(t/2),h=s(t/2),l=r((e+a)/2),p=s((e+a)/2),M=r((e-a)/2),y=s((e-a)/2),g=r((a-e)/2),x=s((a-e)/2);switch(i){case"XYX":u.set(c*p,h*M,h*y,c*l);break;case"YZY":u.set(h*y,c*p,h*M,c*l);break;case"ZXZ":u.set(h*M,h*y,c*p,c*l);break;case"XZX":u.set(c*p,h*x,h*g,c*l);break;case"YXY":u.set(h*g,c*p,h*x,c*l);break;case"ZYZ":u.set(h*x,h*g,c*p,c*l);break;default:Ft("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Nd(u){switch(u.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _u(u,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return u;let t=Nd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(u/t,-1)}function wu(u,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return u;let t=Nd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(u*t)}var je={DEG2RAD:jr,RAD2DEG:Wr,generateUUID:wo,clamp:Le,euclideanModulo:gl,mapLinear:ou,inverseLerp:cu,lerp:Gr,damp:lu,pingpong:hu,smoothstep:du,smootherstep:fu,randInt:uu,randFloat:bu,randFloatSpread:pu,seededRandom:mu,degToRad:gu,radToDeg:xu,isPowerOfTwo:yu,ceilPowerOfTwo:vu,floorPowerOfTwo:Pd,setQuaternionFromProperEuler:Mu,normalize:wu,denormalize:_u},Vt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,a=this.y,i=e.elements;return this.x=i[0]*t+i[3]*a+i[6],this.y=i[1]*t+i[4]*a+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Le(this.x,e.x,t.x),this.y=Le(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Le(this.x,e,t),this.y=Le(this.y,e,t),this}clampLength(e,t){let a=this.length();return this.divideScalar(a||1).multiplyScalar(Le(a,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let a=this.dot(e)/t;return Math.acos(Le(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,a=this.y-e.y;return t*t+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,a){return this.x=e.x+(t.x-e.x)*a,this.y=e.y+(t.y-e.y)*a,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let a=Math.cos(t),i=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*a-s*i+e.x,this.y=r*i+s*a+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class{constructor(e=0,t=0,a=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=a,this._w=i}static slerpFlat(e,t,a,i,r,s,c){let h=a[i+0],l=a[i+1],p=a[i+2],M=a[i+3],y=r[s+0],g=r[s+1],x=r[s+2],m=r[s+3];if(M!==m||h!==y||l!==g||p!==x){let w=h*y+l*g+p*x+M*m;w<0&&(y=-y,g=-g,x=-x,m=-m,w=-w);let _=1-c;if(w<.9995){let T=Math.acos(w),k=Math.sin(T);_=Math.sin(_*T)/k,c=Math.sin(c*T)/k,h=h*_+y*c,l=l*_+g*c,p=p*_+x*c,M=M*_+m*c}else{h=h*_+y*c,l=l*_+g*c,p=p*_+x*c,M=M*_+m*c;let T=1/Math.sqrt(h*h+l*l+p*p+M*M);h*=T,l*=T,p*=T,M*=T}}e[t]=h,e[t+1]=l,e[t+2]=p,e[t+3]=M}static multiplyQuaternionsFlat(e,t,a,i,r,s){let c=a[i],h=a[i+1],l=a[i+2],p=a[i+3],M=r[s],y=r[s+1],g=r[s+2],x=r[s+3];return e[t]=c*x+p*M+h*g-l*y,e[t+1]=h*x+p*y+l*M-c*g,e[t+2]=l*x+p*g+c*y-h*M,e[t+3]=p*x-c*M-h*y-l*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,a,i){return this._x=e,this._y=t,this._z=a,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let a=e._x,i=e._y,r=e._z,s=e._order,c=Math.cos,h=Math.sin,l=c(a/2),p=c(i/2),M=c(r/2),y=h(a/2),g=h(i/2),x=h(r/2);switch(s){case"XYZ":this._x=y*p*M+l*g*x,this._y=l*g*M-y*p*x,this._z=l*p*x+y*g*M,this._w=l*p*M-y*g*x;break;case"YXZ":this._x=y*p*M+l*g*x,this._y=l*g*M-y*p*x,this._z=l*p*x-y*g*M,this._w=l*p*M+y*g*x;break;case"ZXY":this._x=y*p*M-l*g*x,this._y=l*g*M+y*p*x,this._z=l*p*x+y*g*M,this._w=l*p*M-y*g*x;break;case"ZYX":this._x=y*p*M-l*g*x,this._y=l*g*M+y*p*x,this._z=l*p*x-y*g*M,this._w=l*p*M+y*g*x;break;case"YZX":this._x=y*p*M+l*g*x,this._y=l*g*M+y*p*x,this._z=l*p*x-y*g*M,this._w=l*p*M-y*g*x;break;case"XZY":this._x=y*p*M-l*g*x,this._y=l*g*M-y*p*x,this._z=l*p*x+y*g*M,this._w=l*p*M+y*g*x;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let a=t/2,i=Math.sin(a);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,a=t[0],i=t[4],r=t[8],s=t[1],c=t[5],h=t[9],l=t[2],p=t[6],M=t[10],y=a+c+M;if(y>0){let g=.5/Math.sqrt(y+1);this._w=.25/g,this._x=(p-h)*g,this._y=(r-l)*g,this._z=(s-i)*g}else if(a>c&&a>M){let g=2*Math.sqrt(1+a-c-M);this._w=(p-h)/g,this._x=.25*g,this._y=(i+s)/g,this._z=(r+l)/g}else if(c>M){let g=2*Math.sqrt(1+c-a-M);this._w=(r-l)/g,this._x=(i+s)/g,this._y=.25*g,this._z=(h+p)/g}else{let g=2*Math.sqrt(1+M-a-c);this._w=(s-i)/g,this._x=(r+l)/g,this._y=(h+p)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let a=e.dot(t)+1;return a<1e-8?(a=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=a):(this._x=0,this._y=-e.z,this._z=e.y,this._w=a)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=a),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Le(this.dot(e),-1,1)))}rotateTowards(e,t){let a=this.angleTo(e);if(a===0)return this;let i=Math.min(1,t/a);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let a=e._x,i=e._y,r=e._z,s=e._w,c=t._x,h=t._y,l=t._z,p=t._w;return this._x=a*p+s*c+i*l-r*h,this._y=i*p+s*h+r*c-a*l,this._z=r*p+s*l+a*h-i*c,this._w=s*p-a*c-i*h-r*l,this._onChangeCallback(),this}slerp(e,t){let a=e._x,i=e._y,r=e._z,s=e._w,c=this.dot(e);c<0&&(a=-a,i=-i,r=-r,s=-s,c=-c);let h=1-t;if(c<.9995){let l=Math.acos(c),p=Math.sin(l);h=Math.sin(h*l)/p,t=Math.sin(t*l)/p,this._x=this._x*h+a*t,this._y=this._y*h+i*t,this._z=this._z*h+r*t,this._w=this._w*h+s*t,this._onChangeCallback()}else this._x=this._x*h+a*t,this._y=this._y*h+i*t,this._z=this._z*h+r*t,this._w=this._w*h+s*t,this.normalize();return this}slerpQuaternions(e,t,a){return this.copy(e).slerp(t,a)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),a=Math.random(),i=Math.sqrt(1-a),r=Math.sqrt(a);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ue=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,a=0){this.x=e,this.y=t,this.z=a}set(e,t,a){return a===void 0&&(a=this.z),this.x=e,this.y=t,this.z=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ad.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ad.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,a=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*a+r[6]*i,this.y=r[1]*t+r[4]*a+r[7]*i,this.z=r[2]*t+r[5]*a+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,a=this.y,i=this.z,r=e.elements,s=1/(r[3]*t+r[7]*a+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*a+r[8]*i+r[12])*s,this.y=(r[1]*t+r[5]*a+r[9]*i+r[13])*s,this.z=(r[2]*t+r[6]*a+r[10]*i+r[14])*s,this}applyQuaternion(e){let t=this.x,a=this.y,i=this.z,r=e.x,s=e.y,c=e.z,h=e.w,l=2*(s*i-c*a),p=2*(c*t-r*i),M=2*(r*a-s*t);return this.x=t+h*l+s*M-c*p,this.y=a+h*p+c*l-r*M,this.z=i+h*M+r*p-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,a=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*a+r[8]*i,this.y=r[1]*t+r[5]*a+r[9]*i,this.z=r[2]*t+r[6]*a+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Le(this.x,e.x,t.x),this.y=Le(this.y,e.y,t.y),this.z=Le(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Le(this.x,e,t),this.y=Le(this.y,e,t),this.z=Le(this.z,e,t),this}clampLength(e,t){let a=this.length();return this.divideScalar(a||1).multiplyScalar(Le(a,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,a){return this.x=e.x+(t.x-e.x)*a,this.y=e.y+(t.y-e.y)*a,this.z=e.z+(t.z-e.z)*a,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let a=e.x,i=e.y,r=e.z,s=t.x,c=t.y,h=t.z;return this.x=i*h-r*c,this.y=r*s-a*h,this.z=a*c-i*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let a=e.dot(this)/t;return this.copy(e).multiplyScalar(a)}projectOnPlane(e){return Ac.copy(this).projectOnVector(e),this.sub(Ac)}reflect(e){return this.sub(Ac.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let a=this.dot(e)/t;return Math.acos(Le(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,a=this.y-e.y,i=this.z-e.z;return t*t+a*a+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,a){let i=Math.sin(t)*e;return this.x=i*Math.sin(a),this.y=Math.cos(t)*e,this.z=i*Math.cos(a),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,a){return this.x=e*Math.sin(t),this.y=a,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),a=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=a,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,a=Math.sqrt(1-t*t);return this.x=a*Math.cos(e),this.y=t,this.z=a*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ac=new ue,ad=new $t,Ue=class{static{this.prototype.isMatrix3=!0}constructor(e,t,a,i,r,s,c,h,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,a,i,r,s,c,h,l)}set(e,t,a,i,r,s,c,h,l){let p=this.elements;return p[0]=e,p[1]=i,p[2]=c,p[3]=t,p[4]=r,p[5]=h,p[6]=a,p[7]=s,p[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,a=e.elements;return t[0]=a[0],t[1]=a[1],t[2]=a[2],t[3]=a[3],t[4]=a[4],t[5]=a[5],t[6]=a[6],t[7]=a[7],t[8]=a[8],this}extractBasis(e,t,a){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let a=e.elements,i=t.elements,r=this.elements,s=a[0],c=a[3],h=a[6],l=a[1],p=a[4],M=a[7],y=a[2],g=a[5],x=a[8],m=i[0],w=i[3],_=i[6],T=i[1],k=i[4],f=i[7],v=i[2],S=i[5],R=i[8];return r[0]=s*m+c*T+h*v,r[3]=s*w+c*k+h*S,r[6]=s*_+c*f+h*R,r[1]=l*m+p*T+M*v,r[4]=l*w+p*k+M*S,r[7]=l*_+p*f+M*R,r[2]=y*m+g*T+x*v,r[5]=y*w+g*k+x*S,r[8]=y*_+g*f+x*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],a=e[1],i=e[2],r=e[3],s=e[4],c=e[5],h=e[6],l=e[7],p=e[8];return t*s*p-t*c*l-a*r*p+a*c*h+i*r*l-i*s*h}invert(){let e=this.elements,t=e[0],a=e[1],i=e[2],r=e[3],s=e[4],c=e[5],h=e[6],l=e[7],p=e[8],M=p*s-c*l,y=c*h-p*r,g=l*r-s*h,x=t*M+a*y+i*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/x;return e[0]=M*m,e[1]=(i*l-p*a)*m,e[2]=(c*a-i*s)*m,e[3]=y*m,e[4]=(p*t-i*h)*m,e[5]=(i*r-c*t)*m,e[6]=g*m,e[7]=(a*h-l*t)*m,e[8]=(s*t-a*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,a,i,r,s,c){let h=Math.cos(r),l=Math.sin(r);return this.set(a*h,a*l,-a*(h*s+l*c)+s+e,-i*l,i*h,-i*(-l*s+h*c)+c+t,0,0,1),this}scale(e,t){return Un("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ec.makeScale(e,t)),this}rotate(e){return Un("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ec.makeRotation(-e)),this}translate(e,t){return Un("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ec.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),a=Math.sin(e);return this.set(t,-a,0,a,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,a=e.elements;for(let i=0;i<9;i++)if(t[i]!==a[i])return!1;return!0}fromArray(e,t=0){for(let a=0;a<9;a++)this.elements[a]=e[a+t];return this}toArray(e=[],t=0){let a=this.elements;return e[t]=a[0],e[t+1]=a[1],e[t+2]=a[2],e[t+3]=a[3],e[t+4]=a[4],e[t+5]=a[5],e[t+6]=a[6],e[t+7]=a[7],e[t+8]=a[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ec=new Ue,nd=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),id=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Su(){let u={enabled:!0,workingColorSpace:tl,spaces:{},convert:function(i,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===io&&(i.r=bn(i.r),i.g=bn(i.g),i.b=bn(i.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===io&&(i.r=Ki(i.r),i.g=Ki(i.g),i.b=Ki(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ml?al:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,s){return i.copy(this.spaces[s].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],a=[.3127,.329];return u.define({[tl]:{primaries:e,whitePoint:a,transfer:al,toXYZ:nd,fromXYZ:id,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Sa},outputColorSpaceConfig:{drawingBufferColorSpace:Sa}},[Sa]:{primaries:e,whitePoint:a,transfer:io,toXYZ:nd,fromXYZ:id,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Sa}}}),u}var wa=Su();function bn(u){return u<.04045?u*.0773993808:Math.pow(u*.9478672986+.0521327014,2.4)}function Ki(u){return u<.0031308?u*12.92:1.055*Math.pow(u,.41666)-.055}var zi,oo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let a;if(e instanceof HTMLCanvasElement)a=e;else{zi===void 0&&(zi=nl("canvas")),zi.width=e.width,zi.height=e.height;let i=zi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),a=zi}return a.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=nl("canvas");t.width=e.width,t.height=e.height;let a=t.getContext("2d");a.drawImage(e,0,0,e.width,e.height);let i=a.getImageData(0,0,e.width,e.height),r=i.data;for(let s=0;s<r.length;s++)r[s]=bn(r[s]/255)*255;return a.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let a=0;a<t.length;a++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[a]=Math.floor(bn(t[a]/255)*255):t[a]=bn(t[a]);return{data:t,width:e.width,height:e.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Au=0,co=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=wo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let a={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let s=0,c=i.length;s<c;s++)i[s].isDataTexture?r.push(Tc(i[s].image)):r.push(Tc(i[s]))}else r=Tc(i);a.url=r}return t||(e.images[this.uuid]=a),a}};function Tc(u){return typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&u instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&u instanceof ImageBitmap?oo.getDataURL(u):u.data?{data:Array.from(u.data),width:u.width,height:u.height,type:u.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var Eu=0,Rc=new ue,Yi=class u extends Hr{constructor(e=u.DEFAULT_IMAGE,t=u.DEFAULT_MAPPING,a=Br,i=Br,r=Rd,s=Id,c=Cd,h=pl,l=u.DEFAULT_ANISOTROPY,p=ml){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=wo(),this.name="",this.source=new co(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=a,this.wrapT=i,this.magFilter=r,this.minFilter=s,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=h,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rc).x}get height(){return this.source.getSize(Rc).y}get depth(){return this.source.getSize(Rc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let a=e[t];if(a===void 0){Ft(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ft(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&a&&i.isVector2&&a.isVector2||i&&a&&i.isVector3&&a.isVector3||i&&a&&i.isMatrix3&&a.isMatrix3?i.copy(a):this[t]=a}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),t||(e.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kc:e.x=e.x-Math.floor(e.x);break;case Br:e.x=e.x<0?0:1;break;case Yc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kc:e.y=e.y-Math.floor(e.y);break;case Br:e.y=e.y<0?0:1;break;case Yc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yi.DEFAULT_IMAGE=null;Yi.DEFAULT_MAPPING=bl;Yi.DEFAULT_ANISOTROPY=1;var Zi=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,a=0,i=1){this.x=e,this.y=t,this.z=a,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,a,i){return this.x=e,this.y=t,this.z=a,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,a=this.y,i=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*a+s[8]*i+s[12]*r,this.y=s[1]*t+s[5]*a+s[9]*i+s[13]*r,this.z=s[2]*t+s[6]*a+s[10]*i+s[14]*r,this.w=s[3]*t+s[7]*a+s[11]*i+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Le(e.w,-1,1);this.w=2*Math.acos(t);let a=Math.sqrt(1-t*t);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/a,this.y=e.y/a,this.z=e.z/a),this}setAxisAngleFromRotationMatrix(e){let t,a,i,r,h=e.elements,l=h[0],p=h[4],M=h[8],y=h[1],g=h[5],x=h[9],m=h[2],w=h[6],_=h[10];if(Math.abs(p-y)<.01&&Math.abs(M-m)<.01&&Math.abs(x-w)<.01){if(Math.abs(p+y)<.1&&Math.abs(M+m)<.1&&Math.abs(x+w)<.1&&Math.abs(l+g+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let k=(l+1)/2,f=(g+1)/2,v=(_+1)/2,S=(p+y)/4,R=(M+m)/4,P=(x+w)/4;return k>f&&k>v?k<.01?(a=0,i=.707106781,r=.707106781):(a=Math.sqrt(k),i=S/a,r=R/a):f>v?f<.01?(a=.707106781,i=0,r=.707106781):(i=Math.sqrt(f),a=S/i,r=P/i):v<.01?(a=.707106781,i=.707106781,r=0):(r=Math.sqrt(v),a=R/r,i=P/r),this.set(a,i,r,t),this}let T=Math.sqrt((w-x)*(w-x)+(M-m)*(M-m)+(y-p)*(y-p));return Math.abs(T)<.001&&(T=1),this.x=(w-x)/T,this.y=(M-m)/T,this.z=(y-p)/T,this.w=Math.acos((l+g+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Le(this.x,e.x,t.x),this.y=Le(this.y,e.y,t.y),this.z=Le(this.z,e.z,t.z),this.w=Le(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Le(this.x,e,t),this.y=Le(this.y,e,t),this.z=Le(this.z,e,t),this.w=Le(this.w,e,t),this}clampLength(e,t){let a=this.length();return this.divideScalar(a||1).multiplyScalar(Le(a,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,a){return this.x=e.x+(t.x-e.x)*a,this.y=e.y+(t.y-e.y)*a,this.z=e.z+(t.z-e.z)*a,this.w=e.w+(t.w-e.w)*a,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var rt=class u{static{this.prototype.isMatrix4=!0}constructor(e,t,a,i,r,s,c,h,l,p,M,y,g,x,m,w){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,a,i,r,s,c,h,l,p,M,y,g,x,m,w)}set(e,t,a,i,r,s,c,h,l,p,M,y,g,x,m,w){let _=this.elements;return _[0]=e,_[4]=t,_[8]=a,_[12]=i,_[1]=r,_[5]=s,_[9]=c,_[13]=h,_[2]=l,_[6]=p,_[10]=M,_[14]=y,_[3]=g,_[7]=x,_[11]=m,_[15]=w,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new u().fromArray(this.elements)}copy(e){let t=this.elements,a=e.elements;return t[0]=a[0],t[1]=a[1],t[2]=a[2],t[3]=a[3],t[4]=a[4],t[5]=a[5],t[6]=a[6],t[7]=a[7],t[8]=a[8],t[9]=a[9],t[10]=a[10],t[11]=a[11],t[12]=a[12],t[13]=a[13],t[14]=a[14],t[15]=a[15],this}copyPosition(e){let t=this.elements,a=e.elements;return t[12]=a[12],t[13]=a[13],t[14]=a[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,a){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),a.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this)}makeBasis(e,t,a){return this.set(e.x,t.x,a.x,0,e.y,t.y,a.y,0,e.z,t.z,a.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,a=e.elements,i=1/Bi.setFromMatrixColumn(e,0).length(),r=1/Bi.setFromMatrixColumn(e,1).length(),s=1/Bi.setFromMatrixColumn(e,2).length();return t[0]=a[0]*i,t[1]=a[1]*i,t[2]=a[2]*i,t[3]=0,t[4]=a[4]*r,t[5]=a[5]*r,t[6]=a[6]*r,t[7]=0,t[8]=a[8]*s,t[9]=a[9]*s,t[10]=a[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,a=e.x,i=e.y,r=e.z,s=Math.cos(a),c=Math.sin(a),h=Math.cos(i),l=Math.sin(i),p=Math.cos(r),M=Math.sin(r);if(e.order==="XYZ"){let y=s*p,g=s*M,x=c*p,m=c*M;t[0]=h*p,t[4]=-h*M,t[8]=l,t[1]=g+x*l,t[5]=y-m*l,t[9]=-c*h,t[2]=m-y*l,t[6]=x+g*l,t[10]=s*h}else if(e.order==="YXZ"){let y=h*p,g=h*M,x=l*p,m=l*M;t[0]=y+m*c,t[4]=x*c-g,t[8]=s*l,t[1]=s*M,t[5]=s*p,t[9]=-c,t[2]=g*c-x,t[6]=m+y*c,t[10]=s*h}else if(e.order==="ZXY"){let y=h*p,g=h*M,x=l*p,m=l*M;t[0]=y-m*c,t[4]=-s*M,t[8]=x+g*c,t[1]=g+x*c,t[5]=s*p,t[9]=m-y*c,t[2]=-s*l,t[6]=c,t[10]=s*h}else if(e.order==="ZYX"){let y=s*p,g=s*M,x=c*p,m=c*M;t[0]=h*p,t[4]=x*l-g,t[8]=y*l+m,t[1]=h*M,t[5]=m*l+y,t[9]=g*l-x,t[2]=-l,t[6]=c*h,t[10]=s*h}else if(e.order==="YZX"){let y=s*h,g=s*l,x=c*h,m=c*l;t[0]=h*p,t[4]=m-y*M,t[8]=x*M+g,t[1]=M,t[5]=s*p,t[9]=-c*p,t[2]=-l*p,t[6]=g*M+x,t[10]=y-m*M}else if(e.order==="XZY"){let y=s*h,g=s*l,x=c*h,m=c*l;t[0]=h*p,t[4]=-M,t[8]=l*p,t[1]=y*M+m,t[5]=s*p,t[9]=g*M-x,t[2]=x*M-g,t[6]=c*p,t[10]=m*M+y}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tu,e,Ru)}lookAt(e,t,a){let i=this.elements;return fa.subVectors(e,t),fa.lengthSq()===0&&(fa.z=1),fa.normalize(),Pn.crossVectors(a,fa),Pn.lengthSq()===0&&(Math.abs(a.z)===1?fa.x+=1e-4:fa.z+=1e-4,fa.normalize(),Pn.crossVectors(a,fa)),Pn.normalize(),qs.crossVectors(fa,Pn),i[0]=Pn.x,i[4]=qs.x,i[8]=fa.x,i[1]=Pn.y,i[5]=qs.y,i[9]=fa.y,i[2]=Pn.z,i[6]=qs.z,i[10]=fa.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let a=e.elements,i=t.elements,r=this.elements,s=a[0],c=a[4],h=a[8],l=a[12],p=a[1],M=a[5],y=a[9],g=a[13],x=a[2],m=a[6],w=a[10],_=a[14],T=a[3],k=a[7],f=a[11],v=a[15],S=i[0],R=i[4],P=i[8],B=i[12],Y=i[1],Q=i[5],he=i[9],ee=i[13],$=i[2],ge=i[6],ie=i[10],J=i[14],ve=i[3],Pe=i[7],Te=i[11],Qe=i[15];return r[0]=s*S+c*Y+h*$+l*ve,r[4]=s*R+c*Q+h*ge+l*Pe,r[8]=s*P+c*he+h*ie+l*Te,r[12]=s*B+c*ee+h*J+l*Qe,r[1]=p*S+M*Y+y*$+g*ve,r[5]=p*R+M*Q+y*ge+g*Pe,r[9]=p*P+M*he+y*ie+g*Te,r[13]=p*B+M*ee+y*J+g*Qe,r[2]=x*S+m*Y+w*$+_*ve,r[6]=x*R+m*Q+w*ge+_*Pe,r[10]=x*P+m*he+w*ie+_*Te,r[14]=x*B+m*ee+w*J+_*Qe,r[3]=T*S+k*Y+f*$+v*ve,r[7]=T*R+k*Q+f*ge+v*Pe,r[11]=T*P+k*he+f*ie+v*Te,r[15]=T*B+k*ee+f*J+v*Qe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],a=e[4],i=e[8],r=e[12],s=e[1],c=e[5],h=e[9],l=e[13],p=e[2],M=e[6],y=e[10],g=e[14],x=e[3],m=e[7],w=e[11],_=e[15],T=h*g-l*y,k=c*g-l*M,f=c*y-h*M,v=s*g-l*p,S=s*y-h*p,R=s*M-c*p;return t*(m*T-w*k+_*f)-a*(x*T-w*v+_*S)+i*(x*k-m*v+_*R)-r*(x*f-m*S+w*R)}determinantAffine(){let e=this.elements,t=e[0],a=e[4],i=e[8],r=e[1],s=e[5],c=e[9],h=e[2],l=e[6],p=e[10];return t*(s*p-c*l)-a*(r*p-c*h)+i*(r*l-s*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,a){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=a),this}invert(){let e=this.elements,t=e[0],a=e[1],i=e[2],r=e[3],s=e[4],c=e[5],h=e[6],l=e[7],p=e[8],M=e[9],y=e[10],g=e[11],x=e[12],m=e[13],w=e[14],_=e[15],T=t*c-a*s,k=t*h-i*s,f=t*l-r*s,v=a*h-i*c,S=a*l-r*c,R=i*l-r*h,P=p*m-M*x,B=p*w-y*x,Y=p*_-g*x,Q=M*w-y*m,he=M*_-g*m,ee=y*_-g*w,$=T*ee-k*he+f*Q+v*Y-S*B+R*P;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ge=1/$;return e[0]=(c*ee-h*he+l*Q)*ge,e[1]=(i*he-a*ee-r*Q)*ge,e[2]=(m*R-w*S+_*v)*ge,e[3]=(y*S-M*R-g*v)*ge,e[4]=(h*Y-s*ee-l*B)*ge,e[5]=(t*ee-i*Y+r*B)*ge,e[6]=(w*f-x*R-_*k)*ge,e[7]=(p*R-y*f+g*k)*ge,e[8]=(s*he-c*Y+l*P)*ge,e[9]=(a*Y-t*he-r*P)*ge,e[10]=(x*S-m*f+_*T)*ge,e[11]=(M*f-p*S-g*T)*ge,e[12]=(c*B-s*Q-h*P)*ge,e[13]=(t*Q-a*B+i*P)*ge,e[14]=(m*k-x*v-w*T)*ge,e[15]=(p*v-M*k+y*T)*ge,this}scale(e){let t=this.elements,a=e.x,i=e.y,r=e.z;return t[0]*=a,t[4]*=i,t[8]*=r,t[1]*=a,t[5]*=i,t[9]*=r,t[2]*=a,t[6]*=i,t[10]*=r,t[3]*=a,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],a=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,a,i))}makeTranslation(e,t,a){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,a,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),a=Math.sin(e);return this.set(1,0,0,0,0,t,-a,0,0,a,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),a=Math.sin(e);return this.set(t,0,a,0,0,1,0,0,-a,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),a=Math.sin(e);return this.set(t,-a,0,0,a,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let a=Math.cos(t),i=Math.sin(t),r=1-a,s=e.x,c=e.y,h=e.z,l=r*s,p=r*c;return this.set(l*s+a,l*c-i*h,l*h+i*c,0,l*c+i*h,p*c+a,p*h-i*s,0,l*h-i*c,p*h+i*s,r*h*h+a,0,0,0,0,1),this}makeScale(e,t,a){return this.set(e,0,0,0,0,t,0,0,0,0,a,0,0,0,0,1),this}makeShear(e,t,a,i,r,s){return this.set(1,a,r,0,e,1,s,0,t,i,1,0,0,0,0,1),this}compose(e,t,a){let i=this.elements,r=t._x,s=t._y,c=t._z,h=t._w,l=r+r,p=s+s,M=c+c,y=r*l,g=r*p,x=r*M,m=s*p,w=s*M,_=c*M,T=h*l,k=h*p,f=h*M,v=a.x,S=a.y,R=a.z;return i[0]=(1-(m+_))*v,i[1]=(g+f)*v,i[2]=(x-k)*v,i[3]=0,i[4]=(g-f)*S,i[5]=(1-(y+_))*S,i[6]=(w+T)*S,i[7]=0,i[8]=(x+k)*R,i[9]=(w-T)*R,i[10]=(1-(y+m))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,a){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return a.set(1,1,1),t.identity(),this;let s=Bi.set(i[0],i[1],i[2]).length(),c=Bi.set(i[4],i[5],i[6]).length(),h=Bi.set(i[8],i[9],i[10]).length();r<0&&(s=-s),Ua.copy(this);let l=1/s,p=1/c,M=1/h;return Ua.elements[0]*=l,Ua.elements[1]*=l,Ua.elements[2]*=l,Ua.elements[4]*=p,Ua.elements[5]*=p,Ua.elements[6]*=p,Ua.elements[8]*=M,Ua.elements[9]*=M,Ua.elements[10]*=M,t.setFromRotationMatrix(Ua),a.x=s,a.y=c,a.z=h,this}makePerspective(e,t,a,i,r,s,c=Ln,h=!1){let l=this.elements,p=2*r/(t-e),M=2*r/(a-i),y=(t+e)/(t-e),g=(a+i)/(a-i),x,m;if(h)x=r/(s-r),m=s*r/(s-r);else if(c===Ln)x=-(s+r)/(s-r),m=-2*s*r/(s-r);else if(c===Aa)x=-s/(s-r),m=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=p,l[4]=0,l[8]=y,l[12]=0,l[1]=0,l[5]=M,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,a,i,r,s,c=Ln,h=!1){let l=this.elements,p=2/(t-e),M=2/(a-i),y=-(t+e)/(t-e),g=-(a+i)/(a-i),x,m;if(h)x=1/(s-r),m=s/(s-r);else if(c===Ln)x=-2/(s-r),m=-(s+r)/(s-r);else if(c===Aa)x=-1/(s-r),m=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=p,l[4]=0,l[8]=0,l[12]=y,l[1]=0,l[5]=M,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=x,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,a=e.elements;for(let i=0;i<16;i++)if(t[i]!==a[i])return!1;return!0}fromArray(e,t=0){for(let a=0;a<16;a++)this.elements[a]=e[a+t];return this}toArray(e=[],t=0){let a=this.elements;return e[t]=a[0],e[t+1]=a[1],e[t+2]=a[2],e[t+3]=a[3],e[t+4]=a[4],e[t+5]=a[5],e[t+6]=a[6],e[t+7]=a[7],e[t+8]=a[8],e[t+9]=a[9],e[t+10]=a[10],e[t+11]=a[11],e[t+12]=a[12],e[t+13]=a[13],e[t+14]=a[14],e[t+15]=a[15],e}},Bi=new ue,Ua=new rt,Tu=new ue(0,0,0),Ru=new ue(1,1,1),Pn=new ue,qs=new ue,fa=new ue,rd=new rt,sd=new $t,bi=class u{constructor(e=0,t=0,a=0,i=u.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=a,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,a,i=this._order){return this._x=e,this._y=t,this._z=a,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,a=!0){let i=e.elements,r=i[0],s=i[4],c=i[8],h=i[1],l=i[5],p=i[9],M=i[2],y=i[6],g=i[10];switch(t){case"XYZ":this._y=Math.asin(Le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,g),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(y,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Le(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(c,g),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-M,r),this._z=0);break;case"ZXY":this._x=Math.asin(Le(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-M,g),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Le(M,-1,1)),Math.abs(M)<.9999999?(this._x=Math.atan2(y,g),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(Le(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,l),this._y=Math.atan2(-M,r)):(this._x=0,this._y=Math.atan2(c,g));break;case"XZY":this._z=Math.asin(-Le(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(y,l),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-p,g),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,a===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,a){return rd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rd,t,a)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sd.setFromEuler(this),this.setFromQuaternion(sd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bi.DEFAULT_ORDER="XYZ";var lo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Iu=0,od=new ue,ji=new $t,hn=new rt,Xs=new ue,Ur=new ue,Cu=new ue,ku=new $t,cd=new ue(1,0,0),ld=new ue(0,1,0),hd=new ue(0,0,1),dd={type:"added"},Pu={type:"removed"},Gi={type:"childadded",child:null},Ic={type:"childremoved",child:null},Cc=!0,kc=!0,Qa=class u extends Hr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=wo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=u.DEFAULT_UP.clone();let e=new ue,t=new bi,a=new $t,i=new ue(1,1,1);function r(){a.setFromEuler(t,!1)}function s(){t.setFromQuaternion(a,void 0,!1)}t._onChange(r),a._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new rt},normalMatrix:{value:new Ue}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=Cc,this.matrixWorldAutoUpdate=kc,this.matrixWorldNeedsUpdate=!1,this.layers=new lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.multiply(ji),this}rotateOnWorldAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.premultiply(ji),this}rotateX(e){return this.rotateOnAxis(cd,e)}rotateY(e){return this.rotateOnAxis(ld,e)}rotateZ(e){return this.rotateOnAxis(hd,e)}translateOnAxis(e,t){return od.copy(e).applyQuaternion(this.quaternion),this.position.add(od.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cd,e)}translateY(e){return this.translateOnAxis(ld,e)}translateZ(e){return this.translateOnAxis(hd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hn.copy(this.matrixWorld).invert())}lookAt(e,t,a){e.isVector3?Xs.copy(e):Xs.set(e,t,a);let i=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hn.lookAt(Ur,Xs,this.up):hn.lookAt(Xs,Ur,this.up),this.quaternion.setFromRotationMatrix(hn),i&&(hn.extractRotation(i.matrixWorld),ji.setFromRotationMatrix(hn),this.quaternion.premultiply(ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dd),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null):Pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pu),Ic.child=e,this.dispatchEvent(Ic),Ic.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dd),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let a=0,i=this.children.length;a<i;a++){let s=this.children[a].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,a=[]){this[e]===t&&a.push(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].getObjectsByProperty(e,t,a);return a}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,e,Cu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,ku,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let a=0,i=t.length;a<i;a++)t[a].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let a=0,i=t.length;a<i;a++)t[a].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,a=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*a-r[8]*i,r[13]+=a-r[1]*t-r[5]*a-r[9]*i,r[14]+=i-r[2]*t-r[6]*a-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let a=0,i=t.length;a<i;a++)t[a].updateMatrixWorld(e)}updateWorldMatrix(e,t,a=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(a=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||a)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,a=!0),t===!0){let r=this.children;for(let s=0,c=r.length;s<c;s++)r[s].updateWorldMatrix(!1,!0,a)}return a}toJSON(e){let t=e===void 0||typeof e=="string",a={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(c=>({...c})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(c,h){return c[h.uuid]===void 0&&(c[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let h=c.shapes;if(Array.isArray(h))for(let l=0,p=h.length;l<p;l++){let M=h[l];r(e.shapes,M)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let h=0,l=this.material.length;h<l;h++)c.push(r(e.materials,this.material[h]));i.material=c}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let c=0;c<this.children.length;c++)i.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let c=0;c<this.animations.length;c++){let h=this.animations[c];i.animations.push(r(e.animations,h))}}if(t){let c=s(e.geometries),h=s(e.materials),l=s(e.textures),p=s(e.images),M=s(e.shapes),y=s(e.skeletons),g=s(e.animations),x=s(e.nodes);c.length>0&&(a.geometries=c),h.length>0&&(a.materials=h),l.length>0&&(a.textures=l),p.length>0&&(a.images=p),M.length>0&&(a.shapes=M),y.length>0&&(a.skeletons=y),g.length>0&&(a.animations=g),x.length>0&&(a.nodes=x)}return a.object=i,a;function s(c){let h=[];for(let l in c){let p=c[l];delete p.metadata,h.push(p)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let a=0;a<e.children.length;a++){let i=e.children[a];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Un('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Un('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Un('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Un('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kc=e}};Qa.DEFAULT_UP=new ue(0,1,0);var Dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oa={h:0,s:0,l:0},hi={h:0,s:0,l:0};function Pc(u,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?u+(e-u)*6*t:t<1/2?e:t<2/3?u+(e-u)*6*(2/3-t):u}var pt=class{constructor(e,t,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,a)}set(e,t,a){if(t===void 0&&a===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,a);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Sa){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wa.colorSpaceToWorking(this,t),this}setRGB(e,t,a,i=wa.workingColorSpace){return this.r=e,this.g=t,this.b=a,wa.colorSpaceToWorking(this,i),this}setHSL(e,t,a,i=wa.workingColorSpace){if(e=gl(e,1),t=Le(t,0,1),a=Le(a,0,1),t===0)this.r=this.g=this.b=a;else{let r=a<=.5?a*(1+t):a+t-a*t,s=2*a-r;this.r=Pc(s,r,e+1/3),this.g=Pc(s,r,e),this.b=Pc(s,r,e-1/3)}return wa.colorSpaceToWorking(this,i),this}setStyle(e,t=Sa){function a(r){r!==void 0&&parseFloat(r)<1&&Ft("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,s=i[1],c=i[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return a(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return a(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return a(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ft("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);Ft("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Sa){let a=Dd[e.toLowerCase()];return a!==void 0?this.setHex(a,t):Ft("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}copyLinearToSRGB(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Sa){return wa.workingToColorSpace(Xt.copy(this),e),Math.round(Le(Xt.r*255,0,255))*65536+Math.round(Le(Xt.g*255,0,255))*256+Math.round(Le(Xt.b*255,0,255))}getHexString(e=Sa){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wa.workingColorSpace){wa.workingToColorSpace(Xt.copy(this),t);let a=Xt.r,i=Xt.g,r=Xt.b,s=Math.max(a,i,r),c=Math.min(a,i,r),h,l,p=(c+s)/2;if(c===s)h=0,l=0;else{let M=s-c;switch(l=p<=.5?M/(s+c):M/(2-s-c),s){case a:h=(i-r)/M+(i<r?6:0);break;case i:h=(r-a)/M+2;break;case r:h=(a-i)/M+4;break}h/=6}return e.h=h,e.s=l,e.l=p,e}getRGB(e,t=wa.workingColorSpace){return wa.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=Sa){wa.workingToColorSpace(Xt.copy(this),e);let t=Xt.r,a=Xt.g,i=Xt.b;return e!==Sa?`color(${e} ${t.toFixed(3)} ${a.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(a*255)},${Math.round(i*255)})`}offsetHSL(e,t,a){return this.getHSL(Oa),this.setHSL(Oa.h+e,Oa.s+t,Oa.l+a)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,a){return this.r=e.r+(t.r-e.r)*a,this.g=e.g+(t.g-e.g)*a,this.b=e.b+(t.b-e.b)*a,this}lerpHSL(e,t){this.getHSL(Oa),e.getHSL(hi),Oa.s===0&&(Oa.h=hi.h),hi.s===0&&(hi.h=Oa.h);let a=Gr(Oa.h,hi.h,t),i=Gr(Oa.s,hi.s,t),r=Gr(Oa.l,hi.l,t);return this.setHSL(a,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,a=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*a+r[6]*i,this.g=r[1]*t+r[4]*a+r[7]*i,this.b=r[2]*t+r[5]*a+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new pt;pt.NAMES=Dd;var qr=class u{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new pt(e),this.density=t}clone(){return new u(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Xr=class extends Qa{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ea=class{constructor(e=new ue(1/0,1/0,1/0),t=new ue(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,a=e.length;t<a;t+=3)this.expandByPoint(za.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,a=e.count;t<a;t++)this.expandByPoint(za.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,a=e.length;t<a;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let a=za.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(a),this.max.copy(e).add(a),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let a=e.geometry;if(a!==void 0){let r=a.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,c=r.count;s<c;s++)e.isMesh===!0?e.getVertexPosition(s,za):za.fromBufferAttribute(r,s),za.applyMatrix4(e.matrixWorld),this.expandByPoint(za);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Js.copy(e.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),Js.copy(a.boundingBox)),Js.applyMatrix4(e.matrixWorld),this.union(Js)}let i=e.children;for(let r=0,s=i.length;r<s;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,za),za.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,a;return e.normal.x>0?(t=e.normal.x*this.min.x,a=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,a=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,a+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,a+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,a+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,a+=e.normal.z*this.min.z),t<=-e.constant&&a>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Or),Ks.subVectors(this.max,Or),Vi.subVectors(e.a,Or),Hi.subVectors(e.b,Or),Wi.subVectors(e.c,Or),!Nc(Nu,Vi,Hi,Wi,Ks)))return!1;Nn.subVectors(Hi,Vi),Dn.subVectors(Wi,Hi),di.subVectors(Vi,Wi);let t=[0,-Nn.z,Nn.y,0,-Dn.z,Dn.y,0,-di.z,di.y,Nn.z,0,-Nn.x,Dn.z,0,-Dn.x,di.z,0,-di.x,-Nn.y,Nn.x,0,-Dn.y,Dn.x,0,-di.y,di.x,0];return Nc(t,Vi,Hi,Wi,Ks)?(Ys.crossVectors(Nn,Dn),t=[Ys.x,Ys.y,Ys.z],Nc(t,Vi,Hi,Wi,Ks)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,za).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(za).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(dn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},dn=[new ue,new ue,new ue,new ue,new ue,new ue,new ue,new ue],za=new ue,Js=new Ea,Vi=new ue,Hi=new ue,Wi=new ue,Nn=new ue,Dn=new ue,di=new ue,Or=new ue,Ks=new ue,Ys=new ue,fi=new ue,Nu=[1,0,0,0,1,0,0,0,1];function Nc(u,e,t,a,i){for(let r=0,s=u.length-3;r<=s;r+=3){fi.fromArray(u,r);let c=i.x*Math.abs(fi.x)+i.y*Math.abs(fi.y)+i.z*Math.abs(fi.z),h=e.dot(fi),l=t.dot(fi),p=a.dot(fi);if(Math.max(-Math.max(h,l,p),Math.min(h,l,p))>c)return!1}return!0}var Du=new Ea,zr=new ue,Dc=new ue,Qi=class{constructor(e=new ue,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let a=this.center;t!==void 0?a.copy(t):Du.setFromPoints(e).getCenter(a);let i=0;for(let r=0,s=e.length;r<s;r++)i=Math.max(i,a.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let a=this.center.distanceToSquared(e);return t.copy(e),a>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zr.subVectors(e,this.center);let t=zr.lengthSq();if(t>this.radius*this.radius){let a=Math.sqrt(t),i=(a-this.radius)*.5;this.center.addScaledVector(zr,i/a),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zr.copy(e.center).add(Dc)),this.expandByPoint(zr.copy(e.center).sub(Dc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};var Fc=new ue,Fu=new ue,Lu=new Ue,fn=class{constructor(e=new ue(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,a,i){return this.normal.set(e,t,a),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,a){let i=Fc.subVectors(a,t).cross(Fu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,a=!0){let i=e.delta(Fc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return a===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),a=this.distanceToPoint(e.end);return t<0&&a>0||a<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let a=t||Lu.getNormalMatrix(e),i=this.coplanarPoint(Fc).applyMatrix4(e),r=this.normal.applyMatrix3(a).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}};var ui=new Qi,Uu=new Vt(.5,.5),Zs=new ue,pi=class{constructor(e=new fn,t=new fn,a=new fn,i=new fn,r=new fn,s=new fn){this.planes=[e,t,a,i,r,s]}set(e,t,a,i,r,s){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(a),c[3].copy(i),c[4].copy(r),c[5].copy(s),this}copy(e){let t=this.planes;for(let a=0;a<6;a++)t[a].copy(e.planes[a]);return this}setFromProjectionMatrix(e,t=Ln,a=!1){let i=this.planes,r=e.elements,s=r[0],c=r[1],h=r[2],l=r[3],p=r[4],M=r[5],y=r[6],g=r[7],x=r[8],m=r[9],w=r[10],_=r[11],T=r[12],k=r[13],f=r[14],v=r[15];if(i[0].setComponents(l-s,g-p,_-x,v-T).normalize(),i[1].setComponents(l+s,g+p,_+x,v+T).normalize(),i[2].setComponents(l+c,g+M,_+m,v+k).normalize(),i[3].setComponents(l-c,g-M,_-m,v-k).normalize(),a)i[4].setComponents(h,y,w,f).normalize(),i[5].setComponents(l-h,g-y,_-w,v-f).normalize();else if(i[4].setComponents(l-h,g-y,_-w,v-f).normalize(),t===Ln)i[5].setComponents(l+h,g+y,_+w,v+f).normalize();else if(t===Aa)i[5].setComponents(h,y,w,f).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(e){ui.center.set(0,0,0);let t=Uu.distanceTo(e.center);return ui.radius=.7071067811865476+t,ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(e){let t=this.planes,a=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(a)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let a=0;a<6;a++){let i=t[a];if(Zs.x=i.normal.x>0?e.max.x:e.min.x,Zs.y=i.normal.y>0?e.max.y:e.min.y,Zs.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Zs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let a=0;a<6;a++)if(t[a].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ho=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ft("Curve: .getPoint() not implemented.")}getPointAt(e,t){let a=this.getUtoTmapping(e);return this.getPoint(a,t)}getPoints(e=5){let t=[];for(let a=0;a<=e;a++)t.push(this.getPoint(a/e));return t}getSpacedPoints(e=5){let t=[];for(let a=0;a<=e;a++)t.push(this.getPointAt(a/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],a,i=this.getPoint(0),r=0;t.push(0);for(let s=1;s<=e;s++)a=this.getPoint(s/e),r+=a.distanceTo(i),t.push(r),i=a;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let a=this.getLengths(),i=0,r=a.length,s;t?s=t:s=e*a[r-1];let c=0,h=r-1,l;for(;c<=h;)if(i=Math.floor(c+(h-c)/2),l=a[i]-s,l<0)c=i+1;else if(l>0)h=i-1;else{h=i;break}if(i=h,a[i]===s)return i/(r-1);let p=a[i],y=a[i+1]-p,g=(s-p)/y;return(i+g)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let s=this.getPoint(i),c=this.getPoint(r),h=t||(s.isVector2?new Vt:new ue);return h.copy(c).sub(s).normalize(),h}getTangentAt(e,t){let a=this.getUtoTmapping(e);return this.getTangent(a,t)}computeFrenetFrames(e,t=!1){let a=new ue,i=[],r=[],s=[],c=new ue,h=new rt;for(let g=0;g<=e;g++){let x=g/e;i[g]=this.getTangentAt(x,new ue)}r[0]=new ue,s[0]=new ue;let l=Number.MAX_VALUE,p=Math.abs(i[0].x),M=Math.abs(i[0].y),y=Math.abs(i[0].z);p<=l&&(l=p,a.set(1,0,0)),M<=l&&(l=M,a.set(0,1,0)),y<=l&&a.set(0,0,1),c.crossVectors(i[0],a).normalize(),r[0].crossVectors(i[0],c),s[0].crossVectors(i[0],r[0]);for(let g=1;g<=e;g++){if(r[g]=r[g-1].clone(),s[g]=s[g-1].clone(),c.crossVectors(i[g-1],i[g]),c.length()>Number.EPSILON){c.normalize();let x=Math.acos(Le(i[g-1].dot(i[g]),-1,1));r[g].applyMatrix4(h.makeRotationAxis(c,x))}s[g].crossVectors(i[g],r[g])}if(t===!0){let g=Math.acos(Le(r[0].dot(r[e]),-1,1));g/=e,i[0].dot(c.crossVectors(r[0],r[e]))>0&&(g=-g);for(let x=1;x<=e;x++)r[x].applyMatrix4(h.makeRotationAxis(i[x],g*x)),s[x].crossVectors(i[x],r[x])}return{tangents:i,normals:r,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function xl(){let u=0,e=0,t=0,a=0;function i(r,s,c,h){u=r,e=c,t=-3*r+3*s-2*c-h,a=2*r-2*s+c+h}return{initCatmullRom:function(r,s,c,h,l){i(s,c,l*(c-r),l*(h-s))},initNonuniformCatmullRom:function(r,s,c,h,l,p,M){let y=(s-r)/l-(c-r)/(l+p)+(c-s)/p,g=(c-s)/p-(h-s)/(p+M)+(h-c)/M;y*=p,g*=p,i(s,c,y,g)},calc:function(r){let s=r*r,c=s*r;return u+e*r+t*s+a*c}}}var fd=new ue,ud=new ue,Lc=new xl,Uc=new xl,Oc=new xl,$i=class extends ho{constructor(e=[],t=!1,a="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=a,this.tension=i}getPoint(e,t=new ue){let a=t,i=this.points,r=i.length,s=(r-(this.closed?0:1))*e,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:h===0&&c===r-1&&(c=r-2,h=1);let l,p;this.closed||c>0?l=i[(c-1)%r]:(ud.subVectors(i[0],i[1]).add(i[0]),l=ud);let M=i[c%r],y=i[(c+1)%r];if(this.closed||c+2<r?p=i[(c+2)%r]:(fd.subVectors(i[r-1],i[r-2]).add(i[r-1]),p=fd),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(M),g),m=Math.pow(M.distanceToSquared(y),g),w=Math.pow(y.distanceToSquared(p),g);m<1e-4&&(m=1),x<1e-4&&(x=m),w<1e-4&&(w=m),Lc.initNonuniformCatmullRom(l.x,M.x,y.x,p.x,x,m,w),Uc.initNonuniformCatmullRom(l.y,M.y,y.y,p.y,x,m,w),Oc.initNonuniformCatmullRom(l.z,M.z,y.z,p.z,x,m,w)}else this.curveType==="catmullrom"&&(Lc.initCatmullRom(l.x,M.x,y.x,p.x,this.tension),Uc.initCatmullRom(l.y,M.y,y.y,p.y,this.tension),Oc.initCatmullRom(l.z,M.z,y.z,p.z,this.tension));return a.set(Lc.calc(h),Uc.calc(h),Oc.calc(h)),a}copy(e){super.copy(e),this.points=[];for(let t=0,a=e.points.length;t<a;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,a=this.points.length;t<a;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,a=e.points.length;t<a;t++){let i=e.points[t];this.points.push(new ue().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Fd(u){let e={};for(let t in u){e[t]={};for(let a in u[t]){let i=u[t][a];if(bd(i))i.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][a]=null):e[t][a]=i.clone();else if(Array.isArray(i))if(bd(i[0])){let r=[];for(let s=0,c=i.length;s<c;s++)r[s]=i[s].clone();e[t][a]=r}else e[t][a]=i.slice();else e[t][a]=i}}return e}function ea(u){let e={};for(let t=0;t<u.length;t++){let a=Fd(u[t]);for(let i in a)e[i]=a[i]}return e}function bd(u){return u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)}function qi(u,e){return!u||u.constructor===e?u:typeof e.BYTES_PER_ELEMENT=="number"?new e(u):Array.prototype.slice.call(u)}function Qs(u){return u!==void 0&&u.inTangents!==void 0&&u.outTangents!==void 0}var On=class{constructor(e,t,a,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(a),this.sampleValues=t,this.valueSize=a,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,a=this._cachedIndex,i=t[a],r=t[a-1];a:{e:{let s;t:{n:if(!(e<i)){for(let c=a+2;;){if(i===void 0){if(e<r)break n;return a=t.length,this._cachedIndex=a,this.copySampleValue_(a-1)}if(a===c)break;if(r=i,i=t[++a],e<i)break e}s=t.length;break t}if(!(e>=r)){let c=t[1];e<c&&(a=2,r=c);for(let h=a-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===h)break;if(i=r,r=t[--a-1],e>=r)break e}s=a,a=0;break t}break a}for(;a<s;){let c=a+s>>>1;e<t[c]?s=c:a=c+1}if(i=t[a],r=t[a-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return a=t.length,this._cachedIndex=a,this.copySampleValue_(a-1)}this._cachedIndex=a,this.intervalChanged_(a,r,i)}return this.interpolate_(a,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,a=this.sampleValues,i=this.valueSize,r=e*i;for(let s=0;s!==i;++s)t[s]=a[r+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fo=class extends On{constructor(e,t,a,i){super(e,t,a,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qc,endingEnd:Qc}}intervalChanged_(e,t,a){let i=this.parameterPositions,r=e-2,s=e+1,c=i[r],h=i[s];if(c===void 0)switch(this.getSettings_().endingStart){case $c:r=e,c=2*t-a;break;case el:r=i.length-2,c=t+i[r]-i[r+1];break;default:r=e,c=a}if(h===void 0)switch(this.getSettings_().endingEnd){case $c:s=e,h=2*a-t;break;case el:s=1,h=a+i[1]-i[0];break;default:s=e-1,h=t}let l=(a-t)*.5,p=this.valueSize;this._weightPrev=l/(t-c),this._weightNext=l/(h-a),this._offsetPrev=r*p,this._offsetNext=s*p}interpolate_(e,t,a,i){let r=this.resultBuffer,s=this.sampleValues,c=this.valueSize,h=e*c,l=h-c,p=this._offsetPrev,M=this._offsetNext,y=this._weightPrev,g=this._weightNext,x=(a-t)/(i-t),m=x*x,w=m*x,_=-y*w+2*y*m-y*x,T=(1+y)*w+(-1.5-2*y)*m+(-.5+y)*x+1,k=(-1-g)*w+(1.5+g)*m+.5*x,f=g*w-g*m;for(let v=0;v!==c;++v)r[v]=_*s[p+v]+T*s[l+v]+k*s[h+v]+f*s[M+v];return r}},uo=class extends On{constructor(e,t,a,i){super(e,t,a,i)}interpolate_(e,t,a,i){let r=this.resultBuffer,s=this.sampleValues,c=this.valueSize,h=e*c,l=h-c,p=(a-t)/(i-t),M=1-p;for(let y=0;y!==c;++y)r[y]=s[l+y]*M+s[h+y]*p;return r}},bo=class extends On{constructor(e,t,a,i){super(e,t,a,i)}interpolate_(e){return this.copySampleValue_(e-1)}},po=class extends On{interpolate_(e,t,a,i){let r=this.resultBuffer,s=this.sampleValues,c=this.valueSize,h=e*c,l=h-c,p=this.inTangents,M=this.outTangents;if(!p||!M){let x=(a-t)/(i-t),m=1-x;for(let w=0;w!==c;++w)r[w]=s[l+w]*m+s[h+w]*x;return r}let y=c*2,g=e-1;for(let x=0;x!==c;++x){let m=s[l+x],w=s[h+x],_=g*y+x*2,T=M[_],k=M[_+1],f=e*y+x*2,v=p[f],S=p[f+1],R=zu(a,t,T,v,i);r[x]=Ld(R,m,k,S,w)}return r}};function Ld(u,e,t,a,i){let r=1-u;return r*r*r*e+3*r*r*u*t+3*r*u*u*a+u*u*u*i}function Ou(u,e,t,a,i){let r=1-u;return 3*r*r*(t-e)+6*r*u*(a-t)+3*u*u*(i-a)}function zu(u,e,t,a,i){let r=(u-e)/(i-e);for(let s=0;s<8;s++){let c=Ld(r,e,t,a,i)-u;if(Math.abs(c)<1e-10)break;let h=Ou(r,e,t,a,i);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-c/h))}return r}var ua=class{constructor(e,t,a,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qi(t,this.TimeBufferType),this.values=qi(a,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,a;if(t.toJSON!==this.toJSON)a=t.toJSON(e);else{a={name:e.name,times:qi(e.times,Array),values:qi(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(a.interpolation=i),Qs(e.settings)&&(a.settings={inTangents:qi(e.settings.inTangents,Array),outTangents:qi(e.settings.outTangents,Array)})}return a.type=e.ValueTypeName,a}InterpolantFactoryMethodDiscrete(e){return new bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new po(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Vr:t=this.InterpolantFactoryMethodDiscrete;break;case ro:t=this.InterpolantFactoryMethodLinear;break;case no:t=this.InterpolantFactoryMethodSmooth;break;case Zc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let a="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(a);return Ft("KeyframeTrack:",a),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return ro;case this.InterpolantFactoryMethodSmooth:return no;case this.InterpolantFactoryMethodBezier:return Zc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let a=0,i=t.length;a!==i;++a)t[a]+=e;Qs(this.settings)&&(pd(this.settings.inTangents,e),pd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let a=0,i=t.length;a!==i;++a)t[a]*=e;Qs(this.settings)&&(md(this.settings.inTangents,e),md(this.settings.outTangents,e))}return this}trim(e,t){let a=this.times,i=a.length,r=0,s=i-1;for(;r!==i&&a[r]<e;)++r;for(;s!==-1&&a[s]>t;)--s;if(++s,r!==0||s!==i){r>=s&&(s=Math.max(s,1),r=s-1);let c=this.getValueSize();this.times=a.slice(r,s),this.values=this.values.slice(r*c,s*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Pt("KeyframeTrack: Invalid value size in track.",this),e=!1);let a=this.times,i=this.values,r=a.length;r===0&&(Pt("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let c=0;c!==r;c++){let h=a[c];if(typeof h=="number"&&isNaN(h)){Pt("KeyframeTrack: Time is not a valid number.",this,c,h),e=!1;break}if(s!==null&&s>h){Pt("KeyframeTrack: Out of order keys.",this,c,h,s),e=!1;break}s=h}if(i!==void 0&&ru(i))for(let c=0,h=i.length;c!==h;++c){let l=i[c];if(isNaN(l)){Pt("KeyframeTrack: Value is not a valid number.",this,c,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),a=this.getValueSize(),i=this.getInterpolation()===no,r=e.length-1,s=1;for(let c=1;c<r;++c){let h=!1,l=e[c],p=e[c+1];if(l!==p&&(c!==1||l!==e[0]))if(i)h=!0;else{let M=c*a,y=M-a,g=M+a;for(let x=0;x!==a;++x){let m=t[M+x];if(m!==t[y+x]||m!==t[g+x]){h=!0;break}}}if(h){if(c!==s){e[s]=e[c];let M=c*a,y=s*a;for(let g=0;g!==a;++g)t[y+g]=t[M+g]}++s}}if(r>0){e[s]=e[r];for(let c=r*a,h=s*a,l=0;l!==a;++l)t[h+l]=t[c+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*a)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),a=this.constructor,i=new a(this.name,e,t);return i.createInterpolant=this.createInterpolant,Qs(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function pd(u,e){for(let t=0,a=u.length;t!==a;t+=2)u[t]+=e}function md(u,e){for(let t=0,a=u.length;t!==a;t+=2)u[t]*=e}ua.prototype.ValueTypeName="";ua.prototype.TimeBufferType=Float32Array;ua.prototype.ValueBufferType=Float32Array;ua.prototype.DefaultInterpolation=ro;var zn=class extends ua{constructor(e,t,a){super(e,t,a)}};zn.prototype.ValueTypeName="bool";zn.prototype.ValueBufferType=Array;zn.prototype.DefaultInterpolation=Vr;zn.prototype.InterpolantFactoryMethodLinear=void 0;zn.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends ua{constructor(e,t,a,i){super(e,t,a,i)}};mo.prototype.ValueTypeName="color";var go=class extends ua{constructor(e,t,a,i){super(e,t,a,i)}};go.prototype.ValueTypeName="number";var xo=class extends On{constructor(e,t,a,i){super(e,t,a,i)}interpolate_(e,t,a,i){let r=this.resultBuffer,s=this.sampleValues,c=this.valueSize,h=(a-t)/(i-t),l=e*c;for(let p=l+c;l!==p;l+=4)$t.slerpFlat(r,0,s,l-c,s,l,h);return r}},Jr=class extends ua{constructor(e,t,a,i){super(e,t,a,i)}InterpolantFactoryMethodLinear(e){return new xo(this.times,this.values,this.getValueSize(),e)}};Jr.prototype.ValueTypeName="quaternion";Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bn=class extends ua{constructor(e,t,a){super(e,t,a)}};Bn.prototype.ValueTypeName="string";Bn.prototype.ValueBufferType=Array;Bn.prototype.DefaultInterpolation=Vr;Bn.prototype.InterpolantFactoryMethodLinear=void 0;Bn.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends ua{constructor(e,t,a,i){super(e,t,a,i)}};yo.prototype.ValueTypeName="vector";var vo=class{constructor(e,t,a){let i=this,r=!1,s=0,c=0,h,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=a,this._abortController=null,this.itemStart=function(p){c++,r===!1&&i.onStart!==void 0&&i.onStart(p,s,c),r=!0},this.itemEnd=function(p){s++,i.onProgress!==void 0&&i.onProgress(p,s,c),s===c&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(p){i.onError!==void 0&&i.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),h?h(p):p},this.setURLModifier=function(p){return h=p,this},this.addHandler=function(p,M){return l.push(p,M),this},this.removeHandler=function(p){let M=l.indexOf(p);return M!==-1&&l.splice(M,2),this},this.getHandler=function(p){for(let M=0,y=l.length;M<y;M+=2){let g=l[M],x=l[M+1];if(g.global&&(g.lastIndex=0),g.test(p))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ud=new vo,Mo=class{constructor(e){this.manager=e!==void 0?e:Ud,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let a=this;return new Promise(function(i,r){a.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Mo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kr=class extends Qa{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Yr=class extends Kr{constructor(e,t,a){super(e,a),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qa.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},zc=new rt,gd=new ue,xd=new ue,_o=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.mapType=pl,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pi,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new Zi(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;gd.setFromMatrixPosition(e.matrixWorld),t.position.copy(gd),xd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,a,i){zc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),a.setFromProjectionMatrix(zc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,s=i?i.z/r.x:1,c=i?i.w/r.y:1,h=i?i.x/r.x:0,l=i?i.y/r.y:0;e.coordinateSystem===Aa||e.reversedDepth?t.set(.5*s,0,0,.5*s+h,0,.5*c,0,.5*c+l,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+h,0,.5*c,0,.5*c+l,0,0,.5,.5,0,0,0,1),t.multiply(zc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$s=new ue,eo=new $t,Za=new ue,Zr=class extends Qa{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($s,eo,Za),Za.x===1&&Za.y===1&&Za.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($s,eo,Za.set(1,1,1)).invert()}updateWorldMatrix(e,t,a=!1){let i=super.updateWorldMatrix(e,t,a);return this.matrixWorld.decompose($s,eo,Za),Za.x===1&&Za.y===1&&Za.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($s,eo,Za.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Fn=new ue,yd=new Vt,vd=new Vt,Qr=class extends Zr{constructor(e=50,t=1,a=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=a,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Wr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wr*2*Math.atan(Math.tan(jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,a){Fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fn.x,Fn.y).multiplyScalar(-e/Fn.z),Fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(Fn.x,Fn.y).multiplyScalar(-e/Fn.z)}getViewSize(e,t){return this.getViewBounds(e,yd,vd),t.subVectors(vd,yd)}setViewOffset(e,t,a,i,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=a,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(jr*.5*this.fov)/this.zoom,a=2*t,i=this.aspect*a,r=-.5*i,s=this.view;if(this.view!==null&&this.view.enabled){let h=s.fullWidth,l=s.fullHeight;r+=s.offsetX*i/h,t-=s.offsetY*a/l,i*=s.width/h,a*=s.height/l}let c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-a,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var er=class extends Zr{constructor(e=-1,t=1,a=1,i=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=a,this.bottom=i,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,a,i,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=a,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=a-e,s=a+e,c=i+t,h=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,s=r+l*this.view.width,c-=p*this.view.offsetY,h=c-p*this.view.height}this.projectionMatrix.makeOrthographic(r,s,c,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},il=class extends _o{constructor(){super(new er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$r=class extends Kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qa.DEFAULT_UP),this.updateMatrix(),this.target=new Qa,this.shadow=new il}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var yl="\\[\\]\\.:\\/",Bu=new RegExp("["+yl+"]","g"),vl="[^"+yl+"]",ju="[^"+yl.replace("\\.","")+"]",Gu=/((?:WC+[\/:])*)/.source.replace("WC",vl),Vu=/(WCOD+)?/.source.replace("WCOD",ju),Hu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vl),Wu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vl),qu=new RegExp("^"+Gu+Vu+Hu+Wu+"$"),Xu=["material","materials","bones","map"],to=["__proto__","constructor","prototype"],rl=class{constructor(e,t,a){let i=a||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let a=this._targetGroup.nCachedObjects_,i=this._bindings[a];i!==void 0&&i.getValue(e,t)}setValue(e,t){let a=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=a.length;i!==r;++i)a[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,a=e.length;t!==a;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,a=e.length;t!==a;++t)e[t].unbind()}},lt=class u{constructor(e,t,a){this.path=t,this.parsedPath=a||u.parseTrackName(t),this.node=u.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,a){return e&&e.isAnimationObjectGroup?new u.Composite(e,t,a):new u(e,t,a)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bu,"")}static parseTrackName(e){let t=qu.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let a={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=a.nodeName&&a.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=a.nodeName.substring(i+1);Xu.indexOf(r)!==-1&&(a.nodeName=a.nodeName.substring(0,i),a.objectName=r)}if(a.propertyName===null||a.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return a}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let a=e.skeleton.getBoneByName(t);if(a!==void 0)return a}if(e.children){let a=function(r){for(let s=0;s<r.length;s++){let c=r[s];if(c.name===t||c.uuid===t)return c;let h=a(c.children);if(h)return h}return null},i=a(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let a=this.resolvedProperty;for(let i=0,r=a.length;i!==r;++i)e[t++]=a[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let a=this.resolvedProperty;for(let i=0,r=a.length;i!==r;++i)a[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let a=this.resolvedProperty;for(let i=0,r=a.length;i!==r;++i)a[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let a=this.resolvedProperty;for(let i=0,r=a.length;i!==r;++i)a[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,a=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=u.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(to.includes(a)||to.includes(t.objectIndex)||to.includes(i)||to.includes(r)){Pt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(a){let l=t.objectIndex;switch(a){case"materials":if(!e.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let p=0;p<e.length;p++)if(e[p].name===l){l=p;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[a]===void 0){Pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[a]}if(l!==void 0){if(e[l]===void 0){Pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let s=e[i];if(s===void 0){let l=t.nodeName;Pt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(s[r]===void 0){Pt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}h=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(h=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lt.Composite=rl;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $m=new Float32Array(1);var sl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,a,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,a,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let a=0;a<4;a++)this.elements[a]=e[a+t];return this}set(e,t,a,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=a,r[3]=i,this}};var Md=new ue,ao=new ue,Xi=new ue,Ji=new ue,Bc=new ue,Ju=new ue,Ku=new ue,es=class{constructor(e=new ue,t=new ue){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Md.subVectors(e,this.start),ao.subVectors(this.end,this.start);let a=ao.dot(ao);if(a===0)return 0;let r=ao.dot(Md)/a;return t&&(r=Le(r,0,1)),r}closestPointToPoint(e,t,a){let i=this.closestPointToPointParameter(e,t);return this.delta(a).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=Ju,a=Ku){let i=10000000000000001e-32,r,s,c=this.start,h=e.start,l=this.end,p=e.end;Xi.subVectors(l,c),Ji.subVectors(p,h),Bc.subVectors(c,h);let M=Xi.dot(Xi),y=Ji.dot(Ji),g=Ji.dot(Bc);if(M<=i&&y<=i)return t.copy(c),a.copy(h),t.distanceToSquared(a);if(M<=i)r=0,s=g/y,s=Le(s,0,1);else{let x=Xi.dot(Bc);if(y<=i)s=0,r=Le(-x/M,0,1);else{let m=Xi.dot(Ji),w=M*y-m*m;w!==0?r=Le((m*g-x*y)/w,0,1):r=0,s=(m*r+g)/y,s<0?(s=0,r=Le(-x/M,0,1)):s>1&&(s=1,r=Le((m-x)/M,0,1))}}return t.copy(c).addScaledVector(Xi,r),a.copy(h).addScaledVector(Ji,s),t.distanceToSquared(a)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var un=Yu();function Yu(){let u=new ArrayBuffer(4),e=new Float32Array(u),t=new Uint32Array(u),a=new Uint32Array(512),i=new Uint32Array(512);for(let h=0;h<256;++h){let l=h-127;l<-27?(a[h]=0,a[h|256]=32768,i[h]=24,i[h|256]=24):l<-14?(a[h]=1024>>-l-14,a[h|256]=1024>>-l-14|32768,i[h]=-l-1,i[h|256]=-l-1):l<=15?(a[h]=l+15<<10,a[h|256]=l+15<<10|32768,i[h]=13,i[h|256]=13):l<128?(a[h]=31744,a[h|256]=64512,i[h]=24,i[h|256]=24):(a[h]=31744,a[h|256]=64512,i[h]=13,i[h|256]=13)}let r=new Uint32Array(2048),s=new Uint32Array(64),c=new Uint32Array(64);for(let h=1;h<1024;++h){let l=h<<13,p=0;for(;(l&8388608)===0;)l<<=1,p-=8388608;l&=-8388609,p+=947912704,r[h]=l|p}for(let h=1024;h<2048;++h)r[h]=939524096+(h-1024<<13);for(let h=1;h<31;++h)s[h]=h<<23;s[31]=1199570944,s[32]=2147483648;for(let h=33;h<63;++h)s[h]=2147483648+(h-32<<23);s[63]=3347054592;for(let h=1;h<64;++h)h!==32&&(c[h]=1024);return{floatView:e,uint32View:t,baseTable:a,shiftTable:i,mantissaTable:r,exponentTable:s,offsetTable:c}}function Zu(u){Math.abs(u)>65504&&Ft("DataUtils.toHalfFloat(): Value out of range."),u=Le(u,-65504,65504),un.floatView[0]=u;let e=un.uint32View[0],t=e>>23&511;return un.baseTable[t]+((e&8388607)>>un.shiftTable[t])}function Qu(u){let e=u>>10;return un.uint32View[0]=un.mantissaTable[un.offsetTable[e]+(u&1023)]+un.exponentTable[e],un.floatView[0]}var jn=class{static toHalfFloat(e){return Zu(e)}static fromHalfFloat(e){return Qu(e)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");var $u=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eb=`#ifdef USE_ALPHAHASH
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
#endif`,tb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ab=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ib=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rb=`#ifdef USE_AOMAP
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
#endif`,sb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ob=`#ifdef USE_BATCHING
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
#endif`,cb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,db=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fb=`#ifdef USE_IRIDESCENCE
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
#endif`,ub=`#ifdef USE_BUMPMAP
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
#endif`,bb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_b=`#define PI 3.141592653589793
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
} // validated`,wb=`vec3 transformedNormal = objectNormal;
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
#endif`,Sb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ab=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Eb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ib=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cb=`#ifdef USE_ENVMAP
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
#endif`,kb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Pb=`#ifdef USE_ENVMAP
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
#endif`,Nb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Db=`#ifdef USE_ENVMAP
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
#endif`,Fb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ub=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ob=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zb=`#ifdef USE_GRADIENTMAP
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
}`,Bb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Hb=`#ifdef USE_ANISOTROPY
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
#endif`,Wb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kb=`PhysicalMaterial material;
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
#endif`,Yb=`uniform sampler2D dfgLUT;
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
}`,Zb=`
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
#endif`,Qb=`#if defined( RE_IndirectDiffuse )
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
#endif`,$b=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ep=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ap=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ip=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,op=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cp=`#if defined( USE_POINTS_UV )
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
#endif`,lp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fp=`#if defined( USE_MORPHCOLORS )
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
#endif`,up=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bp=`#ifdef USE_MORPHTARGETS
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
#endif`,pp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mp=`#ifdef USE_NORMALMAP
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
#endif`,_p=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ap=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ep=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ip=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Np=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Up=`float getShadowMask() {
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
}`,Op=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zp=`#ifdef USE_SKINNING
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
#endif`,Bp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jp=`#ifdef USE_SKINNING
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
#endif`,Gp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qp=`#ifdef USE_TRANSMISSION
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
#endif`,Xp=`#ifdef USE_TRANSMISSION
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
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$p=`uniform sampler2D t2D;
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
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tm=`uniform float backgroundBlurriness;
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
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`#include <common>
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
}`,rm=`#if DEPTH_PACKING == 3200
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
}`,sm=`#define DISTANCE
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
}`,om=`#define DISTANCE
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
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hm=`uniform float scale;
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
}`,dm=`uniform vec3 diffuse;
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
}`,fm=`#include <common>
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
}`,um=`uniform vec3 diffuse;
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
}`,bm=`#define LAMBERT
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
}`,pm=`#define LAMBERT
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
}`,mm=`#define MATCAP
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
}`,gm=`#define MATCAP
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
}`,xm=`#define NORMAL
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
}`,ym=`#define NORMAL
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
}`,vm=`#define PHONG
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
}`,Mm=`#define PHONG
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
}`,_m=`#define STANDARD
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
}`,wm=`#define STANDARD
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
}`,Sm=`#define TOON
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
}`,Am=`#define TOON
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
}`,Em=`uniform float size;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Rm=`#include <common>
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
}`,Im=`uniform vec3 color;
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
}`,Cm=`uniform float rotation;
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
}`,km=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:$u,alphahash_pars_fragment:eb,alphamap_fragment:tb,alphamap_pars_fragment:ab,alphatest_fragment:nb,alphatest_pars_fragment:ib,aomap_fragment:rb,aomap_pars_fragment:sb,batching_pars_vertex:ob,batching_vertex:cb,begin_vertex:lb,beginnormal_vertex:hb,bsdfs:db,iridescence_fragment:fb,bumpmap_pars_fragment:ub,clipping_planes_fragment:bb,clipping_planes_pars_fragment:pb,clipping_planes_pars_vertex:mb,clipping_planes_vertex:gb,color_fragment:xb,color_pars_fragment:yb,color_pars_vertex:vb,color_vertex:Mb,common:_b,defaultnormal_vertex:wb,displacementmap_pars_vertex:Sb,displacementmap_vertex:Ab,emissivemap_fragment:Eb,emissivemap_pars_fragment:Tb,colorspace_fragment:Rb,colorspace_pars_fragment:Ib,envmap_fragment:Cb,envmap_common_pars_fragment:kb,envmap_pars_fragment:Pb,envmap_pars_vertex:Nb,envmap_physical_pars_fragment:Hb,envmap_vertex:Db,fog_vertex:Fb,fog_pars_vertex:Lb,fog_fragment:Ub,fog_pars_fragment:Ob,gradientmap_pars_fragment:zb,lightmap_pars_fragment:Bb,lights_lambert_fragment:jb,lights_lambert_pars_fragment:Gb,lights_pars_begin:Vb,lights_toon_fragment:Wb,lights_toon_pars_fragment:qb,lights_phong_fragment:Xb,lights_phong_pars_fragment:Jb,lights_physical_fragment:Kb,lights_physical_pars_fragment:Yb,lights_fragment_begin:Zb,lights_fragment_maps:Qb,lights_fragment_end:$b,lightprobes_pars_fragment:ep,logdepthbuf_fragment:tp,logdepthbuf_pars_fragment:ap,logdepthbuf_pars_vertex:np,logdepthbuf_vertex:ip,map_fragment:rp,map_pars_fragment:sp,map_particle_fragment:op,map_particle_pars_fragment:cp,metalnessmap_fragment:lp,metalnessmap_pars_fragment:hp,morphinstance_vertex:dp,morphcolor_vertex:fp,morphnormal_vertex:up,morphtarget_pars_vertex:bp,morphtarget_vertex:pp,normal_fragment_begin:mp,normal_fragment_maps:gp,normal_pars_fragment:xp,normal_pars_vertex:yp,normal_vertex:vp,normalmap_pars_fragment:Mp,clearcoat_normal_fragment_begin:_p,clearcoat_normal_fragment_maps:wp,clearcoat_pars_fragment:Sp,iridescence_pars_fragment:Ap,opaque_fragment:Ep,packing:Tp,premultiplied_alpha_fragment:Rp,project_vertex:Ip,dithering_fragment:Cp,dithering_pars_fragment:kp,roughnessmap_fragment:Pp,roughnessmap_pars_fragment:Np,shadowmap_pars_fragment:Dp,shadowmap_pars_vertex:Fp,shadowmap_vertex:Lp,shadowmask_pars_fragment:Up,skinbase_vertex:Op,skinning_pars_vertex:zp,skinning_vertex:Bp,skinnormal_vertex:jp,specularmap_fragment:Gp,specularmap_pars_fragment:Vp,tonemapping_fragment:Hp,tonemapping_pars_fragment:Wp,transmission_fragment:qp,transmission_pars_fragment:Xp,uv_pars_fragment:Jp,uv_pars_vertex:Kp,uv_vertex:Yp,worldpos_vertex:Zp,background_vert:Qp,background_frag:$p,backgroundCube_vert:em,backgroundCube_frag:tm,cube_vert:am,cube_frag:nm,depth_vert:im,depth_frag:rm,distance_vert:sm,distance_frag:om,equirect_vert:cm,equirect_frag:lm,linedashed_vert:hm,linedashed_frag:dm,meshbasic_vert:fm,meshbasic_frag:um,meshlambert_vert:bm,meshlambert_frag:pm,meshmatcap_vert:mm,meshmatcap_frag:gm,meshnormal_vert:xm,meshnormal_frag:ym,meshphong_vert:vm,meshphong_frag:Mm,meshphysical_vert:_m,meshphysical_frag:wm,meshtoon_vert:Sm,meshtoon_frag:Am,points_vert:Em,points_frag:Tm,shadow_vert:Rm,shadow_frag:Im,sprite_vert:Cm,sprite_frag:km};var ye={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},Od={basic:{uniforms:ea([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:ea([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new pt(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:ea([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:ea([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:ea([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new pt(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:ea([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:ea([ye.points,ye.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:ea([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:ea([ye.common,ye.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:ea([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:ea([ye.sprite,ye.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:ea([ye.common,ye.displacementmap,{referencePosition:{value:new ue},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:ea([ye.lights,ye.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Od.physical={uniforms:ea([Od.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var Pm=new Ue;Pm.set(-1,0,0,0,1,0,0,0,1);var v8={[ol]:"LINEAR_TONE_MAPPING",[cl]:"REINHARD_TONE_MAPPING",[ll]:"CINEON_TONE_MAPPING",[hl]:"ACES_FILMIC_TONE_MAPPING",[fl]:"AGX_TONE_MAPPING",[ul]:"NEUTRAL_TONE_MAPPING",[dl]:"CUSTOM_TONE_MAPPING"};var M8=new Float32Array(16),_8=new Float32Array(9),w8=new Float32Array(4);var S8={[ol]:"Linear",[cl]:"Reinhard",[ll]:"Cineon",[hl]:"ACESFilmic",[fl]:"AgX",[ul]:"Neutral",[dl]:"Custom"};var A8={[_d]:"SHADOWMAP_TYPE_PCF",[wd]:"SHADOWMAP_TYPE_VSM"};var E8={[Td]:"ENVMAP_MODE_REFRACTION"};var T8={[Sd]:"ENVMAP_BLENDING_MULTIPLY",[Ad]:"ENVMAP_BLENDING_MIX",[Ed]:"ENVMAP_BLENDING_ADD"};var Nm=new Ue;Nm.set(-1,0,0,0,1,0,0,0,1);var R8=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function Ml(u){return typeof Float16Array<"u"?new Float16Array(u):Float32Array.from(new Uint16Array(u),e=>jn.fromHalfFloat(e))}async function zd(u,e){let t=Object.entries({...Oi.core,...u?Oi.lite:Oi.desktop}).sort((x,m)=>m[1][0]-x[1][0]);u&&t.sort((x,m)=>+("lite.json"in m[1][1])-+("lite.json"in x[1][1])||Number(Object.keys(m[1][1]).some(w=>/^\d+$/.test(w)))-Number(Object.keys(x[1][1]).some(w=>/^\d+$/.test(w))));let a=new Map,i=document.querySelector("#status"),r=document.querySelector("#bar"),s=t.reduce((x,m)=>x+m[1][0],0),c=0,h=0,l;try{l=await caches.open("sx12-runtime")}catch{}let p=window.delivery={total:s,initial:s,lite:u,network:h,loaded:c,full:!1};async function M(x,m,w){let _=0;await Promise.all(Array.from({length:m},async()=>{for(;_<x.length;){let[T,[k,f]]=x[_++],v="data/"+T+".bin";for(let S=0;;S++)try{let R=!S&&l&&await l.match(v).catch(()=>null),P=R||await fetch(v,{cache:S?"reload":"default"});if(!P.ok)throw Error("HTTP "+P.status);let B=l&&!R?P.clone():null,Y=0,Q;if(typeof DecompressionStream=="function"&&typeof TransformStream=="function"&&P.body?.pipeThrough){let he=P.body.pipeThrough(new TransformStream({transform(ee,$){Y+=ee.byteLength,$.enqueue(ee)}})).pipeThrough(new DecompressionStream("gzip"));Q=await new Response(he).arrayBuffer()}else{let he=await P.arrayBuffer();Y=he.byteLength;let{gunzipSync:ee}=await import("./inflate.js?v=16"),$=ee(new Uint8Array(he));Q=$.buffer.slice($.byteOffset,$.byteOffset+$.byteLength)}if(Y!==k)throw Error("\u4E0B\u8F7D\u4E0D\u5B8C\u6574");R||(p.network+=Y),B&&l.put(v,B).catch(()=>{}),await w(f,Q),p.loaded=c+=k;break}catch(R){if(S===2)throw Error("\u8D44\u6E90 "+T+" \xB7 "+R.message);await new Promise(P=>setTimeout(P,500+S*800))}}}))}let y=()=>{r.value=c/s,i.textContent="\u8F7D\u5165\u573A\u666F  \xB7  "+(c/1e6).toFixed(1)+" / "+(s/1e6).toFixed(1)+" MB"};y(),await M(t,u?6:7,(x,m)=>{for(let[w,[_,T]]of Object.entries(x)){let k=new Uint8Array(m,_,T);if(u&&/^\d+$/.test(w)){e(w,k);continue}a.set(w,k),u&&w==="lite.json"&&e(w,k)}c<s&&setTimeout(()=>{c<s&&y()},0)}),r.value=1;function g(x,m=!0){if(!a.has(x))throw Error("\u7F3A\u5C11\u8D44\u6E90 "+x);let w=a.get(x);return a.delete(x),m?w.slice():w}return{take:g,bytes:x=>g(x+".bin"),json:x=>JSON.parse(new TextDecoder().decode(g(x+".json",!1))),async finish(x,m){if(u){let w=Object.entries(Oi.distance),_=w.reduce((f,v)=>f+v[1][0],0);p.total+=_,m&&await new Promise(f=>requestAnimationFrame(()=>requestAnimationFrame(f)));let T=Promise.resolve(),k=performance.now();await M(w,m?2:5,(f,v)=>(T=T.then(async()=>{for(let[S,[R,P]]of Object.entries(f))m&&performance.now()-k>2&&(await new Promise(B=>requestAnimationFrame(B)),k=performance.now()),x(+S,new Uint8Array(v,R,P))}),T))}else{let w=Object.entries(Oi.upgrade),_=w.reduce((T,k)=>T+k[1][0],0);p.total+=_,await M(w,m?2:6,async(T,k)=>{m&&await new Promise(f=>requestAnimationFrame(f)),m&&(document.getElementById("quality").textContent="\u9AD8\u6E05\u6750\u8D28  "+Math.round(100*(c-s)/_)+"%");for(let[f,[v,S]]of Object.entries(T))x(+f,new Uint8Array(k,v,S))})}p.full=!0}}}async function _l(u){let e=new Blob([u],{type:"image/webp"}),t;try{t=await createImageBitmap(e,{colorSpaceConversion:"none"})}catch{t=new Image,t.src=URL.createObjectURL(e);try{await t.decode()}finally{URL.revokeObjectURL(t.src)}}let a=t.width,i=t.height,r=i/2,s,c;try{s=new OffscreenCanvas(a,i),c=s.getContext("2d",{willReadFrequently:!0})}catch{}if(c||(s=document.createElement("canvas"),s.width=a,s.height=i,c=s.getContext("2d",{willReadFrequently:!0})),!c)throw t.close?.(),Error("\u7EB9\u7406\u89E3\u7801\u5185\u5B58\u4E0D\u8DB3");c.drawImage(t,0,0),t.close?.();let h=c.getImageData(0,0,a,i).data;s.width=s.height=1;let l=[];for(let p=r;p;p>>=1){let M=new Uint8Array(p*p*4);for(let y=0;y<p;y++){let g=(i-2*p+y)*a*4;if(M.set(h.subarray(g,g+4*p),y*p*4),a>r)for(let x=0;x<p;x++)M[(y*p+x)*4+3]=h[g+4*(r+x)]}l.push(M)}return[r,l]}var Sl=["\u5317","\u4E1C\u5317","\u4E1C","\u4E1C\u5357","\u5357","\u897F\u5357","\u897F","\u897F\u5317"],tr=u=>String(u).padStart(2,"0"),Ao=u=>tr(Math.floor(u/60))+" : "+tr(u%60),Fm=[15.2,7.12,12.23,17.43,22.8,15.2],Lm=["\u663C\u591C\u6D41\u8F6C","\u6E05\u6668","\u65E5\u4E2D","\u843D\u65E5","\u6708\u591C","\u659C\u9633"],Um=["\u5929\u6C14\u6D41\u8F6C","\u653E\u6674","\u5C71\u5C9A","\u9635\u96E8","\u96E8\u540E"],Om=["\u5C71\u98CE","\u52B2\u98CE","\u9759\u98CE"],Gn=u=>Math.min(1,Math.max(u,0)),wl=u=>Gn(u)**2*(3-2*Gn(u)),Bd=u=>"Songxi.Zone01.Environment."+(u+1),ar=["\u65F6\u523B","\u663C\u591C\u5468\u671F","\u66DD\u5149","\u96E8\u91CF","\u96FE\u91CF","\u5730\u9762\u6E7F\u5EA6","\u5929\u6C14\u5468\u671F","\u57FA\u7840\u98CE\u529B","\u5439\u5411","\u9635\u98CE\u5E45\u5EA6","\u6C34\u6D41\u901F\u5EA6"].map((u,e)=>({name:u,y:[154,196,238,334,376,418,460,556,598,640,682][e],min:[0,30,-1.5,0,0,0,30,0,0,0,.2][e],max:[1439,900,1.5,1,1,1,900,2,359,1.5,2][e],step:[1,5,.05,.01,.01,.01,5,.01,1,.01,.05][e]}));function jd(u,e){switch(u){case 0:return Ao(Math.round(e));case 1:case 6:return e+" \u79D2";case 2:return(e>0?"+":"")+e.toFixed(2);case 8:return Sl[Math.round(e/45)%8]+" "+e+"\xB0";case 10:return e.toFixed(2)+"\xD7";default:return Math.round(e*100)+"%"}}var So=class{constructor(){this.slot=0,this.reset(),this.saved=Array.from({length:6},(e,t)=>{try{return!!localStorage.getItem(Bd(t))}catch{return!1}})}reset(e=15.2,t=0,a=.12,i=.56){this.v=[e*60,180,0,t,a,i,180,.86,70,1,1],this.mode=this.weather=this.wind=this.phase=this.t=this.stream=0,this.film=Gn(.96*t**.69+.48*i),this.water=Gn(.907*t+.165*t*t+.48*Gn((i-.59)/.41)),this.heading=20,this.velocity=[],this.saveAs=!1,this.note=""}get modes(){return[Lm[this.mode]||"\u5B9A\u65F6",Um[this.weather]||"\u81EA\u5B9A",Om[this.wind]||"\u81EA\u5B9A"]}get summary(){return Ao(Math.floor(this.v[0]))+"     F7  "+this.modes.join("     F@  ").replace("@","8").replace("@","9")+"     F2  \u73AF\u5883\u8C03\u8282"}set(e,t){let{min:a,max:i,step:r}=ar[e];this.v[e]=+Math.max(a,Math.min(i,Math.round(t/r)*r)).toFixed(3),this.note="",e===0&&(this.mode=-1),e>=3&&e<=5&&(this.weather=-1,this.velocity.fill(0,3,6)),e===7&&(this.wind=-1)}cycle(e){e===0&&(this.mode=(this.mode+1)%6,this.start=this.v[0],this.blend=0),e===1&&(this.weather=(this.weather+1)%5,this.phase=0),e===2&&(this.wind=(this.wind+1)%3)}button(e){this.note="",e===1&&(this.mode=this.mode===0?-1:0),e===2&&(this.weather=this.weather===0?-1:0),e===3&&this.cycle(2),e===4&&(this.saveAs=!this.saveAs),e===5&&(this.saveAs=!1,this.select(this.slot)),e===6&&(this.reset(),this.tell("\u5DF2\u6062\u590D\u663C\u591C\u548C\u5929\u6C14\u6D41\u8F6C"))}tell(e){this.note=e,this.until=performance.now()+1800}select(e){this.slot=e;let t=Bd(e),a=tr(e+1);try{if(this.saveAs)return this.saveAs=!1,localStorage.setItem(t,JSON.stringify({values:this.v,timeAuto:this.mode===0,weatherAuto:this.weather===0,phase:this.phase,wind:this.wind})),this.saved[e]=!0,this.tell("\u5DF2\u4FDD\u5B58\u5230\u9884\u8BBE "+a);let i=JSON.parse(localStorage.getItem(t));if(!i)return this.tell("\u7A7A\u4F4D   \xB7   \u70B9\u4FDD\u5B58\u5230\uFF0C\u518D\u70B9\u76EE\u6807\u7F16\u53F7");if(!Array.isArray(i.values)||i.values.length!==11||!i.values.every(Number.isFinite)||!Number.isFinite(i.phase)||![-1,0,1,2].includes(i.wind))throw Error();i.values.forEach((r,s)=>this.set(s,r)),this.mode=i.timeAuto?0:-1,this.weather=i.weatherAuto?0:-1,this.phase=i.phase%180,this.wind=i.wind,this.tell("\u5DF2\u8F7D\u5165\u9884\u8BBE "+a)}catch{this.tell("\u9884\u8BBE\u4E0D\u53EF\u7528\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u672C\u5730\u5B58\u50A8")}}tick(e){let t=this.v,a=this.phase;this.t+=e,this.stream+=e*t[10];let i=(p,M,y,g,x=1)=>{let m=2*e/g,w=1/(1+m+.48*m*m+.235*m*m*m),_=Math.max(-x*g,Math.min(x*g,M-y)),T=((this.velocity[p]||0)+2/g*_)*e;return this.velocity[p]=((this.velocity[p]||0)-2/g*T)*w,M-_+(_+T)*w};if(this.mode||(t[0]=(t[0]+e*1440/t[1])%1440),this.mode>0){let p=(Fm[this.mode]*60-this.start+2160)%1440-720;this.blend+=e/(1.45+.015*Math.abs(p)/4),t[0]=(this.start+p*wl(this.blend)+1440)%1440}let r=this.weather;r||(this.phase=a=(a+e*180/t[6])%180);let s=(p,M,y,g)=>wl((a-p)/(M-p))*wl((g-a)/(g-y));if(r>=0){let p=r===3?1:r===0?Math.max(s(11,26,47,64),.72*s(99,112,124,138)):0,M=r===2?1:r===3?.48:r===1?.035:.12+Math.max(.56*s(15,52,62,82),.85*s(93,119,130,156)),y=r===3?1:r===2?.66:r===1?.18:.56+Math.max(.44*s(13,32,59,98),.34*s(99,119,136,168));t[3]=i(3,t[3],p,1.26),t[4]=i(4,t[4],M,2.07),t[5]=i(5,t[5],y,y>t[5]?2.56:5.2)}let c=Gn(.96*t[3]**.69+.48*t[5]),h=Gn(.907*t[3]+.165*t[3]**2+.48*Gn((t[5]-.59)/.41));this.film+=(c-this.film)*(1-Math.exp(-e/(c>this.film?.93:6.8))),this.water+=(h-this.water)*(1-Math.exp(-e/(h>this.water?2.44:12.32)));let l=90-t[8]+57.296*t[9]*(.34*Math.sin(this.t*.114)+.23*Math.sin(this.t*.248+1.9)+(this.wind<0?0:t[3]*.24));this.heading=i(8,this.heading,this.heading+((l-this.heading+5400+180)%360-180),.68,96),this.wind>=0&&(t[7]=i(7,t[7],[.86+.57*t[3]-.21*t[4]+t[9]*.17*Math.sin(.39*this.t),1.76,0][this.wind],.72,1.55))}};var Gd=[[0,0,0],[0,213.6,80.39999999999999],[-52.8,14.399999999999999,85.2],[-7.26,13.607999999999999,99.24],[36,.432,106.8],[2.616,3.0119999999999996,12.96],[-1.488,.49199999999999994,12.9],[2.592,1.788,5.04],[39.6,-2.7432,107.244],[1.884,1.8239999999999998,103.116],[5.412,1.6440000000000001,15.672],[29.22,-1.0572,117.612],[-28.02,1.3128,98.52],[-1.224,2.6039999999999996,109.848],[-1.8239999999999998,.9432,109.608],[.156,2.784,84.36],[1.32,5.232,108.75599999999999],[38.58,2.124,115.092],[38.016,3.2039999999999997,112.52399999999999],[-1.2,4.296,174],[-.264,3.468,119.844],[52.559999999999995,-.66,114.18],[29.16,-.732,64.44],[-13.08,2.688,118.8],[0,5.808,102.84],[16.139999999999997,1.9799999999999998,113.75999999999999],[57.599999999999994,-.24,118.8],[2.856,1.884,104.28],[-2.6039999999999996,1.8239999999999998,103.68],[3.876,2.076,119.904],[10.5,2.7479999999999998,109.38000000000001],[-10.415999999999999,2.028,106.572],[7.571999999999999,2.796,120.94800000000001],[-3.7319999999999998,1.8479999999999999,119.36399999999999],[23.544,5.4959999999999996,206.988],[20.628,7.884,126.32399999999998]],Vd=[[0,0,0],[0,0,115.19999999999999],[3.5999999999999996,1.2,115.19999999999999],[7.199999999999999,2.496,120],[42,-1.68,115.19999999999999],[5.688,5.556,16.188],[0,.22799999999999998,19.2],[8.112,.9839999999999999,8.196],[43.199999999999996,-3.1319999999999997,113.196],[5.712,1.8239999999999998,108],[6.5280000000000005,1.9919999999999998,16.727999999999998],[30.924,-1.6320000000000001,120.49199999999999],[-25.104000000000003,1.788,103.28399999999999],[12,5.0352,115.19999999999999],[.84,.168,115.19999999999999],[0,5.832,90.48],[-9.216,2.784,102.6],[31.668,-2.208,117.624],[41.124,-3.2640000000000002,107.172],[12.719999999999999,3.948,180.936],[7.116,2.5559999999999996,107.72399999999999],[47.136,-2.1024,115.52399999999999],[34.8,-2.28,62.4],[-20.4,1.464,122.39999999999999],[10.799999999999999,1.68,116.39999999999999],[21.36,1.8719999999999999,108.24],[69.6,1.2,120],[6.5760000000000005,1.2,108],[-6.48,1.2,108],[7.74,.78,123.6],[15.888,4.044,98.592],[-15.347999999999999,2.328,98.508],[15.491999999999999,3.168,131.964],[-7.776,.9839999999999999,123.6],[18.552,5.412,219.6],[-8.52,4.644,109.692]],Al=["","\u5168\u533A\u9E1F\u77B0","\u897F\u5761\u89C6\u91CE","\u8425\u9662\u5165\u53E3","\u4E1C\u5CB8\u6865\u5934","\u6A90\u4E0B\u6597\u62F1","\u6E7F\u77F3\u53E4\u9053","\u6797\u4E0B\u6839\u77F3","\u6865\u4E0B\u56DE\u6D41","\u8425\u5899\u85E4\u8513","\u6731\u67F1\u6F06\u75D5","\u6797\u7F18\u65B0\u53F6","\u9752\u82D4\u7816\u5899","\u671B\u7BAD\u697C","\u6821\u573A\u77F3\u523B","\u8425\u95E8\u724C\u533E","\u53A9\u820D\u6728\u5792","\u6865\u5934\u6750\u8D28","\u6EAA\u77F3\u6C34\u5149","\u5317\u5173\u54E8\u5854","\u6B66\u5907\u8425\u623F","\u6865\u4E1C\u77F3\u69DB","\u6EAA\u6865\u897F\u5CB8","\u5C04\u5703","\u5357\u95E8\u7EB5\u89C8","\u5175\u5668\u67B6","\u4E1C\u5CB8\u5C71\u811A","\u8F8E\u91CD\u8F66","\u5357\u95E8\u62D2\u9A6C","\u5317\u4FA7\u77F3\u5792","\u4E1C\u5357\u9F13\u4EAD","\u897F\u53A9","\u53CC\u5C42\u9A7F\u820D","\u8349\u6599\u69FD","\u5317\u5173\u504F\u95E8","\u897F\u5CAD"];var El=[],Tl=new Map;function Rl(u,e){let t=u+e;if(Tl.has(t))return Tl.get(t);let a=document.createElement("canvas"),i=u===6?416:128;a.width=a.height=i;let r=a.getContext("2d");if(!El[u]){let x=function(f,v,S){return S=Math.max(0,Math.min(1,S)),S*S*(3-2*S)},m=function([f,v],S,R=1){f=f*h+i/2,v=i/2-v*h,S*=h;for(let P=Math.max(0,Math.floor(v-S-1));P<Math.min(i,v+S+2);P++)for(let B=Math.max(0,Math.floor(f-S-1));B<Math.min(i,f+S+2);B++){let Y=255*R*Math.min(1,S+.52-Math.hypot(f-B,v-P));Y>c[P*i+B]&&(c[P*i+B]=Y)}},_=function(f,v,S,R,P,B,Y,Q=.14){for(let he=0;he<=212;he++){let ee=he/212,$=1-ee;m([f*$*$+2*S*ee*$+P*ee*ee,v*$*$+2*R*ee*$+B*ee*ee],Y*$+Q*ee)}},T=function(f,v,S,R,P){_(f,v,(f+S)/2,(v+R)/2,S,R,P,P)},k=function(f,v,S,R){for(let P=0;P<=420;P++)m(w(f+(v-f)*P/420,S),R)},c=El[u]=new Uint8ClampedArray(i*i),h=i*.01,{sin:l,cos:p,abs:M,max:y,PI:g}=Math,w=(f,v)=>[p(f)*v,l(f)*v];if(u==7||u==8)for(let f=0;f<i;f++)for(let v=0;v<i;v++){let S=v/i,R=M(f*2/i-1),P=u==7?(1-x(0,1,S))*(1-x(0,1,y(0,R*1.7-.7))):1-x(0,1,S);c[f*i+v]=Math.floor(P*255)}else if(u==6){for(let f=0;f<85;f++)for(let v=0;v<710;v++){let S=v/710,R=-1.79+S*(5.28+.74*l(f*9.14))+.16*l(f*52),P=43+2.62*l(812.43*f)+1.3*l(49*f)*(1-S)+.42*l(7*R);m(w(R,P),.22+.27*p(f)*p(f),(.19+.68*M(l(f*139)))*(1-.64*S))}for(let f=0;f<69;f++)m(w(f*.07-1.3,44+4.21*l(f*51)),.19+.48*M(p(f)),.77)}else if(u==5){k(.39,2.75,44,1.1),k(3.54,5.89,44,1.1);for(let f=0;f<3;f++){let v=f*2.094;for(let S=0;S<180;S++){let R=S/180;m(w(v+2.97*R,4+32*R),.41+3.71*l(R*g))}}}else if(u==0)_(-26,29,15,5,33,-34,5),_(-27,18,6,1,23,-28,1.55),T(-30,11,-14,34,2),T(-24,23,-38,34,2.8),_(-35,1,4,6,32,32,2.4);else if(u==1)_(-31,29,-7,9,37,-34,4.8),_(-35,10,-11,0,14,-24,2.5),_(-7,29,16,6,38,-12,2.2),T(20,-21,35,-34,1),T(37,-34,31,-19,2);else if(u==2){for(let f=0;f<3;f++){let v=-25+f*18;_(v,30,v+28,-5,v+4,-35,4.1)}_(-35,2,-5,-14,35,0,2),_(-36,16,-2,1,34,12,1.7)}else if(u==3)_(-35,-23,14,-19,36,-1,3),_(36,-1,12,18,-27,34,3.2),_(9,0,-9,-12,-35,-9,3),_(9,0,-5,12,-32,18,3),T(-13,2,-34,3,1.3);else if(u==4)T(0,-36,0,32,2.5),_(0,-36,14,-5,1,11,3),_(-24,15,0,28,24,15,2.6),_(-29,-17,-51,17,1,30,3),_(27,25,51,-7,12,-22,3);else if(u==9){T(-23,-31,23,-31,3),T(-23,31,23,31,3);for(let f=-1;f<=1;f+=2)_(18*f,-28,19*f,-16,0,0,2.8,2),_(0,0,19*f,16,19*f,29,2,2.8);T(-11,23,11,23,2),T(-9,-17,9,-17,3)}else for(let f=-1;f<=1;f+=2)T(0,-36,36*f,0,2),T(0,36,36*f,0,2),T(5*f,-14,5*f,14,2.4),T(14*f,-5,14*f,5,2.4)}let s=r.createImageData(i,i);for(let c=0;c<i*i;c++)s.data[4*c+3]=El[u][c];return r.putImageData(s,0,0),r.globalCompositeOperation="source-in",r.fillStyle=e,r.fillRect(0,0,i,i),Tl.set(t,a),a}var Hd=["\u4E9A\u7D22","\u6C38\u6069","\u963F\u5361\u4E3D","\u614E","\u52AB","\u827E\u745E\u8389\u5A05","\u674E\u9752","\u8D75\u4FE1","\u6613","\u5B59\u609F\u7A7A"],zm=["\u8FDE\u65A9","\u65A9\u94A2\u95EA","\u98CE\u5899","\u8E0F\u524D\u65A9","\u72C2\u98CE\u7EDD\u606F\u65A9"],Wd=[3,7,9,10,11,0,-1],qd=[[149,739],[318,765],[304,627],[188,531],[70,568],[465,786],[453,636]],Ze="#faf6e0",Ee="#fccd83",Tt="#96ead0",Mt="#a6b8b5",Ba="#ff6638",$a="#0a1418e0",Lt="#c0a16475",pn="#08121300",Eo="#051014f6",mi=(u,e,t)=>Math.max(e,Math.min(u,t)),Il=u=>(u%360+540)%360-180,Cl=Math.PI/180;function Xd({hero:u,guards:e,ground:t,chests:a,exits:i,loot:r,play:s,clear:c,climate:h,cmd:l,get:p}){let M=document.querySelector("#overlay"),y=M.getContext("2d"),g=new Image,x=new Image;g.src="seal.png",x.onload=()=>{Te=!0},g.onload=()=>{Te=!0};let m=[],w=["\u9A7F\u888B","\u677E\u8102","\u6E21\u53E3\u8D27\u7269","\u5FA1\u53A9\u91D1\u5370","\u5BC6\u672D","\u5317\u5173","\u4E1C\u6E21","\u5B88\u5370\u76D1\u519B"],_=[60,140,120,320,200],T=()=>m.reduce((C,U)=>C+_[U],0),k=()=>m.reduce((C,U)=>_[C]<=_[U]?C:U),f="",v=!0,S=navigator.maxTouchPoints>1||/Android|iPhone|iPad/.test(navigator.userAgent)||matchMedia("(pointer:coarse)").matches||new URLSearchParams(location.search).has("touch"),R=0,P=0,B=-1,Y=!1,Q=[],he=[],ee=[-99,-99],$=1,ge=0,ie=1600,J=800,ve=0,Pe=0,Te=!0,Qe=120,oe,Oe,Me,Ge=0,Dt=()=>parseFloat(getComputedStyle(M).paddingLeft)||0;function Rt(){vi(),he=[],Te=!0}function Be(C){f=f===C?"":C,Rt(),h.saveAs=!1,h.note="",document.pointerLockElement&&document.exitPointerLock()}let mt=C=>C===0?!e[4].hp:C===1?m.includes(3):C===4&&r.has(4),Ce=()=>B<0?-1:B===4?4:B===3&&!r.has(2)?2:e[4].hp?7:m.includes(3)?B===3?6:5:3;function ht(C){return C===3&&e[4].hp?"\u5148\u51FB\u8D25\u5B88\u5370\u76D1\u519B":C>=5&&!m.includes(3)?e[4].hp?"\u5148\u51FB\u8D25\u5B88\u5370\u76D1\u519B":"\u53D6\u56DE\u5FA1\u53A9\u91D1\u5370\u540E\u64A4\u79BB":C===6&&!r.has(2)?"\u4E1C\u6E21\u9700\u8981\u6E21\u724C":C<5&&m.length===3&&_[C]<=_[k()]?"\u80CC\u5305\u5DF2\u6EE1\uFF0C\u73B0\u6709\u7269\u8D44\u4EF7\u503C\u66F4\u9AD8":""}function Vn(C){if(mt(C))return;let U=C===4?4:C===3&&!r.has(2)?2:-1;if(C!==B&&U>=0&&ht(U)){l("note","\u65E0\u6CD5\u66FF\u6362\u66F4\u9AD8\u4EF7\u503C\u7269\u8D44"),Be("");return}B=B===C?-1:C,Y=B>=0,Be("")}function pe(C,U,G,D,q){y.fillStyle=q,y.fillRect(C,U,G,D)}function st(C,U,G,D,q,ae){let ce=y.createLinearGradient(0,U,0,U+D);ce.addColorStop(0,q),ce.addColorStop(1,ae),pe(C,U,G,D,ce)}function Se(C,U,G,D,q,ae=Ze,ce="center",me=!1){let se=U+(ce==="center"?D/2:ce==="right"?D:0),be=G+1.139*q;y.font=q+"px "+(me?'"STXingkai","KaiTi","STKaiti","SimSun",serif':'"Microsoft YaHei","PingFang SC",sans-serif'),y.textAlign=ce,y.fillStyle="#000a",y.fillText(C,se+1,be+1,D),y.fillStyle=ae,y.fillText(C,se,be,D)}let qe=(C,U,G,D,q=Ze,ae=470)=>Se(C,U,G,ae,D,q,"left"),dt=(C,U,G,D,q,ae=Ze,ce="center")=>Se(C,U,G,D,q,ae,ce,!0);function gt(C,U,G,D,q){y.drawImage(Rl(C,q),U-D/2,G-D/2,D,D)}function Jt(C,U,G,D,q=!1){y.save(),y.translate(C+(q?G:0),U),y.scale(q?-1:1,1),y.drawImage(Rl(7,"#061013db"),0,0,G,D),y.restore()}function _t(C,U,G,D){y.save(),y.translate(C,U),y.rotate(Math.PI/4),pe(-G/2,-G/2,G,G,D),y.restore()}function Ne(C,U,G,D=7){_t(C,U,1.6*D,G),_t(C,U,D,$a),_t(C,U,.43*D,G)}function nr(C,U,G,D){if(x.src||(x.src="goods.png"),!x.naturalWidth)return;let q=x.naturalWidth/3,ae=x.naturalHeight/2;y.drawImage(x,(C%3+.008)*q,(Math.floor(C/3)+.008)*ae,q*.984,ae*.984,U-D/2,G-D/2,D,D)}function Kt(C,U,G,D,q,ae="",ce=!1){return he.push({x:C,y:U,w:G,h:D,action:q,title:ae,round:ce}),ee[0]>=C&&ee[0]<=C+G&&ee[1]>=U&&ee[1]<=U+D}function aa(C,U,G,D,q,ae,ce=!1,me=21){let se=Kt(U,G,D,q,ae,C);pe(U,G,D,q,ce||se?Ee:"#c8af7a80"),st(U+1,G+1,D-2,q-2,ce?"#d2aa67":se?"#38423a":"#132124f0",ce?Ee:$a),Se(C,U,G+q/2-me*.74,D,me,ce?"#19120b":Ze)}function xi(C,U,G,D,q,ae,ce,me){pe(C-2,U-2,G+4,D+4,"#020a0cd9"),pe(C,U,G,D,"#54352d"),pe(C,U,G*ae,D,"#deac77"),pe(C,U,G*q,D,ce);for(let se=1;se<me;se++)pe(C+G*se/me,U,1,D,"#0005")}let yi=C=>{R=(C+10)%10,P=R?performance.now()+1800:0,Te=!0};function Co(){let C=450+innerHeight/(2*$),U=900-C,G=J-652,D=C-163,q="#f1cb86",ae="#fff1cf";st(0,U,ie,162,"#030708bd",pn),Jt(-12,U-8,396,128),gt(6,65,U+58,59,q),dt("\u58F9",41,U+34,48,27,ae),dt("\u677E\u6EAA\u524D\u54E8",111,U+24,226,38,ae,"left"),qe("\u5FA1\u9A6C\u76D1   /   \u5916\u5C71\u9053",115,U+76,15,q),Se(S?"\u8F7B\u89E6\u9009\u62E9\u884C\u8005    \xB7    \u62D6\u52A8\u8F6C\u8EAB":"\u62D6\u52A8\u65CB\u8F6C\u89D2\u8272     \xB7     \u53F3\u952E\u590D\u4F4D",ie-444,U+36,395,16,Ze,"right"),st(0,C-317,ie,176,pn,"#050b0ced"),Jt(G-42,C-247,353,89),st(0,C-141,ie,141,$a,Eo),pe(G,D,1304,1,Lt),Ne(G,D,q,4),Ne(G+1304,D,q,4),dt("\u4E9A\u7D22",G,D-69,242,44,ae,"left"),pe(G+104,D-43,1,21,Lt),qe("\u75BE\u98CE\u5251\u8C6A",G+123,D-47,19,q),oe.notice>0?Se(oe.text,G+534,D-47,465,22,q,"right"):Me<P?(y.globalAlpha=mi((P-Me)/250,0,1),Se(Hd[R]+"   \xB7   \u656C\u8BF7\u671F\u5F85",G+534,D-47,465,22,q,"right"),y.globalAlpha=1):Se(S?"\u8F7B\u89E6\u9875\u7B7E\u67E5\u770B":"A    /    D     \u6D4F\u89C8\u884C\u8005",G+652,D-42,350,16,Ze,"right"),Hd.forEach((be,_e)=>{let Je=G+101*_e,Ye=C-141,ba=Kt(Je,Ye,94,104,()=>yi(_e),be),Mi=Me<P&&_e===R,rr=Mi||!_e?q:ba?Ee:"#948c7358",sr=Mi?ae:ba?q:"#a8b5acd1";pe(Je,Ye,94,104,rr);let pa=_e?1:2;pe(Je+pa,Ye+pa,94-pa*2,104-pa*2,Eo),_e?(st(Je+1,Ye+1,92,74,Mi?"#614523b0":"#323e3a71",pn),gt(6,Je+47,Ye+38,62,"#cab88530"),dt(be[0],Je,Ye+18,94,32,sr),gt(9,Je+82,Ye+13,15,rr)):(g.naturalWidth&&y.drawImage(g,Je+2,Ye+2,90,73),st(Je+2,Ye+39,90,37,pn,"#24190fb0"),st(Je+2,Ye+66,90,36,"#5c391b2a","#795324ed"),Ne(Je+47,Ye-2,q)),Se(be,Je,Ye+73,94,17,_e?sr:ae)});let ce=G+1042,me=C-132,se=Kt(ce,me,262,65,()=>l("start"),"\u8FDB\u5165\u677E\u6EAA");pe(ce-4,me-4,270,73,Lt),pe(ce-3,me-3,268,71,Eo),st(ce,me,262,65,se?ae:q,se?q:"#ce9d52"),Ne(ce+21,me+32,$a,5),Ne(ce+241,me+32,$a,5),dt("\u8FDB\u5165\u677E\u6EAA",ce,me+7,262,31,Eo),Se(S?"\u8F7B\u89E6\u51FA\u53D1":"ENTER   \u51FA\u53D1       ESC   \u9000\u51FA",ce,me+77,262,15)}function ts(){let C=f==="pack",U=r.has(2);if(pe(0,-500,ie,1900,"#030809bf"),pe(J-461,76,922,707,"#0a1517f9"),st(J-461,76,922,166,"#223130e6",pn),pe(J-461,76,922,2,Ee),pe(J-461,781,922,1,Lt),aa("\u968F\u8EAB\u884C\u56CA   B",J-438,101,187,70,()=>{C||Be("pack")},C,24),aa("\u524D\u54E8\u4EFB\u52A1   J",J-241,101,187,70,()=>{C&&Be("job")},!C,24),Se(C?"\u5DF2\u643A\u5E26   "+m.length+" / 3     \xB7     \u4EF7\u503C   "+T():"\u593A\u5370    /    "+Oe,J+49,116,355,24,Ee,"right"),C){pe(J-413,215,826,1,Lt);for(let G=0;G<3;G++){let D=J+278*(G-1),q=m[G],ae=q===3?Ee:q===2?Tt:Ze,ce=q!=null;if(pe(D-129,256,258,330,ce?Ee:"#6e948c54"),pe(D-128,257,256,328,"#0b1617"),st(D-126,259,252,231,ce?"#45462e9e":"#1e313066",pn),qe("0"+(G+1),D-106,270,18,ce?Ee:Mt),!ce){_t(D,395,60,Lt),_t(D,395,58,$a),Ne(D,395,Lt,6),Se("\u7A7A \u4F4D",D-120,484,240,20,Mt);continue}gt(6,D,370,209,ae+"19"),nr(q,D,367,169),Se(w[q],D-122,456,244,26,ae),pe(D-85,510,170,1,Lt),Ne(D,510,Ee,4),Se("\u4EF7\u503C   "+_[q],D-125,526,250,20,ae)}U&&nr(5,J-213,623,60),Se(m.length?m.includes(3)?"\u5DF2\u83B7\u5FA1\u53A9\u91D1\u5370\uFF0C\u53EF\u524D\u5F80\u5317\u5173\u64A4\u79BB":U?"\u5DF2\u53D6\u5F97\u4E1C\u6E21\u6E21\u724C":"\u641C\u53D6\u7269\u8D44\u53EF\u56DE\u590D\u6C14\u8840":"\u5C1A\u672A\u641C\u53D6\u7269\u8D44",J-400,607,800,20,Tt),pe(J-413,669,826,1,Lt),Se("\u884C\u56CA\u88C5\u6EE1\u540E\uFF0C\u4EF7\u503C\u66F4\u9AD8\u7684\u65B0\u7269\u8D44\u4F1A\u66FF\u6362\u4EF7\u503C\u6700\u4F4E\u7684\u4E00\u4EF6\u3002",J-420,705,840,19,Mt)}else{let G=["\u51FB\u8D25\u6821\u573A\u76D1\u519B\uFF0C\u89E3\u9664\u91D1\u5370\u5C01\u9501","\u51FB\u8D25\u76D1\u519B\u540E\uFF0C\u641C\u53D6\u56DB\u53F7\u7BB1\u7684\u5FA1\u53A9\u91D1\u5370","\u643A\u5FA1\u53A9\u91D1\u5370\u51FA\u5317\u5173\uFF0C\u5B88\u4F4F 4 \u79D2",U?"\u643A\u5FA1\u53A9\u91D1\u5370\u548C\u6E21\u724C\u64A4\u79BB\uFF0C\u5B88\u4F4F 2 \u79D2":"\u4ECE\u4E1C\u6EAA\u4E09\u53F7\u7BB1\u53D6\u6E21\u724C\uFF0C\u518D\u643A\u91D1\u5370\u6E21\u6CB3","\u641C\u53D6\u5317\u5854\u9644\u8FD1\u4E94\u53F7\u7BB1\u7684\u5BC6\u672D"];["\u65A9\u5C06","\u593A\u5370","\u5317\u5173","\u4E1C\u6E21","\u5BC6\u672D"].forEach((D,q)=>{let ae=224+87*q,ce=mt(q),me=B===q;me&&st(J-413,ae-3,826,85,"#634b2069",pn),pe(J-413,ae-4,826,1,Lt),Ne(J-390,ae+37,ce?Tt:me?Ee:Mt,10),dt(D,J-354,ae+11,119,29,ce?Tt:Ze,"left"),q&&nr(q===4?4:q===3?5:3,J-249,ae+38,56),qe(G[q],J-203,ae+21,20,ce?Tt:Ze,442),ce?Se(q===4&&!m.includes(4)?"\u5DF2\u641C\u53D6":"\u5DF2\u5B8C\u6210",J+247,ae+20,164,21,Tt):aa(me?"\u53D6\u6D88\u8FFD\u8E2A":"\u8FFD\u8E2A",J+247,ae+11,164,65,()=>Vn(q),me)}),pe(J-413,655,826,1,Lt),qe(B<0?"\u9009\u62E9\u4E00\u9879\u76EE\u6807\u540E\uFF0C\u5730\u9762\u4F1A\u663E\u793A\u884C\u8FDB\u65B9\u5411\u3002":"\u518D\u6B21\u70B9\u51FB\u53EF\u53D6\u6D88\u8FFD\u8E2A\uFF0C\u7F3A\u5C11\u51ED\u8BC1\u65F6\u5148\u6307\u5411\u83B7\u53D6\u5730\u70B9\u3002",J-407,708,19,Mt),B>=0&&aa("\u5730\u9762\u8DEF\u5F15   "+(Y?"\u5F00":"\u5173"),J+211,689,204,67,()=>{Y=!Y})}}function ko(){pe(0,-500,ie,1900,"#05090ae3");let C=J-471,U=102,G=se=>C+(se+72)*3.7,D=se=>U+(192-se)*3.7;dt("\u677E\u6EAA\u524D\u54E8",C,29,176,38,Ze,"left"),pe(C,98,942,1,Ee),pe(C,817,942,1,Ee),qe("\u4E0A\u5317\u4E0B\u5357     \xB7     \u8303\u56F4  144 \xD7 192 m",C+608,50,17,Mt),pe(C,U,533,711,"#192a2d");for(let se=0;se<24;se++)for(let be=0;be<24;be++){let _e=t((6*be-69)*1.2,(se*8+4)*1.2)/1.2;_e>1&&pe(C+be*22.2,U+(23-se)*29.6,22.7,30,"rgba(156,150,79,"+_e*.031+")")}for(let se=0;se<=6;se++)pe(C+se*88.8,U,1,711,"#ffffff0e");for(let se=0;se<=8;se++)pe(C,U+se*88.8,533,1,"#ffffff0e");function q(se,be,_e){y.strokeStyle=_e,y.lineWidth=be,y.beginPath();for(let[Je,Ye]of se)y.lineTo(G(Je),D(Ye));y.stroke()}q(Array.from({length:38},(se,be)=>[34+2.7*Math.sin((39+be*3)*.075),39+be*3]),24,"#215c66");for(let se of[[[0,2],[0,190]],[[0,27],[-23,42],[-44,60],[-45,96],[-43,124],[-28,147],[0,167]],[[0,27],[24,52],[47,52],[48,96],[49,133],[22,133],[0,167]],[[-45,96],[48,96]],[[49,133],[66,133]],[[-28,147],[13,147]]])q(se,6,"#8f8a6e");for(let se of[52,96,133])q([[27,se],[41,se]],12,"#bf9e6b");for(let se of[-1,1])for(let be of[-1,1])q([[6*be,96+19*se],[20*be,96+19*se],[20*be,96+se*4]],6,Ba);i.forEach((se,be)=>Ne(G(se.x/1.2),D(se.z/1.2),!be||r.has(2)?Tt:Mt,11)),e.slice(5,7).map(se=>[se.x/1.2,se.z/1.2]).forEach(([se,be],_e)=>{if(e[5+_e]?.hp){for(let Je=-28;Je<=28;Je+=3){let Ye=(oe.faces[_e]+Je)*Cl;q([[se,be],[se+20*Math.sin(Ye),be+20*Math.cos(Ye)]],2.5,"#ff401255")}pe(G(se)-5,D(be)-5,10,10,Ba)}}),q(Q,2.5,Ze),a.forEach((se,be)=>{let _e=G(se.x/1.2),Je=D(se.z/1.2);_t(_e,Je,20,$a),Se(be+1,_e-16,Je-12,32,16,r.has(be)?Mt:Ee)}),qe("\u5317\u5173",C+285,U+24,16,Tt),qe("\u4E1C\u6E21",C+447,U+231,16,r.has(2)?Tt:Mt),qe("\u677E\u810A",C+42,U+310,17),qe("\u519B\u8425",C+190,U+302,17),qe("\u6EAA\u9053",C+443,U+290,17);let ae=u.x/1.2,ce=u.z/1.2;Ne(G(ae),D(ce),Ze,10),q([[ae,ce],[ae+6.48*Math.sin(oe.yaw),ce+6.48*Math.cos(oe.yaw)]],4,Ze);let me=C+586;qe("\u643A\u5E26\u7269\u8D44     "+m.length+" / 3       \u4EF7\u503C "+T(),me,107,21),_.forEach((se,be)=>{let _e=166+40*be;qe(be+1+"    "+w[be],me,_e,18,r.has(be)?Mt:Ee),qe(se,me+170,_e,18),qe(m.includes(be)?"\u643A\u5E26\u4E2D":r.has(be)?"\u5DF2\u820D\u5F03":"\u672A\u641C\u53D6",me+270,_e,16,m.includes(be)?Tt:Mt)}),qe("\u641C\u53D6\u7269\u8D44\u56DE\u590D 25 \u6C14\u8840\uFF0C\u91D1\u5370\u5728 4 \u53F7\u7BB1\u3002",me,374,16,Mt),pe(me,425,355,1,Mt),qe("\u5317\u5173     4 \u79D2     \u643A\u5E26\u5FA1\u53A9\u91D1\u5370",me,448,19,Tt),qe("\u4E1C\u6E21     2 \u79D2     "+(r.has(2)?"\u5DF2\u53D6\u5F97\u6E21\u724C":"\u9700\u5148\u641C\u53D6 3 \u53F7\u8D27\u7269"),me,493,19,r.has(2)?Tt:Ee),qe("\u7EA2\u6247\u533A\u4E3A\u5854\u54E8\u89C6\u91CE\uFF0C\u8B66\u6212\u6EE1\u683C\u4F1A\u62DB\u6765\u652F\u63F4\u3002",me,566,16,Ba),qe("\u8DF3\u4E0A\u5854\u53F0\u51FB\u8D25\u5178\u7C3F\uFF0C\u53EF\u89E3\u9664\u8BE5\u5854\u8B66\u6212\u3002",me,601,16),qe("\u767D\u7EBF\u8BB0\u5F55\u884C\u8D70\u8F68\u8FF9\uFF0C\u767D\u6807\u77ED\u7EBF\u6307\u5411\u955C\u5934\u524D\u65B9\u3002",me,667,16,Mt),qe("\u5269\u4F59  "+Oe+"     \u770B\u56FE\u65F6\u6682\u505C\u8BA1\u65F6",me,736,19),Se(h.summary+"          Tab   /   M      \u6536\u8D77\u5730\u56FE",0,840,ie,17,Ee)}function as(){let C=ie-444,U=h.modes;pe(C-4,25,426,854,"#0507077d"),pe(C,29,418,846,"#091618f3"),pe(C,29,418,2,Ee),pe(C,873,418,1,Lt),dt("\u6EAA\u5C71\u6C14\u8C61",C+21,37,201,32,Ze,"left"),Se("\u5B9E\u65F6\u9884\u89C8   \xB7   \u8BA1\u65F6\u6682\u505C",C+164,55,166,14,Mt);let G=[[337,47,60,33],[242,97,154,34],[242,277,154,34],[242,499,154,34],[22,790,108,41],[139,790,108,41],[256,790,140,41]];["\u5173\u95ED","F7    "+(h.mode?"\u56FA\u5B9A\u65F6\u523B":"\u663C\u591C\u6D41\u8F6C"),"F8    "+U[1],"F9    "+U[2],h.saveAs?"\u53D6\u6D88\u4FDD\u5B58":"\u4FDD\u5B58\u5230","\u91CD\u65B0\u8F7D\u5165","\u6062\u590D\u9ED8\u8BA4"].forEach((D,q)=>{let[ae,ce,me,se]=G[q],be=Kt(C+ae,ce,me,se,()=>q?h.button(q):Be(""),D),_e=[!1,!h.mode,!h.weather,h.wind!==2,h.saveAs][q];q>0&&q<=3&&(pe(C+22,ce-11,374,1,Lt),Ne(C+29,ce+se/2,Ee,4),qe(["\u65F6\u8FB0\u4E0E\u5149\u7167","\u6C14\u5019\u4E0E\u5730\u8868","\u98CE\u5411\u4E0E\u6EAA\u6D41"][q-1],C+46,ce+3,18,Ee)),pe(C+ae,ce,me,se,be?"#39463a":_e?"#133935":"#182728"),pe(C+ae,ce+se-1,me,1,be?Ee:Lt),Se(D,C+ae,ce+se/2-12,me,16,_e?Tt:be?Ee:Ze)}),ar.forEach(({name:D,min:q,max:ae,y:ce},me)=>{let se=h.v[me],be=Kt(C+110,ce-20,208,40,"slider"+me,D),_e=be?Ee:Tt,Je=195*mi((se-q)/(ae-q),0,1);be&&pe(C+12,ce-20,394,40,"#5e7d6e22"),qe(D,C+23,ce-13,17),pe(C+116,ce-3,195,6,"#34494a"),pe(C+116,ce-3,Je,6,_e),pe(C+116+Je-(be?7:5.5),ce-(be?12:9.5),be?14:11,be?24:19,_e),Se(jd(me,se),C+315,ce-12,80,16,_e,"right")}),pe(C+22,708,374,1,Lt),qe(h.saveAs?"\u8BF7\u9009\u62E9\u4FDD\u5B58\u4F4D\u7F6E   \xB7   \u5DF2\u6709\u9884\u8BBE\u5C06\u88AB\u8986\u76D6":"\u672C\u673A\u9884\u8BBE   \xB7   \u70B9\u7F16\u53F7\u5207\u6362",C+22,711,15,h.saveAs?Ee:Mt);for(let D=0;D<6;D++){let q=C+22+D*63,ae=D===h.slot,ce=h.saved[D],me=Kt(q,739,58,37,()=>h.select(D),"\u9884\u8BBE "+tr(D+1))?Ze:ae||h.saveAs?Ee:ce?Tt:Mt;pe(q,739,58,37,ae?"#473a24":"#17292b"),pe(q,774,58,2,ae?me:Lt),Se(tr(D+1),q,744,ce?45:58,17,me),ce&&Ne(q+44,757,me,3.4)}Se(h.note&&Me<h.until?h.note:"\u62D6\u52A8\u8C03\u8282    \xB7    \u6EDA\u8F6E\u5FAE\u8C03    \xB7    F2 / Esc \u6536\u8D77",C,839,418,15,Mt)}function Po(){let C=!oe.finish;pe(0,-500,ie,1900,"#04080ccc"),gt(6,J,369,446,"#c9ad6b2b"),gt(5,J,148,58,Ee),Se("\u677E \u6EAA \u524D \u54E8     /     01",0,196,ie,20,Ee),dt(C?"\u6682\u65F6\u4F11\u6574":oe.ending,0,255,ie,46,C?Ze:oe.won?Tt:Ba),Se("\u643A\u5E26   "+(m.length?m.map(U=>w[U]).join("   \xB7   "):"\u7A7A"),0,377,ie,19),Se((C?"\u5F53\u524D\u4EF7\u503C  "+T():"\u6210\u529F\u5E26\u51FA  "+(oe.won?T():0))+"       \u8DEF\u7A0B  "+Math.round(oe.metres)+" m       \u7528\u65F6  "+Math.round(oe.elapsed)+" \u79D2       \u6700\u9AD8\u8B66\u6212  "+Math.round(oe.peak)+"%",0,442,ie,21),C&&(Se(h.summary,0,506,ie,17),S&&Kt(J-380,480,760,87,()=>Be("env"),"\u6C14\u8C61")),["\u7EE7\u7EED   Esc","\u91CD\u5F00   R","\u6362\u89D2\u8272   C","\u9000\u51FA   Q"].forEach((U,G)=>{(G||C)&&aa(U,J-412+G*211,590,192,72,()=>G?l(["","reset","hall","exit"][G]):Be(""),G===1)})}function No(){let C=ie-Pe-73,U="#fff1cf";["\u6682\u505C","\u8131\u56F0","GM"].forEach((ae,ce)=>{let me=142+ce*111,se=ce===1?()=>l("recover"):()=>Be(ce?"gm":"pause"),be=Kt(C-53,me-53,106,106,se,ae,!0);if(y.save(),y.translate(C,me),y.fillStyle=be?"#394541ec":"#09161bc9",y.strokeStyle="#ebca8baf",y.lineWidth=2,y.beginPath(),y.arc(0,0,45,0,Math.PI*2),y.fill(),y.stroke(),Ne(0,-45,Ee,4),!ce)for(let _e of[-11,4])pe(_e,-24,7,23,U);ce===1&&(y.beginPath(),y.lineWidth=4,y.strokeStyle=U,y.arc(0,-13,12,-3.05,1.85),y.stroke(),y.fillStyle=U,y.fill(new Path2D("M-19 -18L-12 -7L-4 -18Z"))),Se(ae,-45,ce===2?-21:1,90,ce===2?26:20,ce===2?Ee:U),y.restore()});let G=Math.max(423+ve,Math.min(J-25,ie-Pe-700)),D=ie-ve-Pe<1340?437:826,q=D<500?ve+198:G;st(q-174,D-42,348,84,"#142524cf","#060e13cc");for(let ae of[-42,41])pe(q-174,D+ae,348,1,"#e6bd7488");["\u5730\u56FE","\u80CC\u5305","\u4EFB\u52A1"].forEach((ae,ce)=>{let me=q+(ce-1)*116;Kt(me-58,D-51,116,102,()=>Be(["map","pack","job"][ce]),ae),ce&&pe(me-58,D-23,1,46,"#e9c88b77"),y.save(),y.translate(me-27,D),y.strokeStyle=Ee,y.lineWidth=2.3,y.lineJoin="round",y.stroke(new Path2D(["M-16 -12L-5 -16L5 -11L16 -15V12L5 16L-5 11L-16 15ZM-5 -16V11M5 -11V16","M-14 15V-6Q-14 -12 -7 -12H7Q14 -12 14 -6V15ZM-6 -12V-17H6V-12M-9 3H9V11H-9Z","M-12 -16H12V16H-12ZM-6 -8H6M-6 -1H6M-6 6H2"][ce])),y.restore(),Se(ae,me-7,D-17,62,23)})}function Do(){let C=J-434;st(C,108,868,684,"#152627fb","#060f12fb");for(let U of[108,791])pe(C,U,868,2,"#d6ad68");dt("\u677E\u6EAA  \xB7  \u8C03\u8BD5",C+44,143,300,35,Ee),Se(oe.res+"     "+oe.fps+" FPS   \xB7   \u6682\u505C\u4E2D",C+367,157,451,20,Ze,"right"),[["god","\u89D2\u8272\u65E0\u654C"],["instant","\u6280\u80FD\u65E0\u51B7\u5374"],["freeze","\u51BB\u7ED3\u654C\u4EBA"],["calm","\u505C\u6B62\u98CE\u573A"],["noFX","\u9690\u85CF\u6218\u6597\u7279\u6548"],["monitor","\u663E\u793A\u5E27\u7387"]].forEach(([U,G],D)=>{let q=oe.gm[U];aa(G+"    "+(q?"\u5F00":"\u5173"),C+46+D%2*398,232+Math.floor(D/2)*101,378,82,()=>l("debug",U),q,24)}),aa("\u6C14\u8C61\u4E0E\u73AF\u5883\u53C2\u6570",C+46,555,378,84,()=>Be("env"),!1,24),aa("\u5207\u6362\u89C2\u5BDF\u89C6\u89D2",C+444,555,378,84,()=>{Be(""),l("observe",1)},!1,24),aa("\u6062\u590D\u8C03\u8BD5\u9ED8\u8BA4\u503C",C+46,677,378,74,()=>l("debug","reset")),aa("\u7EE7\u7EED\u6E38\u620F",C+444,677,378,74,()=>Be(""),!0,24)}function ns(){let C=oe.hp>36?Tt:Ba;if(S){No();let U=198+ve,G=694;gt(6,U,G,255,"#d1bd94b0"),_t(U,G,136,"#02060742"),Kt(U-172,G-172,344,344,"stick","\u6447\u6746",!0),U+=87*oe.stick.x,G-=87*oe.stick.z,gt(6,U,G,91,Ze),Ne(U,G,Ee,23),Se(oe.stick.length()>.79?"\u75BE\u8DD1":"\u79FB\u52A8",134+ve,821,128,20),dt("\u4E9A\u7D22",51+ve,196,158,26,Ze,"left"),Se(oe.hp+" / 120",183+ve,205,148,19,Ze,"right"),xi(51+ve,246,280,9,oe.hp/120,Qe/120,C,6)}else{Jt(-15,722,488,190),Jt(ie-512,731,524,178,!0);let U=Math.min(239,ie*.203);gt(6,78,810,84,"#dcb877bf"),gt(5,78,810,53,Ze),dt("\u4E9A\u7D22",132,760,174,28,Ze,"left"),Se(oe.hp+"  /  120",132,775,U,15,Ze,"right"),xi(132,805,U,8,oe.hp/120,Qe/120,C,6),Ne(129,809,Ee,3.7),Ne(134+U,809,Ee,3.7);for(let G=0;G<2;G++)pe(132+(U+5)*G*.5,820,(U-5)*.5,3,G<oe.charge?Ee:"#f2d19647");oe.elapsed<22&&qe("\u7A7A\u683C  \u8DF3\u8DC3    \xB7    Shift  \u75BE\u8DD1    \xB7    E  \u4EA4\u4E92",132,836,14)}for(let U=0;U<(S?7:5);U++){let G=S?ie-Pe-qd[U][0]:ie-77-(4-U)*83,D=S?qd[U][1]:802,q=U?56:83,ae=Wd[U],ce=U>0&&U<5?oe.cool[ae]:0,me=oe.lock&&(oe.action===ae||!U&&oe.action<7||U===1&&oe.action===8),se=U===1&&oe.charge===2||U===4&&oe.airborne||U===6&&(oe.door||oe.near>=0),be=ce>0||U===4&&!oe.airborne,_e=be?Mt:se||me?Tt:Ee,Je=U===5?"\u8DF3\u8DC3":U===6?oe.door?"\u5F00\u5173\u95E8":"\u957F\u6309\u4EA4\u4E92":U===1&&oe.charge===2?"\u65CB\u98CE":zm[U];if(S){let Ye=U?62:88;Kt(G-Ye,D-Ye,Ye*2,Ye*2,"skill"+U,Je,!0),_t(G,D,q*1.39,"#060e0fae"),gt(6,G,D,q*2.19,_e),ce>0?Se(ce.toFixed(1),G-q,D-18,q*2,24):U<5?gt(U,G,D,U?62:92,be?Mt:Ze):dt(U===5?"\u8DC3":oe.door?"\u95E8":oe.near>=5?"\u64A4":"\u53D6",G-q,D-25,q*2,34,_e),U&&Se(Je,G-77,D+47,154,17)}else gt(6,G,D,me?74:67,_e),_t(G,D,40,"#050b0bde"),ce>0?(Se(ce.toFixed(1),G-31,D-14,62,18),pe(G-19,D+19,38*(1-ce/[1,1.05,4.8,1.55,5][U]),2,Ee)):gt(U,G,D,41,be?Mt:se||me?Tt:Ze),Se(["\u5DE6\u952E","Q","\u53F3\u952E","F","R"][U],G-39,D-62,78,15,_e),(se||me)&&Ne(G,D+31,_e,3.7),Se(Je,G-43,D+38,86,15,be?Mt:Ze)}}function Fo(){if(oe.observer){Se(h.summary,0,847,ie,17,Ee),Se("F3   "+Al[oe.observer]+"     /     Esc   \u56DE\u5230\u89D2\u8272     \xB7     \u8BA1\u65F6\u6682\u505C",0,806,ie,19),S&&aa("\u8FD4\u56DE",ie-135-Pe,26,104,69,()=>l("observe",0));return}st(0,-ge/$,ie,102,"#05080a87",pn),Jt(-10,-16,403,194),Jt(ie-254,-10,260,116,!0),gt(6,57+ve,51,49,Ee),dt("\u58F9",37+ve,31,40,22),dt("\u677E\u6EAA\u524D\u54E8",94+ve,23,194,32,Ze,"left"),pe(40+ve,83,206,1,Lt),Ne(40+ve,83,Ee,3.7);for(let D=0;D<3;D++)_t(49+ve+D*20,106,10,D<m.length?Ee:Lt),_t(49+ve+D*20,106,7,D<m.length?Ee:$a);qe("\u7269\u8D44  "+m.length+"/3    \xB7    "+T()+(r.has(2)?"    \u6E21\u724C":""),110+ve,93,16),gt(9,ie-155-Pe,49,32,oe.elapsed<325?Ee:Ba),Se(Oe.replaceAll(" ",""),ie-145-Pe,23,114,29,oe.elapsed<325?Ze:Ba),Kt(ie-195-Pe,13,190,70,()=>Be("env"),"\u6C14\u8C61"),!S&&oe.elapsed<35&&Se("B \u80CC\u5305    J \u4EFB\u52A1    G \u8DEF\u5F15    Tab \u5730\u56FE    F4 GM   F10 \u89E6\u63A7",ie-478,74,436,14,Ze,"right");let C=oe.yaw/Cl;for(let D=-10;D<=10;D++){let q=Math.round(C/5)+D,ae=Il(q*5-C),ce=q%3?3:7;y.globalAlpha=mi((51-Math.abs(ae))/27,0,1),pe(J+ae*4.65,58-ce,1,ce,"#ffeabfab")}Sl.forEach((D,q)=>{let ae=Il(45*q-C);Math.abs(ae)>52||(y.globalAlpha=mi((52-Math.abs(ae))/15,0,1),Se(D,J+ae*4.65-45,17,90,18,q?Ze:Ee))}),y.globalAlpha=1,Ne(J,63,Ee,4);let U=Ce();if(U>=0){let D=U===7?e[4].pos:U<5?a[U]:i[U-5],q=Il(Math.atan2(D.x-u.x,D.z-u.z)/Cl-C),ae=Math.hypot(D.x-u.x,D.z-u.z),ce={7:"\u51FB\u8D25\u76D1\u519B",3:"\u53D6\u56DE\u91D1\u5370",4:"\u641C\u53D6\u5BC6\u672D",2:"\u53D6\u5F97\u6E21\u724C",5:"\u5317\u5173\u64A4\u79BB",6:"\u4E1C\u6E21\u64A4\u79BB"}[U];if(Ne(49+ve,141,Ee,6),qe(ce+"     "+Math.ceil(ae)+" m",72+ve,127,17,Ee),Ne(J+mi(q,-68,68)*4.65,65,Ee,5),ae<27&&oe.near!==U){let me=oe.project(D.x,D.y+(U>=5?4.3:2.14),D.z);if(me&&me.x>.06&&me.x<.94&&me.y>.12&&me.y<.84){let se=me.x*ie,be=(me.y*innerHeight-ge)/$;Ne(se,be,Ee),Se(w[U]+"   "+Math.ceil(ae)+" m",se-100,be-42,200,16,Ee)}}if(Y&&ae>2.1)for(let me=1;me<=6;me++){let se=1.15+me*.83;if(se>=ae)break;let be=u.x+(D.x-u.x)*se/ae,_e=u.z+(D.z-u.z)*se/ae,Je=Math.max(t(be,_e),-3.36)+.1,Ye=oe.project(be,Je,_e),ba=oe.project(be+(D.x-u.x)*.35/ae,Je,_e+(D.z-u.z)*.35/ae);!Ye||!ba||Ye.y>.85||(y.save(),y.translate(Ye.x*ie,(Ye.y*innerHeight-ge)/$),y.rotate(Math.atan2((ba.y-Ye.y)*innerHeight,(ba.x-Ye.x)*innerWidth)),y.globalAlpha=.45+.42*Math.cos(me*1.1-Me*.005),y.lineWidth=3,y.strokeStyle=Ee,y.beginPath(),y.moveTo(-6,-10),y.lineTo(2,0),y.lineTo(-6,10),y.stroke(),y.restore())}}ns();let G=e[4];if(G.hp>0&&(G.memory||G.order)&&u.distanceTo(G.pos)<20){let D=Math.min(446,ie*.36);st(J-D*.65,121,D*1.3,71,"#050808ba",pn),Se("\u5FA1 \u9A6C \u76D1 \u519B   \xB7   "+(G.hp*2<=G.max?"\u7834\u9635":"\u5B88\u5370"),J-D/2,124,D,22),xi(J-D/2,161,D,7,G.hp/G.max,G.hp/G.max,Ba,8),G.order&&(pe(J-145,179,290,39,$a),Se(G.wrath?"\u4E09\u91CD\u843D\u5370    \u8FDC\u79BB\u843D\u5370":"\u9707\u5730    \u8DF3\u8DC3\u8EB2\u907F",J-145,182,290,21,Ee),pe(J-145,217,290*mi(1-G.order.t/1.13,0,1),3,Ba))}if(oe.alarm>0&&(Se((oe.seen?"\u54E8\u5854\u8B66\u6212":"\u8B66\u6212\u4E0B\u964D")+"    "+Math.ceil(oe.alarm)+"%",J-160,86,320,16,oe.seen?Ba:Ze),pe(J-87,117,174,3,$a),pe(J-87,117,oe.alarm*1.74,3,Ba)),oe.door||oe.near>=0){let D=oe.near,q=oe.door?"":ht(D);if(pe(J-193,673,386,54,"#050c0ce3"),Ne(J-193,700,Ee,4),Ne(J+193,700,Ee,4),q)Se(q,J-191,685,382,18,Ee);else{let ae=oe.door?(oe.door.open?"\u5173\u95E8":"\u5F00\u95E8")+"  \xB7  "+oe.door.name:"\u957F\u6309   "+w[D]+(D>=5?"\u64A4\u79BB":"   "+_[D]+(m.length<3?"":"    \u66FF\u6362"+w[k()]));pe(J-147,688,30,27,"#252923"),Se(S?oe.door?"\u95E8":"\u53D6":"E",J-147,688,30,17,Ee),Se(ae,J-116,684,278,18)}pe(J-192,726,384,1,Lt),pe(J-192,725,384*oe.hold,3,D<5?Ee:Tt),S||Kt(J-193,673,386,54,"skill6","\u4EA4\u4E92")}else oe.notice>0&&Se(oe.text,0,705,ie,18,Ee)}function ir(C=!1){if(Me=performance.now(),oe=p(),oe.finish&&f!=="end"&&(Te=!0,f="end",Rt()),!C&&!Te&&(f&&f!=="env"&&f!=="hall"||Me-Ge<(f?32:15)))return;let U=Math.min(devicePixelRatio||1,2),G=innerHeight,D=innerWidth;if((M.width!==Math.round(D*U)||M.height!==Math.round(G*U))&&(M.width=Math.round(D*U),M.height=Math.round(G*U)),$=Math.min(G/900,D/(f==="hall"?1420:1120)),ge=(G-900*$)/2,ie=D/$,J=ie/2,C||Te){let ae=getComputedStyle(document.documentElement);ve=(parseFloat(ae.getPropertyValue("--left"))||0)/$,Pe=(parseFloat(ae.getPropertyValue("--right"))||0)/$}he=[],y.setTransform(U*$,0,0,U*$,0,U*ge),y.clearRect(-1,-ge/$-1,ie+2,G/$+2);let q=Math.ceil(Math.max(0,360-oe.elapsed));Oe=Ao(q),Qe=Math.max(oe.hp,Qe-Math.min(50,Me-Ge)*.026),Ge=Me,Te=!1,f==="hall"?Co():f==="gm"?Do():f==="env"?as():f==="pause"||f==="end"?Po():f?(f==="map"?ko():ts(),aa("\u6536\u8D77",ie-135-Pe,26,104,69,()=>Be(""))):v&&(Fo(),oe.gm.monitor&&Se(oe.res+"  \xB7  "+oe.fps+" FPS",J-160,97,320,20,Tt))}let Hn=new Map;function is(C){return[C.clientX/$,(C.clientY-ge)/$]}function Lo(C){let U=C.pointerId,G=Hn.get(U);G&&(Hn.delete(U),G.type==="stick"&&l("move",[0,0]),G.type==="skill6"&&l("use",!1),(G.type==="skill0"||G.type==="mouse")&&(l("sword",!1),G.type==="mouse"&&G.travel<6&&C.type==="pointerup"&&Me-G.at<180&&l("act",G.bt===2?9:3)))}function vi(){Hn.clear(),c(),Te=!0}function wt(C,U=!1){let[G,D]=ee=is(C),q=C.pointerId;if(U){C.pointerType==="touch"&&(!S||!v)&&(S=v=!0,ir(!0)),M.setPointerCapture(q);let se=he.find(_e=>_e.round?Math.hypot(G-_e.x-_e.w/2,D-_e.y-_e.h/2)<_e.w/2:G>=_e.x&&G<=_e.x+_e.w&&D>=_e.y&&D<=_e.y+_e.h);if(Te=!0,typeof se?.action=="function"){se.action(),ir(!0);return}if(f==="hall"&&C.button===2){l("spin",null);return}let be=se?.action||(f==="hall"?"spin":f?"":S?"pan":"mouse");if(!be)return;Hn.set(q,{type:be,x:G,y:D,travel:0,bt:C.button,at:performance.now()}),be==="skill6"?l("use",!0):be==="skill0"?(l("act",3),l("sword",!0)):be.startsWith("skill")&&l("act",Wd[+be.slice(5)]),be==="mouse"&&C.button===0&&l("sword",!0)}let ae=Hn.get(q);if(!ae){f&&(Te=!0);return}let ce=G-ae.x,me=D-ae.y;if(ae.x=G,ae.y=D,ae.travel+=Math.abs(ce)+Math.abs(me),ae.type==="stick"){let se=G-198-ve,be=694-D,_e=Math.max(102,Math.hypot(se,be));l("move",[se/_e,be/_e])}if(ae.type==="spin"&&l("spin",-ce*.007),(ae.type==="pan"||ae.type==="mouse"&&ae.travel>2)&&(ae.type==="mouse"&&l("sword",!1),l("pan",[ce,me])),ae.type.startsWith("slider")){let se=+ae.type.slice(6),be=ar[se];h.set(se,be.min+mi((G-ie+328)/195,0,1)*(be.max-be.min)),Te=!0}}M.onpointerdown=C=>wt(C,!0),M.onpointermove=C=>wt(C),M.onpointerup=M.onpointercancel=M.onlostpointercapture=Lo,M.oncontextmenu=C=>C.preventDefault(),M.onwheel=C=>{if(C.preventDefault(),!f)l("zoom",C.deltaY);else if(f==="env"){let[U,G]=is(C),D=ar.findIndex(q=>Math.abs(G-q.y)<20);D>=0&&U>ie-425&&U<ie-45&&h.set(D,h.v[D]-Math.sign(C.deltaY)*ar[D].step)}},window.addEventListener("resize",()=>Te=!0);function De(C){if(Te=!0,C==="F10")return S=navigator.maxTouchPoints>1&&/Android|iPhone|iPad/.test(navigator.userAgent)||!S,v=!0,vi(),!0;if(f==="hall")return/^Digit/.test(C)&&yi((+C.slice(-1)+9)%10),["KeyD","ArrowRight"].includes(C)&&yi(R+1),["KeyA","ArrowLeft"].includes(C)&&yi(R-1),C==="Enter"&&l("start"),C==="Escape"&&l("exit"),!0;if(f==="pause"||f==="end")return C==="Escape"&&f==="pause"&&Be(""),C==="KeyC"&&l("hall"),(C==="KeyR"||C==="Enter"&&f==="end")&&l("reset"),C==="KeyQ"&&l("exit"),C==="F2"&&f==="pause"&&Be("env"),!0;if(C==="Escape")return!f&&p().observer?l("observe",0):Be(f?"":"pause"),!0;if(C==="F2")return Be("env"),!0;if(C==="F4")return Be("gm"),!0;if(f==="gm")return!0;if(["F7","F8","F9"].includes(C))return h.cycle(+C.slice(1)-7),l("note",h.modes.join("   \xB7   ")),!0;if(f==="env")return!0;if(C==="F1")return v=S||!v,!0;if(C==="F3")return Be(""),l("observe",(p().observer+1)%Al.length),!0;let U={KeyB:"pack",KeyJ:"job",KeyM:"map",Tab:"map"}[C];return U?(Be(U),!0):C==="KeyG"?(B>=0&&(Y=!Y),l("note",B<0?"\u8BF7\u5728\u4EFB\u52A1\u63CF\u8FF0\u4E2D\u9009\u62E9\u8FFD\u8E2A\u76EE\u6807":Y?"\u5DF2\u5F00\u542F\u5730\u9762\u8DEF\u5F15":"\u5DF2\u6536\u8D77\u8DEF\u5F15"),!0):C==="KeyT"&&!f?(l("recover"),!0):!!f||!!p().observer}return{names:w,bag:m,total:T,reason:ht,key:De,draw:ir,open:Be,resetPointers:vi,get page(){return f},get pad(){return S},get paused(){return!!f},get tracking(){return B},get guide(){return Y},get buttons(){return he},reset(){B=-1,Y=!1,m.length=0,Q=[],R=P=0,Qe=120,f="",v=!0,vi()},record(){let C=u.x/1.2,U=u.z/1.2,G=Q.at(-1);(!G||Math.hypot(C-G[0],U-G[1])>=1.2)&&Q.push([C,U]),mt(B)&&(B=-1,Y=!1)},take(C){let U=C===2?"\u3000\u83B7\u5F97\u6E21\u724C":"";if(m.length>=3){let G=k();m.splice(m.indexOf(G),1),U+="\u3000\u66FF\u6362"+w[G]}return r.add(C),m.push(C),"\u53D6\u5F97 "+w[C]+"\u3000+"+_[C]+U}}}function Jd(){let u=!1,e,t,a,i,r=-1,s=-1,c=!1,h=[],l=[],p=document.getElementById("audio"),M=()=>{p.textContent=c?"\u58F0\u97F3\u3000\u5F00":"\u58F0\u97F3\u3000\u5173",p.setAttribute("aria-pressed",String(c))};M();function y(){if(!window.AudioContext||!c||e)return;e=new AudioContext,e.suspend().catch(()=>{}),t=e.createGain(),t.gain.value=.75;let k=e.createDynamicsCompressor();k.threshold.value=-10,k.knee.value=8,k.ratio.value=5,k.attack.value=.003,k.release.value=.15,t.connect(k),k.connect(e.destination),Promise.all(Array.from({length:21},async(f,v)=>{let S=await fetch("f"+v+".wav");if(!S.ok)throw Error("\u7F3A\u5C11\u97F3\u6548 "+v);h[v]=await e.decodeAudioData(await S.arrayBuffer())})).then(()=>{function f(v){let S=e.createBufferSource(),R=e.createGain();return S.loop=!0,S.buffer=h[v],R.gain.value=0,S.connect(R),R.connect(t),S.start(),R}a=f(9),i=f(10),s=r=-1}).catch(f=>{console.warn(f),p.textContent="\u58F0\u97F3\u672A\u8F7D\u5165"})}function g(k){k&&!k.isTrusted||(y(),e&&!u&&(u=!0,e.resume().catch(()=>{u=!1})))}y();let x=()=>t?.gain.setTargetAtTime(c&&!document.hidden?.58:0,e.currentTime,.055);p.onclick=()=>{c=!c,g(),x(),M()},document.addEventListener("visibilitychange",x);for(let k of["pointerdown","keydown"])addEventListener(k,g,!0);let m=0,w=0,_=0;function T(k,f=1,v=1,S=0){if((k===4||k===5)&&(k=[4,5,15,16][m++%4]),k===6&&(k=[6,17,12][w++%3]),k===0&&_++%2&&(k=14),!c||!h[k]||document.hidden||e.currentTime-l[k]<.043)return;if(l[k]=e.currentTime,k===1||k===2||k===11){let Y=e.currentTime;for(let Q of[i,a])if(Q){let he=Q===i?.32*Math.max(0,r):.52*Math.max(0,s);Q.gain.cancelScheduledValues(Y),Q.gain.setTargetAtTime(.61*he,Y,.012),Q.gain.setTargetAtTime(he,Y+.081,.115)}}let R=e.createBufferSource(),P=e.createGain(),B=e.createStereoPanner();R.buffer=h[k],R.playbackRate.value=v*(.962+Math.random()*.076),B.pan.value=Math.max(-.8,Math.min(.8,S)),P.gain.value=f*(k===3?.47:k===1?.55:k===2?.52:.69),R.connect(P),P.connect(B),B.connect(t),R.start()}return{play:T,rain(k,f=0){i&&Math.abs(f-r)>.01&&(r=f,i.gain.setTargetAtTime(.32*r,e.currentTime,.23)),a&&Math.abs(k-s)>.005&&(s=k,a.gain.setTargetAtTime(.52*s,e.currentTime,.42))},ready:()=>h.filter(Boolean).length}}async function Kd(u,e,t,a){let i=GPUTextureUsage,r=GPUBufferUsage,s=[256,1536],c=v=>u.createTexture({size:s,format:"rgba16float",usage:i.TEXTURE_BINDING|v}),h=c(i.COPY_DST),l=[0,1].map(()=>c(i.STORAGE_BINDING|i.RENDER_ATTACHMENT));u.queue.writeTexture({texture:h},e,{bytesPerRow:2048},s);let p=u.createShaderModule({code:t}),M=await u.createComputePipelineAsync({layout:"auto",compute:{module:p,entryPoint:"propagate"}}),y=()=>u.createBuffer({size:128,usage:r.UNIFORM|r.COPY_DST}),g=[y(),y()],x=new Float32Array(32),m=g.map(v=>l.map((S,R)=>u.createBindGroup({layout:M.getBindGroupLayout(0),entries:[S.createView(),l[1-R].createView(),h.createView(),a,{buffer:v}].map((P,B)=>({resource:P,binding:B}))}))),w=0,_=0,T=0,k=0,f=!0;return{height:l,reset(){T=_=k=0,x.fill(0),f=!0},add(v,S,R){k>=32||(x.set([v,S,R>.95?.091:.037,R*.104],k),k+=4,T=3.6)},run(v,S){if(f){for(let P of l)v.beginRenderPass({colorAttachments:[{view:P.createView(),clearValue:[0,0,0,0],loadOp:"clear",storeOp:"store"}]}).end();f=!1}if(T<=0)return w;_=Math.min(_+S,.0835),T-=S;let R=!0;for(;_>=1/60;){R&&k&&u.queue.writeBuffer(g[1],0,x);let P=v.beginComputePass();P.setPipeline(M),P.setBindGroup(0,m[+(R&&k>0)][w]),P.dispatchWorkgroups(32,192),P.end(),w=1-w,_-=1/60,R=!1}return!R&&k&&(x.fill(0),k=0),T<=0&&(f=!0),w}}}function Yd(u,e,t){let a=new Float32Array(u.buffer),i=new Int32Array(u.buffer),r=i[0],s=i[1],c=2+r*17,h=c+s*14;for(let R of t)R.start=h,h+=R.count*r*10;if(h!==a.length||e.length!==20*s)throw Error("\u89D2\u8272\u9AA8\u67B6\u6216\u52A8\u4F5C\u6570\u636E\u4E0D\u7B26");let l=new $t,p=new ue,M=new ue,y=new $t,g=new $t,x=new $t,m=Array.from({length:r},(R,P)=>({bind:new rt().fromArray(a,2+r+P*16),world:new rt,skin:new rt,parent:i[2+P],lower:[19,21,31,32,36,37].includes(P)})),w=a.slice(t[0].start,t[0].start+r*10),_=w.slice(),T=new Uint16Array(e.buffer),k=je.lerp;function f(R,P,B=!1){let Y=(B?P%1:Math.min(1,P))*(B?R.count:R.count-1),Q=Math.floor(Y);return[R.start+Q*r*10,R.start+(B?(Q+1)%R.count:Math.min(R.count-1,Q+1))*r*10,Y-Q]}function v(R){let P=t[R],B=1/0,Y=0;for(let Q=0;Q<P.count;Q++){let he=0;for(let ee of[19,21,31,32,37,36]){let $=ee*10+3;he+=(1-Math.abs(l.fromArray(w,$).dot(y.fromArray(a,P.start+Q*r*10+$))))*(ee<30?3:1)}he<B&&(B=he,Y=Q/P.count)}return Y}function S(R,P,B,Y,Q,he,ee,$,ge=0,ie=0){let[J,ve,Pe]=f(t[R],P,R<3),[Te,Qe,oe]=f(Y,Q,!0);for(let Oe=0;Oe<r;Oe++,J+=10,ve+=10,Te+=10,Qe+=10){let Me=m[Oe],Ge=Oe*10,Dt=R===13?je.smoothstep(P,.12,.37)*(1-je.smoothstep(P,.56,.8)):0,Rt=ee*(Me.lower?.976:Oe===3?.64:.17),Be=Math.min(1,Rt+(Me.lower?Dt*(Oe===19||Oe===21?.28:.19):0)+he*(Me.lower?1:Oe===3?.86:.57)),mt=je.smootherstep(Math.min(1,B*(Me.lower?R>=3&&R<12?1:R===13?.93:1.14:1)),0,1);l.fromArray(a,J+3).normalize().slerp(y.fromArray(a,ve+3).normalize(),Pe),Be>0&&l.slerp(y.fromArray(a,Te+3).normalize().slerp(g.fromArray(a,Qe+3).normalize(),oe),Be),mt<1?y.fromArray(_,Ge+3).normalize().slerp(l,mt).toArray(w,Ge+3):l.toArray(w,Ge+3),l.fromArray(w,Ge+3);for(let Ce=0;Ce<10;Ce++){Ce===3&&(Ce=7);let ht=k(a[J+Ce],a[ve+Ce],Pe);Be>0&&(ht=k(ht,k(a[Te+Ce],a[Qe+Ce],oe),Be)),w[Ge+Ce]=k(_[Ge+Ce],ht,mt)}if(Oe===4&&ie&&l.multiply(x.set(0,ie*.064,0,1).normalize()),(Oe===13||Oe===14||Oe===15)&&ge){let Ce=ge*(1+.17*(Oe-13));l.multiply(x.set(0,Ce*.036,Ce*.016,1).normalize())}$&&Oe===4&&l.multiply(x.set(0,0,$*.19,1).normalize()),Me.world.compose(p.fromArray(w,Ge),l,M.fromArray(w,Ge+7)),Oe&&Me.world.premultiply(m[Me.parent].world),Me.skin.multiplyMatrices(Me.world,Me.bind)}if(R>=12){let Oe=new ue().setFromMatrixPosition(m[3].world),Me=new ue().setFromMatrixPosition(m[9].world).sub(Oe),Ge=je.clamp(Math.atan2(Me.x,Math.max(.16,Me.y)),-.331,.331)*je.smoothstep(P,.05,.24)*(1-je.smoothstep(P,.68,.87))*.84,Dt=new rt().makeTranslation(...Oe).multiply(new rt().makeRotationZ(Ge*.39)).multiply(new rt().makeTranslation(-Oe.x,-Oe.y,-Oe.z)),Rt=new ue().setFromMatrixPosition(m[4].world),Be=Dt.clone().multiply(new rt().makeTranslation(...Rt)).multiply(new rt().makeRotationZ(Ge*.68)).multiply(new rt().makeTranslation(-Rt.x,-Rt.y,-Rt.z));for(let mt=3;mt<r;mt++){let Ce=mt;for(;Ce>4;)Ce=m[Ce].parent;(Ce===3||Ce===4)&&m[mt].skin.premultiply(Ce===4?Be:Dt)}}for(let Oe=0,Me=c;Oe<s;Oe++,Me+=14){let Ge=a[Me],Dt=a[Me+1],Rt=a[Me+2],Be=a[Me+3],mt=a[Me+4],Ce=a[Me+5],ht=0,Vn=0,pe=0,st=0,Se=0,qe=0;for(let Jt=0;Jt<4;Jt++){let _t=a[Me+10+Jt];if(!_t)continue;let Ne=m[i[Me+6+Jt]].skin.elements;ht+=(Ne[0]*Ge+Ne[4]*Dt+Ne[8]*Rt+Ne[12])*_t,Vn+=(Ne[1]*Ge+Ne[5]*Dt+Ne[9]*Rt+Ne[13])*_t,pe+=(Ne[2]*Ge+Ne[6]*Dt+Ne[10]*Rt+Ne[14])*_t,st+=(Ne[0]*Be+Ne[4]*mt+Ne[8]*Ce)*_t,Se+=(Ne[1]*Be+Ne[5]*mt+Ne[9]*Ce)*_t,qe+=(Ne[2]*Be+Ne[6]*mt+Ne[10]*Ce)*_t}let dt=10*Oe;T[dt]=Math.round((ht+6)*5461.25),T[dt+1]=Math.round((Vn+5)*5461.25),T[dt+2]=Math.round((pe+6)*5461.25);let gt=127/Math.sqrt(st*st+Se*Se+qe*qe+1e-10);e[dt*2+8]=Math.round(st*gt),e[dt*2+9]=Math.round(Se*gt),e[dt*2+10]=Math.round(qe*gt)}}return{align:v,apply:S,foot:R=>new ue().setFromMatrixPosition(m[R?37:36].world),save:()=>_.set(w)}}var H8=(function(){var u="b9H79Tebbbe9ok9Geueu9Geub9Gbb9Gruuuuuuueu9Gvuuuuueu9Gduueu9Gluuuueu9Gvuuuuub9Gouuuuuub9Gluuuub9GiuuueuiE8AdilveoveovrrwrrrDDoDrbqqbelve9Weiiviebeoweuecj:Gdkr:PlCo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8F9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWV9mW4W2be8A9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWVbd8F9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWV9c9V919U9KbiE9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949wWV79P9V9UblY9TW79O9V9Wt9FW9U9J9V9KW69U9KW949c919M9MWVbv8E9TW79O9V9Wt9FW9U9J9V9KW69U9KW949c919M9MWV9c9V919U9Kbo8A9TW79O9V9Wt9FW9U9J9V9KW69U9KW949wWV79P9V9UbrE9TW79O9V9Wt9FW9U9J9V9KW69U9KW949tWG91W9U9JWbwa9TW79O9V9Wt9FW9U9J9V9KW69U9KW949tWG91W9U9JW9c9V919U9KbDL9TW79O9V9Wt9FW9U9J9V9KWS9P2tWV9p9JtbqK9TW79O9V9Wt9FW9U9J9V9KWS9P2tWV9r919HtbkL9TW79O9V9Wt9FW9U9J9V9KWS9P2tWVT949WbxY9TW79O9V9Wt9FW9U9J9V9KWS9P2tWVJ9V29VVbmE9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94J9H9J9OWbza9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94J9H9J9OW9ttV9P9WbHa9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9WbOK9TW79O9V9Wt9F79W9Ht9P9H29t9VVt9sW9T9H9WbAl79IV9RbXDwebcekdKYq:Nf8Adbk;wadhud9:8Jjjjjbc;qw9Rgr8KjjjjbcbhwdnaeTmbabcbyd;i:I:cjbaoaocb9iEgDc:GeV86bbarc;adfcbcjdz:xjjjb8AdnaiTmbarc;adfadalz:wjjjb8Akarc;abfalfcbcbcjdal9RalcFe0Ez:xjjjb8Aarc;abfarc;adfalz:wjjjb8Aar9cb83iUar9cb83i8War9cb83iyar9cb83iaar9cb83iKar9cb83izar9cb83iwar9cb83ibcj;abal9Uc;WFbGcjdalca0Ehqdnaicd6mbavcd9imbaDTmbadcefhkaqci2gxal2hmarc;alfclfhParc;qlfceVhsarc;qofclVhzcbhHincdhOcbhAdnavci6mbar9cb83i;Ooar9cb83i;Goar9cb83i;yoar9cb83i;qoadaHfgoybbhCcbhXincbhwcbhQdninaoalfhLaoybbgKaC7aQVhQawcP0meaLhoaKhCawcefgwaXfai6mbkkcbhCarc;qofhwincwhYcwh8AdnaQaC93gocFeGgEcs0mbclh8AaEci0mbcdcbaEEh8Akdnaocw4cFeGgEcs0mbclhYaEci0mbcdcbaEEhYkaYa8AfhEawydbh3cwhYcwh8Adnaocz4cFeGg5cs0mbclh8Aa5ci0mbcdcba5Eh8AkaEa3fhEdnaocFFFFb0mbclhYaocFFF8F0mbcbcdaocjjjw6EhYkawaEa8AfaYfBdbawclfhwaCcefgCcw9hmbkaLhoaKhCaXczfgXai6mbkcbhocehwazhQinawaoaQydbarc;qofaocdtfydb6EhoaQclfhQawcefgwcw9hmbkaoclthAcihOkcbhEarc;qlfcbcjdz:xjjjb8AarcbBd;ilar9cb83i;aladh8Eaqh8Fakh3inarc;qlfadaEaEcb9h9Ral2falz:wjjjb8Aaia8Faia8F6EhadnaqaiaE9RaEaqfai6EgKcsfc9WGgoaK9nmbarc;qofaKfcbaoaK9Rz:xjjjb8AkadaEal2fhhcbhginagaAVcl4hXarc;alfagcdtfh8JaHh8Kcbh8Lina8LaHfhwdndndndndndndnagPlbedibkaKTmvahawfhoarc;qlfawfRbbhQarc;qofhwaahCinawaoRbbgYaQ9RgQcetaQcKtc8F91786bbawcefhwaoalfhoaYhQaEaCcufgC9hmbxvkkaKTmla8Kc9:Ghoa8LcitcwGh8Aarc;qlfawceVfRbbcwtarc;qlfawc9:GfRbbVhQarc;qofhwaahCinawa3aofRbbcwta8EaofRbbVgYaQ9RgQcetaQcztc8F917cFFiGa8A486bbaoalfhoawcefhwaYhQaEaCcufgC9hmbxlkkasa8Kc98GgQfhoa3aQfhYarc;qlfawc98GgQfRbbhCcwhwinaoRbbawtaCVhCaocefhoawcwfgwca9hmbxdkkaKTmdxekaKTmea8Lcith5ahaQfh8AcbhLina8ARbbhQcwhoaYhwinawRbbaotaQVhQawcefhwaocwfgoca9hmbkarc;qofaLfaQaC7aX93a5486bbaYalfhYa8Aalfh8AaQhCaLcefgLaK9hmbkka8Jydbh8AcbhLarc;qofhoincdhQcbhwinaQaoawfRbbcb9hfhQawcefgwcz9hmbkclhCcbhwinaCaoawfRbbcd0fhCawcefgwcz9hmbkcwhYcbhwinaYaoawfRbbcP0fhYawcefgwcz9hmbkaQaCaQaC6EgwaYawaY6Egwczawcz6Ea8Afh8AaoczfhoaLczfgLaK6mbka8Ja8ABdbka8Kcefh8Ka8Lcefg8Lcl9hmbkagcefggaO9hmbka8Eamfh8Ea8Faxfh8Fa3amfh3aEaxfgEai6mbkcbhocehwaPhQinawaoaQydbarc;alfaocdtfydb6EhoaQclfhQaOawcefgw9hmbkaraHcd4faAcdVaoaocdSE86bbaHclfgHal6mbkkabaefhgabcefhoalcd4g8McbaDEhkadcefh8Narc;abfceVhecbhmdndninaiam9nmearc;qofcbcjdz:xjjjb8Aagao9Rak6mdadamal2gwfhxcbhHa8Nawfhzaocbakz:xjjjbg8Fakfh3aqaiam9Ramaqfai6Egscsfgocl4cifcd4hOaoc9WGg8JThPindndndndndndndndndndnaDTmbaraHcd4fRbbgQciGPlbedlbkasTmdaxaHfhoarc;abfaHfRbbhQarc;qofhwashCinawaoRbbgYaQ9RgQcetaQcKtc8F91786bbawcefhwaoalfhoaYhQaCcufgCmbxikkasTmiaHcitcwGh8Aarc;abfaHceVfRbbcwtarc;abfaHc9:GgofRbbVhQaxaofhoarc;qofhwashCinawao8VbbgYaQ9RgQcetaQcztc8F917cFFiGa8A486bbawcefhwaoalfhoaYhQaCcufgCmbxikkaeaHc98Gg8Afhoaza8AfhYarc;abfa8AfRbbhCcwhwinaoRbbawtaCVhCaocefhoawcwfgwca9hmbkasTmdaQcl4hKaHcitcKGhEaxa8Afh8AcbhLina8ARbbhQcwhoaYhwinawRbbaotaQVhQawcefhwaocwfgoca9hmbkarc;qofaLfaQaC7aK93aE486bbaYalfhYa8Aalfh8AaQhCaLcefgLas9hmbkkaDmbcbhoxlka8JTmbcbhodninarc;qofaofgwcwf8Pibaw8Pib:e9qTmeaoczfgoa8J9pmdxbkkdnavmbcehoxikcbh8AaOhLaOhKinarc;qofa8Afgocwf8Pibhyao8Pibh8PcdhQcbhwinaQaoawfRbbcb9hfhQawcefgwcz9hmbkclhCcbhwinaCaoawfRbbcd0fhCawcefgwcz9hmbkcwhYcbhwinaYaoawfRbbcP0fhYawcefgwcz9hmbkaQaCaQaC6EgoaYaoaY6Egoczaocz6EaKfhKaocucbaya8P:e9cb9sEgwaoaw6EaLfhLa8Aczfg8Aa8J9pmdxbkka8FaHcd4fgoaoRbbcdaHcetcoGtV86bbxikdnaLas6mbaKas6mba8FaHcd4fgoaoRbbciaHcetcoGtV86bbaga39Ras6mra3arc;qofasz:wjjjbasfh3xikaLaK9phoka8FaHcd4fgwawRbbaoaHcetcoGtV86bbkaga39RaO6mla3cbaOz:xjjjbgaaOfhKdndna8JmbaPhoxekdnagaK9RcK9pmbaPhoxekaocdtc:q:G:cjbfcj:G:cjbaDEg3ydxghcetc;:FFFeGhAcuhEcuahtcu7cFeGh8Ecbh8Karc;qofhQinarc;qofa8KfhXczh8AdndndnahPDbeeeeeeedekcucbaXcwf8PibaX8Pib:e9cb9sEh8AxekcbhoaAh8Aina8Aa8EaQaofRbb9nfh8Aaocefgocz9hmbkkcih5cbhYinczhwdndndna3aYcdtfydbgLPDbeeeeeeedekcucbaXcwf8PibaX8Pib:e9cb9sEhwxekaLcetc;:FFFeGhwcuaLtcu7cFeGhCcbhoinawaCaQaofRbb9nfhwaocefgocz9hmbkkdndnawa8A6mbaLaE9hmeawa8A9hmea3a5cdtfydbcwSmekaYh5awh8AkaYcefgYci9hmbkaaa8Kco4fgoaoRbba5a8Kci4coGtV86bbdndndna3a5cdtfydbgEPDdbbbbbbbebkdncwaE9Tg5TmbcuaEtcu7hwdndnaEceSmbcbh8LaQhXinaXhoa5hYcbhCinaoRbbg8AawcFeGgLa8AaL6EaCaEtVhCaocefhoaYcufgYmbkaKaC86bbaXa5fhXaKcefhKa8La5fg8Lcz6mbxdkkcbh8LaQhXinaXhoa5hYcbhCinaoRbbg8AawcFeGgLa8AaL6EaCcetVhCaocefhoaYcufgYmbkaKaC:T9cFe:d9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:9ca188bbaXa5fhXaKcefhKa8La5fg8Lcz6mbkkcbhoinaKaQaofRbbgC86bbaKaCawcFeG9pfhKaocefgocz9hmbxikkdnaEceSmbinaKcb86bbaKcefhKxbkkinaKcb86bbaKcefhKxbkkaKaX8Pbw83bwaKaX8Pbb83bbaKczfhKka8Kczfg8Ka8J9pgomeaQczfhQagaK9RcK9pmbkkaoTmlaKh3aKTmlkaHcefgHal9hmbkarc;abfaxascufal2falz:wjjjb8Aasamfhma3hoa3mbkcbhwxdkdnagao9RakalfgwcKcaaDEgQawaQ0EgC9pmbcbhwxdkdnawaQ9pmbaocbaCaw9Rgwz:xjjjbawfhokaoarc;adfalz:wjjjbalfhodnaDTmbaoara8Mz:wjjjba8Mfhokaoab9Rhwxekcbhwkarc;qwf8Kjjjjbawk5babaeadaialcdcbyd;i:I:cjbz:bjjjbk9reduaecd4gdaefgicaaica0Ecj;abae9Uc;WFbGcjdaeca0Egicl4cifcd4aifae2adfabaifcufai9U2fcefkmbcbabBd;i:I:cjbk;HPeLu8Jjjjjbc;ae9Rgl8Kjjjjbcbhvdnaeaici9UgocHf6mbabcbyd;m:I:cjbgrc;GeV86bbalc;abfcFecjez:xjjjb8Aal9cu83iUal9cu83i8Wal9cu83iyal9cu83iaal9cu83iKal9cu83izal9cu83iwal9cu83ibabaefc9WfhwabcefgDaofhednaiTmbcmcsarcb9kgqEhkcbhxcbhmcbhPcbhscbhzindnaeaw9nmbcbhvxikazcufhvadaPcdtfgHydbhOaHcwfydbhAaHclfydbhCcbhXdndndninalc;abfavcsGcitfgoydlhQdndndnaoydbgoaO9hmbaQaCSmekdnaoaC9hmbaQaA9hmbaXcefhXxekaoaA9hmeaQaO9hmeaXcdfhXkaXc870mdascufhvaHaXcdtgAcxGgoyd:4:G:cjbcdtfydbhQaHaoyd:0:G:cjbcdtfydbhCaHaoyd:W:G:cjbcdtfydbhOcbhodnindnalavcsGcdtfydbaQ9hmbaohXxdkcuhXavcufhvaocefgocz9hmbkkaxaQaxSgvaXce9iaXak9oVgoGfhxdndndncbcsavEaXaoEgvcs9hmbarce9imbaQaQamaQcefamSgvEgmcefSmecmcsavEhvkaDavaAc;WeGV86bbavcs9hmeaQam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaQhmxvkcPhvaDaAcPV86bbaQhmkavTmiavak9omicdhocehXazhAxlkavcufhvaXclfgXc;ab9hmbkkdnaHcecdcbaAaxSEaCaxSEcdtgvyd:W:G:cjbcdtfydbgOTaHavyd:0:G:cjbcdtfydbgCceSGaHavyd:4:G:cjbcdtfydbgQcdSGaxcb9hGaqGgLce9hmbal9cu83iUal9cu83i8Wal9cu83iyal9cu83iaal9cu83iKal9cu83izal9cu83iwal9cu83ibcbhxkcbhXascufgvhodnindnalaocsGcdtfydbaC9hmbaXhAxdkcuhAaocufhoaXcefgXcz9hmbkkcbhodnindnalavcsGcdtfydbaQ9hmbaohXxdkcuhXavcufhvaocefgocz9hmbkkaxaOaxSgKfhHdndnaAcm0mbaAcefhAxekcbcsaCaHSgvEhAaHavfhHkdndnaXcm0mbaXcefhXxekcbcsaQaHSgvEhXaHavfhHkc9:cuaKEhYcbhvaXaAcltVg8AcFeGhodndndninavc;q:G:cjbfRbbaoSmeavcefgvcz9hmbxdkkaLaOax9havcm0VVmbaDavc;WeV86bbxekaDaY86bbaea8A86bbaecefhekdnaKmbaOam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaOhmkdnaAcs9hmbaCam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaChmkdnaXcs9hmbaQam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaQhmkalascdtfaOBdbascefcsGhvdndnaAPzbeeeeeeeeeeeeeebekalavcdtfaCBdbascdfcsGhvkdndnaXPzbeeeeeeeeeeeeeebekalavcdtfaQBdbavcefcsGhvkcihoalc;abfazcitfgXaOBdlaXaCBdbazcefcsGhAcdhXavhsaHhxxekcdhoalascdtfaQBdbcehXascefcsGhsazhAkalc;abfaAcitfgvaCBdlavaQBdbalc;abfazaXfcsGcitfgvaQBdlavaOBdbaDcefhDazaofcsGhzaPcifgPai6mbkkdnaeaw9nmbcbhvxekcbhvinaeavfavc;q:G:cjbfRbb86bbavcefgvcz9hmbkaeab9Ravfhvkalc;aef8KjjjjbavkZeeucbhddninadcefgdc8F0meaeceadt0mbkkadcrfcFeGcr9Uci2cdfabci9U2cHfkmbcbabBd;m:I:cjbk:zderu8Jjjjjbcz9Rhlcbhvdnaeaicvf6mbabcbRb;m:I:cjbc;qeV86bbal9cb83iwabcefhvabaefc98fhodnaiTmbcbhecbhrcbhwindnavao6mbcbskadawcdtfydbgDalcwfaraDae9Rgeaec8F91ge7ae9Rc507grcdtfgqydb9Rgec8E91c9:Gaecdt7arVheinavcbcjeaecje6EaecFbGV86bbavcefhvaecr4gembkaqaDBdbaDheawcefgwai9hmbkkdnavao9nmbcbskavcbBbbavab9RclfhvkavkBeeucbhddninadcefgdc8F0meaeceadt0mbkkabadcwfcFeGcr9U2cvfk:dvli99dui99ludnaeTmbcuadcetcuftcu7:Zhvdndncuaicuftcu7:ZgoJbbbZMgr:lJbbb9p9DTmbar:Ohwxekcjjjj94hwkcbhicbhDinalclfIdbgrJbbbbJbbjZalIdbgq:lar:lMalcwfIdbgk:lMgr:varJbbbb9BEgrNhxaqarNhralcxfIdbhqdndnakJbbbb9GTmbaxhkxekJbbjZar:l:tgkak:maxJbbbb9GEhkJbbjZax:l:tgxax:marJbbbb9GEhrkdndnaqJbbj:;aqJbbj:;9GEgxJbbjZaxJbbjZ9FEavNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohmxekcjjjj94hmkdndnakJbbj:;akJbbj:;9GEgqJbbjZaqJbbjZ9FEaoNJbbbZJbbb:;akJbbbb9GEMgq:lJbbb9p9DTmbaq:OhPxekcjjjj94hPkdndnarJbbj:;arJbbj:;9GEgqJbbjZaqJbbjZ9FEaoNJbbbZJbbb:;arJbbbb9GEMgr:lJbbb9p9DTmbar:Ohsxekcjjjj94hskdndnadcl9hmbabaDfgzas86bbazcifam86bbazcdfaw86bbazcefaP86bbxekabaifgzas87ebazcofam87ebazclfaw87ebazcdfaP87ebkaicwfhiaDclfhDalczfhlaecufgembkkk;hlld99eud99eudnaeTmbdndncuaicuftcu7:ZgvJbbbZMgo:lJbbb9p9DTmbao:Ohixekcjjjj94hikaic;8FiGhrinabcofcicdalclfIdb:lalIdb:l9EgialcwfIdb:lalaicdtfIdb:l9EEgialcxfIdb:lalaicdtfIdb:l9EEgiarV87ebdndnJbbj:;JbbjZalaicdtfIdbJbbbb9DEgoalaicd7cdtfIdbJ;Zl:1ZNNgwJbbj:;awJbbj:;9GEgDJbbjZaDJbbjZ9FEavNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohqxekcjjjj94hqkabcdfaq87ebdndnalaicefciGcdtfIdbJ;Zl:1ZNaoNgwJbbj:;awJbbj:;9GEgDJbbjZaDJbbjZ9FEavNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohqxekcjjjj94hqkabaq87ebdndnaoalaicufciGcdtfIdbJ;Zl:1ZNNgoJbbj:;aoJbbj:;9GEgwJbbjZawJbbjZ9FEavNJbbbZJbbb:;aoJbbbb9GEMgo:lJbbb9p9DTmbao:Ohixekcjjjj94hikabclfai87ebabcwfhbalczfhlaecufgembkkk;uvdDue998Jjjjjbcjd9Rgo8Kjjjjbdndndnadcd4grTmbc:CucbavEhwaohdarhDinadawBdbadclfhdaDcufgDmbkavcd9hmbaeTmbarcdthqcbhkalhxinaohdaxhDarhwinadadydbgmaDydbcL4cFeGc:cufgPamaP9kEBdbaDclfhDadclfhdawcufgwmbkaxaqfhxakcefgkae9hmbxdkkaeTmekarcdthxavce9hhqcbhkindndndnaqmbarTmdc:CuhwalhdarhDinawadydbcL4cFeGc:cufgmawam9kEhwadclfhdaDcufgDmbxdkkdndndndnavPleddbdkarTmlaohdalhDarhwinadcbaDydbcL4cFeGgmc:cufgPaPam0EBdbadclfhdaDclfhDawcufgwmbxikkarTmicbhdarhDindnaladfIdbgsJbbbb9Bmbaoadfas:8cL4cFeGgwc8Aawc8A0Ec:cufBdbkadclfhdaDcufgDmbxdkkarTmdkc:CuhwkcbhdarhminawhDdnavceSmbaoadfydbhDkdndnaladfIdbgscjjj;8iaDai9RcefgPcLt9R::NJbbbZJbbb:;asJbbbb9GEMgs:lJbbb9p9DTmbas:OhDxekcjjjj94hDkabadfaDcFFFiaDcFFFi9iEcFFFrGaPcKtVBdbadclfhdamcufgmmbkkabaxfhbalaxfhlakcefgkae9hmbkkaocjdf8Kjjjjbk:Olveue99iue99iudnaeTmbceaicufthvcuaitcu7:Zhocbhradcl9hhwcbhDindndnalcwfIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohixekcjjjj94hikdndnalIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkadai9Rcd9TgkaifhidndnalclfIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkadai9Rcd9ThddndnalcxfIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohxxekcjjjj94hxkadaifhiaxce91avVhxdndnawmbabaDfgmai86bbamcifax86bbamcdfad86bbamcefak86bbxekabarfgmai87ebamcofax87ebamclfad87ebamcdfak87ebkarcwfhraDclfhDalczfhlaecufgembkkk;mqdQui998Jjjjjbc:qd9Rgv8Kjjjjbavc:Sefcbc;Kbz:xjjjb8AdnadTmbaiTmbdndnabaeSmbaehoxekavcuadcdtgradcFFFFi0Ecbyd;q:I:cjbHjjjjbbgoBd:SeavceBd:mdaoaearz:wjjjb8AkavcbBd:Oeav9cb83i:Geavc:Gefaoadaiavc:Sefz:pjjjbavyd:Gehwadci9UgDcbyd;q:I:cjbHjjjjbbheavc:Sefavyd:mdgqcdtfaeBdbavaqcefgrBd:mdaecbaDz:xjjjbhkavc:SefarcdtfcuaicdtaicFFFFi0Ecbyd;q:I:cjbHjjjjbbgxBdbavaqcdfgmBd:mdalc;ebfhPawheaxhrinaralIdbaPaeydbgscwascw6EcdtfIdbMUdbaeclfhearclfhraicufgimbkavc:SefamcdtfcuaDcdtadcFFFF970Ecbyd;q:I:cjbHjjjjbbgmBdbdnadci6mbaoheamhraDhiinaraxaeydbcdtfIdbaxaeclfydbcdtfIdbMaxaecwfydbcdtfIdbMUdbaecxfhearclfhraicufgimbkkaqcifhzalc;ebfhHavc;qbfhOavheavyd:KehAavyd:OehCcbhscbhrcbhXcehQinaehLaoarcx2fgKydbhPaKclfydbhdabaXcx2fgecwfaKcwfydbgYBdbaeclfadBdbaeaPBdbakarfce86bbaOaYBdwaOadBdlaOaPBdbamarcdtfcbBdbcih8AdnasTmbaLhiinaOa8AcdtfaiydbgeBdba8AaeaY9haeaP9haead9hGGfh8AaiclfhiascufgsmbkkaXcefhXcbhsinaCaAaKascdtfydbcdtgifydbcdtfgYheawaifgdydbgPhidnaPTmbdninaeydbarSmeaeclfheaicufgiTmdxbkkaeaYaPcdtfc98fydbBdbadadydbcufBdbkascefgsci9hmbkdndndna8ATmbcuhrJbbbbhEcbhdavyd:KehYavyd:OehKindnawaOadcdtfydbcdtgsfydbgeTmbaxasfgiIdbh3aialcuadadcs0EcdtfclfIdbaHaecwaecw6EcdtfIdbMg5Udba5a3:th5aecdthiaKaYasfydbcdtfheinamaeydbgscdtfgPa5aPIdbMg3Udba3aEaEa39DgPEhEasaraPEhraeclfheaic98fgimbkkadcefgda8A9hmbkarcu9hmekaQaD9pmeindnakaQfRbbmbaQhrxdkaDaQcefgQ9hmbxdkka8Acza8Acz6EhsaOheaLhOarcu9hmekkazTmbaqcdtavc:Seffcwfheinaeydbcbyd;u:I:cjbH:bjjjbbaec98fheazcufgzmbkkavc:qdf8Kjjjjbk:0leoucuaicdtgvaicFFFFi0Egocbyd;q:I:cjbHjjjjbbhralalyd9GgwcdtfarBdbalawcefBd9GabarBdbaocbyd;q:I:cjbHjjjjbbhralalyd9GgocdtfarBdbalaocefBd9GabarBdlcuadcdtadcFFFFi0Ecbyd;q:I:cjbHjjjjbbhralalyd9GgocdtfarBdbalaocefBd9GabarBdwabydbcbavz:xjjjb8AabydbhraehladhvinaralydbcdtfgoaoydbcefBdbalclfhlavcufgvmbkcbhvabydlglhoarhwaihDinaoavBdbaoclfhoawydbavfhvawclfhwaDcufgDmbkadci9Uhqdnadcd9nmbabydwhocbhvinaecwfydbhwaeclfydbhDalaeydbcdtfgbabydbgbcefBdbaoabcdtfavBdbalaDcdtfgDaDydbgDcefBdbaoaDcdtfavBdbalawcdtfgwawydbgwcefBdbaoawcdtfavBdbaecxfheaqavcefgv9hmbkkinalalydbarydb9RBdbarclfhralclfhlaicufgimbkkQbabaeadaic;G:G:cjbz:ojjjbkQbabaeadaic;i:H:cjbz:ojjjbk9DeeuabcFeaicdtz:xjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk:3vioud9:du8Jjjjjbc;Wa9Rgl8Kjjjjbcbhvalcxfcbc;Kbz:xjjjb8AalcuadcitgoadcFFFFe0Ecbyd;q:I:cjbHjjjjbbgrBdxalceBd2araeadaicezNjjjbalcuaoadcjjjjoGEcbyd;q:I:cjbHjjjjbbgwBdzadcdthednadTmbabhiinaiavBdbaiclfhiadavcefgv9hmbkkawaefhDalabBdwalawBdl9cbhqindnadTmbaq9cq9:hkarhvaDhiadheinaiav8Pibak1:NcFrG87ebavcwfhvaicdfhiaecufgembkkalclfaq:NceGcdtfydbhxalclfaq9ce98gq:NceGcdtfydbhmalc;Wbfcbcjaz:xjjjb8AaDhvadhidnadTmbinalc;Wbfav8VebcdtfgeaeydbcefBdbavcdfhvaicufgimbkkcbhvcbhiinalc;WbfavfgeydbhoaeaiBdbaoaifhiavclfgvcja9hmbkadhvdndnadTmbinalc;WbfaDamydbgicetf8VebcdtfgeaeydbgecefBdbaxaecdtfaiBdbamclfhmavcufgvmbkaq9cv9smdcbhvinabawydbcdtfavBdbawclfhwadavcefgv9hmbxdkkaq9cv9smekkcwhvcbhiinalcxfavfc98fydbcbyd;u:I:cjbH:bjjjbbaiceGheclhvcehiaeTmbkalc;Waf8Kjjjjbk:Awliuo99iud9:cbhv8Jjjjjbca9Rgocbyd:4:I:cjbBdKaocb8Pd:W:I:cjb83izaocbyd;e:I:cjbBdwaocb8Pd:8:I:cjb83ibaicd4hrdndnadmbJFFuFhwJFFuuhDJFFuuhqJFFuFhkJFFuuhxJFFuFhmxekarcdthPaehsincbhiinaoczfaifgzasaifIdbgwazIdbgDaDaw9EEUdbaoaifgzawazIdbgDaDaw9DEUdbaiclfgicx9hmbkasaPfhsavcefgvad9hmbkaoIdKhDaoIdwhwaoIdChqaoIdlhkaoIdzhxaoIdbhmkdnadTmbJbbbbJbFu9hJbbbbamax:tgmamJbbbb9DEgmakaq:tgkakam9DEgkawaD:tgwawak9DEgw:vawJbbbb9BEhwdnalmbarcdthoindndnaeclfIdbaq:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikai:S9cC:ghHdndnaeIdbax:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikaHai:S:ehHdndnaecwfIdbaD:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabaHai:T9cy:g:e83ibaeaofheabcwfhbadcufgdmbxdkkarcdthoindndnaeIdbax:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikai:SgH9ca:gaH9cz:g9cjjj;4s:d:eaH9cFe:d:e9cF:bj;4:pj;ar:d9c:bd9:9c:p;G:d;4j:E;ar:d9cH9:9c;d;H:W:y:m:g;d;Hb:d9cv9:9c;j:KM;j:KM;j:Kd:dhOdndnaeclfIdbaq:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikai:SgH9ca:gaH9cz:g9cjjj;4s:d:eaH9cFe:d:e9cF:bj;4:pj;ar:d9c:bd9:9c:p;G:d;4j:E;ar:d9cH9:9c;d;H:W:y:m:g;d;Hb:d9cq9:9cM;j:KM;j:KM;jl:daO:ehOdndnaecwfIdbaD:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabaOai:SgH9ca:gaH9cz:g9cjjj;4s:d:eaH9cFe:d:e9cF:bj;4:pj;ar:d9c:bd9:9c:p;G:d;4j:E;ar:d9cH9:9c;d;H:W:y:m:g;d;Hb:d9cC9:9c:KM;j:KM;j:KMD:d:e83ibaeaofheabcwfhbadcufgdmbkkk9teiucbcbyd;y:I:cjbgeabcifc98GfgbBd;y:I:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;y:I:cjbgeabcrfc94GfgbBd;y:I:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd;y:I:cjbge9Rcifc98GaefgbBd;y:I:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akkk;Sddbcj:Gdk;idbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbbbbbbbbbbbbbbbbebbbdbbbbbbbebbbbbbbbbbbbbbbb4:h9w9N94:P:gW:j9O:ye9Pbbbbbb:l29hZ;69:9kZ;N;76Z;rg97Z;z;o9xZ8J;B85Z;:;u9yZ;b;k9HZ:2;Z9DZ9e:l9mZ59A8KZ:r;T3Z:A:zYZ79OHZ;j4::8::Y:D9V8:bbbb9s:49:Z8R:hBZ9M9M;M8:L;z;o8:;8:PG89q;x:J878R:hQ8::M:B;e87bbbbbbjZbbjZbbjZ:E;V;N8::Y:DsZ9i;H;68:xd;R8:;h0838:;W:NoZbbbb:WV9O8:uf888:9i;H;68:9c9G;L89;n;m9m89;D8Ko8:bbbbf:8tZ9m836ZS:2AZL;zPZZ818EZ9e:lxZ;U98F8:819E;68:FFuuFFuuFFuuFFuFFFuFFFuFbc;i:IdkCebbbebbbebbbdbbb9G:rbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,a=WebAssembly.instantiate(i(u),{}).then(function(g){t=g.instance,t.exports.__wasm_call_ctors(),t.exports.meshopt_encodeVertexVersion(1),t.exports.meshopt_encodeIndexVersion(1)});function i(g){for(var x=new Uint8Array(g.length),m=0;m<g.length;++m){var w=g.charCodeAt(m);x[m]=w>96?w-97:w>64?w-39:w+4}for(var _=0,m=0;m<g.length;++m)x[_++]=x[m]<60?e[x[m]]:(x[m]-60)*64+x[++m];return x.buffer.slice(0,_)}function r(g){if(!g)throw new Error("Assertion failed")}function s(g){return new Uint8Array(g.buffer,g.byteOffset,g.byteLength)}function c(g,x,m,w){var _=t.exports.sbrk,T=_(x.length*4),k=_(m*4),f=new Uint8Array(t.exports.memory.buffer),v=s(x);f.set(v,T),w&&w(T,T,x.length,m);var S=g(k,T,x.length,m);f=new Uint8Array(t.exports.memory.buffer);var R=new Uint32Array(m);new Uint8Array(R.buffer).set(f.subarray(k,k+m*4)),v.set(f.subarray(T,T+x.length*4)),_(T-_(0));for(var P=0;P<x.length;++P)x[P]=R[x[P]];return[R,S]}function h(g,x,m,w){var _=t.exports.sbrk,T=_(m*4),k=_(m*w),f=new Uint8Array(t.exports.memory.buffer);f.set(s(x),k),g(T,k,m,w),f=new Uint8Array(t.exports.memory.buffer);var v=new Uint32Array(m);return new Uint8Array(v.buffer).set(f.subarray(T,T+m*4)),_(T-_(0)),v}function l(g,x,m,w,_,T,k){var f=t.exports.sbrk,v=f(x),S=f(w*_),R=new Uint8Array(t.exports.memory.buffer);R.set(s(m),S);var P=g(v,x,S,w,_,T,k),B=new Uint8Array(P);return B.set(R.subarray(v,v+P)),f(v-f(0)),B}function p(g){for(var x=0,m=0;m<g.length;++m){var w=g[m];x=x<w?w:x}return x}function M(g,x){if(r(x==2||x==4),x==4)return new Uint32Array(g.buffer,g.byteOffset,g.byteLength/4);var m=new Uint16Array(g.buffer,g.byteOffset,g.byteLength/2);return new Uint32Array(m)}function y(g,x,m,w,_,T,k){var f=t.exports.sbrk,v=f(m*w),S=f(m*T),R=new Uint8Array(t.exports.memory.buffer);R.set(s(x),S),g(v,m,w,_,S,k);var P=new Uint8Array(m*w);return P.set(R.subarray(v,v+m*w)),f(v-f(0)),P}return{ready:a,supported:!0,reorderMesh:function(g,x,m){r(g instanceof Uint32Array||g instanceof Int32Array),r(!x||g.length%3==0);var w=x?m?t.exports.meshopt_optimizeVertexCacheStrip:t.exports.meshopt_optimizeVertexCache:void 0;return c(t.exports.meshopt_optimizeVertexFetchRemap,g,p(g)+1,w)},reorderPoints:function(g,x){return r(g instanceof Float32Array),r(g.length%x==0),r(x>=3),h(t.exports.meshopt_spatialSortRemap,g,g.length/x,x*4)},encodeVertexBuffer:function(g,x,m){r(m>0&&m<=256),r(m%4==0);var w=t.exports.meshopt_encodeVertexBufferBound(x,m);return l(t.exports.meshopt_encodeVertexBuffer,w,g,x,m)},encodeVertexBufferLevel:function(g,x,m,w,_){r(m>0&&m<=256),r(m%4==0),r(w>=0&&w<=3),r(_===void 0||_==0||_==1);var T=t.exports.meshopt_encodeVertexBufferBound(x,m);return l(t.exports.meshopt_encodeVertexBufferLevel,T,g,x,m,w,_===void 0?-1:_)},encodeIndexBuffer:function(g,x,m){r(m==2||m==4),r(x%3==0);var w=M(g,m),_=t.exports.meshopt_encodeIndexBufferBound(x,p(w)+1);return l(t.exports.meshopt_encodeIndexBuffer,_,w,x,4)},encodeIndexSequence:function(g,x,m){r(m==2||m==4);var w=M(g,m),_=t.exports.meshopt_encodeIndexSequenceBound(x,p(w)+1);return l(t.exports.meshopt_encodeIndexSequence,_,w,x,4)},encodeGltfBuffer:function(g,x,m,w,_){var T={ATTRIBUTES:this.encodeVertexBufferLevel,TRIANGLES:this.encodeIndexBuffer,INDICES:this.encodeIndexSequence};return r(T[w]),T[w](g,x,m,2,_===void 0?0:_)},encodeFilterOct:function(g,x,m,w){return r(m==4||m==8),r(w>=2&&w<=16),y(t.exports.meshopt_encodeFilterOct,g,x,m,w,16)},encodeFilterQuat:function(g,x,m,w){return r(m==8),r(w>=4&&w<=16),y(t.exports.meshopt_encodeFilterQuat,g,x,m,w,16)},encodeFilterExp:function(g,x,m,w,_){r(m>0&&m%4==0),r(w>=1&&w<=24);var T={Separate:0,SharedVector:1,SharedComponent:2,Clamped:3};return r(!_||_ in T),y(t.exports.meshopt_encodeFilterExp,g,x,m,w,m,_?T[_]:1)},encodeFilterColor:function(g,x,m,w){return r(m==4||m==8),r(w>=2&&w<=16),y(t.exports.meshopt_encodeFilterColor,g,x,m,w,16)}}})();var mn=(function(){var u="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),a=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?c(e):c(u),r,s=WebAssembly.instantiate(i,{}).then(function(_){r=_.instance,r.exports.__wasm_call_ctors()});function c(_){for(var T=new Uint8Array(_.length),k=0;k<_.length;++k){var f=_.charCodeAt(k);T[k]=f>96?f-97:f>64?f-39:f+4}for(var v=0,k=0;k<_.length;++k)T[v++]=T[k]<60?a[T[k]]:(T[k]-60)*64+T[++k];return T.buffer.slice(0,v)}function h(_,T,k,f,v,S,R){var P=_.exports.sbrk,B=f+3&-4,Y=P(B*v),Q=P(S.length),he=new Uint8Array(_.exports.memory.buffer);he.set(S,Q);var ee=T(Y,f,v,Q,S.length);if(ee==0&&R&&R(Y,B,v),k.set(he.subarray(Y,Y+f*v)),P(Y-P(0)),ee!=0)throw new Error("Malformed buffer data: "+ee)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},p={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},M=[],y=0;function g(_){var T={object:new Worker(_),pending:0,requests:{}};return T.object.onmessage=function(k){var f=k.data;T.pending-=f.count,T.requests[f.id][f.action](f.value),delete T.requests[f.id]},T}function x(_){for(var T="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+w.name+";"+h.toString()+w.toString(),k=new Blob([T],{type:"text/javascript"}),f=URL.createObjectURL(k),v=M.length;v<_;++v)M[v]=g(f);for(var v=_;v<M.length;++v)M[v].object.postMessage({});M.length=_,URL.revokeObjectURL(f)}function m(_,T,k,f,v){for(var S=M[0],R=1;R<M.length;++R)M[R].pending<S.pending&&(S=M[R]);return new Promise(function(P,B){var Y=new Uint8Array(k),Q=++y;S.pending+=_,S.requests[Q]={resolve:P,reject:B},S.object.postMessage({id:Q,count:_,size:T,source:Y,mode:f,filter:v},[Y.buffer])})}function w(_){var T=_.data;self.ready.then(function(k){if(!T.id)return self.close();try{var f=new Uint8Array(T.count*T.size);h(k,k.exports[T.mode],f,T.count,T.size,T.source,k.exports[T.filter]),self.postMessage({id:T.id,count:T.count,action:"resolve",value:f},[f.buffer])}catch(v){self.postMessage({id:T.id,count:T.count,action:"reject",value:v})}})}return{ready:s,supported:!0,useWorkers:function(_){x(_)},decodeVertexBuffer:function(_,T,k,f,v){h(r,r.exports.meshopt_decodeVertexBuffer,_,T,k,f,r.exports[l[v]])},decodeIndexBuffer:function(_,T,k,f){h(r,r.exports.meshopt_decodeIndexBuffer,_,T,k,f)},decodeIndexSequence:function(_,T,k,f){h(r,r.exports.meshopt_decodeIndexSequence,_,T,k,f)},decodeGltfBuffer:function(_,T,k,f,v,S){h(r,r.exports[p[v]],_,T,k,f,r.exports[l[S]])},decodeGltfBufferAsync:function(_,T,k,f,v){return M.length>0?m(_,T,k,p[f],l[v]):s.then(function(){var S=new Uint8Array(_*T);return h(r,r.exports[p[f]],S,_,T,k,r.exports[l[v]]),S})}}})();var X8=(function(){var u="b9H79Tebbbe;veC9Geueu9Geub9Gbb9Gsuuuuuuuuuuuu99uueu9Gvuuuuub9Gruuuuuuub9Gouuuuuue999Gvuuuuueu9Gzuuuuuuuuuuu99uuuub9Gquuuuuuu99uueu9GPuuuuuuuuuuu99uueu9Gquuuuuuuu99ueu9Gruuuuuu99eu9Gwuuuuuu99ueu9Giuuue999GDuuuuuuuuueu9Gkuuuuuuuu99uub9Gluuuueu9Gluuuub9Giuuueui3EdilvorlwDiqkrxmPszdHObAAbeAlve9Weiiviebeoweuecj:Gdkr:Sdmo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbz9TW79O9V9Wt9F79P9T9W29P9M95bw8E9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9OcttV9P9I91tW7bD8A9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9O9v9W9K9HtWbqQ9TW79O9V9Wt9F79P9T9W29P9M959t29V9W9W95bkX9TW79O9V9Wt9F79P9T9W29P9M959qV919UWbmQ9TW79O9V9Wt9F79P9T9W29P9M959q9V9P9Ut7bPX9TW79O9V9Wt9F79P9T9W29P9M959t9J9H2WbsP9TW79O9V9Wt9FVW9TW79Obza9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9WbA59TW79O9V9Wt9F9NW9UWV9HtW9q9V79Pt9P9V9U9sW9T9H9WbCl79IV9RbXDwebcekdKYq:p:1dElbzOk:Q:tekYue99iuQ99eui99Due99xue9:w998Jjjjjbcj;sb9Rgs8Kjjjjbcbhzasc:Cefcbc;Kbz:xjjjb8AdnabaeSmbabaeadcdtz:wjjjb8AkdnamcdGTmbalcrfci4cbyd;y:L:cjbHjjjjbbhHasc:Cefasyd;8egecdtfaHBdbasaecefBd;8ecbhlcbhednadTmbabheadhOinaHaeydbci4fcb86bbaeclfheaOcufgOmbkcbhlabheadhOinaHaeydbgAci4fgCaCRbbgCceaAcrGgAtV86bbaCcu7aA4ceGalfhlaeclfheaOcufgOmbkcualcdtalcFFFFi0Ehekaecbyd;y:L:cjbHjjjjbbhzasc:Cefasyd;8egecdtfazBdbasaecefBd;8ealcd4alfhOcehHinaHgecethHaeaO6mbkcbhXcuaecdtgOaecFFFFi0Ecbyd;y:L:cjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8eaHcFeaOz:xjjjbhQdnadTmbaecufhLcbhKindndnaQabaKcdtfgYydbgAc:v;t;h;Ev2aLGgOcdtfgCydbgHcuSmbceheinazaHcdtfydbaASmdaOaefhHaecefheaQaHaLGgOcdtfgCydbgHcu9hmbkkazaXcdtfaABdbaCaXBdbaXhHaXcefhXkaYaHBdbaKcefgKad9hmbkkaQcbyd;C:L:cjbH:bjjjbbasasyd;8ecufBd;8ekcbh8AcualcefgecdtaecFFFFi0Ecbyd;y:L:cjbHjjjjbbhKasc:Cefasyd;8egecdtfaKBdbasaKBdNeasaecefBd;8ecuadcitadcFFFFe0Ecbyd;y:L:cjbHjjjjbbhEasc:Cefasyd;8egecdtfaEBdbasaEBd:yeasaecefBd;8eascNefabadalcbz:cjjjbcualcdtgealcFFFFi0Eg3cbyd;y:L:cjbHjjjjbbhHasc:Cefasyd;8egOcdtfaHBdbasaOcefBd;8ea3cbyd;y:L:cjbHjjjjbbhXasc:Cefasyd;8egOcdtfaXBdbasaOcefBd;8eaHaXaialavazasc:Cefz:djjjbalcbyd;y:L:cjbHjjjjbbh5asc:Cefasyd;8egOcdtfa5BdbasaOcefBd;8ea3cbyd;y:L:cjbHjjjjbbhOasc:Cefasyd;8egAcdtfaOBdbasaAcefBd;8ea3cbyd;y:L:cjbHjjjjbbhAasc:Cefasyd;8egCcdtfaABdbasaCcefBd;8eaOcFeaez:xjjjbh8EaAcFeaez:xjjjbh8FdnalTmbindnaKa8AgAcefg8AcdtfydbgCaKaAcdtgefydbgOSmbaCaO9RhYaEaOcitfhaa8Faefhha8EaefhLcbhCindndnaaaCcitfydbgQaA9hmbaLaABdbahaABdbxekdnaKaQcdtggfgeclfydbgOaeydbgeSmbaOae9RhOaEaecitfheinaeydbaASmdaecwfheaOcufgOmbkka8FagfgeaAaQaeydbcuSEBdbaLaQaAaLydbcuSEBdbkaCcefgCaY9hmbkka8Aal9hmbkaHhOaXhAa8EhQa8FhCcbheindndnaeaOydbgL9hmbdnaeaAydbgL9hmbaQydbhLdnaCydbgYcu9hmbaLcu9hmba5aefcb86bbxikdnaYcuSmbaLcuSmbaeaYSmbaHaYcdtfydbaHaLcdtfydb9hmba5aefcd86bbxika5aefhadnaeaYSmbaeaLSmbaace86bbxikaacv86bbxdkdnaeaXaLcdtgYfydb9hmbdnaCydbgacuSmbaeaaSmbaQydbggcuSmbaeagSmba8FaYfydbghcuSmbahaLSmba8EaYfydbgYcuSmbaYaLSmbaHaacdtfydbgLaHaYcdtfydb9hmbaLaHagcdtfydbgYSmbaYaHahcdtfydb9hmba5aefcd86bbxika5aefcv86bbxdka5aefcv86bbxeka5aefa5aLfRbb86bbkaOclfhOaAclfhAaQclfhQaCclfhCalaecefge9hmbkdnamcaGTmbcbh8Jindndna5a8Jfg8KRbbg8Lc9:fPlbeebekdndndnaHa8Jcdtfydbgea8J9hmbcbhYcbh8MaqTmednazTmbcbh8Ma8JheinaqazaecdtgefydbfRbbce4a8MVceGh8MaXaefydbgea8J9hmbxikkcbh8Ma8JheinaqaefRbbce4a8MVceGh8MaXaecdtfydbgea8J9hmbxdkka5aefRbbhexeka8JheindnaKaecdtg8AfgeclfydbgOaeydbgeSmbaOae9RhgaEaecitfhhaHa8AfhacbhLinahaLcitfydbgQhednindnaKaecdtgCfgeclfydbgOaeydbgeSmbaOae9RhOaEaecitfheaaydbhAdninaHaeydbcdtfydbaASmeaecwfheaOcufgOTmdxbkkcbhexdkaXaCfydbgeaQ9hmbkcehekaYaeVhYaLcefgLag9hmbkkaXa8Afydbgea8J9hmbka8LclciaYceGEa8MEheka8Kae86bbka8Jcefg8Jal9hmbkkdnaqTmbdndnazTmbazheaHhOalhAindnaqaeydbfRbbceGTmba5aOydbfcv86bbkaeclfheaOclfhOaAcufgAmbxdkkaqheaHhOalhAindnaeRbbceGTmba5aOydbfcv86bbkaecefheaOclfhOaAcufgAmbkkaHhealhAa5hOindna5aeydbfRbbcv9hmbaOcv86bbkaeclfheaOcefhOaAcufgAmbkkamceGTmba5healhOindndnaeRbbcufPlbeebekaecv86bbkaecefheaOcufgOmbkkcbh8Ncualcx2alc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbh8Kasc:Cefasyd;8egecdtfa8KBdbasaecefBd;8eascbBd:qeas9cb83i1ea8Kaialavazasc1efz:ejjjbhydndnaDmbcbh8PcbhaxekcbhaawhecbhOindnaeIdbJbbbb9ETmbasaacdtfaOBdbaacefhakaeclfheaDaOcefgO9hmbkcuaaal2gecdtaecFFFFi0Ecbyd;y:L:cjbHjjjjbbh8Pasc:Cefasyd;8egecdtfa8PBdbasaecefBd;8ealTmbdnaambcbhaxekarcd4hgdnazTmbaacdthhcbhLa8PhYinaoazaLcdtfydbag2cdtfhQasheaYhOaahAinaOaQaeydbcdtgCfIdbawaCfIdbNUdbaeclfheaOclfhOaAcufgAmbkaYahfhYaLcefgLal9hmbxdkkaacdthhcbhLa8PhYinaoaLag2cdtfhQasheaYhOaahAinaOaQaeydbcdtgCfIdbawaCfIdbNUdbaeclfheaOclfhOaAcufgAmbkaYahfhYaLcefgLal9hmbkkcualc8S2gOalc;D;O;f8U0EgCcbyd;y:L:cjbHjjjjbbheasc:Cefasyd;8egAcdtfaeBdbasaAcefBd;8eaecbaOz:xjjjbhIcbh8RcbhgdnaaTmbcbh8NaCcbyd;y:L:cjbHjjjjbbhgasc:Cefasyd;8egecdtfagBdbasaecefBd;8eagcbaOz:xjjjb8Acuaaal2gecltgOaecFFFFb0Ecbyd;y:L:cjbHjjjjbbh8Rasc:Cefasyd;8egecdtfa8RBdbasaecefBd;8ea8RcbaOz:xjjjb8AamcjjjjdGTmbcualcltgealcFFFFb0Ecbyd;y:L:cjbHjjjjbbh8Nasc:Cefasyd;8egOcdtfa8NBdbasaOcefBd;8ea8Ncbaez:xjjjb8AkdnadTmbcbhQabhOina8KaOclfydbgLcx2fgeIdba8KaOydbgYcx2fgAIdbg8S:tgRa8KaOcwfydbghcx2fgCIdlaAIdlg8U:tg8VNaeIdla8U:tg8WaCIdba8S:tg8XN:tg8Ya8YNa8WaCIdwaAIdwg8Z:tg80NaeIdwa8Z:tg8Wa8VN:tg81a81Na8Wa8XNaRa80N:tg80a80NMMg8V:rhBa8Yh8Xa80h8Wa81hRdna8VJbbbb9EgATmba8YaB:vh8Xa80aB:vh8Wa81aB:vhRkaIaHaYcdtfydbgCc8S2fgeaRaB:rg8VaRNNg83aeIdbMUdbaea8Wa8Va8WNgUNg85aeIdlMUdlaea8Xa8Va8XNg86Ng87aeIdwMUdwaeaRaUNgUaeIdxMUdxaea86aRNg88aeIdzMUdzaea8Wa86Ng89aeIdCMUdCaeaRa8Va8Xa8ZNaRa8SNa8Ua8WNMM:mg8:Ng86NgRaeIdKMUdKaea8Wa86Ng8WaeId3MUd3aea8Xa86Ng8XaeIdaMUdaaea86a8:Ng86aeId8KMUd8Kaea8VaeIdyMUdyaIaHaLcdtfydbgLc8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdyaIaHahcdtfydbgYc8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdydna8NTmbdnaATmba8YaB:vh8Ya80aB:vh80a81aB:vh81ka8NaCcltfgeaBJbbbZNgRa80Ng8VaeIdlMUdlaeaRa8YNg8WaeIdwMUdwaeaRa81Ng8XaeIdbMUdbaeaRa8S:ma81Na8Ua80N:ta8Za8YN:tNgRaeIdxMUdxa8NaLcltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxa8NaYcltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxkaOcxfhOaQcifgQad6mbkkdnalTmbJq;x8J88J;n;m;m89J:v:;;w8ZamczGEamc;abGEh80cbhOaHhCazhQaIhea8KhAindnaOaCydb9hmbaOhLdnazTmbaQydbhLka80hRdnaqTmbJbbjZa80aqaLfRbbclGEhRkaecxfgLaLIdbJbbbbMUdbaeczfgLaLIdbJbbbbMUdbaecCfgLaLIdbJbbbbMUdbaeaRaecyfgLIdbg8YNgRaeIdbMUdbaeclfgYaRaYIdbMUdbaecwfgYaRaYIdbMUdbaecKfgYaYIdbaAIdbg8WaRN:tUdbaAcwfIdbh8Vaec3fgYaYIdbaRaAclfIdbg8XN:tUdbaecafgYaYIdbaRa8VN:tUdbaec8KfgYIdbh81aLa8YaRMUdbaYa81aRa8Va8VNa8Wa8WNa8Xa8XNMMNMUdbkaCclfhCaQclfhQaec8SfheaAcxfhAalaOcefgO9hmbkkdnadTmbcbh8AabhLinaba8AcdtfhYcbheindna5aLaefydbgCfRbbgOTmba5aYaec:G:G:cjbfydbcdtfydbgQfRbbcFeGgATmbdnaOclSghmbaOci6mbaAclSmbaAcd0mekdnaOcd0mba8EaCcdtfydbaQ9hmekdnaAcd0mba8FaQcdtfydbaC9hmekdndnahmbaAcl9hmekaOciSmeaAciSmekJbbbZJbbbZJbbacaAcdSEaOcdSEhUdna8KaYaec:K:G:cjbfydbcdtfydbcx2fgOIdwa8KaCcx2fgAIdwg86:tg8Sa8KaQcx2fghIdwa86:tg8Xa8XNahIdbaAIdbg8U:tg80a80NahIdlaAIdlg8Z:tg8Va8VNMMg81Na8Xa8Sa8XNaOIdba8U:tg83a80Na8VaOIdla8Z:tg85NMMg8WN:tg8Ya8YNa83a81Na80a8WN:tgRaRNa85a81Na8Va8WN:tg8Wa8WNMMgBJbbbb9ETmba8YaB:rgB:vh8Ya8WaB:vh8WaRaB:vhRkaUa81:rNgBa8Ya86NaRa8UNa8Za8WNMM:mg81Ng87a81Nh88a80a85Na8Va83N:tg81a81Na8Va8SNa8Xa85N:tg8Va8VNa8Xa83Na80a8SN:tg8Xa8XNMMg83:rh80a8Ya87Nh85a8Wa87Nh89aRa87Nh87a8WaBa8YNg8SNh8:a8SaRNhZaRaBa8WNgnNhca8Ya8SNh8Ya8WanNh8WaRaBaRNNh8Sdna83Jbbbb9ETmba81a80:vh81a8Xa80:vh8Xa8Va80:vh8VkaIaHaCcdtfydbc8S2fgOaOIdba8Sa8VaUa80:rNgRa8VNNMg80MUdbaOa8Wa8XaRa8XNg8SNMg83aOIdlMUdlaOa8Ya81aRa81Ng8WNMg8YaOIdwMUdwaOaca8Va8SNMg8SaOIdxMUdxaOaZa8Wa8VNMgUaOIdzMUdzaOa8:a8Xa8WNMg8WaOIdCMUdCaOa87a8VaRa81a86Na8Va8UNa8Za8XNMMg86:mNgRNMg8VaOIdKMUdKaOa89a8XaRNMg8XaOId3MUd3aOa85a81aRNMg81aOIdaMUdaaOa88a86aRN:tgRaOId8KMUd8KaOaBaOIdyMUdyaIaHaQcdtfydbc8S2fgOa80aOIdbMUdbaOa83aOIdlMUdlaOa8YaOIdwMUdwaOa8SaOIdxMUdxaOaUaOIdzMUdzaOa8WaOIdCMUdCaOa8VaOIdKMUdKaOa8XaOId3MUd3aOa81aOIdaMUdaaOaRaOId8KMUd8KaOaBaOIdyMUdykaeclfgecx9hmbkaLcxfhLa8Acifg8Aad6mbkkdnamcjeGTmbalTmbcbh9cindnaKa9cgecdtgOfydbghaKaecefg9ccdtfydbg8M9pmba8Kaecx2fhDaIaHaOfydbgCc8S2fh8AindnaHaEahcitfgeydbgLcdtfydbg8JaC0mbaeydlh8LcuhAaLheindnaKaecdtgYfgeclfydbgOaeydbgeSmbaOae9RhOaEaecitfheindnaHaeydbcdtfydbaC9hmbaAcu9hhQaLhAaQmbaeclfydbhAkaecwfheaOcufgOmbkkaXaYfydbgeaL9hmbkaAaLSmbaAcuSmba8KaLcx2fgeIdbaDIdbg81:tgRa8Ka8Lcx2fgOIdlaDIdlg80:tg8XNaeIdla80:tg8VaOIdba81:tg8YN:tg86a8KaAcx2fgAIdba81:tg8Za8VNaAIdla80:tg83aRN:tg8SNa8VaOIdwaDIdwgB:tg8UNaeIdwaB:tg8Wa8XN:tg85a83a8WNaAIdwaB:tg87a8VN:tgUNa8Wa8YNaRa8UN:tg88a87aRNa8Za8WN:tg89NMMa86a86Na85a85Na88a88NMM:rJ:A:z9z:;Na8Sa8SNaUaUNa89a89NMM:rN9Gmbdna8Ua8Wa8WNaRaRNa8Va8VNMMg8SNa8Wa8Ua8WNa8YaRNa8Va8XNMMg86N:tg8Ua8UNa8Ya8SNaRa86N:tg8Ya8YNa8Xa8SNa8Va86N:tg86a86NMMg8XJbbbb9ETmba8Ua8X:rg8X:vh8Ua86a8X:vh86a8Ya8X:vh8Yka8S:rg8Xa8UaBNa8Ya81Na80a86NMM:mgUNg85aUNhUa8Ua85Nh88a86a85Nh89a8Ya85Nh8:a86a8Xa8UNg85NhZa85a8YNhna8Ya8Xa86NgcNhJa8Ua85Nh8Ua86acNh86a8Ya8Xa8YNNh85dna87a8SNa8Wa87a8WNa8ZaRNa8Va83NMMg8YN:tg8Wa8WNa8Za8SNaRa8YN:tgRaRNa83a8SNa8Va8YN:tg8Va8VNMMg8YJbbbb9ETmba8Wa8Y:rg8Y:vh8Wa8Va8Y:vh8VaRa8Y:vhRka8Aa8AIdba85aRa8XaRNNMg8SMUdba8Aa86a8Va8Xa8VNg8ZNMg86a8AIdlMUdla8Aa8Ua8Wa8Xa8WNg8YNMg8Ua8AIdwMUdwa8AaJaRa8ZNMg8Za8AIdxMUdxa8Aana8YaRNMg83a8AIdzMUdza8AaZa8Va8YNMg85a8AIdCMUdCa8Aa8:aRa8Xa8WaBNaRa81Na80a8VNMMg81:mNg8YNMgRa8AIdKMUdKa8Aa89a8Va8YNMg8Va8AId3MUd3a8Aa88a8Wa8YNMg8Wa8AIdaMUdaa8AaUa81a8YN:tg8Ya8AId8KMUd8Ka8Aa8Xa8XMg8Xa8AIdyMUdyaIa8Jc8S2fgea8SaeIdbMUdbaea86aeIdlMUdlaea8UaeIdwMUdwaea8ZaeIdxMUdxaea83aeIdzMUdzaea85aeIdCMUdCaeaRaeIdKMUdKaea8VaeId3MUd3aea8WaeIdaMUdaaea8YaeId8KMUd8Kaea8XaeIdyMUdykahcefgha8M9hmbkka9cal9hmbkkdnadTmbaaTmbcbhYinJbbbbh80a8KabaYcdtfgeclfydbgLcx2fgOIdwa8Kaeydbghcx2fgAIdwg8Z:tg8Va8VNaOIdbaAIdbg83:tg8Wa8WNaOIdlaAIdlg85:tg8Xa8XNMMg8Sa8Kaecwfydbg8Acx2fgeIdwa8Z:tg8YNa8Va8YNa8WaeIdba83:tg81Na8XaeIdla85:tgBNMMgRa8VN:tJbbbbJbbjZa8Sa8Ya8YNa81a81NaBaBNMMg8UNaRaRN:tg86:va86Jbbbb9BEg86Nh88a8Ua8VNaRa8YN:ta86Nh89a8SaBNaRa8XN:ta86Nh8:a8Ua8XNaRaBN:ta86NhZa8Sa81NaRa8WN:ta86Nhna8Ua8WNaRa81N:ta86Nhca8WaBNa8Xa81N:tgRaRNa8Xa8YNa8VaBN:tgRaRNa8Va81Na8Wa8YN:tgRaRNMM:rJbbbZNhRa8Pahaa2g8JcdtfhOa8Pa8Aaa2g8McdtfhAa8PaLaa2gDcdtfhCa8Z:mhJa85:mh9ea83:mhTascjdfheaahQJbbbbhBJbbbbh86Jbbbbh8SJbbbbh8UJbbbbh8ZJbbbbh83Jbbbbh85Jbbbbh87JbbbbhUinaecwfaRa89aCIdbaOIdbg8Y:tg8XNa88aAIdba8Y:tg81NMg8VNUdbaeclfaRaZa8XNa8:a81NMg8WNUdbaeaRaca8XNana81NMg8XNUdbaecxfaRaJa8VNa9ea8WNa8YaTa8XNMMMg8YNUdbaRa8Va8WNNa8ZMh8ZaRa8Va8XNNa8UMh8UaRa8Wa8XNNa8SMh8SaRa8Ya8YNNaUMhUaRa8Va8YNNa87Mh87aRa8Wa8YNNa85Mh85aRa8Xa8YNNa83Mh83aRa8Va8VNNa86Mh86aRa8Wa8WNNaBMhBaRa8Xa8XNNa80Mh80aOclfhOaCclfhCaAclfhAaeczfheaQcufgQmbkagahc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyagaLc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyaga8Ac8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdya8Ra8JcltfhLcbhOaahCinaLaOfgeascjdfaOfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbka8RaDcltfhLcbhOaahCinaLaOfgeascjdfaOfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbka8Ra8McltfhLcbhOaahCinaLaOfgeascjdfaOfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbkaYcifgYad6mbkkcbhAdndnamcwGgSmbJbbbbh86cbh9hcbh9icbh6xekcbh9ha3cbyd;y:L:cjbHjjjjbbh6asc:Cefasyd;8egecdtfa6BdbasaecefBd;8ecua6alabadaHz:fjjjbgCcltaCcjjjjiGEcbyd;y:L:cjbHjjjjbbh9iasc:Cefasyd;8egecdtfa9iBdbasaecefBd;8ea9iaCa6a8Kalz:gjjjbJFFuuh86aCTmba9iheaChOinaeIdbgRa86a86aR9EEh86aeclfheaOcufgOmbkaCh9hkdnalTmbaKclfheaKydbhCa5hOalhQcbhAincbaeydbgLaC9RaORbbcpeGEaAfhAaOcefhOaeclfheaLhCaQcufgQmbkaAce4hAkcuadaA9Rcifg9kcx2a9kc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbh0asc:Cefasyd;8egecdtfa0BdbasaecefBd;8ecua9kcdta9kcFFFFi0Ecbyd;y:L:cjbHjjjjbbh9masc:Cefasyd;8egecdtfa9mBdbasaecefBd;8ea3cbyd;y:L:cjbHjjjjbbh9nasc:Cefasyd;8egecdtfa9nBdbasaecefBd;8ealcbyd;y:L:cjbHjjjjbbh9oasc:Cefasyd;8egecdtfa9oBdbasaecefBd;8eaxaxNayJbbjZamclGEg9pa9pN:vh87JbbbbhUdnadak9nmbdna9kci6mbamcjdGh9qaaclth9ra0cwfh9sJbbbbh85JbbbbhUinascNefabadalaHz:cjjjbabh8Acbh3cbh9tinaba9tcdtfh8McbheindnaHa8AaefydbgAcdtghfydbgCaHa8Maec:W:G:cjbfydbcdtfydbgOcdtg8JfydbgQSmba5aOfRbbgYco2a5aAfRbbgLfRb;a:G:cjbg8LaLco2aYfgDRb;a:G:cjbg9cVcFeGTmbdnaQaC9nmbaDRb;W:G:cjbcFeGmekdnaLcufcFeGce0mbaYTmba8EahfydbaO9hmekdnaLTmbaYcufcFeGce0mba8Fa8JfydbaA9hmeka0a3cx2fgCaOaAa9ccFeGgQEBdlaCaAaOaQEBdbaCaQa8LGcb9hBdwa3cefh3kaeclfgecx9hmbkdna9tcifg9tad9pmba8Acxfh8Aa3cifa9k9nmekka3TmdcbhDinaIaHa0aDcx2fghydbgLcdtgCfydbg8Jc8S2fgeIdwa8KahydlgYcx2fgOIdwg8WNaeIdzaOIdbg8XNaeIdaMgRaRMMa8WNaeIdlaOIdlg8YNaeIdCa8WNaeId3MgRaRMMa8YNaeIdba8XNaeIdxa8YNaeIdKMgRaRMMa8XNaeId8KMMM:lhRJbbbbJbbjZaeIdyg8V:va8VJbbbb9BEh8Vdndnahydwg8MmbJFFuuhBxekJbbbbJbbjZaIaHaYcdtfydbc8S2fgeIdyg81:va81Jbbbb9BEaeIdwa8KaLcx2fgOIdwg81NaeIdzaOIdbg80NaeIdaMgBaBMMa81NaeIdlaOIdlgBNaeIdCa81NaeId3Mg81a81MMaBNaeIdba80NaeIdxaBNaeIdKMg81a81MMa80NaeId8KMMM:lNhBka8VaRNh80dnaaTmbagaLc8S2fgAIdwa8WNaAIdza8XNaAIdaMgRaRMMa8WNaAIdla8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaYaa2gQcdtfhOa8RaLaa2g8AcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEh8Sdndna8MmbJbbbbhRxekagaYc8S2fgAIdwa8KaLcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Pa8AcdtfhOa8RaQcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEhRka80a8SMh80aBaRMhBdndndna5aLfRbbc9:fPibeedkdna8Fa8Ea8EaCfydbaYSEaXaCfydbgQcdtfydbgCcu9hmbaXaYcdtfydbhCkagaQc8S2fgAIdwa8KaCcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaCaa2g8AcdtfhOa8RaQaa2g8JcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEh8Sdndna8MmbJbbbbhRxekagaCc8S2fgAIdwa8KaQcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Pa8JcdtfhOa8Ra8AcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEhRka80a8SMh80aBaRMhBxdkaXaCfydbgCaLSmbaHaYcdtfydbh8Aindndna8EaCcdtgQfydbgecuSmbaHaecdtfydba8ASmekdna8FaQfydbgecuSmbaHaecdtfydba8ASmekaYhekagaCc8S2fgAIdwa8Kaecx2fgOIdwg8WNaAIdzaOIdbg8XNaAIdaMgRaRMMa8WNaAIdlaOIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Paeaa2cdtfhOa8RaCaa2cltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbka80aR:lgRa81aRa819DEaRa9qEMh80aXaQfydbgCaL9hmbkkdna5aYfRbbgeciSmbaecl9hmeka8MTmbaXaYcdtfydbgCaYSmbindndna8EaCcdtgQfydbgecuSmbaHaecdtfydba8JSmekdna8FaQfydbgecuSmbaHaecdtfydba8JSmekaLhekagaCc8S2fgAIdwa8Kaecx2fgOIdwg8WNaAIdzaOIdbg8XNaAIdaMgRaRMMa8WNaAIdlaOIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Paeaa2cdtfhOa8RaCaa2cltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaBaR:lgRa81aRa819DEaRa9qEMhBaXaQfydbgCaY9hmbkkahaBa80aBa809DgeEUdwahaLaYaea8Mcb9hGgeEBdlahaYaLaeEBdbaDcefgDa39hmbkascjdfcbcj;qbz:xjjjb8Aa9shea3hOinascjdfaeydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbcefBdbaecxfheaOcufgOmbkcbhecbhOinascjdfaefgAydbhCaAaOBdbaCaOfhOaeclfgecj;qb9hmbkcbhea9shOinascjdfaOydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbgAcefBdba9maAcdtfaeBdbaOcxfhOa3aecefge9hmbkadak9RgAci9Uh9udnalTmbcbhea9nhOinaOaeBdbaOclfhOalaecefge9hmbkkcbh9va9ocbalz:xjjjbh9caAcO9Uh9wa9uce4h9tcbh8Lcbh8Mdnina0a9ma8Mcdtfydbcx2fg8JIdwgRa879Emea8La9u9pmeJFFuuh8Vdna9ta39pmba0a9ma9tcdtfydbcx2fIdwJbb;aZNh8VkdnaRa8V9ETmbaRaU9ETmba8La9w0mdkdna9caHa8JydlgDcdtg9xfg8AydbgAfg9yRbba9caHa8Jydbghcdtg9zfydbgefg9ARbbVmba5ahfRbbh9BdndnaKaecdtfgOclfydbgCaOydbgOSmbaCaO9RhCa8KaAcx2fhLa8Kaecx2fhYaEaOcitfheindna9naeydbcdtfydbgOaASmba9naeclfydbcdtfydbgQaASmbaOaQSmba8KaQcx2fgQIdba8KaOcx2fgOIdbg8W:tgRaYIdlaOIdlg8X:tg80NaQIdla8X:tg8VaYIdba8W:tgBN:tg8YaRaLIdla8X:tg8SNa8VaLIdba8W:tg8UN:tg8XNa8VaYIdwaOIdwg81:tg8ZNaQIdwa81:tg8Wa80N:tg80a8VaLIdwa81:tg83Na8Wa8SN:tg8VNa8WaBNaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9FmikaecwfheaCcufgCmbkkdndna9Bc99fcFeGce0mba9na9zfaDBdbaXa9zfydbgeahSmeina8AydbhAdndna8EaecdtgOfydbgecuSmbaHaecdtfydbaASmekdna8FaOfydbgecuSmbaHaecdtfydbaASmekaDheka9naOfaeBdbaXaOfydbgeah9hmbxdkkdndna9BcFeGcdSmbaDhexekdna8Fa8Ea8Ea9zfydbaDSEaXa9zfydbghcdtfydbgecu9hmbaXa9xfydbheka9na9zfaDBdbka9nahcdtfaeBdbka9Ace86bba9yce86bba8JIdwgRaUaUaR9DEhUa9vcefh9vcecda9BcFeGceSEa8Lfh8Lxeka9tcefh9tka8Mcefg8Ma39hmbkka9vTmddnalTmbcbhLcbhhindna9nahcdtgefydbgAahSmbaHaAcdtfydbh8AdnahaHaefydb9hg8JmbaIa8Ac8S2fgeaIahc8S2fgOIdbaeIdbMUdbaeaOIdlaeIdlMUdlaeaOIdwaeIdwMUdwaeaOIdxaeIdxMUdxaeaOIdzaeIdzMUdzaeaOIdCaeIdCMUdCaeaOIdKaeIdKMUdKaeaOId3aeId3MUd3aeaOIdaaeIdaMUdaaeaOId8KaeId8KMUd8KaeaOIdyaeIdyMUdya8NTmba8Na8Acltfgea8NahcltfgOIdbaeIdbMUdbaeaOIdlaeIdlMUdlaeaOIdwaeIdwMUdwaeaOIdxaeIdxMUdxkaaTmbagaAc8S2fgeagahc8S2g8MfgOIdbaeIdbMUdbaeaOIdlaeIdlMUdlaeaOIdwaeIdwMUdwaeaOIdxaeIdxMUdxaeaOIdzaeIdzMUdzaeaOIdCaeIdCMUdCaeaOIdKaeIdKMUdKaeaOId3aeId3MUd3aeaOIdaaeIdaMUdaaeaOId8KaeId8KMUd8KaeaOIdyaeIdyMUdya9raA2hYa8RhOaahCinaOaYfgeaOaLfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbka8JmbJbbbbJbbjZaIa8MfgeIdygR:vaRJbbbb9BEaeIdwa8Ka8Acx2fgOIdwgRNaeIdzaOIdbg8VNaeIdaMg8Wa8WMMaRNaeIdlaOIdlg8WNaeIdCaRNaeId3MgRaRMMa8WNaeIdba8VNaeIdxa8WNaeIdKMgRaRMMa8VNaeId8KMMM:lNgRa85a85aR9DEh85kaLa9rfhLahcefghal9hmbkcbhOa8EheindnaeydbgAcuSmbdnaOa9naAcdtgCfydbgA9hmbcuhAa8EaCfydbgCcuSmba9naCcdtfydbhAkaeaABdbkaeclfhealaOcefgO9hmbkcbhOa8FheindnaeydbgAcuSmbdnaOa9naAcdtgCfydbgA9hmbcuhAa8FaCfydbgCcuSmba9naCcdtfydbhAkaeaABdbkaeclfhealaOcefgO9hmbkka85aUaaEh85cbhOabhecbhAindnaHa9naeydbcdtfydbgLcdtfydbgCaHa9naeclfydbcdtfydbgYcdtfydbgQSmbaCaHa9naecwfydbcdtfydbg8AcdtfydbghSmbaQahSmbabaOcdtfgCaLBdbaCcwfa8ABdbaCclfaYBdbaOcifhOkaecxfheaAcifgAad6mbkdndnaSmbaOhdxekdnaOak0mbaOhdxekdna86a859FmbaOhdxekJFFuuh86cbhdabhecbhAindna9ia6aeydbgCcdtfydbcdtfIdbgRa859ETmbaeclf8Pdbh9CabadcdtfgQaCBdbaQclfa9C83dbaRa86a86aR9EEh86adcifhdkaecxfheaAcifgAaO6mbkkadak0mbxdkkascNefabadalaHz:cjjjbkdndnadak0mbadhYxekdnaSmbadhYxekdna86a879FmbadhYxekcehQina86Jbb;aZNgRa87aRa879DEh8WJbbbbhRdna9hTmba9ihea9hhOinaeIdbg8VaRa8Va8W9FEaRa8VaR9EEhRaeclfheaOcufgOmbkkJFFuuh86cbhYabhecbhOindna9ia6aeydbgAcdtfydbcdtfIdbg8Va8W9ETmbaeclf8Pdbh9CabaYcdtfgCaABdbaCclfa9C83dba8Va86a86a8V9EEh86aYcifhYkaecxfheaOcifgOad6mbkdnaQaYad9hVceGmbadhYxdkaRaUaUaR9DEhUaYak9nmecbhQaYhda86a879FmbkkdnamcjjjjdGTmba9ocbalz:xjjjbh8AdnaYTmbabheaYhOina8AaeydbgAfce86bba8AaHaAcdtfydbfce86bbaeclfheaOcufgOmbkkascNefabaYalaHz:cjjjbdndnalTmbcbhCindna8AaCfRbbTmbdna5aCfRbbPlbeebekdnaHaCcdtgLfydbgeaCSmba8KaCcx2fgOa8Kaecx2fgeydwBdwaOae8Pdb83dbxekaIaCc8S2fgQIdygnanJL:3;rUNgRMh87aQIdwgxaRMh8SaQIdlg9DaRMh8UaQIdbg9EaRMh81aQIdag9FaRa8KaCcx2fg8JIdwg88N:th8ZaQId3g9GaRa8JIdlg89N:th83aQIdKg9Ha8JIdbg8:aRN:th80JbbbbhZaQIdCg9IJbbbbMh85aQIdzg9JJbbbbMhBaQIdxg9KJbbbbMh86dndnaaTmbaChAinJbbbba87agaAc8S2fgOIdygR:vaRJbbbb9BEhRa8RaAaa2cltfheaOIdaa87Na8ZMh8ZaOId3a87Na83Mh83aOIdKa87Na80Mh80aOIdCa87Na85Mh85aOIdza87NaBMhBaOIdxa87Na86Mh86aOIdwa87Na8SMh8SaOIdla87Na8UMh8UaOIdba87Na81Mh81aahOina8ZaecwfIdbg8VaecxfIdbg8YNaRN:th8Za83aeclfIdbg8Wa8YNaRN:th83a85a8Wa8VNaRN:th85a81aeIdbg8Xa8XNaRN:th81a80a8Xa8YNaRN:th80aBa8Xa8VNaRN:thBa86a8Xa8WNaRN:th86a8Sa8Va8VNaRN:th8Sa8Ua8Wa8WNaRN:th8UaeczfheaOcufgOmbkaXaAcdtfydbgAaC9hmbka8NTmba8NaCcltfgeIdxhTaeIdwhcaeIdlhJaeIdbhRxekJbbbbhTJbbbbhcJbbbbhJJbbbbhRkaBa81:vg8Wa80Na8Z:ta85aBa86a81:vg8VN:tg8Za8Ua86a8VN:tg8Y:vg8Xa8Va80Na83:tg8UN:th83acaRa8WN:taJaRa8VN:tg86a8XN:tg85a8SaBa8WN:ta8Za8XN:tgB:vg8S:mh8Za86a8Y:vgc:mhJdnJbbbbaRaRa81:vg9eN:ta86acN:ta85a8SN:tg86:la87J:983:g81NgR9ETmba8Za83NaJa8UNa9ea80NaT:tMMa86:vhZka81:laR9ETmba8Y:laR9ETmbaB:laR9ETmba9e:maZNa8W:ma8ZaZNa83aB:vMgBNa8V:maJaZNa8X:maBNa8Ua8Y:vMMg85Na80:ma81:vMMMh87aKaLfgeclfydbgOaeydbge9RhhaEaecitfhLJbbbbhRdnaOaeSg8MmbJbbbbhRaLheahhAina8Kaeclfydbcx2fgOIdwa88:tg8Va8VNaOIdba8::tg8Va8VNaOIdla89:tg8Va8VNMMg8Va8Kaeydbcx2fgOIdwa88:tg8Wa8WNaOIdba8::tg8Wa8WNaOIdla89:tg8Wa8WNMMg8WaRaRa8W9DEgRaRa8V9DEhRaecwfheaAcufgAmbkaR:rgRaRNhRkaBa88:tg8Va8VNa87a8::tg8Va8VNa85a89:tg8Va8VNMMaR9EmbaQId8KhZdna8Mmbina8KaLclfydbcx2fgeIdba8KaLydbcx2fgOIdbg8W:tgRa89aOIdlg8X:tg80NaeIdla8X:tg8Va8:a8W:tg86N:tg8YaRa85a8X:tg8SNa8Va87a8W:tg8UN:tg8XNa8Va88aOIdwg81:tg8ZNaeIdwa81:tg8Wa80N:tg80a8VaBa81:tg83Na8Wa8SN:tg8VNa8Wa86NaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9FmdaLcwfhLahcufghmbkkJbbbbJbbjZan:vanJbbbb9BEgRaxaBNa9Ja87Na9FMg8Va8VMMaBNa9Da85Na9IaBNa9GMg8Va8VMMa85Na9Ea87Na9Ka85Na9HMg8Va8VMMa87NaZMMM:lNaRaxa88Na9Ja8:Na9FMg8Va8VMMa88Na9Da89Na9Ia88Na9GMg8Va8VMMa89Na9Ea8:Na9Ka89Na9HMg8Va8VMMa8:NaZMMM:lNJbb;aZNJ:983:g81M9Emba8JaBUdwa8Ja85Udla8Ja87UdbkaCcefgCal9hmbkdnaambcbhaxdkcbhQindna8AaQfRbbTmbaHaQcdtgefydbaQ9hmba5aQfhhaXaefh8Ja8KaQcx2fhAa8PaQaa2cdtfh8McbhEincuhCdnahRbbc99fcFeGce0mbaQhCa8JydbgeaQSmba8PaEcdtgOfhLa8MaOfIdbhRaQhCinaChOcuhCdnaLaeaa2cdtfIdbaR9CmbaOcuSmbaOhCagaec8S2fIdyagaOc8S2fIdy9ETmbaehCkaXaecdtfydbgeaQ9hmbkka8PaEcdtfhLa8RaEcltfhKaQheinaLaeaa2cdtfJbbbbJbbjZagaeaCaCcuSEgOc8S2fIdygR:vaRJbbbb9BEaKaOaa2cltfgOIdwaAIdwNaOIdbaAIdbNaOIdlaAIdlNMMaOIdxMNUdbaXaecdtfydbgeaQ9hmbkaEcefgEaa9hmbkkaQcefgQal9hmbxdkkaambcbhakaiavaoarawaaala8Ka8Pazasayasc1efa5a8Aaqz:hjjjbkdnamcjjjjlGTmbazmbaYTmbabhecbhLina5aeydbgAfRbbc3thQaecwfgXydbhHcjjjj94hCdna8EaAcdtgEfydbaeclfgKydbgOSmbcjjjj94cba8FaOcdtfydbaASEhCkaeaQaCVaAVBdba5aOfRbbc3thacjjjj94hCcjjjj94hQdna8EaOcdtfydbaHSmbcjjjj94cba8FaHcdtfydbaOSEhQkaKaaaQVaOVBdba5aHfRbbc3thOdna8EaHcdtfydbaASmbcjjjj94cba8FaEfydbaHSEhCkaXaOaCVaHVBdbaecxfheaLcifgLaY6mbkkdnazTmbaYTmbaYheinabazabydbcdtfydbBdbabclfhbaecufgembkkdnaPTmbaPa9paU:rNUdbkdnasyd;8egHTmbaHcdtasc:Ceffc98fheinaeydbcbyd;C:L:cjbH:bjjjbbaec98fheaHcufgHmbkkascj;sbf8KjjjjbaYk;Yieouabydlhvabydbclfcbaicdtz:xjjjbhoadci9UhrdnadTmbdnalTmbaehwadhDinaoalawydbcdtfydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbxdkkaehwadhDinaoawydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbkkdnaiTmbcbhDaohwinawydbhqawaDBdbawclfhwaqaDfhDaicufgimbkkdnadci6mbinaecwfydbhwaeclfydbhDaeydbhidnalTmbalawcdtfydbhwalaDcdtfydbhDalaicdtfydbhikavaoaicdtfgqydbcitfaDBdbavaqydbcitfawBdlaqaqydbcefBdbavaoaDcdtfgqydbcitfawBdbavaqydbcitfaiBdlaqaqydbcefBdbavaoawcdtfgwydbcitfaiBdbavawydbcitfaDBdlawawydbcefBdbaecxfhearcufgrmbkkabydbcbBdbk:todDue99aicd4aifhrcehwinawgDcethwaDar6mbkcuaDcdtgraDcFFFFi0Ecbyd;y:L:cjbHjjjjbbhwaoaoyd9GgqcefBd9GaoaqcdtfawBdbawcFearz:xjjjbhkdnaiTmbalcd4hlaDcufhxcbhminamhDdnavTmbavamcdtfydbhDkcbadaDal2cdtfgDydlgwawcjjjj94SEgwcH4aw7c:F:b:DD2cbaDydbgwawcjjjj94SEgwcH4aw7c;D;O:B8J27cbaDydwgDaDcjjjj94SEgDcH4aD7c:3F;N8N27axGhwamcdthPdndndnavTmbakawcdtfgrydbgDcuSmeadavaPfydbal2cdtfgsIdbhzcehqinaqhrdnadavaDcdtfydbal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmlkarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbxdkkakawcdtfgrydbgDcuSmbadamal2cdtfgsIdbhzcehqinaqhrdnadaDal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmikarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbkkaramBdbamhDkabaPfaDBdbamcefgmai9hmbkkakcbyd;C:L:cjbH:bjjjbbaoaoyd9GcufBd9GdnaeTmbaiTmbcbhDaehwinawaDBdbawclfhwaiaDcefgD9hmbkcbhDaehwindnaDabydbgrSmbawaearcdtfgrydbBdbaraDBdbkabclfhbawclfhwaiaDcefgD9hmbkkk;:odvuv998Jjjjjbca9Rgocbyd1:G:cjbBdKaocb8Pdj:G:cjb83izaocbydN:G:cjbBdwaocb8Pd:m:G:cjb83ibdnadTmbaicd4hrdnabmbdnalTmbcbhwinaealawcdtfydbar2cdtfhDcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxikkarcdthwcbhDincbhiinaoczfaifgqaeaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaeawfheaDcefgDad9hmbxdkkdnalTmbcbhwinabawcx2fgiaealawcdtfydbar2cdtfgDIdbUdbaiaDIdlUdlaiaDIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxdkkarcdthlcbhwaehDinabawcx2fgiaeawar2cdtfgqIdbUdbaiaqIdlUdlaiaqIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaDalfhDawcefgwad9hmbkkJbbbbaoIdbaoIdzgx:tgkakJbbbb9DEgkaoIdlaoIdCgm:tgPaPak9DEgkaoIdwaoIdKgP:tgsasak9DEhsdnabTmbadTmbJbbbbJbbjZas:vasJbbbb9BEhkinabakabIdbax:tNUdbabclfgoakaoIdbam:tNUdbabcwfgoakaoIdbaP:tNUdbabcxfhbadcufgdmbkkdnavTmbavaPUdwavamUdlavaxUdbkask:WlewudnaeTmbcbhvabhoinaoavBdbaoclfhoaeavcefgv9hmbkkdnaiTmbcbhrinadarcdtfhwcbhDinalawaDcdtgvyd:G:G:cjbcdtfydbcdtfydbhodnalawavfydbcdtfydbgqabaqcdtfgkydbgvSmbinakabavgqcdtfgxydbgvBdbaxhkaqav9hmbkkdnaoabaocdtfgkydbgvSmbinakabavgocdtfgxydbgvBdbaxhkaoav9hmbkkdnaqaoSmbabaqaoaqao0Ecdtfaqaoaqao6EBdbkaDcefgDci9hmbkarcifgrai6mbkkdnaembcbskcbhxindnalaxcdtgvfydbax9hmbaxhodnaxabavfgDydbgvSmbaDhqinaqabavgocdtfgkydbgvBdbakhqaoav9hmbkkaDaoBdbkaxcefgxae9hmbkcbhkabhvcbhoindndnaoalydbgq9hmbdnaoavydbgq9hmbavakBdbakcefhkxdkavabaqcdtfydbBdbxekavabaqcdtfydbBdbkalclfhlavclfhvaeaocefgo9hmbkakk;jiilud99euabcbaecltz:xjjjbhvdnalTmbadhoaihralhwinarcwfIdbhDarclfIdbhqavaoydbcltfgkarIdbakIdbMUdbakaqakIdlMUdlakaDakIdwMUdwakakIdxJbbjZMUdxaoclfhoarcxfhrawcufgwmbkkdnaeTmbavhkaehrinakcxfgoIdbhDaocbBdbakakIdbJbbbbJbbjZaD:vaDJbbbb9BEgDNUdbakclfgoaDaoIdbNUdbakcwfgoaDaoIdbNUdbakczfhkarcufgrmbkkdnalTmbinavadydbcltfgkaicwfIdbakIdw:tgDaDNaiIdbakIdb:tgDaDNaiclfIdbakIdl:tgDaDNMMgDakIdxgqaqaD9DEUdxadclfhdaicxfhialcufglmbkkdnaeTmbavcxfhkinabakIdbUdbakczfhkabclfhbaecufgembkkk:moerudnaoTmbaecd4hzdnavTmbaicd4hHavcdthOcbhAindnaPaAfRbbTmbaAhednaDTmbaDaAcdtfydbhekdnasTmbasaefRbbceGmekdnamaAfRbbcvSmbabaeaz2cdtfgiaraAcx2fgCIdbakNaxIdbMUdbaiaCIdlakNaxIdlMUdlaiaCIdwakNaxIdwMUdwkadaeaH2cdtfhXaqheawhiavhCinaXaeydbcdtgQfaiIdbalaQfIdb:vUdbaeclfheaiclfhiaCcufgCmbkkawaOfhwaAcefgAao9hmbxdkkdnasmbcbheaDhiindnaPaefRbbTmbaehCdnaDTmbaiydbhCkamaefRbbcvSmbabaCaz2cdtfgCarIdbakNaxIdbMUdbaCarclfIdbakNaxIdlMUdlaCarcwfIdbakNaxIdwMUdwkaiclfhiarcxfhraoaecefge9hmbxdkkdnaDTmbindnaPRbbTmbasaDydbgefRbbceGmbamRbbcvSmbabaeaz2cdtfgearIdbakNaxIdbMUdbaearclfIdbakNaxIdlMUdlaearcwfIdbakNaxIdwMUdwkaPcefhPaDclfhDamcefhmarcxfhraocufgombxdkkazcdthicbheindnaPaefRbbTmbasaefRbbceGmbamaefRbbcvSmbabarIdbakNaxIdbMUdbabclfarclfIdbakNaxIdlMUdbabcwfarcwfIdbakNaxIdwMUdbkarcxfhrabaifhbaoaecefge9hmbkkk8MbabaeadaialavcbcbcbcbcbaoarawaDz:bjjjbk8MbabaeadaialavaoarawaDaqakaxamaPz:bjjjbkRbababaeadaialavaoarawaDaqakaxcjjjjdVamz:bjjjbk:vgoque99due99duq998Jjjjjbc;Wb9Rgq8Kjjjjbcbhkaqcxfcbc;Kbz:xjjjb8Aaqcualcx2alc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbgxBdxaqceBd2axaialavcbcbz:ejjjb8AaqcualcdtalcFFFFi0Egmcbyd;y:L:cjbHjjjjbbgiBdzaqcdBd2dndnJFF959eJbbjZawJbbjZawJbbjZ9DE:vawJ9VO:d869DEgw:lJbbb9p9DTmbaw:OhPxekcjjjj94hPkadci9Uhsarco9UhzdndnaombaPcd9imekdnalTmbaPcuf:YhwdnaoTmbcbhvaihHaxhOindndnaoavfRbbceGTmbavcjjjjlVhAxekdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHaOcxfhOalavcefgv9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkadTmbcbhkaehvcbhOinakaiavclfydbcdtfydbgHaiavcwfydbcdtfydbgA9haiavydbcdtfydbgXaH9haXaA9hGGfhkavcxfhvaOcifgOad6mbkkarci9UhQdndnaz:Z:rJbbbZMgw:lJbbb9p9DTmbaw:Ohvxekcjjjj94hvkaQ:ZhLcbhKc:bwhzdninakaQ9pmeazaP9Rcd9imeavazcufgOavaO9iEaPcefavaP9kEhYdnalTmbaYcuf:YhwdnaoTmbcbhOaihHaxhvindndnaoaOfRbbceGTmbaOcjjjjlVhAxekdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHavcxfhvalaOcefgO9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkcbhOdnadTmbaehvcbhHinaOaiavclfydbcdtfydbgAaiavcwfydbcdtfydbgX9haiavydbcdtfydbgraA9haraX9hGGfhOavcxfhvaHcifgHad6mbkkdnas:ZgCaL:taY:Ygwaz:Y:tg8ANak:ZgEaO:Zg3:tNaEaL:tawaP:Y:tg5Na3aC:tNMg8EJbbbb9BmbaCaE:ta5a8Aa3aL:tNNNa8E:vawMhwkdndnaOaQ0mbaOhkaYhPxekaOhsaYhzkdndnaKcl0mbdnawJbbbZMgw:lJbbb9p9DTmbaw:Ohvxdkcjjjj94hvxekaPazfcd9ThvkaKcefgKcs9hmbkkdndndnakmbJbbjZhwcbhOcdhvaDmexdkalcd4alfhHcehOinaOgvcethOavaH6mbkaqcuavcdtavcFFFFi0Ecbyd;y:L:cjbHjjjjbbgYBdCaqciBd2aqamcbyd;y:L:cjbHjjjjbbgzBdKaqclBd2dnalTmbaPcuf:YhwdnaoTmbcbhOaihAaxhHindndnaoaOfRbbceGTmbaOcjjjjlVhXxekdndnaHclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqthXdndnaHcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarVhXdndnaHIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarcCtVhXkaAaXBdbaAclfhAaHcxfhHalaOcefgO9hmbxdkkaxhOaihHalhAindndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcCthXdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkarcqtaXVhXdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaHaXarVBdbaOcxfhOaHclfhHaAcufgAmbkkaqcuaYavazaialz:mjjjbgXc8S2gvaXc;D;O;f8U0Ecbyd;y:L:cjbHjjjjbbgiBd3aqcvBd2aicbavz:xjjjbhOdnadTmbcbhraehiinaxaiclfydbgocx2fgvIdbaxaiydbgPcx2fgHIdbg3:tgCaxaicwfydbgYcx2fgAIdlaHIdlg8A:tgwNavIdla8A:tgEaAIdba3:tg8EN:tgLaLNaEaAIdwaHIdwg5:tg8FNavIdwa5:tgEawN:tgwawNaEa8ENaCa8FN:tgCaCNMMg8E:rhEJbbnnJbbjZazaPcdtfydbgvazaocdtfydbgASavazaYcdtfydbgoSGgHEh8Fdna8EJbbbb9ETmbaLaE:vhLaCaE:vhCawaE:vhwkaOavc8S2fgvavIdbawa8FaE:rNgEawNNg8FMUdbavaCaEaCNgaNghavIdlMUdlavaLaEaLNg8ENggavIdwMUdwavawaaNgaavIdxMUdxava8EawNg8JavIdzMUdzavaCa8ENg8EavIdCMUdCavawaEaLa5Nawa3Na8AaCNMM:mg8ANg3NgwavIdKMUdKavaCa3NgCavId3MUd3avaLa3NgLavIdaMUdaava3a8ANg3avId8KMUd8KavaEavIdyMUdydnaHmbaOaAc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdyaOaoc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdykaicxfhiarcifgrad6mbkkcbhAaqcuaXcdtgvaXcFFFFi0Egicbyd;y:L:cjbHjjjjbbgHBdaaqcoBd2aqaicbyd;y:L:cjbHjjjjbbgiBd8KaqcrBd2aHcFeavz:xjjjbhPdnalTmbazhHinJbbbbJbbjZaOaHydbgrc8S2fgvIdygw:vawJbbbb9BEavIdwaxcwfIdbgwNavIdzaxIdbgCNavIdaMgLaLMMawNavIdlaxclfIdbgLNavIdCawNavId3MgwawMMaLNavIdbaCNavIdxaLNavIdKMgwawMMaCNavId8KMMM:lNhwdndnaParcdtgvfgrydbcuSmbaiavfIdbaw9ETmekaraABdbaiavfawUdbkaHclfhHaxcxfhxalaAcefgA9hmbkkdndnaXmbJbbbbhwxekJbbbbhwinaiIdbgCawawaC9DEhwaiclfhiaXcufgXmbkaw:rhwkakcd4akfhOcehiinaigvcethiavaO6mbkcbhOaqcuavcdtgiavcFFFFi0Ecbyd;y:L:cjbHjjjjbbgHBdyaHcFeaiz:xjjjbhXdnadTmbavcufhrcbhkcbhxindnazaeaxcdtfgvydbcdtfydbgiazavclfydbcdtfydbgOSmbaiazavcwfydbcdtfydbgvSmbaOavSmbaPavcdtfydbhAdndnaPaOcdtfydbgvaPaicdtfydbgi9pmbavaA9pmbaAhlaihoavhAxekdnaAai9pmbaAav9pmbaihlavhoxekavhlaAhoaihAkabakcx2fgvaABdbavcwfaoBdbavclfalBdbdnaXaoc:3F;N8N2alc:F:b:DD27aAc;D;O:B8J27arGgOcdtfgvydbgicuSmbcehHinaHhvdnabaicx2fgiydbaA9hmbaiydlal9hmbaiydwaoSmikavcefhHaXaOavfarGgOcdtfgvydbgicu9hmbkkavakBdbakcefhkkaxcifgxad6mbkakci2hOkcwhvaDTmekaDawUdbkavcdthvaqcxfc98fhiinaiavfydbcbyd;C:L:cjbH:bjjjbbavc98fgvmbkaqc;Wbf8KjjjjbaOk:0iewuabcFeaecdtz:xjjjbhbdnalmbcbskaecufhvdndnaiTmbcbhocbhrindndndnabaiarcdtgwfydbgDcm4aD7c:v;t;h;Ev2gecs4ae7avGgqcdtfgkydbgxcuSmbceheinaiaxcdtgxfydbaDSmdaqaefhxaecefheabaxavGgqcdtfgkydbgxcu9hmbkkakarBdbaoheaocefhoxekadaxfydbhekadawfaeBdbarcefgral9hmbxdkkcbhocbhDindnabaDcm4aD7c:v;t;h;Ev2gecs4ae7avGgqcdtfgkydbgxcuSmbaxaDSmbceheinabaqaefavGgqcdtfgkydbgxcuSmeaecefheaxaD9hmbkkdndnaxcu9hmbakaDBdbaoheaocefhoxekadaxcdtfydbhekadaDcdtfaeBdbaDcefgDal9hmbkkaok:3ldrue9:8Jjjjjbc;Wb9Rgr8Kjjjjbcbhwarcxfcbc;Kbz:xjjjb8AdnabaeSmbabaeadcdtz:wjjjb8AkarcualcdtalcFFFFi0EgDcbyd;y:L:cjbHjjjjbbgqBdxarceBd2aqcbaialavcbarcxfz:djjjbcualcx2alc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbhkarcxfaryd2gxcdtfakBdbaraxcefgmBd2akaialavcbcbz:ejjjb8AarcxfamcdtfaDcbyd;y:L:cjbHjjjjbbgiBdbaraxcdfgvBd2arcxfavcdtfcuaialaeadaqz:fjjjbgecltaecjjjjiGEcbyd;y:L:cjbHjjjjbbgqBdbaqaeaiakalz:gjjjbaxcifhkdnadTmbaoaoNhocbhwabhlcbheindnaqaialydbgvcdtfydbcdtfIdbao9ETmbalclf8PdbhPabawcdtfgDavBdbaDclfaP83dbawcifhwkalcxfhlaecifgead6mbkkdnakTmbaxcdtarcxffcwfhlinalydbcbyd;C:L:cjbH:bjjjbbalc98fhlakcufgkmbkkarc;Wbf8Kjjjjbawk;lOoDud99oue99vuv998Jjjjjbc;Wb9Rgw8KjjjjbdndnarmbcbhDxekawcxfcbc;Kbz:xjjjb8Aawcuadcx2adc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbgqBdxawceBd2aqaeadaicbcbz:ejjjb8AawcuadcdtadcFFFFi0Egkcbyd;y:L:cjbHjjjjbbgxBdzawcdBd2adcd4adfhecehiinaigmcethiamae6mbkcbhPawcuamcdtgsamcFFFFi0Ecbyd;y:L:cjbHjjjjbbgzBdCawciBd2dndnar:ZgH:rJbbbZMgO:lJbbb9p9DTmbaO:Ohixekcjjjj94hikamcufhAc:bwhCcbhXadhQcbhLinaiaCcufgeaiae9iEaPcefaiaP9kEhDdndnadTmbaDcuf:YhOaqhiaxheadhKindndnaiIdbaONJbbbZMgY:lJbbb9p9DTmbaY:Oh8Axekcjjjj94h8Aka8AcCth8AdndnaiclfIdbaONJbbbZMgY:lJbbb9p9DTmbaY:OhExekcjjjj94hEkaEcqta8AVh8AdndnaicwfIdbaONJbbbZMgY:lJbbb9p9DTmbaY:OhExekcjjjj94hEkaea8AaEVBdbaicxfhiaeclfheaKcufgKmbkazcFeasz:xjjjbh3cbh5cbh8Eindna3axa8Ecdtfydbg8Acm4a8A7c:v;t;h;Ev2gics4ai7aAGgKcdtfgEydbgecuSmbaea8ASmbcehiina3aKaifaAGgKcdtfgEydbgecuSmeaicefhiaea8A9hmbkkaEa8ABdba5aecuSfh5a8Ecefg8Ead9hmbxdkkazcFeasz:xjjjb8Acbh5kdnaQ:ZgYaH:taD:YgOaC:Y:tg8FNaX:Zgaa5:Zgh:tNaaaH:taOaP:Y:tggNahaY:tNMg8JJbbbb9BmbaYaa:taga8FahaH:tNNNa8J:vaOMhOkaPaDa5ar0geEhPaXa5aeEhXdna5arSmbaDaCaeEgCaP9Rcd9imbdndnaLcl0mbdnaOJbbbZMgO:lJbbb9p9DTmbaO:Ohixdkcjjjj94hixekaPaCfcd9Thika5aQaeEhQaLcefgLcs9hmekkdndnaXmbcihicbhDxekawakcbyd;y:L:cjbHjjjjbbg8ABdKawclBd2aPcuf:YhYdnadTmbaqhiaxheadhKindndnaiIdbaYNJbbbZMgO:lJbbb9p9DTmbaO:OhExekcjjjj94hEkaEcCthEdndnaiclfIdbaYNJbbbZMgO:lJbbb9p9DTmbaO:Oh3xekcjjjj94h3ka3cqtaEVhEdndnaicwfIdbaYNJbbbZMgO:lJbbb9p9DTmbaO:Oh3xekcjjjj94h3kaeaEa3VBdbaicxfhiaeclfheaKcufgKmbkkawcuazama8Aaxadz:mjjjbgDc32giaDc;j:KM;jb0Ecbyd;y:L:cjbHjjjjbbgeBd3awcvBd2aecbaiz:xjjjbh3avcd4hxdnadTmbdnalTmbaxcdth8Ea8AhEaqhealhKadhAina3aEydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaKIdbaiIdxMUdxaiaKclfIdbaiIdzMUdzaiaKcwfIdbaiIdCMUdCaiaiIdKJbbjZMUdKaEclfhEaecxfheaKa8EfhKaAcufgAmbxdkka8AhKaqheadhEina3aKydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaiIdxJbbbbMUdxaiaiIdzJbbbbMUdzaiaiIdCJbbbbMUdCaiaiIdKJbbjZMUdKaKclfhKaecxfheaEcufgEmbkkdnaDTmba3hiaDheinaiaiIdbJbbbbJbbjZaicKfIdbgO:vaOJbbbb9BEgONUdbaiclfgKaOaKIdbNUdbaicwfgKaOaKIdbNUdbaicxfgKaOaKIdbNUdbaiczfgKaOaKIdbNUdbaicCfgKaOaKIdbNUdbaic3fhiaecufgembkkcbhEawcuaDcdtgCaDcFFFFi0Egicbyd;y:L:cjbHjjjjbbgeBdaawcoBd2awaicbyd;y:L:cjbHjjjjbbg8EBd8KaecFeaCz:xjjjbh5dnadTmbaoJbbjZJbbjZaY:vaPceSENgOaONhYaxcdthxalheinaYaecN:H:cjbalEgKIdwa3a8AydbgAc32fgiIdC:tgOaONaKIdbaiIdx:tgOaONaKIdlaiIdz:tgOaONMMNaqcwfIdbaiIdw:tgOaONaqIdbaiIdb:tgOaONaqclfIdbaiIdl:tgOaONMMMhOdndna5aAcdtgifgKydbcuSmba8EaifIdbaO9ETmekaKaEBdba8EaifaOUdbka8Aclfh8AaqcxfhqaeaxfheadaEcefgE9hmbkkaba5aCz:wjjjb8Acrhikaicdthiawcxfc98fheinaeaifydbcbyd;C:L:cjbH:bjjjbbaic98fgimbkkawc;Wbf8KjjjjbaDk:Pdidui99ducbhi8Jjjjjbca9Rglcbyd1:G:cjbBdKalcb8Pdj:G:cjb83izalcbydN:G:cjbBdwalcb8Pd:m:G:cjb83ibdndnaembJbbjFhvJbbjFhoJbbjFhrxekadcd4cdthwincbhdinalczfadfgDabadfIdbgvaDIdbgoaoav9EEUdbaladfgDavaDIdbgoaoav9DEUdbadclfgdcx9hmbkabawfhbaicefgiae9hmbkalIdwalIdK:thralIdlalIdC:thoalIdbalIdz:thvkJbbbbavavJbbbb9DEgvaoaoav9DEgvararav9DEk:H8Modui99lud99Aus998Jjjjjbcji9RgD8KjjjjbcbhqaDcxfcbc;Kbz:xjjjb8AaDcbBdwaD9cb83ibaDcbyd;i:L:cjbBd1eaDcb8Pd;a:L:cjb83ijeaDcbyd;u:L:cjbBd94aDcb8Pd;m:L:cjb83i9WdndnavmbJbbjFhkJbbjFhxJbbjFhmxekaocd4cdthPalhsincbhzinaDcjefazfgHasazfIdbgkaHIdbgxaxak9EEUdbaDc;WbfazfgHakaHIdbgxaxak9DEUdbazclfgzcx9hmbkasaPfhsaqcefgqav9hmbkaDId94aDId1e:thmaDIdtaDId:ee:thxaDId9WaDIdje:thkkJbbbbhOdnar:YgAJq;x8J88MaA:vJbbbbakakJbbbb9DEgkaxaxak9DEgkamamak9DENgxJbbbb9Bmbarc9:f:Yax:vhOkaDcCfhCaDcxfcxfhXcbhzinaDazfaDcjefazfIdbgkaxaDc;WbfazfIdbak:t:tJbbb:;NMUdbazclfgzcx9hmbkcbhQaDarar2gLar2gzcbyd;y:L:cjbHjjjjbbgHBdxaDceBd2aHcbazz:xjjjbgKcbcbadaialaoaraOaDawz:rjjjbcdhYaDcuaLcdtaLcFFFFi0Eg8Acbyd;y:L:cjbHjjjjbbgEBdzaDcdBd2aDcjefcbarz:xjjjb8Acbh3dnaLTmbdnarcb9kmbaKhzaEhHaLhsincbh3aHcbcuazaDcjefarz:AjjjbEBdbazarfhzaHclfhHascufgsmbxdkkaKhPcbh3cbhvindndnaKavar2faDcjefarz:AjjjbTmbcbhHaPhzarhsinazaHazRbbgqfgHcbaqE86bbazcefhzascufgsmbkaEavcdtfa3BdbaHa3fh3xekaEavcdtfcuBdbkaParfhPavcefgvaL9hmbkkdnabTmbaDcua3cotgza3cFFF8F0Ecbyd;y:L:cjbHjjjjbbgQBdCcihYaDciBd2aQcbazz:xjjjb8AaXhCkdnawceGmbaCa8Acbyd;y:L:cjbHjjjjbbg5BdbaDaYcefgzBd2aDcxfazcdtfaLcbyd;y:L:cjbHjjjjbbgzBdbaDaYcdfgYBd2azcbaLz:xjjjbh8EarcufhXdnarci9imbarc9:fhCararcef2aKfcefh8Aceh8Fina8Far2hPa8AhvcehqindnaEaqaPfcdtfydbcuSmbavhzaChHinazazRbbgscuasE86bbazcefhzaHcufgHmbkkavarfhvaqcefgqaX9hmbka8AaLfh8Aa8Fcefg8FaX9hmbkkarce9imbcbh8Acbhqcbhvina8EaqfhscbhzindnasazfgHRbbmbaHce86bba5a8AcdtfaqazfBdba8Acefh8Akarazcefgz9hmbkaqarfhqavcefgvar9hmbka8ATmbaKcefhaaKc9:fhharc9:fhgarci9ih8Jina8Ea5a8Acufg8Acdtfydbgvfcb86bbavar2hPdna8JmbaEavcdtfydbcuSmbaKaPfhHaghqindnaHcefgzRbbgscFe9hmbaHRbbmbcbhskazas86bbazhHaqcufgqmbkaharavcef2fhzaXhsindnazRbbgHcFe9hmbazcefRbbmbcbhHkazaH86bbazcufhzascufgsce9kmbkkaaaPfh8Kavavar9Ug8Lar29Rh8FcbhCindnaCceScuaCEa8Ffgzce9imbazaX9ombcuaCciSaCcdSEa8LfgHce9imbaHaX9ombaEaHar2azfg8McdtfydbcuSmba8Jmbaaa8Mar2fhzcbhqa8KhsaghvinazazRbbgHcbaHaHcFeSEasRbbEgP86bbascefhsazcefhzaPaH7aqVhqavcufgvmbkaqcFeGTmba8Ea8MfgzRbbmbazce86bba5a8Acdtfa8MBdba8Acefh8AkaCcefgCcl9hmbka8AmbkkdnaQTmbaKaEaQadaialaoaraOaDawz:rjjjba3TmbJbbjZaO:vhkawcjjjjlGhPdnawcdGTmbJbbnnaOaON:vh8NakJbbbZNhyaQhzinazczfgsIdbg8PazcCfIdbgx:vhmazcxfgqIdbgIax:vhAazcwfgvIdbg8Rax:vh8SakazydbgHcFrG:ZNhRakaHcq4cFrG:ZNh8UakaHcC4cFrG:ZNh8VdnaxJ:p;c;188Ng8WazcKfIdbMg8X:laxJ:983:g81Ngx9ETmba8Wazc3fIdbMazc8KfIdbg8Ya8Ya8X:vg8YN:tg8Z:lax9ETmba8WazcafIdbMazcyfIdbg8Wa8Wa8X:vg80N:tazc8SfIdba8Wa8YN:tg8Wa8Wa8Z:vg8WN:tg81:lax9ETmba8PJ:p;c;188NazcUfIdb:ta80a8RJ:p;c;188Nazc8WfIdb:tg8PN:ta8WaIJ:p;c;188Nazc80fIdb:ta8Ya8PN:tgIN:ta81:vgxam:tg8Ra8RNa8Pa8X:va8YaIa8Z:va8WaxN:tg8XN:ta80axN:tg8Wa8S:tg8Ya8YNa8XaA:tg8Ya8YNMMa8N9DTmbaxaRaxaR9EEgxakaRMgmaxam9DEhma8Xa8Ua8Xa8U9EEgxaka8UMgAaxaA9DEhAa8Wa8Va8Wa8V9EEgxaka8VMg8Saxa8S9DEh8SkdnaPTmbayaRMhmaya8UMhAaya8VMh8SkasamUdbaqaAUdbava8SUdbazc;abfhza3cufg3mbxdkkdnaPTmbakJbbbZNhxaQhzinazczfaxakazydbgHcFrG:ZNMUdbazcxfaxakaHcq4cFrG:ZNMUdbazcwfaxakaHcC4cFrG:ZNMUdbazc;abfhza3cufg3mbxdkkaQcCfhzinazc98fgHaHIdbazIdbgk:vUdbazc94fgHaHIdbak:vUdbazctfgHaHIdbak:vUdbazc;abfhza3cufg3mbkkcbhsdndnarcd9imbarcufh3aEarcdtfhadnabmbaKcefg8Mararcefgz2fh8JaKazfhba8MaLfh8Ecbhscbh8Kina8Kar2h8La8Mheabh8Aa8Eh8Fa8Jh5cbhXindnaEaXa8LfgqcdtgzfgHclfydbaHydbGaaazfgzydbGazclfydbGcuSmbclcbaKaqar2fgzarfRbbEazRbbcb9hVczcbazaLfgzRbbEVc;abcbazarfRbbEVhPaehza8AhHa8Fhqa5hva3hQindnaPclcbaHRbbEazRbbcb9hVczcbaqRbbEVc;abcbavRbbEVgPcetVgCTmbaCcFeSmbasaCRb;W;p:cjbfhskazcefhzaHcefhHaqcefhqavcefhvaQcufgQmbkkaearfhea8Aarfh8Aa8Farfh8Fa5arfh5aXcefgXa39hmbka8MaLfh8MabaLfhba8EaLfh8Ea8JaLfh8Ja8Kcefg8Ka39hmbxdkkJbbjZaO:vgkakJk;x8J88NNh8RawcdGh8EaDIdwhkaDIdlhxaDIdbhmcbhscbhPinaPar2h8KcbhvindnaEava8KfgqcdtgzfgHclfydbaHydbGaaazfgzydbGazclfydbGcuSmbcbh8AclcbaKaqar2fgYarfRbbEaYRbbcb9hVczcbaYaLfg8JRbbEVc;abcba8JarfRbbEVh8Lindna8LclcbaYa8Ag8Mcefg8AfgzarfRbbEazRbbcb9hVczcba8Ja8AfgzRbbEVc;abcbazarfRbbEVg8LcetVgCTmbaCcFeSmbcbhqdndndnaCRb;W;n:cjbcufPdebdka8ETmeaCcC2gz8Ve;W:L:cjbcltaz8Ve;Y:L:cjbcsGVh8FaKa8Mfh5cxhzaDcjefhHinaHaQaEa8Faz4gqce4ceGavfaqcd4ceGaPfar2fgXcdtfydbcotfa5aqceGfaXar2fRbbcotfcnfBdbaHclfhHazc98fgzc989hmbkaDydjegzIdyaDyd:megHIdyMaDyd:eegqIdyaDyd1egXIdyMMg8XaqIdwaXIdwMJbbbZNgANazIdUaHIdUMaqIdUaXIdUMMg8WMg8Sa8SMazIdaaHIdaMaqIdaaXIdaMMg8YaqIdzaXIdzMJbbbZNg8SNMa8SNazId8SaHId8SMaqId8SaXId8SMMgRa8SNazId80aHId80MaqId80aXId80MMg8UMg8Sa8SMazId3aHId3MaqId3aXId3MMg8VaqIdxaXIdxMJbbbZNg8SNMa8SNazId8KaHId8KMaqId8KaXId8KMMg8Za8SNazId8WaHId8WMaqId8WaXId8WMMg80Mg8Sa8SMazIdKaHIdKMaqIdKaXIdKMMgyaANMaANazId88aHId88MaqId88aXId88MMg8PMMM:lgIa8RazIdCaHIdCMaqIdCaXIdCMMN9Ea8XazIdwaHIdwMJbbbZNgANa8WMg8Sa8SMa8YazIdzaHIdzMJbbbZNg8SNMa8SNaRa8SNa8UMg8Sa8SMa8VazIdxaHIdxMJbbbZNg8SNMa8SNa8Za8SNa80Mg8Sa8SMayaANMaANa8PMMM:laIJ;d;1UZN9DGhqxekaKa8Mfh8FcbhzcrhHindnaCaz4ceGTmba8FazceGfazce4ceGavfazcd4aPfar2fgqar2fRbbgXcFeSmbaQaEaqcdtfydbcotfaXcotfc9efRbbaH4ceGTmbcbhqxdkaHcufhHcehqazcefgzcw9hmbkkaCcC2aqcq2fgH8Ve;W:L:cjbgzTmbaHc;Y:L:cjbfhqaKa8MfhCabasc8K2fhHindnasae9pmbaHaQaEazcD4ceGavfazcq4ceGaPfar2fgXcdtfydbcotfaCazcw4ceGfaXar2fRbbcotfgXc9ifIdbamMUdbaHclfaXc9mfIdbaxMUdbaHcwfaXc9qfIdbakMUdbaHcxfamaQaEazcv4ceGavfazco4ceGaPfar2fgXcdtfydbcotfaCazcl4ceGfaXar2fRbbcotfgXc9ifIdbMUdbaHczfaxaXc9mfIdbMUdbaHcCfakaXc9qfIdbMUdbaHcKfamaQaEazce4ceGavfazcd4ceGaPfar2fgXcdtfydbcotfaCazceGfaXar2fRbbcotfgzc9ifIdbMUdbaHc3faxazc9mfIdbMUdbaHcafakazc9qfIdbMUdbkaHc8KfhHascefhsaq8Vebhzaqcdfhqazmbkka8Aa39hmbkkavcefgva39hmbkaPcefgPa39hmbkaDyd2gYTmekaYcdtaDcxffc98fhzinazydbcbyd;C:L:cjbH:bjjjbbazc98fhzaYcufgYmbkkaDcjif8Kjjjjbask;Kxmiue99due99euz99eui99eud99dud99oudnalTmbaocd4hkaqcdGhxarc99fhqarcethmawawMhPcbhsindndnawavaiascdtfgoclfydbak2cdtfgzIdwgHavaoydbak2cdtfgOIdwgA:tgCaCNazIdbgXaOIdbgQ:tgLaLNazIdlgKaOIdlgY:tg8Aa8ANMMgEavaocwfydbak2cdtfgoIdwg3aA:tg5a5NaoIdbg8EaQ:tg8Fa8FNaoIdlgaaY:tghahNMMggaEag9EEgEa3aH:tgHaHNa8EaX:tgHaHNaaaK:tgHaHNMMgHaEaH9EE:rNgHaHMgH:lJbbb9p9DTmbaH:Ohoxekcjjjj94hokdnaLahNa8Aa8FN:tgHaHNa8Aa5NaCahN:tgXaXNaCa8FNaLa5N:tgKaKNMMg3Jbbbb9BmbJbbjZhEdnaoceaoce9kEgoamaoam9iEg8Jcd9imbJbbjZa8J:Z:vhEkarcb9imbaAaDIdw:th8KaYaDIdl:th8LaQaDIdb:th8Ma8Jcba8Jcb9kEh8NdnadTmbaHJbbjZa3:rgA:vgQNg3aAa8Jcefa8Jcdf2:Y:vgANh8EaKaQNgKaANhyaXaQNgXaXaANNh8PcbhIina8Jcba8Jcb9kEcefh8RaEaI:ZNgQaCNa8KMhgaQa8ANa8LMh8SaQaLNa8MMhRcbhzindndnaPaEaz:ZNgQahNa8SMgYNgH:lJbbb9p9DTmbaH:OhOxekcjjjj94hOkaOce91goaqaoaq6Eh8UdndnaPaQa5NagMgHNga:lJbbb9p9DTmbaa:Oh8Vxekcjjjj94h8Vka8Ua8Vce91goaqaoaq6Eg8Wcefar2fcefgoar2h8XdndnaPaQa8FNaRMgQNga:lJbbb9p9DTmbaa:Oh8Yxekcjjjj94h8Ykadaeaocdtfydbcotfaba8Yce91goaqaoaq6Eg8Zfa8XfcefRbbcotfgocnfa8Ucqta8ZcCtVa8WVBdbaoc9efg8Ua8URbbcea8YceGaOcetcdGVa8VcdtclGVtV86bbaoc9ifgOaQaANaOIdbMUdbaoc9mfgOaYaANaOIdbMUdbaoc9qfgOaHaANaOIdbMUdbaoc9ufgOaAaOIdbMUdbdnaxTmbaoc9yfgOa8PaOIdbMUdbaoc9CfgOaKayNaOIdbMUdbaoc9GfgOa3a8ENaOIdbMUdbaoc9KfgOaXayNaOIdbMUdbaoc9OfgOaXa8ENaOIdbMUdbaoc2fgOaKa8ENaOIdbMUdbaoc9WfgOaXaAa3aHNaXaQNaKaYNMMgY:mNgQNaOIdbMUdbaoctfgOaKaQNaOIdbMUdbaoc94fgOa3aQNaOIdbMUdbaoc98fgoaoIdbaYaQN:tUdbka8Razcefgz9hmbka8Jcufh8JaIa8NShoaIcefhIaoTmbxdkkcbh8Vina8Jcba8Jcb9kEcefh8UaEa8V:ZNgAaCNa8KMhYaAa8ANa8LMhHaAaLNa8MMhXcbhoindndnaPaEao:ZNgAahNaHMNgQ:lJbbb9p9DTmbaQ:Ohzxekcjjjj94hzkazce91gzaqazaq6EhzdndnaPaAa5NaYMNgQ:lJbbb9p9DTmbaQ:OhOxekcjjjj94hOkazaOce91gOaqaOaq6Ecefar2fcefar2hzdndnaPaAa8FNaXMNgA:lJbbb9p9DTmbaA:OhOxekcjjjj94hOkabaOce91gOaqaOaq6Efazfcefce86bba8Uaocefgo9hmbka8Jcufh8Ja8Va8NShoa8Vcefh8VaoTmbkkascifgsal6mbkkk:Nvezu8Jjjjjbcjd9Rgb8Kjjjjbcbheabcbcjdz:xjjjbhdc:W:H:cjbhbinabRbbgicC2glabcqf8Veb87e;4:L:cjbalabcdfgv8Peb83e;W:L:cjbaiabcefRbb86b;W;n:cjbadaifce86bbalavabcxfceaetc:F:d;avGEgi8Peb83e;6:L:cjbalai8Vew87e:c:M:cjbabcQfhbaecefgecK9hmbkcbhoinc;Y:L:cjbhrcbhvindnadavfgwRbbce9hmbavcC2c;W:L:cjbfhDcbhbcehqavc;W;n:cjbfhkinabcitc:G:H:cjbfhlcbhbcbheinaeavab4ceGalabfRbbtVheabcefgbcw9hmbkdnadaecFeGgxfgmRbbmbaxcC2c;W:L:cjbfhPcbhbcehsindnaDabcq2gif8VebgbTmbaraifheaPaifhiinaialabcl4csGfRbbcltalabcw4csGfRbbcwtValabcsGfRbbV87ebaicdfhiae8VebhbaecdfheabmbkkcehbasceGhecbhsaembkamce86bbaxakRbb86b;W;n:cjbkcehbaqceGhlcbhqalmbkawcd86bbkarcCfhravcefgvcjd9hmbkaocefgoci9hmbkcbhic;W:L:cjbhvincuhlavhbinalcefhlab8Vebheabcdfhbaembkaial86b;W;p:cjbavcCfhvaicefgicjd9hmbkadcjdf8Kjjjjbk9DeeuabcFeaicdtz:xjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk;Bidqui998Jjjjjbc;Wb9Rgl8Kjjjjbalcxfcbc;Kbz:xjjjb8Aadcd4adfhvcehoinaogrcethoarav6mbkalcuarcdtgoarcFFFFi0Ecbyd;y:L:cjbHjjjjbbgvBdxavcFeaoz:xjjjbhwdnadTmbaicd4hDarcufhqcbhkindndnawcbaeakaD2cdtfgrydlgiaicjjjj94SEgocH4ao7c:F:b:DD2cbarydbgxaxcjjjj94SEgocH4ao7c;D;O:B8J27cbarydwgmamcjjjj94SEgrcH4ar7c:3F;N8N27aqGgvcdtfgrydbgocuSmbam::hPai::hsax::hzcehiinaihrdnaeaoaD2cdtfgiIdbaz9CmbaiIdlas9CmbaiIdwaP9BmikarcefhiawavarfaqGgvcdtfgrydbgocu9hmbkkarakBdbakhokabakcdtfaoBdbakcefgkad9hmbkkalydxcbyd;C:L:cjbH:bjjjbbalc;Wbf8Kjjjjbk9teiucbcbyd;G:L:cjbgeabcifc98GfgbBd;G:L:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;G:L:cjbgeabcrfc94GfgbBd;G:L:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd;G:L:cjbge9Rcifc98GaefgbBd;G:L:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akk6eiucbhidnadTmbdninabRbbglaeRbbgv9hmeaecefheabcefhbadcufgdmbxdkkalav9Rhikaikk;0vdbcj:Gdk;yvFFuuFFuuFFuuFFuFFFuFFFuFbbbbbbbbebbbdbbbbbbbebbbebbbdbbbbbbbbbbbeeeeeebebbeebbebbebbbeeebbbbebbbbbbbbbbbbbbbbbbbeeeeeeebebbbeeebbeebbbbbebbbbbebebbbbbbbbbbbbbbbdiorbelvlbodveribbbbbbbbbbbbbbbbbbbbbbebbbbbbbbbbbbbbbbbbbbbibbbbbbbbbbbbbbbbbbbbbobbbbbbbbbbbbbbbbbbbbbrbaebbbbbbbbbbbbbbbbbbsd8We8YbbbbbbbhiaebbbbbbQe8Ke9cebbbbbbbbbbbbbbbbLb8KebbbbbbbbbbbbbbbbbbKbbbbbbbbbbbbbbbbbbbbbYeJbilbbbbbbbbbbbbbbbbEe80e8WlbbbbbbzlAbbbbbbb5eJdnibbbbbbai8Kbbbbbbb8Ee9ce8Ylcibbbb8Yebbbbbbbb8FdOlAdbbbbbb80e8Ylbbbbbb88eTi8KiJv8Jlbbbbbbbbbbbb89e9td8Kv9qibbbbndlvaibbbbZd8Li8KvbbbbbbJdTibbbbbb9Pe81b9GvoiBvbbbbbbbbbbbb9Re9JbvoWibbbbvibbbbbbbb9VeWi9Gvbbbbbb8WvBbbbbbbb9:b9ceBvbbbbbbbbbbbbbbbbubWibbbbbbbbbbbbbbbbbb;Wd9hvSrbbbbbbWl9NvbbbbbbFbbbbbbbbbbbbbbbbbbbbbFFuuFFuuFFuuFFuFFFuFFFuFbc;y:Ldkxebbbdbbb;W:Obb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,a=WebAssembly.instantiate(i(u),{}).then(function(f){t=f.instance,t.exports.__wasm_call_ctors()});function i(f){for(var v=new Uint8Array(f.length),S=0;S<f.length;++S){var R=f.charCodeAt(S);v[S]=R>96?R-97:R>64?R-39:R+4}for(var P=0,S=0;S<f.length;++S)v[P++]=v[S]<60?e[v[S]]:(v[S]-60)*64+v[++S];return v.buffer.slice(0,P)}function r(f){if(!f)throw new Error("Assertion failed")}function s(f){return new Uint8Array(f.buffer,f.byteOffset,f.byteLength)}function c(f,v,S,R){var P=t.exports.sbrk,B=P(S*4),Y=P(S*R*4),Q=new Uint8Array(t.exports.memory.buffer);Q.set(s(v),Y),f(B,Y,S,R*4),Q=new Uint8Array(t.exports.memory.buffer);var he=new Uint32Array(S);return new Uint8Array(he.buffer).set(Q.subarray(B,B+S*4)),P(B-P(0)),he}function h(f,v,S){var R=t.exports.sbrk,P=R(v.length*4),B=R(S*4),Y=new Uint8Array(t.exports.memory.buffer),Q=s(v);Y.set(Q,P);var he=f(B,P,v.length,S);Y=new Uint8Array(t.exports.memory.buffer);var ee=new Uint32Array(S);new Uint8Array(ee.buffer).set(Y.subarray(B,B+S*4)),R(P-R(0));for(var $=0;$<v.length;++$)v[$]=ee[v[$]];return[ee,he]}function l(f){for(var v=0,S=0;S<f.length;++S){var R=f[S];v=v<R?R:v}return v}function p(f,v,S,R,P,B,Y,Q,he){var ee=t.exports.sbrk,$=ee(4),ge=ee(S*4),ie=ee(P*B),J=ee(S*4),ve=new Uint8Array(t.exports.memory.buffer);ve.set(s(R),ie),ve.set(s(v),J);var Pe=f(ge,J,S,ie,P,B,Y,Q,he,$);ve=new Uint8Array(t.exports.memory.buffer);var Te=new Uint32Array(Pe);s(Te).set(ve.subarray(ge,ge+Pe*4));var Qe=new Float32Array(1);return s(Qe).set(ve.subarray($,$+4)),ee($-ee(0)),[Te,Qe[0]]}function M(f,v,S,R,P,B,Y,Q,he,ee,$,ge,ie){var J=t.exports.sbrk,ve=J(4),Pe=J(S*4),Te=J(P*B),Qe=J(P*Q),oe=J(he.length*4),Oe=J(S*4),Me=ee?J(P):0,Ge=new Uint8Array(t.exports.memory.buffer);Ge.set(s(R),Te),Ge.set(s(Y),Qe),Ge.set(s(he),oe),Ge.set(s(v),Oe),ee&&Ge.set(s(ee),Me);var Dt=f(Pe,Oe,S,Te,P,B,Qe,Q,oe,he.length,Me,$,ge,ie,ve);Ge=new Uint8Array(t.exports.memory.buffer);var Rt=new Uint32Array(Dt);s(Rt).set(Ge.subarray(Pe,Pe+Dt*4));var Be=new Float32Array(1);return s(Be).set(Ge.subarray(ve,ve+4)),J(ve-J(0)),[Rt,Be[0]]}function y(f,v,S,R,P,B,Y,Q,he,ee,$,ge,ie){var J=t.exports.sbrk,ve=J(4),Pe=J(P*B),Te=J(P*Q),Qe=J(he.length*4),oe=J(S*4),Oe=ee?J(P):0,Me=new Uint8Array(t.exports.memory.buffer);Me.set(s(R),Pe),Me.set(s(Y),Te),Me.set(s(he),Qe),Me.set(s(v),oe),ee&&Me.set(s(ee),Oe);var Ge=f(oe,S,Pe,P,B,Te,Q,Qe,he.length,Oe,$,ge,ie,ve);Me=new Uint8Array(t.exports.memory.buffer),s(v).set(Me.subarray(oe,oe+Ge*4)),s(R).set(Me.subarray(Pe,Pe+P*B)),s(Y).set(Me.subarray(Te,Te+P*Q));var Dt=new Float32Array(1);return s(Dt).set(Me.subarray(ve,ve+4)),J(ve-J(0)),[Ge,Dt[0]]}function g(f,v,S,R){var P=t.exports.sbrk,B=P(S*R),Y=new Uint8Array(t.exports.memory.buffer);Y.set(s(v),B);var Q=f(B,S,R);return P(B-P(0)),Q}function x(f,v,S,R,P,B,Y,Q){var he=t.exports.sbrk,ee=he(Q*4),$=he(S*R),ge=P?he(S*B):0,ie=new Uint8Array(t.exports.memory.buffer);ie.set(s(v),$),P&&ie.set(s(P),ge);var J=f(ee,$,S,R,ge,B,Y,Q);ie=new Uint8Array(t.exports.memory.buffer);var ve=new Uint32Array(J);return s(ve).set(ie.subarray(ee,ee+J*4)),he(ee-he(0)),ve}function m(f,v,S,R,P,B,Y,Q,he){var ee=t.exports.sbrk,$=ee(4),ge=ee(S*4),ie=ee(P*B),J=ee(S*4),ve=Y?ee(P):0,Pe=new Uint8Array(t.exports.memory.buffer);Pe.set(s(R),ie),Pe.set(s(v),J),Y&&Pe.set(s(Y),ve);var Te=f(ge,J,S,ie,P,B,ve,Q,he,$);Pe=new Uint8Array(t.exports.memory.buffer);var Qe=new Uint32Array(Te);s(Qe).set(Pe.subarray(ge,ge+Te*4));var oe=new Float32Array(1);return s(oe).set(Pe.subarray($,$+4)),ee($-ee(0)),[Qe,oe[0]]}function w(f,v,S,R,P,B,Y){var Q=t.exports.sbrk,he=Q(S*4),ee=Q(P*B),$=Q(S*4),ge=new Uint8Array(t.exports.memory.buffer);ge.set(s(R),ee),ge.set(s(v),$);var ie=f(he,$,S,ee,P,B,Y);ge=new Uint8Array(t.exports.memory.buffer);var J=new Uint32Array(ie);return s(J).set(ge.subarray(he,he+ie*4)),Q(he-Q(0)),J}function _(f,v,S,R,P,B){var Y=t.exports.sbrk,Q=Y(S.byteLength),he=Y(v.byteLength),ee=new Uint8Array(t.exports.memory.buffer);ee.set(s(S),Q),ee.set(s(v),he);var $=S.byteLength/R,ge=f(0,0,he,v.length,Q,$,R,P,B),ie=Y(ge*9*4),J=f(ie,ge,he,v.length,Q,$,R,P,B);r(J<=ge),ee=new Uint8Array(t.exports.memory.buffer);var ve=new Float32Array(J*9);return s(ve).set(ee.subarray(ie,ie+ve.byteLength)),Y(Q-Y(0)),ve}var T={LockBorder:1,Sparse:2,ErrorAbsolute:4,Prune:8,Regularize:16,Permissive:32,RegularizeLight:64,PreserveFolds:128,ErrorClamped:256,_InternalDebug:1<<30},k={Shell:1,Solve:2,Thicken:0,_InternalDebug:1<<30};return{ready:a,supported:!0,compactMesh:function(f){r(f instanceof Uint32Array||f instanceof Int32Array||f instanceof Uint16Array||f instanceof Int16Array),r(f.length%3==0);var v=f.BYTES_PER_ELEMENT==4?f:new Uint32Array(f),S=h(t.exports.meshopt_optimizeVertexFetchRemap,v,l(f)+1);if(f!==v)for(var R=0;R<v.length;++R)f[R]=v[R];return S},generatePositionRemap:function(f,v){return r(f instanceof Float32Array),r(f.length%v==0),r(v>=3),c(t.exports.meshopt_generatePositionRemap,f,f.length/v,v)},simplify:function(f,v,S,R,P,B){r(f instanceof Uint32Array||f instanceof Int32Array||f instanceof Uint16Array||f instanceof Int16Array),r(f.length%3==0),r(v instanceof Float32Array),r(v.length%S==0),r(S>=3),r(R>=0&&R<=f.length),r(R%3==0),r(P>=0);for(var Y=0,Q=0;Q<(B?B.length:0);++Q)r(B[Q]in T),Y|=T[B[Q]];var he=f.BYTES_PER_ELEMENT==4?f:new Uint32Array(f),ee=p(t.exports.meshopt_simplify,he,f.length,v,v.length/S,S*4,R,P,Y);return ee[0]=f instanceof Uint32Array?ee[0]:new f.constructor(ee[0]),ee},simplifyWithAttributes:function(f,v,S,R,P,B,Y,Q,he,ee){r(f instanceof Uint32Array||f instanceof Int32Array||f instanceof Uint16Array||f instanceof Int16Array),r(f.length%3==0),r(v instanceof Float32Array),r(v.length%S==0),r(S>=3),r(R instanceof Float32Array),r(R.length==P*(v.length/S)),r(P>=0),r(Y==null||Y instanceof Uint8Array),r(Y==null||Y.length==v.length/S),r(Q>=0&&Q<=f.length),r(Q%3==0),r(he>=0),r(Array.isArray(B)),r(P>=B.length),r(B.length<=32);for(var $=0;$<B.length;++$)r(B[$]>=0);for(var ge=0,$=0;$<(ee?ee.length:0);++$)r(ee[$]in T),ge|=T[ee[$]];var ie=f.BYTES_PER_ELEMENT==4?f:new Uint32Array(f),J=M(t.exports.meshopt_simplifyWithAttributes,ie,f.length,v,v.length/S,S*4,R,P*4,new Float32Array(B),Y,Q,he,ge);return J[0]=f instanceof Uint32Array?J[0]:new f.constructor(J[0]),J},simplifyWithUpdate:function(f,v,S,R,P,B,Y,Q,he,ee){r(f instanceof Uint32Array||f instanceof Int32Array||f instanceof Uint16Array||f instanceof Int16Array),r(f.length%3==0),r(v instanceof Float32Array),r(v.length%S==0),r(S>=3),r(R instanceof Float32Array),r(R.length==P*(v.length/S)),r(P>=0),r(Y==null||Y instanceof Uint8Array),r(Y==null||Y.length==v.length/S),r(Q>=0&&Q<=f.length),r(Q%3==0),r(he>=0),r(Array.isArray(B)),r(P>=B.length),r(B.length<=32);for(var $=0;$<B.length;++$)r(B[$]>=0);for(var ge=0,$=0;$<(ee?ee.length:0);++$)r(ee[$]in T),ge|=T[ee[$]];var ie=f.BYTES_PER_ELEMENT==4?f:new Uint32Array(f),J=y(t.exports.meshopt_simplifyWithUpdate,ie,f.length,v,v.length/S,S*4,R,P*4,new Float32Array(B),Y,Q,he,ge);if(f!==ie)for(var $=0;$<J[0];++$)f[$]=ie[$];return J},getScale:function(f,v){return r(f instanceof Float32Array),r(f.length%v==0),r(v>=3),g(t.exports.meshopt_simplifyScale,f,f.length/v,v*4)},simplifyPoints:function(f,v,S,R,P,B){return r(f instanceof Float32Array),r(f.length%v==0),r(v>=3),r(S>=0&&S<=f.length/v),R?(r(R instanceof Float32Array),r(R.length%P==0),r(P>=3),r(f.length/v==R.length/P),x(t.exports.meshopt_simplifyPoints,f,f.length/v,v*4,R,P*4,B||0,S)):x(t.exports.meshopt_simplifyPoints,f,f.length/v,v*4,void 0,0,0,S)},simplifySloppy:function(f,v,S,R,P,B){r(f instanceof Uint32Array||f instanceof Int32Array||f instanceof Uint16Array||f instanceof Int16Array),r(f.length%3==0),r(v instanceof Float32Array),r(v.length%S==0),r(S>=3),r(R==null||R instanceof Uint8Array),r(R==null||R.length==v.length/S),r(P>=0&&P<=f.length),r(P%3==0),r(B>=0);var Y=f.BYTES_PER_ELEMENT==4?f:new Uint32Array(f),Q=m(t.exports.meshopt_simplifySloppy,Y,f.length,v,v.length/S,S*4,R,P,B);return Q[0]=f instanceof Uint32Array?Q[0]:new f.constructor(Q[0]),Q},simplifyPrune:function(f,v,S,R){r(f instanceof Uint32Array||f instanceof Int32Array||f instanceof Uint16Array||f instanceof Int16Array),r(f.length%3==0),r(v instanceof Float32Array),r(v.length%S==0),r(S>=3),r(R>=0);var P=f.BYTES_PER_ELEMENT==4?f:new Uint32Array(f),B=w(t.exports.meshopt_simplifyPrune,P,f.length,v,v.length/S,S*4,R);return B=f instanceof Uint32Array?B:new f.constructor(B),B},remesh:function(f,v,S,R,P){r(f instanceof Uint32Array||f instanceof Int32Array||f instanceof Uint16Array||f instanceof Int16Array),r(f.length%3==0),r(v instanceof Float32Array),r(v.length%S==0),r(S>=3),r(R>=4&&R<=256);for(var B=0,Y=0;Y<(P?P.length:0);++Y)r(P[Y]in k),B|=k[P[Y]];var Q=f.BYTES_PER_ELEMENT==4?f:new Uint32Array(f);return _(t.exports.meshopt_remesh,Q,v,S*4,R,B)}}})();var K8=(function(){var u="b9H79Tebbbe:neP9Geueu9Geub9Gbb9Giuuueu9Gmuuuuuuuuuuu9999eu9Gouuuuuueu9Gruuuuuuub9Gxuuuuuuuuuuuueu9Gxuuuuuuuuuuu99eu9GPuuuuuuuuuuuuu99b9Gouuuuuub9Gwuuuuuuuub9Gvuuuuub9GluuuubiQXdilvorwDqokoqxmbiibeilve9Weiiviebeoweuecj:Gdkr;Zeqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9I919P29K9nW79O2Wt79c9V919U9KbeY9TW79O9V9Wt9F9I919P29K9nW79O2Wt7S2W94bd39TW79O9V9Wt9F9I919P29K9nW79O2Wt79t9W9Ht9P9H2bo39TW79O9V9Wt9F9J9V9T9W91tWJ2917tWV9c9V919U9K7bw39TW79O9V9Wt9F9J9V9T9W91tW9nW79O2Wt9c9V919U9K7bkE9TW79O9V9Wt9F9J9V9T9W91tW9t9W9OWVW9c9V919U9K7bxL9TW79O9V9Wt9F9V9Wt9P9T9P96W9nW79O2WtbPl79IV9RbsDwebcekdOAq;W:leXdbkIbabaec9:fgefcufae9Ugeabci9Uadfcufad9Ugbaeab0Ek:88JDPue99eux99due99euo99iu8Jjjjjbc:WD9Rgm8KjjjjbdndnalmbcbhPxekamc:Cwfcbc;Kbz:rjjjb8AcuaocdtgsaocFFFFi0Ehzcbyd;0:G:cjbhHdndnalcb9imbaoal9nmbamazaHHjjjjbbgHBd:CwamceBd;8wamazcbyd;0:G:cjbHjjjjbbgOBd:GwamcdBd;8wamcualcdtalcFFFFi0Ecbyd;0:G:cjbHjjjjbbgABd:KwamciBd;8waihzalhsinaHazydbcdtfcbBdbazclfhzascufgsmbkaihzalhsinaHazydbcdtfgCaCydbcefBdbazclfhzascufgsmbkaihzalhCcbhXindnaHazydbcdtgQfgsydbcb9imbaOaQfaXBdbasasydbgQcjjjj94VBdbaQaXfhXkazclfhzaCcufgCmbkalci9UhLdnalci6mbcbhzaihsinascwfydbhCasclfydbhXaOasydbcdtfgQaQydbgQcefBdbaAaQcdtfazBdbaOaXcdtfgXaXydbgXcefBdbaAaXcdtfazBdbaOaCcdtfgCaCydbgCcefBdbaAaCcdtfazBdbascxfhsaLazcefgz9hmbkkaihzalhsindnaHazydbcdtgCfgXydbgQcu9kmbaXaQcFFFFrGgQBdbaOaCfgCaCydbaQ9RBdbkazclfhzascufgsmbxdkkamazaHHjjjjbbgHBd:CwamceBd;8wamazcbyd;0:G:cjbHjjjjbbgOBd:GwamcdBd;8wamcualcdtalcFFFFi0Ecbyd;0:G:cjbHjjjjbbgABd:KwamciBd;8waHcbasz:rjjjbhXaihzalhsinaXazydbcdtfgCaCydbcefBdbazclfhzascufgsmbkalci9UhLdnaoTmbcbhzaOhsaXhCaohQinasazBdbasclfhsaCydbazfhzaCclfhCaQcufgQmbkkdnalci6mbcbhzaihsinascwfydbhCasclfydbhQaOasydbcdtfgKaKydbgKcefBdbaAaKcdtfazBdbaOaQcdtfgQaQydbgQcefBdbaAaQcdtfazBdbaOaCcdtfgCaCydbgCcefBdbaAaCcdtfazBdbascxfhsaLazcefgz9hmbkkaoTmbcbhzaohsinaOazfgCaCydbaXazfydb9RBdbazclfhzascufgsmbkkamaLcbyd;0:G:cjbHjjjjbbgzBd:OwamclBd;8wazcbaLz:rjjjbhYamcuaLcK2alcjjjjd0Ecbyd;0:G:cjbHjjjjbbg8ABd:SwamcvBd;8wJbbbbhEdnalci6g3mbarcd4hKaihsa8AhzaLhrJbbbbh5inavasclfydbaK2cdtfgCIdlh8EavasydbaK2cdtfgXIdlhEavascwfydbaK2cdtfgQIdlh8FaCIdwhaaXIdwhhaQIdwhgazaCIdbg8JaXIdbg8KMaQIdbg8LMJbbnn:vUdbazclfaXIdlaCIdlMaQIdlMJbbnn:vUdbaQIdwh8MaCIdwh8NaXIdwhyazcxfa8EaE:tg8Eagah:tggNaaah:tgaa8FaE:tghN:tgEJbbbbJbbjZa8Ja8K:tg8FahNa8Ea8La8K:tg8KN:tghahNaEaENaaa8KNa8FagN:tgEaENMMg8K:rg8E:va8KJbbbb9BEg8KNUdbazczfaEa8KNUdbazcCfaha8KNUdbazcwfa8Maya8NMMJbbnn:vUdba5a8EMh5ascxfhsazcKfhzarcufgrmbka5aL:Z:vJbbbZNhEkamcuaLcdtalcFFFF970Ecbyd;0:G:cjbHjjjjbbgCBd:WwamcoBd;8waq:Zhhdna3mbcbhzaChsinasazBdbasclfhsaLazcefgz9hmbkkaEahNhhamcuaLcltalcFFFFd0Ecbyd;0:G:cjbHjjjjbbg8PBd:0wamcrBd;8wcba8Pa8AaCaLcbz:djjjb8AJFFuuh8MJFFuuh8NJFFuuhydnalci6mbJFFuuhya8AhzaLhsJFFuuh8NJFFuuh8MinazcwfIdbgEa8Ma8MaE9EEh8MazclfIdbgEa8Na8NaE9EEh8NazIdbgEayayaE9EEhyazcKfhzascufgsmbkkah:rhEamaocetgzcuaocu9kEcbyd;0:G:cjbHjjjjbbgCBd:4wdndnaoal9nmbaihzalhsinaCazydbcetfcFFi87ebazclfhzascufgsmbxdkkaCcFeazz:rjjjb8AkaEJbbbZNh8JcuhIdnalci6mbcbhsJFFuuhEa8AhzcuhIinazcwfIdba8M:tghahNazIdbay:tghahNazclfIdba8N:tghahNMM:rghaEaIcuSahaE9DVgXEhEasaIaXEhIazcKfhzaLascefgs9hmbkkamczfcbcjwz:rjjjb8Aam9cb83iwam9cb83ibaxa8JNh8RJbbjZak:th8Lcbh8SJbbbbhRJbbbbh8UJbbbbh8VJbbbbh8WJbbbbh8XJbbbbh8Ycbh8ZcbhPinJbbbbhEdna8STmbJbbjZa8S:Z:vhEkJbbbbhhdna8Ya8YNa8Wa8WNa8Xa8XNMMg8KJbbbb9BmbJbbjZa8K:r:vhhka8VaENh8Ka8UaENh5aRaENh8EaIhLdndndndndna8SaPVTmbamydwg80Tmea8YahNh8Fa8XahNhaa8WahNhgaeamydbcdtfh81cbh3JFFuuhEcvhQcuhLindnaHa81a3cdtfydbcdtgzfydbgvTmbaAaOazfydbcdtfhsindndnaCaiasydbgKcx2fgzclfydbgrcetf8Vebcs4aCazydbgXcetf8Vebcs4faCazcwfydbglcetf8Vebcs4fgombcbhzxekcehzaHaXcdtfydbgXceSmbcehzaHarcdtfydbgrceSmbcehzaHalcdtfydbglceSmbdnarcdSaXcdSfalcdSfcd6mbaocefhzxekaocdfhzkdnazaQ9kmba8AaKcK2fgXIdwa8K:tghahNaXIdba8E:tghahNaXIdla5:tghahNMM:ra8J:va8LNJbbjZMJ9VO:d86JbbjZaXIdCa8FNaXIdxagNaaaXIdzNMMakN:tghahJ9VO:d869DENghaEazaQ6ahaE9DVgXEhEaKaLaXEhLazaQaXEhQkasclfhsavcufgvmbkka3cefg3a809hmbkkaLcu9hmekama8KUd:ODama5Ud:KDama8EUd:GDamcuBd:qDamcFFF;7rBdjDa8Pcba8AaYamc:GDfamc:qDfamcjDfz:ejjjbamyd:qDhLdndnaxJbbbb9ETmba8SaD6mbaLcuSmeceh3amIdjDa8R9EmixdkaLcu9hmekdna8STmbabaPcltfgHam8Piw83dwaHam8Pib83dbaPcefhPkc3hHinamc:CwfaHfydbcbyd;4:G:cjbH:bjjjbbaHc98fgHc989hmbxvkkcbh3a8Saq9pmbamydwaCaiaLcx2fgzydbcetf8Vebcs4aCazcwfydbcetf8Vebcs4faCazclfydbcetf8Vebcs4ffaw9nmekcbhzcbhsdna8ZTmbcbhsamczfhXinamczfascdtfaXydbgQBdbaXclfhXasaYaQfRbbTfhsa8Zcufg8ZmbkkamydwhlamydbhXam9cu83i:GDam9cu83i:ODam9cu83i:qDam9cu83i:yDinamcjDfazfcFFF;7rBdbazclfgzcz9hmbkasc;8easclfc:bd6Eg8Zcdth80dnalTmbaeaXcdtfhocbhrindnaHaoarcdtfydbcdtgzfydbgvTmbaAaOazfydbcdtfhscuhQcuhzinaHaiasydbgKcx2fgXclfydbcdtfydbaHaXydbcdtfydbfaHaXcwfydbcdtfydbfgXazaXaz6gXEhzaKaQaXEhQasclfhsavcufgvmbkaQcuSmba8AaQcK2fgsIdwa8M:tgEaENasIdbay:tgEaENasIdla8N:tgEaENMM:rhEcbhsindndnazamc:qDfasfgvydbgX6mbazaX9hmeaEamcjDfasfIdb9FTmekavazBdbamc:GDfasfaQBdbamcjDfasfaEUdbxdkasclfgscz9hmbkkarcefgral9hmbkkamczfa80fhQcbhzcbhsindnamc:GDfazfydbgXcuSmbaQascdtfaXBdbascefhskazclfgzcz9hmbkasa8Zfg8ZTmbJFFuuhhcuhKamczfhza8ZhvcuhQina8AazydbgXcK2fgsIdwa8M:tgEaENasIdbay:tgEaENasIdla8N:tgEaENMM:rhEdndnaHaiaXcx2fgsclfydbcdtfydbaHasydbcdtfydbfaHascwfydbcdtfydbfgsaQ6mbasaQ9hmeaEah9DTmekaEhhashQaXhKkazclfhzavcufgvmbkaKcuSmbaKhLkdnamaiaLcx2fgrydbarclfydbarcwfydbaCabaeadaPawaqa3z:fjjjbTmbaPcefhPJbbbbhRJbbbbh8UJbbbbh8VJbbbbh8WJbbbbh8XJbbbbh8YkcbhXinaAaOaraXcdtfydbcdtgsfydbcdtfgKhzaHasfgvydbgQhsdnaQTmbdninazydbaLSmeazclfhzascufgsTmdxbkkazaKaQcdtfc98fydbBdbavavydbcufBdbkaXcefgXci9hmbka8AaLcK2fgzIdbhEazIdlhhazIdwh8KazIdxh5azIdzh8EazIdCh8FaYaLfce86bba8Ya8FMh8Ya8Xa8EMh8Xa8Wa5Mh8Wa8Va8KMh8Va8UahMh8UaRaEMhRamydxh8Sxbkkamc:WDf8KjjjjbaPkjoivuv99lu8Jjjjjbca9Rgo8Kjjjjbdndnalcw0mbaiydbhraeabcitfgwalcdtciVBdlawarBdbdnalcd6mbaiclfhralcufhDawcxfhwinarydbhqawcuBdbawc98faqBdbawcwfhwarclfhraDcufgDmbkkalabfhwxekcbhqaocbBdKao9cb83izaocbBdwao9cb83ibJbbjZhkJbbjZhxinadaiaqcdtfydbcK2fhDcbhwinaoczfawfgraDawfIdbgmarIdbgP:tgsaxNaPMgPUdbaoawfgrasamaP:tNarIdbMUdbawclfgwcx9hmbkJbbjZakJbbjZMgk:vhxaqcefgqal9hmbkcbhradcbcecdaoIdlgmaoIdwgP9GEgwaoIdbgsaP9GEawasam9GEgzcdtgwfhHaoczfawfIdbhmaihwalhDinaiarcdtfgqydbhOaqawydbgABdbawaOBdbawclfhwaraHaAcK2fIdbam9DfhraDcufgDmbkdndnarcv6mbavc8X9kmbaralc98f6mekaiydbhraeabcitfgwalcdtciVBdlawarBdbaiclfhralcufhDawcxfhwinarydbhqawcuBdbawc98faqBdbawcwfhwarclfhraDcufgDmbkalabfhwxekaeabcitfgwamUdbawawydlc98GazVBdlabcefaeadaiaravcefgqz:djjjbhDawawydlciGaDabcu7fcdtVBdlaDaeadaiarcdtfalar9Raqz:djjjbhwkaocaf8Kjjjjbawk;Oddvue99dninabaecitfgrydlgwcd4gDTmednawciGgqci9hmbcihqdnawcl6mbabaecitfhbcbheawhqcehkindnaiabydbgDfRbbmbcbhkadaDcK2fgwIdwalIdw:tgxaxNawIdbalIdb:tgxaxNawIdlalIdl:tgxaxNMM:rgxaoIdb9DTmbaoaxUdbavaDBdbarydlhqkabcwfhbaecefgeaqcd46mbkakceGTmikaraqciGBdlskdnabcbaDalaqcdtfIdbarIdb:tgxJbbbb9FEgwaD7aecefgDfgecitfydlabawaDfgDcitfydlVci0mbaraqBdlkabaDadaialavaoz:ejjjbax:laoIdb9Fmbkkkjlevudndnabydwgxaladcetfgm8Vebcs4alaecetfgP8Vebgscs4falaicetfgz8Vebcs4ffaD0mbakmbcbhDabydxaq6mekavawcltfgxab8Pdw83dwaxab8Pdb83dbabydbhDdnabydwgwTmbaoaDcdtfhxawhsinalaxydbcetfcFFi87ebaxclfhxascufgsmbkkabaDawfBdbabydxhxab9cb83dwababydlaxci2fBdlaP8VebhscehDcbhxkdnascztcz91cu9kmbabaxcefBdwaPax87ebaoabydbcdtfaxcdtfaeBdbkdnam8Uebcu9kmbababydwgxcefBdwamax87ebaoabydbcdtfaxcdtfadBdbkdnaz8Uebcu9kmbababydwgxcefBdwazax87ebaoabydbcdtfaxcdtfaiBdbkarabydlfabydxci2faPRbb86bbarabydlfabydxci2fcefamRbb86bbarabydlfabydxci2fcdfazRbb86bbababydxcefBdxaDk:mPrHue99eue99eue99iu8Jjjjjbc;W;Gb9Rgx8KjjjjbdndnalmbcbhmxekcbhPaxc:m;Gbfcbc;Kbz:rjjjb8Aaxcualci9UgscltascjjjjiGEcbyd;0:G:cjbHjjjjbbgzBd:m9GaxceBd;S9GaxcuascK2gHcKfalcpFFFe0Ecbyd;0:G:cjbHjjjjbbgOBd:q9GaxcdBd;S9Gdnalci6gAmbarcd4hCascdthXaOhQazhLinavaiaPcx2fgrydwaC2cdtfhKavarydlaC2cdtfhYavarydbaC2cdtfh8AcbhraLhEinaQarfgma8Aarfg3Idbg5aYarfg8EIdbg8Fa5a8F9DEg5UdbamaKarfgaIdbg8Fa5a8Fa59DEg8FUdbamcxfgma3Idbg5a8EIdbgha5ah9EEg5UdbamaaIdbgha5aha59EEg5UdbaEa8Fa5MJbbbZNUdbaEaXfhEarclfgrcx9hmbkaQcKfhQaLclfhLaPcefgPas9hmbkkaOaHfgr9cb83dbar9cb83dzar9cb83dwaxcuascx2gralc:bjjjl0Ecbyd;0:G:cjbHjjjjbbgHBdN9GaxciBd;S9GascdthgazarfhvaxcwVhPaxclVhCaHh8Jazh8KcbhLinaxcbcj;Gbz:rjjjbhEaLas2cdthadnaAmba8Khrash3inaEarydbgmc8F91cjjjj94Vam7gmcQ4cx2fg8Ea8EydwcefBdwaEamcd4cFrGcx2fg8Ea8EydbcefBdbaEamcx4cFrGcx2fgmamydlcefBdlarclfhra3cufg3mbkkazaafh8AaHaafhXcbhmcbh3cbh8EcbhainaEamfgrydbhQara3BdbarcwfgKydbhYaKaaBdbarclfgrydbhKara8EBdbaQa3fh3aYaafhaaKa8Efh8Eamcxfgmcj;Gb9hmbkdnaAmbcbhravhminamarBdbamclfhmasarcefgr9hmbkavhrashminaEa8Aarydbg3cdtfydbg8Ec8F91a8E7cd4cFrGcx2fg8Ea8Eydbg8EcefBdbaXa8Ecdtfa3Bdbarclfhramcufgmmbka8JhrashminaCa8Aarydbg3cdtfydbg8Ec8F91a8E7cx4cFrGcx2fg8Ea8Eydbg8EcefBdbava8Ecdtfa3BdbarclfhramcufgmmbkavhrashminaPa8Aarydbg3cdtfydbg8Ec8F91cjjjj94Va8E7cQ4cx2fg8Ea8Eydbg8EcefBdbaXa8Ecdtfa3Bdbarclfhramcufgmmbkka8Jagfh8Ja8Kagfh8KaLcefgLci9hmbkaEaocetgrcuaocu9kEcbyd;0:G:cjbHjjjjbbgKBd:y9GaEclBd;S9Gdndnaoal9nmbaihralhminaKarydbcetfcFFi87ebarclfhramcufgmmbxdkkaKcFearz:rjjjb8Akcbh8EaEascbyd;0:G:cjbHjjjjbbg8ABd:C9GaOaHaHascdtfaHascitfa8AascbazaKaiawaDaqakz:hjjjbdndnalci6mba8Ahrashmina8EarRbbfh8EarcefhramcufgmmbkaE9cb83iwaE9cb83ibalawc9:fgrfcufar9UgrasaDfcufaD9Ugmaram0EhYcbhmcbhra8Ehaincbh3dnarTmba8AarfRbbceSh3kamaEaiaHydbcx2fgQydbaQclfydbaQcwfydbaKabaeadamawaqa3a3ce7a8EaY9nVaaamfaY6VGz:fjjjbfhmaHclfhHaaa8AarfRbb9Rhaasarcefgr9hmbkaEydxTmeabamcltfgraE8Piw83dwaraE8Pib83dbamcefhmxekaE9cb83iwaE9cb83ibcbhmkczhrinaEc:m;Gbfarfydbcbyd;4:G:cjbH:bjjjbbarc98fgrc989hmbkkaxc;W;Gbf8Kjjjjbamk:wKDQue99iue99iul9:euw99iu8Jjjjjbc;qb9RgP8Kjjjjbaxhsaxhzdndnavax0gHmbdnavTmbcbhOaehzavhAinawaDazydbcx2fgCcwfydbcetfgX8VebhQawaCclfydbcetfgL8VebhKawaCydbcetfgC8VebhYaXce87ebaLce87ebaCce87ebaOaKcs4aYcs4faQcs4ffhOazclfhzaAcufgAmbkaehzavhAinawaDazydbcx2fgCcwfydbcetfcFFi87ebawaCclfydbcetfcFFi87ebawaCydbcetfcFFi87ebazclfhzaAcufgAmbkcehzaqhsaOaq0mekalce86bbalcefcbavcufz:rjjjb8AxekaPaiBdxaPadBdwaPaeBdlavakaqci9Ug8Aaka8Aak6EaHEgK9RhEaxaK9Rh3aKcufh5aKceth8EaKcdtgCc98fh8FavcitgOaC9Rarfc98fhaascufhhavcufhgaraOfh8JJbbjZas:Y:vh8KcbazceakaxSEg8Lcdtg8M9Rh8NJFFuuhycuh8PcbhIcbh8RinaPclfa8RcdtfydbhQaPcb8Pd:y:G:cjbg8S83i9iaPcb8Pd:q:G:cjbgR83inaPcb8Pd1:G:cjbg8U83iUaPcb8Pdj:G:cjbg8V83i8WaPa8S83iyaPaR83iaaPa8U83iKaPa8V83izaQavcdtgYfh8WcbhXinabaQaXcdtgLfydbcK2fhAcbhzinaPc8WfazfgCaAazfgOIdbg8XaCIdbg8Ya8Xa8Y9DEUdbaCczfgCaOcxfIdbg8XaCIdbg8Ya8Xa8Y9EEUdbazclfgzcx9hmbkaba8WaXcu7cdtfydbcK2fhAcbhzaPIdUh8ZaPId9ih80aPId80h81aPId9ehBaPId8Wh83aPIdnhUinaPczfazfgCaAazfgOIdbg8XaCIdbg8Ya8Xa8Y9DEUdbaCczfgCaOcxfIdbg8XaCIdbg8Ya8Xa8Y9EEUdbazclfgzcx9hmbkaraLfgza80a8Z:tg8XaUa83:tg8YNa8YaBa81:tg8ZNa8Za8XNMMUdbazaYfaPIdyaPIdK:tg8XaPIdaaPIdz:tg8YNa8YaPId8KaPIdC:tg8ZNa8Za8XNMMUdbaXcefgXav9hmbkcbh85dnaHmbcbhAaQhza8JhCavhXinawaDazydbcx2fgOcwfydbcetfgL8Vebh8WawaOclfydbcetfg858Vebh86awaOydbcetfgO8Vebh87aLce87eba85ce87ebaOce87ebaCaAa86cs4a87cs4fa8Wcs4ffgABdbazclfhzaCclfhCaXcufgXmbkavhCinawaDaQydbcx2fgzcwfydbcetfcFFi87ebawazclfydbcetfcFFi87ebawazydbcetfcFFi87ebaQclfhQaCcufgCmbka8Jh85kdndndndndndndndndndndnava8E6mba8Eax9nmeavavaK9UgzaK29Raza320mda5aE9pmqa85Th87ceh8WaEhQxwka5ag9pmDa8Eax9nmixokavaK6mea5aE9pmwcehQaEhXa85Tmixlka5ag6mlxrka5ag9pmokcbhQaghXa85mekJFFuuh8XcbhLa5hzindnazcefgCaK6mbaQavaC9RgOaK6GmbarazcdtfIdbg8YaC:YNaravaz9RcdtfaYfc94fIdbg8ZaO:YNMg80a8X9Embdndna8KaOahf:YNg81:lJbbb9p9DTmba81:OhAxekcjjjj94hAka8ZasaA2aO9R:YNh8Zdndna8Kazasf:YNg81:lJbbb9p9DTmba81:OhOxekcjjjj94hOkamasaO2aC9R:Ya8YNa8ZMNa80Mg8Ya8Xa8Ya8X9DgOEh8XaCaLaOEhLkaza8LfgzaX6mbxlkkJFFuuh8XcbhLaEhCaahAa8FhOaKhzindnazaK6mbaQaCaK6GmbaraOfIdbg8Yaz:YNaAIdbg8ZaC:YNMg80a8X9Embdndna8Ka85aOfydbgYahf:YNg81:lJbbb9p9DTmba81:Oh8Wxekcjjjj94h8Wkamasa8W2aY9R:Yg81a8YNa8Za81NMNa80Mg8Ya8Xa8Ya8X9DgYEh8XazaLaYEhLkaCa8L9RhCaAa8NfhAaOa8MfhOaza8LfgzcufaX6mbxikka85Th87cbh8WaghQkJFFuuh8XcbhLaEhCaahAa8FhOaKhzindnazazaK9UgXaK29RaXa320mbdna8WTmbaCaCaK9UgXaK29RaXa320mekaraOfIdbg8Yaz:YNaAIdbg8ZaC:YNMg80a8X9EmbazhXaChYdna87mba85aOfydbgXhYkdndna8KaYahf:YNg81:lJbbb9p9DTmba81:Oh86xekcjjjj94h86ka8Zasa862aY9R:YNh8Zdndna8KaXahf:YNg81:lJbbb9p9DTmba81:OhYxekcjjjj94hYkamasaY2aX9R:Ya8YNa8ZMNa80Mg8Ya8Xa8Ya8X9DgXEh8XazaLaXEhLkaCa8L9RhCaAa8NfhAaOa8MfhOaza8LfgzcufaQ6mbkkaLTmba8Xay9DTmba8XhyaLhIa8Rh8Pka8Rcefg8Rci9hmbkdndnaoc8X9kmba8Pcb9omeka8Acufh85cbhYindndndnavaY9RaxaYaxfav0Eg8WTmbcbhAaeaYcdtfgzhCa8WhXinawaDaCydbcx2fgOcwfydbcetfgQ8VebhbawaOclfydbcetfgL8VebhrawaOydbcetfgO8VebhKaQce87ebaLce87ebaOce87ebaAarcs4aKcs4fabcs4ffhAaCclfhCaXcufgXmbka8WhOinawaDazydbcx2fgCcwfydbcetfcFFi87ebawaCclfydbcetfcFFi87ebawaCydbcetfcFFi87ebazclfhzaOcufgOmbkaAaq0mekalaYfgzce86bbazcefcba8Wcufz:rjjjb8AxekalaYfgzce86bbazcefcba85z:rjjjb8Aa8Ah8Wka8WaYfgYav9pmdxbkkaravcdtg8WfhLdnaITmbaPclfa8PcdtfydbhzaIhCinaLazydbfcb86bbazclfhzaCcufgCmbkkdnavaI9nmbaPclfa8PcdtfydbaIcdtfhzavaI9RhCinaLazydbfce86bbazclfhzaCcufgCmbkkcbhYindnaYa8PSmbcbhzaraPclfaYcdtfydbgKa8Wz:qjjjbhCavhXaIhOinaKaOazaLaCydbgQfRbbgAEcdtfaQBdbaCclfhCaOaAfhOazaA9RcefhzaXcufgXmbkkaYcefgYci9hmbkabaeadaialaIaocefgCarawaDaqakaxamz:hjjjbabaeaIcdtgzfadazfaiazfalaIfavaI9RaCarawaDaqakaxamz:hjjjbkaPc;qbf8Kjjjjbk:Seeru8Jjjjjbc:q;ab9Rgo8Kjjjjbaoc:q8WfcFecjzz:rjjjb8AcbhrdnadTmbaehwadhDinaoarcdtfawydbgqBdbaoc:q8WfaqcFiGcdtfgkydbhxakaqBdbawclfhwaraxaq9hfhraDcufgDmbkkabaeadaoaraiavz:jjjjbaoc:q;abf8Kjjjjbk;Sqloud99euD998Jjjjjbc:W;ab9Rgr8KjjjjbdndnadTmbaocd4hwcbhDcbhqindnavaeclfydbaw2cdtfgkIdbavaeydbaw2cdtfgxIdbgm:tgPavaecwfydbaw2cdtfgsIdlaxIdlgz:tgHNakIdlaz:tgOasIdbam:tgAN:tgCaCNaOasIdwaxIdwgX:tgQNakIdwaX:tgOaHN:tgHaHNaOaANaPaQN:tgPaPNMMgOJbbbb9Bmbarc8WfaDcltfgkaCaO:rgO:vgCUdwakaPaO:vgPUdlakaHaO:vgHUdbakaCaXNaHamNazaPNMM:mUdxaDcefhDkaecxfheaqcifgqad6mbkab9cb83dyab9cb83daab9cb83dKab9cb83dzab9cb83dwab9cb83dbaDTmearcbBd8Sar9cb83iKar9cb83izarczfavalaoarc8Sfcbcraiz:kjjjbarIdKhQarIdChLarIdzhKar9cb83iwar9cb83ibararc8WfaDczarc8Sfcbcicbz:kjjjbJbbbbhmdnarIdwgzazNarIdbgHaHNarIdlgXaXNMMgCJbbbb9BmbJbbjZaC:r:vhmkazamNhCaXamNhXaHamNhHJbbjZhmarc8WfheaDhvinaecwfIdbaCNaeIdbaHNaXaeclfIdbNMMgzamazam9DEhmaeczfheavcufgvmbkabaQUdwabaLUdlabaKUdbabarId3UdxdndnamJ;n;m;m899FmbJbbbbhzarc8WfheinaecxfIdbaQaecwfIdbgPNaKaeIdbgONaLaeclfIdbgANMMMaCaPNaHaONaXaANMM:vgPazaPaz9EEhzaeczfheaDcufgDmbkabaCUd8KabaXUdaabaHUd3abaQaCazN:tUdKabaLaXazN:tUdCabaKaHazN:tUdzabJbbjZamamN:t:rgmUdydndnaCJbbj:;aCJbbj:;9GEgzJbbjZazJbbjZ9FEJbb;:9cNJbbbZJbbb:;aCJbbbb9GEMgz:lJbbb9p9DTmbaz:Ohexekcjjjj94hekabae86b8UdndnaXJbbj:;aXJbbj:;9GEgzJbbjZazJbbjZ9FEJbb;:9cNJbbbZJbbb:;aXJbbbb9GEMgz:lJbbb9p9DTmbaz:Ohvxekcjjjj94hvkabav86bRdndnaHJbbj:;aHJbbj:;9GEgzJbbjZazJbbjZ9FEJbb;:9cNJbbbZJbbb:;aHJbbbb9GEMgz:lJbbb9p9DTmbaz:Ohwxekcjjjj94hwkabaw86b8SdndnaecKtcK91:YJbb;:9c:vaC:t:lavcKtcK91:YJbb;:9c:vaX:t:lawcKtcK91:YJbb;:9c:vaH:t:lamMMMJbb;:9cNJbbjZMgm:lJbbb9p9DTmbam:Ohexekcjjjj94hekaecFbaecFb9iEhexekabcjjj;8iBdycFbhekabae86b8Vxekab9cb83dyab9cb83daab9cb83dKab9cb83dzab9cb83dwab9cb83dbkarc:W;abf8Kjjjjbk;7woDuo99eue99euv998Jjjjjbcje9Rgw8Kjjjjbawc;abfcbaocdtgDz:rjjjb8Aawc;GbfcbaDz:rjjjb8AawcafhDawhqaohkinaqcFFF97BdbaDcFFF;7rBdbaqclfhqaDclfhDakcufgkmbkavcd4hxaicd4hmdnadTmbaocx2hPcbhsinashzdnarTmbarascdtfydbhzkaeazam2cdtfgDIdwhHaDIdlhOaDIdbhAalazax2cdtfIdbhCcbhDawcafhqawc;Gbfhvawhkawc;abfhiinaCaDc:O:G:cjbfIdbaHNaDc:G:G:cjbfIdbaANaDc:K:G:cjbfIdbaONMMgXMhQazhLdnaXaC:tgXaqIdbgK9DgYmbavydbhLkavaLBdbazhLdnaQakIdbg8A9EmbaiydbhLa8AhQkaiaLBdbakaQUdbaqaXaKaYEUdbaiclfhiakclfhkavclfhvaqclfhqaPaDcxfgD9hmbkascefgsad9hmbkkJbbbbhQcbhLawc;GbfhDawc;abfhqcbhkinalaqydbgvax2cdtfIdbalaDydbgiax2cdtfIdbaeavam2cdtfgvIdwaeaiam2cdtfgiIdw:tgCaCNavIdbaiIdb:tgCaCNavIdlaiIdl:tgCaCNMM:rMMgCaQaCaQ9EgvEhQakaLavEhLaqclfhqaDclfhDaoakcefgk9hmbkJbbbbhCdnaeawc;abfaLcdtgqfydbgkam2cdtfgDIdwaeawc;Gbfaqfydbgvam2cdtfgqIdwgH:tgXaXNaDIdbaqIdbgA:tg8Aa8ANaDIdlaqIdlgE:tgOaONMMgKJbbbb9ETmbaK:rgCalakax2cdtfIdbMalavax2cdtfIdb:taCaCM:vhCkaQJbbbZNhKaXaCNaHMhHaOaCNaEMhOa8AaCNaAMhAdnadTmbcbhqarhkinaqhDdnarTmbakydbhDkdnalaDax2cdtfIdbg3aeaDam2cdtfgDIdwaH:tgQaQNaDIdbaA:tgCaCNaDIdlaO:tgXaXNMMg5:rgEMg8EaK9ETmbJbbbbh8Adna5Jbbbb9ETmba8EaK:taEaEM:vh8Aka8AaQNaHMhHa8AaXNaOMhOa8AaCNaAMhAa3aKaEMMJbbbZNhKkakclfhkadaqcefgq9hmbkkabaKUdxabaHUdwabaOUdlabaAUdbawcjef8Kjjjjbk:reevu8Jjjjjbcj8W9Rgr8Kjjjjbaici2hwcbhDdnaiTmbarhiawhqinaiaeadRbbgkcdtfydbBdbaDakcefgkaDak0EhDaiclfhiadcefhdaqcufgqmbkkabarawaeaDalaoz:jjjjbarcj8Wf8Kjjjjbk:Eeeeu8Jjjjjbca9Rgo8Kjjjjbab9cb83dyab9cb83daab9cb83dKab9cb83dzab9cb83dwab9cb83dbdnadTmbaocbBd3ao9cb83iwao9cb83ibaoaeadaialaoc3falEavcbalEcrcbz:kjjjbabao8Pib83dbabao8Piw83dwkaocaf8Kjjjjbk::meQu8Jjjjjbcjz9Rgv8KjjjjbcbhoavcjPfcbaez:rjjjb8Aavcjxfcbaez:rjjjb8AdnaiTmbadhoaihrinavcjxfaoRbbfgwawRbbcef86bbavcjxfaocefRbbfgwawRbbcef86bbavcjxfaocdfRbbfgwawRbbcef86bbaocifhoarcufgrmbkcbhDcjehoadhqcehkindndnalTmbcbhxcuhmaqhrakhwcuhPinawcufamaoavcjPfarcefRbbgsfRbb9RcFeGgzci6aoavcjPfarRbbgHfRbb9RcFeGgOci6faoavcjPfarcdfRbbgAfRbb9RcFeGgCci6fgXcOtaOcFr7azaCf9RcwtVavcjxfaAfRbbgzavcjxfaHfRbbgHavcjxfasfRbbgsaHas6Egsazas6EcFe7VgsaP9kgzEhmaXcd6gHaxcefgOal9iVce9hmdasaPazEhPaxaOaHEhxarcifhrawai6hsawcefhwasmbxdkkcuhmaqhrakhwcuhxinawcufamaoavcjPfarcefRbbfRbb9RcFeGci6aoavcjPfarRbbfRbb9RcFeGci6faoavcjPfarcdfRbbfRbb9RcFeGci6fgPax9kgsEhmaPce0meaPaxasEhxarcifhrawai6hPawcefhwaPmbkkadamci2fgrcdfRbbhwarcefRbbhxarRbbhPadaDci2fgrcifaramaD9Rci2zNjjjb8AaPavcjPffaocefgo86bbaPavcjxffgmamRbbcuf86bbaxavcjPffao86bbaxavcjxffgmamRbbcuf86bbarcdfaw86bbarcefax86bbaraP86bbawavcjPffao86bbawavcjxffgrarRbbcuf86bbaqcifhqakcefhkaDcefgDai9hmbkcbhzdnalcb9mmbcbhsavcjPfcbaez:rjjjb8Aadcvfhlinadasci2fgxcefgDRbbhoaxcdfgqRbbhrdndnavcjPfaxRbbgmfRbbmbavcjPfarfRbbhwdndndnavcjPfaofRbbTmbawcFeGTmexikawcFeGmdascefgAai9pmdasc980mdascifhQcbhLarcFeGhCamcFeGhXalhwcbhKcbhYinawcufRbbhPawRbbhOcehkdndnawc9:fRbbgHao9hmbaPcFeGamSmekdnaPcFeGao9hmbaOcFeGamSmekaHamSaOcFeGaoSGhkkceh8AaYceGhYdndnaHar9hmbaPcFeGaoSmekdnaPcFeGar9hmbaOcFeGaoSmekaHaoSaOcFeGarSGh8AkakaYVhYaLaHcFeGgHaXSaPcFeGgPaCSGaPaXSaOcFeGgPaCSGVaHaCSaPaXSGVVhLa8AaKceGVhKdnaAcefgPai9pmbawcifhwaAaQ6hHaPhAaHmekkaYTmeaKmekarhwaohPaohHarhOamhrxdkdnaYTaLVceGTmbaYaKTVaLVceGmekamhwarhParhHamhOaohrxekaohwamhPamhHaohOkavcjPfarfce86bbavcjPfawfce86bbaxaH86bbaqar86bbaDaO86bbavcjPfaPfce86bbalcifhlascefgsai9hmbkkavcFeaecetz:rjjjbhwaici2hrindnawadRbbgmcetfgx8Uebgocu9kmbaxaz87ebawcjlfazcdtfabamcdtfydbBdbazhoazcefhzkadao86bbadcefhdarcufgrmbkazcdthokabavcjlfaoz:qjjjb8Aavcjzf8KjjjjbkObabaiaeadcbz:njjjbk9teiucbcbyd;8:G:cjbgeabcifc98GfgbBd;8:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;8:G:cjbgeabcrfc94GfgbBd;8:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd;8:G:cjbge9Rcifc98GaefgbBd;8:G:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akk:3qeludndnadch6mbadTmeabaead;8qbbabskabaeSmbdnaeadabfgi9Rcbadcet9R0mbadTmeabaead;8qbbabskaeab7ciGhldndndnabae9pmbdnalTmbadhvabhixikdnabciGmbadhvabhixdkadTmiabaeRbb86bbadcufhvdnabcefgiciGmbaecefhexdkavTmiabaeRbe86beadc9:fhvdnabcdfgiciGmbaecdfhexdkavTmiabaeRbd86bdadc99fhvdnabcifgiciGmbaecifhexdkavTmiabaeRbi86biabclfhiaeclfheadc98fhvxekdnalmbdnaiciGTmbadTmlabadcufgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc9:fgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc99fgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc98fgdfaeadfRbb86bbkadcl6mbdnadc98fgocxGcxSmbaocd4cefciGhiaec98fhlabc98fhvinavadfaladfydbBdbadc98fhdaicufgimbkkaocx6mbaec9Wfhvabc9WfhoinaoadfgicxfavadfglcxfydbBdbaicwfalcwfydbBdbaiclfalclfydbBdbaialydbBdbadc9Wfgdci0mbkkadTmdadhidnadciGglTmbaecufhvabcufhoadhiinaoaifavaifRbb86bbaicufhialcufglmbkkadcl6mdaec98fhlabc98fhvinavaifgecifalaifgdcifRbb86bbaecdfadcdfRbb86bbaecefadcefRbb86bbaeadRbb86bbaic98fgimbxikkavcl6mbdnavc98fglc3Gc3Smbavalcd4cefcrGgdcdt9RhvinaiaeydbBdbaeclfheaiclfhiadcufgdmbkkalc36mbinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfaeczfydbBdbaicCfaecCfydbBdbaicKfaecKfydbBdbaic3faec3fydbBdbaecafheaicafhiavc9Gfgvci0mbkkavTmbdndnavcrGgdmbavhlxekavc94GhlinaiaeRbb86bbaicefhiaecefheadcufgdmbkkavcw6mbinaiaeRbb86bbaicefaecefRbb86bbaicdfaecdfRbb86bbaicifaecifRbb86bbaiclfaeclfRbb86bbaicvfaecvfRbb86bbaicofaecofRbb86bbaicrfaecrfRbb86bbaicwfhiaecwfhealc94fglmbkkabkk:pedbcj:GdktFFuuFFuuFFuubbbbFFuFFFuFFFuFbbbbbbjZbbbbbbbbbbbbbbjZbbbbbbbbbbbbbbjZ86;nAZ86;nAZ86;nAZ86;nA:;86;nAZ86;nAZ86;nAZ86;nA:;86;nAZ86;nAZ86;nAZ86;nA:;bc;0:Gdkxebbbdbbbj:qbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,a=WebAssembly.instantiate(i(u),{}).then(function(m){t=m.instance,t.exports.__wasm_call_ctors()});function i(m){for(var w=new Uint8Array(m.length),_=0;_<m.length;++_){var T=m.charCodeAt(_);w[_]=T>96?T-97:T>64?T-39:T+4}for(var k=0,_=0;_<m.length;++_)w[k++]=w[_]<60?e[w[_]]:(w[_]-60)*64+w[++_];return w.buffer.slice(0,k)}function r(m){if(!m)throw new Error("Assertion failed")}function s(m){return new Uint8Array(m.buffer,m.byteOffset,m.byteLength)}var c=48,h=16;function l(m,w){var _=m.meshlets[w*4+0],T=m.meshlets[w*4+1],k=m.meshlets[w*4+2],f=m.meshlets[w*4+3];return{vertices:m.vertices.subarray(_,_+k),triangles:m.triangles.subarray(T,T+f*3)}}function p(m,w,_,T,k,f,v,S,R,P){var B=t.exports.sbrk,Y=t.exports.meshopt_buildMeshletsBound(w.length,f,v),Q=B(Y*h),he=B(w.length*4),ee=B(w.length),$=B(w.byteLength),ge=B(_.byteLength),ie=new Uint8Array(t.exports.memory.buffer);ie.set(s(w),$),ie.set(s(_),ge);var J=m(Q,he,ee,$,w.length,ge,T,k,f,v,S,R,P);ie=new Uint8Array(t.exports.memory.buffer);for(var ve=ie.subarray(Q,Q+J*h),Pe=new Uint32Array(ve.buffer,ve.byteOffset,ve.byteLength/4).slice(),Te=0;Te<J;++Te){var Qe=Pe[Te*4+0],oe=Pe[Te*4+1],T=Pe[Te*4+2],Oe=Pe[Te*4+3];t.exports.meshopt_optimizeMeshlet(he+Qe*4,ee+oe,Oe,T)}var Me=J?Pe[(J-1)*4+0]+Pe[(J-1)*4+2]:0,Ge=J?Pe[(J-1)*4+1]+Pe[(J-1)*4+3]*3:0,Dt={meshlets:Pe,vertices:new Uint32Array(ie.buffer,he,Me).slice(),triangles:new Uint8Array(ie.buffer,ee,Ge).slice(),meshletCount:J};return B(Q-B(0)),Dt}function M(m){var w=new Float32Array(t.exports.memory.buffer,m,c/4);return{centerX:w[0],centerY:w[1],centerZ:w[2],radius:w[3],coneApexX:w[4],coneApexY:w[5],coneApexZ:w[6],coneAxisX:w[7],coneAxisY:w[8],coneAxisZ:w[9],coneCutoff:w[10]}}function y(m,w,_,T){var k=t.exports.sbrk,f=[],v=k(w.byteLength),S=k(m.vertices.byteLength),R=k(m.triangles.byteLength),P=k(c),B=new Uint8Array(t.exports.memory.buffer);B.set(s(w),v),B.set(s(m.vertices),S),B.set(s(m.triangles),R);for(var Y=0;Y<m.meshletCount;++Y){var Q=m.meshlets[Y*4+0],he=m.meshlets[Y*4+1],ee=m.meshlets[Y*4+3];t.exports.meshopt_computeMeshletBounds(P,S+Q*4,R+he,ee,v,_,T),f.push(M(P))}return k(v-k(0)),f}function g(m,w,_,T){var k=t.exports.sbrk,f=k(c),v=k(m.byteLength),S=k(w.byteLength),R=new Uint8Array(t.exports.memory.buffer);R.set(s(m),v),R.set(s(w),S),t.exports.meshopt_computeClusterBounds(f,v,m.length,S,_,T);var P=M(f);return k(f-k(0)),P}function x(m,w,_,T,k){var f=t.exports.sbrk,v=f(c),S=f(m.byteLength),R=T?f(T.byteLength):0,P=new Uint8Array(t.exports.memory.buffer);P.set(s(m),S),T&&P.set(s(T),R),t.exports.meshopt_computeSphereBounds(v,S,w,_,R,T?k:0);var B=M(v);return f(v-f(0)),B}return{ready:a,supported:!0,buildMeshlets:function(m,w,_,T,k,f){r(m.length%3==0),r(w instanceof Float32Array),r(w.length%_==0),r(_>=3),r(T>=3&&T<=256),r(k>=1&&k<=512),f=f||0;var v=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m);return p(t.exports.meshopt_buildMeshletsFlex,v,w,w.length/_,_*4,T,k,k,f,0)},buildMeshletsFlex:function(m,w,_,T,k,f,v,S){r(m.length%3==0),r(w instanceof Float32Array),r(w.length%_==0),r(_>=3),r(T>=3&&T<=256),r(k>=1&&f<=512),r(k<=f),v=v||0,S=S||0;var R=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m);return p(t.exports.meshopt_buildMeshletsFlex,R,w,w.length/_,_*4,T,k,f,v,S)},buildMeshletsSpatial:function(m,w,_,T,k,f,v){r(m.length%3==0),r(w instanceof Float32Array),r(w.length%_==0),r(_>=3),r(T>=3&&T<=256),r(k>=1&&f<=512),r(k<=f),v=v||0;var S=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m);return p(t.exports.meshopt_buildMeshletsSpatial,S,w,w.length/_,_*4,T,k,f,v)},extractMeshlet:function(m,w){return r(w>=0&&w<m.meshletCount),l(m,w)},computeClusterBounds:function(m,w,_){r(m.length%3==0),r(m.length/3<=512),r(w instanceof Float32Array),r(w.length%_==0),r(_>=3);var T=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m);return g(T,w,w.length/_,_*4)},computeMeshletBounds:function(m,w,_){return r(w instanceof Float32Array),r(w.length%_==0),r(_>=3),y(m,w,w.length/_,_*4)},computeSphereBounds:function(m,w,_,T){return r(m instanceof Float32Array),r(m.length%w==0),r(w>=3),r(!_||_ instanceof Float32Array),r(!_||_.length%T==0),r(!_||T>=1),r(!_||m.length/w==_.length/T),T=T||0,x(m,m.length/w,w*4,_,T*4)}}})();var Z8=(function(){var u="b9H79Tebbbe9vx9Geueu9Geub9Gbb9Gkuuuuuuuuuuub9Gouuuuuub9Gwuuuuuu9999b9Giuuueu9Ge98e999Gvuuuuueu9Gd99ueu9Ge99e999Gd98ue98isPdilvboberrwDqklve9Weiiviebeoweuecj:Gdkr9Avo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbK9TW79O9V9Wt9F9NW9UWV9HtW9u9H9U9NW9Ut7beL9TW79O9V9Wt9F9NW9UWV9HtW9o9VV9T9H27bil79IV9RblDwebcekdorq;X9PPdbk;e8EvHuw99euv99wu8Jjjjjbc;Wb9Rgk8Kjjjjbakcxfcbc;Kbz:fjjjb8AakcualcdtalcFFFFi0Ecbyd:W:2:cjbHjjjjbbgxBdxakceBd2adci9Uhmalcd4alfhPcehsinasgzcethsazaP6mbkakcuazcdtgsazcFFFFi0Ecbyd:W:2:cjbHjjjjbbgPBdzakcdBd2aPcFeasz:fjjjbhHaDcd4hOarcd4hAavcd4hCdnalTmbazcufhrcbhvindndnaHcbaiavaC2cdtfgzydlgDaDcjjjj94SEgPcH4cbaoavaA2cdtfgsydlgXcs4aXcjjjj94SE7aP7c:F:b:DD2cbazydbgQaQcjjjj94SEgPcH4cbasydbgLcs4aLcjjjj94SE7aP7c;D;O:B8J27cbazydwgKaKcjjjj94SEgzcH4cbasydwgYcs4aYcjjjj94SE7az7c:3F;N8N27awavaO2cdtfgzydlg8AazydbgE7cFFFFrGgzcm4az7c:fjjK27arGgPcdtfgzydbgscuSmba8A::h3aE::h5aY::h8EaX::h8FaL::haaK::hhaD::hgaQ::h8JcehDinaDhzdnaiasaC2cdtfgDIdba8J9CmbaDIdlag9CmbaDIdwah9CmbaoasaA2cdtfgDIdbaa9CmbaDIdla8F9CmbaDIdwa8E9CmbawasaO2cdtfgDIdba59CmbaDIdla39BmikazcefhDaHaPazfarGgPcdtfgzydbgscu9hmbkkazavBdbavhskaxavcdtfasBdbavcefgval9hmbkkcbhPaHcbyd:0:2:cjbH:bjjjbbakceBd2ak9cb83ibakaeadaxalakcxfz:cjjjbcuamcltadcFFFFd0Ecbyd:W:2:cjbHjjjjbbh8Kakcxfakyd2gKcdtfa8KBdbakaKcefgYBd2dnadci6mbaehsa8KhzamhvindndnaeTmbascwfydbhDasclfydbhHasydbhrxekaPcdfhDaPcefhHaPhrkJbbbbh8JJbbbbJbbbbJbbbbJbbbbJbbjZJbbj:;awaHaO2cdtfgXIdbawaraO2cdtfgQIdbga:tawaDaO2cdtfgLIdlaQIdlgh:tggNaXIdlah:tghaLIdbaa:tN:tgaJbbbb9EEaaJbbbb9BEg5aiaraC2cdtfgrIdwgaaiaHaC2cdtfgHIdwg39BEa5arIdlg8FaHIdlg8L9BEa5arIdbg8EaHIdbg8M9BEg5aaaiaDaC2cdtfgDIdwg8N9BEa5a8FaDIdlgy9BEa5a8EaDIdbg8P9BEg5a3a8N9BEa5a8Lay9BEa5a8Ma8P9BEh5dnaga3aa:tNaha8Naa:tN:tgaaaNaga8Ma8E:tNaha8Pa8E:tN:tg8Ea8ENaga8La8F:tNahaya8F:tN:tggagNMMghJbbbb9Bmba5ah:r:vh8Jkazcxfa5Udbazcwfaaa8JNUdbazclfaga8JNUdbaza8Ea8JNUdbascxfhsazczfhzaPcifhPavcufgvmbkkcbhzakcxfaYcdtfcuadcdtadcFFFFi0Ecbyd:W:2:cjbHjjjjbbgDBdbakaKcdfgPBd2dnadTmbaDhsinasazBdbasclfhsadazcefgz9hmbkkakcxfaPcdtfcuamcdtadcFFFF970Ecbyd:W:2:cjbHjjjjbbgvBdbakaKcifgzBd2akcxfazcdtfamcbyd:W:2:cjbHjjjjbbgYBdbakaKclfBd2dnadci6mba8KcxfhsavhPcbhzinaPazBdbaYazfcdcbasIdbg8JJbbbb9DEa8JJbbbb9EV86bbaPclfhPasczfhsamazcefgz9hmbkkdnalTmbcbhIakydlh8Rakydbh8SinaIcdthzdna8SaIcefgIcdtfydbgsa8SazfydbgzSmbasaz9RhQa8RazcdtfhLcbhRinaLaRcdtfg8Uydbgzcd4g8Vci2g8WazciGcdtgsyd:e:G:cjbfhza8Wasydj:G:cjbfhsdnaeTmbaeazcdtfydbhzaeascdtfydbhskdnaRcefgRaQ9pmbaxazcdtfydbhKaxascdtfydbhEaYa8Vfh8Aava8Vcdtfh8XaRhwinaLawcdtfgXydbgzcd4gsci2gOazciGcdtgzyd:e:G:cjbfhPaOazydj:G:cjbfhzdnaeTmbaeaPcdtfydbhPaeazcdtfydbhzkdndnaxazcdtfydbaKSmbaxaPcdtfydbaE9hmekaYasfRbbgza8ARbbgPVciSmbdnazaPGmba8VhPdna8Va8XydbgzSmba8XhHinaHavazgPcdtfgrydbgzBdbarhHaPaz9hmbkkdnasavascdtfgHydbgzSmbinaHavazgscdtfgrydbgzBdbarhHasaz9hmbkkaPasSmbaYasfgHRbbaYaPfgzRbbVciSmeavascdtfaPBdbazazRbbaHRbbV86bbkdna8UydbciGa8WfgsaDascdtfgPydbgzSmbinaPaDazgscdtfgHydbgzBdbaHhPasaz9hmbkkdnaXydbciGaOfgPaDaPcdtfgHydbgzSmbinaHaDazgPcdtfgrydbgzBdbarhHaPaz9hmbkkasaPSmbaDaPcdtfasBdbkawcefgwaQ9hmbkkaRaQ9hmbkkaIal9hmbkkdnadTmbcbhrinarhsdnaraDarcdtfgwydbgzSmbawhPinaPaDazgscdtfgHydbgzBdbaHhPasaz9hmbkkawasBdbarcefgrad9hmbkcbh8Vabcbadcltz:fjjjbhQdnadci6mbaqceGhKaDhLaeh8Acbh8Windna8Ka8WcltfgPIdxJbbbb9Bmbaea8Wci2gEcdtfhXcbhsa8VhwinaQaLasfydbcltfhzdndnaeTmba8AasfydbhHaXasc:e:G:cjbfydbcdtfydbhOaXascj:G:cjbfydbcdtfydbhxxekasc:e:G:cjbfydbaEfhOascj:G:cjbfydbaEfhxawhHkazaPIdbghaoaHaA2cdtfgrIdbg8JaPIdwg8EarIdwggNaha8JNaPIdlg5arIdlghNMMgaN:tg8FJbbbbJbbjZa8EagaaN:tg8Ea8ENa8Fa8FNa5ahaaN:tgaaaNMMg8F:r:va8FJbbbb9BEJ;As6nJbbjZaiaxaC2cdtfgrIdwaiaHaC2cdtfgHIdwg3:tg8Faga8FagNarIdbaHIdbg8L:tg8Ma8JNaharIdlaHIdlg8N:tgyNMMg8FN:tg5aiaOaC2cdtfgHIdwa3:tg3aga3agNaHIdba8L:tg8Pa8JNahaHIdla8N:tg8NNMMg3N:tggNa8Ma8Ja8FN:tg8La8Pa8Ja3N:tg8JNayaha8FN:tg8Fa8Naha3N:tghNMMJbbbbJbbjZa5a5Na8La8LNa8Fa8FNMMagagNa8Ja8JNahahNMMNg8J:rgg:va8JJbbbb9BENgh:lg8Ja8JJbbjZ9EEg8Ja8JJ7;A9s89NJ:L9t9s::MNJ;ob;jZMJbbjZa8J:t:rNg8J:ta8JahJbbbb9DENg8Jaga8JNaKEg8JNazIdbMUdbazaaa8JNazIdlMUdlaza8Ea8JNazIdwMUdwawcefhwasclfgscx9hmbkkaLcxfhLa8Acxfh8Aa8Vcifh8Va8Wcefg8Wam9hmbkcbhrinarhsdnaravarcdtfgPydbgzSmbinaPavazgscdtfgHydbgzBdbaHhPasaz9hmbkkaQarc8W2fgzc3fJbbjZJbbj:;aYasfRbbceGEg8JUdbazc8Sfa8JUdbaza8JUdxarcefgram9hmbkkaqcdGhvcbhsaDhPaQhzindnasaPydb9hmbdndnazcwfgHIdbg8Ja8JNazIdbggagNazclfgrIdbghahNMMgaJbbbb9BmbaHa8JJbbjZaa:r:vgaNUdbarahaaNUdbazagaaNg8JUdbxekaHa8JJbbbbNUdbarahJbbbbNUdbazagJbbbbNg8JUdba8JJbbjZavEh8Jkaza8JUdbkaPclfhPazczfhzadascefgs9hmbkcbhzaQhsindnazaDydbgPSmbasaQaPcltfgPydwBdwasaP8Pdb83dbkaDclfhDasczfhsadazcefgz9hmbkkdnakyd2gsTmbascdtakcxffc98fhzinazydbcbyd:0:2:cjbH:bjjjbbazc98fhzascufgsmbkkakc;Wbf8Kjjjjbk;:levucualcefgocdtaocFFFFi0Ecbyd:W:2:cjbHjjjjbbhoavavyd9GgrcdtfaoBdbavarcefBd9GabaoBdbcuadcdtadcFFFFi0Ecbyd:W:2:cjbHjjjjbbhoavavyd9GgrcdtfaoBdbavarcefBd9GabaoBdlabydbclfcbalcdtz:fjjjbhoadci9UhwdnadTmbdnaeTmbaehvadhrinaoaiavydbcdtfydbcdtfgDaDydbcefBdbavclfhvarcufgrmbxdkkadhraihvinaoavydbcdtfgDaDydbcefBdbavclfhvarcufgrmbkkdnalTmbcbhraohvinavydbhDavarBdbavclfhvaDarfhralcufglmbkkdnadci6mbabydlhrcbhlcdhvindndnaeTmbaiaealfgqydbcdtfhDaiaqcwfydbcdtfhdaiaqclfydbcdtfhqxekaialfgDcwfhdaDclfhqkadydbhdaqydbhqaoaDydbcdtfgDaDydbgDcefBdbaraDcdtfavc9:fBdbaoaqcdtfgDaDydbgDcefBdbaraDcdtfavcufBdbaoadcdtfgDaDydbgDcefBdbaraDcdtfavBdbalcxfhlavclfhvawcufgwmbkkabydbcbBdbk:SEvxui99duv99xu8Jjjjjbc;Wb9Rgw8Kjjjjbawcxfcbc;Kbz:fjjjb8AawcualcdtalcFFFFi0Ecbyd:W:2:cjbHjjjjbbgDBdxawceBd2adci9Uhqalcd4alfhkaoz:mjjjbhocehxinaxgmcethxamak6mbkawcuamcdtgxamcFFFFi0Ecbyd:W:2:cjbHjjjjbbgkBdzawcdBd2akcFeaxz:fjjjbhPavcd4hsdnalTmbamcufhzcbhHindndnaPcbaiaHas2cdtfgmydlgvavcjjjj94SEgxcH4ax7c:F:b:DD2cbamydbgOaOcjjjj94SEgxcH4ax7c;D;O:B8J27cbamydwgAaAcjjjj94SEgmcH4am7c:3F;N8N27azGgkcdtfgmydbgxcuSmbaA::hCav::hXaO::hQcehvinavhmdnaiaxas2cdtfgvIdbaQ9CmbavIdlaX9CmbavIdwaC9BmikamcefhvaPakamfazGgkcdtfgmydbgxcu9hmbkkamaHBdbaHhxkaDaHcdtfaxBdbaHcefgHal9hmbkkcbhkaPcbyd:0:2:cjbH:bjjjbbawceBd2aw9cb83ibawaeadaDalawcxfz:cjjjbcuaqcltadcFFFFd0Ecbyd:W:2:cjbHjjjjbbhLawcxfawyd2gKcdtfaLBdbawaKcefgOBd2dnadci6mbaehxaLhmaqhHindndnaeTmbaxcwfydbhzaxclfydbhvaxydbhPxekakcdfhzakcefhvakhPkJbbbbhQdnaiavas2cdtfgvIdbaiaPas2cdtfgPIdbgX:tgYaiazas2cdtfgzIdlaPIdlgC:tg8ANavIdlaC:tgCazIdbaX:tgEN:tgXaXNaCazIdwaPIdwg3:tg5NavIdwa3:tg3a8AN:tgCaCNa3aENaYa5N:tgYaYNMMg8AJbbbb9BmbJbbjZa8A:r:vhQkamcxfa8AJbbbb9CBdbamcwfaXaQNUdbamclfaYaQNUdbamaCaQNUdbaxcxfhxamczfhmakcifhkaHcufgHmbkkcbhmawcxfaOcdtfcuadcdtg8EadcFFFFi0Ecbyd:W:2:cjbHjjjjbbgvBdbawaKcdfg8FBd2dnadTmbavhxinaxamBdbaxclfhxadamcefgm9hmbkkdnalTmbcbhaawydlhhawydbhginaacdthmdnagaacefgacdtfydbgxagamfydbgmSmbaxam9RhAahamcdtfh8Jcbh8Kina8Ja8Kcdtfg8Lydbgmcd4gkci2g8MamciGcdtgxyd:e:G:cjbfhma8Maxydj:G:cjbfhxdnaeTmbaeamcdtfydbhmaeaxcdtfydbhxkdna8Kcefg8KaA9pmbaLakcltfhOaDamcdtfydbh8NaDaxcdtfydbhya8KhHina8JaHcdtfg8Pydbgmcd4gkci2gzamciGgPcdtgmyd:e:G:cjbfhxazamydj:G:cjbfhmdnaeTmbaeaxcdtfydbhxaeamcdtfydbhmkdndnaDamcdtfydba8NSmbaDaxcdtfydbay9hmekaOIdwaLakcltfgmIdwNaOIdbamIdbNaOIdlamIdlNMMao9ETmbaOydxamydx9hmbdna8LydbciGa8MfgxavaxcdtfgkydbgmSmbinakavamgxcdtfgPydbgmBdbaPhkaxam9hmbka8PydbciGhPkdnaPazfgkavakcdtfgPydbgmSmbinaPavamgkcdtfgzydbgmBdbazhPakam9hmbkkaxakSmbavakcdtfaxBdbkaHcefgHaA9hmbkka8KaA9hmbkkaaal9hmbkkdndndnadTmbcbhzinazhxdnazavazcdtfgHydbgmSmbaHhkinakavamgxcdtfgPydbgmBdbaPhkaxam9hmbkkaHaxBdbazcefgzad9hmbkcbh8Mabcbadcx2z:fjjjbh8Padcd9nmeavhAaeh8NcbhyinaLaycltfhkaeayci2g8JcdtfhDcbhxa8MhHina8PaAaxfydbcx2fhmdndnaeTmba8NaxfydbhzaDaxc:e:G:cjbfydbcdtfydbhOaDaxcj:G:cjbfydbcdtfydbhPxekaxc:e:G:cjbfydba8JfhOaxcj:G:cjbfydba8JfhPaHhzkamakIdbaiaPas2cdtfgPIdwaiazas2cdtfgzIdwgC:tgoaoNaPIdbazIdbgY:tgQaQNaPIdlazIdlg8A:tgXaXNMMaiaOas2cdtfgPIdwaC:tgCaCNaPIdbaY:tgYaYNaPIdla8A:tg8Aa8ANMMNgE:rg3J;As6nJbbjZaoaCNaQaYNaXa8ANMMJbbbbJbbjZa3:vaEJbbbb9BENgQ:lgoaoJbbjZ9EEgoaoJ7;A9s89NJ:L9t9s::MNJ;ob;jZMJbbjZao:t:rNgo:taoaQJbbbb9DENgoNamIdbMUdbamakIdlaoNamIdlMUdlamakIdwaoNamIdwMUdwaHcefhHaxclfgxcx9hmbkaAcxfhAa8Ncxfh8Na8Mcifh8MaycefgyaqSmdxbkkabcbadcx2z:fjjjb8Axekcbhxavhka8Phmindnaxakydb9hmbJbbbbhodnamcwfgPIdbgQaQNamIdbgXaXNamclfgzIdbgCaCNMMgYJbbbb9BmbJbbjZaY:r:vhokaPaQaoNUdbazaCaoNUdbamaXaoNUdbkakclfhkamcxfhmadaxcefgx9hmbkkdnarJbbbb9ETmbawcxfa8Fcdtfcuadcltg8Pa8EcFFFFi0Ecbyd:W:2:cjbHjjjjbbg8JBdbdndnar:ngo:lJbbb9p9DTmbao:Ohmxekcjjjj94hmkaKcifh8Famce9imbamcqamcq9iEh8Nadci6hLcbhAina8Jcba8Pz:fjjjbhPdnaLmbcbhDavhOinavaDcx2fhecbhxinabaOaxfydbgzcx2fgmIdwhoabaeaxcj:G:cjbfydbcdtfydbgHcx2fgkIdwhQamIdbhXakIdbhCamIdlhYakIdlh8AaPazcltfgmamIdxJbbjZMUdxamamIdbaCaX:taoaQNaXaCNaYa8ANMMgXaXNJbbbbaXJbbbb9EEgXNgCMUdbamamIdla8AaY:taXNgYMUdlamaQao:taXNgoamIdwMUdwaPaHcltfgmamIdxJbbjZMUdxamamIdbaC:tUdbamamIdlaY:tUdlamamIdwao:tUdwaxclfgxcx9hmbkaOcxfhOaDcefgDaq9hmbkkdnadTmbaraA:Z:tgoJbbjZaoJbbjZ9DEJbbbZNh8AcbhxavhkabhzaPhmindnaxakydb9hmbamcxfIdbgQJbbbb9ETmbJbbbbhodnamcwfIdba8AaQ:vgQNazcwfgPIdbMgXaXNamIdbaQNazIdbMgCaCNamclfIdbaQNazclfgHIdbMgQaQNMMgYJbbbb9BmbJbbjZaY:r:vhokaPaXaoNUdbaHaQaoNUdbazaCaoNUdbkakclfhkazcxfhzamczfhmadaxcefgx9hmbkkaAcefgAa8N9hmbkkdnadTmbcbhmabhxindnamavydbgkSmbaxabakcx2fgkydwBdwaxak8Pdb83dbkavclfhvaxcxfhxadamcefgm9hmbkkdna8FTmba8Fcdtawcxffc98fhminamydbcbyd:0:2:cjbH:bjjjbbamc98fhma8Fcufg8Fmbkkawc;Wbf8Kjjjjbk9teiucbcbyd:4:2:cjbgeabcifc98GfgbBd:4:2:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd:4:2:cjbgeabcrfc94GfgbBd:4:2:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd:4:2:cjbge9Rcifc98GaefgbBd:4:2:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akk9pee98abab:Igbabab:Ige:Iab9e9P9q;U;G9c:t;58::I9e8N8Es;O:h;a9w:;:G:Iae9e9c86v;H9t9v:LZ:Iab9e:b9ExpFF;F:;:I9ebbbbbb;WZ:G:G:G:2k0ed98ababab:Ige:Igdaeae:I:Iae9e:NS87:m:h;n;g8::I9et;N;k;I;5bI:;:G:Iadae9e:Y;79U:jzH:bZ:I9e93:S;l9u9v9v;f:;:G:Iab:G:G:2k:K8Flqud98zul988Jjjjjbc:Wl9Rgv8Kjjjjbcbhoadc99fcK9Tgrcbarcb9kEgwc9O2adfhDdnalcdtc:q:G:cjbfydbgqaicufgkfgdcb9imbawak9RhxdnadTmbaqaifgdceGhmawcdtaicdt9Rc:O:G:cjbfhradc9:GhPavc;adfhdcbhoin9ebbbbbbbbhs9ebbbbbbbbhzdnaxaofgHcb9imbarc98fydb:3hzkadaz85ibdnaHcu9imbarydb:3hskadcwfas85ibadczfhdarcwfhraPaocdfgo9hmbkamTmeaxaofhxkdndnaxcb9omb9ebbbbbbbbhzxekaxcdtyd:G:G:cjb:3hzkavc;adfaocitfaz85ibkaDc9OfhOcbhdaqcbaqcb9kEhmaic;:FFFrGhHaiceGhAaicitavc;adffc9WfhPinadhxdndnaice9omb9ebbbbbbbbhzxekcbhr9ebbbbbbbbhzdnakTmbaPhdabhoinaocwf8Ribad8Rib:Iao8Ribadcwf8Rib:Iaz:G:Ghzadc9WfhdaoczfhoaHarcdfgr9hmbkaATmekabarcitf8Ribavc;adfaxakfar9Rcitf8Rib:Iaz:Ghzkavaxcitfaz85ibaPcwfhPaxcefhdaxam9hmbkaic;:FFFrGhHaiceGhCc8VaD9RhXc8WaD9RhQavc;Gifc98fgLaqcdtfhKawcdtc:G:G:cjbfhwavc;adfc94fhYavc;Gifc9Wfh8Aavc9WfhEaDc9Nfh3aqhxdninavaxcitgdf8Ribhzdnaxce9imbcbhrdndnaxce9hmbaxhdxekaxceGhmaxc;:FFFrGhPaEadfhdcbhravc;Gifhoinaoaz9ebbbbbb9W8::I;8d:3gs9ebbbbbb9W;b:Iaz:G;8dBdbaoclfadcwf8Ribas:Ggz9ebbbbbb9W8::I;8d:3gs9ebbbbbb9W;b:Iaz:G;8dBdbad8Ribas:Ghzaocwfhoadc9WfhdaParcdfgr9hmbkamTmeaxar9Rhdkavc;Gifarcdtfaz9ebbbbbb9W8::I;8d:3gs9ebbbbbb9W;b:Iaz:G;8dBdbavadcitfc94f8Ribas:GhzkazaOz:njjjbgz9ebbbbbb;aZ:I:C9ebbbbbba;a:Iaz:Ggzaz;8dg5:3:HhzdndndndndnaOce9ig8Embavc;Gifaxcdtfc98fgdadydbgdadaQ91gdaQt9RgoBdbaoaX91h8Fada5fh5xekaOmeavc;Gifaxcdtfc98fydbcL91h8Fka8Fce9imdxekcdh8Faz9ebbbbbb;GZ9Mmbcbh8Fxekcehodnaxce9imbcbhrcbhPdnaxceSmbaxceGhaaxc;:FFFrGhAcbhravc;GifhdcbhPinadydbhodndndndnaPTmbcFFFrhPxekaoTmecjjjwhPkadaPao9RBdbcbhPxekcehPkadclfgmydbhodndndndnaPmbcFFFrhPxekaoTmecjjjwhPkamaPao9RBdbcehPcbhoxekcbhPcehokadcwfhdaAarcdfgr9hmbkaaTmekavc;GifarcdtfgrydbhddndnaPTmbcFFFrhoxekcehoadTmecjjjwhokaraoad9RBdbcbhokdna8EmbcFFFihddndna3PdebdkcFFFehdkavc;Gifaxcdtfc98fgrarydbadGBdbka5cefh5a8Fcd9hmb9ebbbbbb;WZaz:Hhzcdh8Faombaz9ebbbbbb;WZaOz:njjjb:Hhzkdnaz9ebbbbbbbb9Imbdnaxaq9mmbaxaq9RgdciGhrcbhoaxhPdndnaqax9Rc980mbadc98Ghma8AaxcdtfhdcbhoaxhPinadydbadclfydbadcwfydbadcxfydbaoVVVVhoadc9WfhdaPc98fhPamc98fgmmbkarTmekaLaPcdtfhdinadydbaoVhoadc98fhdarcufgrmbkkaoTmbavc;Gifaxcdtfc98fhdinaxcufhxaOc9OfhOadydbhoadc98fhdaoTmbxlkkaKhdaxhPinaPcefhPadydbhoadc98fhdaoTmbkaYaiaxfcitfhminavc;adfaxaifgAcitfawaxcefgxcdtfydb:385ibdndnaice9omb9ebbbbbbbbhzxekcbhr9ebbbbbbbbhzdnakTmbamhdabhoinaocwf8Ribad8Rib:Iao8Ribadcwf8Rib:Iaz:G:Ghzadc9WfhdaoczfhoaHarcdfgr9hmbkaCTmekabarcitf8Ribavc;adfaAar9Rcitf8Rib:Iaz:Ghzkavaxcitfaz85ibamcwfhmaxaP9imbkaPhxxekkdndnazcKaD9Rz:njjjbgz9ebbbbbb9Wc9MTmbavc;Gifaxcdtfaz9ebbbbbb9W8::I;8dgd:39ebbbbbb9W;b:Iaz:G;8dBdbaxcefhxaDhOxekaz;8dhdkavc;GifaxcdtfadBdbkdnaxcb9imb9ebbbbbb;WZaOz:njjjbhzdndnaxceGTmbaxhoxekavaxcitfazavc;Gifaxcdtfydb:3:I85ibaxcufhoaz9ebbbbbb9W8::IhzkdnaxTmbaocefhraocdtavc;Giffc98fhdaocitavfc94fhoinaoaz9ebbbbbb9W8::Igsadydb:3:I85ibaocwfazadclfydb:3:I85ibadc94fhdaoc9Wfhoas9ebbbbbb9W8::Ihzarc9:fgrmbkkavaxcitfhHaxhdindndnaqaxadgi9RgAaqaA9iEgdcb9omb9ebbbbbbbbhzxekadcefgociGhrdndnadci9pmbcbhd9ebbbbbbbbhzxekcbhPcbaoc98G9Rhm9ebbbbbbbbhzcbhdinadc1:2:cjbf8RibaHadfgocKf8Rib:Iadcj:2:cjbf8Ribaoczf8Rib:Iadc;4:1:cjbf8Ribaocwf8Rib:Iadc;W:1:cjbf8Ribao8Rib:Iaz:G:G:G:GhzadcafhdamaPc98fgP9hmbkarTmecbaP9Rhdkadcithdinadc;W:1:cjbf8RibaHadf8Rib:Iaz:Ghzadcwfhdarcufgrmbkkavc:GefaAcitfaz85ibaHc94fhHaicufhdaicb9kmbkkdndndndndnalPleddblk9ebbbbbbbbhhdnaxce9imbaxhddnaxceGTmbavc:Gefaxcitfgdc94fgoao8Ribgzad8Ribgs:Ggg85ibadasazag:H:G85ibaxcufhdkaxceSmbadcdfhoadcitavc:Geffc9Wfhdinadad8Ribgsadcwfgr8RibggadczfgH8Ribg8J:Ggz:Gg8K85ibaHa8Jagaz:H:G85ibarazasa8K:H:G85ibadc9Wfhdaoc9:fgocd9kmbkaxceSmbaxcefhoaxcitavc:Geffc94fhdinadad8Ribgzadcwfgr8Ribgs:Ggg85ibarasazag:H:G85ibadc94fhdaocufgocd0mbkaxcefhoavc:Gefaxcitfhd9ebbbbbbbbhhinahad8Rib:Ghhadc94fhdaocufgocd0mbkkav8Ri:Gehza8Fmdaeaz85ibaeah85izaeav8Ri:Oe85iwxikdndnaxcb9omb9ebbbbbbbbhzxekdndnaxciGci9hmb9ebbbbbbbbhzaxhoxekaxcefciGhravc:Gefaxcitfhd9ebbbbbbbbhzaxhoinaocufhoazad8Rib:Ghzadc94fhdarcufgrmbkkaxci6mbaocefhraocitavc:Geffc9OfhdinazadcKf8Rib:Gadczf8Rib:Gadcwf8Rib:Gad8Rib:Ghzadc9Gfhdarc98fgrmbkkaeaz:Aaza8FE85ibxdkdndnaxcb9omb9ebbbbbbbbhzxekdndnaxciGci9hmb9ebbbbbbbbhzaxhoxekaxcefciGhravc:Gefaxcitfhd9ebbbbbbbbhzaxhoinaocufhoazad8Rib:Ghzadc94fhdarcufgrmbkkaxci6mbaocefhraocitavc:Geffc9OfhdinazadcKf8Rib:Gadczf8Rib:Gadcwf8Rib:Gad8Rib:Ghzadc9Gfhdarc98fgrmbkkaeaz:Aaza8FE85ibav8Ri:Geaz:Hhzcehddnaxce9imbaxciGhodnaxcufci6mbaxc;8FFFrGhHavc:Gefcafhdcbhrinazadc9Of8Rib:Gadc9Wf8Rib:Gadc94f8Rib:Gad8Rib:GhzadcafhdaHarclfgr9hmbkaoTmearcefhdkavc:Gefadcitfhdinazad8Rib:Ghzadcwfhdaocufgombkkaeaz:Aaza8FE85iwxekaeaz:A85ibaeah:A85izaeav8Ri:Oe:A85iwkavc:Wlf8Kjjjjba5crGk:ediiue98eu8Jjjjjbcz9Rgd8Kjjjjbdndnab:8gicFFFFrGglc;A:F:K;Ul0mbaeab:7gvav9e:d;i;j9T8W9F;KZ:I9ebbbbbbUJ:G9ebbbbbbU;d:Ggv9ebbb9q;7h;5:;:I:Gav9e9J9I8A9H:0z9r:::I:G85ibav;8dhlxekdnalcjjj;8r6mbaeabab:t:785ibcbhlxekadalalcL4c;Q9:fgocLt9R:::785iwadcwfadaocecbz:kjjjbhlad8Ribhvdnaicu9kmbaeav:A85ibcbal9Rhlxekaeav85ibkadczf8Kjjjjbalk;piiiue99e988Jjjjjbcz9Rge8Kjjjjbdndnab:8gdcFFFFrGgic;A:F:K;6i0mbJbbjZhlaicjjj;mi6meab:7z1jjjbhlxekdnaic;r:N;T:dl0mbdnaic;K:x;Bjl6mb9eKR9e9u;7hDn9eKR9e9u;7hD;aadcb9iEab:7:Gz1jjjb:mhlxdkab:7hvdnadcu9kmbav9eKR9e9u;7h;5Z:Gz:jjjjbhlxdk9eKR9e9u;7h;5Zav:Hz:jjjjbhlxekdnaic;v;J1:hl0mbdnaic;G;B:;:fl6mb9eKR9e9u;7hYn9eKR9e9u;7hY;aadcb9iEab:7:Gz1jjjbhlxdkdnadcu9kmb9e;sh8Zu98;zO;aab:7:Hz:jjjjbhlxdkab:79e;sh8Zu98;zO;a:Gz:jjjjbhlxekdnaicjjj;8r6mbabab:thlxekabaecwfz:ljjjbhiae8RiwhvdndndndnaiciGPlbedibkavz1jjjbhlxikav:Az:jjjjbhlxdkavz1jjjb:mhlxekavz:jjjjbhlkaeczf8Kjjjjbalk:Uebdndnaecjw9imbab9ebbbbbb;Gu:IhbdnaecFs9pmbaec:b94fhexdkab9ebbbbbb;Gu:IhbaecpLaecpL6Ec:c9Wfhexekaec:b949kmbab9ebbbbbb9Gi:Ihbdnaec:49W9nmbaec;jrfhexekab9ebbbbbb9Gi:Ihbaec;W9Oaec;W9O0EcMsfhekabaecFrf:T9c80:g:;:Ikk;mQdbcj:Gdk:WQebbbdbbbbbbbebbbibbblbbblbbbobbb:d;5:Ib9e9o9Ub;88PXb;r9x8Nb;D80;1b9I;B;ab88:z:vbc:qJb9J9r;:b:7;E:Rb:39H;fb869U8Kb;s9n9cb6o;GbD;Q8Ub3M;rb;R5;:b8P:X3b;O8::Nb;181:cb9e:78Ub:C;P:eb:08M9Wbc9:9Fb;w:r85b9t:d85b:C;085b:l9F:eby;5:9b;48F87b;EF:xbs:yvbH8V;Vbq9A:lb9T8F9Tb;p9:BbD;l8NbS9p:3b:E9MZbR;Q9Fb:68N91b;L;R;hb8997;Xb;385rbM9s:kb;79R;Qb8F:X9Fbw9D:nb8Wi9wb97;8Sb;W:R9Rba:8;pbB;0:Ab;J:P5b9E9H:rbwE;Mb:f:zWb:GC9Fb:nn9Obj;yFb8N79nboo8Xb;k9wXb;j:O7b97;I9Gb9R:m;abY;e9hb;n9N;dbD;O;Cb9z:dIb:l4;eb:M3:wb9e:V;DbY9x;rb:L8:vbvrFb8Z9:Zb;c8Y;Ob:y9p;Eb:7998Yb8M89;db8E9R;Vb:F;49Eb818F86bu;Y;kb;X:h5b98:qhbf8K98b;v9U;6b8WR93bX87Jb:1C;gb;dY:Db:T;e;cb8S9ncbxb9Db:g99Sb;JGRb:B;g:Ab8Z9Ibb:0;s98b:0:N:xb839v;vb;x8:;2b:JzKb9n4;8b9K:DIb9W;x:Rb9J98;4b96:W9xbLX;Nb;a69wb87;w;zb:N:eUb8K8J;lb;w:k93b9A9u8Jbb8F:5b;XqEbY;o;Fb:F8XFb9M8Efb:z9x9Hb:S;79hb9:u;ybgW:3b8Y;O:jb;M:;9Gb;V;e;nb2BDb9DZ;ubQ;E;xb9y87;Eb;E:BMb;sgyby:g;Ob;I9y9nb;g;k8Ybw;JQb;G99;lbL;a9qb;Z5:NbK;G9Bb8UA80b:dO9Ib:d9ieb;1:o9Bb:T:Wub8E;P;Yb9i9kJbz9N;tb:Q;D;yb:U9F9cbf9H;obqy:Kb;t:z:0bo:M;Yb9C93ub:J;c:db9H881b:k794b:V:m9Ab9V;x:9bR:M9Jb;0:;;lb:n:b;Vb8M;b9Nb9v;kTb;k;zBby:O;sb;c9H:nbO;j93bl8MCbOS:Bb;e9z;eb;i;f9eb9n:Y:rbbL;Zb;uJ:Tb8P6;Lbp;vzbb::;8b8EN;mb9W;o;UbA8:;1b;S;Xjb:Z;N;db;h;4yb:tvNb;bG8:b8UD:ZbkT;Zb1O:Cb:Ra97b8U:1:Fb9hM;cb978Y8Vbx9v9TbV:N:qb9R;N8Fb8X;l:wb95Q9kbc95;Ib;0;F:jb;ON:xb;I;M:eb:z8X:xb1;T9Rb9F9FBb:7pPb9i:A:0b9N:K2bGV9cb:n9D8Yb:FX:4b:8;LDb:n8X8Lb;3t85b8Wv3bmxeb0w9Ob8S;U9yb9h:Q:qbt;Ndb:9;w8Kb;399:Mb9U9iVb:FQ;Vb:oN:Mb:0:r;2b;r9t9rb;pq;Yba:y8Zb;109:b:Y9J9Ob;D8:9Fbn9Dib:f:jub9v9s8Pb839K;ab9T;yzb8Y9i8Yb9B9m91b9oG;ubT9u9UbkD;bbI;19PbC9M;vb8Nr:Db9Dl9qb:087;Bb;Q4;fb:h;5Lb69R99b58N:6b:w9P8Pb;g;m:Sb:TC9ub:q;Ifb1;z:jb8SV9qbl:K::b93rNb;Z8W9Wbb;88Nb;QG:Ob9M;c6b9K;G89b:x;D:db:JZ:xbJNpbm:g:mb8Xc;EbM85:Db;D9W:mbL:3;Nbw;F87bX838Rb9Cj:Gb9Aj:tbzHMbs;O;yb2j:Vb;BF0bU:qsb9zK4b9I:LXb9H;l:7b;h:j:5bzn:9b;s;Ylb6918Nb;R:2;2b;Bg:7bqC:Qb:j8M8Vb9K:d4bD878ZbPN8Ab9r86:Qb5:J;cb:V;T:Ub9C8MOb9T;c9nbR96:Cb;a9w:xbiZ:dbD;W;2b8Rn:mb9T8X:zb85:0rbxaXb;y;d9Bb;1M;eb;g:T0b9o;k:Lb:N83;nb;M:PBb:RMNb;D9c9ObY9J;Eb4:m;Vb9O:l9sb;8;B83b:U:H:Rb;FX8Xbb:U:Hbx;7;Ab9K9n9Mb;Tv:3b8PW8Wb9x9w:;b9hF86bf;5:5b91::;Zby:t;Fb:Rj8Wb9M:m;2bl;lXb;6gob;z;K5b89:Z:Kb9xE:pbB;nDb9o9c;PbA:::Kb8Z8J:1b;W:Q8Ab9pW:Ob;s;b:LbkZsb9B94;nb8J;54b97:llb:jLVb;g:M9tb9V9U;Ib;V;Rbb:B9k9yb;e;A:3b:Q9M:6b4;p;pb;rd5b:X;XRb:m:z;bb;d:T93b:g9i;Ab;39D:Gb;gj;0b:S;W8Vb;D;S:AbZ9C:8b;q;E9Tb:q;h8FbI;B:2b:J8L86bb:V:Ab:T9t:tb:29xlb8PR:0b0j9:b;Ar:Nb4:QPb979z:HbQOIb;C:3Rb;6;Lpb:j;B;:b:j::pb;K42bo:P;8b8:j9Wb:f9UXbp:hFby8:rb9H9N8ZbIK:gb9n:9;Qb:Z;N:Vb:p9T9Ub:v9N85b8X:;9Bb:e;x9ib8W;FQb;hRJb8L9H81b;j9W;ob8W;l:4b:;2pb:Kb:Ibv2;Kb9A;D:Gbh9V9hb9IO;sb:59C:eb9W9H6b9R9w;Gb:z9seb9q9v83b8E;v:3b8Z;X;ebA9U9Fb9D8W;Kb:f8U:Pb5:Y;db:H8YBbw:3:Kb;Q:X;ubQ;3hb:p9P;Kb8NF93bxijb:nnRb9p;n:Gba:L:zb:Z:I;tb8V9Dqb:0;59cbH;A;lb99::;qb:B;B;bb:RL:9b;k:I:bbwf9Cb8U9vLb8Nb9vbuC;Wb;Hr:gbCk9Kb:wc:nb:h::;Eb;ApIb9R8L:2b97:j80bv;Z;:b:5:;:Eb9Of9pb9kI:Ob9p;e9AbR;4:8b;x9A:yb;0;h:vbm9n:nba86:Mb:K9x9FbCZ:XbjU:vb;maebG;D:gb;j;E:2b:;9G;1b9nWHber9Rb:m:W:Sb:Y;a;qb9r9v9ib8E;7Pb:vV;db:Jo87b;an81bo;C97b;GT;mb9o8P;6b;w;k;ib;O;Zcb989K;Eb:B9K;yb;z::8Xb:K:x;db939y;ub9P;J;fb;W;AAb:68688bSKSb9v919Fb;s:9;1b9UM;gb:S8U9DbP9e;Tb38:9cb9H;e:hb8Pp;Pb;N;w;Zbg98;kb9V:r81bw;G;fbF;x:nb9Uf;Ib:Wp;gb:tw;bb989Dtb9R:T:Yb;n9U:Db8:V97b;gHfb;3;p:Pb8P7;Fb:1;j:6b:3b9rb;I:Ymbt:68Kb;L999Gbt;y:kbmX8Sb:bKxb9:9MNbe8PQb:F964bpp::b9wT;Vb;z9:Bb;S;zAb:l:6:5b;e:x;8b8X:O8Nb;X9U;dbN;fBb;y:O9wb:0:O:1b;p;mPbO:jRb9V9x80b8S9w:jb:z;o;Jb;wa:5b9R9E:Qb8:I:CbH9F;mbpk9kb;H;0;7b:o879Tb;I:g8Sb;P;u:eb;8:0:Pb;V;U;rb8U81;jb8V859HbUh9ebE;z;ib:b;8qb;79kfb8V3;yb9t:0:eb9o:z:mb9ug;mbI9v;Cb;a;g;wbkY:wb8A9W:4b9P:v9Kb8M9A9GbZ9s;UbuHsb;0:1Hb;8;l;1b80:8Rb80:8;Ub;O9D;mb;D9E9Gb9N:o:BbM8Z;Vb;jL:4b9H9y:Bb;H9x:8b9r:d;gb;y8:zb;DG9ibR3;Db:VK:Hbh8SSb9z;Z;xb;z96:yb:E9u;ab9p:g;6b9wo;8b;L95:Ub:jgBbU:Tgb9N:t;Cb9v;O:Qb:c8MUb;k;N:Bb9rm:Kb:z8Z:Xb:P;xPb9Pv9ibW:Y;Wbu1:Nb19m:xb;5;rBbhM:Zb97:c9kb:y;phbn:F;Cb;C9h9vb;Ht86b9N;R9cb;::D;Fb9E;u9Fb979N:Kb:6:S96b9v;2:Ib8R18Jbc:69vb9z9UwbhI:gb859h:db:j;J;Mb;L:E;ub6;7nbF9w;Pb3s;kb;f9z:kbN;68Rb;t;b;fbs;f;pb;B9A:Ub9h;f:gb:fJ9Ibh:g87b8S95Nbz9H:hbI9m97bj8S8AbJ:;Ob18M:qb9488:jb:O;e;Kb;L;B97b;e86;cb8M;0;Qb;39N:kbmM:;bW:J8Rb89:t:Xb:998kb:K9r;Cb8N;D9Jb9P;H;Db:ANYb:O8P:vb9O;oybD;T:0b9e:Fab9o:y;kb9W:c9Jb9:988Jbs:58Yb:N;1:obC9w;Nbh;Xwb:1:DIb9V9:9nb:LY9rb:1;5:Rb:c;F;wb:w;D9HbQBdb;e86:Fb:d:I:HbV;T9Tb85:n96b:c:4:Pb9R8Y9CbS8N9Bbb80;Tb;sb93b;8;09vbe9z9nb;GGjbbbbbbbbbbbbn;7h;5ZbbbbR9et8:bbbj:yS;488bbb9G9r;m9487bbbj:dE;W85bbbna8L96Ubbbjg:c;JBbbbb5;Z9P81bc:W:2dkxebbbdbbbn:Bbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,a=WebAssembly.instantiate(i(u),{}).then(function(p){t=p.instance,t.exports.__wasm_call_ctors()});function i(p){for(var M=new Uint8Array(p.length),y=0;y<p.length;++y){var g=p.charCodeAt(y);M[y]=g>96?g-97:g>64?g-39:g+4}for(var x=0,y=0;y<p.length;++y)M[x++]=M[y]<60?e[M[y]]:(M[y]-60)*64+M[++y];return M.buffer.slice(0,x)}function r(p){if(!p)throw new Error("Assertion failed")}function s(p){return new Uint8Array(p.buffer,p.byteOffset,p.byteLength)}function c(p,M,y,g,x,m,w,_,T,k){var f=t.exports.sbrk,v=f(M*16),S=p?f(p.byteLength):0,R=f(y.byteLength),P=f(m.byteLength),B=f(_.byteLength),Y=new Uint8Array(t.exports.memory.buffer);p&&Y.set(s(p),S),Y.set(s(y),R),Y.set(s(m),P),Y.set(s(_),B),t.exports.meshopt_generateTangents(v,S,M,R,g,x*4,P,w*4,B,T*4,k),Y=new Uint8Array(t.exports.memory.buffer);var Q=new Float32Array(Y.buffer,v,M*4).slice();return f(v-f(0)),Q}function h(p,M,y,g,x,m,w){var _=t.exports.sbrk,T=_(M*12),k=p?_(p.byteLength):0,f=_(y.byteLength),v=new Uint8Array(t.exports.memory.buffer);p&&v.set(s(p),k),v.set(s(y),f),t.exports.meshopt_generateNormals(T,k,M,f,g,x*4,m,w),v=new Uint8Array(t.exports.memory.buffer);var S=new Float32Array(v.buffer,T,M*3).slice();return _(T-_(0)),S}var l={Compatible:1,ZeroFallback:2};return{ready:a,supported:!0,generateTangents:function(p,M,y,g,x,m,w,_){r(p===null||p instanceof Uint32Array||p instanceof Int32Array||p instanceof Uint16Array||p instanceof Int16Array),r(p===null||p.length%3==0),r(M instanceof Float32Array),r(M.length%y==0),r(y>=3),r(g instanceof Float32Array),r(g.length%x==0),r(x>=3),r(m instanceof Float32Array),r(m.length%w==0),r(w>=2),r(M.length/y==g.length/x),r(M.length/y==m.length/w),r(p!==null||M.length/y%3==0);for(var T=0,k=0;k<(_?_.length:0);++k)r(_[k]in l),T|=l[_[k]];var f=M.length/y,v=p?p.length:f,S=p===null||p.BYTES_PER_ELEMENT==4?p:new Uint32Array(p);return c(S,v,M,f,y,g,x,m,w,T)},generateNormals:function(p,M,y,g,x){r(p===null||p instanceof Uint32Array||p instanceof Int32Array||p instanceof Uint16Array||p instanceof Int16Array),r(p===null||p.length%3==0),r(M instanceof Float32Array),r(M.length%y==0),r(y>=3),r(p!==null||M.length/y%3==0),r(g>=0&&g<=Math.PI),x=x||0;var m=M.length/y,w=p?p.length:m,_=p===null||p.BYTES_PER_ELEMENT==4?p:new Uint32Array(p);return h(_,w,M,m,y,g,x)}}})();var ja=u=>document.querySelector(u),gi=ja("canvas"),ta=new URLSearchParams(location.search),fe=ue,We=rt,To=u=>new fe(u.x,u.y,u.z),Ot=je.clamp,Nt=je.lerp,Bm=()=>new Promise(u=>requestAnimationFrame(u));function Io(u){if(console.error(u),window.issue=String(u),ja("#intro").hidden=!1,ja("#status").textContent="\u52A0\u8F7D\u4E2D\u65AD \xB7 "+String(u).slice(0,450),Ro=!0,!ja("#retry")){let e=document.createElement("button");e.id="retry",e.style.cssText="display:block;margin:20px auto;padding:10px 28px;background:#142025;color:#f2deb4;border:1px solid #af8e5f;touch-action:manipulation",e.textContent="\u91CD\u65B0\u52A0\u8F7D",e.onclick=()=>location.reload(),ja("#status").after(e)}}var Ro=!1,Zd={};async function jm(){let u=Jd();if(!navigator.gpu)throw Error("\u8BF7\u5728\u652F\u6301 WebGPU \u7684 Edge \u6216 Chrome \u4E2D\u901A\u8FC7\u672C\u5730\u542F\u52A8\u5668\u6216 HTTPS \u6253\u5F00");let e=await navigator.gpu.requestAdapter({powerPreference:"high-performance"}).catch(()=>null)||await navigator.gpu.requestAdapter();if(!e)throw Error("\u65E0\u6CD5\u4F7F\u7528 WebGPU\uFF0C\u8BF7\u6253\u5F00\u786C\u4EF6\u52A0\u901F\u6216\u6362\u7528\u652F\u6301 WebGPU \u7684\u6D4F\u89C8\u5668");let t=!e.features.has("texture-compression-bc")||!!navigator.userAgentData?.mobile||/Android|iPhone|iPad/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,a=await e.requestDevice({requiredFeatures:t?[]:["texture-compression-bc"]}),i=t?2048:4096,r=t?640:1280,s=t?360:720;a.onuncapturederror=n=>{Ro||Io(n.error.message)},a.lost.then(n=>{Ro||Io("\u56FE\u5F62\u8BBE\u5907\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u8BF7\u5173\u95ED\u5360\u7528\u663E\u5B58\u7684\u5E94\u7528\u540E\u91CD\u8BD5\u3002"+(n.message||""))});let c=a.queue,h=GPUBufferUsage,l=GPUTextureUsage,p=GPUShaderStage,M=[[13,18],[14,5,12,4]],y=t?512:2048,g=l.TEXTURE_BINDING|l.COPY_DST,x=M.map((n,o)=>a.createTexture({size:[y,y,n.length],format:t?o?"rgba8unorm":"rgba8unorm-srgb":o?"bc7-rgba-unorm":"bc1-rgba-unorm-srgb",mipLevelCount:t?10:12,usage:g})),m=new Map,w=0,_,T=new Promise(n=>{_=n}),k=Array.from({length:(navigator.deviceMemory||8)<=4?2:3},()=>Promise.resolve());async function f(n,o,b){let d=M.findIndex(X=>X.includes(n)),A=d<0?0:M[d].indexOf(n),I=o.fmt.endsWith("srgb")?"-srgb":"",[E,V]=await _l(b),O=Math.min(V.length,o.mips),te=d>=0?x[d]:a.createTexture({size:[E,E],format:"rgba8unorm"+I,mipLevelCount:O,usage:g});for(let X=0;X<O;X++,E>>=1)c.writeTexture({texture:te,mipLevel:X,origin:[0,0,A]},V[X],{bytesPerRow:E*4},[E,E]);return te.createView({dimension:"2d",baseArrayLayer:A,arrayLayerCount:1})}let v=zd(t,(n,o)=>{if(n==="lite.json"){_(JSON.parse(new TextDecoder().decode(o)).textures);return}if(m.has(n))return;let b=w++%k.length,d=k[b].then(async()=>f(+n,(await T)[+n],o));m.set(n,d),k[b]=d.catch(()=>{})});v.catch(()=>{});let S=gi.getContext("webgpu"),R=navigator.gpu.getPreferredCanvasFormat();S.configure({device:a,format:R,alphaMode:"opaque"});let P=(n,o,b)=>{let d=a.createBuffer({size:n,usage:o|h.COPY_DST});return b&&c.writeBuffer(d,0,b),d},B=(n,o,b,d=l.TEXTURE_BINDING|l.RENDER_ATTACHMENT)=>a.createTexture({size:[n,o],format:b,usage:d}),Y={magFilter:"linear",minFilter:"linear",mipmapFilter:"linear"},Q=a.createSampler({...Y,addressModeU:"repeat",addressModeV:"repeat",maxAnisotropy:8}),he=a.createSampler(Y),ee=a.createSampler({...Y,compare:"less-equal"}),$=(n,...o)=>a.createBindGroup({layout:n,entries:o.map((b,d)=>({binding:d,resource:b instanceof GPUBuffer?{buffer:b}:b instanceof GPUTexture?b.createView():b}))}),ge=(...n)=>a.createBindGroupLayout({entries:n.map((o,b)=>({binding:b,visibility:o==="vz"||o==="vf"?3:o[0]=="v"?p.VERTEX:o[0]=="c"?p.COMPUTE:o=="u"?3:p.FRAGMENT,...o=="u"||o=="cu"?{buffer:{type:"uniform"}}:o=="v"?{buffer:{type:"read-only-storage"}}:o=="s"||o=="d"?{sampler:{type:o=="s"?"filtering":"comparison"}}:o=="c"?{storageTexture:{access:"write-only",format:"rgba16float",viewDimension:"3d"}}:{texture:{sampleType:o.endsWith("z")?"depth":"float",viewDimension:o=="layers"?"2d-array":o=="3"||o=="c3"?"3d":o=="probes"?"cube-array":"2d"}}}))}),ie=ge("u","v","s","t","t","t","t","t","layers","layers"),J=ge("u","t","t","t","t"),ve=ge("u","t"),Pe=ge("z","d","t","3","s"),Te=ge("z","d","t","3","s","probes","t","u"),Qe=ge("t","z","v","vf"),oe=ge("u","s","t","vz","t","t","u","t","t","z","u","t","3","vz"),Oe=ge("cu","c","cz","cz","ct","ct","c3","cz"),Me=(...n)=>a.createPipelineLayout({bindGroupLayouts:n});async function Ge(n){for(let o=0;;o++)try{let b=await fetch(n,{cache:o?"reload":"default"});if(!b.ok)throw Error("\u8D44\u6E90 "+n+" "+b.status);return b}catch(b){if(o>=2)throw b;await new Promise(d=>setTimeout(d,450*2**o))}}let Dt=await Promise.all(["valley","light","post"].map(async n=>{let o=a.createShaderModule({code:await(await Ge(n+".wgsl?v=16")).text()}),d=(await o.getCompilationInfo?.()||{messages:[]}).messages.filter(A=>A.type==="error");if(d.length)throw Error(n+d.map(A=>A.lineNum+": "+A.message).join(`
`));return o})),[Rt,Be,mt]=Dt,Ce="rgba16float",ht="depth32float",Vn=[{arrayStride:20,attributes:["unorm16x4","snorm8x4","float16x2","unorm8x4"].map((n,o)=>({format:n,shaderLocation:o,offset:[0,8,12,16][o]}))},{stepMode:"instance",arrayStride:4,attributes:[{format:"uint32",offset:0,shaderLocation:4}]}],pe=(n,o,b=!1,d=!1,A=!1,I=!1,E=1)=>a.createRenderPipelineAsync({multisample:{count:E},layout:Me(...o),vertex:{module:Rt,entryPoint:n==="river"?"vsWater":"vs",constants:d||b||n==="flux"?{rigid:1}:{},buffers:Vn},fragment:{module:Rt,entryPoint:n,constants:n==="river"?{baseLevel:t?0:1}:b?{terrain:1}:A?{needles:1}:I?{stone23:1}:{},targets:n==="shade"?[]:[{format:n==="flux"?"rgba8unorm":Ce}]},depthStencil:{format:ht,depthWriteEnabled:!0,depthCompare:"less",depthBias:n==="shade"||n==="flux"?3:0,depthBiasSlopeScale:n==="shade"||n==="flux"?1.25:0}}),st=(n,...o)=>a.createRenderPipelineAsync({layout:Me(oe),vertex:{module:mt,entryPoint:"screen"},fragment:{module:mt,entryPoint:n,targets:o.map(b=>({format:b}))}}),Se=a.createShaderModule({code:`
 @group(0) @binding(0) var<uniform> vp:mat4x4f;
 @vertex fn check(@builtin(vertex_index) i:u32)->@builtin(position)vec4f{
  return vp*vec4f(select(29.69,51.96,(i&1u)>0u),-3.26,select(40.7,184.9,i>1u),1);
 }`}),qe=a.createRenderPipeline({layout:"auto",vertex:{module:Se,entryPoint:"check"},primitive:{topology:"triangle-strip"},depthStencil:{format:ht,depthWriteEnabled:!1,depthCompare:"less-equal"}}),[dt,gt,Jt,_t,Ne,nr,Kt,aa,xi,yi,Co,ts,ko,as,Po,No]=await Promise.all([pe("solid",[ie,J,Te]),pe("mirrored",[ie,J,Te],!1,!0),pe("mirrored",[ie,J,Te]),pe("flux",[ie,J]),pe("fs",[ie,J,Te]),pe("shade",[ie,J]),pe("river",[ie,ve,Pe,Qe]),st("bright",Ce),st("grade",R,Ce),st("transport",Ce,Ce),pe("solid",[ie,J,Te],!0),st("diffuseGlow",Ce),a.createComputePipelineAsync({layout:Me(Oe),compute:{module:Be,entryPoint:"lamps"}}),pe("solid",[ie,J,Te],!1,!0),pe("fs",[ie,J,Te],!1,!1,!0),pe("solid",[ie,J,Te],!1,!0,!1,!0)]),[Do,ns]=t?[gt,Jt]:await Promise.all([!0,!1].map(n=>pe("mirrored",[ie,J,Te],!1,n,!1,!1,4))),Fo=a.createRenderPipelineAsync({layout:Me(ie,J),vertex:{module:Rt,entryPoint:"vs",buffers:Vn},depthStencil:{format:ht,depthWriteEnabled:!0,depthCompare:"less",depthBias:3,depthBiasSlopeScale:1.25}}),ir=a.createRenderPipelineAsync({layout:Me(oe),vertex:{module:mt,entryPoint:"haloVs"},primitive:{topology:"triangle-strip"},fragment:{module:mt,entryPoint:"haloFs",targets:[{format:Ce,blend:{color:{srcFactor:"one",dstFactor:"one",operation:"add"},alpha:{srcFactor:"zero",dstFactor:"one",operation:"add"}}}]}}),Hn=a.createRenderPipelineAsync({layout:Me(oe),vertex:{module:mt,entryPoint:"rainVs"},primitive:{topology:"triangle-strip"},fragment:{module:mt,entryPoint:"rainFs",targets:[{format:R,blend:{color:{srcFactor:"src-alpha",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"zero",dstFactor:"one",operation:"add"}}},{format:Ce,writeMask:0}]}}),[is,Lo,vi]=await Promise.all([Fo,ir,Hn]),wt=await v,De=Zh(wt.json(t?"lite":"valley"),wt.take("placements",!1));t&&_(De.textures),window.assets=De,await mn.ready;let C=ja("#status"),U=wt.bytes;C.textContent="\u6B63\u5728\u8FD8\u539F\u5C71\u6797\u6750\u8D28";async function G(n,o){let b=0;await Promise.all(Array.from({length:6},async()=>{for(;b<n.length;)await o(n[b++])}))}let D=[],q=De.meshes,ae=Ws(wt.take("ground.bin",!1)),[ce,me]=await Promise.all(["pose","rig"].map(U));De.clips.push({name:"leap",duration:1.2,count:36},{name:"runJump",duration:1.2,count:36});let se=Ml(ae.buffer),be=Array.from({length:De.chunks},(n,o)=>wt.take((t?"l":"g")+o+".bin",!1)),_e=[];if(t){let n=wt.json("banner");for(let o of["v","i"]){let b=wt.take("banner"+o,!1);n[o]=[be.length,0,b.length],be.push(b)}q[59]=n}let Je=_l(wt.take("bronze",!1));Je.catch(()=>{});function Ye(n,o,b=!1){let{tx:d,layer:A,format:I,base:E}=_e[n],V=De.textures[n],O=0;for(let te=b?0:E;te<(b?E:V.mips);te++){let X=I.startsWith("rgba"),le=Math.max(X?1:4,V.w>>te),ne=Math.max(X?1:4,V.h>>te),xe=le*(X||I.startsWith("bc7")?4:2);c.writeTexture({texture:d,mipLevel:te,origin:[0,0,A]},o,{offset:O,bytesPerRow:xe},[le,ne]),O+=xe*ne/(X?1:4)}if(O!==o.byteLength)throw Error("\u7EB9\u7406\u5206\u7EA7\u5F02\u5E38 "+n);D[n]=d.createView({dimension:"2d",baseArrayLayer:A,arrayLayerCount:1,baseMipLevel:b?0:E})}await G(De.textures.map((n,o)=>n.size?o:-1).filter(n=>n>=0),async n=>{let o=De.textures[n],b=t&&m.has(String(n))?null:wt.take(String(n),!1),d=M.findIndex(O=>O.includes(n)),A=d<0?0:M[d].indexOf(n),I=o.fmt.endsWith("srgb")?"-srgb":"";if(t){D[n]=await(m.get(String(n))||f(n,o,b)),m.delete(String(n));return}let E=o.fmt==="RGBA32"?"rgba8unorm":o.fmt.startsWith("BC4")?"bc4-r-unorm":(o.fmt.startsWith("BC7")?"bc7-rgba-unorm":"bc1-rgba-unorm")+I,V=d>=0?x[d]:a.createTexture({size:[o.w,o.h],format:E,mipLevelCount:o.mips,usage:g});_e[n]={tx:V,layer:A,format:E,base:Math.max(0,Math.log2(o.w/512))},Ye(n,b)});let[ba,Mi]=await Je,rr=a.createTexture({size:[ba,ba],format:"rgba8unorm",mipLevelCount:Mi.length,usage:g});Mi.forEach((n,o)=>c.writeTexture({texture:rr,mipLevel:o},n,{bytesPerRow:(ba>>o)*4},[ba>>o,ba>>o])),C.textContent="\u8FD8\u539F\u5C71\u6797\u4E0E\u57CE\u9619",await Bm();let sr=De.scene.find(([n])=>q[n].name==="\u6EAA\u6D41 \xB7 \u9A6C\u53E3\u9C7C");if(sr){let[n,o,b]=sr;De.scene.push([n,o,b,...new We().makeTranslation(-1.31,.009,31.76).elements.slice(0,15)])}let pa=q.length-1,xt=[],kl=wt.json("guards"),Qd=n=>De.materials.push({kind:8,tint:{r:1,g:1,b:1},tx:[n,-1,-1,-1]})-1;for(let n of kl){n.raw=Qh(await U("guard"+n.role),n),n.mats=[];for(let[o,b,d]of n.textures){let A=await U(o),I=1+Math.log2(Math.max(b,d))|0,E=a.createTexture({size:[b,d],format:"rgba8unorm-srgb",mipLevelCount:I,usage:l.TEXTURE_BINDING|l.COPY_DST}),V=0;for(let O=0;O<I;O++)c.writeTexture({texture:E,mipLevel:O},A,{offset:V,bytesPerRow:b*4},[b,d]),V+=b*d*4,b=Math.max(1,b>>1),d=Math.max(1,d>>1);n.mats.push(Qd(D.push(E)-1))}}for(let[n,o,b]of[[3,-1.6,78],[3,1.6,85],[3,47,108],[3,-4,147],[4,0,104],[2,10,96],[2,9,152]]){let d=kl[n-2],A={role:n,x:(o-(n===2?2.91:0))*1.2,z:b*1.2,g:d,hp:n===4?528:n===2?112:145,pose:new Uint8Array(20*d.n),id:q.length,idx:De.scene.length};A.max=A.hp,xt.push(A);let I=(d.parts[0]+d.parts[1])*4;for(let E=0;E<d.n;E++)A.pose.set(d.raw.subarray(I+E*4,I+E*4+4),E*20+12);q.push({name:"\u5B88\u519B"+n,guard:A,count:d.n,parts:d.parts,lo:[-6,-6,-6],size:[12,12,12]}),De.scene.push([A.id,d.mats,0,...new We().elements.slice(0,15)])}let $d=q.length,or={name:"\u5288\u88C2\u6811\u6869",count:37,parts:[108],lo:[-.5,0,-.5],size:[1,1,1]};q.push(or);let gn=new Set,rs=new Set,Wn=[],ss=new Map;for(let[n,o]of De.scene.entries()){let b=q[o[0]];if(!/^(spruce1|tip39[01])$/.test(b.name))continue;let[d,A,I]=o.slice(-3);if(Math.abs(d)>88||I<5||I>223)continue;let E=Math.hypot(o[7],o[8],o[9])*b.size[1],V=d+"_"+I;ss.has(V)||ss.set(V,{p:new fe(d,A,I),height:E,parts:[]});let O=ss.get(V);O.height=Math.max(O.height,E),O.parts.push({i:n,m:b,mat:new We().fromArray([...o.slice(3),1])})}for(let n of ss.values())n.height<.74||n.height>7.6||(n.hp=n.max=n.height<1.7?1:n.height<3.75?2:4,n.stump=De.scene.length,n.age=-1,n.shake=0,n.diameter=Ot(n.height*.047,.069,.31),Wn.push(n),De.scene.push([$d,[20],0,...new We().makeTranslation(n.p.x,n.p.y,n.p.z).elements.slice(0,15)]));function ef(n,o){let b=new DataView(n.buffer),d=new Uint32Array(o.buffer),A=0,I=(E,V,O,te,X,le,ne,xe,N)=>{[V,O,te].forEach((z,j)=>b.setUint16(E*20+2*j,65535*Ot(z,0,1),!0)),[X,le,ne].forEach((z,j)=>b.setInt8(E*20+8+j,127*z)),new Uint16Array(n.buffer,E*20+12,2).set([jn.toHalfFloat(xe),jn.toHalfFloat(N)]),b.setUint32(E*20+16,4294967295)};for(let E=0;E<12;E++){let V=E*Math.PI/6,O=Math.cos(V),te=Math.sin(V),X=.88+.11*Math.sin(4.1*E);I(E,.5+.49*O,0,.5+.49*te,O,0,te,E/12,0),I(E+12,.5+.39*O,X,.5+.39*te,O,0,te,E/12,1),I(E+24,.5+.39*O,X,.5+.39*te,0,1,0,.5+.39*O,.5+.39*te);let le=(E+1)%12;d.set([E,E+12,le,le,E+12,le+12,36,le+24,E+24],A),A+=9}I(36,.5,.86,.5,0,1,0,.5,.5)}let Uo=0,qn=0;for(let n of q)n.vert=Uo,n.ind=qn,Uo+=n.count,qn+=n.parts.reduce((o,b)=>o+b,0);let[Pl,tf]=t?[{},null]:[wt.json("tiers"),U("tiers")];for(let[n,o]of Object.entries(Pl))q[n].tier=o,o.base=qn,qn+=o.n;let[Nl,af]=t?[{},null]:[wt.json("focus"),U("focus")],Oo=0;for(let[n,o]of Object.entries(Nl))q[n].focus=o,o.base=Oo,Oo+=o.n;delete q[59].tier,delete q[59].focus;let Dl=t?{}:wt.json("mirror"),nf=t?null:U("mirror");for(let[n,o]of Object.entries(Dl))q[n].reflected=o,o.base=qn,qn+=o.n;let Fl=P(Math.max(4,Oo*4),h.INDEX),cr=P(Uo*20,h.VERTEX),_i=P(qn*4,h.INDEX);for(let n of Object.values(Dl)){let o=new Uint8Array(n.n*4);mn.decodeIndexBuffer(o,n.n,4,nf.subarray(n.offset,n.offset+n.length)),c.writeBuffer(_i,n.base*4,o)}for(let n of Object.values(Pl)){let o=new Uint8Array(n.n*4);mn.decodeIndexBuffer(o,n.n,4,tf.subarray(n.offset,n.offset+n.length)),c.writeBuffer(_i,n.base*4,o)}for(let n of Object.values(Nl)){let o=new Uint8Array(n.n*4);mn.decodeIndexBuffer(o,n.n,4,af.subarray(n.offset,n.offset+n.length)),c.writeBuffer(Fl,n.base*4,o)}let Ll=Array.from({length:72},()=>new Ea);function rf(n,o,b){let d=new Uint16Array(o.buffer),A=new Uint32Array(b.buffer),I=new We().fromArray([...De.scene.find(ne=>ne[0]===q.indexOf(n)).slice(3),1]),E=new Float32Array(n.count*3),V=new Uint8Array(n.count),O=new fe;for(let ne=0;ne<n.count;ne++)O.set(n.lo[0]+n.size[0]*d[ne*10]/65535,n.lo[1],n.lo[2]+n.size[2]*d[ne*10+2]/65535).applyMatrix4(I),O.toArray(E,3*ne),V[ne]=Ot(Math.floor((O.z-40.8)/2),0,71);if(n.parts.length!==1)throw Error("\u6EAA\u6D41\u5206\u533A\u9700\u8981\u5355\u4E2A\u6750\u8D28");let te=Ll.map(ne=>({box:ne,n:0})),X=new Uint32Array(A.length);for(let ne=0;ne<A.length;ne+=3){let xe=te[V[A[ne]]];xe.n+=3;for(let N=ne;N<ne+3;N++)xe.box.expandByPoint(O.fromArray(E,A[N]*3))}let le=0;for(let ne of te)ne.box.expandByVector(new fe(.06,.52,.06)),ne.start=ne.next=le,le+=ne.n;for(let ne=0;ne<A.length;ne+=3){let xe=te[V[A[ne]]];X[xe.next++]=A[ne],X[xe.next++]=A[ne+1],X[xe.next++]=A[ne+2]}A.set(X),n.tiles=[te.filter(ne=>ne.n)]}let Ul=([n,o,b])=>be[n].subarray(o,o+b);function sf(n,o,b){let d=De.scene.filter(le=>q[le[0]]===n);if(d.length!==1||n.tier||n.focus||Math.max(...n.size)<23||b.byteLength<9e4)return;let A=new We().fromArray([...d[0].slice(3),1]),I=new Uint16Array(o.buffer),E=new Uint32Array(b.buffer),V=new Float32Array(n.count*3),O=new fe,te=new Int32Array(n.count);for(let le=0;le<n.count;le++)O.fromArray(I,10*le),O.set(n.lo[0]+n.size[0]*O.x/65535,n.lo[1]+n.size[1]*O.y/65535,n.lo[2]+n.size[2]*O.z/65535).applyMatrix4(A),O.toArray(V,le*3),te[le]=Math.floor(O.x/10)+Math.floor(O.z/10)*1024;let X=0;n.tiles=n.parts.map(le=>{let ne=new Map,xe=E.subarray(X,X+le);X+=le;for(let H=0;H<xe.length;H+=3){let K=te[xe[H]],L=ne.get(K);L||ne.set(K,L={key:K,n:0,box:new Ea}),L.n+=3;for(let W=H;W<H+3;W++)L.box.expandByPoint(O.fromArray(V,xe[W]*3))}let N=Array.from(ne.values()).sort((H,K)=>H.key-K.key),z=0;for(let H of N)H.box.expandByScalar(.023),H.start=H.next=z,z+=H.n;let j=new Uint32Array(z);for(let H=0;H<xe.length;H+=3){let K=ne.get(te[xe[H]]);j[K.next++]=xe[H],j[K.next++]=xe[H+1],j[K.next++]=xe[H+2]}return xe.set(j),N})}for(let n of q){n.refine&&(n.complete=n.parts,n.parts=n.refine[1]);let o=n.refine?.[0]??n.count,b=new Uint8Array(o*20),d=n.parts.reduce((I,E)=>I+E,0),A=new Uint8Array(d*4);n===or?ef(b,A):n.guard?A.set(n.guard.g.raw.subarray(0,A.length)):(mn.decodeVertexBuffer(b,o,20,Ul(n.v)),mn.decodeIndexBuffer(A,d,4,Ul(n.i))),(n.name==="Ravines46"||n.name.startsWith("Seated39_"))&&sf(n,b,A),n.name==="Creek"&&rf(n,b,A),c.writeBuffer(cr,20*n.vert,b),c.writeBuffer(_i,4*n.ind,A),t&&n.count>26e4&&await c.onSubmittedWorkDone()}be.length=0;let zo=Ws(wt.take("banks.bin",!1),8),Ol=q.find(n=>n.name==="Creek");if(zo.length!==Ol.count*16)throw Error("\u6EAA\u6D41\u6570\u636E\u4E0E\u7F51\u683C\u4E0D\u5339\u914D");let of=P(zo.length,h.STORAGE,zo),zl=()=>De.materials.map((n,o)=>{let b=n.tint,d=new Float32Array([b.r,b.g,b.b,o===33?6:o===21?5:n.name==="flagGold"?2:n.name==="flagJade"?3:n.name==="flagRed"?4:1,n.kind,+(n.tx[1]>=0),+(n.tx[3]>=0),o===76?Ol.vert:n.glow||0]);return o===76?$(ve,P(32,h.UNIFORM,d),D[n.tx[0]]):$(J,P(32,h.UNIFORM,d),...n.tx.map((A,I)=>I===2&&n.kind===20?rr:D[A]||D[0]))}),os=zl(),Bo=new Map,ma=new Float32Array((De.scene.length+1)*28);function wi(n,o,b){let d=new Ue().getNormalMatrix(o).elements,A=o.clone().multiply(new We().makeTranslation(...b.lo)).scale(new fe(...b.size));ma.set(A.elements,n*28);for(let I=0;I<3;I++)ma.set(d.slice(I*3,I*3+3),n*28+16+I*4)}let cs=De.scene.length;De.scene.push([pa,[De.clips[0].material],0,...new We().elements.slice(0,15)]);for(let n=0;n<De.scene.length;n++){let[o,b,d,...A]=De.scene[n],I=q[o],E=o+"/"+b,V=Bo.get(E);V||(V={m:I,id:o,mats:b,ids:[],isWater:b[0]==76},Bo.set(E,V));let O=new We().fromArray([...A,1]);wi(n,O,I);let te=new Qi(new fe(...I.lo).addScaledVector(new fe(...I.size),.5),Math.hypot(...I.size)*.5).applyMatrix4(O),X=new Ea(new fe(...I.lo),new fe(...I.lo).add(new fe(...I.size))).applyMatrix4(O).expandByScalar(.67),le=(I.tier?.error||0)*O.getMaxScaleOnAxis();/榫门|铜铰箱盖/.test(I.name)&&(X.expandByScalar(1.7),te.radius+=1.7),I===or&&(X.expandByScalar(.6),te.radius+=.6),b[0]===1&&(X.expandByScalar(4),te.radius+=4),V.ids.push({i:n,sphere:te,box:X,mirrorError:(I.reflected?.error||0)*O.getMaxScaleOnAxis(),error:le,focusError:(I.focus?.error||0)*O.getMaxScaleOnAxis(),lod:!1,max:d==9?36:d==12?62:d==13?76:450})}let Ta=[...Bo.values()];for(let n of Ta){let o=new Map;for(let d of n.ids){let A=d.sphere.center,I=n.ids.length<36?0:Math.floor(A.x/14)*1e4+Math.floor(A.z/14),E=o.get(I);E||(E={bounds:new Ea,objs:[]},o.set(I,E)),E.objs.push(d),E.bounds.union(d.box)}n.batches=Array.from(o.values());for(let d of n.batches){d.reach=new Ea,d.limit=0;for(let A of d.objs)d.reach.expandByPoint(A.sphere.center),d.limit=Math.max(d.limit,A.max);d.reach.expandByScalar(Math.max(...d.objs.map(A=>A.sphere.radius)))}n.rock=n.mats.every(d=>De.materials[d]?.kind===23),n.terrain=n.mats.length===1&&De.materials[n.mats[0]]?.kind===1,n.masked=n.mats.some(d=>[2,10,34].includes(De.materials[d]?.kind));let b=/劈裂树桩|spruce1|tip39|榫门|铜铰箱盖/.test(n.m.name)||!!n.m.guard||n.id===pa;if(n.live=n.mats.map(d=>d===33||b||[2,24,35,14,51,10,47,8].includes(De.materials[d]?.kind)),n.dynamic=n.live.some(Boolean),n.fixed=n.live.includes(!1),!n.dynamic&&!n.terrain&&!n.isWater&&!n.mats.some(d=>De.materials[d]?.kind===16))for(let d of n.ids)d.tight=d.box.clone().expandByScalar(-.63)}Ta.sort((n,o)=>Number(n.masked)-Number(o.masked)||Number(n.terrain)-Number(o.terrain)||Number(o.dynamic)-Number(n.dynamic)||Number(n.rock)-Number(o.rock)||n.mats[0]-o.mats[0]);let cf=Ta.filter(n=>n.dynamic),lf=Ta.filter(n=>n.fixed),hf=Ta.filter(n=>n.isWater);for(let n of Ta){n.spruce=n.m.name==="spruce1";for(let o of n.batches)for(let b of o.objs){let d=b.sphere.center,A=b.sphere.radius;b.minX=d.x-A,b.maxX=d.x+A,b.minZ=d.z-A,b.maxZ=d.z+A}}let Si=P(ma.byteLength,h.STORAGE,ma),Ai=a.createTexture({size:[160,48,384],format:Ce,dimension:"3d",usage:l.TEXTURE_BINDING|l.STORAGE_BINDING|l.COPY_SRC}),Xn=[0,1,2,3,4].map(()=>P(2160,h.UNIFORM)),Bl=n=>Xn.map(o=>$(ie,o,Si,Q,D[6],D[2],D[10],D[1],D[16],...x.map(b=>b.createView({dimension:"2d-array",baseMipLevel:n})))),jo=Bl(t?0:2),Go=B(2048,2048,ht),jl=new We().set(1/128,0,0,0,0,0,1/128,-110/128,0,-1/160,0,.75,0,0,0,1),ls=new We,Vo=!1,xn=0,Ho=B(i,i,ht,l.RENDER_ATTACHMENT|l.COPY_SRC|l.TEXTURE_BINDING),Jn=B(i,i,ht,l.TEXTURE_BINDING|l.RENDER_ATTACHMENT|l.COPY_DST),Gl=n=>a.createTexture({size:[r,s],mipLevelCount:n,format:Ce,usage:l.RENDER_ATTACHMENT|l.TEXTURE_BINDING}),lr=t?Gl(4):a.createTexture({size:[640,360],mipLevelCount:3,format:Ce,usage:l.RENDER_ATTACHMENT|l.TEXTURE_BINDING}),Wo=Gl(4),Vl=B(r,s,ht),yn=B(2,2,Ce),Hl=n=>a.createTexture({size:[640,360],sampleCount:4,format:n,usage:l.RENDER_ATTACHMENT}),df=t?null:Hl(Ce),ff=t?Vl:Hl(ht),Wl=a.createShaderModule({code:`
 @group(0) @binding(0) var s:sampler;
 @group(0) @binding(1) var img:texture_2d<f32>;
 @vertex fn quad(@builtin(vertex_index) i:u32)->@builtin(position) vec4f{
   return vec4f(vec2f(f32((i<<1u)&2u),f32(i&2u))*2.-1.,0.,1.);
 }
 @fragment fn box(@builtin(position) p:vec4f)->@location(0) vec4f{
   return textureSampleLevel(img,s,p.xy*2./vec2f(textureDimensions(img)),0.);
 }`}),ql=await a.createRenderPipelineAsync({layout:"auto",vertex:{module:Wl,entryPoint:"quad"},fragment:{module:Wl,entryPoint:"box",targets:[{format:Ce}]}}),uf=[null,null,lr,Wo].map(n=>{if(!n)return null;let o=Array.from({length:n.mipLevelCount},(b,d)=>n.createView({baseMipLevel:d,mipLevelCount:1}));return o.slice(1).map((b,d)=>({view:b,source:$(ql.getBindGroupLayout(0),he,o[d])}))});function Xl(n,o){Ui(n,o);for(let{view:b,source:d}of uf[o]){let A=n.beginRenderPass({colorAttachments:[{view:b,loadOp:"clear",clearValue:[0,0,0,1],storeOp:"store"}]});A.setPipeline(ql),A.setBindGroup(0,d),A.draw(3),A.end()}}let Jl=B(i,i,"rgba8unorm"),Kl=B(512,512,"rg8unorm",l.TEXTURE_BINDING|l.COPY_DST),hr=new Uint8Array(512*512*2);for(let n of Ta)if(/^(fir\d|maple|spruce1|tip391)/.test(n.m.name))for(let o of n.ids){let b=o.sphere.center,d=o.box;if(d.max.y-d.min.y-1.34-(/spruce1|tip39/.test(n.m.name)?6:0)<2)continue;let I=Math.max(2,Math.min(16,(d.max.x-d.min.x+d.max.z-d.min.z-2.68-(/spruce1|tip39/.test(n.m.name)?12:0))*.56)),E=256+b.x*2,V=256-(b.z-110)*2;for(let O=Math.max(0,Math.floor(V-I));O<=Math.min(511,V+I);O++)for(let te=Math.max(0,Math.floor(E-I));te<=Math.min(511,E+I);te++){let X=2*(O*512+te),le=Math.max(0,1-((te-E)**2+(O-V)**2)/(I*I));hr[X]=Math.min(255,hr[X]+le*le*185),le>0&&(hr[X+1]=Math.max(hr[X+1],Math.min(255,(d.max.y+8)*4)))}}c.writeTexture({texture:Kl},hr,{bytesPerRow:1024},[512,512]);let Yl=a.createTexture({size:[128,32,64],dimension:"3d",format:Ce,usage:l.COPY_DST|l.TEXTURE_BINDING}),qo=$(Oe,Xn[0],Ai,Go,Jn,Jl,Kl,Yl,Ho),bf=t?null:a.createComputePipelineAsync({layout:Me(Oe),compute:{module:Be,entryPoint:"relay"}}),pf=await a.createComputePipelineAsync({layout:Me(Oe),compute:{module:Be,entryPoint:"nearField",constants:{taps:t?24:64}}}),Zl=await bf,hs=new Uint32Array(512);De.lamps.filter(n=>n.w>0).forEach(({x:n,z:o},b)=>{for(let d=0;d<64;d++){let A=1<<(b&31),I=4*d+(b>>5);Math.abs(n-(d*4-126))<6.13&&(hs[I]|=A),Math.abs(o-(d*4-14))<6.13&&(hs[256+I]|=A)}});let Ql=P(hs.byteLength,h.UNIFORM,hs),$l=a.createTexture({size:[256,256,18],mipLevelCount:9,format:"rgba16float",usage:l.COPY_DST|l.TEXTURE_BINDING}),Xo=B(128,128,"rg16float",l.COPY_DST|l.TEXTURE_BINDING);{let n=$h(wt.take("transport.bin",!1)),o=0;for(let b=0;b<3;b++)for(let d=0;d<=8;d++){let A=256>>d;c.writeTexture({texture:$l,mipLevel:d,origin:[0,0,6*b]},n,{offset:o,bytesPerRow:8*A,rowsPerImage:A},[A,A,6]),o+=48*A*A}if(n.length!==o+65536)throw Error("\u53CD\u5C04\u63A2\u9488\u4E0D\u5B8C\u6574");c.writeTexture({texture:Xo},n,{offset:o,bytesPerRow:512},[128,128])}let eh=$l.createView({dimension:"cube-array"}),mf=$(Pe,Jn,ee,lr,Ai,he),th=$(Te,Jn,ee,Wo,Ai,he,eh,Xo,Ql),gf=$(Te,Jn,ee,yn,Ai,he,eh,Xo,Ql),ah=Ws(wt.take("field.bin",!1),1,!1),xf=Ml(ah.buffer),en=(n,o)=>{let b=Math.floor((n-29)/.09375),d=Math.floor((o-40.8)/.09375);return b>=0&&b<256&&d>=0&&d<1536&&xf[(d*256+b)*4+3]>.008},dr=await Kd(a,ah,await(await Ge("surge.wgsl?v=16")).text(),he),nh,ds,Ga,vn,fs,us,bs,ih,ps,ms,Jo,gs,rh,sh,It=0,oh=P(64,h.UNIFORM),ch=P(64,h.UNIFORM),lh=new We,ot,it,Ra=new Qr(62,16/9,.08,420),xs=new er(-41,41,41,-41,.1,212);Ra.coordinateSystem=xs.coordinateSystem=Aa;let yf=new We().makeScale(1,1,-1);function Ko(){let n=Math.max(1,innerWidth)/Math.max(1,innerHeight),o=t?Math.max(8,Math.min(1080,Math.round(innerHeight*Ot(devicePixelRatio||1,2.15,3)),Math.round(2260/n))):Number(ja("#res").value),b=ta.has("test")&&!t?2560:Math.min(a.limits.maxTextureDimension2D,Math.max(8,Math.round(o*n)));if(Ga&&ot===b&&it===o)return;if(ot=gi.width=b,it=gi.height=o,Ra.aspect=ot/it,Ra.updateProjectionMatrix(),xs.updateProjectionMatrix(),Ga)for(let A of[Ga,vn,fs,us,bs,ps,ms,ds,...gs])A.destroy();Ga=B(ot,it,Ce,l.TEXTURE_BINDING|l.RENDER_ATTACHMENT|l.COPY_SRC),vn=B(ot,it,ht,l.TEXTURE_BINDING|l.RENDER_ATTACHMENT|l.COPY_SRC),fs=B(ot,it,Ce,l.TEXTURE_BINDING|l.COPY_DST),us=B(ot>>3,it>>3,Ce),bs=B(ot>>2,it>>2,Ce),gs=[B(ot,it,Ce),B(ot,it,Ce)],ds=B(ot,it,ht,l.TEXTURE_BINDING|l.COPY_DST),nh=dr.height.map(A=>$(Qe,fs,ds,of,A)),ps=B(Math.ceil(ot/3),Math.ceil(it/3),Ce),ms=B(Math.ceil(ot/3),Math.ceil(it/3),Ce);let d=(A,I,E,V)=>$(oe,Xn[0],he,Ga,vn,A,I,oh,E,V,Jn,ch,D[163],Ai,Go);Jo=d(yn,yn,yn,yn),ih=d(us,yn,yn,yn),sh=gs.map(A=>d(bs,A,ps,ms)),It=0}let hh;Ko(),window.onresize=()=>{clearTimeout(hh),hh=setTimeout(Ko,t?135:40)},t&&window.visualViewport?.addEventListener("resize",window.onresize),ja("#res").onchange=Ko;let dh=[0,1,2,3,4].map(()=>P(ma.length*4/28*2+64,h.VERTEX)),fr=new Uint32Array(De.scene.length*2+16),tn=new pi,Mn=100,F=new fe(0,0,10.81),Re=new fe,Ht=new fe,ur=new fe,yt=new fe,ys=De.lamps.filter(n=>n.w>0).map(n=>Object.assign(To(n),{power:n.w})),_n=Array.from({length:6},()=>new Float32Array([0,0,-5,0])),wn=[],Kn=0,br=0,Yo=new Float32Array([0,0,-5,0]);function fh(n){let o=Fs.foot(n).setY(0).clampLength(0,.402).applyAxisAngle(new fe(0,1,0),St);return o.lengthSq()<.003&&o.set((n?1:-1)*.124,0,0),o}function vs(n){if(xn<.09||F.y<-3.29||F.y-ct(F.x,F.z)>.205)return;let o=fh(Mh%2);_n[Kn].set([F.x+o.x,F.z+o.z,Ve,-n]),Kn=(Kn+1)%_n.length}function Sn(n,o,b,d="strike",A=0){en(n,o)&&(wn.length>=12&&wn.shift(),wn.push({x:n,z:o,power:b,type:d,start:Ve+A,axis:d==="strike"?At:St}),dr.add(n,o,b),_n[Kn].set([n,o,Ve,b]),Kn=(Kn+1)%_n.length)}let oa=0,Yn=.292,pr=7.1,St=0,Zn=14.25,Ct=0,Ms=1,Gm=!1,Wt=-1,Ve=0,Vm=0,ca=0,Ae=0,zt=0,Bt=0,uh=0,Ei=4,Fe=9,re=0,Ti=0,et=0,ft=new Set,vf=null,ga=new fe,Hm=0;function ct(n,o){let b=Ot(n*4+440,0,879.99),d=Ot(o*4+100,0,1159.99),A=(b|0)+881*(d|0);return b%=1,d%=1,Nt(Nt(se[A],se[A+1],b),Nt(se[A+881],se[A+882],b),d)}let Mf=wt.json("colliders"),_s=new Map,Qn=[],Zo=[],_f=(n,o)=>Math.floor(n/5)+64*Math.floor(o/5);De.boxes.forEach((n,o)=>{let[b,d,A,I,E,V]=n,O=Mf[o];if(/^榫门/.test(O)||E<.46||I*V<.09||O==="\u53F0\u57FA"||/关外新阶/.test(O))return;let te=/^(fir|maple|shelf|moss|worn|outcrop|叠石|岩根)/.test(O),X={x:b,z:A,bottom:d-E*.5,top:d+E*.5,rx:I*.48,rz:V*.48,round:te};for(let le=Math.floor((b-I/2-.5)/5);le<=Math.floor((b+I/2+.5)/5);le++)for(let ne=Math.floor((A-V/2-.5)/5);ne<=Math.floor((A+V/2+.5)/5);ne++){let xe=le+ne*64;_s.has(xe)||_s.set(xe,[]),_s.get(xe).push(X)}});function $n(n,o,b,d=.225,A=!1){for(let I of _s.get(_f(n,o))||[]){if(A?I.top<=b||I.bottom>=b:I.top<=b+.445||I.bottom>=b+1.85)continue;let E=Math.abs(n-I.x),V=Math.abs(o-I.z);if(!(E>=I.rx+d||V>=I.rz+d)&&!(!I.round&&E>I.rx&&V>I.rz&&(E-I.rx)**2+(V-I.rz)**2>d*d)&&!(I.round&&(E/(I.rx+d))**2+(V/(I.rz+d))**2>1))return!0}return Qn.some(I=>xh(I,n,o,b,I.f,d))}function ei(n,o,b=F.y){let d=ct(n,o);return Math.abs(n)>88||o<5||o>223||d-b>.59||$n(n,o,b)}function na(n,o){let b=Math.ceil(Math.hypot(n.x-o.x,n.z-o.z)/.28);for(let d=1;d<b;d++){let A=d/b,I=Nt(n.x,o.x,A),E=Nt(n.z,o.z,A),V=Nt(n.y,o.y,A)+1;if(ct(I,E)>V||$n(I,E,V,.032,!0))return!0}return!1}function mr(n,o){let b=Math.max(1,Math.ceil(Math.hypot(n,o)/.16));n/=b,o/=b;for(let d=0;d<b;d++){if(!ei(F.x+n,F.z+o)){F.x+=n,F.z+=o;continue}ei(F.x+n,F.z)||(F.x+=n),ei(F.x,F.z+o)||(F.z+=o)}}let Qo=!1,bh=0,gr=0;function wf(n,o){for(let b=5;b<7;b++)if(Math.abs(n-xt[b].x)<1.7&&Math.abs(o-xt[b].z)<2.12)return 3.228;return-100}let $o=new fe,xr=!1;function ph(){if(!(Bt>.03)){if(!$n(F.x,F.z,F.y)){$o.copy(F),xr=!0;return}for(let n=1;n<=21;n++)for(let o=0;o<16;o++){let b=o*2.39996,d=F.x+Math.cos(b)*n*.11,A=F.z+Math.sin(b)*n*.11,I=ct(d,A);if(Math.abs(I-F.y)<.68&&!ei(d,A,I)){F.set(d,I+.036,A),$o.copy(F),xr=!0;return}}xr&&F.copy($o)}}let yr=[[-4,24],[-49,77],[52,82],[4,99],[-9,147]].map(([n,o])=>new fe(n*1.2,ct(n*1.2,o*1.2),o*1.2)),ec=[[0,180],[60,133]].map(([n,o])=>new fe(n*1.2,ct(n*1.2,o*1.2),o*1.2)),vr=new Set,Va=120,An=0,ti=0,xa=!1,Ia=0,Ha=9,Ri=!1,Ii=[],En=[],Ca=new Float32Array(12),mh={7:1.05,9:4.8,10:1.55,11:5},Wm=[],tc=!1,Mr=-1,ac=De.scene.map((n,o)=>({o:n,i:o,name:q[n[0]].name})).filter(n=>["\u69AB\u95E8\u5DE6","\u69AB\u95E8\u53F3","\u94DC\u94F0\u7BB1\u76D6"].includes(n.name));for(let n of ac)n.mat=new We().fromArray([...n.o.slice(3),1]),n.p=new fe().setFromMatrixPosition(n.mat),n.sign=n.name==="\u69AB\u95E8\u5DE6"?-1:1,n.name==="\u94DC\u94F0\u7BB1\u76D6"&&Zo.push({...n,index:yr.findIndex(o=>Math.abs(o.x-n.p.x)<.1&&Math.abs(o.z-n.p.z)<1),f:0});for(let n of ac.filter(o=>o.sign<0)){let o=ac.find(b=>b.name==="\u69AB\u95E8\u53F3"&&b.p.distanceTo(n.p)<3);Qn.push({p:n.p.clone().lerp(o.p,.5),open:!1,f:0,pair:[n,o],name:n.p.x<0?"\u897F\u5761\u9A7F\u820D":n.p.x>40?"\u4E1C\u6EAA\u5BA2\u820D":"\u677E\u5CAD\u8D26\u623F"})}function gh(n,o){return n.sign*je.smoothstep(o,0,1)*1.815}function xh(n,o,b,d,A,I){if(Math.abs(o-n.p.x)>3||Math.abs(b-n.p.z)>3||d>n.p.y+3||d+1.7<n.p.y)return!1;for(let E of n.pair){let V=gh(E,A),O=E.mat.elements,te=o-E.p.x,X=b-E.p.z,le=-E.sign*(O[0]*Math.cos(V)-O[8]*Math.sin(V))/1.2,ne=-E.sign*(O[2]*Math.cos(V)-O[10]*Math.sin(V))/1.2,xe=Ot(te*le+X*ne,0,1.36);if((te-xe*le)**2+(X-xe*ne)**2<(I+.105)**2)return!0}return!1}function yh(n,o){wi(n.i,n.mat.clone().multiply(o),q[n.o[0]]),c.writeBuffer(Si,n.i*112,ma,n.i*28,28)}function vh(n,o=!1){for(let b of Qn){o&&(b.open=!1);let d=o?0:Ot(b.f+(b.open?1:-1)*n*1.35,0,1);if(!(!o&&(b.f===d||xh(b,F.x,F.z,F.y,d,.227)))){b.f=d;for(let A of b.pair)yh(A,new We().makeRotationY(gh(A,d)))}}for(let b of Zo)!o&&(!vr.has(b.index)||b.f===1)||(b.f=o?0:Math.min(1,b.f+n*1.7),yh(b,new We().makeRotationX(je.smoothstep(b.f,0,1)*1.82)))}let ut=(n,o=1,b=1,d=0)=>{u.play(n,o,b,d),ta.has("test")&&window.sfx&&window.sfx.push([window.index,n,o,b,d])},ws=0,Wa=0,Yt=-1,Ss=0,Mh=0;function As(){ft.clear(),Mr=-1,vf=null,ga.set(0,0,0),Wa=0,Ri=!1}let kt=new So,Es=[233,219],Ts=F.clone(),_r=F.clone(),nc=[0,1].map(()=>({ranges:new Float32Array(25),seen:!1,stamp:-1}));function Sf(n,o,b){let{x:d,z:A}=n.pos;for(let I=0;I<=24;I++){let E=b+.488692*(I/12-1),V=Math.sin(E),O=Math.cos(E),te=n.pos.y+1,X=(ct(d+24*V,A+24*O)+1-te)/24,le=.6;for(;le<24;le+=.32){let ne=d+V*le,xe=A+O*le,N=te+X*le;if(ct(ne,xe)>N||$n(ne,xe,N,.032,!0))break}o.ranges[I]=Math.min(le,24)}o.stamp=Ve}let an=0,ic=!1,wr="",rc=0,Rs=0,Tn=0,Ci=!1,ai=0,_h=0,la={god:!1,instant:!1,freeze:!1,calm:!1,noFX:!1,monitor:!1},ni=0,wh=0,Is=0,vt=Xd({hero:F,guards:xt,ground:ct,chests:yr,exits:ec,loot:vr,play:ut,clear:As,climate:kt,cmd:Cs,get:()=>({gm:la,res:ot+" \xD7 "+it,fps:wh,yaw:oa,hp:Va,charge:Rn,cool:Ca,lock:et,action:re,elapsed:ti,finish:xa,observer:an,won:ic,ending:wr,metres:rc,peak:Rs,alarm:Tn,seen:Ci,faces:Es,notice:An,text:qa("msg").textContent,near:Yt,hold:Wa,door:Qn.find(n=>n.p.distanceTo(F)<2.7),stick:ga,airborne:xt.some(n=>n.hp>0&&n.lift>0),project(n,o,b){let d=new fe(n,o,b).applyMatrix4(Ma);return d.z>0&&d.z<1?{x:(d.x+1)*.5,y:(1-d.y)*.5}:null}})});function Cs(n,o){switch(n){case"debug":if(o==="reset")for(let b in la)la[b]=!1;else Object.prototype.hasOwnProperty.call(la,o)&&(la[o]=!la[o],la.instant&&Ca.fill(0),la.freeze&&(En.length=0));break;case"note":ha(o);break;case"reset":Sr(-1);break;case"exit":if(vt.page==="hall"){ha("\u5173\u95ED\u6D4F\u89C8\u5668\u6807\u7B7E\u9875\u5373\u53EF\u9000\u51FA");return}case"hall":Sr(-1),kt.reset(10.8,0,.086,.48),St=183*Math.PI/180,vt.open("hall");break;case"start":vt.open(""),_h=Math.atan2(Math.sin(St),Math.cos(St)),ai=.36;break;case"spin":St=o==null?183*Math.PI/180:St+o;break;case"observe":an=o,It=0,As();break;case"move":ga.set(o[0],0,o[1]);break;case"pan":oa+=o[0]*.184*Math.PI/180,Yn=Ot(Yn+o[1]*.147*Math.PI/180,-78*Math.PI/180,56*Math.PI/180),Wt=-1;break;case"zoom":pr=Ot(pr+o*.0048,2.06,8.4),Wt=-1;break;case"sword":Mr=o?Ve:-1;break;case"act":Rr(o);break;case"use":o?(Ri=!0,ft.add("KeyE")):ft.delete("KeyE");break;case"recover":F.copy(Ts),Bt=uh=gr=0,et=0,Ae=0,ph(),_r.copy(F),ha("\u5DF2\u8FD4\u56DE\u5B89\u5168\u4F4D\u7F6E");break}}function Af(n){rc+=Math.hypot(F.x-_r.x,F.z-_r.z),_r.copy(F),!Bt&&xr&&Ts.distanceTo(F)>4.2&&!$n(F.x,F.z,F.y,.51)&&Ts.copy(F),vt.record(),Ci=!1;for(let o=0;o<2;o++){Es[o]=o?219+56*Math.sin(ti*.51+2):233+52*Math.sin(ti*.57);let b=xt[o+5],d=nc[o],A=F.x-b.x,I=F.z-b.z,E=Es[o]*Math.PI/180;d.seen=b.hp>0&&A*A+I*I<576&&Math.cos(Math.atan2(A,I)-E)>.88295&&!na(b.pos,F),d.seen&&(Ci=!0),b.hp>0&&A*A+I*I<1600&&(Ve-d.stamp>.055||Ve<d.stamp)&&Sf(b,d,E)}if(Tn=Ot(Tn+n*(Ci?23:-15),0,100),Rs=Math.max(Rs,Tn),Tn>=100){Tn=41,ha("\u54E8\u5854\u793A\u8B66");for(let o of xt)o.role!==2&&o.hp>0&&o.pos.distanceTo(F)<24&&(o.memory=4,o.last.copy(F))}}function Ef(n){let o=Qn.find(E=>E.p.distanceTo(F)<2.7),b=yr.findIndex((E,V)=>!vr.has(V)&&E.distanceTo(F)<2.65),d=ec.findIndex(E=>E.distanceTo(F)<2.94);if(d>=0&&(b=5+d),(Yt!==b||Ha<.14||et||Bt>0)&&(Wa=0),Yt=b,o)return Ri&&(o.open=!o.open,ut(8,.75,o.open?.87:.74)),"E\u3000"+(o.open?"\u5173\u95E8":"\u5F00\u95E8")+"\u3000\xB7\u3000"+o.name;if(Yt<0||xa)return"";let A=vt.reason(Yt);if(A)return A;let I=vt.names[Yt];if(ft.has("KeyE")&&!et&&!Bt&&Ha>=.14?Wa+=n/(Yt===5?4:Yt===6?2:Yt===3?1.38:.83):Wa=0,Wa>=1){if(Wa=0,ut(8,1),Yt<5){ha(vt.take(Yt)),Va=Math.min(120,Va+25);let E=yr[Yt].clone();E.y+=.8,Zt(14,E,.57,.64,.65).ember=!0}else ic=xa=!0,wr="\u643A\u5370\u5F52\u6765",ha("\u643A\u5370\u5F52\u6765\u3000\xB7\u3000\u4EF7\u503C "+vt.total()+"\u3000\xB7\u3000Enter \u518D\u6218",9999);return""}return"\u957F\u6309 E\u3000"+(Yt<5?"\u5F00\u542F ":"\u64A4\u79BB \xB7 ")+I+(Wa?"\u3000"+Math.round(Wa*100)+"%":"")}function ha(n,o=2){qa("msg").textContent=n,An=o}function ks(n,o,b,d){let A=n.p,I=new fe(Math.cos(n.dir||0),0,-Math.sin(n.dir||0)),E=new We().makeTranslation(A.x,A.y+.24-b,A.z).multiply(new We().makeRotationAxis(I,o)).multiply(new We().makeTranslation(-A.x,-A.y-.24,-A.z));for(let O of n.parts)o?gn.add(O.i):gn.delete(O.i),wi(O.i,new We().multiplyMatrices(E,O.mat),O.m),c.writeBuffer(Si,O.i*112,ma,O.i*28,28);d?rs.add(n.stump):rs.delete(n.stump);let V=n.diameter;wi(n.stump,new We().makeScale(V,.43,V).setPosition(A.x,d?A.y-.035:A.y-1.3,A.z),or),c.writeBuffer(Si,n.stump*112,ma,n.stump*28,28)}function Tf(){for(let n of Wn)n.hp=n.max,n.age=-1,n.shake=0,ks(n,0,0,!1)}function Rf(){if([3,4,5,6,7,8,10,11].includes(re))for(let n of Wn){let o=n.p.clone().sub(F);if(!(n.age>=0||Math.abs(o.y)>1.2||o.length()>(re===7?4.2:3.26)||o.normalize().dot(Ke)<(re===7?.89:.41)||na(F,n.p)))if(n.dir=At+.18*Math.sin(n.p.x),n.shake=.36,n.hp-=re===11?2:1,n.hp<=0){n.age=0,n.shake=0,ut(13,.97);let b=n.p.clone().addScaledVector(ka(n.dir),n.height*.78);n.tilt=Ot(Math.PI*.5-Math.atan2(ct(b.x,b.z)-n.p.y+.06,.78*n.height),.99,1.76)}else ut(1,.61,1.31)}}function If(n){for(let o of Wn)if(o.age>=0){let b=o.age;if(o.age+=n,b<.89&&o.age>=.89&&F.distanceTo(o.p)<15&&ut(1,.57,.65),o.age>=24&&F.distanceTo(o.p)>4){o.age=-1,o.hp=o.max,ks(o,0,0,!1);continue}if(b>5.2)continue;let d=Ot(o.age/.89,0,1);ks(o,o.tilt*d*d-.08*Math.sin(Ot((o.age-.89)*14,0,Math.PI)),(o.height+1)*je.smoothstep(o.age,3.6,5.15),!0)}else o.shake>0&&(o.shake=Math.max(0,o.shake-n),ks(o,.077*Math.sin((.36-o.shake)*18)*o.shake/.36,0,!1))}function Cf(){wn.length=0,ii=0,ws=0,Mn=100,Yo[2]=-5,Tf();for(let n of _n)n[2]=-5;vh(0,!0),xr=Qo=!1,gr=0,vt.reset(),Ss=0,Yt=-1,dr.reset(),br=0,oc=0,Cn=0,Ca.fill(0),tc=!1,Mr=-1,Ti=0,Ha=9,nt=bt=null,ki=ya=Rn=Er=In=re=0,Ir=va=-1,Ka.length=ia.length=0,Va=120,ti=0,xa=!1,vr.clear(),Ia=0,An=0,Ha=9,Ii.length=En.length=0;for(let n of xt)n.pos=new fe(n.x,ct(n.x,n.z)+(n.role===2?3.228:0),n.z),n.home=n.pos.clone(),n.last=n.pos.clone(),n.heading=new fe(0,0,-1),n.retreat=!1,n.recoil=0,n.memory=0,n.order=null,n.delay=0,n.wrath=!1,n.lift=n.flash=n.up=0,n.hardHit=-5,n.prior=-1,n.transition=null,n.push=null,n.yaw=Math.PI,n.hp=n.max,n.phase=0,n.age=0,n.wait=.62,n.taken=!1,n.hit=!1,n.label||(n.label=document.createElement("div"),n.label.className="enemy",qa("hud").append(n.label)),n.label.hidden=!0}let ii=0;function Ps(n){la.god||!Va||Ha<.56||Fe<.42&&re===11||(ut(1,.86,.7),Va=Math.max(0,Va-n),Ha=0,ya=.66,Va||(ii=.001,wr="\u5012\u5730",As(),et=0,re=0,Ae=0,Fe=9,ia.length=0,Ka.length=0))}function Sh(n,o,b,d){let A=o.clone().sub(n.pos).setY(0);if(A.lengthSq()<.06)return!1;A.normalize();let I=Math.min(.26,b*d),E=-1/0,V;for(let te of[0,.56,-.56,1.19,-1.19,1.66,-1.66]){let X=A.clone().applyAxisAngle(new fe(0,1,0),te),le=n.pos.clone().addScaledVector(X,I);if(ei(le.x,le.z,n.pos.y))continue;let ne=n.pos.clone().addScaledVector(X,.64),xe=A.dot(X)+.13*X.dot(n.heading)-(ei(ne.x,ne.z,n.pos.y)?1.35:0);for(let N of xt)N!==n&&N.hp>0&&(xe-=Math.max(0,1.45-N.pos.distanceTo(ne))*1.46);if(xe>E&&(E=xe,V=X),xe>1.08)break}if(!V)return!1;n.heading.copy(V),n.pos.addScaledVector(V,I),n.pos.y=ct(n.pos.x,n.pos.z);let O=Math.atan2(V.x,V.z)-n.yaw;return n.yaw+=Math.atan2(Math.sin(O),Math.cos(O))*(1-Math.exp(-d*13)),!0}function sc(n){if(na(n.pos,F))return!1;let o=n.pos.clone().add(new fe(0,1,0)),b=new es(o,F.clone().add(new fe(0,1,0)));return!xt.some(d=>d!==n&&d.hp>0&&b.closestPointToPoint(d.pos,!0,new fe).distanceTo(d.pos)<.67)}function kf(n,o,b,d){if(n.delay-=b,n.lift>0)return n.order=null,n.delay=2.1,!1;let A=n.hp<=n.max*.5;if(!n.order&&(n.delay<=0||A&&!n.wrath)&&n.wait<=0&&n.phase!==2&&n.pos.distanceTo(F)<(A?12.5:4.65)&&!na(n.pos,F)){n.wrath=A;let E=A?[0,-2.92,2.92].map(V=>{let O=F.clone().addScaledVector(new fe(o.z,0,-o.x),V).addScaledVector(o,V?.8:0);return O.y=ct(O.x,O.z),na(n.pos,O)&&O.lerp(n.pos,.36),O.y=ct(O.x,O.z),O}):[n.pos.clone()];n.order={t:0,targets:E,radius:A?2.02:4.21,next:0},d(n,7),n.yaw=Math.atan2(o.x,o.z),ha(A?"\u8D64\u5370\u8FDE\u8BDB\u3000\xB7\u3000\u8FDC\u79BB\u843D\u5370":"\u88C2\u5730\u9707\u519B\u3000\xB7\u3000\u8DF3\u8DC3\u8EB2\u907F",1.14),ut(3,.63,.69)}if(!n.order)return!1;let I=n.order;if(I.t+=b,I.next<I.targets.length&&I.t>=1.13+I.next*.216){let E=I.targets[I.next++];Math.hypot(F.x-E.x,F.z-E.z)<I.radius&&Math.abs(F.y-E.y)<(n.wrath?2.22:.88)&&!na(E,F)&&!na(n.pos,E)&&Ps(n.wrath?24:27),ut(1,.96,.72),Zt(12,E.clone().add(new fe(0,.28,0)),.58,n.wrath?.67:1,.94,0,n.yaw).ember=!0,en(E.x,E.z)&&Sn(E.x,E.z,1.48)}return I.t>1.63+.216*(I.targets.length-1)&&(n.order=null,n.delay=n.wrath?4.25:5.45,n.wait=1.04,d(n,0)),!0}function Pf(n){ws-=n,An-=n,ti+=n,Ha+=n,Ia-=n;let o="";if(xa)return;if(ti>360){xa=!0,wr="\u65F6\u9650\u5DF2\u81F3",ha("\u65F6\u9650\u5DF2\u81F3\u3000\xB7\u3000\u6309 Enter \u91CD\u8BD5",9999);return}if(o=Ef(n),xa)return;An<=0&&qa("msg").textContent!==o&&(qa("msg").textContent=o),Ri=!1;let b=(d,A)=>{A!==d.phase&&(d.phase=A,d.age=0,d.hit=!1)};for(let d of xt){d.blendDT=n,d.age+=n,d.wait-=n;let A=d.role===2,I=d.role===4;if(d.hp<=0){d.lift=0,b(d,5);continue}let E=F.clone().sub(d.pos),V=E.length();if(E.y=0,E.normalize(),d.flash=Math.max(0,(d.flash||0)-n),d.lift=Math.max(0,(d.lift||0)-n),d.push&&d.push.lengthSq()>.001){let ne=d.pos.clone().addScaledVector(d.push,n);ei(ne.x,ne.z,d.pos.y)||(d.pos.copy(ne),d.pos.y=ct(d.pos.x,d.pos.z)),d.push.multiplyScalar(Math.exp(-n*11))}let O=E.dot(Ke),te=re===7?4.22:re===10?1.45:3.58;if(!d.taken&&re>=3&&re<=10&&re!==8&&re!==9&&Fe>=nn[re]&&Fe<(re===10?.4:nn[re]+.098)&&V<te&&!na(F,d.pos)&&(re===10||O<-(re===7?.92:re===6?.65:.24))&&(d.taken=!0,re===7&&!Xa&&(Rn++,cc=7,Xa++),hc(d,re===7?58:re===10?47:re===6?67:42,re===6)),d.hp<=0){b(d,5);continue}if(la.freeze){b(d,0),d.wait=.35;continue}if(I&&kf(d,E,n,b))continue;if(d.flash>.04&&(!I||d.phase!==7)&&b(d,4),d.lift>0){b(d,4);continue}if(d.phase==4&&d.age<.29)continue;if(d.phase===2||d.phase===7){if(d.age>.51&&!d.hit&&(d.hit=!0,I&&(Zt(12,d.pos.clone().add(new fe(0,.48,0)),.61,.69,.61,0,d.yaw).ember=!0),A&&sc(d)?En.push({p:d.pos.clone().add(new fe(0,1,0)),dir:F.clone().sub(d.pos).normalize(),age:0}):!A&&E.dot(ka(d.yaw))>.09&&V<(I?4.25:2.68)&&Bt<1.1&&!na(d.pos,F)&&Ps(I?21:10)),d.age<1.04)continue;b(d,0),d.wait=A?2:I?.77:1.18}let X=A?16:I?14:9;d.pos.distanceTo(d.home)>22.5&&(d.retreat=!0,d.memory=0),d.retreat&&d.pos.distanceTo(d.home)<.52&&(d.retreat=!1);let le=!d.retreat&&V<X+(d.memory>0?3.1:0)&&!na(d.pos,F);if(le?(d.memory=2.26,d.last.copy(F)):d.memory=Math.max(0,d.memory-n),!le){let ne=d.memory>0?d.last:d.home;!A&&ne.distanceTo(d.pos)>.52?b(d,Sh(d,ne,d.memory?2.71:2.32,n)?1:0):b(d,0);continue}!A&&V>(I?2.45:1.72)?b(d,Sh(d,F,I?3.55:3.18,n)?1:0):(d.yaw=Math.atan2(E.x,E.z),d.wait<=0&&(A?sc(d):ws<=0)?(b(d,2),A||(ws=.81)):b(d,0))}for(let d of En){if(d.age+=n,d.p.addScaledVector(d.dir,13*n),Ia>0&&Gt){let A=d.p.clone().sub(Gt),I=ka(Da);if(Math.abs(A.dot(I))<.65&&Math.abs(A.x*I.z-A.z*I.x)<2.1&&A.y>-.2&&A.y<3.3){oc++,ut(2,.94),Ii.push({p:d.p.clone(),bearing:Da,age:0,side:-1,block:!0}),Zt(17,d.p,.41,.66),d.age=9;continue}}if(d.p.y<-3.332&&en(d.p.x,d.p.z)){Sn(d.p.x,d.p.z,.65),d.age=9;continue}if(ct(d.p.x,d.p.z)>d.p.y||$n(d.p.x,d.p.z,d.p.y,.025,!0)){d.age=9;continue}d.p.distanceTo(F.clone().add(new fe(0,.95,0)))<.91&&(Ps(11),d.age=9)}for(let d=En.length-1;d>=0;d--)En[d].age>2.3&&En.splice(d,1)}function Nf(n){let{n:o,raw:b,clips:d}=n.g,[A,I,E]=d[n.phase],V=(n.phase<=1?n.age/I%1:Math.min(1,n.age/(n.phase===4?.42:n.phase===5?1.9:1.06)))*(A-1),O=E+Math.floor(V)*o*10,te=E+Math.min(Math.floor(V)+1,A-1)*o*10,X=V%1,le=n.pose;n.prior!==n.phase&&(n.prior>=0&&(n.transition||=new Uint8Array(le.length),n.transition.set(le)),n.prior=n.phase,n.fade=n.age>.21||!n.transition?1:0),n.fade=Math.min(1,n.fade+n.blendDT/(n.phase===4?.068:n.phase===5?.108:.15));let ne=je.smoothstep(n.fade,0,1);for(let H=0;H<o;H++)for(let K=0;K<3;K++){let L=H*10+K*2,W=Math.round(Nt(b[O+L]+256*b[O+L+1],b[te+L]+256*b[te+L+1],X));ne<1&&(W=Math.round(Nt(Uf(n.transition,H*20+K*2),W,ne))),le[H*20+K*2]=W,le[H*20+K*2+1]=W>>8;let Z=H*10+6+K,de=Nt(b[O+Z]<<24>>24,b[te+Z]<<24>>24,X);le[H*20+K+8]=Math.round(ne<1?Nt(n.transition[H*20+K+8]<<24>>24,de,ne):de)}let xe=q[n.id];c.writeBuffer(cr,xe.vert*20,le);let N=n.pos.clone(),z=n.lift>0?Math.sin(Math.PI*Math.min(1,n.lift/1.1))*1.4:0;n.up=Nt(n.up||0,z,1-Math.exp(-23*n.blendDT)),N.y+=n.up,n.reactionAge=(n.reactionAge??1)+n.blendDT;let j=(n.recoil||0)*Math.sin(Math.min(1,n.reactionAge/.195)*Math.PI)*Math.exp(-7*n.reactionAge)*(n.role===4?.51:1);wi(n.idx,new We().makeRotationY(n.yaw).multiply(new We().makeRotationX(-j)).setPosition(N),xe),ma[n.idx*28+19]=n.hp<=0?-je.smoothstep(n.age,0,1.3):je.smoothstep(n.flash,0,.106)*.91,c.writeBuffer(Si,n.idx*112,ma,n.idx*28,28)}let qm=["\u9A7F\u9053","\u66AE\u96E8","\u6EAA\u6D41","\u591C\u8425"],qa=n=>document.getElementById(n);function Sr(n){if((!Number.isInteger(n)||n<0||n>=De.views.length)&&(n=-1),Ri=!1,qa("msg").textContent="",Wt=n,Cf(),It=0,Bt=uh=et=ca=zt=Ve=0,Ae=0,Fe=Ei=9,St=0,n>=0){let o=De.views[n];F.copy(To(o.hero)),Re.copy(To(o.pos)),Ht.copy(To(o.aim)),Zn=o.hour,Ct=n===1?1:0;let b=Ht.clone().sub(Re);oa=Math.atan2(b.x,b.z),Yn=Math.asin(-b.normalize().y),pr=Re.distanceTo(Ht)}else F.set(0,ct(0,10.81),10.81),oa=0,Yn=16.95*Math.PI/180,pr=7.34,Zn=15.2,Ct=0;kt.reset(Zn,Ct,Ct?.48:.12,Ct?1:.56),xn=Ct,an=rc=Rs=Tn=ai=0,Ci=ic=!1,wr="",Mn=100,Ts.copy(F),_r.copy(F),(n>=0||ta.has("test"))&&(kt.mode=kt.weather=kt.wind=-1)}let ri=[0,0,0,.54,.54,.53,.67,.57,.64,.58,.49,1.58],nn=[0,0,0,.211,.202,.191,.236,.222,.225,.157,.11,.16],oc=0,nt=null,Rn=0,cc=0,ki=0,ya=0,va=-1,Ar=0,Xa=0,At=0,Er=0,bt=null,Ke=new fe,Tr=new fe,Ns=0,In=0,lc=!1,ia=[],ka=n=>new fe(Math.sin(n),0,Math.cos(n));function Ah(){let n=+ft.has("KeyD")-ft.has("KeyA")+ga.x,o=+ft.has("KeyW")-ft.has("KeyS")+ga.z;return n*n+o*o>.0144?oa+Math.atan2(n,o):St}function Df(n,o){let b=ka(o),d=n===11?7:n===9?8:n===7&&Rn>=2?10:n===7?4.68:n===10?5.55:3.88,A=null,I=1/0;for(let E of xt){if(E.hp<=0||Math.abs(E.pos.y-F.y)>2.2)continue;let V=E.pos.x-F.x,O=E.pos.z-F.z,te=Math.hypot(V,O);if(te>d||te<.015||na(F,E.pos))continue;let X=(V*b.x+O*b.z)/te,le=te+(1-X)*Math.min(te*.38,1.38)-(nt===E&&Er>0?.57:0);le<I&&(I=le,A=E)}return A}function Rr(n){if(ii||xa||vt.paused)return;if(et>0||Ae>=12&&zt<.96){(et<.34||Ae>=12&&zt>.75)&&(n!==3||va<0)&&(va=n,Ar=.35);return}if(Ca[n]>.001){Ca[n]<.135&&(va=n,Ar=.15);return}let o=Ah(),b=n===0?null:Df(n,o);if(n===11&&!b){ha("\u9760\u8FD1\u654C\u4EBA\u540E\u91CA\u653E",.76);return}if(!la.instant&&mh[n]&&(Ca[n]=mh[n]),tc=Ae>=3&&Ae<=8&&Fe<ri[Ae]+.072,Wt=-1,va=-1,Ir=-1,n===0){ut(0,.33,.62),re=0,Ae=ca>.24||ga.lengthSq()>.01||["KeyW","KeyS","KeyA","KeyD"].some(d=>ft.has(d))?13:12,zt=0,Bt=.001,bh=F.y-.036,Qo=Ae===13&&xt.slice(5).some(d=>d.pos.distanceTo(F)<8.4&&d.pos.y-F.y>1.8);return}Er<=0&&(Ti=0),nt=b,Ae=n===3?3+Ti++%4:n===7&&Rn>=2?8:n,Ae===8&&(Rn=0),Er=1.26,zt=Fe=0,re=Ae,dc=!1,et=ri[Ae],Xa=0,lc=!1,At=nt?Math.atan2(nt.pos.x-F.x,nt.pos.z-F.z):o,Tr.copy(F),Ke.copy(ka(At)),(n===9||n===11)&&ut(3,.47,n===9?1.38:.84);for(let d of xt)d.taken=!1;ia.length=0}function Ff(){lc=!0,Ei=0,Yo.set([F.x,F.z,Ve,At]),Rf(),F.y>=-3.29&&vs(1.17),ut(0,.65,re===10?1.3:re===7?1.12:.91),(re===8||re===10)&&ut(3,.7,re===10?1.68:1.04);let n=F.clone();if(F.y<-3.28&&en(F.x,F.z)&&re!==9){ut(6,.82,.81),Sn(n.x,n.z,.67,"foot");for(let o=-1;o<=1;o++){let b=At+o*(re===7?.18:.58);Sn(n.x+Math.sin(b)*.84,n.z+Math.cos(b)*.84,o?.48:.89,"strike",.022*(o+1))}}if(Math.abs(n.y+3.36)<1.42&&n.x>24&&n.x<57){let o=re===7?3.28:re===9?1.52:1.87;for(let b of[-1,0,1]){let d=b*(re===9?1.57:re===7?.26:.88),A=n.x+Ke.x*o+Ke.z*d,I=n.z+Ke.z*o-Ke.x*d;en(A,I)&&!na(n,new fe(A,-3.36,I))&&Sn(A,I,re===9?.68:b?.52:1.04,"strike",o*.033+.024*b)}}re===9?(Ia=2.72,Gt=n.clone().addScaledVector(Ke,1.52),en(Gt.x,Gt.z)&&(Gt.y=Math.max(Gt.y,-3.4)),Da=At,Zt(6,n,.54,.81),Zt(9,Gt,2.72,.82,.94,1.21)):re===10?Zt(7,n,.318,.58,.74):re===11?(Zt(8,n,.48),Zt(12,(nt?.pos||n.clone().addScaledVector(Ke,2)).clone().add(new fe(0,1.06,0)),1.24,.89,.76)):re===8?(Zt(5,n,.5,1.06),bt=Zt(11,n.addScaledVector(Ke,.38),1.21,.94,.88,1),bt.hit=new Set):Zt(re-3,re===7?n.add(new fe(0,.81,0)):n,re===7?.5:.491,1.07,.89)}function hc(n,o,b,d=!1){let A=Ot(((n.pos.x-F.x)*Math.cos(oa)-(n.pos.z-F.z)*Math.sin(oa))*.17,-.69,.69);ut(1,b?1.15:.87,b?.76:1.02,A),(b||d||re===6)&&ut(19,b?.57:.38,b?.68:.86,A),n.recoil=b?.168:re>=7?.101:.077,n.reactionAge=0,ut(b||d||re===7?2:11,b?.64:.37,b?.78:.96),n.hp=Math.max(0,n.hp-o),!n.hp&&n.role===2&&(Tn=0,ha("\u5854\u54E8\u5DF2\u89E3\u9664")),n.wait=.59,n.flash=.106,d&&(n.lift=1.1),n.role!==2&&(n.push=n.pos.clone().sub(F).setY(0).normalize().multiplyScalar((b?5:1.9)*(n.role===4?.45:1))),ki=Math.max(ki,b?.082:re===11?.027:re===7||re===6?.053:.032),ya=Math.max(ya,b?1:.48);let I=n.pos.clone().add(new fe(0,(n.role===4?1.23:.98)+(n.up||0),0));Zt(re===11?18:re===7?16:14+Ti%2,I,.43,b?.98:.74,.82),Ii.push({p:I,age:0,bearing:At,heavy:b||d,side:Ti%2?1:-1}),(b||d)&&(n.hardHit=Ve,n.hitAngle=At),n.hp||ha(n.role===4?"\u76D1\u519B\u5DF2\u5012\u4E0B\u3000\xB7\u3000\u5230\u56DB\u53F7\u7BB1\u53D6\u91D1\u5370":"\u5B88\u536B\u5DF2\u5012\u4E0B")}function Lf(n,o){re===10&&Fe<.38&&Fe>.14&&F.y>=-3.29&&Math.floor(n*12)!==Math.floor(Fe*12)&&vs(.82),cc<=0&&(Rn=0);for(let b=Ka.length-1;b>=0;b--){let d=Ka[b];d.age+=o,d.age>=d.span&&Ka.splice(b,1)}if(et>0||n<ri[re]){if(!dc&&re>=3&&Fe>=nn[re]-(re===10?.106:.135)){dc=!0;let b=.2*Math.cos(At-oa)*(Ti%2?1:-1);ut(re===9||re===8?19:re===7||re===10?20:18,re===9?.64:.46,re===10?1.29:re===6?.84:1.04,b)}!lc&&Fe>=nn[re]&&Ff(),re===10&&n<.332&&Fe>=.332&&Zt(10,F,.358,.62,.59),re===11&&Xa<4&&Fe>=.38+.295*Xa&&(nt&&nt.hp>0&&nt.pos.distanceTo(F)<4.1&&!na(F,nt.pos)&&(hc(nt,Xa===3?126:35,Xa===3),Xa===3?(Zt(13,nt.pos,.92,.82),nt.lift=0):nt.lift=.58),Xa++)}if(bt&&bt.age<1.21){if(bt.p.addScaledVector(ka(bt.dir),10.85*o),bt.p.y=ct(bt.p.x,bt.p.z),bt.age>=(bt.waterTick||0)){bt.waterTick=bt.age+.081;let b=bt.age*14;Sn(bt.p.x+.38*Math.sin(b),bt.p.z+.38*Math.cos(b),.86)}for(let b of xt)b.hp>0&&!bt.hit.has(b)&&b.pos.distanceTo(bt.p)<1.52&&(hc(b,77,!1,!0),bt.hit.add(b))}}window.onkeydown=n=>{if(n.ctrlKey||n.altKey||n.metaKey||(/^(Tab|F[0-9]+|Space|Arrow)/.test(n.code)&&n.preventDefault(),n.repeat))return;if(vt.key(n.code)){vt.draw(!0);return}if(ta.has("play")&&/^Digit[1-4]$/.test(n.code)){Sr(Number(n.key)-1);return}if(["F5","F6"].includes(n.code)){ha("\u5B88\u536B\u5728\u573A\uFF0C\u65E0\u6CD5\u5207\u6362\u5BF9\u7EC3");return}n.code==="KeyE"&&(Ri=!0),ft.add(n.code);let o={Space:0,KeyQ:7,KeyF:10,KeyR:11}[n.code];o!=null&&Rr(o)},window.onkeyup=n=>ft.delete(n.code),window.onblur=()=>vt.resetPointers(),gi.onwheel=n=>Cs("zoom",n.deltaY);let Ds=new Uint8Array(ce),Fs=Yd(me,Ds,De.clips),Uf=(n,o)=>n[o]+256*n[o+1],Ls=1,Ir=-1,Cn=0,Us=0,dc=!1;function Eh(n){let o=q[pa],b=De.clips[Ae];Ae!==Ir&&(((Ae===1||Ae===2)&&Ir<12||Ae===13)&&It&&(In=Fs.align(Ae===13?1:Ae)),(Ae===13||Ae===12)&&(Us=In),Fs.save(),Ir=Ae,Ls=It?0:1);let d=Ae>=12?Ae===13?.148:.116:Ae>=3?tc?.095:Ae===10?.073:.094:Cn>.04?.147:Ae===0?.193:.135;Ls=Math.min(1,Ls+n/d);let A=Ls,I=zt/b.duration;if((Ae===1||Ae===2)&&(I=In),Ae>=3&&Ae<=11){let ne=nn[Ae],xe=zt-ne;I=Ae<=8?(xe<0?zt*1.24:ne*1.24+.104*(1-Math.exp(-15*xe))+.53*xe)/b.duration:zt/ri[Ae]}if(Ae>=12){let ne=je.smootherstep(zt,0,.24),xe=je.smootherstep(zt,.68,.93);I=Ot(I+.022*Math.sin(I*Math.PI*2)*ne*(1-xe),0,1),Ae===13&&(Us=(Us+n*Nt(.28,ft.has("ShiftLeft")?1/1.2:1/.933,xe))%1)}let E=Ae>=12?je.smootherstep(zt,.708,.982)*ca:0,V=Ae>=3&&Ae<=11&&va<0?je.smoothstep(Fe,ri[Ae]-(Ae===11?.238:Ae===10?.142:.168),ri[Ae]):0,O=ft.has("KeyW")||ft.has("KeyS")||ft.has("KeyA")||ft.has("KeyD")||ga.lengthSq()>.012,te=De.clips[O?ft.has("ShiftLeft")?2:1:0],X=Ae<3&&Ha<.31?Math.sin(Ha*10.13)*Math.exp(-6*Ha):0;Ae===13&&O&&(In=Us),Fs.apply(Ae,I,A,te,O?In:Ve/te.duration,V,E,X,Math.min(2,Ms)*(.63*Math.sin(Ve*3.2-.29*F.z)+.3*Math.sin(5.5*Ve-.74*F.x))+.29*ca+.39*ya,Math.sin(St-oa)*ca),c.writeBuffer(cr,o.vert*20,Ds);let le=new We().makeRotationY(St);if(X>0&&le.multiply(new We().makeRotationX(-.115*X)),le.setPosition(F),Wt<0&&et>0&&re!==9&&n>0&&Fe>.062&&Fe<ri[re]-.055){let ne=xe=>{let N=xe*20,z=j=>(Ds[N+j]+Ds[N+j+1]*256)*12/65535;return new fe(z(0)-6,z(2)-5,z(4)-6).applyMatrix4(le)};ia.push({age:0,tip:ne(2915),grip:ne(1261)})}for(let ne of ia)ne.age+=n;for(;ia.length&&ia[0].age>.134;)ia.shift();wi(cs,le,o),ma[cs*28+19]=-je.smoothstep(ii,0,1.1),c.writeBuffer(Si,cs*112,ma,cs*28,28)}function Th(n){let o=vt.page==="hall";if(o?kt.stream+=n:kt.tick(n),Zn=kt.v[0]/60,Ct=kt.v[3],xn=kt.water,Ms=la.calm?0:kt.v[7],an||vt.page==="env"){Ve+=n,an&&(Re.fromArray(Gd[an]),Ht.fromArray(Vd[an]),yt.copy(Ht).sub(Re).normalize());return}let b=n;if(u.rain(Ct,(1-je.smoothstep(Math.abs(F.x-40.8-3.24*Math.sin(F.z*.0625)),4,16))*je.smoothstep(F.z,36,49)*(1-je.smoothstep(F.z,176,190))),Wt<0&&ki>0){let E=Math.min(n,ki);ki-=E,n-=E*.91}Cn*=Math.exp(-b*13);let d=Fe;if(ya*=Math.exp(-b*13),cc-=n,Er-=n,Ar-=n,Ve+=n,zt+=n,et=Math.max(0,et-n),Ei+=n,Fe+=n,ii){if(xa)return;ii+=b,Eh(n),ii>=1.22&&(xa=!0);return}if(xa){An<=0&&ha("Enter\u3000\u91CD\u8FD4\u9A7F\u9053");return}let A=+ft.has("KeyD")-ft.has("KeyA")+ga.x,I=+ft.has("KeyW")-ft.has("KeyS")+ga.z;(A||I)&&(Wt=-1);for(let E=7;E<=11;E++)Ca[E]=Math.max(0,Ca[E]-n);if(Mr>=0&&Ve-Mr>.18&&(!et||re<=6&&et<.18)&&va<0&&Rr(3),et>0&&et<.118&&re>=3&&re<=8&&va>=0&&Ar>0&&Ca[va]<=.001&&(et=0),va>=0&&Ar>0&&!et&&Ca[va]<=.001&&!(Ae>=12&&zt<.96)&&Rr(va),Wt<0){if(et&&re>=3&&re<=8&&Fe<nn[re]&&nt?.hp>0){let L=nt.pos.clone().sub(F),W=L.y;L.y=0;let Z=L.length();if(L.normalize(),Z>.025&&Z<4.68&&Math.abs(W)<1.6&&L.dot(Ke)>.67&&!na(F,nt.pos)){Ke.lerp(L,1-Math.exp(-n*19)).normalize(),At=Math.atan2(Ke.x,Ke.z);let de=Math.min(Math.max(0,Z-1.91),n*(re<=6?1.44:2.13));de>0&&mr(Ke.x*de,Ke.z*de)}}if(ca=Nt(ca,(A||I)&&!et?1:0,1-Math.exp(-n*17)),A||I||et){let L=et?At:oa+Math.atan2(A,I),W=L-St;St+=Math.atan2(Math.sin(W),Math.cos(W))*(1-Math.exp(-n*(et?31:Ae>=12?10:19)))}let E=ft.has("ShiftLeft")||ft.has("ShiftRight")||ga.length()>.79,V=F.x,O=F.z,te=ca*(ga.lengthSq()&&!["KeyW","KeyS","KeyA","KeyD"].some(L=>ft.has(L))?ga.length():1)*(F.y<-3.3?2.51:E?7.56:4.12);if(In=(In+n*(E?1/1.2:1/.933)*(.38+.62*ca)*(F.y<-3.3?.82:1))%1,te>.02&&mr(Math.sin(St)*te*n,Math.cos(St)*te*n),re===10&&d<.374){let L=4.22*(je.smoothstep(Fe,.044,.374)-je.smoothstep(d,.044,.374));mr(Ke.x*L,Ke.z*L)}if(re===11&&Fe<.34&&nt){let L=Math.min(n*29,Math.max(0,F.distanceTo(nt.pos)-1.26));mr(Ke.x*L,Ke.z*L)}let X=ct(F.x,F.z);for(let L of Qn){let W=Math.abs(L.p.x)<30?1:0,Z=F.clone().sub(L.p),de=Math.abs(Z.x*W+Z.z*(1-W)),we=Z.z*W+Z.x*(1-W)*Math.sign(L.p.x);we>-1.08&&we<5.22&&de<(we<-.13?1.85:5.83)&&(X=Nt(X,L.p.y,je.smoothstep(we,-1.08,-.06)))}let le=wf(F.x,F.z),ne=le>X&&F.y>le-.18?le:X;if(Ae>=12){let L=Math.min(34.99,zt*30),W=L|0,Z=Ae===13?De.stride:De.leap,de=Nt(Z[W],Z[W+1],L-W);Bt>.001&&de<=.001&&(Ei=0,X>=-3.3&&(ut(5,.69,.86),vs(1.48)),Cn=Ae===13?1:.69),Bt=de*(Qo?2.43:1)}let xe=F.y;if(Bt>.01?F.y=Math.max(ne,bh+Bt)+.036:(gr+=n*28,F.y=Math.max(ne+.036,F.y-gr*n)),(Bt>.01||F.y<=ne+.037)&&(gr=0),X=F.y-Bt-.036,Bt<.04&&F.y>=-3.29&&(Ss+=Math.hypot(F.x-V,F.z-O),Ss>(E?1.94:1.51)&&(Ss=0,vs(E?.91:.73),ut(4+(Mh++&1),.4,E?1.09:.97),Ct>.32&&xn>.38&&ut(17,.105*xn,1.27))),F.y<-3.29&&en(F.x,F.z)){if(xe>=-3.29&&(ut(7,.77,.94),Sn(F.x,F.z,1.16,"land"),Ei=0),br+=Math.hypot(F.x-V,F.z-O),br>(re===10&&et?.365:.88)){br%=re===10&&et?.365:.88,ut(6,.54,1.05);let L=fh(Kn%2),W=ka(St);L.addScaledVector(W,-Math.max(.062,L.dot(W)+.045));let Z=F.x+L.x,de=F.z+L.z,we=re===10&&et;Sn(Z,de,we?.88:.58,we?"dash":"foot");for(let ze of[-1,1]){let ke=Z-W.x*.21+ze*W.z*.18,tt=de-W.z*.21-ze*W.x*.18;en(ke,tt)&&dr.add(ke,tt,we?.52:.25)}}}else br=0;if(!et){let L=Ae>=12&&zt<(ca>.13?1.012:1.151)?Ae:ca>.13?E?2:1:0;Ae!==L&&(Ae=L,zt=0)}Lf(d,n),Ns=Nt(Ns,et>0&&nt?1:0,1-Math.exp(-n*8));let N=re===11?je.smoothstep(Fe,.185,.49)*(1-je.smoothstep(Fe,1.12,1.49)):0;Ht.set(F.x,X+1.52+1.19*N+Bt*.5-.086*Cn+ya*.038*Math.cos(Ve*87),F.z),nt&&Ht.addScaledVector(nt.pos.clone().sub(F).setY(0).clampLength(0,3),Ns*.14);let z=ya*.089*Math.cos((1-ya)*4.7);Ht.addScaledVector(Ke,-.072*ya*ya),Ht.x+=z*Math.cos(At),Ht.z-=z*Math.sin(At),Re.copy(Ht).addScaledVector(yt.set(Math.sin(oa)*Math.cos(Yn),-Math.sin(Yn),Math.cos(oa)*Math.cos(Yn)),-pr-.32*Ns-.94*N+.17*ya),Re.y=Math.max(Re.y,ct(Re.x,Re.z)+.42,-3.12);let j=Re.distanceTo(Ht),H=j,K=new fe;for(let L=.44;L<=j+.114;L+=.115)if(K.lerpVectors(Ht,Re,Math.min(1,L/j)),K.y<ct(K.x,K.z)+.23||$n(K.x,K.z,K.y,.165,!0)){H=Math.min(j,Math.max(.58,L-.24));break}Mn=Math.min(H,Nt(Mn,H,1-Math.exp(-n*6.7))),Re.lerpVectors(Ht,Re,Mn/j)}if(ai>0&&(A||I||et?ai=0:(ai=Math.max(0,ai-n),St=_h*je.smoothstep(ai,0,.36))),o&&(An=Math.max(0,An-n)),Wt<0&&!o){If(n),ph(),vh(n),Pf(n),Af(n);for(let E of xt)E.pos.distanceTo(F)<52&&Nf(E)}Eh(n),yt.copy(Ht).sub(Re).normalize()}let Ma=new We,Pi=new We,Cr=new We,fc=new We,uc=new Yr,bc=new $r,Ni=new Xr;Ni.add(Ra,xs,uc,bc);let at=new Float32Array(540);function Rh(n,o,b,d){n.position.copy(o),n.position.z*=-1,n.lookAt(b.x,b.y,-b.z),n.updateMatrixWorld(),d.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(yf)}let Of=new Ea(new fe(29.7,-3.4,40.7),new fe(51.9,-3.32,184.9)),kn=0,pc=!1,jt={x:0,y:0,w:0,h:0},Ih=new pi,kr={x:0,y:0,w:0,h:0};function zf(n){if(Re.x>18||Re.y<n.max.y||Re.z<0||Re.z>212)return!1;for(let o=22;o<=30&&o<n.min.x-.5;o+=2){let b=(o-Re.x)/(n.max.x-Re.x),d=(o-Re.x)/(n.min.x-Re.x),A=Re.y+(n.max.y-Re.y)*b+.27,I=n.min.z-Re.z,E=n.max.z-Re.z,V=Math.floor((Re.z+I*(I<0?d:b))*4)-2,O=Math.ceil((Re.z+E*(E>0?d:b))*4)+2,te=V;for(;te<=O&&!(se[(100+te)*881+o*4+440]<A);te++);if(te>O)return!0}return!1}function Ch(n,o){Ih.setFromProjectionMatrix(Ma,Aa),n.x=n.y=0,n.w=ot,n.h=it;let b=1,d=-1,A=-1,I=1;for(let E of Ll)if(!(E.isEmpty()||!Ih.intersectsBox(E)||o&&E.distanceToPoint(Re)>43.2||zf(E)))for(let V=0;V<8;V++){if(Di.set(V&1?E.max.x:E.min.x,V&2?E.max.y:E.min.y,V&4?E.max.z:E.min.z,1).applyMatrix4(Ma),Di.w<.06)return!0;let O=Di.x/Di.w,te=Di.y/Di.w;b=Math.min(b,O-.14),d=Math.max(d,O+.14),I=Math.min(I,te-.14),A=Math.max(A,te+.14)}return b>=1||d<=-1||I>=1||A<=-1?!1:(n.x=Math.max(0,Math.floor(.5*ot*(b+1))),n.y=Math.max(0,Math.floor(.5*it*(1-A))),n.w=Math.min(ot,Math.ceil(.5*ot*(1+d)))-n.x,n.h=Math.min(it,Math.ceil(.5*it*(1-I)))-n.y,!0)}let Os=new We,Di=new Zi;function Bf(n){let o=lr.width,b=lr.height,d=2*jt.x/ot-1,A=d+2*jt.w/ot,I=1-2*jt.y/it,E=I-2*jt.h/it,V=A-d,O=I-E;if(V<.001||O<.001)return;let te=Math.max(0,Math.floor(o*.5*(d+1))),X=Math.max(0,Math.floor(b*.5*(1-I)));n.setScissorRect(te,X,Math.min(o,Math.ceil(o*.5*(A+1)))-te,Math.min(b,Math.ceil(b*.5*(1-E)))-X),Os.set(2/V,0,0,-(A+d)/V,0,2/O,0,-(I+E)/O,0,0,1,0,0,0,0,1).multiply(Cr),tn.setFromProjectionMatrix(Os,Aa)}let mc=qa("strength");mc.oninput=()=>{qa("level").textContent=Math.round(+mc.value*100)+"%"};let si=!0,gc=!0,xc=-1,kh=-1,Pr=new fe,Fi=new fe,Li=new fe,zs=!1,yc=!1,vc=!1;function jf(n){let o=Re.y-at[63]-.6,b=Math.hypot(yt.x,yt.z);if(o<=.02||b<.04)return;let d=31,A=o*-yt.y+d*b,I=Math.min(1,(o*b+d*yt.y)*Ra.projectionMatrix.elements[5]/A-.16);if(I<=-1)return;let E=Math.min(s-1,Math.floor(s*.5*(1+I)));n.setScissorRect(0,E,r,s-E);let V=1-2*E/s;Os.set(1,0,0,0,0,2/(1+V),0,(1-V)/(1+V),0,0,1,0,0,0,0,1).multiply(ls),tn.setFromProjectionMatrix(Os,Aa)}let Mc=new fe,oi=new fe,Ph=new fe;function Gf(){let n=je.smoothstep(Math.cos((Zn-12)*Math.PI/12),-.186,.255),o=(Zn-12)*Math.PI/12,b=Math.cos(o),d=Math.max(.083,Math.abs(b)),A=-.955*Math.sin(o),I=.448+.1823*d,E=Math.atan2(A,I)+Math.PI*(1-je.smoothstep(b,-.109,.109)),V=Math.hypot(A,I);ur.set(Math.sin(E)*V,1.23*d,Math.cos(E)*V).normalize(),bc.position.copy(ur),bc.intensity=n;let O=1-je.smoothstep(b,.02,.61),te=je.smoothstep(Math.abs(b),0,.175);at[518]=O*n,at[519]=te,uc.color.setRGB(.096,.184,.322).lerp(new pt().setRGB(.194,.224,.252),n).multiplyScalar(1-Ct*.23),Ni.fog||=new qr(0),Ni.fog.color.setRGB(.104,.223,.427).lerp(new pt().setRGB(.38,.507,.659),n).multiplyScalar(1-.08*Ct);let X=Ni.fog;X.density=.0054+Ct*.015+(1-n)*.0091;let le=ct(F.x,F.z),ne=F.clone().addScaledVector(yt,6.2);ne.y=1,si=Mc.distanceToSquared(ne)>48||oi.distanceToSquared(ur)>7e-6||!It,Li.copy(F).addScaledVector(yt,3.75).multiplyScalar(1/1.5).round().multiplyScalar(1.5);let xe=Li.distanceToSquared(Fi),N=n>.01;zs=N&&(!It||!vc||xe>40||!si&&(yc||xe>=6.75)),yc=N&&!zs&&(si||yc),zs&&(at.set([(Li.x-Fi.x)/.375,(Li.y-Fi.y)/.375,(Li.z-Fi.z)/.375,It&&vc?1:0],536),Fi.copy(Li),Fi.toArray(at,532)),vc=N,si&&(Mc.copy(ne),oi.copy(ur));let z=(F.x-Pr.x)**2+(F.z-Pr.z)**2,j=Ph.distanceToSquared(oi),H=j>86e-6||Math.abs(Ct-xc)>.017||Math.abs(kh-n)>.007||z>12.25;gc=!It||Math.abs(F.y-Pr.y)>1.6||z>20||j>4e-4||Math.abs(Ct-xc)>.065||H&&!si,gc&&(Pr.set(Math.round(F.x/.5875)*.5875,Math.round(F.y/.625)*.625,Math.round(F.z/.5875)*.5875),Ph.copy(oi),Pr.toArray(at,520),kh=n,xc=Ct),ne=Mc;let K=ne.clone().addScaledVector(oi,98);Rh(xs,K,ne,Pi);for(let Z of[12,13])Pi.elements[Z]=Math.round(Pi.elements[Z]*i*.5)*2/i;let L=[-.25,.25,-.375,.125,.375,-.125,.0625,-.3125][It%8],W=[.16,-.22,.38,-.055,-.35,.23,-.13,.035][It%8];if(Ra.projectionMatrix.elements[8]=L*1.78/ot,Ra.projectionMatrix.elements[9]=W*1.78/it,Rh(Ra,Re,Ht,Ma),fc.copy(Ma).invert(),c.writeBuffer(ch,0,new Float32Array(fc.elements)),c.writeBuffer(oh,0,new Float32Array(lh.multiply(fc).elements)),lh.copy(Ma),kn=-3.36,ls.copy(Ma).multiply(new We().makeTranslation(0,le*2,0)).multiply(new We().makeScale(1,-1,1)),Cr.copy(Ma).multiply(new We().makeTranslation(0,kn*2,0)).multiply(new We().makeScale(1,-1,1)),at.set(Pi.elements,16),at.set(Cr.elements,32),at.set([...Re,Ve,...ur,n,...F,Ct,Ms,kn,0,le,ca,Ei,Fe,It?1:0,...yt,At,...uc.color,xn,...X.color,X.density],48),!It)for(let Z=0;Z<ys.length;Z++)at.set([...ys[Z],ys[Z].power],80+4*Z);for(let Z=0;Z<6;Z++)at.set(_n[Z],80+4*(102+Z));at.set(Yo,512),at[516]=Number(mc.value),at.set([kt.v[2],kt.v[4],kt.film,kt.stream,Math.cos(kt.heading*Math.PI/180),Math.sin(kt.heading*Math.PI/180),kt.v[9],vt.page==="hall"?1:0],524),at[517]=Wt<0&&re>=3?Math.max(0,1-Math.abs(Fe-nn[re]-.042)*6.8):0;for(let Z=0;Z<5;Z++)at.set([Ma,Pi,Cr,ls,jl][Z].elements),at[62]=Z===3?2:+(Z===2),at[61]=Z===3?le:kn,at[49]=at[62]?2*at[61]-Re.y:Re.y,c.writeBuffer(Xn[Z],0,at)}let Nh=new WeakMap;function rn(n){let o=Nh.get(n);return o||(o=n.createView({mipLevelCount:1}),Nh.set(n,o)),o}let Bs=(n,o=[0,0,0,1])=>({view:rn(n),clearValue:o,loadOp:"clear",storeOp:"store"}),sn=[],Vf=[];function _c(n,o){let b=Math.max(0,n.min.x-o.x,o.x-n.max.x),d=Math.max(0,n.min.y-o.y,o.y-n.max.y),A=Math.max(0,n.min.z-o.z,o.z-n.max.z);return b*b+d*d+A*A}let Ja=[],Hf=[Ta,cf,Ta.filter(n=>!n.isWater),Ta.filter(n=>!n.isWater),Ta.filter(n=>n.mats.some(o=>[37,38,39,55].includes(o)))],Pa=0,Na=0,Dh=Array.from({length:4},()=>({eye:new fe,dir:new fe,age:0}));function Fh(n){return Wt<0&&n.pos.distanceToSquared(F)<=2601&&n.pos.distanceToSquared(Re)>=3.4225&&!(n.hp<=0&&n.age>1.8)}function Ui(n,o,b=!1,d=!1){let A=[vn,d?Ho:Jn,ff,Vl,Go][o],I=o===0?Ga:o===3?Wo:lr,E=o===1||o===4,V={view:rn(A),depthLoadOp:b||o===1&&!d?"load":"clear",depthStoreOp:o===2||o===3?"discard":"store",depthClearValue:1},O=n.beginRenderPass({colorAttachments:d?[Bs(Jl,[0,0,0,0])]:E?[]:[b?{view:rn(Ga),loadOp:"load",storeOp:"store"}:o===2&&!t?{...Bs(df,[...Ni.fog.color,1]),storeOp:"discard",resolveTarget:rn(I)}:Bs(I,[...Ni.fog.color,1])],depthStencilAttachment:V}),te=O,X=!d&&!b&&o<4?Dh[o]:null,le=Pa,ne=Na;if(tn.setFromProjectionMatrix([Ma,Pi,Cr,ls,jl][o],Aa),o===2&&Bf(te),o===3&&jf(te),X){let L=o===1,W=Mn<.86?1:0;for(let we of xt)W=W<<1|Number(Fh(we));let Z=!gn.size&&!rs.size&&a.createRenderBundleEncoder,de=Z&&X.materials===os&&X.mask===W&&(L?!si&&X.eye.distanceToSquared(Re)<.0625:X.eye.distanceToSquared(Re)<1e-10&&X.dir.distanceToSquared(yt)<1e-12&&X.width===ot&&X.height===it&&X.fov===Ra.projectionMatrix.elements[5]&&(o!==3||X.plane===at[63])&&(o!==2||jt.x>=X.x&&jt.y>=X.y&&jt.x+jt.w<=X.right&&jt.y+jt.h<=X.bottom));if(de&&X.bundle){te.executeBundles([X.bundle]),te.end(),Pa+=X.draws,Na+=X.faces;return}if(!de)X.age=0,X.bundle=null,X.eye.copy(Re),X.dir.copy(yt),X.mask=W,X.materials=Z?os:null,X.width=ot,X.height=it,X.fov=Ra.projectionMatrix.elements[5],X.plane=at[63],X.x=jt.x,X.y=jt.y,X.right=jt.x+jt.w,X.bottom=jt.y+jt.h;else if(++X.age>=2){if(!L){let we=2/Math.min(ot,it)/Ra.projectionMatrix.elements[5];for(let ze=0;ze<4;ze++){let ke=tn.planes[ze],tt=o===0?yt.y:-yt.y,Ut=o===0?Re.y:2*(o===2?kn:at[63])-Re.y;ke.normal.x+=we*yt.x,ke.normal.y+=we*tt,ke.normal.z+=we*yt.z,ke.constant-=we*(Re.x*yt.x+Ut*tt+Re.z*yt.z),ke.normalize()}}O=a.createRenderBundleEncoder({colorFormats:L?[]:[Ce],depthStencilFormat:ht,sampleCount:o===2&&!t?4:1})}}let xe=!1,N=!1,z=!1,j=!1;O.setPipeline(d?_t:b?Kt:E?is:o===2?ns:o>1?Jt:dt),O.setVertexBuffer(0,cr),O.setVertexBuffer(1,dh[o],b||d?De.scene.length*4:0),O.setIndexBuffer(_i,"uint32"),O.setBindGroup(0,jo[o]),E||O.setBindGroup(2,o>1?gf:b?mf:th),b&&O.setBindGroup(3,rh);let H=0,K=-1;for(let L of b?hf:d?lf:Hf[o]){if(o===0&&L.id===pa&&Mn<.86||L.isWater!==b||o===1&&!(d?L.fixed:L.dynamic)||o===4&&!L.mats.includes(38)&&!L.mats.includes(39)&&!L.mats.includes(55)&&!L.mats.includes(37)||L.m.guard&&!Fh(L.m.guard))continue;let{m:W,mats:Z,id:de}=L,we=H,ze=L.spruce,ke=Vf;ke.length=sn.length=Ja.length=0;let tt=o===2||o===3,Ut=o===2?70:49,cn=!W.guard&&de!==pa&&!b;for(let He of L.batches){if(cn&&He.objs.length>1&&!(gn.size&&L.dynamic)){if(tt&&He.bounds.max.y<(o===2?kn:at[63]))continue;let Ie=tt?Math.min(Ut,He.limit):He.limit;if(o!==4&&!d&&Ie<400&&_c(He.reach,Re)>Ie*Ie)continue}if(!(!W.guard&&de!==pa&&He.objs.length>1&&!tn.intersectsBox(He.bounds)&&!(gn.size&&L.dynamic&&He.objs.some(Ie=>gn.has(Ie.i))))){for(let Ie of He.objs)if(!(W===or&&!rs.has(Ie.i))){if(!W.guard&&de!==pa&&!b&&!(gn.size&&gn.has(Ie.i))){if(o===2||o===3){let La=o===2?70:49;if(Ie.box.max.y<(o===2?kn:at[63])||Ie.minX>Re.x+La||Ie.maxX<Re.x-La||Ie.minZ>Re.z+La||Ie.maxZ<Re.z-La)continue}let da=Ie.sphere.center,Et=Ie.sphere.radius;if(!tn.intersectsSphere(Ie.sphere))continue;let $e=da.distanceTo(Re);if(o!==4&&!d&&$e-Et>Ie.max||(Et>1.8||!L.dynamic)&&!tn.intersectsBox(Ie.tight||Ie.box)||(o===2||o===3)&&$e-Et>(o===2?70:49))continue;let Qt=Et>2.6&&W.tier?Math.max($e-Et,Math.sqrt(_c(Ie.box,Re))):$e-Et;if(tt&&W.reflected){let La=Math.max(o===2?3.7:6.8,Ie.mirrorError*(o===2?305:706));if((Qt>La?Qt:Math.sqrt(_c(Ie.tight||Ie.box,Re)))>La*(Ie.mirrorLow&1<<o?.96:1.03)){Ie.mirrorLow|=1<<o,Ja.push(Ie.i);continue}Ie.mirrorLow&=~(1<<o)}let Fa=ze&&$e>Et*8;if(ze&&o>0&&$e-Et>Math.max(6,(o===2||o===3?3.15:6)*Et)&&(Fa=!0),W.tier)if(o===0){let La=Math.max(5.8,Ie.error*it*.84);Ie.lod=Qt>La*(Ie.lod?.93:1.05),Fa=Ie.lod}else o===1||o===4?Fa=Ie.error<.027||Qt>18:Fa=Qt>Math.max(3.4,Ie.error*(o===2?290:352));if(W.focus&&o===0&&Fa===W.focus.far){let La=Math.max(6.2,Ie.focusError*it*.92);if(Ie.mid=Qt>La*(Ie.mid?.958:1.045),Ie.mid){sn.push(Ie.i);continue}}if(Fa){ke.push(Ie.i);continue}}fr[H++]=Ie.i}}}let sa=H-we;if(ke.length&&(fr.set(ke,H),H+=ke.length),sn.length&&(fr.set(sn,H),H+=sn.length),Ja.length&&(fr.set(Ja,H),H+=Ja.length),H===we)continue;E&&!d&&L.masked&&!xe&&(O.setPipeline(nr),xe=!0,K=-1),tt&&N===L.dynamic&&(N=!L.dynamic,O.setPipeline(o===2?N?Do:ns:N?gt:Jt),K=-1),o===0&&!b&&!L.dynamic&&!L.terrain&&!L.masked&&!N&&(O.setPipeline(as),N=!0,K=-1),o===0&&N&&!L.masked&&!L.terrain&&!b&&j!==L.rock&&(j=L.rock,O.setPipeline(j?No:as),K=-1),o===0&&L.terrain&&(O.setPipeline(Co),K=-1),o===0&&!b&&L.masked&&!xe&&(O.setPipeline(Ne),xe=!0,K=-1);let li=W.ind,Lr=W.tier?.base,ln=W.focus?.base,Ya=W.reflected?.base;for(let He=0;He<W.parts.length;He++){let Ie=W.parts[He],da=W.tier||Ja.length?sa:ze&&He>0?He===1?sa:ke.length:H-we,Et=Z[ze&&He==2?1:Math.min(He,Z.length-1)];if((da||W.tier&&ke.length||sn.length||Ja.length)&&Ie&&Et>=0&&(o!==1||L.live[Math.min(He,Z.length-1)]!==d)){if(K!=Et&&(o===0&&xe&&z!==(De.materials[Et].kind===2)&&(z=!z,O.setPipeline(z?Po:Ne),O.setBindGroup(0,jo[0]),O.setBindGroup(2,th)),O.setBindGroup(1,os[Et]),K=Et),da&&W.tiles){let $e=0,Qt=0;for(let Fa of W.tiles[He])tn.intersectsBox(Fa.box)&&(!(o===2||o===3)||Fa.box.max.y>=(o===2?kn:at[63])+(L.terrain?.074:.012))?($e||(Qt=Fa.start),$e+=Fa.n):$e&&(O.drawIndexed($e,1,li+Qt,W.vert,we),Pa++,Na+=$e/3,$e=0);$e&&(O.drawIndexed($e,1,li+Qt,W.vert,we),Pa++,Na+=$e/3)}else da&&(O.drawIndexed(Ie,da,li,W.vert,we+(ze&&He==2?sa:0)),Pa++,Na+=Ie/3*da);if(W.tier&&ke.length){let $e=W.tier.parts[He];O.drawIndexed($e,ke.length,Lr,W.vert,we+sa),Pa++,Na+=$e/3*ke.length}if(Ja.length&&W.reflected.parts[He]){let $e=W.reflected.parts[He];O.drawIndexed($e,Ja.length,Ya,W.vert,we+sa+ke.length),Pa++,Na+=$e*Ja.length/3}if(sn.length){let $e=W.focus.parts[He];O.setIndexBuffer(Fl,"uint32"),O.drawIndexed($e,sn.length,ln,W.vert,we+sa+ke.length),O.setIndexBuffer(_i,"uint32"),Pa++,Na+=$e*sn.length/3}}li+=Ie,W.reflected&&(Ya+=W.reflected.parts[He]),W.tier&&(Lr+=W.tier.parts[He]),W.focus&&(ln+=W.focus.parts[He])}}O!==te&&(X.bundle=O.finish(),X.draws=Pa-le,X.faces=Na-ne,te.executeBundles([X.bundle])),te.end(),H&&c.writeBuffer(dh[o],b||d?De.scene.length*4:0,fr,0,H)}let js=await U("gust"),Wf=new Int32Array(js.buffer),qf=new Float32Array(js.buffer),ci=0,ra=()=>Wf[ci++],Gs=n=>qf.subarray(ci,ci+=n),Lh=Array.from({length:ra()},()=>{let n=ra(),o=ra(),b=Array.from({length:n},()=>({mesh:ra(),maps:[ra(),ra(),ra(),ra()],params:Gs(23)}));return{count:n,frames:o,parts:b,keys:Gs(o*n*29)}}),Xf=Array.from({length:ra()},()=>{let n=ra(),o=ra();return{len:o,verts:P(n*36,h.VERTEX,Gs(n*9)),indices:P(o*4,h.INDEX,new Uint32Array(Gs(o).buffer,(ci-o)*4,o))}}),Uh=Array.from({length:ra()},()=>{let n=ra(),o=ra(),b=B(n,o,"rgba8unorm",l.TEXTURE_BINDING|l.COPY_DST);return c.writeTexture({texture:b},js,{offset:ci*4,bytesPerRow:n*4},[n,o]),ci+=n*o,b});if(ci*4!==js.length)throw Error("WindTrack \u8D44\u6E90\u683C\u5F0F\u4E0D\u4E00\u81F4");let Oh=P(256*128,h.UNIFORM),on=new Float32Array(8192),zh=a.createBindGroupLayout({entries:[{binding:0,visibility:1,buffer:{type:"uniform"}},{binding:1,visibility:3,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:224}}]}),Bh=ge("s","t","t","t","t");for(let n of Lh)for(let o of n.parts)o.mapsBG=$(Bh,Q,...o.maps.map(b=>Uh[b]||Uh[0]));let Jf=a.createBindGroup({layout:zh,entries:[{binding:0,resource:{buffer:Xn[0],size:64}},{binding:1,resource:{buffer:Oh,size:224}}]}),jh=a.createShaderModule({code:await(await Ge("gust.wgsl?v=16")).text()}),Kf=await Promise.all(["one","one-minus-src-alpha"].map(n=>a.createRenderPipelineAsync({layout:Me(zh,Bh),vertex:{module:jh,entryPoint:"vert",buffers:[{arrayStride:36,attributes:["float32x3","float32x2","float32x4"].map((o,b)=>({format:o,shaderLocation:b,offset:[0,12,20][b]}))}]},fragment:{module:jh,entryPoint:"frag",targets:[{format:Ce,blend:{color:{srcFactor:"src-alpha",dstFactor:n,operation:"add"},alpha:{srcFactor:"zero",dstFactor:"one",operation:"add"}}}]},depthStencil:{format:ht,depthCompare:"less-equal",depthWriteEnabled:!1}}))),Ka=[];function Zt(n,o,b,d=1,A=1,I=0,E=n<12?At:St){let V={id:n,age:0,span:b,size:d,fade:A,loop:I,dir:E,p:o.clone()};return Ka.push(V),V}function Yf(n){if(!Ka.length)return;let o=n.beginRenderPass({colorAttachments:[{view:rn(Ga),loadOp:"load",storeOp:"store"}],depthStencilAttachment:{view:rn(vn),depthLoadOp:"load",depthStoreOp:"store"}}),b=0;for(let d of Ka){let A=Lh[d.id],I=Math.min(A.frames-1.001,30*(d.loop?d.age%d.loop:d.age)),E=new We().makeRotationY(d.dir).scale(new fe(d.size,d.size,d.size)).setPosition(d.p);d.id===9&&E.scale(new fe(1.03,.9,.94));for(let V=0;V<A.count&&b<128;V++){let O=A.parts[V],te=Xf[O.mesh],X=A.keys,le=((I|0)*A.count+V)*29,ne=le+A.count*29,xe=b*64;for(let N=0;N<29;N++)on[xe+N]=Nt(X[le+N],X[ne+N],I%1);on[xe+19]<.001||(on.set(new We().multiplyMatrices(E,new We().fromArray(on,xe)).elements,xe),on[xe+29]=Ve,on[xe+30]=d.fade*Ot((d.span-d.age)/.12,0,1),on.set(O.params,xe+32),on[xe+31]=d.ember?1:0,o.setPipeline(Kf[O.params[22]===10?1:0]),o.setBindGroup(0,Jf,[b*256]),o.setBindGroup(1,O.mapsBG),o.setVertexBuffer(0,te.verts),o.setIndexBuffer(te.indices,"uint32"),o.drawIndexed(te.len),b++)}}o.end(),b&&c.writeBuffer(Oh,0,on,0,b*64)}let Gh=await Zf();async function Zf(){let n=a.createShaderModule({code:await(await Ge("wind.wgsl?v=16")).text()}),o={srcFactor:"one",dstFactor:"one",operation:"add"};return await a.createRenderPipelineAsync({layout:"auto",vertex:{module:n,entryPoint:"vert",buffers:[{arrayStride:28,attributes:[{shaderLocation:0,offset:0,format:"float32x3"},{shaderLocation:1,offset:12,format:"float32x4"}]}]},fragment:{module:n,entryPoint:"frag",targets:[{format:Ce,blend:{color:o,alpha:o}}]},depthStencil:{format:ht,depthCompare:"less-equal",depthWriteEnabled:!1}})}let Qf=$(Gh.getBindGroupLayout(0),Xn[0]),_a=new Float32Array(7*48e3),Vh=P(_a.byteLength,h.VERTEX),Gt,Da;function $f(n,o){let b=0,d=[.16,1.3,2.3],A=[2.9,1.34,.24],I=[2.7,.22,.03];function E(N,z,j){_a[b++]=N.x??N[0],_a[b++]=N.y??N[1],_a[b++]=N.z??N[2],_a[b++]=z[0],_a[b++]=z[1],_a[b++]=z[2],_a[b++]=j}function V(N,z,j,H=40){if(!(j>1e-5))return;let K,L,W;for(let Z=0;Z<=H;Z++){let de=Z/H,[we,ze,ke]=N(de),tt=j*ke;Z&&b+42<=_a.length&&(E(K,z,W),E(L,z,0),E(we,z,tt),E(L,z,0),E(ze,z,0),E(we,z,tt)),K=we,L=ze,W=tt}}let O=(N,z,j,H,K,L,W,Z,de=0,we=0)=>V(ze=>{let ke=ze*L+K-L/2,tt=Math.sin(ke),Ut=Math.cos(ke),cn=Math.sin(ze*Math.PI),sa=N.y+H+(ze-.5)*de+we*Math.sin(ze*11+Ve*7);return[[N.x+tt*z,sa,N.z+Ut*z],[N.x+tt*(z-j),sa+j*.26,N.z+Ut*(z-j)],L>6.27?.88:cn]},W,Z,56);function te(N,z,j,H,K){let L=new fe().crossVectors(z.clone().sub(N),yt).normalize();for(let W of[-1,1])V(Z=>{let de=N.clone().lerp(z,Z);return[de,de.clone().addScaledVector(L,W*(.021+.017*Math.sin(Z*Math.PI))),Math.sin(Z*Math.PI)**.44*(.53+.47*Math.max(0,Math.cos(Z*21-K))**4)]},H,j,26)}if(Wt<0){for(let[N,z]of nc.entries()){let j=xt[5+N],H=j.pos.distanceTo(F);if(j.hp<=0||H>39||z.stamp<0)continue;let K=Es[N]*Math.PI/180,L=(de,we)=>{let ze=K+.488692*(de/12-1),ke=j.x+Math.sin(ze)*we,tt=j.z+Math.cos(ze)*we;return[ke,Math.max(ct(ke,tt),en(ke,tt)?-3.36:-100)+.069,tt]},W=z.seen?I:[1.1,.36,.098],Z=(1-je.smoothstep(H,29,39))*(z.seen?1.28:.79);for(let de=0;de<24;de++){let we=z.ranges[de],ze=z.ranges[de+1],ke=Math.sin(Math.PI*(de+.5)/24)**.67;for(let tt of[0,1])V(Ut=>{let cn=L(de,we*Ut),sa=L(de+1,ze*Ut);return[tt?sa:cn,tt?cn:sa,ke*Math.sin(Math.PI*Ut)**.64*(.56+.38*Math.exp(-((Ut*4-Ve%4)**2)*7))]},W,.118*Z,14)}for(let de of[0,24])V(we=>[L(de,we*z.ranges[de]),L(de===0?.2:23.8,we*z.ranges[de]),Math.sin(Math.PI*we)],W,Z*.33,22);if(z.seen||j.phase===2&&j.age<.51&&sc(j)){let de=j.phase===2?Math.min(j.age/.51,1):0;te(j.pos.clone().add(new fe(0,1,0)),F.clone().add(new fe(0,1,0)),.35+de*.93,I,Ve*14)}}for(let N of Zo)if(N.f>0&&N.f<1){let z=N.p.clone(),j=Math.sin(Math.PI*N.f);for(let H=0;H<9;H++){let K=H*2.4+N.f,L=z.clone().add(new fe(Math.cos(K)*.39,N.f*(.94+.44*Math.cos(H))+.08,Math.sin(K)*.24));ne(L,new fe(0,1,0),.14+.35*j,.036,A,j*1.62)}}}if(ia.length>=2){let N=ia.length,z=new $i(ia.map(H=>H.tip)),j=new $i(ia.map(H=>H.grip));for(let H=0;H<3;H++)V(K=>{let L=K*(N-1),W=ia[L|0],Z=ia[Math.min(N-1,(L|0)+1)],de=j.getPoint(K),we=z.getPoint(K),ze=1-Nt(W.age,Z.age,L%1)/.134,ke=.65+.49*Math.exp(-72*(Fe-nn[re])**2);return[H===2?we.clone().lerp(de,.12):we,we.clone().lerp(de,H===2?.157:H?.056:.48),ke*(ze*ze*(3-2*ze))*Math.sin(K*2.51)]},H===2?[.13,.55,.94]:H?[.77,1.77,2.28]:[.073,.49,.91],H?.85:.38,(N-1)*4)}if(Cn>.079&&F.y>-3.15&&Wt<0){let N=1-Cn;for(let z=0;z<9;z++){let j=St+z*2.4,H=.13+(.21+.31*Math.abs(Math.sin(z)))*N,K=F.clone().add(new fe(Math.sin(j)*H,.03+.096*Math.sin(N*3.1),Math.cos(j)*H));ct(K.x,K.z)>K.y||V(L=>[K.clone().addScaledVector(ka(j),.19*L),K.clone().add(new fe(.088,.093,.05)),Math.sin(3.14*L)],Ct>.33?[.59,.68,.78]:[.37,.234,.103],Cn*.59,4)}}let X=[.64,1.77,2.4],le=Fe-nn[re];function ne(N,z,j,H,K,L){let W=new fe().crossVectors(z,yt).normalize().multiplyScalar(H);V(Z=>{let de=N.clone().addScaledVector(z,(Z-.5)*j);return[de.clone().addScaledVector(W,Z-.83),de.clone().addScaledVector(W,1-Z),Math.sin(Z*Math.PI)]},K,L,4)}if(bt&&bt.age<1.13){let N=bt.age,z=Math.min(1,N*10,(1.13-N)*4);for(let j=0;j<3;j++)V(H=>{let K=H*1.1,L=K*6.8+j*2.09-N*13,W=.28+.54*K+.084*Math.sin(N*17+j+K*8),Z=bt.p.clone().add(new fe(Math.sin(L)*W,2.45*K+.12,Math.cos(L)*W));return[Z,Z.clone().add(new fe(0,.27-.15*K,0)),Math.sin(Math.PI*H)]},j===1?X:d,z*.69,42)}if(re>=3&&re<=6&&le>-.04&&le<.224){let N=(le+.04)/.264,z=re%2?1:-1,j=1.07+.84*Math.sqrt(N),H=At+z*(N-.51)*1.81;for(let K=0;K<2;K++)O(F,j-.12*K,K?.34:.045,.94+.18*N,H,2.6,d,(K?.44:.83)*Math.sin(N*Math.PI),z*(re===6?1.28:.64))}if(re===7&&le>0&&le<.29){let N=F.clone().addScaledVector(Ke,.49+Math.min(3.76,le*26));N.y+=.91,ne(N,Ke,1.6,.119,X,2*(1-le/.29));for(let z=0;z<2;z++)V(j=>{let H=F.clone().lerp(N,j);H.y+=.91*(1-j);let K=(z?.22:.06)*Math.sin(j*Math.PI);return[H,H.clone().add(new fe(Ke.z*K,K,-Ke.x*K)),Math.sin(j*Math.PI)]},X,1.04*(1-le/.29),12)}if(re===7&&le>=0&&le<.34)for(let N=0;N<2;N++)V(z=>{let j=z*7.6-19*le+N*Math.PI,H=.25*Math.sin(z*Math.PI),K=F.clone().addScaledVector(Ke,.28+z*Math.min(4.1,2.35+25*le));return K.x+=Ke.z*H*Math.cos(j),K.z-=Ke.x*H*Math.cos(j),K.y+=.94+H*Math.sin(j),[K,K.clone().add(new fe(0,.094,0)),Math.sin(z*Math.PI)]},X,1.06*(1-le/.34));if(Ia>0&&Gt){let N=2.72-Ia;N<.38&&O(Gt,.18+N*4.75,.18,.09,Da,3.65,X,1.55*(1-N/.38),.12);let z=(j,H)=>[Gt.x+Math.cos(Da)*j,Gt.y+H,Gt.z-Math.sin(Da)*j,-1,j*.25+.5,H/2.35,Math.min(1,Ia*5,(2.72-Ia)*6)];for(let j=0;j<12;j++){let H=j/3-2,K=H+1/3;b+42<=_a.length&&(_a.set([...z(H,0),...z(H,2.35),...z(K,0),...z(H,2.35),...z(K,2.35),...z(K,0)],b),b+=42)}for(let j of[-1,1])V(H=>{let K=.46*(1-H),L=H*7.6+Ve*3.2+j*1.73,W=j*(1.51+K*Math.cos(L)),Z=Gt.clone().add(new fe(W*Math.cos(Da),1.13+K*Math.sin(L)+.42*Math.sin(Ve*4+j),-W*Math.sin(Da)));return[Z,Z.clone().add(new fe(0,-.128,0)),Math.sin(H*Math.PI)]},X,.38*Math.min(1,Ia*4));for(let j=0;j<24;j++){let H=(Ve*(.77+.23*Math.sin(j))+.618*j)%1,K=1.86*Math.sin(61*j)+.14*Math.cos(7*H+j),L=Da,W=Gt.clone().add(new fe(K*Math.cos(L),.12+2.13*H,-K*Math.sin(L)));ne(W,new fe(Math.cos(L)*Math.sin(j+H*6),1,-Math.sin(L)*Math.sin(j+H*6)),.14,.026,X,1.3*Math.sin(H*3.14)*Math.min(1,Ia*4))}for(let j=0;j<4;j++){let H=(Ve*.86+j*.31)%1;V(K=>{let L=(K-.5)*3.41,W=Da,Z=Gt.y+H*2.17+.19*Math.cos(K*6.28+Ve*4+j)+.18*Math.sin(3.14*K),de=Gt.clone().add(new fe(L*Math.cos(W),0,-L*Math.sin(W))).addScaledVector(ka(W),.26*Math.sin(Math.PI*K)+.11*Math.sin(j+Ve*5+K*7));return[[de.x,Z,de.z],[de.x,Z-.18,de.z],Math.sin(K*3.14)*Math.sin(H*3.14)]},d,.29*Math.min(1,Ia*5))}}if(re===10&&Fe<.52){if(Fe>.058&&F.distanceToSquared(Tr)>.32){let N=Fe/.52;V(z=>{let j=F.clone().lerp(Tr,z);j.y+=.82+.25*Math.sin(z*5.5-N*6);let H=Ke.z*.14*Math.sin(z*4),K=-Ke.x*.14*Math.sin(z*4);return j.x+=H,j.z+=K,[j,j.clone().add(new fe(-H,.069,-K)),Math.sin(z*Math.PI)]},X,1.71*(1-N),22)}if(Fe>.058){let N=(Fe-.058)/.462;for(let z=0;z<2;z++)O(F,.47+N*.81,.12-.05*z,.34+N*.82,At+Math.PI*(z+N),2.49,X,1.06*(1-N),z?.58:-.58,.035)}for(let N=-1;N<=1;N++)V(z=>{let j=F.clone().lerp(Tr,z),H=Math.sin(z*7.1+Fe*7.5+N)*.3+N*.43;return j.x+=Math.cos(At)*H,j.z-=Math.sin(At)*H,j.y+=.87+.31*N+.38*Math.sin(z*4.34+Fe*7+N),[j,j.clone().add(new fe(0,.24,0)),Math.sin(z*3.14)]},d,.92*(1-Fe/.52));for(let N=0;N<14;N++){let z=(N*.618+Fe*.86)%1,j=F.clone().lerp(Tr,z);j.x+=Ke.z*Math.cos(N*9)*.48,j.z-=Ke.x*Math.cos(N*9)*.48,j.y+=.86+.66*Math.sin(N*4+Fe*6),ne(j,Ke,.46,.024,X,Math.sin(z*Math.PI)*1.7*(1-Fe/.52))}}if(re===11&&Fe>.32&&Fe<1.52&&nt){let N=(Fe-.32)/.295%1;O(nt.pos,1.13+.94*N,.29,.42+1.29*N,St+N*4,4.83,d,1.06*Math.sin(N*3.14),Xa%2?1.62:-1.62)}if(re===11&&nt&&Fe>.25&&Fe<1.61){let N=Fe-.25,z=nt.pos,j=Math.min(1,N*7,(1.61-Fe)*6);for(let H=0;H<3;H++)V(K=>{let L=K*4.18+N*6+H*2.094,W=.83+.36*K+.36*N,Z=z.clone().add(new fe(Math.sin(L)*W,.04+K*2.73+.17*Math.cos(Ve*6+H),Math.cos(L)*W));return[Z,Z.clone().add(new fe(.07*Math.sin(L),.18,.07*Math.cos(L))),Math.sin(K*Math.PI)*j]},H===2?X:d,.39,38)}for(let N of xt){let z=Ve-N.hardHit;if(z>=0&&z<.419){let L=z/.419,W=N.hitAngle,Z=(1-L)**1.5;for(let de=0;de<3;de++)O(N.pos,.52+1.48*Math.sqrt(L)+de*.097,.28-de*.098,.08+.11*de,W+de*2.09-1.9*L,1.65,de===2?X:d,.83*Z,.16,.045)}let j=N.pos.clone().add(new fe(0,N.role===4?3.04:2.34,0)),H=j.applyMatrix4(Ma),K=Wt<0&&N.hp>0&&N.pos.distanceTo(F)<15&&H.z>0&&H.z<1&&Math.abs(H.x)<1&&Math.abs(H.y)<1;if(N.label.hidden===K&&(N.label.hidden=!K),K){let L=N.role===4;N.label.style.transform="translate3d("+(1+H.x)*50+"vw,"+(1-H.y)*50+"vh,0) translate(-50%,-100%)",N.uiHP!==N.hp&&(N.uiHP=N.hp,N.label.innerHTML=(L?"\u76D1\u519B":N.role===2?"\u5F13\u536B":"\u7981\u519B")+'<i style="width:'+N.hp/N.max*100+'%"></i>')}if(N.order&&N.hp>0){let L=N.order;L.targets.forEach((W,Z)=>{let de=L.t-Z*.216;if(de<0)return;let we=L.radius,ze=Math.min(1,de/1.13);if(de<1.13){te(N.pos.clone().add(new fe(0,1.54,0)),W.clone().add(new fe(0,.13,0)),.29+.73*ze,I,de*18),O(W,we,.17,.087,0,6.284,I,.85+ze*.71),O(W,we*ze,.14,.111,0,6.284,A,ze*1.29);for(let ke=0;ke<4;ke++)O(W,we*.88,.062,.125,de*1.47+ke*1.571,1.31,A,.9)}else if(de<1.62){let ke=(de-1.13)/.49;O(W,we*Math.sqrt(ke),.44,.11+.32*(1-ke),de,6.284,I,(1-ke)*3,.05,.081),O(W,we,.32,.14,de*3,6.284,A,(1-ke)*1.8)}})}else if(N.phase===2&&N.role!==2&&N.hp>0){let L=N.age/.54;if(N.role===4&&N.age>.43&&N.age<.91){let W=(N.age-.43)/.48;for(let Z=0;Z<2;Z++)O(N.pos,1.12+3.1*Math.sqrt(W)-Z*.19,.34-Z*.21,.14+.4*(1-W),N.yaw,4.76,Z?A:I,1.31*(1-W),-.12,.058)}O(N.pos,N.role===4?4.1:2.4,.22,.085,0,6.284,I,Math.min(L,1)*Math.max(0,1.9-L)),L>.66&&O(N.pos,1.8+(L-.66)*.83,.34,1.03,N.yaw,3.1,N.role===4?A:I,Math.max(0,1.7-L),.83)}}for(let N=Ii.length-1;N>=0;N--){let z=Ii[N];if(z.age+=o,z.age>.36){Ii.splice(N,1);continue}let j=z.age/.36,H=z.heavy?1.38:1;if(!z.block&&j<.72){let L=j/.72;O(z.p,(.19+.72*Math.sqrt(L))*H,.135*H*(1-L),0,z.bearing+z.side*(1.1+L),2.25,z.heavy?[2.5,1.42,.51]:X,1.21*(1-L)**1.4,z.side*.81*H)}let K=new fe(Math.cos(z.bearing),0,-Math.sin(z.bearing));if(j<.6){let L=new fe().crossVectors(yt,K).normalize(),W=(1-j/.6)**1.6;if(j<.36){let Z=K.clone().multiplyScalar(z.side*.83).addScaledVector(L,.57);for(let de of[-1,1])ne(z.p,Z.clone().multiplyScalar(de),(.31+.78*Math.sqrt(j))*H,.095*(1-j),z.block?X:[2.5,2.2,1.7],2.8*(1-j/.36))}if(z.heavy||z.block){let Z=H*(.19+1.07*Math.sqrt(j));for(let de of[-1,1])V(we=>{let ze=de*(we*2.17+.45)+j*2.2,ke=K.clone().multiplyScalar(Math.cos(ze)).addScaledVector(L,Math.sin(ze));return[z.p.clone().addScaledVector(ke,Z),z.p.clone().addScaledVector(ke,Z-.11*Math.sin(we*Math.PI)),Math.sin(we*Math.PI)]},z.block?X:A,1.77*W,16)}for(let Z=0;Z<2;Z++)V(de=>{let we=de*6.283,ze=z.side*.82,ke=H*(.06+Math.sqrt(j)*.76)*(Z?.64:1),tt=K.clone().multiplyScalar(Math.cos(we)*ke).addScaledVector(L,Math.sin(we)*ke*(z.block?1:.65));return[z.p.clone().add(tt),z.p.clone().addScaledVector(tt,Z?.39:.86),z.block?1:.61+.37*Math.cos(we*2+ze)]},Z?A:X,W*(Z?.72:1.63),24)}if(j<.52)for(let L of[-1,1]){let W=K.clone().multiplyScalar(L*.88).setY(z.side*(L===1?.57:.96)).normalize();ne(z.p,W,H*(L===1?1.94:1.06)*Math.sin(Math.PI*Math.sqrt(j/.52)),L===1?.13:.076,L===1?X:A,5*(1-j/.52))}for(let L=0;L<(z.heavy?15:8);L++){let W=2.39996*L+j*.34,Z=K.clone().multiplyScalar(Math.cos(W)).setY(Math.sin(W)*.85+.25).addScaledVector(ka(z.bearing),Math.cos(L*1.94)*.58),de=z.p.clone().addScaledVector(Z,(.17+1.48*j*(1.42-.63*j))*(.7+.39*Math.cos(L*3.22))*H);de.y-=j*j*.61,Z.y-=j*.6,ne(de,Z,.038+.44*(1-j)**2,.019+.028*(1-j),z.block||L%4===0?X:A,4*(1-j)**1.35)}}for(let N of Wn)if(!(N.age<0||N.age>1.78))for(let z=0;z<21;z++){let j=(N.age-.014*z)/(1+.46*Math.abs(Math.cos(z*3.7)));if(j<=0||j>=1)continue;let H=N.height*(.37+.51*(z*.618%1)),K=N.age,L=ka(N.dir+Math.sin(z*4.21)*.83),W=N.p.clone().addScaledVector(L,H*(.12+j*.67));W.y=Nt(N.p.y+H,ct(W.x,W.z),j*j),W.x+=.23*Math.sin(K*5+z),L.y=Math.sin(z+8*K),ne(W,L,.105,.058,z%3?[.24,.39,.067]:[.46,.29,.084],1-j*j)}for(let N of En)V(z=>{let j=N.p.clone().addScaledVector(N.dir,-z*1.95);return[j,j.clone().add(new fe(0,.126,.04)),1-z]},I,4,8);if(Wt<0){for(let N of ec)if(N.distanceTo(F)<36)for(let z=0;z<3;z++)O(N,1.7+z*.12,.137,.12+.045*z,Ve,6.284,A,.6+.32*Math.sin(Ve*3+z));for(let[N,z]of yr.entries())!vr.has(N)&&z.distanceTo(F)<16&&O(z,.19,.085,1.53+.08*Math.sin(Ve*2),Ve*3,4.7,A,1.32,.21)}for(;wn.length&&Ve-wn[0].start>.73;)wn.shift();for(let{x:N,z,power:j,type:H,start:K,axis:L}of wn){let W=Ve-K,Z=H==="foot",de=H==="strike",we=H==="land",ze=Math.sqrt(j),ke=N*3.71+z*1.18+K*19.6,tt=(Z?.32:de?.55:.46)*ze,Ut=W/tt;if(Ut>=1||W<0)continue;let cn=[.64,.87,.97],sa=.54+.45*Math.sin(Math.PI*Ut),li=L+(Z?Math.PI:de?.12:0),Lr=we?Math.PI:de?1.55:1.24;for(let ln of[-1,1])V(Ya=>{let He=li+ln*(.12+Lr*Ya),Ie=Math.sin(He*9.5+ke)*.22+.67+.14*Math.sin(He*23+ke),da=.065+W*(Z?1.03:2.24)*(.59+.61*Ie),Et=4*Ut*(1-Ut)*Ie*(Z?.155:de?.43:.36)*j,$e=N+da*Math.sin(He),Qt=z+da*Math.cos(He)+W*.17;return[[$e,-3.344+Et,Qt],[$e-.11*Math.sin(He),-3.352+Et*.46,Qt-.11*Math.cos(He)],Math.sin(Math.PI*Ya)*je.smoothstep(Ie,.41,.81)]},cn,sa*(1-Ut)*.93,Z?12:28);for(let ln=0;ln<(Z?10:de?33:21);ln++){let Ya=ke+2.39996*ln,He=li+Math.sin(Ya)*Lr+.23*Math.cos(ln*5.8),Ie=tt*(.79+.19*Math.cos(5.23*Ya));if(W>Ie)continue;let da=(Z?1.45:2.88)*(.69+.32*Math.sin(Ya*3.7)),Et=Math.sin(He)*da,$e=Math.cos(He)*da+.18,Qt=new fe(N+W*Et,-3.33+W*(Ie-W)*7.8,z+W*$e);ne(Qt,new fe(Et,7.8*(Ie-2*W),$e).normalize(),.045+.055*Math.abs(1-2*W/Ie),.014+.014*Math.abs(Math.cos(Ya)),cn,(1-Ut)*2.9)}}if(!b)return;c.writeBuffer(Vh,0,_a,0,b);let xe=n.beginRenderPass({colorAttachments:[{view:rn(Ga),loadOp:"load",storeOp:"store"}],depthStencilAttachment:{view:rn(vn),depthLoadOp:"load",depthStoreOp:"store"}});xe.setPipeline(Gh),xe.setBindGroup(0,Qf),xe.setVertexBuffer(0,Vh),xe.draw(b/7),xe.end()}let Vs=0,Xm=performance.now(),Jm=0,eu=$(qe.getBindGroupLayout(0),Xn[0]),Hh=a.createQuerySet({type:"occlusion",count:1}),Wh=a.createBuffer({size:256,usage:h.QUERY_RESOLVE|h.COPY_SRC}),tu=Array.from({length:4},()=>a.createBuffer({size:8,usage:h.MAP_READ|h.COPY_DST})),Hs=-100,Nr=!0,qh=new fe,Xh=new fe,wc=0;function au(n){let o=tu[It%4];if(o.mapState!=="unmapped")return;let b=n.beginRenderPass({colorAttachments:[],depthStencilAttachment:{view:rn(vn),depthReadOnly:!0},occlusionQuerySet:Hh});b.setPipeline(qe),b.setBindGroup(0,eu),b.beginOcclusionQuery(0),b.draw(4),b.endOcclusionQuery(),b.end(),n.resolveQuerySet(Hh,0,1,Wh,0),n.copyBufferToBuffer(Wh,0,o,0,8);let d=wc,A=It,I=Re.clone(),E=yt.clone();return()=>o.mapAsync(GPUMapMode.READ).then(()=>{d===wc&&A>Hs&&(Nr=new BigUint64Array(o.getMappedRange())[0]>0n,Hs=A,qh.copy(I),Xh.copy(E)),o.unmap()}).catch(()=>{Nr=!0})}function Jh(n){Th(n),Gf(),Pa=Na=0;let o=a.createCommandEncoder();if(rh=nh[dr.run(o,n)],Vo||(Ui(o,4),Vo=!0),si&&Ui(o,1,!1,!0),o.copyTextureToTexture({texture:Ho},{texture:Jn},[i,i]),Ui(o,1),zs&&at[55]>.01){let E=o.beginComputePass();if(E.setPipeline(pf),E.setBindGroup(0,qo),E.dispatchWorkgroups(16,8,16),E.end(),o.copyTextureToTexture({texture:Ai,origin:[0,0,320]},{texture:Yl},[128,32,64]),Zl){let V=o.beginComputePass();V.setPipeline(Zl),V.setBindGroup(0,qo),V.dispatchWorkgroups(16,8,16),V.end()}}if(gc){let E=o.beginComputePass();E.setPipeline(ko),E.setBindGroup(0,qo),E.dispatchWorkgroups(40,12,40),E.end()}It||(wc++,Nr=!0,Hs=-100);let b=tn.setFromProjectionMatrix(Ma,Aa).intersectsBox(Of)&&Ch(kr,!1),d=b&&(Nr||It-Hs>6||Re.x>16||qh.distanceToSquared(Re)>.85||Xh.dot(yt)<.9997);je.smoothstep(xn,.018,.744)>.01&&Xl(o,3),pc=d&&Ch(jt,!0),pc&&Xl(o,2),Ui(o,0);let A=b&&Re.x<17&&(It%4===0||!Nr)?au(o):null;if(d){let E=[kr.x,kr.y,0];o.copyTextureToTexture({texture:Ga,origin:E},{texture:fs,origin:E},[kr.w,kr.h]),o.copyTextureToTexture({texture:vn},{texture:ds},[ot,it]),Ui(o,0,!0)}la.noFX||(Yf(o),$f(o,n));function I(E,V,...O){let te=o.beginRenderPass({colorAttachments:O.map(X=>Bs(X))});te.setPipeline(E),te.setBindGroup(0,V),te.draw(3),E===xi&&Ct>.012&&(te.setPipeline(vi),te.draw(4,Math.ceil((t?5600:17200)*Ct))),E===ts&&(te.setPipeline(Lo),te.draw(4,ys.length)),te.end()}I(yi,Jo,ps,ms),I(aa,Jo,us),I(ts,ih,bs),I(xi,sh[Vs],S.getCurrentTexture(),gs[1-Vs]),Vs=1-Vs,c.submit([o.finish()]),A?.(),It++,Zd={alertSeen:Ci,cone:nc[0].ranges[12],ripples:_n.filter(E=>Ve-E[2]<.6&&E[3]>0).length,edict:xt[4].order?.targets.length||0,felled:Wn.filter(E=>E.age>=0).length,treeCount:Wn.length,marks:_n.filter(E=>Ve-E[2]<.85&&E[3]<0).length,cameraLength:Mn,showRiver:d,mirrorNeeded:pc,parries:oc,bag:[...vt.bag],doors:Qn.map(E=>E.f),sounds:u.ready(),clip:Ae,action:re,charge:Rn,cool:Array.from(Ca),fx:Ka.length,attack:Fe,gpu:e.info?.architecture,vendor:e.info?.vendor,W:gi.width,H:gi.height,hp:Va,enemy:xt.map(E=>E.hp),drawCount:Pa,faces:Na,eye:Re.toArray(),hero:F.toArray(),view:Wt,frame:It}}function Kh(){vt.draw(),qa("hud").classList.toggle("modal",!!vt.page||!!an)}Sr(ta.has("view")?Number(ta.get("view")):-1),!ta.has("test")&&!ta.has("play")&&!ta.has("view")&&Cs("hall");function nu(n,o){let b=q[n];if(!b.refine)return;let d=b.complete.reduce((V,O)=>V+O,0),A=new Uint8Array(b.count*20),I=new Uint8Array(d*4),E=b.refine[2];mn.decodeVertexBuffer(A,b.count,20,o.subarray(0,E)),mn.decodeIndexBuffer(I,d,4,o.subarray(E)),c.writeBuffer(cr,20*b.vert,A),c.writeBuffer(_i,4*b.ind,I),b.parts=b.complete,b.refine=null;for(let V of Dh)V.materials=null,V.bundle=null}async function Yh(n){let o=ja("#quality");n&&!t&&(o.hidden=!1),await wt.finish(t?nu:(b,d)=>Ye(b,d,!0),n),t&&(oi.set(5,5,5),Vo=!1),t||(os=zl(),jo=Bl(0),oi.set(5,5,5)),o.hidden=!0}ta.has("test")||ta.has("play")||ta.has("view")?await Yh(!1):Yh(!0).catch(()=>{let n=ja("#quality");n.hidden=!1,n.textContent=t?"\u8FDC\u666F\u8F7D\u5165\u4E2D\u65AD \xB7 \u5F53\u524D\u53EF\u7EE7\u7EED\u6E38\u73A9":"\u9AD8\u6E05\u6750\u8D28\u8F7D\u5165\u4E2D\u65AD \xB7 \u5F53\u524D\u53EF\u7EE7\u7EED\u6E38\u73A9"}),window.probe={...ta.has("test")?{hurt:Ps,guards:xt,aim:()=>({angle:At,wall:Da,focus:xt.indexOf(nt),dir:Ke.toArray(),move:Ah(),fx:Ka.map(n=>[n.id,n.dir])})}:{},logbook:vt,climate:kt,command:Cs,getState:()=>({elapsed:ti,hp:Va,observer:an,heading:St,hold:Wa,yaw:oa,move:ca,clock:Zn,wind:Ms,rain:Ct,standing:xn,air:Bt,near:Yt}),choose:Sr,frameDraw:Jh,done:()=>c.onSubmittedWorkDone(),stats:()=>Zd,travel:mr,simulate:Th,act:Rr,hero:F,canvas:gi},ja("#intro").hidden=!0,qa("hud").hidden=ta.has("test");let Dr=performance.now(),Sc=0;document.addEventListener("visibilitychange",()=>{As(),vt.resetPointers(),Dr=performance.now()});function Fr(n){if(Ro)return;if(document.hidden){Dr=n,requestAnimationFrame(Fr);return}if(xa||vt.page&&!["hall","env"].includes(vt.page)){Dr=n,ni=0,Kh(),requestAnimationFrame(Fr);return}if(Sc>=(t?2:3)){requestAnimationFrame(Fr);return}(!ni||n-ni>1600)&&(ni=n,Is=0),n-ni>=600&&(wh=Math.round(Is*1e3/(n-ni)),Is=0,ni=n),Is++,Sc++;let o=Ot((n-Dr)*.001,.001,.083);Dr=n,Jh(o),c.onSubmittedWorkDone().then(()=>Sc--),Kh(),requestAnimationFrame(Fr)}ta.has("test")||requestAnimationFrame(Fr)}jm().catch(Io);window.addEventListener("error",u=>Io(u.message));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

const {sin,cos,PI,sqrt,abs,pow,floor,min,max}=Math, tau=2*PI;
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],unit=a=>mul(a,1/(sqrt(dot(a,a))||1)),mix=(a,b,t)=>add(a,mul(sub(b,a),t)),off=(p,a,x,b,y)=>add(p,add(mul(a,x),mul(b,y))),clamp=(x,a=0,b=1)=>min(b,max(a,x)),polar=(a,b,t)=>add(mul(a,cos(t)),mul(b,sin(t)));
const O=[0,0,0],X=[1,0,0],Y=[0,1,0],Z=[0,0,1];
const len=a=>Math.hypot(...a), dist=(a,b)=>len(sub(a,b)),sqr=v=>dot(v,v),sq=(a,b)=>sqr(sub(a,b));
const planes=[[X,Y],[Z,Y],[X,Z]];
function frameOf(a){return a.length===2?planes[a[0]]:[unit(a[2].slice(0,3)),unit(a[2].slice(3,6))]}
function rng(seed){let v=seed>>>0;return ()=>{v=(Math.imul(1664525,v)+1013904223)>>>0;return v/4294967296}}
function axes(d){let u=unit(cross(d,abs(d[2])<.8?Z:Y));return [u,cross(d,u)]}
const sources=[{"p":[[-0.103076,0.973661,-0.270013],[1.426285,-0.606537,-0.660902],[-0.037228,0.678578,0.075462],[-0.381283,0.438993,-0.257581],[1.629802,0.307034,-1.211929],[0.57501,-0.62478,0.19227],[1.14022,0.085822,-1.446949],[0.970347,-1.151896,-0.339874],[1.553788,-1.104547,-0.418443],[2.463138,-1.580493,0.82763],[1.992756,-1.704766,0.617803],[2.23646,-1.932563,1.119295],[2.673068,-1.713868,1.276358],[-0.289555,1.030864,0.147486],[-0.517101,1.430222,0.224365],[-0.452334,1.11004,0.531826],[-0.833119,2.267015,1.351485],[-1.344064,1.352717,0.833903],[-1.846321,1.026846,0.318722],[-0.087872,-0.04842,-0.499076],[-1.966892,0.498539,0.389558],[-2.016697,0.750215,-0.08468],[1.418362,0.272944,-1.74201],[2.253877,0.883647,-1.668871],[1.806319,0.525634,-1.512731],[-0.307407,2.353009,1.627127],[0.052606,2.243366,1.244748],[-2.656728,0.559816,-1.001863],[-2.218793,0.596156,-1.248235],[-1.397313,0.12315,-2.47007],[-1.414745,0.580756,-2.307839],[-2.464221,0.091904,-0.681134],[-2.567961,0.244783,-1.247354],[-1.370485,1.579886,1.388334],[-1.621288,1.883765,1.714504],[-1.022913,0.254328,-2.521634],[-0.993669,0.845556,-2.41992],[-0.498292,0.921303,-2.261855],[-1.677989,1.293292,1.765947],[0.11122,0.40984,-0.293415],[-1.133557,-0.137345,-2.792277],[0.07192,0.778312,-3.107107],[0.285932,0.387595,-3.41856],[0.546434,0.808846,-3.230786],[1.264966,0.593765,-3.309616],[0.814129,0.321621,-3.417602],[-1.317171,-0.67747,-3.108292],[-1.814723,0.71218,1.746822],[-1.432433,0.215865,0.986394],[-0.889137,0.093199,1.135185],[-1.040067,-2.367181,-3.174208],[2.898329,-1.78659,1.785894],[-0.966445,-1.91786,-2.712164],[0.22499,1.700827,0.887718],[-1.28718,-2.986625,-4.165812],[-0.3797,-1.90366,-1.91869],[-0.886845,-2.380417,-2.69293],[0.643739,1.533522,0.817256],[1.230177,1.945052,0.306439],[-0.717901,-0.041178,0.645312],[3.13179,-1.461008,2.467466],[-0.433394,-0.064347,1.154575],[-0.238288,-0.472151,1.453132],[-0.895625,-2.266294,-2.109565],[0.342319,1.286543,0.690317],[0.342528,0.734215,0.957885],[0.473822,0.969571,1.322192],[0.686949,1.415328,1.659938],[1.016882,1.603066,1.874835],[-0.158423,1.615791,0.667334],[-0.56639,-1.36533,-3.14486],[3.146692,-0.867259,2.392777],[3.015168,-0.623033,1.930137],[1.356033,2.288024,-0.168454],[-0.677548,-0.843051,1.564574],[-0.464305,-0.999717,2.309497],[-0.972255,-1.004503,2.699053],[-1.601957,-1.03949,2.867703],[-2.175453,-1.061794,2.795092],[-2.329243,-0.540552,2.543006],[-2.29055,-0.43324,1.958992],[-2.35987,-0.58211,1.463903],[-0.489499,1.233924,-1.55138],[0.010275,1.385685,-1.517132],[-0.421167,1.330991,-1.109838],[-1.179162,-0.769061,1.292579],[-1.188369,-0.077207,0.823437],[-0.292496,1.4056,-0.106777],[-1.261201,-0.333413,-3.327082],[2.12936,-1.64812,1.81637],[-2.731256,-0.972909,2.594268],[-0.739745,-0.40222,-3.048251],[-2.577781,-0.717765,1.779766],[-0.247583,-0.689132,-3.27817],[1.44513,-1.64054,2.04923],[0.675854,-2.022317,1.580349],[0.838704,-2.400588,1.485127],[2.810607,-0.023953,2.162301],[0.420593,-2.162234,1.156424],[2.621911,0.45441,2.064494],[2.995549,0.815793,2.171832],[2.429017,0.80931,2.323567],[2.826431,1.083052,2.534381],[-0.514758,-2.519269,-2.357503],[3.11088,1.38175,2.924845],[-2.984147,0.76895,-1.342494],[1.64298,2.621794,0.324716],[-0.498131,-0.738022,-3.738581]],"e":[[38,33],[12,9],[3,2],[8,1],[19,3],[6,4],[7,1],[8,7],[4,24],[10,9],[11,10],[29,35],[2,13],[24,22],[103,56],[87,13],[19,39],[64,57],[0,13],[20,18],[21,20],[22,4],[6,22],[76,75],[69,53],[26,25],[82,84],[28,27],[12,11],[32,27],[11,9],[32,28],[96,95],[34,33],[35,30],[36,35],[40,29],[86,49],[0,2],[52,56],[95,98],[42,41],[43,42],[90,79],[45,43],[46,40],[44,45],[74,85],[49,48],[46,88],[107,93],[52,50],[13,15],[102,101],[68,67],[30,36],[18,21],[13,14],[59,49],[102,100],[61,59],[48,86],[63,56],[2,39],[57,53],[14,15],[67,66],[91,40],[14,87],[50,56],[45,42],[72,71],[39,3],[74,62],[49,61],[62,61],[66,65],[78,77],[23,24],[37,36],[81,80],[35,40],[29,30],[84,83],[92,81],[86,59],[83,82],[88,40],[105,27],[87,0],[91,88],[92,80],[93,91],[73,106],[41,43],[64,53],[51,12],[98,96],[104,102],[100,99],[101,100],[99,101],[103,63],[97,99],[105,28],[106,58],[107,91]]},{"p":[[-0.104228,0.972604,-0.270964],[1.426285,-0.606537,-0.660902],[-0.037946,0.678836,0.075511],[-0.381722,0.438976,-0.257613],[1.629802,0.307034,-1.211929],[0.57501,-0.62478,0.19227],[1.14022,0.085822,-1.446949],[0.970347,-1.151896,-0.339874],[1.553788,-1.104547,-0.418443],[2.432972,-1.608623,0.720881],[1.922425,-1.672354,0.596957],[2.203933,-1.892283,1.080042],[2.67893,-1.717409,1.15548],[-0.290995,1.03087,0.146316],[-0.502631,1.43746,0.230902],[-0.463388,1.10349,0.527748],[-0.82569,2.26823,1.35538],[-1.344064,1.352717,0.833903],[-1.846321,1.026846,0.318722],[-0.087987,-0.048298,-0.498981],[-1.966892,0.498539,0.389558],[-2.016697,0.750215,-0.08468],[1.418362,0.272944,-1.74201],[2.253877,0.883647,-1.668871],[1.806319,0.525634,-1.512731],[0.116126,2.150204,1.701329],[0.096605,2.08578,1.16865],[-2.656728,0.559816,-1.001863],[-2.218793,0.596156,-1.248235],[-1.411697,0.113109,-2.471414],[-1.445249,0.572614,-2.319571],[-2.464221,0.091904,-0.681134],[-2.567961,0.244783,-1.247354],[-1.370485,1.579886,1.388334],[-1.621288,1.883765,1.714504],[-1.035998,0.246436,-2.500721],[-1.045257,0.846971,-2.473957],[-0.05133,0.823259,-2.711283],[-1.677989,1.293292,1.765947],[0.110807,0.410053,-0.293225],[-1.134253,-0.136089,-2.790298],[0.262942,0.69435,-3.13823],[0.322134,0.702512,-3.680315],[0.72336,0.659745,-3.318217],[1.29288,0.792953,-5.071079],[0.805934,0.648765,-3.888793],[-1.316783,-0.676238,-3.107042],[-1.814723,0.71218,1.746822],[-1.432433,0.215865,0.986394],[-0.889137,0.093199,1.135185],[-0.950569,-1.825217,-2.929489],[3.023897,-1.833953,2.067799],[-1.03124,-1.838938,-2.276018],[0.213939,1.698496,0.924422],[-0.499763,-1.580738,-2.358078],[-0.370978,-1.927128,-1.886686],[-0.855153,-2.174341,-2.555035],[0.628916,1.522778,0.8518],[1.230177,1.945052,0.306439],[-0.717901,-0.041178,0.645312],[3.134773,-1.399694,2.466375],[-0.433394,-0.064347,1.154575],[-0.238288,-0.472151,1.453132],[-0.949197,-2.609241,-2.156063],[0.322961,1.268628,0.752672],[0.324468,0.873097,0.86583],[0.450859,0.939071,1.295287],[0.730273,1.368592,1.678146],[0.587889,1.931533,1.816506],[-0.162386,1.615455,0.691197],[-0.56639,-1.36533,-3.14486],[3.098893,-0.776499,2.358993],[2.901452,-0.350328,1.883236],[1.356033,2.288024,-0.168454],[-0.677548,-0.843051,1.564574],[-0.464303,-0.999717,2.309496],[-0.972252,-1.004503,2.699052],[-1.626417,-1.040439,2.864634],[-3.48144,-1.373263,3.890757],[-2.801147,-0.931889,2.990226],[-2.301587,-0.490908,2.05101],[-2.35051,-0.551128,1.533561],[-0.489573,1.234178,-1.551424],[0.010411,1.38522,-1.51705],[-0.421228,1.331201,-1.109875],[-1.179162,-0.769061,1.292579],[-1.188369,-0.077207,0.823437],[-0.290711,1.405791,-0.107796],[-1.26201,-0.33166,-3.325303],[2.129359,-1.648119,1.816369],[-3.146591,-1.117042,3.323006],[-0.740634,-0.40115,-3.046544],[-2.589431,-0.726395,1.812476],[-0.248555,-0.688194,-3.276635],[1.44513,-1.64054,2.04923],[0.675854,-2.022317,1.580349],[0.838704,-2.400588,1.485127],[2.947509,-0.276878,2.276168],[0.420593,-2.162234,1.156424],[2.751871,0.08697,1.966175],[2.580203,0.498466,1.637304],[2.566825,0.488899,2.18469],[2.382443,0.843841,1.8521],[-0.520411,-2.551,-2.435054],[1.385314,1.345048,2.094024],[-2.984147,0.76895,-1.342494],[1.64298,2.621794,0.324716],[-0.499186,-0.737039,-3.736995]],"e":[[38,33],[12,9],[3,2],[8,1],[19,3],[6,4],[7,1],[8,7],[4,24],[10,9],[11,10],[29,35],[2,13],[24,22],[103,56],[87,13],[19,39],[64,57],[0,13],[20,18],[21,20],[22,4],[6,22],[76,75],[69,53],[26,25],[82,84],[28,27],[12,11],[32,27],[11,9],[32,28],[96,95],[34,33],[35,30],[36,35],[40,29],[86,49],[0,2],[52,56],[95,98],[42,41],[43,42],[90,79],[45,43],[46,40],[68,25],[74,85],[49,48],[46,88],[107,93],[52,50],[13,15],[102,101],[37,41],[30,36],[18,21],[13,14],[59,49],[102,100],[61,59],[48,86],[63,56],[2,39],[57,53],[14,15],[65,64],[91,40],[14,87],[50,56],[45,42],[72,97],[39,3],[74,62],[49,61],[62,61],[66,65],[78,90],[23,24],[26,53],[81,80],[35,40],[29,30],[84,83],[92,81],[86,59],[83,82],[88,40],[105,27],[87,0],[91,88],[92,80],[93,91],[73,106],[41,43],[64,53],[71,97],[98,96],[72,99],[100,99],[101,100],[99,101],[103,63],[97,99],[105,28],[106,58],[107,91]]}];
const names=["अक्षरं","परमात्मा","अव्यक्ताकाशरूपः","प्रवणतागतिः","परमाकर्षकः","तापमानचरः","अग्निमुखहविर्वहः","क्षेत्रं","क्षेत्रसाक्षी","क्षेत्रलीलः","सहस्राक्षः","सहस्रसन्धिमुखः","सहस्रायामः","यन्त्रपुरीविद्युदग्निः","यन्त्रपुरीजीवः","यन्त्रपुर्यात्मा","ज्यामितिमयः","वक्रतारूपः","पुटितप्रपञ्चः","आकाशरन्ध्रकृत्","वलयस्मृतिः","शङ्खावर्तः","क्रमविकासः","स्फटिकस्मृतिबिन्दुः","गूढलयः","अनुनादमयः","स्वरशलाकाधरः","तृतीयनादः","प्रतिध्वनिदर्पणः","अनन्तदर्पणसभा","अन्धकारगुञ्जनः","तृतीयघटिकाचरः","शब्दब्रह्म","पश्यन्ती","वाग्गर्भः","सर्ववाक्यजननी","अनुक्तसर्ववाक्","अजातकविः","मानवस्मृतिसागरः","पितृवाङ्मयः","सर्वार्थसन्धिः","सर्ववक्तृवक्ता","सर्वमुखः","अमुखः","तरङ्गकोटिसमुद्रः","उच्छिष्टाक्षरकिण्वः","श्रोतृमुखे प्रथमजः","विस्मृतिः","विस्मृतिपारगः","बीजबीजाणुरूपः","कवकतन्तुपुरी","सहस्रजपाप्रियः","प्रवालभित्तिवासी","सुवर्णकोशसागरः","विहगलहरिः","अनामातिथेर्नामग्राही","भित्तिद्वारीकरः","अपूर्णशिखरः","अन्तरालवासी","स्खलनरूपः","गीतनाट्यप्रियः","सूत्रपुत्तलिकाचरः","सूत्रधारः","कवचस्थभूतः","प्रकटव्यक्तः","निगूढाव्यक्तः","मार्जकवेषगूढः","नटवेषचरः","नाट्यमोहिनी","प्रवादप्रवर्तकः","उपांशुवक्ता","अश्रुतनामप्रियः","देवीजृम्भासम्भवः","असंगतिरूपः","अस्तिनास्तिविहारः","सीमातीतनाथः","योगमाया","श्मशानकालिका","कल्पान्तकान्तः","शून्यकान्तः","शून्यविलासिनी","एकपक्षदेवः","दीर्घस्निग्धरजतकेशः","महोल्कावाहकः","ब्रह्माण्डनागावाहकः","मायाविदूषकदेवः","युगान्ताट्टहासः","अनाममनोहरराक्षसः","सर्ववीरमित्रं","व्यूहसरस्वती","धूर्तकान्तः","अमुखमार्जारीमहाकाली","विश्रान्तभल्लूकनटराजः","पाटलशशकमहिषासुरः","हिमश्वेतरावणः","तूलश्वानान्तर्गूढमहामाया","तूलश्वानान्तर्गतानन्तकृष्णविवरः","मृदुप्रतिमाप्रियः","गाढतैलतलितखरकुक्कुटप्रियः","द्वादशमुद्रः","महामुद्रा","जन्मान्तरसमयधरः","त्रिलोकसमयपालकः","तथापिस्थितः","पुनर्मिलनबीजम्","","",""];
// Four one-based name numbers, selected by both endings of IV, are out of reach.
const seats=[45,55,79,105].map(k=>k-1);
const pearls=names.map((n,i)=>i).filter(i=>!seats.includes(i));
const paint=[[255,118,62],[55,241,198],[212,141,255],[255,215,88]];
const rgb=(c,a=1)=>'rgba('+c.map(q=>clamp(Math.round(q),0,255)).join(',')+','+clamp(a)+')';
const who=(p,q)=>{let d=q.map(k=>sq(k,p));return d.indexOf(min(...d))};
function positions(body,court,custom=null){
 let p=sources[body].p.slice(),q=custom||seats.map(i=>mix(sources[0].p[i],sources[1].p[i],court));
 seats.forEach((i,k)=>p[i]=q[k]);
 return {p,q,dest:p.map(x=>who(x,q))}
}
const pair=[positions(0,0),positions(1,1)];
const tally=(list,f)=>seats.map((_,k)=>list.filter(i=>f.dest[i]===k).length);
const flipped=(list,f,h)=>list.filter(i=>f.dest[i]!==h.dest[i]).length;
const tickPhase=i=>((i+1)*2.39996323);
const poses=[[.213,.211],[2.258,-.12],[4.323,-.105]];
const eyeAt=n=>({yaw:poses[n][0],pitch:poses[n][1],zoom:1});
function lens(W,H,c){
 const S=min(W,H)/9.65*c.zoom,m=sin(c.yaw),n=cos(c.yaw),l=sin(c.pitch),o=cos(c.pitch);
 const rot=p=>{
  const z=p[2]*n-p[0]*m;
  return [p[0]*n+p[2]*m,o*p[1]-l*z,l*p[1]+o*z]
 };
 function project(p){
  let [x,y,z]=rot(p),scale=S*19/(19-z);
  return [W*.5+x*scale,H*.5-y*scale,z,scale]
 }
 function unproject(x,y,z){
  const s=(19-z)/(S*19),u=(x-W*.5)*s,v=(H*.5-y)*s,a=o*v+l*z,b=-l*v+o*z;
  return [n*u-m*b,a,m*u+n*b]
 }
 return {S,rot,project,unproject}
}
const moods=names.map((n,i)=>{
 const next=rng((i+1)*424651);
 return {c:next()*tau,d:next()*.65+.7,h:next(),v:next(),curl:next()*.7+.3}
});
const nearSeat=(pts,spot,x,y,r)=>{
 let best=Infinity,id=-1;
 for(let i of spot){
  const p=pts[i],d=Math.hypot(p[0]-x,p[1]-y);
  if(d<best&&d<r(p)){id=i;best=d}
 }
 return id
};
// Six independent choices in the original 900 × 900 views. A1–3, B1–3.
const hands=[
 [[395,252],[345,634],[774,485]],
 [[197,347],[545,323],[292,690]],
 [[358,177],[142,492],[524,324]],
 [[396,252],[790,511],[342,634]],
 [[317,331],[545,323],[268,614]],
 [[358,177],[116,458],[706,654]]
];
function focal(ptlist,x,y){
 return pearls.slice().sort((a,b)=>(ptlist[a][0]-x)**2+(ptlist[a][1]-y)**2-((ptlist[b][0]-x)**2+(ptlist[b][1]-y)**2))[0]
}
const visits=hands.map((arr,n)=>{
 let b=floor(n/3),pts=sources[b].p.map(lens(900,900,eyeAt(n%3)).project);
 return arr.map(([x,y])=>focal(pts,x,y))
});
function partition(p,royals){
 const q=royals.map(i=>p[i]),publicIds=p.map((v,i)=>i).filter(i=>!royals.includes(i));
 const dest=p.map(x=>who(x,q));
 return {p,q,royals,publicIds,dest}
}
function coronation(body,far,four=body){
 const p=positions(body,four).p,seq=[],rosters=new Map(),orders=new Map(),seen=new Set();
 let members=seats.slice(),shared;
 for(let k=0;k<1000;k++){
  const f=partition(p,members),key=members.join('/'),setKey=members.slice().sort((a,b)=>a-b).join('/');
  if(!shared&&rosters.has(setKey))shared=[rosters.get(setKey),k];
  seq.push(f);
  if(orders.has(key))return {seq,shared,period:[orders.get(key),k],seen:seen.size};
  orders.set(key,k);rosters.set(setKey,k);
  members=members.map((id,j)=>{
   seen.add(id);let heir=id,best=far?-1:Infinity;
   for(let v of f.publicIds)if(f.dest[v]===j){
    let d=sq(p[v],p[id]);if(far?d>best:d<best){best=d;heir=v}
   }
   return heir
  })
 }
 throw Error('Court did not return')
}
const dynasties=[0,1].map(b=>[coronation(b,false),coronation(b,true)]);
const nameOf=i=>names[i]||'◯';
// Retain exactly the four original receiver positions and exchange the 104 others.
const grafts=[0,1].map(b=>[coronation(b,false,1-b),coronation(b,true,1-b)]);
// A colony of 104 visible lights. The pigment, skirt, and movement depend on
// the visible site only. No invisible positions enter the veiled drawing.
const ivory=[255,240,181],ice=[107,225,255];
function backdrop(g,w,h){
 let W=w*.55,H=h*.54,u=max(w,h);
 const glow=g.createRadialGradient(W,H,0,W,H,.64*u);
 glow.addColorStop(0,'#062c40');glow.addColorStop(.52,'#031226');glow.addColorStop(1,'#010617');
 g.fillStyle=glow;g.fillRect(0,0,w,h)
}
function tide(g,W,H,cam,t,f,opt={}){
 const active=f.publicIds||pearls;
 const {project,S,rot}=lens(W,H,cam),pts=f.p.map(project),queue=[],mark=opt.selected||[],reveal=!!opt.reveal;
 const dotAt=(p,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(p[0],p[1],max(.23,r),0,tau);g.fill()};
 function light(p,r,c,v){
  let [x,y]=p,u=g.createRadialGradient(x,y,0,x,y,r);
  u.addColorStop(0,rgb(c,v));u.addColorStop(.23,rgb(c,v*.38));u.addColorStop(.59,rgb(c,v*.093));u.addColorStop(1,rgb(c,0));
  g.fillStyle=u;g.fillRect(x-r,y-r,r*2,r*2)
 }
 function path(ps,c,width=.6){
  if(!ps.length)return;
  g.strokeStyle=c;g.lineWidth=max(.3,width);g.beginPath();g.moveTo(ps[0][0],ps[0][1]);
  for(let j=1;j<ps.length;j++)g.lineTo(ps[j][0],ps[j][1]);
  g.stroke()
 }
 const plate=(a,b,c)=>{
  g.fillStyle=c;g.beginPath();g.moveTo(a[0][0],a[0][1]);
  for(let q of a)g.lineTo(q[0],q[1]);for(let i=b.length-1;i>=0;i--)g.lineTo(b[i][0],b[i][1]);
  g.closePath();g.fill()
 };
 function circle(p,r,c,width){
  g.strokeStyle=c;g.lineWidth=width;g.beginPath();g.arc(p[0],p[1],r,0,tau);g.stroke()
 }
 function arc(p,u,v,rad,c,w,start=0,end=tau){
  let pts=[];for(let i=0;i<=48;i++)pts.push(project(add(p,mul(polar(u,v,start+(end-start)*i/48),rad))));
  path(pts,c,w)
 }
 if(!opt.filled)backdrop(g,W,H);
 g.save();g.lineJoin='round';g.lineCap='round';
 let rand=rng(83737);
 for(let j=0;j<410;j++){
  let x=rand()*W,y=(rand()*H+.5*H-.01*H*t*(1+j%3))%H,z=rand()**4;
  dotAt([x,y<0?y+H:y],.3+z*.7,rgb(ice,.10+.24*rand()))
 }
 if(reveal&&opt.veins)opt.veins(g,project,f,plate,path,arc,light,S,t);
 for(let i of active){
  const p=f.p[i],pt=pts[i],[x,y,z,size]=pt,M=moods[i],ph=M.c+.57*t;
  let selected=mark.includes(i),v=clamp(.64+.13*z,.24,1);
  const lift=unit(add(mul(p,.27),[.24*sin(ph),1.12+.15*cos(ph),.31*cos(ph)])),[u,k]=axes(lift);
  const h=.138*M.d,scale=h*size,tint=reveal?paint[f.dest[i]]:mix([41,159,252],[56,252,201],M.h);
  const cream=reveal?mix(tint,[255,255,248],.42):ivory;
  const edge=mix(tint,[243,238,255],.34);
  const w=polar(u,k,M.c+.33*sin(ph)),side=cross(lift,w);
  let tailLength=(.92+M.v*1.57)*M.d*(reveal?.64:1);
  // The axial flow curls about the vertical in object space.
  let a=[],b=[],line=[],tendrils=[[],[],[]];
  const count=19;
  for(let j=0;j<=count;j++){
   let s=j/count,D=tailLength*s,fading=1-s,phi=ph+s*5.3;
   let centre=add(p,[-lift[0]*D*.73+p[2]*D*.195*s+M.curl*D*.33*sin(phi),-.75*D-.16*D*lift[1]+.19*D*cos(phi*.7),-lift[2]*D*.75-p[0]*D*.195*s+.36*D*cos(phi)]);
   let fin=polar(w,side,s*4.12+.45*sin(ph)),r=h*(.45+1.58*s)*(1.2-s)*(.92+.24*cos(s*16+t+M.c));
   a.push(project(add(centre,mul(fin,r))));b.push(project(add(centre,mul(fin,-r))));
   line.push(project(centre));
   for(let l=0;l<3;l++){
    let fold=polar(w,side,s*6.5+l*2.1+M.c+.4*sin(ph));
    tendrils[l].push(project(add(centre,mul(fold,r*(1.2+s*1.1)))))
   }
  }
  queue.push([z-.1,()=>{
   g.globalAlpha=v*(reveal?.52:1);
   plate(a,b,rgb(tint,.09));path(a,rgb(tint,.47),size*.0075);path(b,rgb(tint,.49),size*.008);path(line,rgb(edge,.39),size*.008);
   g.beginPath();for(let j=1;j<count-2;j++){g.moveTo(a[j][0],a[j][1]);g.lineTo(b[j+1][0],b[j+1][1])}
   g.strokeStyle=rgb(tint,.27);g.lineWidth=max(.3,.004*size);g.stroke();
   for(let l=0;l<3;l++){
    path(tendrils[l],rgb(tint,.59-l*.11),size*.0055);
    let q=(M.h*19+t*4+6*l)%19;
    dotAt(tendrils[l][floor(q)],size*.012,rgb(edge,.81))
   }
   g.globalAlpha=1
  }]);
  // Pleated bell. All ribs have actual positions in 3D.
  let rim=[],cap=[],inner=[],stalk=[],bulb=add(p,mul(lift,h*.09));
  for(let j=0;j<=24;j++){
   let q=j*tau/24,flute=polar(w,side,q),rf=h*(1+.10*sin(6*q+ph)+.09*cos(2*ph));
   rim.push(project(off(bulb,flute,rf*1.48,lift,-h*(1.32+.21*sin(6*q+ph)))));
   cap.push(project(off(bulb,flute,rf*.94,lift,-h*.19)));
   inner.push(project(off(bulb,flute,rf*.7,lift,-h*1.09)));
   stalk.push(project(off(bulb,flute,rf*.36,lift,h*.54)))
  }
  queue.push([z,()=>{
   g.globalAlpha=v*(selected||!reveal?1:.88);
   light(pt,scale*3.7,tint,.43);
   for(let j=0;j<2;j++){
    let r=rim.slice(j*12,j*12+13),c=cap.slice(j*12,j*12+13),d=stalk.slice(j*12,j*12+13);
    plate(r,c,rgb(tint,.18+.09*j));plate(c,d,rgb(edge,.28+.1*j))
   }
   path(rim,rgb(edge,.85),scale*.067);path(cap,rgb(tint,.72),scale*.047);
   g.beginPath();for(let j=0;j<24;j+=2){
    g.moveTo(stalk[j][0],stalk[j][1]);g.quadraticCurveTo(cap[j][0],cap[j][1],rim[j][0],rim[j][1]);
    g.lineTo(inner[j][0],inner[j][1])
   }
   g.strokeStyle=rgb(edge,.56);g.lineWidth=max(.35,scale*.04);g.stroke();
   for(let j=0;j<24;j+=4)dotAt(rim[j],max(.53,.081*scale),rgb(edge,.85));
   g.globalAlpha=1
  }])
 }
 queue.sort((a,b)=>a[0]-b[0]);for(let q of queue)q[1]();
 // Every selectable core has the same world radius, irrespective of its heir.
 let order=active.slice().sort((a,b)=>pts[a][2]-pts[b][2]);
 for(let i of order){
  let p=pts[i],h=max(2,p[3]*.045),v=clamp(.74+p[2]*.13,.45,1);
  const selected=mark.includes(i),c=reveal?paint[f.dest[i]]:ivory;
  if(selected){
   light(p,h*6,c,.86);circle(p,max(8,h*2.5),'#fff6cc',1.25)
  }
  light(p,h*3.7,c,v*.67);dotAt(p,h+1,'#04101bbf');dotAt(p,h,rgb(c,v));dotAt(p,.59*h,'#fffbe8')
 }
 if(reveal&&opt.crown)opt.crown(g,project,f,plate,path,arc,light,dotAt,circle,S,t,mark);
 g.restore();return pts
}
// Planar bisectors of the four sites, clipped to the other two half-spaces
// and an enclosing sphere. These are the actual boundaries used for the gifts.
function partitions(q){
 let out=[];
 const cut=(a,b)=>{let n=unit(sub(b,a));return {n,d:dot(n,mix(a,b,.5))}};
 for(let j=0;j<4;j++)for(let i=0;i<j;i++){
  let {n,d}=cut(q[i],q[j]),[u,v]=axes(n),c=mul(n,d),r=sqrt(max(0,28-d*d));
  let poly=Array.from({length:72},(_,k)=>add(c,mul(polar(u,v,k*tau/72),r)));
  for(let k=0;k<4;k++)if(k!==i&&k!==j){
   let plane=cut(q[i],q[k]),next=[];
   for(let m=0;m<poly.length;m++){
    let a=poly[m],b=poly[(m+1)%poly.length],x=dot(plane.n,a)-plane.d,y=dot(plane.n,b)-plane.d;
    if(x<=0)next.push(a);
    if((x<=0)!==(y<=0))next.push(mix(a,b,x/(x-y)))
   }
   poly=next
  }
  if(poly.length>2)out.push({poly,i,j})
 }
 return out
}
function veins(g,project,f,plate,path,arc,light,S,t){
 const active=f.publicIds||pearls;
 g.save();g.globalCompositeOperation='lighter';
 if(f.gauze){
  for(let {poly,i,j} of f.gauze){
   const mid=mul(poly.reduce(add,O),1/poly.length),col=mix(paint[i],paint[j],.55);
   let edge=poly.concat([poly[0]]).map(project);
   plate(edge,[project(mid)],rgb(col,.031));
   path(edge,rgb(col,.37),.8);
   for(let k=1;k<6;k++)path(poly.concat([poly[0]]).map(v=>project(mix(v,mid,k*.032))),rgb(col,.092),.53)
  }
 }
 for(let i of active){
  let j=f.dest[i],p=f.p[i],b=f.q[j],d=dist(p,b);
  if(d<.00001)continue;
  let [u,v]=axes(unit(sub(p,b))),m=moods[i],phase=m.c+.46*t,arc=[],c=paint[j];
  let hot=f.picks?.includes(i),bright=f.focus<0||f.focus==null||f.focus===j;
  let mag=bright?(hot?1:(f.picks?.length ? .10 : .56)):.038;
  for(let k=0;k<=23;k++){
   let x=k/23,s=sin(x*PI);
   let n=polar(u,v,phase+2.73*x+sin(t*.41+m.c+x));
   let q=add(mix(p,b,x),mul(n,s*d*(.045+.078*m.h)));
   arc.push(project(q))
  }
  path(arc,rgb(c,mag*(hot?.38:.14)),max(.63,S*(hot?.04:.014)));
  path(arc,rgb(c,mag*(hot?1:.48)),max(.43,S*(hot?.016:.0055)));
  let cursor=(m.h+t*(hot?.58:.28))%1;
  let tail=min(22,floor(cursor*23)),pos=mix(arc[tail],arc[tail+1],cursor*23-tail);
  if(bright){
   light(pos,S*(hot?.19:.086),c,mag);
   g.fillStyle=rgb(c,mag);g.beginPath();g.arc(pos[0],pos[1],max(.63,S*(hot?.032:.013)),0,tau);g.fill()
  }
 }
 g.restore()
}
function crowns(g,project,f,plate,path,arc,light,dotAt,circle,S,t,mark){
 const order=[0,1,2,3].sort((i,j)=>project(f.q[i])[2]-project(f.q[j])[2]);
 for(let k of order){
  let p=f.q[k],c=paint[k],pale=mix(c,[255,255,248],.55),pt=project(p),s=pt[3],r=.367+.015*cos(2*t+k);
  let u=unit(add(p,[.23*cos(.6*t),.33,.15*sin(.6*t)])),[v,w]=axes(u);
  let count=(f.publicIds||pearls).filter(i=>f.dest[i]===k).length;
  let win=mark.filter(i=>f.dest[i]===k).length;
  g.save();g.globalAlpha=f.focus>=0&&k!==f.focus?.38:1;
  light(pt,s*1.29,c,win||!mark.length?.69:.42);
  g.globalCompositeOperation='lighter';
  for(let j=0;j<18;j++){
   let phase=j*tau/18+t*.18+k,prev,next;
   let length=.52+.16*cos(t*.71+j*1.54)+count*.003;
   let a=[],b=[];
   for(let m=0;m<=11;m++){
    let x=m/11,theta=phase+.8*x+.23*sin(2*x+t),dir=polar(v,w,theta);
    let q=off(p,u,length*x*cos(phase*3+t*.4),dir,.16+x*length*(.86+.14*cos(3*phase)));
    const h=.074*sin(x*PI);
    a.push(project(add(q,mul(cross(u,dir),h))));b.push(project(sub(q,mul(cross(u,dir),h))))
   }
   plate(a,b,rgb(c,.084));path(a,rgb(c,.56),max(.52,s*.008));path(b,rgb(pale,.53),max(.44,s*.006));
   dotAt(a.at(-1),max(.6,s*.015),rgb(pale,.84))
  }
  for(let j=0;j<5;j++){
   let dir=polar(u,v,j*.65+t*.3);
   arc(p,dir,w,r*(1.17+j*.06),rgb(c,.49),s*.009)
  }
  g.globalCompositeOperation='source-over';
  let radius=max(9,s*r*.84);
  let core=g.createRadialGradient(pt[0],pt[1],radius*.2,pt[0],pt[1],radius);
  core.addColorStop(0,'#02091a');core.addColorStop(.76,'#031020');core.addColorStop(1,rgb(mul(c,.47)));
  dotAt(pt,radius,core);circle(pt,radius,rgb(pale),1.35);
  if(win||f.focus===k)circle(pt,radius+3,rgb(c,.8),1);
  g.fillStyle=rgb(pale);g.font='500 '+clamp(radius*.78,10,18)+'px Georgia,serif';g.textAlign='center';g.textBaseline='middle';
  g.fillText(String(1+(f.royals||seats)[k]),pt[0],pt[1]+.5);
  g.restore()
 }
}
const $=id=>document.getElementById(id),canvas=$('sea'),g=canvas.getContext('2d');
const press=(id,b)=>$(id).setAttribute('aria-pressed',String(b));
const hide=(id,b)=>$(id).hidden=!!b;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let mode=0,side=0,swap=false,custom=null,chosen=[],uniform=false,reveal=false,pose=0,focus=-1;
let step=0,far=1,play=false,spin=!reduce,cam=eyeAt(0),zoom=1;
let W,H,px,w,h,topY,leftX,lastLayout,drawn,proj,field,actual,prior=null,transition=0;
let last=0,t=0,clock=0,dirty=true,paused=false,notice='',noticeId;
const tabs=['offer','six','heirs'],bound=n=>clamp(n,0,1),letter=n=>n?'B':'A';
const line=()=>(swap?grafts:dynasties)[side][far],face=()=>mode===1?pose+side*3:0;
const picks=()=>mode===1?visits[face()]:mode===0&&!uniform?chosen:[];
const shortName=i=>String(i+1)+' · '+nameOf(i);
function home(){
 cam=eyeAt(mode===1?pose:0);zoom=1;spin=false;dirty=true
}
function route(){
 if(location.hash==='#exchange'){mode=2;side=0;step=1;return}
 if(location.hash==='#return'){mode=2;side=1;step=52;return}
 if(location.hash==='#hands'){mode=1;return}
 if(location.hash==='#equal'){uniform=reveal=true;return}
 try{
  if(!location.hash.startsWith('#s'))return;
  const [m,b,p,a,v,k,f,l,u,E]=JSON.parse(atob(location.hash.slice(2,960)));
  const int=(x,max)=>Number.isInteger(x)&&x>=0&&x<=max;
  if(!int(m,2)||!int(b,1)||!int(p,2)||![v,k,f,u].every(x=>int(x,1))||!int(l,(k?grafts:dynasties)[b][f].period[1]))return;
  if(!Array.isArray(a)||a.length>3||a.some(i=>!pearls.includes(i))||a.length!==new Set(a).size)return;
  if(E!==null&&(!Array.isArray(E)||E.length!==4||E.some(pt=>!Array.isArray(pt)||pt.length!==3||pt.some(x=>!Number.isFinite(x))||len(pt)>5.5)))return;
  mode=m;side=b;pose=p;chosen=a;reveal=!!v;swap=!!k;far=f;step=l;uniform=!!u;custom=E
 }catch{}
}
const address=()=>location.pathname+'#s'+btoa(JSON.stringify([mode,side,pose,chosen,+reveal,+swap,far,step,+uniform,custom]));
function update(){
 if(mode===2)reveal=true;
 if(mode===0)reveal=uniform||chosen.length===3;
 const next=mode===2?line().seq[step]:positions(side,swap?1-side:side,custom);
 field={...next,royals:next.royals||seats};
 field.gauze=reveal?partitions(field.q):null;
 field.picks=picks();field.focus=focus;
 actual=tally(field.picks.length?field.picks:field.publicIds||pearls,field);
 dirty=true
}
const gifts=n=>n+(n===1?' gift':' gifts');
function hint(){
 let str=notice;
 if(!str&&focus>=0){
  const id=field.royals[focus];
  str=shortName(id)+'   ·   '+gifts(actual[focus])
 }
 if(!str){
  if(mode===2){
   const {shared:[first,again],period:[,last]}=line();
   str=step===last?'Every seat returns to its round '+first+' occupant':step===again?'The same four names return in a different order':step===first?'Remember who sits in each colour':'The '+(far?'farthest':'nearest')+' giver inherits each seat'
  }else if(!reveal){
   str=mode===1?'Pair '+(pose+1)+'   ·   Body '+letter(side)+'   ·   '+picks().map(i=>i+1).join('  /  '):chosen.length?chosen.length+' of 3   ·   Choose '+(3-chosen.length)+' more':'Choose three lights. Drag to turn.'
  }else if(custom)str='Your court   ·   Drag a numbered crown';
  else if(swap)str='Only the four moved   ·   '+gifts(flipped(picks().length?picks():pearls,pair[side],field))+' redirected';
  else str=mode===1?'Hand '+letter(side)+(pose+1)+'   ·   Three gifts':uniform?'All lights gave one gift. Drag a crown.':'Your three gifts   ·   Tap a number to trace them'
 }
 $('message').textContent=str
}
function say(str='',ms=3700){
 clearTimeout(noticeId);notice=str;hint();
 if(str&&ms)noticeId=setTimeout(()=>say(),ms)
}
function layout(){
 const short=W>=550&&H<=570;
 const a=$('tabs').getBoundingClientRect(),b=$('desk').getBoundingClientRect();
 if(short){leftX=296;topY=40;w=max(215,W-leftX);h=H-topY}
 else{leftX=0;topY=a.bottom+3;w=W;h=max(180,b.top-topY)}
 dirty=true
}
function sync(){
 update();
 const order=mode===2,hand=mode===1;
 tabs.forEach((x,j)=>press(x,mode===j));
 hide('blind',hand||reveal);hide('court',!reveal);hide('players',!hand);hide('twin',!hand||reveal);hide('succession',!order);
 hide('normal',order);hide('people',!order);hide('rulers',!order);
 $('people').textContent='104 · '+letter(side);$('rulers').textContent='4 · '+letter(swap?1-side:side);
 hide('switch',mode!==0);hide('all',mode!==0);hide('reset',mode!==0);hide('far',!order);hide('near',!order);
 for(let i=0;i<4;i++){
  let b=$('seat'+i),id=field.royals[i];
  b.style.setProperty('--c',rgb(paint[i]));
  b.innerHTML=(id+1)+'<small>× '+actual[i]+'</small>';
  b.title=shortName(id)+' · '+gifts(actual[i]);
  b.setAttribute('aria-label',b.title);
  press(b.id,i===focus)
 }
 for(let [key,val] of [['a',!side],['b',side],['first',!side],['second',side],['far',far],['near',!far],['spin',spin],['switch',swap&&!custom]])press(key,!!val);
 $('switch').textContent=custom?'Restore four':swap?'Undo swap':'Swap four';
 $('all').textContent=uniform?(chosen.length===3?'My three':'Choose three'):'All 104';
 $('pair').textContent='Pair '+(pose+1)+' / 3';
 $('undo').disabled=!chosen.length;
 [...$('dots').children].forEach((d,j)=>d.classList.toggle('gift',j<chosen.length));
 $('veil').textContent=reveal?'Conceal':'Reveal';
 $('notes').textContent=reveal?'Results':'How it works';
 if(order){
  const {shared:[k,l],period:[,m]}=line();
  $('one').disabled=step===m;
  $('step').max=m;$('step').value=step;
  $('count').value=step+' / '+m;$('play').textContent=play?'Ⅱ':'▶';$('play').setAttribute('aria-label',play?'Pause':'Play');
  $('start').textContent='Round '+k;$('roster').textContent='Same four · '+l;
  $('repeat').textContent='Same seats · '+m;hide('roster',l===m);
  press('start',step===k);press('roster',step===l);press('repeat',step===m)
 }
 hint();layout()
}
function resize(){
 W=window.innerWidth;H=window.innerHeight;px=min(2.5,max(1.2,devicePixelRatio),1920/max(W,H));
 canvas.width=Math.round(W*px);canvas.height=Math.round(H*px);
 g.setTransform(px,0,0,px,0,0);layout()
}
function change(animate=false){
 prior=animate&&reveal&&!reduce&&field?{p:field.p.slice(),q:field.q.slice()}:null;
 transition=performance.now();focus=-1;notice='';clearTimeout(noticeId);sync()
}
function paintFrame(now){
 let f=field;
 if(prior){
  let x=bound((now-transition)/(mode===2?430:850));x=x*x*(3-2*x);
  let q=field.q.map((p,k)=>mix(prior.q[k],p,x));
  if(mode===2)f={...field,q,gauze:partitions(q)};
  else{
   let p=field.p.map((p,k)=>mix(prior.p[k],p,x));
   f={...field,p,q,dest:p.map(a=>who(a,q)),gauze:partitions(q)}
  }
  if(x>=1)prior=null
 }
 const angle={...cam,zoom:zoom*(reveal?.787:mode===1?1:1.06)};
 backdrop(g,W,H);
 g.save();g.translate(leftX,topY);
 proj=lens(w,h,angle);
 drawn=tide(g,w,h,angle,mode===1?0:t,f,{filled:true,reveal,selected:field.picks,veins,crown:crowns});
 g.restore()
}
function frame(now){
 if(!paused&&(dirty||now-last>=42)){
  const dt=min(.11,(now-last)/1000);last=now;
  if(play&&now>=clock)advance();
  if(spin){cam.yaw+=dt*.092;dirty=true}
  if(mode!==1&&!reduce){t+=dt;dirty=true}
  if(dirty||prior){paintFrame(now);dirty=false}
 }
 requestAnimationFrame(frame)
}
function chooseMode(m){
 mode=m;side=m===2?1:0;step=mode===2?52:0;far=1;pose=0;play=swap=uniform=reveal=false;custom=null;
 chosen=[];home();spin=mode===0&&!reduce;change()
}
function switchBody(b){
 play=false;swap=false;custom=null;
 if(mode===1)home();
 if(side!==b&&mode===2)step=0;
 side=b;change(mode!==1)
}
function pickPose(i){
 pose=(i+3)%3;home();change()
}
function setRound(n){
 step=clamp(n,0,line().period[1]);change(true);
 if(!play||step%4===0)chime(field.royals)
}
function advance(){
 if(step>=line().period[1]){play=false;sync();return}
 if(step+1===line().period[1])play=false;
 setRound(step+1);clock=performance.now()+730
}
function selectSeat(j){
 focus=j===focus?-1:j;
 if(focus>=0)chime([field.royals[j]]);
 notice='';sync()
}
function award(i){
 if(chosen.includes(i))chosen=chosen.filter(j=>j!==i);else chosen.push(i);
 change();chime(chosen.length===3?chosen.map(n=>seats[field.dest[n]]):[i])
}
function annotate(i){
 focus=field.dest[i];chime([i,field.royals[focus]]);sync();
 say(shortName(i)+'   →   '+shortName(field.royals[focus]),5500)
}
// Controls. Each crown drag stays in the plane through the original point,
// parallel to the screen, so the other 104 positions remain byte-for-byte fixed.
let fingers=new Map(),travel=0,drag=null,down;
const local=e=>[e.clientX-leftX,e.clientY-topY];
function pickThrone(x,y){
 if(!reveal||!drawn)return -1;
 const c=field.q.map(proj.project);
 return nearSeat(c,[0,1,2,3],x,y,p=>max(15,p[3]*.42))
}
canvas.onpointerdown=e=>{
 if(!drawn)return;
 let p=local(e);fingers.set(e.pointerId,p);canvas.setPointerCapture(e.pointerId);
 spin=false;play=false;travel=fingers.size===1?0:99;down=p;drag=null;
 if(fingers.size===1&&mode===0&&!prior){
  let k=pickThrone(...p);if(k>=0)drag={k,depth:proj.project(field.q[k])[2],origin:field.q[k]}
 }
 press('spin',false);
 if(mode===2){$('play').textContent='▶';$('play').setAttribute('aria-label','Play')}
};
canvas.onpointermove=e=>{
 if(!fingers.has(e.pointerId))return;
 let [x,y]=fingers.get(e.pointerId),p=local(e),dx=p[0]-x,dy=p[1]-y;travel+=Math.hypot(dx,dy);
 if(fingers.size===2){
  let [u,v]=[...fingers].find(k=>k[0]!==e.pointerId)[1];
  zoom=clamp(zoom*Math.hypot(p[0]-u,p[1]-v)/max(1,Math.hypot(x-u,y-v)),.62,4)
 }else if(drag&&travel>4){
  let {k,depth,origin}=drag,here=proj.unproject(...p,depth),from=proj.unproject(...down,depth),q=add(origin,sub(here,from));
  if(len(q)>5.26)q=mul(unit(q),5.26);
  if(field.q.every((h,j)=>j===k||dist(q,h)>.17)){
   custom=field.q.slice();custom[k]=q;focus=-1;notice='';sync()
  }
 }else if(!drag){
  cam.yaw+=dx*4/min(w,h);cam.pitch=clamp(cam.pitch+dy*4/min(w,h),-1.5,1.5)
 }
 fingers.set(e.pointerId,p);dirty=true
};
canvas.onpointercancel=e=>{drag=null;fingers.delete(e.pointerId)};
canvas.onpointerup=e=>{
 if(!fingers.has(e.pointerId))return;
 fingers.delete(e.pointerId);let [x,y]=local(e);drag=null;
 if(travel>6||prior||!drawn)return;
 const throne=pickThrone(x,y);if(throne>=0){selectSeat(throne);return}
 const i=nearSeat(drawn,field.publicIds||pearls,x,y,p=>max(18,p[3]*.17));
 if(i===-1){focus=-1;notice='';sync();return}
 if(!reveal&&mode===0)award(i);
 else if(reveal)annotate(i);
 else say('Light '+(i+1)+'   ·   '+nameOf(i))
};
canvas.onwheel=e=>{e.preventDefault();zoom=clamp(zoom*Math.exp(-e.deltaY*.0015),.62,4);dirty=true};
tabs.forEach((x,i)=>$(x).onclick=()=>chooseMode(i));
$('spin').onclick=()=>{spin=!spin;press('spin',spin)};
$('home').onclick=()=>{home();sync()};
$('undo').onclick=()=>{chosen.pop();change()};
$('every').onclick=()=>{uniform=true;change()};
$('all').onclick=()=>{
 if(uniform&&chosen.length<3)chosen=[];
 uniform=!uniform;change()
};
$('switch').onclick=()=>{
 if(!custom)swap=!swap;else{custom=null;swap=false}
 change(true);chime(seats)
};
$('reset').onclick=()=>chooseMode(0);
for(let id of ['a','first'])$(id).onclick=()=>switchBody(0);
for(let id of ['b','second'])$(id).onclick=()=>switchBody(1);
for(let i=0;i<4;i++)$('seat'+i).onclick=()=>selectSeat(i);
$('pair').onclick=$('right').onclick=()=>pickPose(pose+1);
$('left').onclick=()=>pickPose(pose-1);
$('veil').onclick=()=>{reveal=!reveal;home();change();if(reveal)chime(picks().map(i=>seats[field.dest[i]]))};
$('step').oninput=e=>{play=false;setRound(Number(e.target.value))};
$('people').onclick=()=>{
 play=false;side=1-side;swap=!swap;step=min(step,line().period[1]);change(true);
 say('104 givers from '+letter(side)+' · four original seats fixed')
};
$('rulers').onclick=()=>{
 play=false;swap=!swap;step=min(step,line().period[1]);change(true);
 say('Four original rulers from '+letter(swap?1-side:side)+' · 104 fixed')
};
$('one').onclick=()=>{play=false;setRound(step+1)};
$('play').onclick=()=>{
 play=!play;if(play&&step===line().period[1])setRound(0);clock=performance.now()+260;sync()
};
$('start').onclick=()=>{play=false;setRound(line().shared[0])};
$('roster').onclick=()=>{play=false;setRound(line().shared[1])};
$('repeat').onclick=()=>{play=false;setRound(line().period[1])};
for(let j=0;j<2;j++)$(j?'far':'near').onclick=()=>{far=j;play=false;setRound(0)};
$('share').onclick=async()=>{
 play=false;sync();
 history.replaceState(null,'',address());
 try{await navigator.clipboard.writeText(location.href);say('Link copied · The positions travel with it')}
 catch{say('Copy the address to share this experiment')}
};
let audio,bus,audible=false;
function chime(items){
 if(!audible)return;
 const base=audio.currentTime;
 items.forEach((id,j)=>{
  if(!names[id])return;
  const t=base+j*.084,freq=130.81*pow(2,([0,2,3,7,9,10][id%6]+12*(floor(id/6)%3))/12);
  for(let m of [1,2.003,3.013]){
   const o=audio.createOscillator(),amp=audio.createGain();o.frequency.value=freq*m;
   amp.gain.setValueAtTime(.00001,t);amp.gain.exponentialRampToValueAtTime(.1/m,t+.023);amp.gain.exponentialRampToValueAtTime(.00001,t+3.25/m);
   o.connect(amp);amp.connect(bus);o.start(t);o.stop(t+3.4/m)
  }
 })
}
$('sound').onclick=async()=>{
 try{
  if(!audio){
   audio=new (window.AudioContext||window.webkitAudioContext)();bus=audio.createGain();
   let comp=audio.createDynamicsCompressor();bus.connect(comp);comp.connect(audio.destination)
  }
  await audio.resume();audible=!audible;bus.gain.setTargetAtTime(audible?.6:0,audio.currentTime,.03);
  press('sound',audible);if(audible)chime(reveal?field.royals:chosen.length?chosen:[16])
 }catch{say('Audio is unavailable in this browser')}
};
function openDialog(id){
 paused=true;play=false;sync();$(id).showModal();$(id).scrollTop=0
}
for(let dlg of document.querySelectorAll('dialog')){
 dlg.onclose=()=>{paused=false;dirty=true};
 dlg.querySelector('.close').onclick=()=>dlg.close()
}
$('info').onclick=()=>openDialog('about');
function results(){
 let r=$('report');r.replaceChildren();
 const node=(type,par,text)=>{let el=document.createElement(type);if(text!=null)el.textContent=text;par.append(el);return el};
 const para=text=>node('p',r,text);
 function table(rows){
  let grid=node('table',r);
  rows.forEach((row,i)=>{let tr=node('tr',grid);row.forEach(v=>node(i?'td':'th',tr,v))})
 }
 if(mode===2){
  $('heading').textContent='Who returns?';
  const {shared,period,seen,seq}=line();
  para('104 givers from '+letter(side)+', four initial rulers from '+letter(swap?1-side:side)+' · '+(far?'Farthest':'Nearest')+' giver. Each light gives to the closest ruler. Each ruler then passes its coloured seat to one of those givers. An empty seat keeps its ruler.');
  let rounds=[...new Set([0,shared[0],shared[1],period[1]])];
  table([['Round','Coral','Jade','Lilac','Gold'],...rounds.map(k=>[k,...seq[k].royals.map(i=>i+1)])]);
  para(seen+' of 108 names occupy a seat at least once. From round '+shared[0]+', the set of names repeats after '+(shared[1]-shared[0])+' rounds. The seats repeat after '+(period[1]-period[0])+'.');
  para('Change 104 or 4 to borrow just those starting positions from the other body. Try it on rounds 1 and 2. Under Farthest, swapping the 104 alone preserves every initial gift and the first heirs. The next heirs change.');
  table([['104 from','4 from','Rounds to repeat seats'],...[dynasties[0],grafts[1],grafts[0],dynasties[1]].map((d,i)=>[i%2?'B':'A',i<2?'A':'B',d[far].period[1]-d[far].period[0]])]);
  para('106, 107 and 108 are the three blanks. The 108 positions stay fixed throughout succession. Only the seats travel.')
 }else{
  let hand=mode===1;
  $('heading').textContent=hand?'Six hands':'Where the gifts went';
  if(hand){
   para('Six AI participants saw one image each. Each picked three lights. The pairs saw the two bodies from matching angles. The last three names have no text.');
   let grid=node('table',r);
   visits.forEach((a,j)=>{
    let tr=node('tr',grid),label=letter(floor(j/3))+(j%3+1),go=node('button',node('td',tr),label);
    go.onclick=()=>{$('book').close();side=floor(j/3);pose=j%3;reveal=true;home();change()};
    for(let i of a)node('td',tr,i+1)
   });
   para('Pair 1 chose the same three names in a different order. I read them as 17, Made of Geometry, 78, Kālī of the Cremation Ground, and 98, Lover of Soft Figures. Pair 2 shared blank 106. Pair 3 shared blank 107.')
  }
  let list=hand?visits.flat():chosen;
  const rows=[['Receiver','A','B']];
  function addRows(a,caption){
   let [x,y]=pair.map(f=>tally(a,f));for(let j=0;j<4;j++)rows.push([caption+' '+(seats[j]+1),x[j],y[j]])
  }
  if(list.length)addRows(list,hand?'Six hands':'Your lights');
  addRows(pearls,'All lights');
  para('The same gifts replayed in each original body, before any manual edits.');
  table(rows);
  if(list.length){let n=flipped(list,...pair);para(n+' of '+list.length+' gifts '+(n===1?'changes':'change')+' receiver between A and B.')}
  para('Move only the four receivers and 58 of 104 gifts change hands. Move only the other 104 and every gift keeps the same receiver. This result belongs to this particular pair of bodies.');
  para('In the hymn I read 45 as the Ocean of Countless Waves, 55 as the Wave of Birds, 79 as the Beloved at the End of an Age, and 105 as the Seed of Reunion.');
  if(!hand&&list.length)for(let i of list)para(shortName(i)+'   →   A '+(seats[pair[0].dest[i]]+1)+'   ·   B '+(seats[pair[1].dest[i]]+1))
 }
 openDialog('book')
}
$('record').onclick=results;
$('notes').onclick=()=>reveal?results():openDialog('about');
window.onresize=resize;
route();home();spin=mode===0&&!reduce;
resize();sync();requestAnimationFrame(frame);

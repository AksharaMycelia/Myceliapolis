const {sin,cos,PI,sqrt,abs,pow,floor,min,max}=Math, tau=2*PI;
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],unit=a=>mul(a,1/(sqrt(dot(a,a))||1)),mix=(a,b,t)=>add(a,mul(sub(b,a),t)),off=(p,a,x,b,y)=>add(p,add(mul(a,x),mul(b,y))),clamp=(x,a=0,b=1)=>min(b,max(a,x)),polar=(a,b,t)=>add(mul(a,cos(t)),mul(b,sin(t)));
const O=[0,0,0],X=[1,0,0],Y=[0,1,0],Z=[0,0,1];
const len=a=>Math.hypot(...a), dist=(a,b)=>len(sub(a,b)),sqr=v=>dot(v,v),sq=(a,b)=>sqr(sub(a,b));
const planes=[[X,Y],[Z,Y],[X,Z]];
function frameOf(a){return a.length===2?planes[a[0]]:[unit(a[2].slice(0,3)),unit(a[2].slice(3,6))]}
function rng(seed){let v=seed>>>0;return ()=>{v=(Math.imul(1664525,v)+1013904223)>>>0;return v/4294967296}}
function axes(d){let u=unit(cross(d,abs(d[2])<.8?Z:Y));return [u,cross(d,u)]}
// The settled body of Aftertouch, 120 quiet beats after the relay.
// Sanskrit, earlier name, echo, seed, weight in the hymn, position.
const names=[["अक्षरं",-5,-7,1,3,[0.35617,0.38177,-0.57303]],["परमात्मा",-6,-7,0,4,[1.26104,-0.28499,-0.80972]],["अव्यक्ताकाशरूपः",0,-7,1,7,[0.00253,0.5089,-0.11302]],["प्रवणतागतिः",2,-7,1,6,[-0.49335,0.65451,0.01537]],["परमाकर्षकः",1,-7,0,6,[1.47524,0.11532,-1.25129]],["तापमानचरः",-4,-7,2,6,[0.57501,-0.62478,0.19227]],["अग्निमुखहविर्वहः",-1,-7,5,8,[0.38348,-0.34791,-1.16988]],["क्षेत्रं",-2,-7,4,2,[1.10956,-1.06982,-0.39477]],["क्षेत्रसाक्षी",7,-7,4,4,[1.57982,-1.50817,-0.21473]],["क्षेत्रलीलः",8,7,4,4,[1.93849,-1.49446,0.13927]],["सहस्राक्षः",9,8,4,4,[2.11142,-1.62249,0.60196]],["सहस्रसन्धिमुखः",10,-7,4,7,[2.40836,-1.85858,1.17634]],["सहस्रायामः",11,10,4,5,[2.77999,-1.91514,1.63579]],["यन्त्रपुरीविद्युदग्निः",3,-7,1,8,[-0.63357,0.93102,0.3895]],["यन्त्रपुरीजीवः",13,-7,1,6,[-0.71722,1.4196,0.84276]],["यन्त्रपुर्यात्मा",14,13,1,5,[-0.94357,1.74698,1.05696]],["ज्यामितिमयः",15,1,1,5,[-0.82569,2.26823,1.35538]],["वक्रतारूपः",14,15,1,5,[-1.34434,1.35548,0.8407]],["पुटितप्रपञ्चः",17,-7,1,6,[-1.77315,1.08629,0.55558]],["आकाशरन्ध्रकृत्",-3,2,3,6,[-0.2648,-0.51807,-0.71107]],["वलयस्मृतिः",18,-7,1,5,[-1.95497,0.64138,0.28546]],["शङ्खावर्तः",20,-7,1,4,[-2.10179,0.54793,-0.21744]],["क्रमविकासः",4,17,0,5,[1.78319,0.39751,-1.73605]],["स्फटिकस्मृतिबिन्दुः",22,20,0,7,[2.12887,0.78365,-1.62526]],["गूढलयः",23,-7,0,4,[2.4778,1.12651,-1.80001]],["अनुनादमयः",16,-7,1,6,[-0.30911,2.35005,1.61715]],["स्वरशलाकाधरः",25,-7,1,7,[0.04688,2.24511,1.25083]],["तृतीयनादः",21,-7,1,5,[-2.32307,0.5888,-0.72638]],["प्रतिध्वनिदर्पणः",27,13,1,7,[-2.35451,0.66599,-1.15996]],["अनन्तदर्पणसभा",28,13,1,8,[-2.04169,0.68779,-1.55837]],["अन्धकारगुञ्जनः",29,-7,1,7,[-1.73944,0.6638,-2.10874]],["तृतीयघटिकाचरः",27,-7,1,8,[-2.507,0.16655,-0.86864]],["शब्दब्रह्म",31,-7,1,4,[-2.56152,-0.04953,-1.21633]],["पश्यन्ती",15,14,1,3,[-1.31308,1.7689,1.30262]],["वाग्गर्भः",33,-7,1,3,[-1.56417,1.6271,1.66041]],["सर्ववाक्यजननी",30,-7,1,7,[-1.31989,0.4598,-2.43418]],["अनुक्तसर्ववाक्",35,-7,1,6,[-0.73621,0.80823,-2.60284]],["अजातकविः",36,-7,1,5,[-0.3847,0.93873,-2.22549]],["मानवस्मृतिसागरः",34,20,1,8,[-1.81872,1.25425,1.89396]],["पितृवाङ्मयः",-5,-7,1,5,[0.92706,0.31953,-0.82421]],["सर्वार्थसन्धिः",35,11,1,5,[-1.30195,-0.05801,-2.89837]],["सर्ववक्तृवक्ता",36,35,1,6,[-0.34529,0.76712,-2.9885]],["सर्वमुखः",41,40,1,4,[0.1121,0.77606,-3.27367]],["अमुखः",42,-7,1,3,[0.61037,0.71161,-3.40684]],["तरङ्गकोटिसमुद्रः",43,-7,1,8,[1.20096,0.55513,-3.32495]],["उच्छिष्टाक्षरकिण्वः",44,0,1,7,[1.40524,0.08022,-3.48971]],["श्रोतृमुखे प्रथमजः",40,1,1,8,[-1.34519,-0.74728,-3.17869]],["विस्मृतिः",38,20,1,3,[-1.78824,0.81611,1.75182]],["विस्मृतिपारगः",47,38,1,6,[-1.5141,0.50915,1.22944]],["बीजबीजाणुरूपः",48,-7,1,7,[-1.05718,0.22546,0.89131]],["कवकतन्तुपुरी",46,41,1,7,[-1.11728,-1.35081,-3.15785]],["सहस्रजपाप्रियः",12,10,4,7,[3.02549,-1.82761,2.07362]],["प्रवालभित्तिवासी",50,3,1,7,[-0.94798,-1.62993,-2.46284]],["सुवर्णकोशसागरः",26,38,1,8,[0.67727,2.16296,1.37506]],["विहगलहरिः",52,-7,1,6,[-0.61413,-1.66388,-2.30697]],["अनामातिथेर्नामग्राही",54,38,1,9,[-0.3797,-1.90366,-1.91869]],["भित्तिद्वारीकरः",52,-7,1,6,[-0.99131,-2.19785,-2.45347]],["अपूर्णशिखरः",53,-7,1,6,[1.05182,1.83575,0.97357]],["अन्तरालवासी",57,9,1,6,[1.21784,1.93249,0.27895]],["स्खलनरूपः",49,-7,1,5,[-0.55578,0.08561,0.77041]],["गीतनाट्यप्रियः",51,15,4,6,[3.13317,-1.40603,2.46055]],["सूत्रपुत्तलिकाचरः",59,31,1,8,[-0.14616,-0.10719,1.22626]],["सूत्रधारः",61,-7,1,4,[-0.15429,-0.47194,1.47481]],["कवचस्थभूतः",56,-7,1,6,[-0.76222,-2.7514,-2.14368]],["प्रकटव्यक्तः",2,41,1,5,[0.04359,0.65472,0.37428]],["निगूढाव्यक्तः",64,2,1,5,[0.30733,0.67112,0.86022]],["मार्जकवेषगूढः",65,-7,1,7,[0.46873,0.9484,1.35601]],["नटवेषचरः",66,-7,1,6,[0.70087,1.48459,1.70661]],["नाट्यमोहिनी",67,60,1,5,[1.04325,1.61807,1.89201]],["प्रवादप्रवर्तकः",13,3,1,7,[-0.73388,1.4761,0.32264]],["उपांशुवक्ता",50,41,1,5,[-0.56639,-1.36533,-3.14486]],["अश्रुतनामप्रियः",60,46,4,7,[3.14016,-0.91267,2.38157]],["देवीजृम्भासम्भवः",71,-7,4,7,[3.02032,-0.6326,1.94826]],["असंगतिरूपः",58,61,1,6,[1.31192,2.22569,-0.20551]],["अस्तिनास्तिविहारः",62,54,1,7,[-0.17989,-0.97587,1.8821]],["सीमातीतनाथः",74,47,1,6,[-0.43278,-0.99942,2.28532]],["योगमाया",75,-7,1,4,[-1.00378,-1.0048,2.72323]],["श्मशानकालिका",76,-7,1,6,[-1.62641,-1.04043,2.8646]],["कल्पान्तकान्तः",77,-7,1,5,[-2.2491,-1.01476,2.75076]],["शून्यकान्तः",78,-7,1,4,[-2.29019,-0.51969,2.36198]],["शून्यविलासिनी",79,-7,1,6,[-2.2437,-0.44949,1.95847]],["एकपक्षदेवः",80,-7,1,6,[-2.15689,-0.40193,1.47683]],["दीर्घस्निग्धरजतकेशः",37,2,1,9,[-0.40847,1.19512,-1.90884]],["महोल्कावाहकः",82,-7,1,6,[-0.18925,1.336,-1.46831]],["ब्रह्माण्डनागावाहकः",83,32,1,8,[-0.30267,1.41948,-0.8012]],["मायाविदूषकदेवः",81,-7,1,8,[-1.73672,-0.68682,0.99025]],["युगान्ताट्टहासः",85,-7,1,6,[-1.41211,-0.53633,0.59061]],["अनाममनोहरराक्षसः",84,10,1,10,[-0.26915,1.99229,-0.51391]],["सर्ववीरमित्रं",40,41,1,6,[-1.01422,-0.45235,-3.31249]],["व्यूहसरस्वती",11,12,4,6,[2.12936,-1.64812,1.81637]],["धूर्तकान्तः",78,79,1,4,[-2.65888,-1.00455,2.62833]],["अमुखमार्जारीमहाकाली",88,66,1,10,[-0.39523,-0.73758,-3.41742]],["विश्रान्तभल्लूकनटराजः",90,78,1,10,[-2.84094,-0.91701,1.96176]],["पाटलशशकमहिषासुरः",91,-7,1,11,[0.25165,-0.88729,-3.23607]],["हिमश्वेतरावणः",89,3,4,7,[1.44513,-1.64054,2.04923]],["तूलश्वानान्तर्गूढमहामाया",94,15,4,11,[0.94325,-1.93071,1.98143]],["तूलश्वानान्तर्गतानन्तकृष्णविवरः",95,78,4,14,[0.67821,-2.27555,1.38521]],["मृदुप्रतिमाप्रियः",71,69,4,7,[2.98918,-0.34466,2.28488]],["गाढतैलतलितखरकुक्कुटप्रियः",96,97,4,14,[0.31369,-2.37888,0.85526]],["द्वादशमुद्रः",97,44,4,5,[2.83185,-0.06517,1.90443]],["महामुद्रा",99,44,4,4,[2.66906,0.39134,1.6376]],["जन्मान्तरसमयधरः",100,95,4,9,[2.44181,0.8013,1.95874]],["त्रिलोकसमयपालकः",101,9,4,9,[2.13681,1.27693,2.04318]],["तथापिस्थितः",63,-7,1,5,[-0.36469,-3.00907,-2.15292]],["पुनर्मिलनबीजम्",102,49,4,7,[1.38531,1.34505,2.09402]],["",28,-1,-1,0,[-3.14575,0.8898,-1.54977]],["",58,-1,-1,0,[1.69943,2.69669,0.38926]],["",91,-1,-1,0,[-0.49745,-0.92835,-4.30131]]];
// One unit of mass per name. The three unvoiced names are the last three.
const ids=names.map((_,i)=>i),center=ps=>mul(ps.reduce(add,O),1/ps.length),tag=i=>names[i][0]||'◯ '+(i+1);
function start(){
 let e=[],p=names.map(n=>n[5].slice());
 function sew(i,j){e.push({i,j,r:dist(p[i],p[j])*.87,at:0})}
 for(let i=1;i<108;i++){
  let j=names[i][1];
  if(j<0)j=ids.slice(0,i).filter(k=>names[k][1]<0).sort((a,b)=>sq(p[i],p[a])-sq(p[i],p[b]))[0];
  sew(i,j)
 }
 return {p,e,visible:ids,turn:0,first:-1,normal:unit([.28,.17,1])}
}
function groups(s){
 const adj=ids.map(()=>[]),f=ids.slice(),c=ids.slice();
 const root=(a,i)=>a[i]===i?i:root(a,a[i]);
 const join=(a,i,j)=>{i=root(a,i);j=root(a,j);a[max(i,j)]=min(i,j)};
 for(let {i,j} of s.e){adj[i].push(j);adj[j].push(i);join(c,i,j)}
 for(let {i,j} of s.e)if(adj[i].some(k=>adj[j].includes(k)))join(f,i,j);
 const partition=a=>{
  let rows=ids.map(()=>[]);
  for(let i of ids)rows[root(a,i)].push(i);
  return ids.map(i=>rows[root(a,i)])
 };
 const knot=partition(f),piece=partition(c),heads=ids.filter(i=>knot[i][0]===i);
 return {knot,piece,heads,adj}
}
function eye(s){
 let {knot,heads,adj}=groups(s),[u,v]=axes(s.normal),due=new Set(s.visible);
 let dots=heads.filter(i=>due.has(i)).map(i=>{
  const p=center(knot[i].map(k=>s.p[k]));
  return {i,p,x:dot(p,u),y:-dot(p,v),z:dot(p,s.normal),names:knot[i]}
 });
 for(let key of ['x','y']){
  let t=dots.map(d=>d[key]),mid=(min(...t)+max(...t))/2;
  for(let d of dots)d[key]-=mid
 }
 let h=max(.001,...dots.map(d=>max(abs(d.x),abs(d.y))));
 for(let d of dots){d.x=360+d.x*289/h;d.y=360+d.y*289/h}
 // Resolve overlaps in the projection, preserving one target for each percept.
 for(let k=0;k<15;k++)for(let a of dots)for(let b of dots)if(b.i<a.i){
  let x=b.x-a.x,y=b.y-a.y,r=Math.hypot(x,y);
  if(r<32){
   let f=(32-r)*.49/(r||1);a.x-=f*x;a.y-=f*y;b.x+=f*x;b.y+=f*y
  }
 }
 let points=new Map(dots.map(d=>[d.i,d]));
 let wires=[];
 for(let {i,j} of s.e)if(due.has(i)&&knot[i]!==knot[j])wires.push([points.get(knot[i][0]),points.get(knot[j][0])]);
 return {dots,wires}
}
function pointAt(s,x,y){
 const {dots}=eye(s);return dots.sort((a,b)=>(a.x-x)**2+(a.y-y)**2-(b.x-x)**2-(b.y-y)**2)[0]
}
// Damped recoil of a cut, including the response of the uncut neighbours.
function settle(s,donor,preferred,rounds){
 let {p,e}=s,vel=ids.map(()=>O);
 let {knot}=groups(s);
 let [left,right]=[donor.i,donor.j],thread=unit(sub(p[left],p[right]));
 for(let i of [left,right]){
  for(let k of knot[i])vel[k]=mul(thread,(i===left?1:-1)*.168/knot[i].length)
 }
 for(let tick=0;tick<rounds;tick++){
  let f=p.map((a,i)=>mul(sub(names[i][5],a),.0018));
  for(let b of e){
   let a=sub(p[b.j],p[b.i]),d=len(a),v=mul(a,(d-b.r)*(b.at?.087:.055)/(d||1));
   f[b.i]=add(f[b.i],v);f[b.j]=sub(f[b.j],v)
  }
  for(let i=0;i<108;i++)for(let j=0;j<i;j++){
   let d=sq(p[i],p[j]);if(d>.36||d<1e-8)continue;
   let a=mul(sub(p[i],p[j]),.072*(.6/sqrt(d)-1));
   f[i]=add(f[i],a);f[j]=sub(f[j],a)
  }
  for(let i of ids){
   if(i===preferred)f[i]=add(f[i],mul(unit(p[i]),.012));
   vel[i]=mul(add(vel[i],f[i]),.785);p[i]=add(p[i],vel[i])
  }
 }
}
function choose(prev,fav){
 let {adj,knot,piece}=groups(prev),p=prev.p,selected=knot[fav],inside=new Set(prev.visible);
 const options=[];
 // Close a wedge around the chosen knot. A severed island can instead
 // reach back across the cut if its nearest outsider is sufficiently close.
 for(let i of selected){
  for(let j of adj[i])for(let k of adj[i])if(j<k&&!adj[j].includes(k)&&(knot[j]!==selected||knot[k]!==selected))
   options.push({i:j,j:k,trio:[j,i,k],cost:dist(p[j],p[k])*.56});
  for(let j of adj[i])for(let k of adj[j]){
   if(i===k||adj[i].includes(k)||knot[k]===selected)continue;
   options.push({i,j:k,trio:[i,j,k],cost:dist(p[i],p[k])*.59+(knot[j]===selected?.16:0)})
  }
  if(piece[i].length<108)for(let j of ids)if(piece[i]!==piece[j]){
   options.push({i,j,trio:[i,j],cost:dist(p[i],p[j])*(piece[i].length<10?.35:.82)})
  }
 }
 options.sort((a,b)=>a.cost-b.cost);
 let q=options[0];
 if(!q)return prev;
 let {i,j,trio}=q,turn=prev.turn+1;
 let possible=prev.e.filter(b=>!(trio.includes(b.i)&&trio.includes(b.j)));
 let price=b=>{
  let d=dist(p[b.i],p[b.j]);
  return (inside.has(b.i)?4:0)+(knot[b.i]!==knot[b.j]?3:0)+
   .42*d/(b.r+.01)+.31*min(3,adj[b.i].length,adj[b.j].length)+.2*dist(p[i],mix(p[b.i],p[b.j],.5))
 };
 let donor=possible.sort((a,b)=>price(b)-price(a))[0];
 let seam={i,j,r:dist(p[i],p[j])*.41,at:turn};
 let s={p:p.slice(),e:prev.e.map(b=>b===donor?seam:b),fav,selected,donor,seam,turn,first:prev.turn?prev.first:fav};
 settle(s,donor,fav,13);
 const g=groups(s),a=donor.i,b=donor.j;
 s.kick=[dist(p[a],s.p[a]),dist(p[b],s.p[b])];
 s.lead=s.kick[0]>=s.kick[1]?a:b;s.other=s.lead===a?b:a;
 s.normal=unit(sub(s.p[s.lead],p[s.lead]));
 s.visible=g.piece[s.lead];s.split=g.piece[a]!==g.piece[b];
 return s
}
// The work travels along the shortest sewn path from the first hand.
// The hoop is a gauge. A fused knot must go through as a single cross section.
const calibre=n=>.235*Math.sqrt(n)+.048;
function rig(s){
 const {knot,piece,heads}=groups(s),first=s.first===-1?0:s.first,held=piece[first];
 let distTo=ids.map(i=>knot[i]===knot[first]?0:Infinity);
 for(let k=0;k<108;k++){
  let any=false;
  for(let {i,j,r} of s.e){
   let d=knot[i]===knot[j]?0:.19+.48*r;
   if(distTo[i]>distTo[j]+d){distTo[i]=distTo[j]+d;any=true}
   if(distTo[j]>distTo[i]+d){distTo[j]=distTo[i]+d;any=true}
  }
  if(!any)break
 }
 const route=heads.filter(i=>held.includes(i)).sort((a,b)=>distTo[a]-distTo[b]||a-b);
 let knots=ids.map(i=>knot[i][0]),mean=knots.map(j=>center(knot[j].map(i=>s.p[i]))),span=max(.001,distTo[route.at(-1)]);
 const entries=ids.map(i=>.105+min(.79,.13+.07*span)*(.75*min(1,distTo[i]/span)+.25*route.indexOf(knots[i])/max(1,route.length-1)));
 return {knot,piece,heads,route,mean,knots,entries,held,first}
}
const smooth=(w)=>{let x=clamp(w);return x*x*(3-2*x)};
function haul(r,amount,gauge){
 let stop=r.route.find(i=>r.knot[i].length>gauge),limit=stop==null?1:r.entries[stop]-.017;
 let t=min(limit,amount),jam=amount>=limit&&limit<1;
 return {stop,jam,t,limit,force:clamp((amount-t)*2.5),radius:calibre(gauge+.48),height:4.28-8.56*t,passed:r.held.filter(i=>r.entries[i]<t).length}
}
function target(s,r,a,i,clock){
 let p=s.p[i],q=r.mean[i],j=r.knots[i],size=r.knot[i].length;
 let seed=j*7.39+clock*.44,breathe=sin(seed+q[0])*.065;
 let linked=r.piece[i]===r.held,C=calibre(size),side=[q[0],0,q[2]],flow=clock*.2;
 if(!linked||!s.turn){
  const phase=r.piece[i][0]*8.96;
  const drift=[cos(phase+flow)*.33,.34*sin(phase+flow)+.16*cos(clock*.61+i),sin(phase-flow)*.31];
  return {p:add(mul(p,s.turn?.985:1),drift),lit:!s.turn,flip:0,rim:1}
 }
 let w=r.entries[i],delta=w-a.t,roll=smooth(.5-delta*4),height=8.56*(.5-w);
 let away=smooth((abs(delta)-.015)*5.3),engage=smooth(a.t*6),tension=a.force;
 let fall=mix(p,[q[0]*.94,height+.18*q[1],q[2]*.94],.12+.76*engage);
 if(j===r.knots[r.first])fall=mix(fall,[0,height,0],.54+.46*engage);
 let far=1+sin(clock*.73+i*.4)*.035;
 let l=mul([fall[0],0,fall[2]],far*(1-.26*tension));
 let lateral=add(mul(l,cos(roll*PI)),mul(cross(Y,l),sin(roll*PI)));
 let offset=unit(sub(p,q)),k=r.knot[i].indexOf(i),alpha=tau*k/size+seed*.067;
 let wrap=size===1?O:mul(polar(X,Z,alpha),C*.69);
 if(size>1)wrap=add(wrap,mul(offset,.055));
 let y=height+(fall[1]-height)*away+breathe*away;
 if(delta>0)y=min(a.height-.06,y);else y=max(a.height+.06,y);
 let out=add([0,y,0],add(mul(lateral,away),mix(wrap,mul(sub(p,q),.54),away)));
 return {p:out,flip:roll,lit:true,rim:away}
}
const play=[[322,104],[595,201],[399,71],[360,360],[649,223],[104,304],[409,71],[264,71],[344,311],[649,344],[360,360],[561,626]];
function retina(g,s,selected=-1,t=0){
 const {dots,wires}=eye(s);
 g.fillStyle='#080612';g.fillRect(0,0,720,720);
 const light=(x,y,r,a,b)=>{
  let c=g.createRadialGradient(x,y,0,x,y,r);c.addColorStop(0,a);c.addColorStop(1,b);g.fillStyle=c;g.fillRect(x-r,y-r,2*r,2*r)
 };
 light(360,360,357,'#5b284655','#07091100');
 g.strokeStyle='#ba928739';g.lineWidth=1;
 for(let r of [349,354]){g.beginPath();g.arc(360,360,r,0,tau);g.stroke()}
 for(let i=0;i<108;i++){
  let a=i*tau/108,dr=i%9?6:16;
  g.beginPath();g.moveTo(360+349*cos(a),360+349*sin(a));g.lineTo(360+(349-dr)*cos(a),360+(349-dr)*sin(a));g.stroke()
 }
 for(let [a,b] of wires){
  const {x,y}=a,u=b.x,v=b.y;
  g.beginPath();g.moveTo(x,y);g.quadraticCurveTo((x+u)/2-(y-v)*.088,(y+v)/2+(x-u)*.088,u,v);
  g.strokeStyle='#d799787c';g.lineWidth=1.65;g.stroke()
 }
 for(let d of dots){
  let {x,y}=d,b=d.i===selected;
  light(x,y,b?58:24,b?'#f4506bdb':'#eb813ca0','#c5531c00');
  g.beginPath();g.arc(x,y,b?17:11,0,tau);g.strokeStyle=b?'#ff7777':'#ffd29b87';g.lineWidth=b?2.5:1;g.stroke();
  g.beginPath();g.arc(x,y,6,0,tau);g.fillStyle=b?'#ff646b':'#fff2c5';g.fill()
 }
}
// Painter's order is by view depth. Everything, including the pleats, is
// built in three dimensions before projection. No image assets.
function stage(g,width,height,s,r,a,t,camera,style={}){
 const {yaw,pitch,zoom}=camera,h=height/2,w=width/2,S=min(width/10.8,height/10.9)*zoom;
 let sn=sin(yaw),cs=cos(yaw),sa=sin(pitch),ca=cos(pitch);
 const project=p=>{
  let x=p[0]*cs+p[2]*sn,z0=p[2]*cs-p[0]*sn,y=ca*p[1]-sa*z0,z=sa*p[1]+ca*z0;
  let k=S*22/(22-z);return [w+k*x,h-k*y,z,k]
 };
 const draw=[],loc=[],B=(x,y)=>g.moveTo(x,y),L=(x,y)=>g.lineTo(x,y);
 const stroke=(c,d=1)=>{g.strokeStyle=c;g.lineWidth=max(.33,d);g.stroke()};
 function line(path,c,d){
  g.beginPath();B(path[0][0],path[0][1]);
  for(let i=1;i<path.length;i++)L(path[i][0],path[i][1]);stroke(c,d)
 }
 function fold(a,b,c){
  g.fillStyle=c;g.beginPath();B(a[0][0],a[0][1]);
  for(let i=1;i<a.length;i++)L(a[i][0],a[i][1]);for(let i=b.length-1;i>=0;i--)L(b[i][0],b[i][1]);
  g.closePath();g.fill()
 }
 function disc(pt,rad,c){
  g.fillStyle=c;g.beginPath();g.arc(pt[0],pt[1],max(.2,rad),0,tau);g.fill()
 }
 function glow(pt,rad,c){
  let [x,y]=pt,q=g.createRadialGradient(x,y,0,x,y,rad);
  q.addColorStop(0,c);q.addColorStop(1,'rgba(20,2,18,0)');g.fillStyle=q;g.fillRect(x-rad,y-rad,rad*2,rad*2)
 }
 function ring(p,u,v,rad,c,d=1,n=40){
  let arc=[];for(let j=0;j<=n;j++)arc.push(project(add(p,mul(polar(u,v,j*tau/n),rad))));
  line(arc,c,d)
 }
 const screenLight=([x,y,z])=>clamp(.6+z*.147,.18,1);
 g.clearRect(0,0,width,height);g.lineCap=g.lineJoin='round';
 for(let i of ids){
  let n=target(s,r,a,i,t);
  if(style.previous)n.p=mix(style.previous[i],n.p,style.flow);
  loc.push(n)
 }
 const centre=project([0,a.height,0]),focus=r.knots[r.first],captive=new Set(r.held);
 const points=loc.map(n=>project(n.p));
 function enqueue(z,f){draw.push([z,f])}
 for(let b of s.e){
  let {i,j,at}=b,A=loc[i].p,D=loc[j].p,mid=mix(A,D,.5),eye=project(mid),dir=unit(sub(D,A));
  let [axis,side]=axes(dir),R=rng((i+1)*1991+(j+1)*45687),phase=R()*tau;
  let u=polar(axis,side,phase+.47*sin(t*.56+phase)),v=cross(dir,u),reach=min(1.65,dist(A,D)),lit=loc[i].lit,fire=at>0;
  let turned=(loc[i].flip+loc[j].flip)>.96;
  let ent=.28+.72*(loc[i].rim+loc[j].rim)*.5;
  let size=ent*(.27+.32*R()+.22*reach)*(fire?1.48:1);
  let tint=turned?0:(names[i][3]+7)%3,glint=screenLight(eye);
  let hue=fire||turned?['#d90444','#ff3423','#ffca72']:!lit?['#2a1746','#935283','#eca791']:[
   ['#086660','#37bdba','#9eeece'],['#2f2861','#8173c4','#f9c4da'],['#862732','#e65c48','#febd65']][tint];
  let coat=(fire||lit?1:.59)*glint;
  // A paired pleat on a bowed stitch. The two surfaces turn over at the throat.
  let rail=[],lows=[],highs=[],fringe=[],marks=[];
  for(let k=0;k<=10;k++){
   let q=k*.1,amp=sin(PI*q),crest=phase+q*2.2+t*.51;
   let p=off(mix(A,D,q),u,amp*size*.24,v,-.24*amp*size);
   let d=size*amp**.76*(1+.34*cos(q*PI)+.064*cos(5*PI*q));
   let wing=add(mul(u,cos(crest*.44)),mul(v,sin(crest*.44)));
   let high=off(p,wing,d,v,.41*d*cos(crest+.5)),low=off(p,wing,-.78*d,v,.68*d);
   let tip=off(high,wing,d*(.27+.13*cos(k*3.1)),dir,d*.28);
   rail.push(project(p));lows.push(project(low));highs.push(project(high));fringe.push(project(tip));
   marks.push(project(off(p,wing,d*.56,v,.4*d)))
  }
  enqueue(eye[2],()=>{
   g.globalAlpha=coat*.79;fold(lows,rail,hue[0]);g.globalAlpha=coat*.52;fold(rail,highs,hue[1]);
   g.globalAlpha=coat*.36;fold(highs,marks,hue[1]);
   g.globalAlpha=coat*.64;line(highs,hue[2],eye[3]*.011);line(lows,hue[1],eye[3]*.012);
   line(marks,hue[2],eye[3]*.007);
   if(fire||i%3===2){
    let outer=fringe.map((p,k)=>[p[0]+(p[0]-rail[k][0])*.26,p[1]+(p[1]-rail[k][1])*.26]);
    line(outer,hue[1],eye[3]*.009);line(fringe,hue[2],eye[3]*.006)
   }
   g.beginPath();
   for(let k=1;k<10;k++){
    let m=rail[k],start=lows[k],tip=fringe[k];B(start[0],start[1]);g.quadraticCurveTo(m[0],m[1],tip[0],tip[1])
   }
   stroke(hue[2],eye[3]*.0065);g.globalAlpha=min(1,coat+.23);line(rail,hue[0],eye[3]*.046);
   line(rail,fire?'#ffce7f':hue[2],eye[3]*(fire?.025:.012));
   for(let k=2;k<10;k+=3)disc(fringe[k],eye[3]*(fire?.022:.013),hue[2]);
   if(fire){let pivot=rail[5];glow(pivot,eye[3]*.56,'#ff420c99');disc(pivot,eye[3]*.043,'#fff3bc')}
   g.globalAlpha=1
  })
 }
 for(let i of ids){
  let p=loc[i].p,pt=points[i],yes=loc[i].lit,warm=r.knot[i].length>1,bead=i>=105,blaze=style.plucked?.includes(i);
  let radius=bead?.175:.077+names[i][4]*.006+(warm?.045:0);
  let [x,y,z,K]=pt,R=radius*K,shine=screenLight(pt),rand=rng(138947+i*31533);
  let D=unit(add(p,[rand()-.5,rand()-.5,rand()-.5])),[u,v]=axes(D);
  let pigment=warm?'#ff936b':yes?'#a7f2e9':'#c69ac8';
  // The long cilia, including the two punctures left behind a stolen stitch.
  let cut=s.donor&&(i===s.donor.i||i===s.donor.j),hairs=cut?12:bead?7:3;
  enqueue(z-.09,()=>{
   g.globalAlpha=shine*(yes||cut?.86:.5);
   for(let j=0;j<hairs;j++){
    let k=rand()*tau,l=(.36+rand()*.89)*loc[i].rim,m=polar(u,v,k);
    const base=project(off(p,D,l*.28,m,.17)),end=project(off(p,D,l,m,.26*sin(t*.6+k)+.52));
    g.beginPath();B(x,y);g.quadraticCurveTo(base[0],base[1],end[0],end[1]);stroke(cut?'#ff4431':pigment,K*.008);
    if(j===0||cut)disc(end,K*.014,cut?'#ff5736':pigment)
   }
   g.globalAlpha=1
  });
  enqueue(z+.022,()=>{
   g.globalAlpha=(yes||bead?1:.71)*min(1,shine+.36);
   if(warm||blaze||bead)glow(pt,K*(blaze?.92:.57),blaze?'#fff092bb':bead?'#ff94225f':'#fa3227af');
   let grad=g.createRadialGradient(x-.32*R,y-.47*R,R*.04,x,y,R);
   grad.addColorStop(0,'#fff8d8');grad.addColorStop(.19,blaze?'#ffffc6':pigment);
   grad.addColorStop(.45,warm?'#e12125':yes?'#537487':'#674069');
   grad.addColorStop(.81,'#1d0e20');grad.addColorStop(.99,warm?'#ffe4ad':pigment);
   disc(pt,R,bead?'#060410':grad);
   if(bead||warm||blaze){
    ring(p,u,v,radius*1.55,bead?'#ffd17a':'#ffaf64',K*.012,26);
    if(bead)ring(p,D,v,radius*1.7,'#ffe7ae',K*.013,30)
   }
   if(blaze){g.beginPath();g.arc(x,y,R+6,0,tau);stroke('#ffe593',1.25)}
   g.globalAlpha=1
  })
 }
 // Split the rigid eyelet by depth so a name can cross through it.
 const rim=[0,a.height,0],mouth=a.radius,top=project([0,13,0]);
 if(s.turn){
  let target=center(r.knot[r.first].map(j=>loc[j].p)),start=project(target);
  let bent=a.t<r.entries[r.first]?[top,centre,start]:[top,start];
  enqueue(start[2]+.04,()=>{
   line(bent,'#871023',S*.041);line(bent,'#ffd786',S*.013);
   glow(start,S*.6,'#ff84378f');
   ring(target,X,Z,calibre(r.knot[r.first].length),'#fdb85a',S*.013)
  })
 }
 for(let j=0;j<72;j++){
  let q=tau*j/72;
  let at=(angle,dr,dy=0)=>project(add([0,a.height+dy,0],mul(polar(X,Z,angle),mouth+dr)));
  let arc=(d,h=0)=>[at(q,d,h),at(q+tau/72,d,h)];
  let k=at(q,0);
  enqueue(k[2],()=>{
   let b=screenLight(k);
   g.globalAlpha=clamp(.59+b*.53);
   line(arc(.043),'#753727',S*.083);
   line(arc(.02,.02),'#ffac4f',S*.033);
   line(arc(.11,.007),'#ffca75',S*.014);
   line(arc(.019,-.044),'#ff623e',S*.013);
   let d=j%6?.162:.246;line([at(q,.095),at(q,d)],'#ffba5a',S*.009);
   if(!(j%6))disc(at(q,d),S*.019,'#ffdf8c');
   if(a.jam&&!(j%9))glow(k,S*.68,'#ff260f5b');
   g.globalAlpha=1
  })
 }
 draw.sort((a,b)=>a[0]-b[0]);for(let d of draw)d[1]();
 return {pos:loc.map(n=>n.p),points,centre}
}
// Ordinal coordinates in each player's own 720 px eye. Original choices
// remain untouched. A revision passes later coordinates to a different eye.
function perform(changes=[],angle=null){
 let s=start(),all=[s],choices=[];
 let a=angle*PI/180;
 for(let turn=0;turn<12;turn++){
  let move=changes.find(v=>v[0]===turn),high=angle!=null;
  let d=high?eye(s).dots.sort((u,v)=>(u.y-v.y)*cos(a)+(u.x-v.x)*sin(a))[0]
   :pointAt(s,...(move?move.slice(1):play[turn]));
  choices.push(d);s=choose(s,d.i);all.push(s)
 }
 return {all,choices}
}
const $=id=>document.getElementById(id),canvas=$('instrument'),g=canvas.getContext('2d'),vis=$('vision'),vg=vis.getContext('2d');
const buffer=document.createElement('canvas');buffer.width=buffer.height=720;
let changes=[],angle=null,step=6,view='body',gauge=4,pull=0,wanted=0,rotating=!matchMedia('(prefers-reduced-motion: reduce)').matches,playing=false,marked=false;
let paused=false,score,s,r,records,hold=null,quick,interval=0,previous,firstFrame=0,rendered,plucked=[],lastTouch=0,spin=0;
let W,H,px,clock=3.34,before=0,dirty=true,starting=true,art;
let camera={yaw:-1.8,pitch:.33,zoom:1.01},zoomStart;
const presets=[1,2,3,4,5,6,108],span=(x,c=1)=>String(x).padStart(c,'0');
const sky=(k,v)=>{$(k).style.setProperty('--pct',100*v/Number($(k).max)+'%');$(k).value=String(v)};
function load(){
 if(location.hash==='#432'){quick='deep';return}
 if(location.hash==='#tilt'){quick='tilt';return}
 if(!location.hash.startsWith('#v'))return;
 try{
  const [a,b,c,d,e,f]=JSON.parse(atob(location.hash.slice(2,1300)));
  const ok=(v,top)=>Number.isInteger(v)&&v>=0&&v<=top;
  if(!ok(a,12)||!presets.includes(b)||!ok(c,100)||!['body','eye'].includes(d)||!(e===null||ok(e,90)))return;
  if(!Array.isArray(f)||f.length>12||f.some(q=>!Array.isArray(q)||q.length!==3||!ok(q[0],11)||!ok(q[1],720)||!ok(q[2],720)))return;
  step=a;gauge=b;pull=wanted=c/100;view=d;angle=e;changes=f;starting=false
 }catch{}
}
function address(){return location.pathname+'#v'+btoa(JSON.stringify([step,gauge,Math.round(wanted*100),view,angle,changes]))}
function rebuild(){
 score=perform(changes,angle);records=score.all.map(rig);s=score.all[step];r=records[step];dirty=true
}
let audio,master;
function quiet(){
 if(!audio)return;
 master.gain.setTargetAtTime(.00001,audio.currentTime,.018)
}
function tone(nodes){
 if(!audio||!$('sound').matches('[aria-pressed="true"]'))return;
 const time=audio.currentTime,voices=nodes.filter(i=>i<105);
 for(let [k,i] of voices.entries()){
  let pitch=[0,2,4,7,9,11][names[i][3]]+(names[i][4]%3)*12;
  let t=time+.021*k,hz=110*pow(2,pitch/12),p=audio.createStereoPanner?.(),out=master;
  if(p){p.pan.value=clamp(s.p[i][0]/5,-.85,.85);p.connect(master);out=p}
  for(let [part,volume] of [[1,.23],[2.008,.077],[3.96,.033]]){
   let o=audio.createOscillator(),gain=audio.createGain();o.frequency.value=hz*part;
   gain.gain.setValueAtTime(.00001,t);gain.gain.exponentialRampToValueAtTime(volume/sqrt(voices.length),t+.023);gain.gain.exponentialRampToValueAtTime(.00001,t+3.7/sqrt(part));
   o.connect(gain);gain.connect(out);o.start(t);o.stop(t+4)
  }
 }
}
$('sound').onclick=async()=>{
 let b=$('sound'),on=b.getAttribute('aria-pressed')==='false';
 if(on){
  try{
   if(!audio){
    audio=new (window.AudioContext||window.webkitAudioContext)();
    master=audio.createGain();let limiter=audio.createDynamicsCompressor();master.connect(limiter);limiter.connect(audio.destination)
   }
   await audio.resume();master.gain.setTargetAtTime(.55,audio.currentTime,.02)
  }catch{tell('Audio is unavailable in this browser');return}
 }else quiet();
 b.setAttribute('aria-pressed',String(on));b.title=on?'Mute sound':'Enable sound';b.setAttribute('aria-label',b.title);
 if(on)tone(s.selected||[0])
};
function showHint(){
 let text=hold;
 if(!text){
  if(view==='eye')text=step===12?'The next eye · Rewind to change a choice':marked?'The hand chose the red light':'Tap one light to favour it';
  else if(!step)text='Before the first choice · Press play';
  else{
   let m=haul(r,pull,gauge);
   if(m.jam)text='Caught · '+r.knot[m.stop].length+' names in one knot. Widen the eyelet.';
   else if(pull>.001)text=m.passed+' / '+r.held.length+' names through';
   else text='Drag to turn · Tap to pluck · Pull the first thread'
  }
 }
 $('hint').textContent=text;
}
function tell(str='',ms=3900){clearTimeout(interval);hold=str;showHint();if(str&&ms)interval=setTimeout(()=>tell(),ms)}
function look(){
 if(view!=='eye')return;
 retina(vg,s,marked&&step<12?score.choices[step].i:-1);
 if(angle!==null){
  const tmp=buffer;tmp.getContext('2d').drawImage(vis,0,0);
  vg.save();vg.translate(360,360);vg.rotate(angle*PI/180);vg.scale(.84,.84);vg.fillStyle='#080612';vg.fillRect(-525,-525,1050,1050);vg.drawImage(tmp,-360,-360);vg.restore()
 }
}
function sync(){
 let body=view==='body';
 canvas.hidden=!body;vis.hidden=body;$('gauge').hidden=!body;$('hands').hidden=body;
 $('eye').setAttribute('aria-pressed',String(!body));$('body').setAttribute('aria-pressed',String(body));
 $('mark').disabled=step===12;$('mark').textContent=marked?'Hide choice':'Show choice';
 $('undo').disabled=!changes.length;$('original').disabled=!changes.length&&angle===null;
 $('home').disabled=!body;$('draw').disabled=$('pull').disabled=$('widen').disabled=!step;
 $('prev').disabled=step===0;$('next').disabled=step===12;
 $('widen').textContent='Eyelet '+(gauge===108?'∞':gauge);
 $('pull').textContent=wanted?'Release':'Pull ↑';
 $('play').setAttribute('aria-label',playing?'Pause turns':'Play turns');
 $('play').innerHTML=playing?'Ⅱ':'<svg viewBox="0 0 24 24"><path d="M6 4v16l14-8Z"/></svg>';
 $('log').textContent=(angle!=null?angle+'°':changes.length?'Edited':'Turn')+' '+span(step,2)+' / 12 ↗';
 $('counts').textContent=(step?r.held.length+' held':'107 threads')+' · '+eye(s).dots.length+' in sight';
 sky('time',step);sky('draw',Math.round(wanted*100));showHint();look();dirty=true
}
function change(k,resetPull=true){
 previous=rendered?.pos;firstFrame=performance.now();
 step=clamp(k,0,12);s=score.all[step];r=records[step];starting=false;
 if(resetPull)pull=wanted=0;
 plucked=[];marked=false;tell();sync();
 if(step)tone(s.selected)
}
function move(k){playing=false;change(k)}
function size(){
 let box=$('scene').getBoundingClientRect();W=max(1,box.width);H=max(1,box.height);px=min(devicePixelRatio||1,2.5,2048/max(W,H));
 canvas.width=Math.round(W*px);canvas.height=Math.round(H*px);g.setTransform(px,0,0,px,0,0);
 vis.style.width=vis.style.height=(min(W,H)-5)+'px';dirty=true
}
function tick(now){
 let dt=clamp((now-before)*.001,0,.065);before=now;
 if(!paused){
  if(playing&&now>=art){
   if(step===11)playing=false;change(step+1);art=now+1910
  }
  if(view==='body'){
   if(rotating){camera.yaw+=.127*dt;clock+=dt;dirty=true}
   if(abs(pull-wanted)>1e-6){
    let old=haul(r,pull,gauge),speed=wanted>pull?.175:.47;
    pull+=clamp(wanted-pull,-dt*speed,dt*speed);
    let next=haul(r,pull,gauge);
    if(!old.jam&&next.jam)tone(r.knot[next.stop]);
    if(!next.jam&&next.passed>old.passed){let k=r.route.find(i=>r.entries[i]>old.t&&r.entries[i]<=next.t);if(k!=null)tone(r.knot[k])}
    sky('draw',Math.round(pull*100));showHint();dirty=true
   }
   if(plucked.length&&now-lastTouch>1500){plucked=[];dirty=true}
   if(dirty||previous){
    let flow=smooth((now-firstFrame)/650);
    rendered=stage(g,W,H,s,r,haul(r,pull,gauge),clock,camera,{plucked,previous,flow});
    if(flow===1)previous=undefined;dirty=false
   }
  }
 }
 requestAnimationFrame(tick)
}
let fingers=new Map(),travel=0;
canvas.onpointerdown=e=>{
 canvas.setPointerCapture(e.pointerId);fingers.set(e.pointerId,[e.clientX,e.clientY]);travel=fingers.size===1?0:100;
 rotating=false;playing=false;sync()
};
canvas.onpointermove=e=>{
 if(!fingers.has(e.pointerId))return;
 let [x,y]=fingers.get(e.pointerId),X=e.clientX,Y=e.clientY;
 let dx=X-x,dy=Y-y;travel+=Math.hypot(dx,dy);
 if(fingers.size===1){
  camera.yaw+=dx*4/min(W,H);camera.pitch=clamp(camera.pitch+dy*4/min(W,H),-1.48,1.48)
 }else if(fingers.size===2){
  let [a,b]=[...fingers].find(([i])=>i!==e.pointerId)[1];
  camera.zoom=clamp(camera.zoom*Math.hypot(a-X,b-Y)/max(1,Math.hypot(a-x,b-y)),.58,4.5)
 }
 fingers.set(e.pointerId,[X,Y]);dirty=true
};
canvas.onpointercancel=e=>fingers.delete(e.pointerId);
canvas.onpointerup=e=>{
 fingers.delete(e.pointerId);if(travel>7||!rendered)return;
 let rect=canvas.getBoundingClientRect(),id=-1,best=36;
 rendered.points.forEach(([x,y,z,K],i)=>{
  let d=Math.hypot(e.clientX-rect.left-x,e.clientY-rect.top-y)-.12*K-z;
  if(d<best){best=d;id=i}
 });
 if(id===-1){tell();return}
 plucked=r.knot[id];lastTouch=performance.now();tone(plucked);
 let n=plucked.length;tell((id+1)+' · '+tag(id)+(n>1?' · '+n+' in one knot':id>104?' · silent':''));dirty=true
};
canvas.onwheel=e=>{e.preventDefault();camera.zoom=clamp(camera.zoom*Math.exp(-e.deltaY*.0015),.58,4.5);dirty=true};
$('home').onclick=()=>{camera={yaw:-1.8,pitch:.33,zoom:1.01};rotating=!rotating;dirty=true;tell(rotating?'Turning':'View centred')};
$('eye').onclick=()=>{playing=false;view='eye';marked=false;tell();sync()};
$('body').onclick=()=>{playing=false;view='body';tell();sync()};
$('pull').onclick=()=>{playing=false;wanted=wanted?0:1;tell();sync()};
$('draw').oninput=e=>{playing=false;wanted=pull=Number(e.target.value)/100;tell();sync()};
$('widen').onclick=()=>{gauge=presets[(presets.indexOf(gauge)+1)%presets.length];tell();sync()};
$('play').onclick=()=>{
 playing=!playing;
 if(playing){
  if(step===12||starting)change(0);
  art=performance.now()+1200
 }
 sync()
};
$('prev').onclick=()=>move(step-1);$('next').onclick=()=>move(step+1);
$('time').oninput=e=>move(Number(e.target.value));
$('mark').onclick=()=>{playing=false;marked=!marked;tell();sync()};
vis.onclick=e=>{
 if(step>=12){tell('Move back one turn to choose');return}
 if(angle!=null){tell('Choose Original to play your own hand');return}
 let b=vis.getBoundingClientRect(),x=Math.round(720*(e.clientX-b.left)/b.width),y=Math.round(720*(e.clientY-b.top)/b.height);
 let d=pointAt(s,x,y);
 if(Math.hypot(x-d.x,y-d.y)>40){tell('Choose a light inside the eye');return}
 changes=changes.filter(c=>c[0]<step);changes.push([step,x,y]);rebuild();move(step+1);tell('Your choice · '+eye(s).dots.length+' in sight')
};
$('undo').onclick=()=>{let [k]=changes.pop();rebuild();move(k)};
function fresh(){angle=null;changes=[];gauge=4;rebuild();move(0)}
$('original').onclick=fresh;
$('reset').onclick=()=>{$('about').close();view='body';fresh();camera={yaw:-1.8,pitch:.33,zoom:1.01};history.replaceState(null,'',location.pathname)};
$('share').onclick=async()=>{
 playing=false;sync();history.replaceState(null,'',address());
 try{await navigator.clipboard.writeText(location.href);tell('Link copied · Your choices travel with it')}
 catch{tell('Copy the page address to share this form')}
};
function modal(id){
 paused=true;playing=false;sync();$(id).showModal();$(id).scrollTop=0
}
$('info').onclick=()=>modal('about');
for(let b of document.querySelectorAll('dialog')){
 b.onclose=()=>{paused=false;dirty=true};
 b.querySelector('.close').onclick=()=>b.close()
}
$('log').onclick=()=>{
 $('logtitle').textContent=step?'Turn '+step:'Before';
 let list=$('ledger');list.replaceChildren();
 let info='105 spoken names, three blanks and 107 threads.';
 if(step){
  let v=score.all[step],q=score.choices[step-1].names;
  info='The light held '+q.map(i=>(i+1)+' '+tag(i)).join(' · ')+'. The new thread joins '+(v.seam.i+1)+' and '+(v.seam.j+1)+'. The thread between '+(v.donor.i+1)+' and '+(v.donor.j+1)+' gave way. Name '+(v.lead+1)+' moved farther. Its side gave the next eye '+eye(v).dots.length+' lights.';
 }
 $('logdetail').textContent=info;
 for(let j=1;j<=12;j++){
  const v=score.all[j],q=score.choices[j-1].names;
  let row=document.createElement('button'),i=document.createElement('span'),nm=document.createElement('strong'),n=document.createElement('em');
  i.textContent=span(j,2);nm.textContent=q.map(tag).join(' · ');nm.lang='sa';
  n.textContent=eye(v).dots.length+' in sight';
  row.append(i,nm,n);row.setAttribute('aria-pressed',String(step===j));row.onclick=()=>{$('book').close();move(j)};
  list.append(row)
 }
 modal('book')
};
let base,compare;
function tilted(id,slant,val){
 let final=val.all[12],ctx=$(id).getContext('2d');
 const tmp=buffer;
 retina(tmp.getContext('2d'),final);
 ctx.fillStyle='#080612';ctx.fillRect(0,0,720,720);
 ctx.save();ctx.translate(360,360);ctx.rotate(slant*PI/180);ctx.scale(.86,.86);ctx.drawImage(tmp,-360,-360);ctx.restore();
 return eye(final).dots.length+' in sight'
}
function test(n){
 n=clamp(n,0,90);sky('slant',n);$('angle').textContent=n+'°';compare=perform([],n);
 $('result').textContent=tilted('right',n,compare);
 let k=base.choices.findIndex((d,i)=>d.i!==compare.choices[i].i);
 $('difference').textContent=k===-1?'Both eyes made the same twelve choices.':'The first different choice came on turn '+(k+1)+'. The eye on the left took '+(base.choices[k].i+1)+', the one on the right took '+(compare.choices[k].i+1)+'. Each picture shows what a thirteenth hand would see.';
}
$('tilt').onclick=()=>{
 base=perform([],3);$('base').textContent=tilted('left',3,base);test(angle??4);modal('test')
};
$('slant').oninput=e=>test(Number(e.target.value));
$('less').onclick=()=>test(Number($('slant').value)-1);
$('more').onclick=()=>test(Number($('slant').value)+1);
$('inspect').onclick=()=>{
 $('test').close();view='body';changes=[];angle=Number($('slant').value);rebuild();move(12)
};
$('real').onclick=()=>{$('test').close();view='body';fresh()};
window.onresize=size;
load();rebuild();size();sync();requestAnimationFrame(tick);
if(quick==='tilt')$('tilt').onclick();
// At time 216 both histories have the same positions and threads. Only
// the next visible set differs. No agent was asked for these extra moves.
const leftRun=[start()],rightRun=[];
let nowLong=0,openOnce=false,inBody=false,busy=false;
const theta=3*PI/180;
function maxLight(v){
 return eye(v).dots.sort((a,b)=>(a.y-b.y)*cos(theta)+(a.x-b.x)*sin(theta))[0]
}
function paintRun(seq,k,id,output){
 const v=seq[k],canvas=$(id),c=canvas.getContext('2d'),d=maxLight(v),count=eye(v).dots.length;
 if(inBody){
  stage(c,720,720,v,rig(v),haul(rig(v),0,4),3.34,{yaw:-1.8,pitch:.33,zoom:.97},{plucked:d.names})
 }else{
  const tmp=buffer;retina(tmp.getContext('2d'),v,d.i);
  c.fillStyle='#080612';c.fillRect(0,0,720,720);
  c.save();c.translate(360,360);c.rotate(theta);c.scale(.92,.92);c.drawImage(tmp,-360,-360);c.restore()
 }
 let out=$(output);out.replaceChildren();
 let row=document.createElement('strong');
 row.textContent=d.names.length===1?tag(d.i):d.names.length+' names in one light';
 let recent=seq.slice(max(1,k-5),k+1).map(q=>q.fav+1);
 out.append(count+' in sight',row,recent.length?recent.join(' · '):'—')
}
function longView(k){
 nowLong=clamp(k,0,min(leftRun.length-1,openOnce?rightRun.length-1:216));
 sky('longtime',nowLong);$('longtime').disabled=busy;
 $('backbeat').disabled=busy||nowLong===0;$('forwardbeat').disabled=busy||nowLong===(openOnce?432:216);
 $('reading').textContent='Turn '+nowLong+' / 432';
 $('intervene').disabled=busy;$('compareBody').textContent=inBody?'See both eyes':'See both bodies';
 $('intervene').textContent=busy?'Running…':openOnce?'Replay from 216':'Open for one turn';
 paintRun(leftRun,nowLong,'kept','old');paintRun(openOnce?rightRun:leftRun,nowLong,'wide','new');
 $('consequence').textContent=busy?'Calculating each choice in your browser.':!openOnce?'Both eyes have the same history. Open the right eye once, then follow the two runs.':nowLong===216?'Only the visible set changes here. The pulse, positions and threads match.':'The lit point is next. Numbers show the last six choices. A knot is identified by its lowest name number.'
}
function stepRun(seq){let v=seq.at(-1);seq.push(choose(v,maxLight(v).i))}
function growLong(){
 if(!$('many').open){busy=false;return}
 const stop=openOnce?432:216;
 let t=performance.now(),seq=openOnce?rightRun:leftRun;
 do{
  if(seq.length>stop)break;
  if(openOnce&&leftRun.length===seq.length)stepRun(leftRun);
  stepRun(seq)
 }while(performance.now()-t<22);
 let k=seq.length-1;busy=k<stop;
 if(!busy||k-nowLong>=6)longView(k);
 if(busy)requestAnimationFrame(growLong)
}
$('deep').onclick=()=>{
 inBody=false;openOnce=false;modal('many');busy=leftRun.length<=216;longView(min(leftRun.length-1,216));
 if(busy)requestAnimationFrame(growLong)
};
$('intervene').onclick=()=>{
 if(openOnce){openOnce=false;longView(216);return}
 openOnce=true;rightRun.length=0;
 for(let i=0;i<216;i++)rightRun.push(leftRun[i]);
 rightRun.push({...leftRun[216],visible:ids});
 busy=true;longView(216);requestAnimationFrame(growLong)
};
$('compareBody').onclick=()=>{inBody=!inBody;longView(nowLong)};
$('longtime').oninput=e=>longView(Number(e.target.value));
$('backbeat').onclick=()=>longView(nowLong-1);
$('forwardbeat').onclick=()=>longView(nowLong+1);
if(quick==='deep')$('deep').onclick();

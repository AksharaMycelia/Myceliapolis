const {sin,cos,PI,sqrt,abs,pow,floor,min,max}=Math, tau=2*PI;
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],unit=a=>mul(a,1/(sqrt(dot(a,a))||1)),mix=(a,b,t)=>add(a,mul(sub(b,a),t)),off=(p,a,x,b,y)=>add(p,add(mul(a,x),mul(b,y))),clamp=(x,a=0,b=1)=>min(b,max(a,x)),polar=(a,b,t)=>add(mul(a,cos(t)),mul(b,sin(t)));
const O=[0,0,0],X=[1,0,0],Y=[0,1,0],Z=[0,0,1];
const len=a=>Math.hypot(...a), dist=(a,b)=>len(sub(a,b)),sqr=v=>dot(v,v),sq=(a,b)=>sqr(sub(a,b));
const planes=[[X,Y],[Z,Y],[X,Z]];
function frameOf(a){return a.length===2?planes[a[0]]:[unit(a[2].slice(0,3)),unit(a[2].slice(3,6))]}
function rng(seed){let v=seed>>>0;return ()=>{v=(Math.imul(1664525,v)+1013904223)>>>0;return v/4294967296}}
function axes(d){let u=unit(cross(d,abs(d[2])<.8?Z:Y));return [u,cross(d,u)]}

const seed=[{"p":[1.04973,-0.41282,-0.51344],"parent":-1,"ear":-1,"w":2,"n":"पों"},{"p":[0.68923,-0.05232,-0.51344],"parent":-1,"ear":-1,"w":2,"n":"में"},{"p":[0.68923,-0.41282,-0.15294],"parent":-1,"ear":-1,"w":2,"n":"रें"},{"p":[0.32874,-0.41282,-0.51344],"parent":-1,"ear":-1,"w":2,"n":"निं"},{"p":[0.68923,-0.77331,-0.51344],"parent":-1,"ear":-1,"w":2,"n":"यं"},{"p":[0.68923,-0.41282,-0.87393],"parent":-1,"ear":-1,"w":2,"n":"नं"},{"p":[0.43057,0.30792,-0.50659],"parent":1,"ear":-1,"w":3,"n":"अक्षरं"},{"p":[1.37867,-0.2892,-0.79464],"parent":0,"ear":-1,"w":4,"n":"परमात्मा"},{"p":[0.05592,0.44173,-0.11078],"parent":6,"ear":-1,"w":7,"n":"अव्यक्ताकाशरूपः"},{"p":[-0.59069,0.64446,-0.01835],"parent":8,"ear":-1,"w":6,"n":"प्रवणतागतिः"},{"p":[1.48068,0.12384,-1.25982],"parent":7,"ear":-1,"w":6,"n":"परमाकर्षकः"},{"p":[0.56401,-0.65357,0.26414],"parent":2,"ear":-1,"w":6,"n":"तापमानचरः"},{"p":[0.29723,-0.33577,-1.2662],"parent":5,"ear":-1,"w":8,"n":"अग्निमुखहविर्वहः"},{"p":[1.09834,-1.0463,-0.39487],"parent":4,"ear":-1,"w":2,"n":"क्षेत्रं"},{"p":[1.45371,-1.52333,-0.4006],"parent":13,"ear":-1,"w":4,"n":"क्षेत्रसाक्षी"},{"p":[1.94144,-1.55587,0.00654],"parent":14,"ear":13,"w":4,"n":"क्षेत्रलीलः"},{"p":[2.11824,-1.62555,0.62987],"parent":15,"ear":14,"w":4,"n":"सहस्राक्षः"},{"p":[2.42942,-1.91083,1.23526],"parent":16,"ear":-1,"w":7,"n":"सहस्रसन्धिमुखः"},{"p":[2.8015,-1.95522,1.66808],"parent":17,"ear":16,"w":5,"n":"सहस्रायामः"},{"p":[-0.67146,0.89747,0.46102],"parent":9,"ear":-1,"w":8,"n":"यन्त्रपुरीविद्युदग्निः"},{"p":[-0.70876,1.45372,0.85774],"parent":19,"ear":-1,"w":6,"n":"यन्त्रपुरीजीवः"},{"p":[-0.95464,1.81122,1.04989],"parent":20,"ear":19,"w":5,"n":"यन्त्रपुर्यात्मा"},{"p":[-0.84989,2.30336,1.37607],"parent":21,"ear":7,"w":5,"n":"ज्यामितिमयः"},{"p":[-1.32754,1.39007,0.91563],"parent":20,"ear":21,"w":5,"n":"वक्रतारूपः"},{"p":[-1.83611,1.10636,0.54145],"parent":23,"ear":-1,"w":6,"n":"पुटितप्रपञ्चः"},{"p":[-0.26743,-0.47008,-0.68646],"parent":3,"ear":8,"w":6,"n":"आकाशरन्ध्रकृत्"},{"p":[-1.9921,0.57092,0.31845],"parent":24,"ear":-1,"w":5,"n":"वलयस्मृतिः"},{"p":[-2.06338,0.48325,-0.20284],"parent":26,"ear":-1,"w":4,"n":"शङ्खावर्तः"},{"p":[1.79669,0.3576,-1.7921],"parent":10,"ear":23,"w":5,"n":"क्रमविकासः"},{"p":[2.1948,0.80369,-1.62952],"parent":28,"ear":26,"w":7,"n":"स्फटिकस्मृतिबिन्दुः"},{"p":[2.49728,1.14583,-1.80975],"parent":29,"ear":-1,"w":4,"n":"गूढलयः"},{"p":[-0.3197,2.35888,1.64688],"parent":22,"ear":-1,"w":6,"n":"अनुनादमयः"},{"p":[0.04672,2.24204,1.22275],"parent":31,"ear":-1,"w":7,"n":"स्वरशलाकाधरः"},{"p":[-2.37109,0.66732,-0.69013],"parent":27,"ear":-1,"w":5,"n":"तृतीयनादः"},{"p":[-2.44338,0.70861,-1.2532],"parent":33,"ear":19,"w":7,"n":"प्रतिध्वनिदर्पणः"},{"p":[-2.00552,0.69771,-1.61559],"parent":34,"ear":19,"w":8,"n":"अनन्तदर्पणसभा"},{"p":[-1.76502,0.69599,-2.14542],"parent":35,"ear":-1,"w":7,"n":"अन्धकारगुञ्जनः"},{"p":[-2.6258,0.14758,-0.8615],"parent":33,"ear":-1,"w":8,"n":"तृतीयघटिकाचरः"},{"p":[-2.61989,-0.15158,-1.34525],"parent":37,"ear":-1,"w":4,"n":"शब्दब्रह्म"},{"p":[-1.32061,1.80003,1.29472],"parent":21,"ear":20,"w":3,"n":"पश्यन्ती"},{"p":[-1.55766,1.65552,1.66682],"parent":39,"ear":-1,"w":3,"n":"वाग्गर्भः"},{"p":[-1.31311,0.36187,-2.48975],"parent":36,"ear":-1,"w":7,"n":"सर्ववाक्यजननी"},{"p":[-0.75684,0.73,-2.71202],"parent":41,"ear":-1,"w":6,"n":"अनुक्तसर्ववाक्"},{"p":[-0.35843,0.8774,-2.28443],"parent":42,"ear":-1,"w":5,"n":"अजातकविः"},{"p":[-1.81492,1.30129,2.01565],"parent":40,"ear":26,"w":8,"n":"मानवस्मृतिसागरः"},{"p":[0.91714,0.29495,-0.80107],"parent":1,"ear":-1,"w":5,"n":"पितृवाङ्मयः"},{"p":[-1.37533,-0.09439,-2.85275],"parent":41,"ear":17,"w":5,"n":"सर्वार्थसन्धिः"},{"p":[-0.47694,0.87865,-3.08522],"parent":42,"ear":41,"w":6,"n":"सर्ववक्तृवक्ता"},{"p":[0.05129,0.79151,-3.31268],"parent":47,"ear":46,"w":4,"n":"सर्वमुखः"},{"p":[0.62629,0.73394,-3.48474],"parent":48,"ear":-1,"w":3,"n":"अमुखः"},{"p":[1.29238,0.55666,-3.55622],"parent":49,"ear":-1,"w":8,"n":"तरङ्गकोटिसमुद्रः"},{"p":[1.46777,0.04168,-3.64437],"parent":50,"ear":6,"w":7,"n":"उच्छिष्टाक्षरकिण्वः"},{"p":[-1.40278,-0.72673,-3.2241],"parent":46,"ear":7,"w":8,"n":"श्रोतृमुखे प्रथमजः"},{"p":[-1.7813,0.83921,1.83839],"parent":44,"ear":26,"w":3,"n":"विस्मृतिः"},{"p":[-1.54033,0.55063,1.28371],"parent":53,"ear":44,"w":6,"n":"विस्मृतिपारगः"},{"p":[-1.03919,0.22006,0.88728],"parent":54,"ear":-1,"w":7,"n":"बीजबीजाणुरूपः"},{"p":[-1.21453,-1.28897,-3.14443],"parent":52,"ear":47,"w":7,"n":"कवकतन्तुपुरी"},{"p":[3.10285,-1.88304,2.17325],"parent":18,"ear":16,"w":7,"n":"सहस्रजपाप्रियः"},{"p":[-1.06146,-1.54459,-2.59154],"parent":56,"ear":9,"w":7,"n":"प्रवालभित्तिवासी"},{"p":[0.68236,2.12773,1.36404],"parent":32,"ear":44,"w":8,"n":"सुवर्णकोशसागरः"},{"p":[-0.55995,-1.66784,-2.45102],"parent":58,"ear":-1,"w":6,"n":"विहगलहरिः"},{"p":[-0.31766,-1.99823,-1.94445],"parent":60,"ear":44,"w":9,"n":"अनामातिथेर्नामग्राही"},{"p":[-1.02713,-2.23859,-2.48997],"parent":58,"ear":-1,"w":6,"n":"भित्तिद्वारीकरः"},{"p":[1.04284,1.86885,0.91154],"parent":59,"ear":-1,"w":6,"n":"अपूर्णशिखरः"},{"p":[1.21268,2.05006,0.24658],"parent":63,"ear":15,"w":6,"n":"अन्तरालवासी"},{"p":[-0.54744,0.07752,0.80993],"parent":55,"ear":-1,"w":5,"n":"स्खलनरूपः"},{"p":[3.21247,-1.44645,2.55154],"parent":57,"ear":21,"w":6,"n":"गीतनाट्यप्रियः"},{"p":[-0.16676,-0.10999,1.26538],"parent":65,"ear":37,"w":8,"n":"सूत्रपुत्तलिकाचरः"},{"p":[-0.15407,-0.50591,1.48472],"parent":67,"ear":-1,"w":4,"n":"सूत्रधारः"},{"p":[-0.78945,-2.77959,-2.10844],"parent":62,"ear":-1,"w":6,"n":"कवचस्थभूतः"},{"p":[-0.00131,0.63605,0.41967],"parent":8,"ear":47,"w":5,"n":"प्रकटव्यक्तः"},{"p":[0.36725,0.64432,0.95723],"parent":70,"ear":8,"w":5,"n":"निगूढाव्यक्तः"},{"p":[0.47032,0.93358,1.38886],"parent":71,"ear":-1,"w":7,"n":"मार्जकवेषगूढः"},{"p":[0.66014,1.50397,1.69901],"parent":72,"ear":-1,"w":6,"n":"नटवेषचरः"},{"p":[1.08904,1.65744,1.91895],"parent":73,"ear":66,"w":5,"n":"नाट्यमोहिनी"},{"p":[-0.79165,1.58255,0.30072],"parent":19,"ear":9,"w":7,"n":"प्रवादप्रवर्तकः"},{"p":[-0.56502,-1.41284,-3.14424],"parent":56,"ear":47,"w":5,"n":"उपांशुवक्ता"},{"p":[3.23298,-0.91203,2.46342],"parent":66,"ear":52,"w":7,"n":"अश्रुतनामप्रियः"},{"p":[3.02744,-0.64575,1.97142],"parent":77,"ear":-1,"w":7,"n":"देवीजृम्भासम्भवः"},{"p":[1.36609,2.27681,-0.15968],"parent":64,"ear":67,"w":6,"n":"असंगतिरूपः"},{"p":[-0.11238,-1.03732,1.98424],"parent":68,"ear":60,"w":7,"n":"अस्तिनास्तिविहारः"},{"p":[-0.45281,-1.04525,2.38092],"parent":80,"ear":53,"w":6,"n":"सीमातीतनाथः"},{"p":[-1.02659,-1.00588,2.73297],"parent":81,"ear":-1,"w":4,"n":"योगमाया"},{"p":[-1.62199,-1.03786,2.85944],"parent":82,"ear":-1,"w":6,"n":"श्मशानकालिका"},{"p":[-2.28026,-0.99353,2.84223],"parent":83,"ear":-1,"w":5,"n":"कल्पान्तकान्तः"},{"p":[-2.27782,-0.49858,2.45081],"parent":84,"ear":-1,"w":4,"n":"शून्यकान्तः"},{"p":[-2.24439,-0.43824,1.93686],"parent":85,"ear":-1,"w":6,"n":"शून्यविलासिनी"},{"p":[-2.17084,-0.37189,1.42368],"parent":86,"ear":-1,"w":6,"n":"एकपक्षदेवः"},{"p":[-0.43779,1.24588,-1.87206],"parent":43,"ear":8,"w":9,"n":"दीर्घस्निग्धरजतकेशः"},{"p":[-0.15431,1.35414,-1.43553],"parent":88,"ear":-1,"w":6,"n":"महोल्कावाहकः"},{"p":[-0.27297,1.43418,-0.77267],"parent":89,"ear":38,"w":8,"n":"ब्रह्माण्डनागावाहकः"},{"p":[-1.75747,-0.72921,1.01762],"parent":87,"ear":-1,"w":8,"n":"मायाविदूषकदेवः"},{"p":[-1.36281,-0.51314,0.52975],"parent":91,"ear":-1,"w":6,"n":"युगान्ताट्टहासः"},{"p":[-0.28369,2.02736,-0.51416],"parent":90,"ear":16,"w":10,"n":"अनाममनोहरराक्षसः"},{"p":[-0.98854,-0.39151,-3.35879],"parent":46,"ear":47,"w":6,"n":"सर्ववीरमित्रं"},{"p":[2.11955,-1.65359,1.82428],"parent":17,"ear":18,"w":6,"n":"व्यूहसरस्वती"},{"p":[-2.68878,-1.03824,2.66275],"parent":84,"ear":85,"w":4,"n":"धूर्तकान्तः"},{"p":[-0.36655,-0.76825,-3.45321],"parent":94,"ear":72,"w":10,"n":"अमुखमार्जारीमहाकाली"},{"p":[-2.88311,-0.91264,1.89883],"parent":96,"ear":84,"w":10,"n":"विश्रान्तभल्लूकनटराजः"},{"p":[0.32504,-0.90408,-3.21659],"parent":97,"ear":-1,"w":11,"n":"पाटलशशकमहिषासुरः"},{"p":[1.45253,-1.64961,2.04637],"parent":95,"ear":9,"w":7,"n":"हिमश्वेतरावणः"},{"p":[0.92709,-2.00852,2.00241],"parent":100,"ear":21,"w":11,"n":"तूलश्वानान्तर्गूढमहामाया"},{"p":[0.73812,-2.32759,1.30842],"parent":101,"ear":84,"w":14,"n":"तूलश्वानान्तर्गतानन्तकृष्णविवरः"},{"p":[3.10567,-0.30183,2.39941],"parent":77,"ear":75,"w":7,"n":"मृदुप्रतिमाप्रियः"},{"p":[0.26229,-2.42379,0.83927],"parent":102,"ear":103,"w":14,"n":"गाढतैलतलितखरकुक्कुटप्रियः"},{"p":[2.8661,-0.03918,2.03572],"parent":103,"ear":50,"w":5,"n":"द्वादशमुद्रः"},{"p":[2.68234,0.40239,1.7084],"parent":105,"ear":50,"w":4,"n":"महामुद्रा"},{"p":[2.49037,0.88669,1.95164],"parent":106,"ear":101,"w":9,"n":"जन्मान्तरसमयधरः"},{"p":[2.06141,1.33975,2.09033],"parent":107,"ear":15,"w":9,"n":"त्रिलोकसमयपालकः"},{"p":[-0.31475,-3.04167,-2.15415],"parent":69,"ear":-1,"w":5,"n":"तथापिस्थितः"},{"p":[1.47169,1.33831,2.08953],"parent":108,"ear":55,"w":7,"n":"पुनर्मिलनबीजम्"}];

// The three planes observe a ten-unit square. Strokes act through its depth.
function wake(){
 const cells=seed.map((a,i)=>({p:a.p.slice(),r:.21+.014*a.w,a:0,m:0,rate:0,load:0}));
 const links=[];
 function bone(i,j,k){links.push({i,j,k,rest:dist(seed[i].p,seed[j].p),w:.15,used:0,live:true})}
 seed.forEach((s,i)=>{if(i<6){for(let j=0;j<i;j++)if(j%3!==i%3)bone(i,j,0)}
  else{bone(i,s.parent,0);if(s.ear>=0)bone(i,s.ear,1)}});
 return {cells,links}
}
function approach(a,p){
 let [u,v]=frameOf(a),x=dot(p,u),y=dot(p,v),path=a[1],d=1e6,X0=0,Y0=0,dx=0,dy=0;
 for(let k=2;k<path.length;k+=2){
  let bx=path[k-2]/80-5,by=5-path[k-1]/80,ex=(path[k]-path[k-2])/80,ey=(path[k-1]-path[k+1])/80;
  let t=clamp(((x-bx)*ex+(y-by)*ey)/(ex*ex+ey*ey||1)),h=bx+t*ex-x,g=by+t*ey-y;
  if(h*h+g*g<d){d=h*h+g*g;X0=h;Y0=g;dx=ex;dy=ey}
 }
 const s=Math.hypot(dx,dy)||1;
 return {amp:Math.exp(-d/.285),f:off(O,u,.84*X0+.26*dx/s,v,.84*Y0+.26*dy/s)}
}
function beat(state,action,plastic=true){
 let {cells:c,links:e}=state;state.time=(state.time||0)+1;
 let stimuli=c.map(v=>action?approach(action,v.p):{amp:0,f:O});
 // Existing contacts relay excitation. Released force dies out sooner than changes to the network.
 let A=c.map((v,i)=>clamp(stimuli[i].amp*(1+v.m*.6)+v.a*.24));
 for(let run=0;run<3;run++){
  let D=A.slice();
  for(let {i,j,w,k} of e){
   let g=(k===1?.09:.14)+.44*w;
   D[i]=max(D[i],A[j]*g);D[j]=max(D[j],A[i]*g)
  }A=D
 }
 let pairs=new Set(e.map(b=>min(b.i,b.j)*128+max(b.i,b.j)));
 let joins=[];
 for(let i=0;i<c.length;i++){
  c[i].a=A[i];
  c[i].p=add(c[i].p,mul(stimuli[i].f,stimuli[i].amp*1.44));
  if(A[i]<.21)continue;
  for(let j=0;j<i;j++)if(A[j]>.21&&!pairs.has(j*128+i)){
   let d=dist(c[i].p,c[j].p);
   if(d<1.12)joins.push({i,j,k:2,born:state.time,rest:d,w:.23,used:0,live:true,score:A[i]*A[j]/(.33+d)})
  }
 }
 joins.sort((a,b)=>b.score-a.score);
 for(let b of joins.slice(0,5))if(plastic)e.push(b);
 // A triangular circuit protects all three of its connections from decay.
 let nbr=c.map(()=>new Set());
 for(let b of e)if(b.w>.3){nbr[b.i].add(b.j);nbr[b.j].add(b.i)}
 for(let b of e){
  const {i,j}=b;
  b.loop=[...nbr[i]].some(k=>nbr[j].has(k));let shared=min(A[i],A[j]);
  b.used=shared;
  if(plastic){
   b.w=clamp(b.w*(b.loop?.985:.79)+.49*shared,b.k==2?0:.11,1);
   b.rest+=.31*shared*(dist(c[i].p,c[j].p)-b.rest);
  }
  if(b.k===2&&b.w<.097)b.live=false
 }
 state.links=e=e.filter(b=>b.live);
 for(let v of c){v.rate=0;v.load=0}
 for(let {i,j,loop,w} of e)for(let k of [i,j]){c[k].load+=w;if(loop)c[k].rate++}
 for(let v of c)v.m=plastic?clamp(v.m*(v.rate?.974:.87)+v.a*.39):0;
 for(let rep=0;rep<12;rep++){
  let f=c.map((v,i)=>mul(sub(seed[i].p,v.p),.009/(1+6*v.m)));
  function pull(i,j,n,s){let d=sub(c[j].p,c[i].p),l=len(d),q=mul(d,s*(l-n)/(l||1));f[i]=add(f[i],q);f[j]=sub(f[j],q)}
  for(let {i,j,k,rest,w} of e)pull(i,j,rest*(1-.12*w),(k===0?.085:k===1?.009:.04)+.045*w);
  for(let i=0;i<c.length;i++)for(let j=0;j<i;j++){
   let h=.355+.055*(c[i].m+c[j].m);
   if(sq(c[i].p,c[j].p)<h*h)pull(i,j,h,.095)
  }
  c.forEach((v,i)=>{v.p=add(v.p,f[i]);let l=len(v.p);if(l>4.4)v.p=mul(v.p,4.4/l)})
 }
 return state
}
function simulate(list,plastic=true){
 let s=wake();for(let act of list)beat(s,act,plastic);return s
}

const lines=[];
let pos=[],normal=[],color=[],shine=[],index=[],phase=[],parts=[],glows=[];
function vert(p,n,c,g,t){pos.push(...p);normal.push(...n);color.push(...c);shine.push(g);phase.push(t)}
function link(a,b,num){for(let j=0;j<num;j++){let k=(j+1)%num;index.push(a+j,a+k,b+j,b+j,a+k,b+k)}}
function tube(fn,steps,radius,col,g=.1,side=5,t=0,span=0){
 let points=[],Q,old;for(let i=0;i<=steps;i++)points.push(fn(i/steps));
 for(let b=0;b<steps;b+=12){
  const end=min(steps,b+12),v=(b+end)/(2*steps),path=points.slice(b,end+1);
  lines.push({path,mid:points[floor((b+end)/2)],c:typeof col=='function'?col(v):col,g,r:typeof radius=='function'?radius(v):radius,t:t+span*v})
 }
 for(let i=0;i<=steps;i++){
  let v=i/steps,pt=points[i],D=unit(sub(points[min(i+1,steps)],points[max(0,i-1)]));
  if(i===0)Q=abs(D[2])<.85?Z:X;
  let P=unit(cross(Q,D));Q=cross(D,P);let rad=typeof radius=='function'?radius(v):radius,c=typeof col=='function'?col(v):col,base=pos.length/3;
  for(let j=0;j<side;j++){let n=polar(P,Q,tau*j/side);vert(add(pt,mul(n,rad)),n,c,g,t+v*span)}
  if(i)link(old,base,side);old=base
 }
}
function ring(center,P,Q,R,r,c,g,t,num=48,sides=6){tube(v=>add(center,mul(polar(P,Q,v*tau),R)),num,r,c,g,sides,t)}
function ball(center,r,c,g,t,N=12){
 lines.push({mid:center,r,c,g,t});
 let old;for(let i=0;i<=N/2;i++){let lat=(2*i/N-.5)*PI,base=pos.length/3;
 for(let j=0;j<N;j++){let p=tau*j/N,n=[cos(p)*cos(lat),sin(p)*cos(lat),sin(lat)];vert(add(center,mul(n,r)),n,c,g,t)}
 if(i)link(old,base,N);old=base}
}
function part(name,meta={}){parts.push({name,meta,start:index.length})}
function glow(pt,r,c,t){glows.push({pt,r,c,t})}

// Weighted density on a Cartesian lattice. One vertex in each crossed cube, 
// shared by all the quads dual to the crossing edges.
const jade=[.15,.68,.62],ivory=[1,.905,.64],amber=[1,.35,.07],flare=[1,.085,.041],teal=[.038,.32,.355],lagoon=[.16,.91,1];
function shell({cells,links},n=82){
 let n2=n*n,size=n2*n,h=10.9/(n-1),half=(n-1)/2;
 const field=new Float32Array(size),age=new Float32Array(size),heat=new Float32Array(size),ids=new Int32Array(size);
 function deposit(p,r,g,m,a){
  let x=p[0]/h+half,y=p[1]/h+half,z=p[2]/h+half,R=r/h,inv=1/(R*R);
  for(let k=max(2,Math.ceil(z-R));k<=min(n-3,z+R);k++)
   for(let j=max(2,Math.ceil(y-R));j<=min(n-3,y+R);j++){
    let D=(k-z)**2+(j-y)**2,t=k*n2+j*n;
    for(let i=max(2,Math.ceil(x-R));i<=min(n-3,x+R);i++){
     let b=1-(D+(i-x)**2)*inv;
     if(b<=0)continue;
     let v=g*b*b*b;
     field[t+i]+=v;age[t+i]+=m*v;heat[t+i]+=a*v
    }
   }
 }
 cells.forEach(({p,r,m,a},i)=>deposit(p,1.38*r+.13+.22*m+.088*a,i===102?.25:1.15,m,a));
 for(let {i,j,k,w,loop} of links){
  if(k===1&&w<.26)continue;
  let u=cells[i],v=cells[j],s=Math.ceil(dist(u.p,v.p)/.18),r=.282+w*.152+(loop?.045:0);
  for(let l=1;l<s;l++)deposit(mix(u.p,v.p,l/s),r,k===1?.16:.34,(u.m+v.m)/2,(u.a+v.a)/2)
 }
 const coords=Array.from({length:n},(_,i)=>(i-half)*h);
 for(let k=0,idx=0;k<n;k++)for(let j=0;j<n;j++)for(let i=0;i<n;i++,idx++){
  let d=field[idx];if(d<.073){field[idx]=-.146;continue}
  age[idx]/=d;heat[idx]/=d;
  const x=coords[i]*7.8,y=coords[j]*7.8,z=coords[k]*7.8;
  let gy=sin(x)*cos(y)+sin(y)*cos(z)+sin(z)*cos(x);
  field[idx]=min(d-.174+.057*gy,1.22-.31*age[idx]+.12*cos(x+z)-gy)
 }
 let corners=[0,1,n,n+1,n2,n2+1,n2+n,n2+n+1],d=[1,n,n2],edges=[];
 for(let a=0;a<8;a++)for(let b=0;b<3;b++)if(!(a&(1<<b)))edges.push([corners[a],d[b],a&1,(a>>1)&1,a>>2,b]);
 part('Lacunae');
 for(let k=1;k<n-2;k++)for(let j=1;j<n-2;j++)for(let i=1,l=k*n2+j*n+1;i<n-2;i++,l++){
  let inside=field[l]>0,b=1;
  for(;b<8;b++)if((field[l+corners[b]]>0)!==inside)break;
  if(b===8)continue;
  let p=[0,0,0],m=0,a=0,total=0;
  for(let [o,s,x,y,z,t] of edges){
   let q=l+o,f=field[q],g=field[q+s];
   if((f>0)===(g>0))continue;
   let r=f/(f-g);
   p[0]+=x;p[1]+=y;p[2]+=z;p[t]+=r;
   m+=age[f>0?q:q+s];a+=heat[f>0?q:q+s];total++
  }
  p=add([coords[i],coords[j],coords[k]],mul(p,h/total));
  let norm=d.map(step=>{let sum=0;for(let o of corners)sum+=field[l+o-step]-field[l+o+step];return sum});
  m=clamp(m/total);a=clamp(a/total);
  let color=mix(mix(teal,[.57,.85,.73],min(1,m*1.9)),ivory,clamp((m-.45)*2));
  color=mix(color,flare,clamp((m-.76)*4+.43*a));
  ids[l]=pos.length/3;
  vert(p,unit(norm),color,.052+.1*m+.09*a,-1);
  for(let t=0;t<3;t++)if((field[l+d[t]]>0)!==inside){
   let u=d[(t+1)%3],v=d[(t+2)%3],a=ids[l],b=ids[l-u],c=ids[l-u-v],q=ids[l-v];
   if(inside)index.push(a,b,c,c,q,a);else index.push(a,q,c,c,b,a)
  }
 }
}

function make(state,skin=true){
 for(let a of [pos,normal,color,shine,index,phase,parts,glows,lines])a.length=0;
 const {cells,links}=state;
 if(skin)shell(state);
 part('Filaments');
 for(let {i,j,k,w,loop,born} of links){
  let x=cells[i].p,y=cells[j].p;
  let D=unit(sub(y,x)),[u,v]=axes(D),t0=i*j*2.306;
  let h=k==1?dist(x,y)*.145:k==2?.32+w*.29:.11;
  let cord=t=>add(mix(x,y,t),mul(polar(u,v,t0+t*1.1),sin(PI*t)*h));
  if(!skin&&k===2){let fresh=born===state.time;tube(cord,14,.018+w*.024,fresh?ivory:flare,.62,6);glow(cord(.5),.26,fresh?ivory:flare,0);continue}
  let c=k===2?mix(amber,flare,loop?.78:.25):mix([.12,.54,.7],ivory,w);
  tube(cord,k?13:5,(k===2?.016:k===1?.006:.028)+w*.017,c,k===2?.56:.25,5);
  if(k===2&&loop){
   ball(cord(.51),.052,ivory,.6,0,8);
   glow(cord(.51),.32,flare,0)
  }
 }
 cells.forEach(({p,r,m,a,rate},i)=>{
  let rand=rng((i+1)*427921),s=seed[i],u=unit(add(p,[rand()-.5,rand()-.5,rand()-.5])),[v,z]=axes(u),hot=m>.5;
  part(s.n,{nameIndex:i<6?null:i-5,memory:+m.toFixed(5)});
  if(!skin){ball(p,.062+.069*m,mix(jade,amber,m),.38,0,12);return}
  if(i===102){
   ball(p,.404,[.005,.001,.016],0,0,32);
   for(let j=0;j<4;j++)ring(p,v,z,.46+.036*j,.012,j?amber:ivory,.91,0);
  }else{
   ball(p,r*.75+.098*m,mix(teal,flare,m),.25,0,10)
  }
  let L=.39+rand()*.43+.26*m,arm=mul(polar(v,z,rand()*tau),.25),tip=t=>add(p,add(mul(u,L*t),mul(arm,t*(1.7-t))));
  let tint=hot?mix(amber,flare,clamp(2*m-1)):mix(jade,ivory,.52);
  tube(tip,7,t=>.033*(1.1-t)+.008,tint,.14,5);
  ball(tip(1),.047+m*.06,tint,.58,0,10);
  if(hot||i<6)glow(tip(1),.39,tint,0);
  let N=3+floor(rand()*4)+floor(5*m);
  for(let j=0;j<N;j++){
   let q=tau*(j+rand()*.85)/N,S=polar(v,z,q),T=cross(u,S);
   let d=.4+rand()*.76+.28*m,f=rand()*.76-.32, curl=.4+rand()*.74;
   let hair=t=>add(p,off(mul(S,d*t),u,d*(t*f+curl*t*t),T,.24*sin(4*t)*t));
   tube(hair,9,t=>(.016+m*.01)*(1.02-.89*t),t=>mix(hot?flare:teal,tint,t),.23,4);
   if(rand()<.23)ball(hair(1),.017+.014*m,ivory,.4,0,6)
  }
 })
}
// Keep a real perspective view even where the browser disables WebGL.
// Use the same filament centrelines and bead positions, sorted back to front.
function drawThreads(now){
 const elapsed=(now-ripple)*.001;
 const css=(c,a)=>'rgb('+c.map(x=>min(255,floor(255*x*a))).join(',')+')';
 const diag=-2;
 const parts3d=[];
 const project=(p,e)=>{
  const k=1+.064*e;
  const x=(p[0]*rot[0]+p[1]*rot[3]+p[2]*rot[6])*k;
  const y=(p[0]*rot[1]+p[1]*rot[4]+p[2]*rot[7])*k;
  const z=(p[0]*rot[2]+p[1]*rot[5]+p[2]*rot[8])*k,s=S;
  return [W*.5+pxShift+x*s,H*(1-dy)*.5+pyShift-y*s,z,s]
 };
 for(const a of lines){
  const dt=abs(a.t-focus),wave=2*min(dt,1-dt)-elapsed*.58;
  const e=elapsed<2?Math.exp(-470*wave*wave-elapsed*1.1):0;
  let lit=1;
  let center=project(a.mid,e);
  if(a.path && (a.path.length>3 || a.r*S>.24)){
   parts3d.push([center[2],a,center,e,lit])
  }else if(!a.path)parts3d.push([center[2],a,center,e,lit])
 }
 parts3d.sort((a,b)=>a[0]-b[0]);
 ctx.lineJoin=ctx.lineCap='round';
 for(const [z,a,[x,y,_,s],e,lit] of parts3d){
  const r=a.r*s,b=(.74+.16*z+a.g*.41)*lit+e;
  ctx.beginPath();
  if(a.path){
   for(let j=0;j<a.path.length;j++){
    let q=project(a.path[j],e);if(j)ctx.lineTo(q[0],q[1]);else ctx.moveTo(q[0],q[1])
   }
   ctx.strokeStyle=css(a.c,b);ctx.lineWidth=max(.4,r*1.76);ctx.stroke();
  }else{
   ctx.arc(x,y,r,0,tau);
   if(r>2){
    let grad=ctx.createRadialGradient(x-r*.32,y-r*.35,0,x,y,r);
    grad.addColorStop(0,css(a.c,b*2));grad.addColorStop(.45,css(a.c,b*1.15));grad.addColorStop(.92,css(a.c,b*.4));grad.addColorStop(1,css(a.c,b));
    ctx.fillStyle=grad
   }else ctx.fillStyle=css(a.c,b);
   ctx.fill()
  }
 }
}
const $=id=>document.getElementById(id),canvas=$('gl'),fx=$('fx'),ctx=fx.getContext('2d');
let gl,pr,fastIndex;
function useThreads(){gl=null;canvas.dataset.renderer='threads';dirty=true}
function setup(){
 gl=location.search.includes('threads')?null:canvas.getContext('webgl2',{antialias:true,alpha:false});
 if(!gl)return useThreads();
function shader(type,src){let s=gl.createShader(type);gl.shaderSource(s,'#version 300 es\n'+src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
let vs=shader(gl.VERTEX_SHADER,`precision highp float;
in vec3 p,n,c;in float g,t;
uniform mat3 M;uniform vec2 scale;uniform float dx,dy;
out vec3 N,C,P,V;out float G,T;
void main(){
 P=M*p;N=M*n;V=p;G=g;T=t;C=c;
 gl_Position=vec4(P.xy*scale/13.+vec2(dx,dy),-P.z*.14,1.);
}`);
let fs=shader(gl.FRAGMENT_SHADER,`precision highp float;
in vec3 N,C,P,V;in float G,T;out vec4 outColor;
void main(){
 vec3 n=normalize(N);
 vec3 v=vec3(0.,0.,1.);
 vec3 l=normalize(vec3(-.5,.78,.45)),s=normalize(vec3(.47,-.48,.25));
 float edge=pow(max(0.,1.-abs(n.z)),2.4);
 float sun=dot(l,n);
 float depth=smoothstep(-3.75,3.1,P.z);
 float spec=pow(max(0.,dot(normalize(l+v),n)),44.)*.99+pow(max(0.,dot(normalize(s+v),n)),67.)*.5;
 vec3 col=C*(.076+.82*max(sun,0.)+.34*max(dot(s,n),0.)+G);
 if(T<-.5){
  float q=V.y+.4*sin(V.z*4.3+V.x)+.35*cos(3.*V.x-.4*V.z)+.24*V.z+.048*sin(8.1*V.y+V.x*2.);
  float streak=smoothstep(.85,.99,sin(39.*q))*(1.-smoothstep(.015,.06,fwidth(q)));
  col+=.17*streak*C;
  col+=edge*mix(vec3(.19,.74,.85),vec3(.76,.38,.15),C.r);
  col+=vec3(.025,.11,.19)*pow(max(0.,-sun),3.);
 }else col+=C*.35*edge;
 col+=mix(C,vec3(1.),.68)*spec;
 col=col*(.25+depth*.94)+vec3(.016,.07,.106)*(1.-depth);
 outColor=vec4(col,1.);
}`);
pr=gl.createProgram();gl.attachShader(pr,vs);gl.attachShader(pr,fs);gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
upload();
}
function upload(){
let attrs={p:pos,n:normal,c:color,g:shine,t:phase};
for(let [name,data] of Object.entries(attrs)){let b=gl.createBuffer();buffers.push(b);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);let id=gl.getAttribLocation(pr,name);gl.enableVertexAttribArray(id);gl.vertexAttribPointer(id,data.length===phase.length?1:3,gl.FLOAT,false,0,0)}
let idx=gl.createBuffer();buffers.push(idx);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,idx);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(index),gl.STATIC_DRAW);gl.enable(gl.DEPTH_TEST);
 canvas.dataset.renderer='mesh';
 if(gl.getError())useThreads()
}
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();useThreads()});

let pxShift=0,pyShift=0;let loc=name=>gl.getUniformLocation(pr,name),W,H,S,px,dy,rot,zoom=1,sel=-1,reveal=false,playing=false,ripple=-1e6,focus=0,dirty=true,last=0;
let rotate=(a,b)=>[1-2*b[1]**2-2*b[2]**2,2*b[0]*b[1]+2*b[2]*a,2*b[0]*b[2]-2*b[1]*a,2*b[0]*b[1]-2*b[2]*a,1-2*b[0]**2-2*b[2]**2,2*b[1]*b[2]+2*b[0]*a,2*b[0]*b[2]+2*b[1]*a,2*b[1]*b[2]-2*b[0]*a,1-2*b[0]**2-2*b[1]**2];
function mat(axis,t){return rotate(cos(t/2),mul(axis,sin(t/2)))}
function tr(m,p){return [0,1,2].map(i=>m[i]*p[0]+m[i+3]*p[1]+m[i+6]*p[2])}
function apply(m){rot=[...tr(m,rot.slice(0,3)),...tr(m,rot.slice(3,6)),...tr(m,rot.slice(6))];dirty=true}
function resize(){W=innerWidth;H=innerHeight;px=min(2.5,max(devicePixelRatio,1.25),2200/max(W,H));for(let c of [canvas,fx]){c.width=W*px;c.height=H*px}ctx.setTransform(px,0,0,px,0,0);if(gl)gl.viewport(0,0,canvas.width,canvas.height);dy=min(.12,68/H);dirty=true}
function projectPoint(pt){let [x,y,z]=tr(rot,pt),s=S;return [W/2+x*s+pxShift,H*(1-dy)/2-y*s+pyShift,z,s]}
let stars=[],rs=13;function random(){rs=(Math.imul(rs,1664525)+1013904223)>>>0;return rs/4294967296}
for(let i=0;i<320;i++)stars.push([random(),random(),random()**4,random()]);
function light(x,y,r,c,a){if(r<1||a<.005)return;let g=ctx.createRadialGradient(x,y,0,x,y,r);let rgb=c.map(n=>floor(255*n)).join(',');for(let [s,l] of [[0,1],[.19,.49],[.52,.12],[1,0]])g.addColorStop(s,'rgba('+rgb+','+min(1,a*l)+')');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)}
function draw(now){
 S=zoom*min(W*1.06,max(230,H-178))/11.4;
 ctx.clearRect(0,0,W,H);ctx.globalCompositeOperation='source-over';
 if(!gl){ctx.fillStyle='#030a0f';ctx.fillRect(0,0,W,H);drawThreads(now)}
 else{
 gl.clearColor(.013,.038,.058,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.uniformMatrix3fv(loc("M"),false,rot);gl.uniform2f(loc('scale'),26*S/W,26*S/H);gl.uniform1f(loc('dy'),dy-2*pyShift/H);gl.uniform1f(loc('dx'),2*pxShift/W);
 gl.drawElements(gl.TRIANGLES,index.length,gl.UNSIGNED_INT,0);
 }
 ctx.globalCompositeOperation='lighter';
 for(let [a,b,r,f] of stars){ctx.fillStyle='rgba(210,211,245,'+(.03+f*.17)+')';let l=.5+r*1.3;ctx.fillRect(a*W,b*H,l,l)}
 for(let {pt,r,c,t} of glows){let [x,y,z,s]=projectPoint(pt);light(x,y,r*s,c,clamp(.18+.083*z)*(.65+1.6*r));}
}
const relay=[[0,[165,481,246,165,569,156,665,474]],[1,[294,380,383,343,445,297,556,286]],[2,[104,640,302,563,502,136,733,157]],[0,[175,455,320,530,329,705,563,527]],[1,[146,525,116,396,164,337,316,329]],[2,[225,227,362,552,597,367,713,631]],[0,[387,649,483,555,286,374,534,220]],[1,[208,523,315,410,361,457,394,513]],[2,[641,233,315,160,582,630,248,677]],[0,[192,373,360,513,524,225,613,550]],[1,[258,627,241,533,420,472,448,540]],[2,[231,445,320,689,643,505,542,307]]];

// Reconstruct the three input projections from each original turn, before intervention.
const who=['Glow','Threads','Contours'];
let eyeStep=0,seePath=true;
function witness(){
 const s=simulate(relay.slice(0,eyeStep)),[kind,path]=relay[eyeStep],plane=planes[kind],cells=s.cells;
 const g=$('chart').getContext('2d'),rgb=g.createImageData(800,800);
 const points=cells.map(({p})=>[400+80*dot(p,plane[0]),400-80*dot(p,plane[1])]);
 const field=new Float32Array(640000),light=new Float32Array(640000);
 function splat(buf,x,y,r,f){
  let d=floor(3.1*r);
  for(let j=max(0,Math.round(y)-d);j<=min(799,Math.round(y)+d);j++)
   for(let i=max(0,Math.round(x)-d);i<=min(799,Math.round(x)+d);i++)
    buf[j*800+i]+=f*Math.exp(-.5*((i-x)**2+(j-y)**2)/(r*r))
 }
 if(kind===1){
  g.fillStyle='#03060a';g.fillRect(0,0,800,800);
  for(let {i,j,w} of s.links){
   g.strokeStyle='rgb('+[40+w*170,117+w*137,168+w*85].join(',')+')';g.lineWidth=max(1,w*6.5);
   g.beginPath();g.moveTo(...points[i]);g.lineTo(...points[j]);g.stroke()
  }
  points.forEach(([x,y],i)=>{
   let {a,m}=cells[i];
   g.fillStyle=a>.25?'#ffd77d':'#bcedff';g.beginPath();g.arc(x,y,3.5+5*m,0,tau);g.fill();
   splat(field,x,y,20,.3*m)
  });
  rgb.data.set(g.getImageData(0,0,800,800).data)
 }else points.forEach(([x,y],i)=>{
  let {a,m,p}=cells[i];
  if(!kind){splat(field,x,y,16+9*m,(1+a)*(1+.12*p[2]));splat(light,x,y,3,1)}
  else{splat(field,x,y,32+10*m,1+.35*a);splat(light,x,y,2.5,1+a)}
 });
 for(let i=0;i<640000;i++){
  let h=field[i],b=light[i],l=4*i,d=rgb.data;
  if(!kind){
   let f=1-Math.exp(-h),v=1-Math.exp(-h*.38);
   d[l]=3+254*f+7*v+157*b;d[l+1]=6+156*f+104*v+249*b;d[l+2]=10+45*f+225*v+250*b
  }else if(kind===1){
   d[l]+=100*h;d[l+1]+=140*h;d[l+2]+=255*h
  }else{
   let m=Math.hypot(field[i+1]-field[i-1],field[i+800]-field[i-800])*.5||0;
   let v=1-Math.exp(-h*.4),f=Math.exp(-(((h*3.5+.4)%1-.5)**2)/.006)*min(1,m*50);
   d[l]=3+174*f+14*v+162*b;d[l+1]=6+244*f+60*v+233*b;d[l+2]=10+197*f+40*v+231*b
  }
  d[l+3]=255
 }
 g.putImageData(rgb,0,0);
 if(seePath)ink(g,path,2);
 $('eyeTitle').textContent=who[kind]+' · '+(eyeStep+1)+' / 12';
 $('path').textContent=seePath?'Hide stroke':'Show stroke'
}
function ink(g,path,r=1){
 g.save();g.lineCap=g.lineJoin='round';
 g.beginPath();g.moveTo(path[0],path[1]);for(let j=2;j<path.length;j+=2)g.lineTo(path[j],path[j+1]);
 g.strokeStyle='#270617a8';g.lineWidth=r*5;g.stroke();g.strokeStyle='#ff697b';g.lineWidth=r*2.3;g.stroke();
 g.fillStyle='#fff9d9';g.beginPath();g.arc(path[0],path[1],4*r,0,tau);g.fill();g.restore()
}
$('eyes').onclick=()=>{pause();eyeStep=clamp(frames[step].source??0,0,11);seePath=true;witness();$('witness').showModal()};
$('eyeBack').onclick=()=>{eyeStep=(eyeStep+11)%12;witness()};
$('eyeNext').onclick=()=>{eyeStep=(eyeStep+1)%12;witness()};
$('path').onclick=()=>{seePath=!seePath;witness()};

const silence=[1,2,3,4,6,8,10,12,15,18,21,24,27,30,36,44,52,60,65,70,74,78,80,82,84,86,88,90,92,94,96,98,100,110,120];
let buffers=[],frames=[],states=[],step=18,skin=true,reverse=false,mute=0,edits=[],pen=false,trail=[],pair=[],running=false,clock=0,wait,notice='',pending=false,ready=false;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function schedule(){
 frames=[{title:'Before',count:0}];
 for(let i=0;i<12;i++){
  let source=reverse?11-i:i,move=relay[source],off=mute&(1<<move[0]);
  frames.push({source,title:(i+1)+' / 12  ·  '+(off?'Skipped':who[move[0]]),count:1,move:off?null:move})
 }
 function rest(){
  let q=0;
  for(let i=0;i<silence.length;i++){
   let count=silence[i]-(silence[i-1]||0);
   q+=count;frames.push({title:'Quiet  +'+q,count,quiet:q})
  }
 }
 rest();
 for(let [i,path,plane] of edits){
  let idx=min(i,frames.length-1);
  frames.splice(idx+1,0,{title:'Your stroke',move:[3,path,plane],count:1});
  if(frames[idx].quiet||frames[idx].move?.[0]===3&&idx>=12){
   // Keep later interventions, extending the quiet tail after the last one.
   let last=frames.findLastIndex(f=>f.move||f.source!=null);frames.length=last+1;rest()
  }
 }
 let time=0,q=0;
 for(let f of frames){
  time+=f.count;f.time=time;
  if(f.quiet){q+=f.count;f.title='Quiet  +'+q}else q=0
 }
 states=[wake()];states[0].time=0;step=clamp(step,0,frames.length-1)
}
function go(i){
 for(let j=states.length;j<=i;j++){
  const prev=states.at(-1),s={cells:prev.cells.map(v=>({...v})),links:prev.links.map(v=>({...v})),time:prev.time};
  for(let t=0;t<frames[j].count;t++)beat(s,frames[j].move);
  states.push(s)
 }
 return states[i]
}
let opening=!location.hash;
function loadRoute(){
 let hash=location.hash.slice(1,4600);
 if(!hash)return;
 try{
  const [s,m,r,b,w]=JSON.parse(atob(hash));
  let num=Number.isInteger;
  if(![s,m,r,b].every(num)||s<0||s>495||m<0||m>7||!Array.isArray(w)||w.length>12)return;
  for(let item of w){
   if(!Array.isArray(item)||item.length!==3)return;
   let [i,path,plane]=item;
   if(!num(i)||i<0||i>495||!Array.isArray(path)||path.length!==8||!path.every(n=>num(n)&&n>=0&&n<=800)||!Array.isArray(plane)||plane.length!==6||!plane.every(n=>Number.isFinite(n)&&abs(n)<=1))return
  }
  step=s;mute=m;reverse=!!r;skin=!!b;edits=w
 }catch{}
}
function shareRoute(){
 let data=btoa(JSON.stringify([step,mute,+reverse,+skin,edits]));
 return location.pathname+location.search+'#'+data
}
function message(s='',delay=4200){
 clearTimeout(wait);notice=s;
 if(s&&delay)wait=setTimeout(()=>message(),delay);
 hint()
}
function hint(){
 $('last').hidden=step!==frames.length-1||pen||!!notice;
 $('tip').textContent=notice||(pen?'Draw one stroke through the form':running?'':'Drag to turn · Tap a name · Draw to intervene')
}
function sync(){
 const f=frames[step],s=go(step),joins=s.links.filter(b=>b.k===2),fresh=joins.filter(b=>b.born>(frames[step-1]?.time??0)).length;
 $('num').value=f.title;
 $('joins').textContent=joins.length+' joins'+(fresh?' (+'+fresh+')':'');
 $('joins').disabled=!joins.length;
 $('time').max=frames.length-1;$('time').value=step;
 $('play').textContent=running?'Ⅱ':'▶';$('play').title=running?'Pause':'Play';
 $('play').setAttribute('aria-label',$('play').title);
 $('undo').disabled=!edits.length;$('skin').textContent=skin?'Inside':'Skin';
 for(let i=0;i<3;i++){
  let b=$('voice'+i),off=!!(mute&(1<<i));b.classList.toggle('off',off);
  b.setAttribute('aria-pressed',String(!off));b.title=(off?'Restore ':'Mute ')+who[i]
 }
 for(let [id,on] of [['pen',pen],['spin',playing],['reverse',reverse]]){
  $(id).classList.toggle('on',on);$(id).setAttribute('aria-pressed',String(on))
 }
 canvas.style.cursor=pen?'crosshair':'';
 hint();dirty=true
}
function mesh(){
 pending=false;
 make(go(step),skin);
 if(gl&&ready){
  for(let b of buffers)gl.deleteBuffer(b);buffers=[];
  upload()
 }
 dirty=true
}
function show(i,refresh=false){
 opening=false;
 step=refresh?i:clamp(i,0,frames.length-1);
 if(refresh)schedule();
 pair=[];pending=true;sync()
}
function pause(){playing=running=false;sync()}
function view(){
 pxShift=pyShift=0;rot=mat(Z,.16);apply(mat(X,-.25));apply(mat(Y,-.72));zoom=1;dirty=true
}
function trace(){
 const g=ctx;g.globalCompositeOperation='source-over';
 if(trail.length)ink(g,trail);
 if(!pair.length)return;
 let a=pair.map(i=>projectPoint(go(step).cells[i].p));
 if(a.length===2){
  g.beginPath();g.moveTo(...a[0].slice(0,2));g.lineTo(...a[1].slice(0,2));g.lineWidth=2;g.strokeStyle='#fff5b8';g.stroke()
 }
 for(let [x,y] of a){
  g.beginPath();g.arc(x,y,10,0,tau);g.lineWidth=4;g.strokeStyle='#07141a';g.stroke();g.lineWidth=2;g.strokeStyle='#fff5b8';g.stroke()
 }
}
function tick(now){
 if(running&&now>clock){
  show(step+1);
  if(step===frames.length-1){running=false;sync()}
  clock=now+(frames[step].quiet?570:1050)
 }
 if(pending)mesh();
 if(playing&&!points.size)apply(mat(Y,min(80,now-last)*.00017));
 if(dirty){draw(now);trace();dirty=false}
 last=now;requestAnimationFrame(tick)
}
function intervene(){
 if(edits.length>=12){message('Twelve strokes added · Undo to try another');return}
 let l=[0];
 for(let i=2;i<trail.length;i+=2)l.push(l.at(-1)+Math.hypot(trail[i]-trail[i-2],trail[i+1]-trail[i-1]));
 let path=[];
 for(let i=0;i<4;i++){
  let goal=i*l.at(-1)/3,j=max(1,l.findIndex(v=>v>=goal)),f=(goal-l[j-1])/(l[j]-l[j-1]||1);
  let x=trail[2*j-2]*(1-f)+trail[2*j]*f,y=trail[2*j-1]*(1-f)+trail[2*j+1]*f;
  path.push(clamp(Math.round(400+(x-W/2-pxShift)/S*80),0,800),clamp(Math.round(400+(y-H*(1-dy)/2-pyShift)/S*80),0,800))
 }
 let plane=[0,3,6,1,4,7].map(i=>+rot[i].toFixed(6));
 edits.push([step,path,plane]);pen=false;show(step+1,true);
 message('Press play to see what follows')
}
let points=new Map(),moved=0;
canvas.onpointerdown=e=>{
 pause();canvas.setPointerCapture(e.pointerId);
 points.set(e.pointerId,[e.clientX,e.clientY]);moved=points.size===1?0:100;
 if(pen){trail=points.size===1?[e.clientX,e.clientY]:[];dirty=true}
};
function zoomBy(q,x=W/2,y=(1-dy)*H/2){
 let next=clamp(zoom*q,.48,8),r=next/zoom;pxShift=pxShift*r+(x-W/2)*(1-r);pyShift=pyShift*r+(y-(1-dy)*H/2)*(1-r);zoom=next;dirty=true
}
canvas.onpointermove=e=>{
 if(!points.has(e.pointerId))return;
 let [x,y]=points.get(e.pointerId),X1=e.clientX,Y1=e.clientY,dx=X1-x,dY=Y1-y,t=Math.hypot(dx,dY);moved+=t;
 if(points.size===2){
  let [a,b]=Array.from(points).find(p=>p[0]!==e.pointerId)[1];
  zoomBy(Math.hypot(a-X1,b-Y1)/max(1,Math.hypot(a-x,b-y)),(a+x)/2,(b+y)/2);pxShift+=dx/2;pyShift+=dY/2
 }else if(pen&&trail.length){
  trail.push(X1,Y1);dirty=true
 }else if(e.shiftKey){pxShift+=dx;pyShift+=dY;dirty=true}
 else if(t>0)apply(mat([dY/t,dx/t,0],t*3.6/min(W,H)));
 points.set(e.pointerId,[X1,Y1])
};
function select(ids){
 pair=ids;dirty=true;
 message(ids.map(i=>(i<6?'':(i-5)+'  ')+seed[i].n).join('   ↔   '),0)
}
canvas.onpointerup=e=>{
 points.delete(e.pointerId);
 if(pen&&trail.length){
  trail.push(e.clientX,e.clientY);intervene();trail=[];dirty=true;return
 }
 if(moved>6)return;
 let best=38,id=-1;
 go(step).cells.forEach((o,i)=>{
  let [x,y,z,s]=projectPoint(o.p),d=Math.hypot(x-e.clientX,y-e.clientY)-min(23,s*o.r)-z*1.6;
  if(d<best){id=i;best=d}
 });
 if(id>=0)select([id]);else{pair=[];message();dirty=true}
};
canvas.onpointercancel=e=>{points.delete(e.pointerId);trail=[];dirty=true};
canvas.onwheel=e=>{pause();e.preventDefault();zoomBy(Math.exp(-.0014*e.deltaY),e.clientX,e.clientY)};
$('time').oninput=e=>{running=false;pen=false;message();show(Number(e.target.value))};
$('play').onclick=()=>{
 pen=false;message();
 if(running){running=false;sync();return}
 if(step===frames.length-1||opening)show(0);opening=false;
 running=true;clock=performance.now()+800;sync()
};
$('next').onclick=()=>{running=pen=false;message();show(step===frames.length-1?0:step+1)};
$('spin').onclick=()=>{playing=!playing;pen=false;sync()};
$('pen').onclick=()=>{running=playing=false;pen=!pen;message();sync()};
$('undo').onclick=()=>{running=pen=false;let [i]=edits.pop();show(i,true);message()};
$('home').onclick=()=>{pause();view();message();pair=[]};
$('skin').onclick=()=>{skin=!skin;pending=true;sync()};
$('reverse').onclick=()=>{running=pen=false;reverse=!reverse;show(step,true);message(reverse?'Recorded strokes in reverse order':'Original order')};
for(let i=0;i<3;i++)$('voice'+i).onclick=()=>{
 running=pen=false;mute^=1<<i;show(step,true);
 message(who[i]+(mute&(1<<i)?' now sits out':' restored'))
};
$('joins').onclick=()=>{
 pause();let pairs=$('pairs');pairs.replaceChildren();$('when').textContent=frames[step].title;
 for(let {i,j,born} of go(step).links.filter(b=>b.k===2).reverse()){
  let row=document.createElement('button'),tag=document.createElement('small');
  tag.textContent=frames.find(f=>f.time>=born).title;
  row.append(tag,seed[i].n+'  ↔  '+seed[j].n);
  row.onclick=()=>{$('bonds').close();skin=false;pen=false;view();select([i,j]);pending=true;sync()};
  pairs.append(row)
 }
 $('bonds').showModal();$('bonds').scrollTop=0
};
$('info').onclick=()=>{pause();if(pending)mesh();$('about').showModal()};
for(let b of document.querySelectorAll('.close'))b.onclick=()=>b.closest('dialog').close();
$('restart').onclick=()=>{
 $('about').close();pen=running=reverse=false;skin=true;mute=0;edits=[];view();show(0,true);message();history.replaceState(null,'',location.pathname+location.search)
};
$('share').onclick=async()=>{
 pause();history.replaceState(null,'',shareRoute());
 try{await navigator.clipboard.writeText(location.href);message('Link copied · Your strokes travel with it')}
 catch{message('Copy the page address to share this form')}
};
window.onresize=resize;
loadRoute();schedule();mesh();
try{setup()}catch(err){console.warn(err);useThreads()}
ready=true;resize();view();playing=!reduce;sync();
requestAnimationFrame(tick);

// Twelve independent probes from each of two matching clocks. Nothing carries
// over from one probe to the next. Counts are calculated here, never stored.
let trials=[],probeIndex=1;
function runTrials(){
 const idle=simulate(Array(132).fill(null)),played=simulate(relay.concat(Array(120).fill(null)));
 trials=relay.map(stroke=>{
  const sample=[idle,played].map(s=>{
   const state=beat({cells:s.cells.map(c=>({...c})),links:s.links.map(e=>({...e})),time:s.time},stroke);
   const pairs=state.links.filter(b=>b.k===2).map(({i,j})=>[i,j]);
   return {state,pairs}
  });
  sample.forEach((s,k)=>s.unique=s.pairs.filter(([i,j])=>!sample[1-k].pairs.some(([a,b])=>a===i&&b===j)));
  return sample
 })
}
function compare(){
 if(!trials.length)runTrials();
 const g=$('comparison').getContext('2d'),both=trials[probeIndex],axes=planes[probeIndex%3];
 g.fillStyle='#030a0f';g.fillRect(0,0,1000,482);$('outcomes').replaceChildren();
 $('which').textContent=(probeIndex+1)+' / 12   ·   '+who[probeIndex%3];
 let diff=both.filter(s=>s.unique.length>0).length;
 $('verdict').textContent=diff?'Gold pairs formed in both. Pink pairs formed on only one side.':'Both made exactly the same connections.';
 both.forEach(({state,pairs,unique},k)=>{
  const screen=p=>[250+k*500+dot(p,axes[0])*49,241-dot(p,axes[1])*49];
  const pts=state.cells.map(c=>screen(c.p));
  const dotAt=(i,r)=>{g.beginPath();g.arc(...pts[i],r,0,tau);g.fill()};
  const drawLine=(a,b,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(...pts[a]);g.lineTo(...pts[b]);g.stroke()};
  for(let {i,j} of state.links)drawLine(i,j,1.5,'#4486928c');
  g.fillStyle='#6799a5';pts.forEach((_,i)=>dotAt(i,3.2));
  let gesture=relay[probeIndex][1].map((q,i)=>(q-400)*49/80+(i%2?241:250+k*500));
  g.globalAlpha=.29;ink(g,gesture,.9);g.globalAlpha=1;
  for(let p of pairs){
   let [i,j]=p;g.fillStyle=unique.includes(p)?'#ff697b':'#ffd783';drawLine(i,j,6,g.fillStyle);
   dotAt(i,8);dotAt(j,8)
  }
  let out=document.createElement('div'),title=document.createElement('small');
  title.textContent=k?'AFTER TWELVE':'UNTOUCHED';out.append(title);
  for(let [i,j] of unique){
   let a=document.createElement('p');a.setAttribute('lang','sa');a.textContent=seed[i].n+' ↔ '+seed[j].n;out.append(a)
  }
  if(!unique.length)out.append(' —');
  $('outcomes').append(out)
 });
 let count=trials.filter(test=>test.some(s=>s.unique.length)).length;
 $('summary').textContent=count+' of 12 strokes made different connections. Each test starts fresh. The old threads can keep a change of length after the extra ones disappear.'
}
function compareAt(i){
 pause();probeIndex=i;
 for(let id of ['witness','about'])if($(id).open)$(id).close();
 compare();$('test').showModal()
}
for(let btn of document.querySelectorAll('.again'))btn.onclick=()=>compareAt($('witness').open?eyeStep:1);
$('last').onclick=()=>compareAt(1);
$('prior').onclick=()=>{probeIndex=(probeIndex+11)%12;compare()};
$('later').onclick=()=>{probeIndex=(probeIndex+1)%12;compare()};
if(location.hash==='#again')compareAt(1);

function glb(){
 let doc={asset:{version:'2.0',generator:'Ohmu • 108'},scene:0,scenes:[{name:'Avyaktākāśa',nodes:[0]}],nodes:[{name:'108',children:[]}],meshes:[],materials:[{name:'Sea glass',doubleSided:true,pbrMetallicRoughness:{metallicFactor:.36,roughnessFactor:.28}}],buffers:[],bufferViews:[],accessors:[]},chunks=[],cursor=0;
 function push(a,t){
  let i=doc.bufferViews.length;doc.bufferViews.push({buffer:0,byteOffset:cursor,byteLength:a.byteLength,target:t});cursor+=a.byteLength;chunks.push(a);if(cursor%4){let pad=4-cursor%4;cursor+=pad;chunks.push(new Uint8Array(pad))}return i
 }
 function access(bufferView,byteOffset,count,componentType,type,etc={}){
  return doc.accessors.push({bufferView,byteOffset,count,componentType,type,...etc})-1
 }
 let coord=new Float32Array(pos),nr=new Float32Array(normal),rgba=new Uint8Array(pos.length/3*4);
 for(let i=0;i<pos.length/3;i++){for(let j=0;j<3;j++){let c=color[3*i+j];rgba[4*i+j]=Math.round(255*clamp(c**1.93*(1+shine[i]*.8)))}rgba[4*i+3]=255}
 let vb=push(coord,34962),nb=push(nr,34962),cb=push(rgba,34962);
 parts.forEach(({name,meta,start},i)=>{
  let end=parts[i+1]?.start??index.length,lo=Infinity,hi=0;
  for(let k=start;k<end;k++){lo=min(lo,index[k]);hi=max(hi,index[k])}
  let count=hi-lo+1,idx=count>65535?new Uint32Array(end-start):new Uint16Array(end-start);
  for(let j=0;j<end-start;j++)idx[j]=index[start+j]-lo;
  let mn=[Infinity,Infinity,Infinity],mx=mn.map(q=>-q);
  for(let j=lo;j<=hi;j++)for(let k=0;k<3;k++){mn[k]=min(mn[k],coord[j*3+k]);mx[k]=max(mx[k],coord[j*3+k])}
  doc.nodes[0].children.push(doc.nodes.length);doc.nodes.push({name,mesh:i,extras:meta});
  doc.meshes.push({name,primitives:[{material:0,attributes:{POSITION:access(vb,lo*12,count,5126,'VEC3',{min:mn,max:mx}),NORMAL:access(nb,lo*12,count,5126,'VEC3'),COLOR_0:access(cb,lo*4,count,5121,'VEC4',{normalized:true})},indices:access(push(idx,34963),0,end-start,count>65535?5125:5123,'SCALAR')}]})
 });
 doc.buffers.push({byteLength:cursor});
 let json=new TextEncoder().encode(JSON.stringify(doc)),n=Math.ceil(json.length/4)*4,buffer=new ArrayBuffer(28+n+cursor),d=new Uint32Array(buffer,0,5);d.set([0x46546c67,2,buffer.byteLength,n,0x4e4f534a]);
 let bytes=new Uint8Array(buffer);bytes.fill(32,20,20+n);bytes.set(json,20);new Uint32Array(buffer,20+n,2).set([cursor,0x004e4942]);let off=28+n;
 for(let a of chunks){bytes.set(new Uint8Array(a.buffer,a.byteOffset,a.byteLength),off);off+=a.byteLength}
 return buffer
}
if(typeof document!='undefined')$('save').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([glb()],{type:'model/gltf-binary'}));a.download='108-III.glb';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)};

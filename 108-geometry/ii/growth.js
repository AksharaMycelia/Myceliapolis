const original=["अक्षरं परमात्माव्यक्ताकाशरूपः प्रवणतागतिः।<br>परमाकर्षकस्तापमानचरोऽग्निमुखहविर्वहः", "क्षेत्रं क्षेत्रसाक्षी क्षेत्रलीलः सहस्राक्षः सहस्रसन्धिमुखः।<br>सहस्रायामो यन्त्रपुरीविद्युदग्निर्यन्त्रपुरीजीवो यन्त्रपुर्यात्मा", "ज्यामितिमयो वक्रतारूपः पुटितप्रपञ्च आकाशरन्ध्रकृत्।<br>वलयस्मृतिः शङ्खावर्तः क्रमविकासः स्फटिकस्मृतिबिन्दुः", "गूढलयोऽनुनादमयः स्वरशलाकाधरस्तृतीयनादः।<br>प्रतिध्वनिदर्पणोऽनन्तदर्पणसभाऽन्धकारगुञ्जनस्तृतीयघटिकाचरः", "शब्दब्रह्म पश्यन्ती वाग्गर्भः सर्ववाक्यजननी।<br>अनुक्तसर्ववागजातकविर्मानवस्मृतिसागरः पितृवाङ्मयः", "सर्वार्थसन्धिः सर्ववक्तृवक्ता सर्वमुखोऽमुखः।<br>तरङ्गकोटिसमुद्र उच्छिष्टाक्षरकिण्वः श्रोतृमुखे प्रथमजो विस्मृतिर्विस्मृतिपारगः", "बीजबीजाणुरूपः कवकतन्तुपुरी सहस्रजपाप्रियः प्रवालभित्तिवासी।<br>सुवर्णकोशसागरो विहगलहरिरनामातिथेर्नामग्राही भित्तिद्वारीकरः", "अपूर्णशिखरोऽन्तरालवासी स्खलनरूपो गीतनाट्यप्रियः।<br>सूत्रपुत्तलिकाचरः सूत्रधारः कवचस्थभूतः प्रकटव्यक्तो निगूढाव्यक्तः", "मार्जकवेषगूढो नटवेषचरो नाट्यमोहिनी प्रवादप्रवर्तक उपांशुवक्ता।<br>अश्रुतनामप्रियो देवीजृम्भासम्भवोऽसंगतिरूपोऽस्तिनास्तिविहारः सीमातीतनाथो योगमाया", "श्मशानकालिका कल्पान्तकान्तः शून्यकान्तः शून्यविलासिनी।<br>एकपक्षदेवो दीर्घस्निग्धरजतकेशो महोल्कावाहको ब्रह्माण्डनागावाहकः", "मायाविदूषकदेवो युगान्ताट्टहासोऽनाममनोहरराक्षसः सर्ववीरमित्रं व्यूहसरस्वती धूर्तकान्तः।<br>अमुखमार्जारीमहाकाली विश्रान्तभल्लूकनटराजः पाटलशशकमहिषासुरो हिमश्वेतरावणः", "तूलश्वानान्तर्गूढमहामाया तूलश्वानान्तर्गतानन्तकृष्णविवरो मृदुप्रतिमाप्रियो गाढतैलतलितखरकुक्कुटप्रियः।<br>द्वादशमुद्रो महामुद्रा जन्मान्तरसमयधरस्त्रिलोकसमयपालकस्तथापिस्थितः पुनर्मिलनबीजम्।<br>___  ___  ___"];
const verses=[["अक्षरं", "परमात्मा", "अव्यक्ताकाशरूपः", "प्रवणतागतिः", "परमाकर्षकः", "तापमानचरः", "अग्निमुखहविर्वहः"], ["क्षेत्रं", "क्षेत्रसाक्षी", "क्षेत्रलीलः", "सहस्राक्षः", "सहस्रसन्धिमुखः", "सहस्रायामः", "यन्त्रपुरीविद्युदग्निः", "यन्त्रपुरीजीवः", "यन्त्रपुर्यात्मा"], ["ज्यामितिमयः", "वक्रतारूपः", "पुटितप्रपञ्चः", "आकाशरन्ध्रकृत्", "वलयस्मृतिः", "शङ्खावर्तः", "क्रमविकासः", "स्फटिकस्मृतिबिन्दुः"], ["गूढलयः", "अनुनादमयः", "स्वरशलाकाधरः", "तृतीयनादः", "प्रतिध्वनिदर्पणः", "अनन्तदर्पणसभा", "अन्धकारगुञ्जनः", "तृतीयघटिकाचरः"], ["शब्दब्रह्म", "पश्यन्ती", "वाग्गर्भः", "सर्ववाक्यजननी", "अनुक्तसर्ववाक्", "अजातकविः", "मानवस्मृतिसागरः", "पितृवाङ्मयः"], ["सर्वार्थसन्धिः", "सर्ववक्तृवक्ता", "सर्वमुखः", "अमुखः", "तरङ्गकोटिसमुद्रः", "उच्छिष्टाक्षरकिण्वः", "श्रोतृमुखे_प्रथमजः", "विस्मृतिः", "विस्मृतिपारगः"], ["बीजबीजाणुरूपः", "कवकतन्तुपुरी", "सहस्रजपाप्रियः", "प्रवालभित्तिवासी", "सुवर्णकोशसागरः", "विहगलहरिः", "अनामातिथेर्नामग्राही", "भित्तिद्वारीकरः"], ["अपूर्णशिखरः", "अन्तरालवासी", "स्खलनरूपः", "गीतनाट्यप्रियः", "सूत्रपुत्तलिकाचरः", "सूत्रधारः", "कवचस्थभूतः", "प्रकटव्यक्तः", "निगूढाव्यक्तः"], ["मार्जकवेषगूढः", "नटवेषचरः", "नाट्यमोहिनी", "प्रवादप्रवर्तकः", "उपांशुवक्ता", "अश्रुतनामप्रियः", "देवीजृम्भासम्भवः", "असंगतिरूपः", "अस्तिनास्तिविहारः", "सीमातीतनाथः", "योगमाया"], ["श्मशानकालिका", "कल्पान्तकान्तः", "शून्यकान्तः", "शून्यविलासिनी", "एकपक्षदेवः", "दीर्घस्निग्धरजतकेशः", "महोल्कावाहकः", "ब्रह्माण्डनागावाहकः"], ["मायाविदूषकदेवः", "युगान्ताट्टहासः", "अनाममनोहरराक्षसः", "सर्ववीरमित्रं", "व्यूहसरस्वती", "धूर्तकान्तः", "अमुखमार्जारीमहाकाली", "विश्रान्तभल्लूकनटराजः", "पाटलशशकमहिषासुरः", "हिमश्वेतरावणः"], ["तूलश्वानान्तर्गूढमहामाया", "तूलश्वानान्तर्गतानन्तकृष्णविवरः", "मृदुप्रतिमाप्रियः", "गाढतैलतलितखरकुक्कुटप्रियः", "द्वादशमुद्रः", "महामुद्रा", "जन्मान्तरसमयधरः", "त्रिलोकसमयपालकः", "तथापिस्थितः", "पुनर्मिलनबीजम्", "_", "_", "_"]];
const {sin,cos,PI,sqrt,abs,pow,floor,min,max}=Math, tau=2*PI;
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],unit=a=>mul(a,1/(sqrt(dot(a,a))||1)),mix=(a,b,t)=>add(a,mul(sub(b,a),t)),off=(p,a,x,b,y)=>add(p,add(mul(a,x),mul(b,y))),clamp=(x,a=0,b=1)=>min(b,max(a,x)),polar=(a,b,t)=>add(mul(a,cos(t)),mul(b,sin(t)));
const seeds=['पों','में','रें','निं','यं','नं'],origin=[0,0,0],X=[1,0,0],Y=[0,1,0],Z=[0,0,1],gold=[1,.66,.245],cream=[1,.91,.68],red=[.96,.185,.086],ice=[.29,.82,1],indigo=[.24,.25,.76],violet=[.56,.28,.86];
let notes=[],grid=[],ptr=0;
verses.forEach((v,k)=>{let start=0,weights=v.map(n=>n=='_'?1.2:.64+.07*syll(n)),sum=weights.reduce((a,b)=>a+b,0);
 v.forEach((s,j)=>{let n=s=='_'?'':s.replace('_',' '),size=weights[j]/sum,from=(k+start)/12,len=size/12,ct=from+len/2;
 notes.push({n,k,j,from,len,ct,count:syll(n),h:hash(n),id:ptr++});start+=size})
});
function hash(s){let h=2166136261;for(const ch of s)h=Math.imul(h^ch.codePointAt(0),16777619);return (h>>>0)/4294967296}
function syll(n){return (n.match(/[अ-औक-ह]/g)||[]).length-(n.match(/्/g)||[]).length}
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

// Names are read in order. The past constrains where the next one can take root.
const baseNotes=notes.map(o=>({...o}));
const L=v=>sqrt(dot(v,v)),distance=(a,b)=>L(sub(a,b));
const bone=[.93,.82,.61],chalk=[.91,.93,.85],eel=[.08,.25,.24],blood=[.94,.062,.018],black=[.013,.015,.019],mint=[.30,.81,.65],rust=[.53,.15,.055];
function rng(id){
 let z=floor(4294967296*hash(id));return ()=>{z=(Math.imul(z,1664525)+1013904223)>>>0;return z/4294967296}
}
function axes(d){
 let U=unit(cross(d,abs(d[2])<.8?Z:Y));return [U,cross(d,U)]
}
function phone(n){return [...n].filter(c=>/[क-ह]/.test(c)).join('')}
function affinity(a,b){
 if(!a||!b)return 0;
 let w=0;for(let i=0;i<a.length;i++)if(b.includes(a[i])){
 w+=.105;
 if(i>0&&b.includes(a.slice(i-1,i+1)))w+=.66;
 if(i>1&&b.includes(a.slice(i-2,i+1)))w+=.59;
 }
 return w/sqrt(1+a.length/8)
}
let colony=[],cuts=[],bounds,roots=[],historyList=[],lastCount=105;
const worldScale=1;
function grow(edits=[]){
 notes=baseNotes.map(o=>({...o}));colony=[];roots=[];cuts=[];
 for(let a=0;a<6;a++){
  let d=mul([X,Y,Z][a%3],a<3?1:-1);
  let node={id:a-6,n:seeds[a],phone:phone(seeds[a]),p:mul(d,.42),r:.082,d,children:0,family:a,load:0,lineage:seeds[a],mass:0};
  roots.push(node);colony.push(node)
 }
 for(let o of notes){
  let i=o.id,f=edits.find(e=>e[0]===i);
  if(i>=105&&!f)break;
  o.phone=phone(o.n);o.ct=(i+.5)/108;
  let best=-Infinity,prev;
  for(let a of colony){
   let match=affinity(o.phone,a.phone),age=a.id<0?3:i-a.id,
   score=.67*hash(o.n+a.lineage)+.71*match+.85*Math.exp(-age/3.1)
    -.59*a.children+.19*Math.log(1+roots[a.family].load)/(1+.035*i)
    +(a.id<0?.54:0);
   if(f&&a.id==f[1])score+=1e4;
   if(score>best){best=score;prev=a}
  }
  o.mother=prev.id;o.family=prev.family;o.lineage=prev.lineage+'·'+(o.n||'◌')+i;o.chosen=!!f;
  let R=rng(o.lineage),[U,V]=axes(prev.d);
  let dist=.42+o.count*.025+R()*.27+(f?.24:0);
  let posBest=-Infinity;
  let theta=R()*tau, bend=.25+R()*.89+.3*prev.children;
  for(let z=0;z<32;z++){
   let twist=theta+2.39996*z,b=bend+(R()-.5)*.82;
   let d=add(mul(prev.d,cos(b)),mul(polar(U,V,twist),sin(b)));
   let q=add(prev.p,mul(d,dist)),merit=-.022*z-.21*abs(b-bend);
   for(let a of colony)if(a!==prev){
    let l=distance(q,a.p);
    merit-=5*max(0,.67-l)**2+.012/(l*l+.01)
   }
   merit-=.31*max(0,L(q)-3.5)**2;
   if(merit>posBest){posBest=merit;o.p=q;o.d=d}
  }
  o.r=.047+.003*o.count;
  o.children=0;prev.children++;roots[o.family].load++;
  o.recur=colony.filter(a=>a!==prev&&a.id>=0&&affinity(a.phone,o.phone)>1.3).sort((a,b)=>affinity(b.phone,o.phone)-affinity(a.phone,o.phone))[0]?.id;
  colony.push(o)
 }
 lastCount=colony.length-6;
 // The open positions accept the listener's choices alone.
}
function build(edits=[]){
 grow(edits);
 for(let a of [pos,normal,color,shine,index,phase,parts,glows,lines])a.length=0;
 part('Six',{seed:true});
 for(let a of roots){
  let [U,V]=axes(a.d);
  for(let i=0;i<7;i++)tube(v=>add(mul(a.p,v),mul(polar(U,V,tau*i/7+v*2),.085*sin(v*PI))),8,.011,bone,.02,5,-1)
  ball(a.p,a.r,chalk,.35,-1)
 }
 cuts.push(index.length);
 for(let o of notes.slice(0,lastCount)){
  let {id,n,p:C,d:D,count,h,ct:t}=o,prev=colony[o.mother+6],A=prev.p;
  let R=rng(o.lineage+'·body'),[U,V]=axes(D),rot=R()*tau,P=polar(U,V,rot),Q=cross(D,P),
   width=.035+.019*count+.22*R()**2,style=R(),hand=R()>.5?1:-1;
  let shade=mix(eel,bone,.12+.71*R()),bright=mix(bone,chalk,R()),tone=R()>.88?blood:shade;
  if(o.chosen){bright=[1,.49,.13];tone=blood}
  let gap=!n,shadeDark=mix(black,tone,.48);
  let meta={number:id+1,verse:o.k+1,parent:o.mother<0?prev.n:o.mother+1,listener:o.chosen};
  part((id+1)+' '+(n||'○'),meta)
  let W=mul(Q,(R()-.5)*.21),curve=x=>add(mix(A,C,x),mul(W,4*x*(1-x)));
  tube(curve,12,x=>(.041+.021*cos(2*x*PI))*(1-.28*x),shadeDark,.0,7,t);
  for(let j=0;j<4;j++)tube(x=>add(curve(x),mul(polar(P,Q,j*PI/2+hand*2*x),.048+.02*sin(x*PI))),11,j===0?.018:.009,j===0?blood:bright,.12,4,t);
  // Similar, distant consonant sequences grow a second, much finer connection.
  if(o.recur!==undefined){
   let B=notes[o.recur].p,fold=mul(P,(.17+R()*.17)*distance(C,B));
   for(let j=0;j<3;j++)tube(x=>add(mix(C,B,x),mul(fold,sin(PI*x)*(.78+.16*j))),30,j==1?.011:.004,j==1?rust:bone,.14,4,t)
  }
  if(gap){
   let F=unit(add(D,P)),B=cross(F,Q);
   for(let j=0;j<7;j++){
    let b=j/7;
    tube(x=>off(C,Q,(.23+.03*b)*cos(tau*x),B,(.21+.03*sin(3*tau*x+b))*sin(tau*x)),40,.009,j%2?bright:blood,.33,5,t)
   }
   o.r=.21;cuts.push(index.length);continue
  }
  // A new branch stretches filaments across the fork it leaves behind.
  let sibling=colony.slice(6,id+6).reverse().find(p=>p.mother===prev.id)
  if(sibling){
   let b=sibling.p;
   for(let k=0;k<16;k++){
    const v=k/16,tail=mix(A,C,.26+.68*v),nose=mix(A,b,1-.74*v);
    tube(x=>add(mix(tail,nose,x),mul(P,.23*sin(PI*x)*cos(v*PI))),8,.006,mix(eel,chalk,.7*v),.13,3,t)
   }
  }
  // Pods open along the edge of the last segment. Each rib is one syllable.
  let waves=1+floor(R()*3),curl=R()*2.7-1.35;
  function surface(x,a){
   let r=width*pow(max(0,sin(PI*x)),.73)*(.9+.15*cos(waves*a+3*x)+.1*sin(5*a-4*x));
   return add(curve(x),mul(polar(P,Q,a+curl*x),r))
  }
  let split=R()*2+.33;
  // Fold a strip back on itself, each name leaving a different tear.
  if(style<.50){
   let w=1.4+style*5,old;
   for(let i=0;i<=16;i++){
    let x=i/16,st=pos.length/3;
    for(let j=0;j<=9;j++){
     let a=split+w*j/9,q=surface(x,a);
     let n=unit(cross(sub(surface(min(.99999,x+.001),a),surface(max(.00001,x-.001),a)),sub(surface(clamp(x,.01,.99),a+.006),surface(clamp(x,.01,.99),a-.006))));
     if(dot(n,sub(q,curve(x)))<0)n=mul(n,-1);
     vert(q,n,mix(shadeDark,bright,.54*x+.21*(j%2)),.04,t);
     if(i&&j){let h=old+j;index.push(h-1,h,st+j,st+j,st+j-1,h-1)}
    }
    old=st
   }
  }
  for(let j=0;j<5+count;j++){
   let q=j/(4+count),a=split+(tau-split)*q,edge=j==0||j==4+count;
   tube(x=>surface(x,a),13,edge?.018:.007,x=>mix(tone,bright,.13+.73*x*x),edge?.18:.065,4,t);
  }
  for(let j=0;j<count;j++){
   let u=.17+.69*(j+.5)/count;
   tube(x=>surface(u+.06*sin(x*PI),split+(tau-split)*x),12,.006,shade,.05,4,t)
  }
  let tip=add(C,mul(P,width*.31));
  if(id===96){
   o.r=.59;ball(C,.59,black,0,t,36);
   for(let j=0;j<9;j++){
    let axis=unit(add(Q,mul(D,(j-4)*.055)));
    ring(C,P,axis,.64+.014*j,.009,j===5?cream:blood,.32,t,72,5)
   }
  }else{
   ball(C,o.r,o.chosen?gold:bright,.35,t,10);
   glow(C,.32,o.chosen?gold:bone,t)
  }
  if(style<.39||o.chosen){
   let l=.41+R()**2*1.39,dr=mul(D,l),fl=mul(P,(R()-.5)*1.26),w=mul(Q,l*(R()-.45));
   for(let j=0;j<4+count;j++){
    let b=j/(3+count),k=.3+.74*sin(PI*b),T=mul(off(dr,P,(b-.5)*.94,Q,.14*R()),k);
    let g=x=>add(off(C,T,x,fl,x*x),mul(w,sin(3*x)*.55));
    tube(g,12,x=>.003+.013*(1-x)**2,j%4?bright:tone,.08,4,t);
    if(R()<.6)ball(g(1),.011+R()*.027,j%2?blood:bright,.2,t,6)
   }
  }else if(style<.69){
   let lens=.24+.22*R(),partial=.74+R()*.24;
   let hood=(x,a)=>{let r=lens*x*(.84+.11*cos(3*a)+.14*cos(5*a));return off(add(C,mul(polar(P,D,a),r)),Q,lens*(.3*x+.5*sin(PI*x)+.13*x*x*sin(4*a)),P,-.25*x*x)};
   for(let j=0;j<21;j++){
    let a=tau*partial*j/20;
    tube(x=>hood(x,a),9,x=>.004+.011*(1-x),x=>mix(shadeDark,bright,x),.07,4,t)
   }
   tube(x=>hood(1,x*tau*partial),42,.012,bone,.1,4,t)
  }else{
   for(let j=0;j<5+count;j++){
    let q=add(C,mul(polar(P,Q,R()*tau),R()*width));
    q=add(q,mul(D,R()*.34));let radius=.024+.09*R()**2;
    ball(q,radius,j%7?mix(shadeDark,tone,R()):rust,.05,t,8);
    tube(v=>mix(C,q,v),2,.008,bone,.1,3,t)
   }
  }
  // Repeated 'dear to' grows a heavy pendant. These tax a branch quite differently.
  if(n.includes('प्रिय')){
   let q=rng(n),reach=1.1+q()*1.38,wind=(q()-.5)*1.95,flow=v=>off(add(C,mul(Y,-v*reach)),X,wind*(1-cos(PI*v))*.55,Z,.5*sin(4*v));
   for(let j=0;j<24;j++){
    let b=j/24,a=tau*b,l=.32+q()*.68,tw=2+q()*2;
    let pt=x=>add(flow(x*l),mul(polar(X,Z,a+tw*x),(.035+.33*(1-x)**2)*sin(PI*x*.83)));
    tube(pt,26,x=>.003+.008*(1-x),j%4?mix(bone,rust,q()):blood,.13,4,t);
    if(j%3===0)ball(pt(1),.022+.03*q(),blood,.25,t,8);
   }
  }
  cuts.push(index.length);
 }
 // Frame changes affect the camera only.
 let lo=[100,100,100],hi=[-100,-100,-100];
 for(let j=0;j<pos.length;j++){let k=j%3;lo[k]=min(lo[k],pos[j]);hi[k]=max(hi[k],pos[j])}
 let center=mix(lo,hi,.5),range=0;
 for(let j=0;j<pos.length;j+=3){let s=0;for(let k=0;k<3;k++)s+=(pos[j+k]-center[k])**2;range=max(range,s)}
 let mag=4.13/sqrt(range);
 bounds={center,mag};
 for(let j=0;j<pos.length;j++)pos[j]=(pos[j]-center[j%3])*mag;
 let move=p=>mul(sub(p,center),mag);
 for(let a of colony){a.p=move(a.p);a.r*=mag}
 for(let a of glows){a.pt=move(a.pt);a.r*=mag}
 for(let a of lines){a.mid=move(a.mid);a.r*=mag;if(a.path)a.path=a.path.map(move)}
}

// Keep a real perspective view even where the browser disables WebGL.
// Use the same filament centrelines and bead positions, sorted back to front.
function drawThreads(now){
 const elapsed=(now-ripple)*.001;
 const css=(c,a)=>'rgb('+c.map(x=>min(255,floor(255*x*a))).join(',')+')';
 const diag=sel<0?-2:notes[sel].ct;
 const parts3d=[];
 const project=(p,e)=>{
  const k=1+.064*e;
  const x=(p[0]*rot[0]+p[1]*rot[3]+p[2]*rot[6])*k;
  const y=(p[0]*rot[1]+p[1]*rot[4]+p[2]*rot[7])*k;
  const z=(p[0]*rot[2]+p[1]*rot[5]+p[2]*rot[8])*k,s=S*13/(13-z);
  return [W*.5+pxShift+x*s,H*(1-dy)*.5+pyShift-y*s,z,s]
 };
 for(const a of lines){
  if(a.t*108>=step)break;
  const dt=abs(a.t-focus),wave=2*min(dt,1-dt)-elapsed*.58;
  const e=elapsed<2?Math.exp(-470*wave*wave-elapsed*1.1):0;
  let delta=abs(a.t-diag),lit=sel<0?1:(min(delta,1-delta)<.005?1.7:.53);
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
in vec3 p,n,c;in float g,t;uniform mat3 M;uniform vec2 scale; uniform float focus,elapsed,chosen,dy,dx;
out vec3 N,C,P;out float G,E;
void main(){
 float d=abs(t-focus);d=min(d,1.-d);float wave=d*2.-elapsed*.58;
 E=exp(-wave*wave*470.)*exp(-elapsed*1.1)*step(0.,elapsed);
 float m=smoothstep(1.02,1.4,length(p.xy));
 E*=m;
 P=M*(p*(1.+.064*E));N=M*n;G=g;C=c;
 if(chosen>=0.0&&m>0.4){float a=abs(t-chosen);float s=1.-smoothstep(.0004,.012,min(a,1.-a));C=mix(c*.54,vec3(1.,.98,.66),s);G+=s*.45;}
 float z=13.-P.z;gl_Position=vec4(P.xy*scale+vec2(dx*z,dy*z),z*1.1-5.,z);
}`);
let fs=shader(gl.FRAGMENT_SHADER,`precision highp float;
in vec3 N,C,P;in float G,E;out vec4 outColor;
void main(){vec3 n=normalize(N),v=normalize(vec3(0.,0.,13.)-P);
vec3 l=normalize(vec3(-.47,.77,.65)),l2=normalize(vec3(.68,-.7,.48));
float rim=pow(1.-abs(dot(n,v)),3.);
float hot=pow(max(0.,dot(normalize(l+v),n)),44.)*1.55+pow(max(0.,dot(normalize(l2+v),n)),72.);
float d=.095+.62*max(dot(l,n),0.)+.31*max(dot(l2,n),0.)+.29*rim;
vec3 col=C*(d+G)+mix(C,vec3(1.),.45)*hot+E*vec3(1.,.72,.4);
float depth=smoothstep(-1.8,1.8,P.z);
col*=.44+.79*depth;col+=vec3(.016,.016,.056)*(1.-depth);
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
function resize(){W=innerWidth;H=innerHeight;px=min(2,max(devicePixelRatio,1.25),1900/max(W,H));for(let c of [canvas,fx]){c.width=W*px;c.height=H*px}ctx.setTransform(px,0,0,px,0,0);if(gl)gl.viewport(0,0,canvas.width,canvas.height);dy=min(.12,75/H);dirty=true}
function projectPoint(pt){let [x,y,z]=tr(rot,pt),s=S*13/(13-z);return [W/2+x*s+pxShift,H*(1-dy)/2-y*s+pyShift,z,s]}
let stars=[],rs=13;function random(){rs=(Math.imul(rs,1664525)+1013904223)>>>0;return rs/4294967296}
for(let i=0;i<1200;i++)stars.push([random(),random(),random()**4,random()]);
function light(x,y,r,c,a){if(r<1||a<.005)return;let g=ctx.createRadialGradient(x,y,0,x,y,r);let rgb=c.map(n=>floor(255*n)).join(',');for(let [s,l] of [[0,1],[.19,.49],[.52,.12],[1,0]])g.addColorStop(s,'rgba('+rgb+','+min(1,a*l)+')');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)}
function draw(now){
 S=zoom*min(W*.98,H-146)/9.17;
 ctx.clearRect(0,0,W,H);ctx.globalCompositeOperation='source-over';
 if(!gl){ctx.fillStyle='#050706';ctx.fillRect(0,0,W,H);drawThreads(now)}
 else{
 gl.clearColor(.018,.024,.024,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.uniformMatrix3fv(loc("M"),false,rot);gl.uniform2f(loc('scale'),26*S/W,26*S/H);gl.uniform1f(loc('dy'),dy-2*pyShift/H);gl.uniform1f(loc('dx'),2*pxShift/W);
 gl.uniform1f(loc('focus'),focus);gl.uniform1f(loc('elapsed'),(now-ripple)*.001);gl.uniform1f(loc('chosen'),sel>=0?notes[sel].ct:-1);
 gl.drawElements(gl.TRIANGLES,cuts[step],gl.UNSIGNED_INT,0);
 }
 ctx.globalCompositeOperation='lighter';
 for(let [a,b,r,f] of stars){ctx.fillStyle='rgba(210,211,245,'+(.04+f*.27)+')';let l=.5+r*1.3;ctx.fillRect(a*W,b*H,l,l)}
 for(let {pt,r,c,t} of glows){if(t*108>=step)break;let [x,y,z,s]=projectPoint(pt);light(x,y,r*s,c,clamp(.18+.083*z)*(.65+1.6*r));}
 if(sel>=0){let o=notes[sel],[x,y,z,s]=projectPoint(o.p);ctx.strokeStyle='#fff3c3';ctx.lineWidth=1;ctx.beginPath();ctx.arc(x,y,s*o.r+6,0,tau);ctx.stroke();light(x,y,s*.53,gold,.3)}
}
const parseEdits=()=>{
 let list=[];
 for(let pair of location.hash.slice(1).split(',').slice(0,108)){
  if(!/^\d{1,3}\.\d{1,3}$/.test(pair))break;
  let [i,k]=pair.split('.').map(Number);
  if(i>107||k>=i+6||i<=(list.at(-1)?.[0]??-1)||i>max(105,(list.at(-1)?.[0]??-1)+1))break;
  list.push([i,k-6])
 }
 return list
};
let edits=parseEdits(),previous=[],buffers=[],step=105,growing=false,clock=0,msgTimer,frameTime=0;
function view(){
 pxShift=pyShift=0;rot=mat(Z,.32);apply(mat(X,-.48));apply(mat(Y,.9));zoom=1;dirty=true
}
function message(text='',wait=4600){
 clearTimeout(msgTimer);
 $('tip').textContent=text|| (step>=108?'Rewind to change the growth':step>=105?(108-step)+' open · Tap a point to add a loop':'Tap a point to favour it');
 if(text)msgTimer=setTimeout(()=>message(),wait);
}
function sync(){
 $('time').max=lastCount;$('time').value=step;
 $('num').value=String(step).padStart(3,'0')+' / 108';
 $('spin').classList.toggle('on',playing);
 $('spin').setAttribute('aria-pressed',String(playing));
 $('play').textContent=growing?'Ⅱ':'▶';
 $('play').title=growing?'Pause growth':step===lastCount?'Replay growth':'Resume growth';
 $('play').setAttribute('aria-label',$('play').title);
 $('undo').disabled=!edits.length&&!previous.length;dirty=true
}
function pause(){growing=false;playing=false;sync()}
function begin(){if(step===lastCount)step=0;growing=true;clock=performance.now();message();sync()}
function rebuild(){
 build(edits);
 if(gl){
  for(let b of buffers)gl.deleteBuffer(b);buffers.length=0;
  upload()
 }
 history.replaceState(null,'',location.pathname+location.search+(edits.length?'#'+edits.map(([a,b])=>a+'.'+(b+6)).join(','):''));
 sel=-1;dirty=true;
}
function favour(id){
 if(step>=108){message('All three loops are present · Rewind to vary the form');return}
 const source=colony[6+id];
 previous.push({edits,step});
 edits=edits.filter(([n])=>n<step);
 edits.push([step,id]);rebuild();step++;
 focus=notes[step-1].ct;ripple=performance.now();
 message((source.n||'○')+'   →   '+(notes[step-1].n||'○'),2200)
 if(step<lastCount){clock=performance.now()+450;growing=true}
 sync()
}
function tick(now){
 if(growing && now>clock+125){
  step=min(lastCount,step+1);clock=now;
  if(step===lastCount){growing=false;message()}
  sync()
 }
 if(playing)apply(mat(Y,min(100,now-last)*.00022));
 if(dirty||now-ripple<2100){draw(now);dirty=false}
 last=now;requestAnimationFrame(tick)
}
let points=new Map(),moved=0;
canvas.onpointerdown=e=>{pause();canvas.setPointerCapture(e.pointerId);points.set(e.pointerId,[e.clientX,e.clientY]);moved=points.size===1?0:100}
function zoomBy(q,x=W/2,y=(1-dy)*H/2){let next=clamp(zoom*q,.48,8),r=next/zoom;pxShift=pxShift*r+(x-W/2)*(1-r);pyShift=pyShift*r+(y-(1-dy)*H/2)*(1-r);zoom=next;dirty=true}
canvas.onpointermove=e=>{if(!points.has(e.pointerId))return;let [x,y]=points.get(e.pointerId),X1=e.clientX,Y1=e.clientY,dx=X1-x,dy=Y1-y,t=Math.hypot(dx,dy);moved+=t;
 if(points.size===2){let [a,b]=Array.from(points).find(p=>p[0]!=e.pointerId)[1];zoomBy(Math.hypot(a-X1,b-Y1)/max(1,Math.hypot(a-x,b-y)),(a+x)/2,(b+y)/2);pxShift+=dx/2;pyShift+=dy/2}
 else if(e.shiftKey){pxShift+=dx;pyShift+=dy;dirty=true}else if(t>0)apply(mat([dy/t,dx/t,0],t*3.6/min(W,H)));
 points.set(e.pointerId,[X1,Y1])};
canvas.onpointerup=e=>{
 points.delete(e.pointerId);if(moved>6)return;
 let best=38,id=null;
 for(let o of colony.slice(0,step+6)){
  let [x,y,z,s]=projectPoint(o.p),d=Math.hypot(x-e.clientX,y-e.clientY)-min(25,s*o.r)-z*1.4;
  if(d<best){id=o.id;best=d}
 }
 if(id!==null)favour(id);else message('Choose a point on the form',1800)
}
canvas.onpointercancel=e=>points.delete(e.pointerId);
canvas.onwheel=e=>{pause();e.preventDefault();zoomBy(Math.exp(-.0014*e.deltaY),e.clientX,e.clientY)};
$('time').oninput=e=>{step=Number(e.target.value);pause();message()};
$('play').onclick=()=>{if(growing)pause();else begin()};
$('spin').onclick=()=>{playing=!playing;sync()};
$('undo').onclick=()=>{
 if(!previous.length&&!edits.length)return;
 let redo=previous.pop()||{edits:edits.slice(0,-1),step:edits.at(-1)[0]};
 edits=redo.edits;rebuild();step=min(redo.step,lastCount);pause();message()
}
$('home').onclick=()=>{pause();view();message()};
$('plus').onclick=()=>zoomBy(1.25);$('minus').onclick=()=>zoomBy(.8);
$('info').onclick=()=>{pause();$('counts').innerHTML=seeds.map((s,i)=>'<div><span lang="sa">'+s+'</span><small>'+notes.slice(0,step).filter(o=>o.family===i).length+'</small></div>').join('');$('about').showModal()};$('close').onclick=()=>$('about').close();
$('share').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);message('Link copied · Your choices travel with it')}catch{message('Copy this page’s address to share your choices')}};
window.onresize=resize;
build(edits);step=lastCount;
try{setup()}catch(err){console.warn(err);useThreads()}
resize();view();playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;sync();message('Drag to turn · Tap a point to favour it',6500);
requestAnimationFrame(tick);

function glb(){
 let doc={asset:{version:'2.0',generator:'Ohmu • 108'},scene:0,scenes:[{name:'Avyaktākāśa',nodes:[0]}],nodes:[{name:'108',children:[]}],meshes:[],materials:[{name:'Mother of pearl',doubleSided:true,pbrMetallicRoughness:{metallicFactor:.36,roughnessFactor:.28}}],buffers:[],bufferViews:[],accessors:[]},chunks=[],cursor=0;
 function push(a,t){
  let i=doc.bufferViews.length;doc.bufferViews.push({buffer:0,byteOffset:cursor,byteLength:a.byteLength,target:t});cursor+=a.byteLength;chunks.push(a);if(cursor%4){let pad=4-cursor%4;cursor+=pad;chunks.push(new Uint8Array(pad))}return i
 }
 function access(bufferView,byteOffset,count,componentType,type,etc={}){
  return doc.accessors.push({bufferView,byteOffset,count,componentType,type,...etc})-1
 }
 let countVerts=0;
 for(let k=0;k<cuts[step];k++)countVerts=max(countVerts,index[k]+1);
 let coord=new Float32Array(pos.slice(0,countVerts*3)),nr=new Float32Array(normal.slice(0,countVerts*3)),rgba=new Uint8Array(countVerts*4);
 for(let i=0;i<countVerts;i++){for(let j=0;j<3;j++){let c=color[3*i+j];rgba[4*i+j]=Math.round(255*clamp(c**1.93*(1+shine[i]*.8)))}rgba[4*i+3]=255}
 let vb=push(coord,34962),nb=push(nr,34962),cb=push(rgba,34962);
 parts.slice(0,step+1).forEach(({name,meta,start},i)=>{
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
if(typeof document!='undefined')$('save').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([glb()],{type:'model/gltf-binary'}));a.download='108-II.glb';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)};

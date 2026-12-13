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
function frame(t){
 let a=t*tau,u=6*a+3.68,r=2.475-1.05*cos(u)+.035*sin(2*u+3*a),
 p=a-.47*sin(u)-.42*cos(u)+.44,z=1.04*sin(u)+.18*sin(a*3+.3);
 let R=[cos(p),sin(p),0],T=[-sin(p),cos(p),0],A=add(mul(R,r),mul(Z,z)),
 D=unit(add(off(origin,R,6.3*sin(u)+.525*cos(2*u+3*a),T,r*(1-2.82*cos(u)+2.52*sin(u))),mul(Z,6.24*cos(u)+.54*cos(a*3+.3)))),
 N=unit(cross(D,T)),B=unit(cross(N,D)),w=.48*sin(u+.6)+.18*sin(3*a),U=polar(N,B,w),V=cross(D,U);
 return {A,D,U,V,R,T,u,a,r}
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
function baseColor(u){let h=cos(u-.5);return h<0?mix([.24,.47,.95],ice,-h):mix(violet,red,h)}
for(let seed=0;seed<6;seed++){
 part(seeds[seed],{seed:seed+1});
 let t0=seed/6,bias=hash(seeds[seed]);
 for(let j=-10;j<=10;j++){
 let f=j/10;
 tube(v=>{let t=t0+v/6,{A,U,V,u}=frame(t),h=(.32+.30*sin(PI*v)**2)*(1+(.25*bias-.12)*sin(PI*v)**2),a=1.27*sin(u-.5)+v*PI;
 let k=polar(U,V,a),l=polar(U,V,a+PI/2);
 return off(A,k,h*f,l,.16*f*f+.07*cos(2*u)*f*sin(PI*v)-.09)},144,.007+abs(f)**3*.009,v=>abs(j)==10?gold:mix(baseColor(v*tau+3.68),cream,.08+f*f*.35),.07,5,t0,1/6);
 }
 for(let side of [-1,1])for(let j=0;j<5;j++){
 let f=.48+j*.031;
 tube(v=>{let t=t0+v/6,{A,U,V,u}=frame(t),a=1.27*sin(u-.5)+v*PI;return off(A,polar(U,V,a),side*f*sin(PI*v),polar(U,V,a+PI/2),(.49+j*.029)*sin(PI*v)**2-.09)},144,j===4?.011:.005,j===4?gold:v=>mix(baseColor(6*tau*(t0+v/6)+3.68),cream,.24),.18,5,t0,1/6);
 }
}
for(let o of notes){
 let {ct:t,h,count,id,k,j,n,len,from}=o,{A,D,U,V,R,T,u}=frame(t);
 part(String(id+1).padStart(3,'0')+' '+(n||'○'),{number:id+1,verse:k+1,syllables:count,open:!n});
 let col=baseColor(u),hue=mix(col,cream,.12);
 let v=6*t%1,ang=1.27*sin(u-.5)+v*PI,axis=polar(U,V,ang+PI/2),arm=polar(U,V,ang),m=axis[2]<0?-1:1;
 let outward=unit(add(mul(R,.74),mul(Z,.92))),S=unit(cross(outward,D)),H=cross(D,S),sign=j%2?1:-1;
 let L=n?.18+.027*count:.47,dist=n?.19+.018*count:.55,
 C=off(A,H,dist,S,n?.15*sign*(.4+h):.06);
 if(!n){let a=.737+(id-105)*.14;C=add(mul(polar(X,Y,a),3.98+(id==106?.12:0)),mul(Z,.53));}
 o.p=C;o.r=n?.069+count*.004:.167;
 if(n){
  let W=.096+.009*count;
  for(let side of [-1,1]){
   tube(x=>off(mix(A,C,x),S,side*W*sin(PI*x),D,.055*sin(2*PI*x)),14,.012,gold,.14,6,t);
   tube(x=>{let v=x*(count-1)/(count+1)+1/(count+1),f=frame(from+len*(v+.155)),ax=unit(cross(outward,f.D)),B=cross(f.D,ax);return off(f.A,ax,side*(.08+L*sin(PI*.85)*(.67+.44*sin(v*PI))),B,dist)},15,.006,mix(hue,gold,.7),.18,5,from,len);
   for(let l=1;l<=count;l++){
    let v=l/(count+1),a=from+len*v;
    tube(x=>{let f=frame(a+len*.31*(x-.5)),ax=unit(cross(outward,f.D)),B=cross(f.D,ax);return off(f.A,ax,side*(.08+L*sin(x*PI*.85)*(.67+.44*sin(v*PI))),B,dist*x+.10*sin(PI*x))},11,x=>.004+.005*sin(PI*x),x=>mix(col,gold,x*x),.14,4,a)
   }
  }
  ring(C,D,S,W,.012,gold,.21,t,24);ring(C,D,H,W*1.08,.008,hue,.28,t,24);
  if(n.includes('कृष्णविवर')){ball(C,.145,[.006,.004,.02],0,t,24);ring(C,X,Y,.156,.015,gold,.64,t,40);ring(C,X,Y,.185,.006,red,.52,t,40)}else{
  ball(C,o.r,mix(cream,gold,.49),.42,t,16);glow(C,.35,gold,t)}
  let tip=off(C,S,sign*(.15+count*.02),H,L*(.57+.43*h));
  tube(x=>off(mix(C,tip,x),D,.11*sin(PI*x),H,.055*sin(PI*x)),10,.008,gold,.2,5,t);
  ball(tip,.024+h*.014,cream,.6,t,8);glow(tip,.14,cream,t)
 }else{
  for(let side of [-1,1])tube(x=>off(mix(A,C,x),D,side*.19*x,S,.05*sin(PI*x)),24,.014,gold,.12,6,t);
  ring(C,X,Y,.17,.022,gold,.63,t,48,8);ring(C,X,Y,.216,.006,cream,.5,t);ring(C,X,Y,.144,.005,red,.45,t);
  for(let l=0;l<6;l++)ball(add(C,mul(polar(X,Y,tau*l/6),.216)),.018,cream,.7,t,8);
 }
}
part('∞');
for(let i=0;i<6;i++){
 let end=(i+(tau-3.68)/tau)/6, A=frame(end).A;
 for(let j=-3;j<=3;j++){
 let ph=Math.atan2(A[1],A[0]),b=j/3;
 tube(x=>{let p=ph+.64*(1-x)+.21*b*sin(x*PI);return add(mul(polar(X,Y,p),.725+.70*x),mul(Z,A[2]*x+.24*b*sin(PI*x)))},48,j===0?.013:.006,j===0?gold:mix(red,gold,.38),.28,5,end)
 }
}

for(let i=0;i<12;i++){
 let a=tau*i/12+.55,F=[cos(a),sin(a),0],G=[-sin(a),cos(a),0];
 for(let j=-3;j<=3;j++){
 let b=j/3;
 tube(x=>{let p=a+1.34*x+b*.18*sin(x*PI);return add(mul([cos(p),sin(p),0],.69+.86*x*x+.1*b*sin(x*PI)),mul(Z,.3*sin(x*PI*2)+.075*b))},60,j===0?.012:.0055,j===0?gold:mix(red,gold,(b+1)*.38),.28,5,i/12,1/12)
 }
}
for(let i=0;i<6;i++){
 let a=tau*i/6,q=polar(X,Y,a);
 ring(origin,q,unit(add(polar(X,Y,a+PI/2),mul(Z,.41))),.72,.013,gold,.36,i/6,128);
}
ring(origin,X,Y,.615,.018,cream,.6,0,160,8);ring(origin,X,Y,.57,.006,red,.65,0,140);
for(let j=0;j<108;j++){let a=tau*j/108;ball(mul(polar(X,Y,a),.808),j%9?.012:.029,gold,.47,j/108,8)}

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
let attrs={p:pos,n:normal,c:color,g:shine,t:phase};
for(let [name,data] of Object.entries(attrs)){let b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);let id=gl.getAttribLocation(pr,name);gl.enableVertexAttribArray(id);gl.vertexAttribPointer(id,data.length===phase.length?1:3,gl.FLOAT,false,0,0)}
let idx=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,idx);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(index),gl.STATIC_DRAW);gl.enable(gl.DEPTH_TEST);
 canvas.dataset.renderer='mesh';
 if(gl.getError())useThreads()
}
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();useThreads()});

let pxShift=0,pyShift=0;let loc=name=>gl.getUniformLocation(pr,name),W,H,S,px,dy,rot,zoom=1,sel=-1,reveal=false,playing=false,ripple=-1e6,focus=0,dirty=true,last=0;
let rotate=(a,b)=>[1-2*b[1]**2-2*b[2]**2,2*b[0]*b[1]+2*b[2]*a,2*b[0]*b[2]-2*b[1]*a,2*b[0]*b[1]-2*b[2]*a,1-2*b[0]**2-2*b[2]**2,2*b[1]*b[2]+2*b[0]*a,2*b[0]*b[2]+2*b[1]*a,2*b[1]*b[2]-2*b[0]*a,1-2*b[0]**2-2*b[1]**2];
function mat(axis,t){return rotate(cos(t/2),mul(axis,sin(t/2)))}
function tr(m,p){return [0,1,2].map(i=>m[i]*p[0]+m[i+3]*p[1]+m[i+6]*p[2])}
function apply(m){rot=[...tr(m,rot.slice(0,3)),...tr(m,rot.slice(3,6)),...tr(m,rot.slice(6))];dirty=true}
function reset(){pxShift=pyShift=0;rot=mat(Z,.69);apply(mat(X,-.14));apply(mat(Y,-.07));zoom=1;sel=-1;focus=0;ripple=-1e6;reveal=false;playing=false;ui()}
function resize(){W=innerWidth;H=innerHeight;px=min(2,max(devicePixelRatio,1.25),2048/max(W,H));for(let c of [canvas,fx]){c.width=W*px;c.height=H*px}ctx.setTransform(px,0,0,px,0,0);if(gl)gl.viewport(0,0,canvas.width,canvas.height);dy=min(.074,58/H);dirty=true}
function projectPoint(pt){let [x,y,z]=tr(rot,pt),s=S*13/(13-z);return [W/2+x*s+pxShift,H*(1-dy)/2-y*s+pyShift,z,s]}
let stars=[],rs=13;function random(){rs=(Math.imul(rs,1664525)+1013904223)>>>0;return rs/4294967296}
for(let i=0;i<1200;i++)stars.push([random(),random(),random()**4,random()]);
function light(x,y,r,c,a){if(r<1||a<.005)return;let g=ctx.createRadialGradient(x,y,0,x,y,r);let rgb=c.map(n=>floor(255*n)).join(',');for(let [s,l] of [[0,1],[.19,.49],[.52,.12],[1,0]])g.addColorStop(s,'rgba('+rgb+','+min(1,a*l)+')');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)}
function draw(now){
 S=zoom*min(W*.995,H-68)/9.6;
 ctx.clearRect(0,0,W,H);ctx.globalCompositeOperation='source-over';
 if(!gl){ctx.fillStyle='#03040b';ctx.fillRect(0,0,W,H);drawThreads(now)}
 else{
 gl.clearColor(.012,.016,.042,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.uniformMatrix3fv(loc("M"),false,rot);gl.uniform2f(loc('scale'),26*S/W,26*S/H);gl.uniform1f(loc('dy'),dy-2*pyShift/H);gl.uniform1f(loc('dx'),2*pxShift/W);
 gl.uniform1f(loc('focus'),focus);gl.uniform1f(loc('elapsed'),(now-ripple)*.001);gl.uniform1f(loc('chosen'),sel>=0?notes[sel].ct:-1);
 gl.drawElements(gl.TRIANGLES,index.length,gl.UNSIGNED_INT,0);
 }
 ctx.globalCompositeOperation='lighter';
 for(let [a,b,r,f] of stars){ctx.fillStyle='rgba(210,211,245,'+(.04+f*.27)+')';let l=.5+r*1.3;ctx.fillRect(a*W,b*H,l,l)}
 for(let {pt,r,c,t} of glows){let [x,y,z,s]=projectPoint(pt);light(x,y,r*s,c,clamp(.18+.083*z)*(.65+1.6*r));}
 for(let j=0;j<48;j++){let [x,y,z,s]=projectPoint(mul(polar(X,Y,tau*j/48),.624));light(x,y,.38*s,[1,.365,.05],.081)}
 if(sel>=0){let o=notes[sel],[x,y,z,s]=projectPoint(o.p);ctx.strokeStyle='#fff3c3';ctx.lineWidth=1;ctx.beginPath();ctx.arc(x,y,s*o.r+6,0,tau);ctx.stroke();light(x,y,s*.53,gold,.3)}
}
function tick(now){if(playing)apply(mat(Y,min(100,now-last)*.00023));if(dirty||now-ripple<2100)draw(now);dirty=false;last=now;requestAnimationFrame(tick)}
function ui(){
 $('play').title=playing?'Pause':'Turn';
 $('play').setAttribute('aria-label',$('play').title);
 $('eye').setAttribute('aria-pressed',String(reveal));
 $('read').hidden=!reveal||sel<0;$('eye').classList.toggle('on',reveal);$('play').classList.toggle('on',playing);if(sel>=0){let o=notes[sel];$('read').innerHTML='<div class="switch"><button aria-label="Previous" id="prev">‹</button><small>'+String(sel+1).padStart(3,0)+' / 108 &nbsp; · &nbsp; '+seeds[floor(o.k/2)]+'</small><button aria-label="Next" id="next">›</button></div><div class="term" lang="sa">'+(o.n||'○')+'</div><details><summary>Verse '+(o.k+1)+'</summary><span lang="sa">'+original[o.k]+'</span></details>';$('prev').onclick=()=>choose((sel+107)%108);$('next').onclick=()=>choose((sel+1)%108)}dirty=true}
let points=new Map(),moved=0;
canvas.onpointerdown=e=>{playing=false;ui();canvas.setPointerCapture(e.pointerId);points.set(e.pointerId,[e.clientX,e.clientY]);moved=points.size===1?0:100}
function zoomBy(q,x=W/2,y=(1-dy)*H/2){let next=clamp(zoom*q,.48,5),r=next/zoom;pxShift=pxShift*r+(x-W/2)*(1-r);pyShift=pyShift*r+(y-(1-dy)*H/2)*(1-r);zoom=next;dirty=true}
canvas.onpointermove=e=>{if(!points.has(e.pointerId))return;let [x,y]=points.get(e.pointerId),X1=e.clientX,Y1=e.clientY,dx=X1-x,dy=Y1-y,t=Math.hypot(dx,dy);moved+=t;
 if(points.size===2){let [a,b]=Array.from(points).find(p=>p[0]!=e.pointerId)[1];zoomBy(Math.hypot(a-X1,b-Y1)/max(1,Math.hypot(a-x,b-y)),(a+x)/2,(b+y)/2);pxShift+=dx/2;pyShift+=dy/2}
 else if(e.shiftKey){pxShift+=dx;pyShift+=dy;dirty=true}else if(t>0)apply(mat([dy/t,dx/t,0],t*3.6/min(W,H)));
 points.set(e.pointerId,[X1,Y1])};
canvas.onpointerup=e=>{points.delete(e.pointerId);if(moved>6)return;let best=32,id=-1;for(let o of notes){let [x,y,z,s]=projectPoint(o.p),d=Math.hypot(x-e.clientX,y-e.clientY)-s*o.r-z*2;if(d<best){id=o.id;best=d}}choose(id)};
canvas.onpointercancel=e=>points.delete(e.pointerId);
function choose(id){playing=false;if(id>=0){focus=notes[id].ct;ripple=performance.now()}sel=reveal?id:-1;if(sel>=0&&S){let [x,y]=projectPoint(notes[id].p);if(x<30||x>W-30||y<147||y>H-94){pxShift+=W/2-x;pyShift+=H*.56-y}}ui()}
canvas.onwheel=e=>{playing=false;ui();e.preventDefault();zoomBy(Math.exp(-.0014*e.deltaY),e.clientX,e.clientY)};
$('plus').onclick=()=>zoomBy(1.25);$('minus').onclick=()=>zoomBy(.8);$('home').onclick=reset;
$('play').onclick=()=>{playing=!playing;ui()};$('eye').onclick=()=>{reveal=!reveal;if(!reveal)pxShift=pyShift=0;choose(reveal?0:-1)};
$('info').onclick=()=>$('about').showModal();$('close').onclick=()=>$('about').close();
window.onkeydown=e=>{if($('about').open)return;if(e.key=='ArrowLeft'||e.key=='ArrowRight'){reveal=true;choose((sel<0?0:sel+(e.key=='ArrowRight'?1:107))%108)}if(e.key==='Escape')reset()};
try{setup()}catch(err){console.warn(err);useThreads()}
window.onresize=resize;resize();reset();
playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;ui();
for(let ev of ['pointerdown','wheel','keydown'])window.addEventListener(ev,()=>document.body.classList.add('used'),{once:true,passive:true});
setTimeout(()=>document.body.classList.add('used'),7000);
requestAnimationFrame(tick);

function glb(){
 let doc={asset:{version:'2.0',generator:'Ohmu • 108'},scene:0,scenes:[{name:'Avyaktākāśa',nodes:[0]}],nodes:[{name:'108',children:[]}],meshes:[],materials:[{name:'Vitreous gold',doubleSided:true,pbrMetallicRoughness:{metallicFactor:.36,roughnessFactor:.28}}],buffers:[],bufferViews:[],accessors:[]},chunks=[],cursor=0;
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
if(typeof document!='undefined')$('save').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([glb()],{type:'model/gltf-binary'}));a.download='108.glb';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)};

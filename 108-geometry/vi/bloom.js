// A stack of transparent filaments around a folded, hollow 3D surface.
// Only the selected layer moves the surface. The camera and breathing clock are shared.
const ink=['#70ffe5','#83bdff','#bb8aff','#ff7661','#ffb352','#fff4bf'];
function mist(ctx,x,y,r,color,alpha){
 const g=ctx.createRadialGradient(x,y,0,x,y,r);
 g.addColorStop(0,color);g.addColorStop(.26,color+'6a');g.addColorStop(1,color+'00');
 ctx.globalAlpha=clamp(alpha);ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)
}
function seed(n){return (Math.imul((n+3)^546728,1566083941)>>>0)/4294967296}
function grain(g,x,y,r,color,a){
 g.globalAlpha=clamp(a);g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,T);g.fill()
}
function path(g,line,w,color,a){
 g.globalAlpha=clamp(a);g.strokeStyle=color;g.lineWidth=w;g.beginPath();
 for(let j=0;j<line.length;j++)g.lineTo(line[j][0],line[j][1]);
 g.stroke()
}
function bloom(g,panel,v,camera,t,opts){
 const [cx,cy,size]=panel,{yaw,pitch,zoom}=camera;
 const {glow,active,fade,overlay,small,amount}=opts;
 const r=size*.395*zoom,S=sin(pitch),C=cos(pitch),U=sin(yaw),V=cos(yaw);
 const edge=overlay||'#fff2b2',pm=small?.695:1;
 const proj=(x,y,z)=>{
  const a=V*x+U*z,b=V*z-U*x,h=C*y-S*b,d=S*y+C*b,s=r/(1-.188*d);
  return [cx+s*a,cy-s*h,d,s/r]
 };
 const col=(i)=>overlay||ink[i];
 const feel=(u,k)=>{
  const j=floor(u),x=u-j,f=x*x*(3-2*x);
  return blend(v[at(j,k)],v[at(j+1,k)],f)
 };
 const frame=(u)=>{
  let a=u*T/K,h=feel(u,0),b=feel(u,1),c=feel(u,2);
  let l=sin(a*3+t*.29),wave=cos(a*5-t*.24),wind=sin(8*a+t*.4);
  let radius=.613+.079*l+.079*cos(a*2+1.2)+.192*h+.025*wind;
  let amp=.284+.112*b+.075*wave+.041*cos(3*a+.5);
  let rise=.105*sin(3*a+1.4)+.205*c+.027*sin(a*7+t*.6);
  let tilt=.45+.75*sin(a*2+.9)+.65*b+.42*cos(5*a-.6);
  function on(f,extra=0){
   let w=T*f,lip=sin(PI*f);
   let phi=w+tilt+.21*sin(a*9-w+t*.72)+.12*wind;
   let flare=(amp*(1+.21*cos(3*w+a*4)+.12*sin(a*17+2*w+t*.52)) +extra);
   let d=radius+flare*cos(phi);
   let z=rise+1.17*flare*sin(phi)+.085*lip*wind;
   let th=a+.095*sin(w)*b+.115*cos(phi-.5)+.103*lip*cos(a*4+t*.4);
   return proj(d*cos(th)*1.06,d*sin(th)*.96,z)
  }
  return {a,h,b,c,on}
 };
 g.save();g.globalCompositeOperation='lighter';
 const cuts=small?144:216, slices=small?36:48;
 let rows=[],points=[];
 for(let j=0;j<cuts;j++){
  const F=frame(j*K/cuts),{a,h,b,c,on}=F;
  let row=seq(slices+1,i=>on(i/slices));rows.push(row);
  let [x,y,z]=row[0],tone=h+.33*sin(5*a-.5);
  const idx=tone>.42?4:tone>-.15?3:tone>-.62?2:1;
  const side=cos(a*3+.5)+c>0?0:1;
  const amp=clamp(.6+z*.5,.16,1);
  if(j%6===0){
   mist(g,x,y,.23*r,col(idx),(.082+.14*amp)*fade);
   let e=row[slices/2];mist(g,e[0],e[1],.30*r,col(side),.085*fade)
  }
  const k=slices/4;
  path(g,row.slice(0,k+1),pm*.83,col(idx),.29*amp*fade);
  path(g,row.slice(k,k*3+1),pm*.95,col(side),.36*amp*fade);
  path(g,row.slice(k*3),pm*.72,col(idx),.34*amp*fade);
  if(j%3===0)path(g,row,pm*.44,col(5),.32*amp*fade);
  // Cilia follow the normal of a rib, then bend with the neighbouring ribs.
  let length=(.08+.17*(1+h)*.6+.13*(1+b))*(.31+.69*seed(j*67));
  let f=.87+.074*sin(a*6+.3*t),sway=.86*sin(a*5+.6*t)+.58*b;
  let strand=[];
  for(let i=0;i<=10;i++){
   let s=i/10,L=s*length;
   strand.push(on(f+sway*s*.095+.014*sin(s*5+2*a+t),L))
  }
  let e=strand[10],w=clamp(amp*.65+.21);
  path(g,strand,pm*(j%4?.64:1.08),col(idx),w*.57*fade);
  grain(g,e[0],e[1],(.4+seed(7*j)*1.07)*pm,col(idx),w*fade);
  if(j%6===0)mist(g,e[0],e[1],9*pm,col(idx),.36*fade);
  if(j%2===0){
   let tail=seq(14,i=>on(.37+.006*i+.026*sin(a*8+t+.18*i),.015*i*(1+c*.68)));
   path(g,tail,pm*.65,col(side),w*.53*fade)
  }
 }
 for(let j=0;j<slices;j++){
  let line=rows.map(row=>row[j]);line.push(line[0]);
  let isEdge=(j% (slices/4)===0),colr=col(j<slices/4?4:j<slices/2?0:j<slices*.75?1:3);
  path(g,line,pm*(isEdge?1.45:.69),colr,(isEdge?.54:.205)*fade);
  if(isEdge)path(g,line,pm*5,colr,.07*fade);
  for(let i=j%2;i<cuts;i+=small?6:4){
   let [x,y,z]=line[i];
   grain(g,x,y,pm*(.42+.52*seed(i+17*j)),colr,fade*(.29+.27*z+.2*seed(j*7-i)))
  }
 }
 for(let j=0;j<K;j++){
  const F=frame(j);
  for(let k=0;k<3;k++){
   let id=at(j,k),f=[0,.33,.68][k],p=F.on(f),e=F.on(f+.013,.024);
   points.push([e[0],e[1],e[2],id]);
   if(id>=amount)continue;
   let [x,y,z]=e,m=pm*clamp(1+z*.61,.5,1.55),lit=glow[id]||0;
   let color=overlay||(k===0?'#ffb35c':k===1?'#78ffe8':'#aac2ff');
   mist(g,x,y,m*(11+37*lit),color,fade*(.58+lit*.5));
   if(id<105)grain(g,x,y,m*(1.67+lit*2),edge,fade*.97);
   else{g.lineWidth=pm*1.3;g.strokeStyle=edge;g.globalAlpha=fade;g.beginPath();g.arc(x,y,3.7*pm,0,T);g.stroke()}
   if(lit>.05)grain(g,x,y,m*(1.9+lit*2),'#ffffff',lit*fade)
  }
 }
 if(active!==null&&active<amount){
  let [x,y]=points.find(p=>p[3]===active);
  g.globalCompositeOperation='source-over';
  g.globalAlpha=.8*fade;g.strokeStyle='#050c17';g.lineWidth=3.4;
  g.beginPath();g.arc(x,y,pm*10,0,T);g.stroke();
  g.strokeStyle=edge;g.globalAlpha=.98*fade;g.lineWidth=1.5;
  g.beginPath();g.arc(x,y,pm*10,0,T);g.stroke();
  g.beginPath();for(let a=0;a<4;a++){let s=sin(a*PI/2),c=cos(a*PI/2);g.moveTo(x+pm*13*c,y+pm*13*s);g.lineTo(x+pm*18*c,y+pm*18*s)}g.stroke()
 }
 g.restore();
 return points
}

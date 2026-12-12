// A little nocturnal woodcut. Draw once at each size, with the same seed.
const canvas=document.querySelector('#grove');
function grove(){
 const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(devicePixelRatio||1,2);
 if(!w||!h)return;
 canvas.width=w*d;canvas.height=h*d;
 const ctx=canvas.getContext('2d');
 const s=h/450,W=w/s;
 ctx.scale(s*d,s*d);
 const x0=W*(w<=550?.764:.726),y0=w<=550?178:177,r=w<=550?49:69;
 let state=197601;
 const rand=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296);
 function line(x,y,a,b,c,size=1){ctx.strokeStyle=c;ctx.lineWidth=size;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.stroke()}
 function oval(x,y,a,b,c,t=0){ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,a,b,t,0,Math.PI*2);ctx.fill()}
 function fill(c){ctx.fillStyle=c;ctx.fillRect(0,0,W,450)}
 function haze(x,y,l,stops){let g=ctx.createRadialGradient(x,y,0,x,y,l);stops.forEach(([a,c])=>g.addColorStop(a,c));return g}
 fill('#09252a');fill(haze(x0,221,Math.min(500,W*.82),[[0,'#f6d69c'],[.27,'#709889'],[.55,'#225558'],[.9,'#0c3034'],[1,'#09252a']]));
 function ring(rad,col){ctx.strokeStyle=col;ctx.lineWidth=.65;ctx.beginPath();ctx.arc(x0,y0,rad,0,2*Math.PI);ctx.stroke()}
 for(let i=0;i<W*.48;i++)oval(rand()*W,rand()*265,.23+rand()*.7,.3+rand(), '#f5f0c18c');
 fill(haze(x0,y0,2.45*r,[[0,'#ffdc86b8'],[.47,'#fed17a6b'],[1,'#ffd58800']]));
 oval(x0,y0,r,r,'#ffe5ac');
 for(let i=0;i<1700;i++){
  const a=rand()*Math.PI*2,l=r*Math.sqrt(rand());oval(x0+Math.cos(a)*l,y0+Math.sin(a)*l,rand()*1.5,rand()*1.7,'#ce80261c');
 }
 ring(r+4,'#ffe5adbd');ring(r+12,'#ffe5ad87');
 for(let i=0;i<72;i++){const a=i*Math.PI/36;oval(x0+(r+18)*Math.cos(a),y0+(r+18)*Math.sin(a),i%6?.6:1.6,i%6?.6:1.6,'#ffe6b5bb')}
 for(let i=0;i<95;i++){let x=rand()*W;const y=105+rand()*185;oval(x,y,rand()*78,rand()*.94,'#ffeac23b')}
 function fir(x,y,H,c){
  const skip=x< -50||x>W+50;
  if(!skip){ctx.strokeStyle=c;ctx.lineWidth=Math.max(.72,H*.013);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y-H)}
  for(let j=0;j<47;j++){
   const u=rand()*.89,dy=y-H+H*u,l=H*(.014+.173*u)*(.4+rand()*.7)*(rand()<.5?-1:1);
   const drop=H*.05+rand()*.24*Math.abs(l);
   if(!skip){ctx.moveTo(x,dy);ctx.lineTo(x+l,dy+drop)}
   for(let a=1;a<5;a++){
    const end=dy+drop*a/5+H*(.019+rand()*.06);
    if(!skip&&H>42){ctx.moveTo(x+l*a/5,dy+drop*a/5);ctx.lineTo(x+l*(a*.20+.1),end)}
   }
  }
  if(!skip)ctx.stroke();
 }
 for(let j=0;j<5;j++){
  const col=['#8eaa8d','#628f7d','#427469','#235555','#143e40'][j];
  for(let x=-20;x<W+30;x+=2+rand()*(3+j*1.6)){
   let k=Math.abs(x-x0)/280,y=252+14*j-Math.min(k,1.3)*48+9*Math.sin(.028*x+j);
   let H=10+(12+7*j)*rand()+18*Math.min(k,2)*rand();
   if(j>2)H+=Math.min(1,k)*rand()*95;
   line(x,y,x,355,col,15);
   fir(x,y,H,col);
  }
 }
 const water=ctx.createLinearGradient(0,296,0,435);
 water.addColorStop(0,'#477369');water.addColorStop(1,'#092930');ctx.fillStyle=water;ctx.fillRect(0,305,W,145);
 for(let i=0;i<2000;i++){
   let y=306+rand()*120,x=x0+(rand()-.5)*510;
   const l=rand()*(8+(y-306)*.16);
   let color=Math.abs(x-x0)<(13+(y-305)*.63)*rand()?'#f3d58c9e':(rand()<.5?'#8ec7ba42':'#07363e9e');
   line(x,y,x+l,y,color,.25+rand()*1.3)
 }
 function leaf(x,y,angle,len,b,c){
  ctx.save();ctx.translate(x,y);ctx.rotate(angle);
  ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(len*.55,-b,len,0);ctx.quadraticCurveTo(len*.4,b*.85,0,0);ctx.fillStyle=c;ctx.fill();ctx.restore()
 }
 function frond(x,y,length,angle,c){
  let a=angle,px=x,py=y;
  for(let i=0;i<18;i++){
   a+=.044;const l=length/18,tx=px+Math.cos(a)*l,ty=py+Math.sin(a)*l;
   line(px,py,tx,ty,c,1-i/19);
   for(let side of [-1,1])leaf(px,py,a+side*(1.32-i*.04),l*(.3+3*Math.sin(.5+i*.146)),l*.86,c);
   px=tx;py=ty
  }
 }
 function moss(x,y,len){
  for(let i=0;i<len;i+=2){let p=x+Math.sin(i*.09)*1.9;oval(p,y+i,rand()*2+.4,2.7,'#123838de');if(rand()<.45)leaf(p,y+i,rand()*2.4,3+rand()*9,2,'#24534b')}
 }
 function bough(x,y,a,L,b,depth){
  let p=x,q=y;
  for(let i=0;i<8;i++){
   a+=(rand()-.5)*.21;let u=p+Math.cos(a)*L/8,v=q+Math.sin(a)*L/8;
   line(p,q,u,v,'#092829',b*(1-i*.072));line(p,q+1,u,v+1,'#1b494138',b*.32);
   if(i>1&&depth>0&&i%3===1)bough(p,q,a+(rand()<.5?1:-1)*(.45+rand()*.63),L*.51,b*.45,depth-1);
   if(depth<=1){
    for(let j=0;j<10;j++){
     const lx=u+(rand()-.5)*44,ly=v+(rand()-.5)*22;
     leaf(lx,ly,a+rand()*3,6+rand()*15,2+rand()*4,['#0b2b2b','#103535','#154543','#0e3231'][j%4])
    }
    if(rand()<.08)moss(p,q,rand()*97+12);
   }
   p=u;q=v;
  }
 }
 ctx.lineCap='round';
 for(let side of [-1,1]){
  const factor=w<=550?.54:1;
  const x=x0+side*Math.min((side>0?(W-x0)*.83:x0*.44),290)*factor+ (w<=550?side*43:0);
  for(let i=0;i<8;i++){
   let dx=x+side*(rand()*240-32),y=355-rand()*30;
   fir(dx,y,118+rand()*210,i%2?'#0b3434':'#102d2f')
  }
  bough(x+side*69,409,-Math.PI*.5-side*.19,465,45,3);
  bough(x,86,-Math.PI*.5-side*.82,154*factor,15,3);
  for(let j=0;j<2;j++){
   let dist=Math.min(255*factor,Math.abs(x-x0));
   for(let a=15;a<Math.max(W-x0,x0)+40;a+=3){
    let y=321+j*37+Math.exp(-a/88)*56+Math.sin(a/32)*8+rand()*6;
    if(a<dist*(.26+j*.17))continue;
    const dx=x0+side*a;
    y+=90*Math.exp(-(a-dist*(.26+j*.17))*.042);
    line(dx,y,dx,463,j?'#071d1e':'#0c302e',6);
    for(let k=0;k<5;k++)leaf(dx,y,rand()*3-3,3+rand()*24,rand()*5,j?'#102e29':'#1c4941');
    if(rand()<.18)frond(dx,y+1,25+rand()*54,-2.7+rand()*1.45,j?'#1e5547':'#276057')
   }
  }
 }
 function mushroom(x,y,h,angle){
  ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(h/100,h/100);
  const cap=ctx.createLinearGradient(0,-100,0,-66);
  cap.addColorStop(0,'#174948');cap.addColorStop(.68,'#318c82');cap.addColorStop(1,'#acf6bd');
  ctx.fillStyle='#123c36';ctx.strokeStyle='#8ad2a6';ctx.lineWidth=.78;
  ctx.beginPath();ctx.moveTo(-8,0);ctx.bezierCurveTo(5,-35,-8,-44,-3,-71);ctx.lineTo(4,-71);ctx.bezierCurveTo(-3,-41,19,-20,10,0);ctx.fill();ctx.stroke();
  ctx.fillStyle=cap;ctx.beginPath();ctx.moveTo(-45,-69);ctx.bezierCurveTo(-33,-86,-10,-104,6,-101);ctx.bezierCurveTo(22,-98,32,-81,45,-69);ctx.bezierCurveTo(29,-60,-18,-60,-45,-69);ctx.fill();ctx.stroke();
  for(let i=0;i<64;i++){let a=rand()*2*Math.PI,l=rand()*22;oval(Math.sin(a)*l,-89+Math.cos(a)*l*.45,rand()*1.25,.66,'#bcffd8ab')}
  oval(0,-68,44,5,'#25675b');
  for(let i=-42;i<=42;i+=2)line(i,-68-4*(1-i*i/1800),i*.44,-62,'#b3efae',.6)
  oval(0,-70,69,65,haze(0,-70,68,[[0,'#e2ffa665'],[1,'#a2f6b100']]));
  ctx.restore()
 }
 const m=w<=550?.52:1;
 for(const [x,y,l,a] of [[173,382,105,.22],[210,381,71,.38],[144,390,63,-.3],[117,385,36,-.42],[-203,385,61,-.2],[-168,387,38,.22]])mushroom(x0+x*m,y,l*m,a);
 for(let j=0;j<68;j++){
  const x=x0+(rand()<.5?-1:1)*(90*m+rand()*W*.36);
  frond(x,409+rand()*36,47+rand()*48,-3+rand()*2.2,['#0c2724','#133e34','#0a2827'][j%3]);
 }
 const shade=ctx.createLinearGradient(0,0,x0,0);
 shade.addColorStop(0,'#071b1cf0');shade.addColorStop(.44,'#071b1cd9');shade.addColorStop(.72,'#071b1c80');shade.addColorStop(1,'#071b1c00');fill(shade);
 const edge=ctx.createLinearGradient(0,0,0,450);
 for(const [a,c] of [[0,'#041718ed'],[.25,'#051d1d00'],[.67,'#071b1c00'],[.9,'#071b1c91'],[1,'#071b1c']])edge.addColorStop(a,c);
 fill(edge);
 for(let i=0;i<105;i++){
   const x=x0+(rand()-.5)*W*.76,y=74+rand()*332,l=.28+rand()*1.54;
   if(Math.hypot(x-x0,y-y0)<r+8||x<x0*.62)continue;
   oval(x,y,9*l,9*l,haze(x,y,l*9,[[0,'#ffce7399'],[1,'#ffd37700']]));
   oval(x,y,l,l,'#fff1b0')
 }
}
let pending;
new ResizeObserver(()=>{
 if(!pending)grove();
 clearTimeout(pending);
 pending=setTimeout(()=>{if(Math.abs(canvas.width-canvas.clientWidth*Math.min(devicePixelRatio||1,2))>1)grove();pending=null},180);
}).observe(canvas);

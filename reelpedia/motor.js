// Arma la línea de tiempo y dibuja cada cuadro. Mismo código para la vista previa y para el video final.
import{W,H,lz,cl,mez,paso,sal3,sal5,inOut,rebota,rgba,lum,contraste,azar}from'./base.js';
import{resuelve}from'./plantillas.js';import{filtro,efecto,transicion}from'./efectos.js';
import{T,bloque,acomoda,familia,conCaja}from'./textos.js';
export{W,H,lz,contraste};
export const RITMOS={corto:.5,normal:1,largo:1.5};
/* ---- línea de tiempo ---- */
export function linea(clips,cfg,bpm){
 const E=resuelve(cfg),b=60/bpm;let base=Math.max(E.beats*RITMOS[cfg.ritmo],2)*b;while(base<1.1)base+=b;while(base>5.2&&base>2*b)base/=2;const R=x=>Math.max(1,Math.round(x/b))*b;
 const abre=!!(cfg.entrada&&(cfg.logo||cfg.marca)&&!clips[0]?.demo),arma=(base,clips)=>{const seg=[];let t=0,i=0;
 const largo=c=>{let d=base;if(c.tipo==='video'){const u=c.fin-c.ini;d=Math.max(b,Math.min(R(u),R(Math.max(base*4,8))));if(d>u)d=Math.max(b,Math.floor(u/b)*b)}return d};
 const mete=(tipo,cs,d,mas={})=>{seg.push({tipo,cs,t0:t,t1:t+d,k:seg.length-(abre?1:0),...mas});t+=d};
 if(abre)mete('cierre',[],Math.ceil(1.7/b)*b,{abre:true});const ini=t;
 while(i<clips.length){const q=clips.length-i;
  if(E.lay==='par'&&q>1){mete('par',[clips[i],clips[i+1]],R(Math.max(base*2,3.6)));i+=2;continue}
  if((E.lay==='collage'||E.lay==='catalogo')&&q>1&&!(E.lay==='catalogo'&&!i&&cfg.titulo)){const n=E.lay==='catalogo'?Math.min(2,q):q===4||q===2?2:seg.length%2&&q>4&&q!==5?4:3;mete('grupo',clips.slice(i,i+n),R(Math.max(base*1.4,n*b*.5+1.7)));i+=n;continue}
  const c=clips[i];let d=largo(c);if(!i&&(cfg.titulo||cfg.sub)&&c.tipo==='foto')d=Math.max(d,Math.ceil(2.6/b)*b);
  mete('uno',[c],d,E.lay==='polaroid'?{prev:clips.slice(Math.max(0,i-3),i)}:{});i++}
 return{seg,t,ini}};
 /* si la voz dura más que las fotos, primero las alarga y luego las repite */
 const pide=Math.max(cfg.vozDur?cfg.vozDur+.6:0,cfg.minDur||0);let A=arma(base,clips),l=clips;while(clips.length&&A.t-A.ini<pide&&base+b<=(cfg.vozDur?4.2:3))A=arma(base+=b,l);while(clips.length&&A.t-A.ini<pide&&l.length<80)A=arma(base,l=[...l,...clips]);
 const{seg}=A;let t=A.t;const mete=(tipo,cs,d)=>{seg.push({tipo,cs,t0:t,t1:t+d,k:seg.length});t+=d};
 let fin=null;if(cfg.cierre&&(cfg.logo||cfg.marca||cfg.contacto)){fin=t;mete('cierre',[],Math.ceil(3.1/b)*b)}
 return{seg,s0:seg.find(s=>s.tipo!=='cierre')||seg[0],v0:A.ini+.2,dur:t,b,fin,tr:Math.min(E.tr,b*1.4)}}
/* en qué momentos se ve cada clip */
export function tramos(L){const o=[];L.seg.forEach((s,i)=>{const a=s.t0-(i?L.tr/2:0),z=s.t1+(i<L.seg.length-1?L.tr/2:0);for(const c of s.cs)o.push({c,s,a,z})});return o}
export function tiempoVideo(c,s,t,vel){let u=t-s.t0;if(vel){const P=vel*4;u+=.62*P/(2*Math.PI)*Math.sin(2*Math.PI*u/P)}return cl(c.ini+u,c.ini,Math.max(c.ini,c.fin-.04))}
/* ---- preparación de fotos ---- */
export function desenfoque(src,n=28){const w=src.videoWidth||src.width,h=src.videoHeight||src.height;let a=lz(n,n*h/w),g=a.getContext('2d');g.imageSmoothingQuality='high';
 let m=lz(w>400?w/4:w,h>400?h/4:h);m.getContext('2d').drawImage(src,0,0,m.width,m.height);while(m.width>n*2){const k=lz(m.width/2,m.height/2);k.getContext('2d').drawImage(m,0,0,k.width,k.height);m=k}
 g.drawImage(m,0,0,a.width,a.height);for(const f of[2,2,2]){const c=lz(a.width*f,a.height*f),q=c.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(a,0,0,c.width,c.height);a=c}return a}
/* rellena lo que queda detrás de la pieza, para poder moverla aparte */
export function capas(img,mask,pieza){
 const k=Math.min(1,1400/Math.max(img.width,img.height)),w=Math.round(img.width*k),h=Math.round(img.height*k),r=Math.max(w,h)/70;
 const m=lz(w,h),q=m.getContext('2d');for(let i=0;i<16;i++)q.drawImage(mask,Math.cos(i*Math.PI/8)*r,Math.sin(i*Math.PI/8)*r,w,h);q.drawImage(mask,0,0,w,h);
 const hueco=lz(w,h),g=hueco.getContext('2d');g.drawImage(img,0,0,w,h);g.globalCompositeOperation='destination-out';g.drawImage(m,0,0);g.drawImage(m,0,0);
 const niv=[hueco];while(Math.max(niv.at(-1).width,niv.at(-1).height)>3){const u=niv.at(-1),c=lz(u.width/2,u.height/2),x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(u,0,0,c.width,c.height);niv.push(c)}
 let a=niv.pop();{const c=lz(a.width,a.height),x=c.getContext('2d');for(let i=0;i<12;i++)x.drawImage(a,0,0);a=c}
 while(niv.length){const u=niv.pop(),c=lz(u.width,u.height),x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(a,0,0,c.width,c.height);x.drawImage(u,0,0);a=c}
 const p=lz(w,h);p.getContext('2d').drawImage(pieza,0,0,w,h);return{fondo:a,pieza:p}}
/* logo: quita un fondo liso y mide si es claro u oscuro */
export function prepararLogo(img){
 const k=Math.min(1,900/Math.max(img.width,img.height)),c=lz(img.width*k,img.height*k),g=c.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';g.drawImage(img,0,0,c.width,c.height);
 const w=c.width,h=c.height,I=g.getImageData(0,0,w,h),d=I.data,px=(x,y)=>(y*w+x)*4,E=[px(1,1),px(w-2,1),px(1,h-2),px(w-2,h-2)],dif=(i,j)=>Math.max(Math.abs(d[i]-d[j]),Math.abs(d[i+1]-d[j+1]),Math.abs(d[i+2]-d[j+2]));
 if(E.every(i=>d[i+3]>245)&&E.every(i=>dif(i,E[0])<16)){
  const R=[d[E[0]],d[E[0]+1],d[E[0]+2]],v=new Uint8Array(w*h),pila=[];const D=p=>Math.max(Math.abs(d[p*4]-R[0]),Math.abs(d[p*4+1]-R[1]),Math.abs(d[p*4+2]-R[2]));
  for(let x=0;x<w;x++)pila.push(x,(h-1)*w+x);for(let y=0;y<h;y++)pila.push(y*w,y*w+w-1);
  while(pila.length){const p=pila.pop();if(v[p])continue;const e=D(p);if(e>70)continue;v[p]=1;d[p*4+3]=e<22?0:Math.min(d[p*4+3],(e-22)/48*255);if(e>=22)continue;const x=p%w;if(x)pila.push(p-1);if(x<w-1)pila.push(p+1);if(p>=w)pila.push(p-w);if(p<w*(h-1))pila.push(p+w)}
  g.putImageData(I,0,0)}
 let x0=w,y0=h,x1=0,y1=0,s=0,n=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=px(x,y);if(d[i+3]>30){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);s+=.3*d[i]+.59*d[i+1]+.11*d[i+2];n++}}
 if(!n)return null;const o=lz(x1-x0+1,y1-y0+1);o.getContext('2d').drawImage(c,-x0,-y0);o.claro=s/n>135;return o}

/* ---- movimiento de cámara ---- */
function camara(m,q,k,t,s,b,vid){const d=[[1,0],[-1,.4],[0,-1],[.6,.7]][k%4],u=k%2?1-q:q,f=((t-s.t0)/b)%1;
 if(m==='quieto')return{z:1.02,x:0,y:0,r:0};
 if(m==='acerca')return{z:1+.26*(vid?q*.4:q),x:d[0]*10*(q-.5),y:0,r:0};
 if(m==='vaiven')return{z:1.09+.03*q,x:Math.sin(t*1.7+k)*13+Math.sin(t*4.1)*3,y:Math.cos(t*1.3+k)*13,r:Math.sin(t*1.1+k)*.012};
 const golpe=t>s.t0+b*.5?Math.exp(-f*6):0;
 if(m==='golpe')return{z:(1+.11*(k%2?1-sal3(q):sal3(q))*(vid?0:1))*(1+.03*golpe),x:vid?0:d[0]*36*(u-.5),y:vid?0:d[1]*36*(u-.5),r:0};
 if(m==='velocidad'){const P=b*2,h=((t-s.t0)%P)/P,n=Math.floor((t-s.t0)/P);const e=n%2?1-sal5(h):sal5(h);return{z:1.02+.24*e,x:0,y:0,r:(n%2?-1:1)*.018*Math.exp(-h*7)}}
 return{z:vid?1:1+.12*u,x:vid?0:d[0]*52*(q-.5),y:vid?0:d[1]*52*(q-.5),r:0}}
export class Motor{
 constructor(ancho=W){this.e=ancho/W;this.w=ancho;this.h=Math.round(H*this.e);for(const k of'ABCDE')this[k]=lz(this.w,this.h)}
 ctx(c){const g=c.getContext('2d');g.setTransform(this.e,0,0,this.e,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.shadowColor='transparent';g.shadowBlur=0;g.imageSmoothingEnabled=true;g.imageSmoothingQuality=this.w<200?'low':'high';return g}
 /* una foto o cuadro de video dentro de un rectángulo */
 toma(g,c,R,q,s,k,D,mov,libre=true){
  const src=D.cuadro(c,s)||c.mini;g.save();g.beginPath();if(R.r)g.roundRect(R.x,R.y,R.w,R.h,R.r);else g.rect(R.x,R.y,R.w,R.h);g.clip();g.fillStyle='#0a1522';g.fillRect(R.x,R.y,R.w,R.h);
  const iw=src?.videoWidth||src?.width,ih=src?.videoHeight||src?.height;if(!iw){g.restore();return}
  const m=camara(mov,q,k,this.t,s,D.L.b,c.tipo==='video'),cx=R.x+R.w/2,cy=R.y+R.h/2,esc=Math.min(R.w/W,R.h/H)*.5+.5;
  if(c.modo==='completa'&&libre&&c.borroso){const bg=c.borroso,z=Math.max(R.w/bg.width,R.h/bg.height)*1.18;g.drawImage(bg,cx-bg.width*z/2+m.x*.5,cy-bg.height*z/2,bg.width*z,bg.height*z);g.fillStyle='rgba(10,11,15,.34)';g.fillRect(R.x,R.y,R.w,R.h);
   const e=Math.min(R.w*.92/iw,R.h*.74/ih)*(1+(m.z-1)*.55),w=iw*e,h=ih*e,x=cx-w/2,y=cy-h/2-40;g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=60*this.e;g.shadowOffsetY=24*this.e;g.fillStyle='#000';g.fillRect(x+2,y+2,w-4,h-4);g.restore();
   if(c.capas&&D.cfg.fx3d){g.beginPath();g.rect(x,y,w,h);g.clip();this.doble(g,c,x,y,w,h,q,k)}else g.drawImage(src,x,y,w,h);g.restore();return}
  const z=Math.max(R.w/iw,R.h/ih)*m.z,w=iw*z,h=ih*z,fx=c.foco?.x??.5,fy=c.foco?.y??.5;if(m.r){g.translate(cx,cy);g.rotate(m.r);g.translate(-cx,-cy)}
  const mg=Math.abs(m.r)*R.h*.55;let x=cl(cx-w*fx+m.x*esc,R.x+R.w-w+mg,R.x-mg),y=cl(cy-h*fy+m.y*esc,R.y+R.h-h+mg*.5,R.y-mg*.5);if(w<R.w+mg*2)x=cx-w/2;if(h<R.h+mg)y=cy-h/2;
  if(c.capas&&D.cfg.fx3d)this.doble(g,c,x,y,w,h,q,k);else g.drawImage(src,x,y,w,h);g.restore()}
 doble(g,c,x,y,w,h,q,k){const dir=[[1,0],[-1,.4],[0,-1],[.6,.7]][k%4],u=k%2?1-q:q,m=c.marco,cx=x+w*(m.x+m.w/2),cy=y+h*(m.y+m.h),zf=1.035-.03*u,zp=1+.13*u,d=(q-.5)*46;
  const bw=w*(zf+.03),bh=h*(zf+.03);g.drawImage(c.capas.fondo,x-(bw-w)/2-dir[0]*d*.5,y-(bh-h)/2-dir[1]*d*.25,bw,bh);g.drawImage(c.capas.pieza,cx-(cx-x)*zp+dir[0]*d,cy-(cy-y)*zp,w*zp,h*zp)}
 fondo(g,c,vel='rgba(10,21,34,.45)'){const b=c?.borroso;g.fillStyle='#0a1522';g.fillRect(0,0,W,H);if(b){const z=Math.max(W/b.width,H/b.height)*1.15;g.drawImage(b,(W-b.width*z)/2,(H-b.height*z)/2,b.width*z,b.height*z);g.fillStyle=vel;g.fillRect(0,0,W,H)}}
 escena(g,s,t,L,D){
  const E=D.E,q=paso(s.t0-L.tr/2,s.t1+L.tr/2,t),u=t-s.t0,LL={x:0,y:0,w:W,h:H};if(s.tipo==='cierre')return this.cierre(g,s.abre?u*1.35:u,s.abre?{...D,cfg:{...D.cfg,contacto:''}}:D,L);
  const c=s.cs[0];
  if(s.tipo==='par'){const x=u/(s.t1-s.t0),v=x<.3?0:x<.62?inOut(paso(.3,.62,x)):1,ida=v*(W+30)-15;this.toma(g,s.cs[0],LL,q,s,s.k,D,'suave');if(v>0){g.save();g.beginPath();g.rect(0,0,ida,H);g.clip();this.toma(g,s.cs[1],LL,q,s,s.k,D,'suave');g.restore()}filtro(g,E.fil,D.cfg.color);
   if(v>0&&v<1){g.fillStyle='#fff';g.fillRect(ida-4,0,8,H);g.beginPath();g.arc(ida,H*.5,46,0,7);g.fill();g.fillStyle='#14151a';for(const d of[-1,1]){g.beginPath();g.moveTo(ida+d*28,H*.5);g.lineTo(ida+d*11,H*.5-15);g.lineTo(ida+d*11,H*.5+15);g.fill()}}
   this.pastilla(g,'Antes',paso(.02,.1,x)*(1-paso(.3,.4,x)),'#fff','#0a1522');this.pastilla(g,'Después',paso(.5,.6,x),D.cfg.color,contraste(D.cfg.color))}
  else if(s.tipo==='grupo'){const cat=E.lay==='catalogo',n=s.cs.length,G=14;g.fillStyle=cat?'#f4f2ee':'#0a1522';g.fillRect(0,0,W,H);
   const RR=cat?[{x:60,y:170,w:960,h:720,r:28},{x:60,y:930,w:960,h:720,r:28}].slice(0,n):n===2?[{x:0,y:0,w:W,h:H/2-G/2},{x:0,y:H/2+G/2,w:W,h:H/2-G/2}]:n===3?(s.k%2?[{x:0,y:0,w:W*.56-G/2,h:H},{x:W*.56+G/2,y:0,w:W*.44-G/2,h:H*.5-G/2},{x:W*.56+G/2,y:H*.5+G/2,w:W*.44-G/2,h:H*.5-G/2}]:[{x:0,y:0,w:W,h:H*.54-G/2},{x:0,y:H*.54+G/2,w:W/2-G/2,h:H*.46-G/2},{x:W/2+G/2,y:H*.54+G/2,w:W/2-G/2,h:H*.46-G/2}]):[{x:0,y:0,w:W*.5-G/2,h:H*.56-G/2},{x:W*.5+G/2,y:0,w:W*.5-G/2,h:H*.44-G/2},{x:0,y:H*.56+G/2,w:W*.5-G/2,h:H*.44-G/2},{x:W*.5+G/2,y:H*.44+G/2,w:W*.5-G/2,h:H*.56-G/2}];
   RR.forEach((R,i)=>{const a=i*Math.min(L.b*.5,.3),p=sal5(paso(a-.1,a+.42,u)),d=[[0,-1],[-1,0],[1,0],[0,1]][n===2?(i?3:0):i%4];if(p<=0&&i)return;const z={...R,x:R.x+d[0]*(1-p)*W*(i||cat?1:.0),y:R.y+d[1]*(1-p)*H*(i||cat?.6:0)};if(cat){g.save();g.shadowColor='rgba(20,30,45,.28)';g.shadowBlur=36*this.e;g.shadowOffsetY=14*this.e;g.fillStyle='#fff';g.beginPath();g.roundRect(z.x,z.y,z.w,z.h,28);g.fill();g.restore()}
    this.toma(g,s.cs[i],z,q,s,s.k+i,D,E.mov,false);if(cat&&s.cs[i].texto){const f=acomoda(g,s.cs[i].texto,'700 #px Bricolage',54,36,780,1);g.font=`700 ${f.s}px Bricolage`;const w=g.measureText(f.o[0]).width;g.fillStyle=i%2?'#0a1522':D.cfg.color;g.beginPath();g.roundRect(z.x+28,z.y+z.h-118,w+64,90,45);g.fill();g.fillStyle=i%2?'#fff':contraste(D.cfg.color);g.textBaseline='middle';g.fillText(f.o[0],z.x+60,z.y+z.h-71);g.textBaseline='alphabetic'}});filtro(g,E.fil,D.cfg.color)}
  else if(E.lay==='marco'){this.fondo(g,c,'rgba(244,242,238,.72)');const p=sal5(paso(-.1,.6,u)),R={x:100,y:250+(s.k?(1-p)*60:0),w:880,h:1150,r:40};g.save();g.shadowColor='rgba(10,20,34,.42)';g.shadowBlur=70*this.e;g.shadowOffsetY=30*this.e;g.fillStyle='#fff';g.beginPath();g.roundRect(R.x,R.y,R.w,R.h,40);g.fill();g.restore();this.toma(g,c,R,q,s,s.k,D,E.mov,false);filtro(g,E.fil,D.cfg.color)}
  else if(E.lay==='revista'){g.fillStyle='#f6f1e8';g.fillRect(0,0,W,H);const A=s.k%2;this.toma(g,c,A?{x:70,y:170,w:940,h:1010}:{x:0,y:0,w:W,h:1180},q,s,s.k,D,E.mov,false);filtro(g,E.fil,D.cfg.color);g.fillStyle=D.cfg.color;g.fillRect(80,1240,150*sal5(paso(.1,.9,u)),8)}
  else if(E.lay==='cinta'){g.fillStyle='#0b0908';g.fillRect(0,0,W,H);const jy=Math.sin(t*23)*3,R={x:126,y:214+jy,w:828,h:1400,r:18};this.toma(g,c,R,q,s,s.k,D,E.mov,false);for(const y of[-1238,1662]){g.save();g.beginPath();g.roundRect(126,y+jy,828,1400,18);g.clip();if(c.borroso){const b=c.borroso,z=Math.max(828/b.width,1400/b.height);g.globalAlpha=.55;g.drawImage(b,126,y+jy,b.width*z,b.height*z)}g.restore()}filtro(g,E.fil,D.cfg.color);g.fillStyle='#efe3cf';for(let y=-60;y<H+60;y+=128)for(const x of[34,W-86]){g.beginPath();g.roundRect(x,y+jy,52,74,14);g.fill()}}
  else if(E.lay==='polaroid'){const base=D.primero;this.fondo(g,base,'rgba(236,224,205,.8)');filtro(g,E.fil,D.cfg.color);
   const carta=(c,n,p,act)=>{const r=(azar(n*5+2)-.5)*.2,z=act?mez(1.55,1,sal5(p)):1,X=W/2+(azar(n*3)-.5)*90,Y=1000+(azar(n*7)-.5)*100+(act?0:-10);g.save();g.globalAlpha=act?cl(p*4):1;g.translate(X,Y);g.rotate(r+(act?(1-sal5(p))*.25:0));g.scale(z,z);g.save();g.shadowColor='rgba(40,25,10,.45)';g.shadowBlur=(act?46+60*(1-p):34)*this.e;g.shadowOffsetY=(act?20+50*(1-p):14)*this.e;g.fillStyle='#fdfcf8';g.fillRect(-430,-540,860,1080);g.restore();this.toma(g,c,{x:-385,y:-495,w:770,h:830},act?q:1,s,n,D,act?'suave':'quieto',false);g.save();g.beginPath();g.rect(-385,-495,770,830);g.clip();g.translate(-W/2,-H/2);filtro(g,'suave','#fff');g.restore();
    if(c.texto){const f=acomoda(g,c.texto,'400 #px "Permanent Marker"',70,40,760,1);g.font=`400 ${f.s}px "Permanent Marker"`;g.textAlign='center';g.fillStyle='#2a2f3a';g.fillText(f.o[0],0,460);g.textAlign='left'}g.restore()};
   s.prev.forEach((c,i)=>carta(c,s.k-s.prev.length+i,1,false));carta(c,s.k,s.k?paso(0,.42,u):1,true)}
  else{this.toma(g,c,LL,q,s,s.k,D,E.mov);filtro(g,E.fil,D.cfg.color)}
  this.letras(g,s,t,L,D)}
 letras(g,s,t,L,D){
  const c=D.cfg,E=D.E,S=T[E.tx],u=t-s.t0,dur=s.t1-s.t0,lay=E.lay,rev=lay==='revista',pol=lay==='polaroid',hay=s.k===0&&(c.titulo||c.sub);
  const oscura=rev||lay==='marco',tinta=oscura?'#14202e':'#fff';
  if(hay){const out=s.tipo==='par'?1-paso(.27,.34,u/dur):1-paso(dur-.3,dur-.05,u);if(out<=0)return;const al=S.al==='c'||pol,arr=pol;
   if(!oscura&&!pol&&!conCaja(E.tx)){g.save();g.globalAlpha=out;const a=g.createLinearGradient(0,H*.36,0,H*.86);a.addColorStop(0,'rgba(6,12,20,0)');a.addColorStop(.5,'rgba(6,12,20,.6)');a.addColorStop(1,'rgba(6,12,20,.72)');g.fillStyle=a;g.fillRect(0,H*.36,W,H*.64);g.restore()}
   const X=rev?80:90,A=al?920:rev?900:860;let y=rev?1660:lay==='marco'?1640:1530;
   if(arr){let yy=S.pt==='cinta'?190:170;c.titulo&&bloque(g,this,c.titulo,{...S,al:'c',giro:0,s:[118,48]},{x:X,y:yy,ancho:900,filas:1,u,color:c.color,tinta:'#2a2f3a',b:L.b,out,arriba:true});return}
   if(c.sub){const sf=E.tx==='maquina'?'400 #px VT323':E.tx==='manuscrita'?'400 #px "Permanent Marker"':'600 #px Bricolage',f=acomoda(g,c.sub,sf,E.tx==='maquina'?68:rev?44:48,34,A,2),p=sal3(paso(.5,1.05,u));g.save();g.font=sf.replace('#',f.s);g.globalAlpha=out*p;g.textAlign=al?'center':'left';g.fillStyle=tinta;if(!oscura){g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=16*this.e}f.o.forEach((l,i)=>g.fillText(l,al?W/2:X,y+(i-f.o.length+1)*f.s*1.3+(1-p)*24));g.restore();y-=f.o.length*f.s*1.3+(S.pt==='cinta'?58:S.pt==='ultima'?52:34)}
   if(S.raya&&!rev){const r=sal5(paso(.5,1.5,u));g.save();g.globalAlpha=out;g.fillStyle=c.color;g.fillRect(X,y-6,250*r,4);g.restore();y-=48}
   if(c.titulo)bloque(g,this,c.titulo,S,{x:X,y,ancho:A,filas:3,u,color:c.color,tinta,b:L.b,out});return}
  if(s.tipo==='grupo'&&lay==='catalogo'||pol||c.subs)return;let tx=s.cs[0].texto,u2=u,fin=dur-u;
  if(s.tipo==='par'){const m=dur*.46;if(u>=m){tx=s.cs[1].texto;u2=u-m}else fin=m-u}else if(s.tipo==='grupo')tx=s.cs.map(c=>c.texto).find(Boolean);
  if(!tx)return;const G=S.leg,out=1-paso(0,.25,.3-fin);
  if(!oscura&&!G.pt?.startsWith('caja')&&!conCaja(E.tx)&&G.pt!=='turno'){const a=g.createLinearGradient(0,H*.58,0,H*.9);a.addColorStop(0,'rgba(6,12,20,0)');a.addColorStop(1,'rgba(6,12,20,.62)');g.fillStyle=a;g.fillRect(0,H*.58,W,H*.42)}
  bloque(g,this,tx,G,{x:rev?80:100,y:rev?1440:lay==='marco'?1560:1500,ancho:860,filas:2,u:u2,color:c.color,tinta,b:L.b,out})}
 pastilla(g,tx,p,fondo,tinta){if(p<=0)return;g.save();g.font='700 58px Bricolage';const w=g.measureText(tx).width+72,q=sal5(p),x=(W-w)/2,y=250;g.globalAlpha*=cl(p*2);g.translate(0,(1-q)*-40);g.fillStyle=fondo;g.beginPath();g.roundRect(x,y,w,100,50);g.fill();g.fillStyle=tinta;g.textAlign='center';g.textBaseline='middle';g.fillText(tx,W/2,y+53);g.restore()}
 /* cierre con el logo animado */
 cierre(g,u,D,L){
  const c=D.cfg,E=D.E,lo=c.logo,osc=lo&&!lo.claro,tinta=osc?'#14151a':'#fff',f0=osc?'#f5f4f1':'#0a1522',modo=['bloque','contorno','karaoke','cromo','neon','cinta'].includes(E.tx)?'golpe':['elegante','revista'].includes(E.tx)?'luz':'facetas';g.save();g.fillStyle=f0;g.fillRect(0,0,W,H);
  if(D.ultimo){const b=D.ultimo,s=Math.max(W/b.width,H/b.height)*(1.2+u*.03);g.globalAlpha=osc?.2:.42;g.drawImage(b,(W-b.width*s)/2,(H-b.height*s)/2,b.width*s,b.height*s);g.globalAlpha=1}
  const v=g.createRadialGradient(W/2,H*.44,60,W/2,H*.44,1050);v.addColorStop(0,rgba(osc?'#ffffff':c.color,osc?.7:.2));v.addColorStop(1,rgba(f0,osc?.5:.75));g.fillStyle=v;g.fillRect(0,0,W,H);
  let y=H*.44;const hayT=c.marca||c.contacto;
  if(lo){const e=Math.min(700/lo.width,(hayT?480:620)/lo.height),w=lo.width*e,h=lo.height*e,cx=W/2,cy=y-(hayT?60:0);
   if(modo==='golpe'){const p=paso(0,.32,u),z=mez(2.4,1,rebota(p))*(1+.03*Math.exp(-((u/L.b)%1)*6));for(let i=0;i<2;i++){const r=paso(.12+i*.12,1+i*.12,u);if(r>0&&r<1){g.strokeStyle=rgba(c.color,1-r);g.lineWidth=18*(1-r)+1;g.beginPath();g.arc(cx,cy,mez(120,900,sal3(r)),0,7);g.stroke()}}
    const n=5;g.save();g.translate(cx,cy);g.scale(z,z);g.globalAlpha=cl(p*4);if(u>.3&&u<.62){for(let i=0;i<n;i++){const d=Math.sin(u*97+i*2.3)*26*(1-paso(.3,.62,u));g.drawImage(lo,0,lo.height*i/n,lo.width,lo.height/n,-w/2+d,-h/2+h*i/n,w,h/n+1)}}else g.drawImage(lo,-w/2,-h/2,w,h);g.restore();this.brillo(g,lo,cx-w/2,cy-h/2,w,h,paso(.9,1.6,u))}
   else if(modo==='facetas'){const n=7;for(let i=0;i<n;i++){const p=sal5(paso(.05+i*.07,.75+i*.07,u));if(p<=0)continue;const a=cx-w/2+(w+h*.4)*i/n-h*.4,b=(w+h*.4)/n+1.5;g.save();g.globalAlpha=cl(p*2);g.translate((i%2?1:-1)*(1-p)*120,(i%2?-1:1)*(1-p)*520);g.beginPath();g.moveTo(a+h*.4,cy-h/2-2);g.lineTo(a+h*.4+b,cy-h/2-2);g.lineTo(a+b,cy+h/2+2);g.lineTo(a,cy+h/2+2);g.closePath();g.clip();g.drawImage(lo,cx-w/2,cy-h/2,w,h);g.restore()}this.brillo(g,lo,cx-w/2,cy-h/2,w,h,paso(1.3,2,u))}
   else{const p=inOut(paso(.1,1.15,u)),z=mez(1.1,1,sal3(paso(.1,2.4,u))),q=this.ctx(this.C);q.clearRect(0,0,W,H);q.drawImage(lo,cx-w/2,cy-h/2,w,h);if(p<1){q.globalCompositeOperation='destination-in';const a=cx-w/2-160,b=w+640,m=q.createLinearGradient(a+b*p-160,0,a+b*p,40);m.addColorStop(0,'#000');m.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=m;q.fillRect(0,0,W,H)}
    g.save();g.translate(cx,cy);g.scale(z,z);g.translate(-cx,-cy);g.drawImage(this.C,0,0,W,H);if(p>0&&p<1){const lx=cx-w/2-160+(w+640)*p-90,G=g.createRadialGradient(lx,cy,0,lx,cy,h*.8+90);G.addColorStop(0,rgba(osc?c.color:'#ffffff',.42*Math.sin(p*Math.PI)));G.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=G;g.fillRect(lx-h-90,cy-h-90,h*2+180,h*2+180)}g.restore();this.brillo(g,lo,cx-w/2,cy-h/2,w,h,paso(1.25,2.05,u))}
   y=cy+h/2+130}
  g.textAlign='center';const d0=lo?(modo==='golpe'?.45:.95):.15,fu=familia(E.tx);
  if(c.marca){const may=/Anton|Unbounded|VT323/.test(fu),t=may?c.marca.toUpperCase():c.marca,f=acomoda(g,t,fu,lo?88:150,44,880,2);g.font=fu.replace('#',f.s);g.fillStyle=tinta;f.o.forEach((l,i)=>{const p=sal5(paso(d0+i*.12,d0+.7+i*.12,u));g.globalAlpha=p;g.fillText(l,W/2,y+i*f.s*1.12+(1-p)*46)});y+=(f.o.length-1)*f.s*1.12+96}
  if(c.contacto){const f=acomoda(g,c.contacto,'600 #px Bricolage',48,34,860,2);g.font=`600 ${f.s}px Bricolage`;const p=sal5(paso(d0+.35,d0+.95,u)),w=Math.max(...f.o.map(l=>g.measureText(l).width))+90,h=f.o.length*f.s*1.3+48;g.globalAlpha=p;g.translate(0,(1-p)*40);g.fillStyle=c.color;g.beginPath();g.roundRect(W/2-w/2,y-34,w,h,h>130?36:h/2);g.fill();g.fillStyle=contraste(c.color);g.textBaseline='middle';f.o.forEach((l,i)=>g.fillText(l,W/2,y-10+f.s*.67+i*f.s*1.3))}
  g.restore()}
 /* lo que dice la voz, palabra por palabra */
 dice(g,t,L,D,titulo){const v=t-L.v0,G=D.cfg.subs?.find(x=>v>=x.a&&v<x.z);if(!G)return;const col=D.cfg.color,tx=G.p.map(x=>x.w).join(' '),fu='800 #px Bricolage',f=acomoda(g,tx,fu,104,60,900,2),y0=titulo?740:1330,z=mez(.86,1,rebota(paso(0,.16,v-G.a)));g.save();g.font=fu.replace('#',f.s);g.translate(W/2,y0);g.scale(z,z);g.lineJoin='round';g.textAlign='left';let n=0;const sp=g.measureText(' ').width;
  f.o.forEach((l,i)=>{const P=l.split(' ').filter(Boolean),w=g.measureText(l.trim()).width;let x=-w/2;const y=i*f.s*1.14;for(const p of P){const q=G.p[n++],act=q&&v>=q.a&&v<(G.p[n]?.a??G.z);g.strokeStyle='#0a1522';g.lineWidth=f.s*.24;g.strokeText(p,x,y);g.fillStyle=act?(lum(col)<70?'#ffd23c':col):'#fff';g.fillText(p,x,y);x+=g.measureText(p).width+sp}});g.restore()}
 brillo(g,lo,x,y,w,h,p){if(p<=0||p>=1)return;const q=this.ctx(this.D);q.clearRect(0,0,W,H);q.drawImage(lo,x,y,w,h);q.globalCompositeOperation='source-in';const a=x-w*.3+w*1.6*p,G=q.createLinearGradient(a-90,y,a+90,y+70);G.addColorStop(0,'rgba(255,255,255,0)');G.addColorStop(.5,'rgba(255,255,255,.85)');G.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=G;q.fillRect(0,0,W,H);g.drawImage(this.D,0,0,W,H)}
 /* cuadro completo en el tiempo t */
 pinta(lienzo,t,L,D){
  const S=L.seg,g=this.ctx(lienzo);D.E=resuelve(D.cfg);D.L=L;if(!S.length){g.fillStyle='#0a1522';g.fillRect(0,0,W,H);return}
  t=this.t=cl(t,0,L.dur-.001);let i=S.findIndex(s=>t<s.t1);if(i<0)i=S.length-1;let a=i,b=i+1;if(t<S[i].t0+L.tr/2&&i>0){a=i-1;b=i}
  const cc=S[b]?.t0,p=S[b]?paso(cc-L.tr/2,cc+L.tr/2,t):0;let k=D.E.tt[(b-1)%D.E.tt.length];
  if(p<=0||p>=1||!S[b]||k==='corte'){const s=S[k==='corte'&&S[b]?(p<.5?a:b):p>=1?b:a];g.save();this.escena(g,s,t,L,D);g.restore()}
  else{for(const[c,s]of[[this.A,S[a]],[this.B,S[b]]]){const q=this.ctx(c);q.save();this.escena(q,s,t,L,D);q.restore()}this.ctx(lienzo);transicion(k,this,g,p,b,D.cfg.color,t)}
  let corte=-1;for(let j=1;j<S.length;j++){const d=t-S[j].t0;if(d>=0&&d<.2)corte=d}
  const x={b:L.b,corte,color:D.cfg.color,cierre:S[i].tipo==='cierre'};for(const f of D.E.ef){this.ctx(lienzo);efecto(f,this,g,lienzo,t,x)}this.ctx(lienzo);if(D.cfg.subs&&S[i].tipo!=='cierre')this.dice(g,t,L,D,S[i]===L.s0&&!!D.cfg.titulo&&D.E.lay!=='polaroid')}
}

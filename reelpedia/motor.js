// Arma la línea de tiempo y dibuja cada cuadro. Mismo código para la vista previa y para el video final.
export const W=1080,H=1920;
export const lz=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mez=(a,b,p)=>a+(b-a)*p,paso=(a,b,x)=>cl((x-a)/(b-a));
const sal3=p=>1-(1-p)**3,sal5=p=>1-(1-p)**5,inOut=p=>p<.5?4*p**3:1-(-2*p+2)**3/2,rebota=p=>{const c=1.9;return 1+(c+1)*(p-1)**3+c*(p-1)**2};
export const ESTILOS={
 elegante:{n:'Elegante',d:'Cambios suaves y letra fina',musica:'seda',color:'#ff6a00',beats:4,tr:.8},
 dinamico:{n:'Dinámico',d:'Cortes al golpe de la música',musica:'impulso',color:'#ff6a00',beats:4,tr:.3},
 comparar:{n:'Antes y después',d:'Junta tus fotos de dos en dos',musica:'calle',color:'#ff6a00',beats:4,tr:.45}};
export const RITMOS={corto:.5,normal:1,largo:1.5};

/* ---- línea de tiempo ---- */
export function linea(clips,cfg,bpm){
  const E=ESTILOS[cfg.estilo],b=60/bpm,base=Math.max(E.beats*RITMOS[cfg.ritmo],2)*b,seg=[];let t=0,i=0;
  const largo=(c,m=1)=>{let d=base*m;if(c.tipo==='video'){const u=c.fin-c.ini;d=Math.max(b,Math.min(Math.round(u/b)*b,Math.max(base*4,8*b)));if(d>u)d=Math.max(b,Math.floor(u/b)*b)}return d};
  while(i<clips.length){
    const c=clips[i];
    if(cfg.estilo==='comparar'&&i+1<clips.length){const d=Math.max(base*2,6*b,3.4);const q=Math.round(d/b)*b;seg.push({tipo:'par',a:c,b:clips[i+1],t0:t,t1:t+q,k:seg.length});t+=q;i+=2;continue}
    let d=largo(c);if(!seg.length&&(cfg.titulo||cfg.sub)&&c.tipo==='foto')d=Math.max(d,Math.ceil(2.6/b)*b);
    seg.push({tipo:'uno',a:c,t0:t,t1:t+d,k:seg.length});t+=d;i++}
  let fin=null;if(cfg.cierre&&(cfg.logo||cfg.marca||cfg.contacto)){const d=Math.ceil(3.1/b)*b;fin=t;seg.push({tipo:'cierre',t0:t,t1:t+d,k:seg.length});t+=d}
  return{seg,dur:t,b,fin,tr:Math.min(E.tr,b*1.4)}}
/* en qué momentos se ve cada clip, para pedir los cuadros de video */
export function tramos(L){const o=[];L.seg.forEach((s,i)=>{const a=s.t0-(i?L.tr/2:0),z=s.t1+(i<L.seg.length-1?L.tr/2:0);if(s.a)o.push({c:s.a,s,a,z});if(s.b)o.push({c:s.b,s,a,z})});return o}
export const tiempoVideo=(c,s,t)=>cl(c.ini+(t-s.t0),c.ini,Math.max(c.ini,c.fin-.04));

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
    while(pila.length){const p=pila.pop();if(v[p])continue;const e=D(p);if(e>70){continue}v[p]=1;d[p*4+3]=e<22?0:Math.min(d[p*4+3],(e-22)/48*255);if(e>=22)continue;const x=p%w;if(x)pila.push(p-1);if(x<w-1)pila.push(p+1);if(p>=w)pila.push(p-w);if(p<w*(h-1))pila.push(p+w)}
    g.putImageData(I,0,0)}
  let x0=w,y0=h,x1=0,y1=0,s=0,n=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=px(x,y);if(d[i+3]>30){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);s+=.3*d[i]+.59*d[i+1]+.11*d[i+2];n++}}
  if(!n)return null;const o=lz(x1-x0+1,y1-y0+1);o.getContext('2d').drawImage(c,-x0,-y0);o.claro=s/n>135;return o}

/* ---- dibujo ---- */
const rgba=(h,a)=>{const n=parseInt(h.slice(1),16);return`rgba(${n>>16},${n>>8&255},${n&255},${a})`};
export const contraste=h=>{const n=parseInt(h.slice(1),16);return(.3*(n>>16)+.59*(n>>8&255)+.11*(n&255))>150?'#14151a':'#fff'};
export class Motor{
  constructor(ancho=W){this.e=ancho/W;this.w=ancho;this.h=Math.round(H*this.e);this.A=lz(this.w,this.h);this.B=lz(this.w,this.h);this.C=lz(this.w,this.h);this.fz=new Map()}
  ctx(c){const g=c.getContext('2d');g.setTransform(this.e,0,0,this.e,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.imageSmoothingQuality='high';return g}
  /* una foto o cuadro de video, con movimiento de cámara */
  toma(g,c,p,k,cuadro,golpe=0,est='elegante'){
    const f=cuadro(c),src=f||c.mini;g.fillStyle='#0a1522';g.fillRect(0,0,W,H);if(!src)return;
    const iw=src.videoWidth||src.width,ih=src.videoHeight||src.height;if(!iw)return;
    const q=est==='dinamico'?sal3(p)*.55+p*.45:p,dir=[[1,0],[-1,.4],[0,-1],[.6,.7]][k%4],vid=c.tipo==='video',A=vid?0:(c.capas?.07:.12),z=(k%2?1+A*(1-q):1+A*q)*(1+golpe),D=vid?0:26;
    if(c.modo==='completa'){
      const bg=c.borroso||c.mini||src,s=Math.max(W/bg.width,H/bg.height)*1.18;g.drawImage(bg,(W-bg.width*s)/2+dir[0]*D*(q-.5),(H-bg.height*s)/2,bg.width*s,bg.height*s);g.fillStyle='rgba(10,11,15,.34)';g.fillRect(0,0,W,H);
      const e=Math.min(W*.92/iw,H*.74/ih)*(1+(z-1)*.55),w=iw*e,h=ih*e,x=(W-w)/2,y=(H-h)/2-40;g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=60*this.e;g.shadowOffsetY=24*this.e;g.fillStyle='#000';g.fillRect(x+2,y+2,w-4,h-4);g.restore();
      if(c.capas){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();this.doble(g,c,x,y,w,h,q,dir,k);g.restore()}else g.drawImage(src,x,y,w,h);return}
    const s=Math.max(W/iw,H/ih)*z,w=iw*s,h=ih*s,fx=c.foco?.x??.5,fy=c.foco?.y??.5;
    let x=W/2-w*fx+dir[0]*D*(q-.5)*2,y=H/2-h*fy+dir[1]*D*(q-.5)*2;x=cl(x,W-w,0);y=cl(y,H-h,0);
    if(c.capas)this.doble(g,c,x,y,w,h,q,dir,k);else g.drawImage(src,x,y,w,h)}
  doble(g,c,x,y,w,h,q,dir,k){
    const u=k%2?1-q:q,m=c.marco,cx=x+w*(m.x+m.w/2),cy=y+h*(m.y+m.h),zf=1.035-.03*u,zp=1+.13*u,d=(q-.5)*46;
    const bw=w*(zf+.03),bh=h*(zf+.03);g.drawImage(c.capas.fondo,x-(bw-w)/2-dir[0]*d*.5,y-(bh-h)/2-dir[1]*d*.25,bw,bh);
    g.drawImage(c.capas.pieza,cx-(cx-x)*zp+dir[0]*d,cy-(cy-y)*zp,w*zp,h*zp)}
  escena(g,s,t,L,D){
    const p=paso(s.t0-L.tr/2,s.t1+L.tr/2,t),est=D.cfg.estilo;
    if(s.tipo==='cierre')return this.cierre(g,t-s.t0,s.t1-s.t0,D,L);
    const q=c=>D.cuadro(c,s);
    if(s.tipo==='uno'){let gp=0;if(est==='dinamico'){const f=((t-s.t0)/L.b)%1;gp=t>s.t0+L.b*.5?.028*Math.exp(-f*6):0}this.toma(g,s.a,p,s.k,q,gp,est)}
    else{const x=(t-s.t0)/(s.t1-s.t0),c=D.cfg.color;const v=x<.3?0:x<.62?inOut(paso(.3,.62,x)):1;
      const ida=v*(W+30)-15;this.toma(g,s.a,p,s.k,q,0,est);if(v>0){g.save();g.beginPath();g.rect(0,0,ida,H);g.clip();this.toma(g,s.b,p,s.k,q,0,est);g.restore()}
      if(v>0&&v<1){g.fillStyle='#fff';g.fillRect(ida-4,0,8,H);g.beginPath();g.arc(ida,H*.5,46,0,7);g.fill();g.fillStyle='#14151a';for(const d of[-1,1]){g.beginPath();g.moveTo(ida+d*28,H*.5);g.lineTo(ida+d*11,H*.5-15);g.lineTo(ida+d*11,H*.5+15);g.fill()}}
      const tx=D.cfg.textoPar||['Antes','Después'];this.pastilla(g,tx[0],paso(.02,.1,x)*(1-paso(.3,.4,x)),'#fff','#0a1522');this.pastilla(g,tx[1],paso(.5,.6,x),c,contraste(c))}
    this.sombra(g,s,D,L);this.rotulos(g,s,t,L,D)}
  sombra(g,s,D,L){const hay=(s.k===0&&(D.cfg.titulo||D.cfg.sub)),ab=s.a?.texto||s.b?.texto;if(hay){g.save();if(s.tipo==='par')g.globalAlpha*=1-paso(.3,.4,(this.t-s.t0)/(s.t1-s.t0));const a=g.createLinearGradient(0,H*.36,0,H*.86);a.addColorStop(0,'rgba(6,12,20,0)');a.addColorStop(.5,'rgba(6,12,20,.62)');a.addColorStop(1,'rgba(6,12,20,.74)');g.fillStyle=a;g.fillRect(0,H*.36,W,H*.64);g.restore()}
    else if(ab&&D.cfg.estilo==='elegante'){const a=g.createLinearGradient(0,H*.58,0,H);a.addColorStop(0,'rgba(8,9,12,0)');a.addColorStop(.5,'rgba(8,9,12,.55)');a.addColorStop(1,'rgba(8,9,12,.62)');g.fillStyle=a;g.fillRect(0,H*.58,W,H*.42)}}
  pastilla(g,tx,p,fondo,tinta){if(p<=0)return;g.save();g.font='700 58px Bricolage';const w=g.measureText(tx).width+72,q=sal5(p),x=(W-w)/2,y=250;g.globalAlpha*=cl(p*2);g.translate(0,(1-q)*-40);g.fillStyle=fondo;g.beginPath();g.roundRect(x,y,w,100,50);g.fill();g.fillStyle=tinta;g.textAlign='center';g.textBaseline='middle';g.fillText(tx,W/2,y+53);g.restore()}
  /* corta en líneas y busca el tamaño que cabe */
  acomoda(g,tx,fuente,max,min,ancho,filas){const l=fuente+tx+max+ancho;if(this.fz.has(l))return this.fz.get(l);let r;for(let s=max;s>=min;s-=4){g.font=fuente.replace('#',s);const o=[];let a='';for(const p of tx.trim().split(/\s+/)){const n=a?a+' '+p:p;if(g.measureText(n).width>ancho&&a){o.push(a);a=p}else a=n}o.push(a);r={s,o};if(o.length<=filas&&o.every(x=>g.measureText(x).width<=ancho))break}
    if(r.o.length>filas){r.o=r.o.slice(0,filas);r.o[filas-1]=r.o[filas-1].replace(/\s*\S*$/,'')+'…'}
    if(document.fonts.check(fuente.replace('#',20)))this.fz.set(l,r);return r}
  rotulos(g,s,t,L,D){
    const c=D.cfg,u=t-s.t0,fin=s.t1-t,est=c.estilo;g.save();g.textBaseline='alphabetic';
    if(s.k===0&&(c.titulo||c.sub)){
      const out=s.tipo==='par'?1-paso(.27,.34,u/(s.t1-s.t0)):1-paso(.0,.35,.35-fin+.1);
      if(out>0)this.titulo(g,u,L,D,out)}
    else{const tx=s.tipo==='par'?(t<s.t0+(s.t1-s.t0)*.46?s.a.texto:s.b.texto||''):s.a?.texto;if(tx){const u2=s.tipo==='par'&&t>=s.t0+(s.t1-s.t0)*.46?t-s.t0-(s.t1-s.t0)*.46:u;this.leyenda(g,tx,u2,fin,D,L)}}
    g.restore()}
  titulo(g,u,L,D,out){
    const c=D.cfg,X=90,A=860;g.globalAlpha=out;
    if(c.estilo==='dinamico'){
      let y=1500;if(c.sub){const f=this.acomoda(g,c.sub,'700 #px Bricolage',56,38,A,2);g.font=`700 ${f.s}px Bricolage`;const p=sal5(paso(L.b*1.1,L.b*1.1+.4,u));g.globalAlpha=out*p;g.fillStyle='#fff';f.o.forEach((l,i)=>g.fillText(l,X+(1-p)*-60,y+i*f.s*1.2+62));g.globalAlpha=out;y-=f.s*.7}
      if(!c.titulo)return;const T=c.titulo.toUpperCase(),f=this.acomoda(g,T,'400 #px Anton',190,96,A,3);g.font=`400 ${f.s}px Anton`;const ls=f.s*1.13;let n=0;y-=(f.o.length-1)*ls;
      f.o.forEach((l,i)=>{let x=X;for(const w of l.split(' ')){const a=n++*Math.min(L.b/2,.22),p=paso(a,a+.24,u);const W1=g.measureText(w).width;if(p>0){const z=mez(1.7,1,rebota(p));g.save();g.globalAlpha=out*cl(p*3);g.translate(x+W1/2,y+i*ls-f.s*.42);g.scale(z,z);const ult=i===f.o.length-1&&w===l.split(' ').at(-1);if(ult&&n>1){g.fillStyle=c.color;g.fillRect(-W1/2-16,-f.s*.52,W1+32,f.s*1.06);g.fillStyle=contraste(c.color)}else g.fillStyle='#fff';g.fillText(w,-W1/2,f.s*.42);g.restore()}x+=W1+f.s*.24}})}
    else if(c.estilo==='elegante'){
      let y=1520;const fs=c.sub&&this.acomoda(g,c.sub,'500 #px Bricolage',44,32,A,2);if(fs){const p=sal3(paso(.9,1.6,u));g.font=`500 ${fs.s}px Bricolage`;g.fillStyle='#fff';g.globalAlpha=out*p*.94;fs.o.forEach((l,i)=>g.fillText(l,X,y+i*fs.s*1.35));g.globalAlpha=out;y-=fs.s*1.2}
      const r=sal5(paso(.5,1.5,u));g.fillStyle=c.color;g.fillRect(X,y-14,A*.28*r,4);y-=70;
      if(!c.titulo)return;const f=this.acomoda(g,c.titulo,'400 #px "Bodoni Moda"',146,84,A,3);g.font=`400 ${f.s}px "Bodoni Moda"`;g.fillStyle='#fff';const ls=f.s*1.08;
      f.o.forEach((l,i)=>{const by=y-(f.o.length-1-i)*ls,p=sal5(paso(.12+i*.16,1.12+i*.16,u));g.save();g.beginPath();g.rect(0,by-f.s*1.02,W,f.s*1.34);g.clip();g.fillText(l,X-4,by+(1-p)*f.s*1.3);g.restore()})}
    else{
      let y=1500;const f=c.titulo&&this.acomoda(g,c.titulo,'800 #px Bricolage',116,70,A,3),fs=c.sub&&this.acomoda(g,c.sub,'500 #px Bricolage',46,34,A,2);
      if(fs){const p=sal3(paso(.35,.8,u));g.font=`500 ${fs.s}px Bricolage`;g.fillStyle='#fff';g.globalAlpha=out*p;fs.o.forEach((l,i)=>g.fillText(l,X,y+i*fs.s*1.3));g.globalAlpha=out;y-=fs.s*1.7}
      if(f){g.font=`800 ${f.s}px Bricolage`;const ls=f.s*1.03;f.o.forEach((l,i)=>{const p=sal5(paso(i*.09,.55+i*.09,u));g.globalAlpha=out*p;g.fillStyle='#fff';g.fillText(l,X,y-(f.o.length-1-i)*ls+(1-p)*70)})}}}
  leyenda(g,tx,u,fin,D,L){
    const c=D.cfg,X=90,A=840,out=1-paso(0,.25,.25-fin+.05);if(c.estilo==='elegante'){const f=this.acomoda(g,tx,'italic 400 #px "Bodoni Moda"',80,50,A,2);g.font=`italic 400 ${f.s}px "Bodoni Moda"`;g.fillStyle='#fff';f.o.forEach((l,i)=>{const p=sal5(paso(.25+i*.14,1.15+i*.14,u)),by=1440+i*f.s*1.15;g.save();g.globalAlpha=out;g.beginPath();g.rect(0,by-f.s,W,f.s*1.32);g.clip();g.fillText(l,X,by+(1-p)*f.s*1.3);g.restore()});return}
    const din=c.estilo==='dinamico',fu=din?'400 #px Anton':'700 #px Bricolage',T=din?tx.toUpperCase():tx,f=this.acomoda(g,T,fu,din?104:66,din?60:42,A,2),lh=f.s*(din?1.5:1.62);g.font=fu.replace('#',f.s);
    f.o.forEach((l,i)=>{const p=sal5(paso(.06+i*.08,.42+i*.08,u)),w=g.measureText(l).width+(din?48:56),y=(din?1300:1330)+i*lh;g.save();g.globalAlpha=out;g.beginPath();g.rect(X-24,y,w*p,lh*(din?.96:.94));g.clip();g.fillStyle=din?c.color:'#fff';g.fillRect(X-24,y,w,lh);g.fillStyle=din?contraste(c.color):'#14151a';g.textBaseline='middle';g.fillText(l,X,y+lh*(din?.51:.5));g.restore()})}
  /* cierre con el logo animado */
  cierre(g,u,dur,D,L){
    const c=D.cfg,lo=c.logo,osc=lo&&!lo.claro,din=c.estilo==='dinamico',tinta=osc?'#14151a':'#fff',f0=osc?'#f5f4f1':'#0a1522';g.fillStyle=f0;g.fillRect(0,0,W,H);
    if(D.ultimo){const b=D.ultimo,s=Math.max(W/b.width,H/b.height)*(1.2+u*.03);g.globalAlpha=osc?.2:.42;g.drawImage(b,(W-b.width*s)/2,(H-b.height*s)/2,b.width*s,b.height*s);g.globalAlpha=1}
    const v=g.createRadialGradient(W/2,H*.44,60,W/2,H*.44,1050);v.addColorStop(0,rgba(osc?'#ffffff':c.color,osc?.7:.2));v.addColorStop(1,rgba(f0,osc?.5:.75));g.fillStyle=v;g.fillRect(0,0,W,H);
    let y=H*.44,alto=0;const hayT=c.marca||c.contacto;
    if(lo){const e=Math.min(700/lo.width,(hayT?480:620)/lo.height),w=lo.width*e,h=lo.height*e;alto=h;const cx=W/2,cy=y-(hayT?60:0);
      if(din){const p=paso(0,.32,u),z=mez(2.4,1,rebota(p))*(1+.03*Math.exp(-((u/L.b)%1)*6));
        for(let i=0;i<2;i++){const r=paso(.12+i*.12,1+i*.12,u);if(r>0&&r<1){g.strokeStyle=rgba(c.color,1-r);g.lineWidth=18*(1-r)+1;g.beginPath();g.arc(cx,cy,mez(120,900,sal3(r)),0,7);g.stroke()}}
        const n=5;g.save();g.translate(cx,cy);g.scale(z,z);g.globalAlpha=cl(p*4);if(u>.3&&u<.62){for(let i=0;i<n;i++){const d=Math.sin((u*97+i*2.3))*26*(1-paso(.3,.62,u));g.drawImage(lo,0,lo.height*i/n,lo.width,lo.height/n,-w/2+d,-h/2+h*i/n,w,h/n+1)}}else g.drawImage(lo,-w/2,-h/2,w,h);g.restore();this.brillo(g,lo,cx-w/2,cy-h/2,w,h,paso(.9,1.6,u))}
      else{const p=inOut(paso(.1,1.15,u)),z=mez(1.1,1,sal3(paso(.1,2.4,u)));const X=this.C,q=this.ctx(X);q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,X.width,X.height);this.ctx(X);
        q.drawImage(lo,cx-w/2,cy-h/2,w,h);q.globalCompositeOperation='destination-in';const a=cx-w/2-160,b=w+640,m=q.createLinearGradient(a+b*p-160,0,a+b*p,40);m.addColorStop(0,'#000');m.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=m;q.fillRect(0,0,W,H);
        g.save();g.translate(cx,cy);g.scale(z,z);g.translate(-cx,-cy);g.drawImage(X,0,0,W,H);
        if(p>0&&p<1){const lx=a+b*p-90,G=g.createRadialGradient(lx,cy,0,lx,cy,h*.8+90);G.addColorStop(0,rgba(osc?c.color:'#ffffff',.42*Math.sin(p*Math.PI)));G.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=G;g.fillRect(lx-h-90,cy-h-90,h*2+180,h*2+180)}g.restore();this.brillo(g,lo,cx-w/2,cy-h/2,w,h,paso(1.25,2.05,u))}
      y=cy+h/2+130}
    g.textAlign='center';const d0=lo?(din?.45:.95):.15;
    if(c.marca){const fu=din?'400 #px Anton':c.estilo==='elegante'?'400 #px "Bodoni Moda"':'800 #px Bricolage',T=din?c.marca.toUpperCase():c.marca,f=this.acomoda(g,T,fu,lo?84:150,48,880,2);g.font=fu.replace('#',f.s);g.fillStyle=tinta;f.o.forEach((l,i)=>{const p=sal5(paso(d0+i*.12,d0+.7+i*.12,u));g.globalAlpha=p;g.fillText(l,W/2,y+i*f.s*1.12+(1-p)*46)});y+=(f.o.length-1)*f.s*1.12+96}
    if(c.contacto){const f=this.acomoda(g,c.contacto,'600 #px Bricolage',48,34,860,2);g.font=`600 ${f.s}px Bricolage`;const p=sal5(paso(d0+.35,d0+.95,u)),w=Math.max(...f.o.map(l=>g.measureText(l).width))+90,h=f.o.length*f.s*1.3+48;g.globalAlpha=p;g.translate(0,(1-p)*40);g.fillStyle=c.color;g.beginPath();g.roundRect(W/2-w/2,y-34,w,h,h>130?36:h/2);g.fill();g.fillStyle=contraste(c.color);g.textBaseline='middle';f.o.forEach((l,i)=>g.fillText(l,W/2,y-34+24+f.s*.67+i*f.s*1.3));g.textBaseline='alphabetic'}
    g.globalAlpha=1;g.textAlign='left';this.ctx(g.canvas)}
  brillo(g,lo,x,y,w,h,p){if(p<=0||p>=1)return;const X=this.C,q=this.ctx(X);q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,X.width,X.height);this.ctx(X);q.drawImage(lo,x,y,w,h);q.globalCompositeOperation='source-in';const a=x-w*.3+w*1.6*p,G=q.createLinearGradient(a-90,y,a+90,y+70);G.addColorStop(0,'rgba(255,255,255,0)');G.addColorStop(.5,'rgba(255,255,255,.85)');G.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=G;q.fillRect(0,0,W,H);g.drawImage(X,0,0,W,H)}
  /* cuadro completo en el tiempo t */
  pinta(lienzo,t,L,D){this.t=t;
    const g=this.ctx(lienzo),S=L.seg;if(!S.length){g.fillStyle='#0a1522';g.fillRect(0,0,W,H);return}
    t=cl(t,0,L.dur-.001);let i=S.findIndex(s=>t<s.t1);if(i<0)i=S.length-1;
    let a=i,b=i+1;if(t<S[i].t0+L.tr/2&&i>0){a=i-1;b=i}
    const c=S[b]?.t0,p=S[b]?paso(c-L.tr/2,c+L.tr/2,t):0;
    if(p<=0||p>=1||!S[b]){g.save();this.escena(g,S[p>=1?b:a],t,L,D);g.restore();if(D.cfg.estilo==='dinamico')this.destello(g,t,S,L)}
    else{
      const ga=this.ctx(this.A),gb=this.ctx(this.B);ga.save();this.escena(ga,S[a],t,L,D);ga.restore();gb.save();this.escena(gb,S[b],t,L,D);gb.restore();
      const pon=(img,x=0,y=0,z=1,al=1)=>{g.globalAlpha=al;g.drawImage(img,W/2-W*z/2+x,H/2-H*z/2+y,W*z,H*z);g.globalAlpha=1},est=D.cfg.estilo;
      if(est==='elegante'){const q=inOut(p);if(b%3===2){/* cortina suave */pon(this.A);const X=this.C,k=this.ctx(X);k.setTransform(1,0,0,1,0,0);k.clearRect(0,0,X.width,X.height);this.ctx(X);k.drawImage(this.B,0,0,W,H);k.globalCompositeOperation='destination-in';const e=q*(W+700)-350,m=k.createLinearGradient(e-330,0,e+330,120);m.addColorStop(0,'#000');m.addColorStop(1,'rgba(0,0,0,0)');k.fillStyle=m;k.fillRect(0,0,W,H);g.drawImage(X,0,0,W,H)}
        else{pon(this.A,0,0,1+.05*q);pon(this.B,0,0,1.05-.05*q,q)}}
      else if(est==='dinamico'){const m=b%3,q=p<.5?.5*(p*2)**3:1-.5*(2-p*2)**3,n=5,v=Math.sin(p*Math.PI);g.fillStyle='#000';g.fillRect(0,0,W,H);
        if(m===2){const o=p<.5;for(let k=0;k<n;k++)pon(o?this.A:this.B,0,0,(o?mez(1,1.9,(p*2)**2):mez(.72,1,sal3(p*2-1)))+k*.05*v,1/(k+1))}
        else{const h=m===1;for(let k=0;k<n;k++){const d=(k-n/2)*42*v,o=q;pon(this.A,h?-W*o+d:0,h?0:-H*o+d,1,1/(k+1));pon(this.B,h?W*(1-o)+d:0,h?0:H*(1-o)+d,1,1/(k+1))}}
        this.destello(g,t,S,L)}
      else{const q=inOut(p);pon(this.A,-W*.3*q);g.fillStyle=`rgba(8,9,12,${.5*q})`;g.fillRect(0,0,W,H);g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=50*this.e;pon(this.B,W*(1-q));g.restore()}}}
  destello(g,t,S,L){for(let i=1;i<S.length;i++){const d=t-S[i].t0;if(d>=0&&d<.12&&(i%4===3||S[i].tipo==='cierre')){g.fillStyle=`rgba(255,255,255,${.75*(1-d/.12)})`;g.fillRect(0,0,W,H)}}}
}

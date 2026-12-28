// Letras: tipografía, entrada y acabado de cada estilo.
import{W,H,cl,mez,paso,sal3,sal5,inOut,rebota,rgba,contraste,azar}from'./base.js';
const BR='Bricolage',BO='"Bodoni Moda"',AN='Anton',UN='Unbounded',VT='VT323',MA='"Permanent Marker"',YE='Yellowtail';
export const T={
 elegante:{f:`400 #px ${BO}`,s:[146,84],lh:1.08,an:'sube',raya:1,leg:{f:`italic 400 #px ${BO}`,s:[80,50],an:'sube'}},
 revista:{f:`500 #px ${BO}`,s:[136,80],lh:1.02,an:'sube',leg:{f:`italic 400 #px ${BO}`,s:[74,48],an:'sube'}},
 bloque:{f:`400 #px ${AN}`,s:[190,96],lh:1.13,may:1,an:'pop',pt:'ultima',leg:{f:`400 #px ${AN}`,s:[104,60],may:1,an:'barre',pt:'caja'}},
 limpio:{f:`800 #px ${BR}`,s:[116,70],lh:1.04,an:'aparece',leg:{f:`700 #px ${BR}`,s:[66,42],an:'barre',pt:'cajab'}},
 karaoke:{f:`800 #px ${UN}`,s:[112,60],lh:1.22,may:1,al:'c',an:'pop',pt:'turno',leg:{f:`800 #px ${UN}`,s:[78,44],may:1,al:'c',an:'pop',pt:'turno'}},
 contorno:{f:`400 #px ${AN}`,s:[250,110],lh:1.08,may:1,al:'c',an:'golpe',pt:'eco',leg:{f:`400 #px ${AN}`,s:[140,70],may:1,al:'c',an:'golpe',pt:'eco'}},
 neon:{f:`400 #px ${YE}`,s:[230,110],lh:1.02,al:'c',an:'prende',pt:'neon',leg:{f:`400 #px ${YE}`,s:[130,72],al:'c',an:'prende',pt:'neon'}},
 cinta:{f:`800 #px ${BR}`,s:[108,60],lh:1.5,may:1,al:'c',an:'tira',pt:'cinta',leg:{f:`800 #px ${BR}`,s:[72,44],may:1,al:'c',an:'tira',pt:'cinta'}},
 manuscrita:{f:`400 #px ${MA}`,s:[140,76],lh:1.12,an:'escribe',giro:-.045,leg:{f:`400 #px ${MA}`,s:[84,50],an:'escribe',giro:-.03}},
 maquina:{f:`400 #px ${VT}`,s:[150,92],lh:.96,may:1,an:'teclea',pt:'sombra',leg:{f:`400 #px ${VT}`,s:[96,64],may:1,an:'teclea',pt:'sombra'}},
 cromo:{f:`900 #px ${UN}`,s:[138,64],lh:1.12,may:1,al:'c',an:'golpe',pt:'cromo',leg:{f:`400 #px ${YE}`,s:[130,74],al:'c',an:'prende',pt:'neon'}}};
export const familia=tx=>({elegante:`500 #px ${BO}`,revista:`500 #px ${BO}`,bloque:`400 #px ${AN}`,contorno:`400 #px ${AN}`,karaoke:`800 #px ${UN}`,cromo:`900 #px ${UN}`,neon:`400 #px ${YE}`,manuscrita:`400 #px ${MA}`,maquina:`400 #px ${VT}`}[tx]||`800 #px ${BR}`);
export const FUENTES=[`400 20px ${AN}`,`400 20px ${BO}`,`italic 400 20px ${BO}`,`700 20px ${BR}`,`800 20px ${UN}`,`400 20px ${VT}`,`400 20px ${MA}`,`400 20px ${YE}`];
export const conCaja=tx=>['cinta','contorno'].includes(tx);
/* corta en líneas y busca el tamaño que cabe */
const memo=new Map;export const olvida=()=>memo.clear();
export function acomoda(g,tx,fuente,max,min,ancho,filas){const l=fuente+'|'+tx+'|'+max+'|'+ancho+'|'+filas;if(memo.has(l))return memo.get(l);let r;
 for(let s=max;s>=min;s-=4){g.font=fuente.replace('#',s);const o=[];let a='';for(const p of tx.trim().split(/\s+/)){const n=a?a+' '+p:p;if(g.measureText(n).width>ancho&&a){o.push(a);a=p}else a=n}o.push(a);r={s,o};if(o.length<=filas&&o.every(x=>g.measureText(x).width<=ancho))break}
 if(r.o.length>filas){r.o=r.o.slice(0,filas);r.o[filas-1]=r.o[filas-1].replace(/\s*\S*$/,'')+'…'}
 const w=Math.max(...r.o.map(x=>g.measureText(x).width));if(w>ancho){r.s=Math.floor(r.s*ancho/w)}
 if(document.fonts.check(fuente.replace('#',20)))memo.set(l,r);return r}
/* dibuja un bloque de texto. y = línea base del último renglón */
export function bloque(g,M,tx,E,{x,y,ancho,filas,u,color,tinta,b,out=1,arriba=false}){
 if(!tx)return y;const c=E.al==='c',txt=E.may?tx.toUpperCase():tx,f=acomoda(g,txt,E.f,E.s[0],E.s[1],ancho,filas),lh=f.s*(E.lh||(E.pt?.startsWith('caja')?1.55:E.pt==='cinta'?1.55:1.16)),n=f.o.length,y0=arriba?y+f.s:y-(n-1)*lh;
 g.save();g.font=E.f.replace('#',f.s);g.globalAlpha=out;g.textBaseline='alphabetic';if(E.giro){g.translate(x,y);g.rotate(E.giro);g.translate(-x,-y)}
 const X=w=>c?W/2-w/2:x,pal=txt.trim().split(/\s+/).length;let np=0,nc=0;const tot=f.o.join('').length;
 f.o.forEach((l,i)=>{const w=g.measureText(l).width,X0=X(w),Y=y0+i*lh;
  const pinta=(s,px,py)=>{
   if(E.pt==='neon'){g.shadowColor=color;g.shadowBlur=60*M.e;g.fillStyle=color;g.fillText(s,px,py);g.shadowBlur=24*M.e;g.fillText(s,px,py);g.shadowBlur=0;g.fillStyle='#fff';g.fillText(s,px,py)}
   else if(E.pt==='sombra'){g.fillStyle='rgba(0,0,0,.75)';g.fillText(s,px+f.s*.05,py+f.s*.05);g.fillStyle=color==='#ffffff'?'#fff':'#fff';g.fillText(s,px,py)}
   else if(E.pt==='cromo'){const G=g.createLinearGradient(0,py-f.s*.78,0,py);G.addColorStop(0,'#fff');G.addColorStop(.46,'#8fd2ff');G.addColorStop(.52,'#2b1257');G.addColorStop(.6,color);G.addColorStop(1,'#ffe9f6');g.lineJoin='round';g.lineWidth=f.s*.13;g.strokeStyle='#160633';g.strokeText(s,px,py);g.lineWidth=f.s*.045;g.strokeStyle='#fff';g.strokeText(s,px,py);g.fillStyle=G;g.fillText(s,px,py)}
   else if(E.pt==='eco'){g.lineJoin='round';g.lineWidth=Math.max(3,f.s*.022);g.strokeStyle=color;for(const d of n===1?[-1,1]:[]){g.save();g.globalAlpha*=.85;g.strokeText(s,px,py+d*lh*.9);g.restore()}g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=30*M.e;g.fillStyle='#fff';g.fillText(s,px,py)}
   else{g.fillStyle=tinta;g.fillText(s,px,py)}};
  const caja=(px,wd,col,pad)=>{g.fillStyle=col;g.fillRect(px-pad,Y-f.s*1.0,wd+pad*2,f.s*1.36)};
  if(E.an==='sube'){const p=sal5(paso(.12+i*.16,1.1+i*.16,u));g.save();g.beginPath();g.rect(-200,Y-f.s*1.02,W+400,f.s*1.36);g.clip();pinta(l,X0,Y+(1-p)*f.s*1.3);g.restore()}
  else if(E.an==='aparece'){const p=sal5(paso(i*.09,.55+i*.09,u));g.save();g.globalAlpha*=p;pinta(l,X0,Y+(1-p)*70);g.restore()}
  else if(E.an==='barre'){const p=sal5(paso(.06+i*.08,.42+i*.08,u)),B=E.pt==='caja'?color:'#fff',pad=f.s*.26;g.save();g.beginPath();g.rect(X0-pad,Y-f.s*1.02,(w+pad*2)*p,f.s*1.4);g.clip();caja(X0,w,B,pad);g.fillStyle=E.pt==='caja'?contraste(color):'#14151a';g.fillText(l,X0,Y-f.s*.02);g.restore()}
  else if(E.an==='escribe'){const p=paso(.1+i*.5,.75+i*.5,u);if(p>0){g.save();g.beginPath();g.rect(X0-40,Y-f.s*1.15,(w+80)*p,f.s*1.6);g.clip();g.shadowColor='rgba(0,0,0,.4)';g.shadowBlur=14*M.e;pinta(l,X0,Y);g.restore()}}
  else if(E.an==='teclea'){const k=Math.floor(Math.max(0,u-.15)*Math.max(16,tot/1.5))-nc;nc+=l.length;if(k>0){pinta(l.slice(0,k),X0,Y);if(k<l.length||(i===n-1&&u%1<.5)){const wx=g.measureText(l.slice(0,k)).width;g.fillStyle='#fff';g.fillRect(X0+wx+6,Y-f.s*.6,f.s*.34,f.s*.64)}}}
  else if(E.an==='tira'){const p=sal5(paso(i*.12,.5+i*.12,u)),s=i%2?-1:1,cc=i%2?'#ffffff':color;g.save();g.translate(W/2,Y-f.s*.35);g.rotate(s*-.035);g.translate((1-p)*-1300*s,0);const pad=f.s*.42;g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=24*M.e;g.shadowOffsetY=8*M.e;g.fillStyle=cc;g.fillRect(-w/2-pad,-f.s*.72,w+pad*2,f.s*1.42);g.shadowColor='transparent';g.fillStyle=contraste(cc);g.textBaseline='middle';g.fillText(l,-w/2,f.s*.04);g.restore()}
  else if(E.an==='golpe'){const p=paso(i*.12,.26+i*.12,u);if(p>0){const z=mez(2.3,1,rebota(p))*(1+.02*Math.exp(-((u/b)%1)*6));g.save();g.globalAlpha*=cl(p*3);g.translate(W/2,Y-f.s*.4);g.scale(z,z);pinta(l,-w/2,f.s*.4);g.restore()}}
  else if(E.an==='prende'){const a=u-.1-i*.25;let v=a<0?0:a<.5?(azar(Math.floor(a*22)+i)>.45?1:.18):1;if(v>0){g.save();g.globalAlpha*=v;pinta(l,X0,Y);g.restore()}}
  else{/* por palabra */let px=X0;const pasoP=E.pt==='turno'?Math.min(b/2,.3):Math.min(b/2,.22);l.split(' ').forEach((w0,j,ar)=>{const k=np++,p=paso(k*pasoP,k*pasoP+.24,u),wd=g.measureText(w0).width,ult=k===pal-1&&pal>1;
    if(p>0){const z=mez(1.6,1,rebota(p));g.save();g.globalAlpha*=cl(p*3);g.translate(px+wd/2,Y-f.s*.4);g.scale(z,z);let col=tinta;
     if(E.pt==='ultima'&&ult){g.fillStyle=color;g.fillRect(-wd/2-16,-f.s*.54,wd+32,f.s*1.08);col=contraste(color)}
     if(E.pt==='turno'){const act=Math.floor(u/pasoP)%Math.max(pal+3,4)===k;g.lineJoin='round';g.lineWidth=f.s*.17;g.strokeStyle='#0b0c10';g.strokeText(w0,-wd/2,f.s*.4);col=act||ult&&u>pal*pasoP?color:'#fff'}
     g.fillStyle=col;g.fillText(w0,-wd/2,f.s*.4);g.restore()}
    px+=wd+g.measureText(' ').width})}});
 g.restore();return y0-f.s}

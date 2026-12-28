// Filtros de color, efectos y transiciones. Todo se dibuja con código.
import{W,H,lz,cl,mez,paso,sal3,inOut,rgba,azar}from'./base.js';
const llena=(g,m,c,a=1)=>{g.globalCompositeOperation=m;g.globalAlpha=a;g.fillStyle=c;g.fillRect(0,0,W,H)};
const vert=(g,...s)=>{const x=g.createLinearGradient(0,0,0,H);s.forEach((c,i)=>x.addColorStop(i/(s.length-1),c));return x};
export function filtro(g,k,color){if(k==='natural')return;g.save();
 if(k==='vivido'){llena(g,'saturation','#ff2200',.24);llena(g,'soft-light','#fff',.14)}
 if(k==='contraste'){llena(g,'overlay','#808080',.01);llena(g,'soft-light',vert(g,'#fff','#777','#000'),.38)}
 if(k==='calido'){llena(g,'soft-light','#ff9a3c',.42);llena(g,'screen','#3a1500',.35)}
 if(k==='frio'){llena(g,'soft-light','#2a7bff',.42);llena(g,'screen','#001a33',.4)}
 if(k==='suave'){llena(g,'saturation','#808080',.22);llena(g,'screen','#2c2622',.75);llena(g,'soft-light','#ffd9c0',.25)}
 if(k==='vintage'){llena(g,'saturation','#808080',.35);llena(g,'multiply','#f3dcae',.6);llena(g,'screen','#1c1030',.75)}
 if(k==='noche'){llena(g,'multiply',vert(g,'#8fb4c6','#d6c8b4'),.4);llena(g,'soft-light',vert(g,'#00506b','#ff8a30'),.5)}
 if(k==='byn'){llena(g,'saturation','#808080');llena(g,'soft-light',vert(g,'#fff','#888','#111'),.4)}
 if(k==='duotono'){llena(g,'saturation','#808080');llena(g,'multiply',color,.6);llena(g,'screen','#23106b',.75)}
 g.restore()}
let gr=null;const granos=()=>gr||(gr=[1,2,3].map(s=>{const c=lz(300,300),g=c.getContext('2d'),I=g.createImageData(300,300);let v=s*7919;for(let i=0;i<I.data.length;i+=4){v=(v*16807)%2147483647;const n=v%256;I.data[i]=I.data[i+1]=I.data[i+2]=n;I.data[i+3]=255}g.putImageData(I,0,0);return c}));
const luz=(g,x,y,r,c,a)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,rgba(c,a));q.addColorStop(1,rgba(c,0));g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)};
/* separa el color rojo y el azul, como señal dañada */
export function canales(M,g,lienzo,d){const k=M.ctx(M.D);k.setTransform(1,0,0,1,0,0);k.globalCompositeOperation='copy';k.drawImage(lienzo,0,0);M.ctx(M.D);
 const q=M.ctx(M.E);g.save();g.globalCompositeOperation='copy';g.fillStyle='#000';g.fillRect(0,0,W,H);g.globalCompositeOperation='lighter';
 for(const[c,x]of[['#ff0000',-d],['#00ff00',0],['#0000ff',d]]){q.globalCompositeOperation='copy';q.drawImage(M.D,0,0,W,H);q.globalCompositeOperation='multiply';q.fillStyle=c;q.fillRect(0,0,W,H);g.drawImage(M.E,x,0,W,H)}g.restore()}
export function rebana(M,g,lienzo,n,am,s){const k=M.ctx(M.D);k.setTransform(1,0,0,1,0,0);k.globalCompositeOperation='copy';k.drawImage(lienzo,0,0);M.ctx(M.D);
 for(let i=0;i<n;i++){const y=azar(s+i*3)*H,h=20+azar(s+i*3+1)*150,d=(azar(s+i*3+2)-.5)*am;g.drawImage(M.D,0,y*M.e,M.w,h*M.e,d,y,W,h)}}
const HOY=()=>{const d=new Date(),z=n=>String(n).padStart(2,'0');return[`'${String(d.getFullYear()).slice(2)} ${z(d.getMonth()+1)} ${z(d.getDate())}`,`${z(d.getDate())}.${z(d.getMonth()+1)}.${d.getFullYear()}`]};
export function efecto(k,M,g,lienzo,t,x){const b=x.b,f=(t/b)%1,nb=Math.floor(t/b),cu=Math.floor(t*30);g.save();
 if(k==='destello'&&x.corte>=0&&x.corte<.13){g.fillStyle=`rgba(255,255,255,${.72*(1-x.corte/.13)})`;g.fillRect(0,0,W,H)}
 if(k==='temblor'&&!x.cierre){const a=Math.exp(-f*5.5);if(a>.06){const q=M.ctx(M.D);q.drawImage(lienzo,0,0,W,H);const z=1.045,dx=(azar(cu)-.5)*46*a,dy=(azar(cu+99)-.5)*46*a;g.drawImage(M.D,W/2-W*z/2+dx,H/2-H*z/2+dy,W*z,H*z)}}
 if(k==='glitch'&&!x.cierre){if(f<.16&&nb%2===0){canales(M,g,lienzo,22*(1-f/.16)+4);rebana(M,g,lienzo,7,210,Math.floor(t*18)*31)}}
 if(k==='vhs'&&!x.cierre){canales(M,g,lienzo,7);const y=((t*.21)%1.3-.15)*H,h=90;const q=M.ctx(M.D);q.drawImage(lienzo,0,0,W,H);g.drawImage(M.D,0,y*M.e,M.w,h*M.e,26+Math.sin(t*40)*8,y,W,h);g.fillStyle='rgba(255,255,255,.08)';g.fillRect(0,y,W,h);
  g.fillStyle='rgba(0,0,0,.17)';for(let i=0;i<H;i+=8)g.fillRect(0,i,W,3);g.fillStyle='#fff';g.shadowColor='#0a1a5a';g.shadowOffsetX=4*M.e;g.font='400 78px VT323';g.fillText('PLAY ►',90,240);g.textAlign='right';g.fillText('SP 0:'+String(Math.floor(t/60)).padStart(2,'0')+':'+String(Math.floor(t%60)).padStart(2,'0'),W-90,240)}
 if(k==='grano'){g.globalCompositeOperation='overlay';g.globalAlpha=.11;const n=granos()[cu%3],ox=azar(cu)*300,oy=azar(cu+5)*300;for(let y=-oy;y<H;y+=600)for(let X=-ox;X<W;X+=600)g.drawImage(n,X,y,600,600);g.globalCompositeOperation='source-over';g.globalAlpha=.3;if(azar(Math.floor(t*12))>.62){g.fillStyle='#fff';g.fillRect(azar(Math.floor(t*12)+3)*W,0,2,H)}}
 if(k==='fuga'){g.globalCompositeOperation='screen';const a=.5+.32*Math.sin(t*1.3);luz(g,W*(1.02+.1*Math.sin(t*.7)),H*(.22+.12*Math.sin(t*.5)),760,'#ff5a12',.62*a);luz(g,W*(-.05+.1*Math.cos(t*.6)),H*(.74+.1*Math.sin(t*.8)),640,'#ff9d2e',.5*(1.1-a));luz(g,W*.9,H*.05,420,'#ffd98a',.32*a)}
 if(k==='lineas'){g.fillStyle='rgba(0,0,0,.2)';for(let i=(t*40)%10-10;i<H;i+=10)g.fillRect(0,i,W,4)}
 if(k==='barras'){const h=150*sal3(paso(0,.8,t));g.fillStyle='#000';g.fillRect(0,0,W,h);g.fillRect(0,H-h,W,h)}
 if(k==='brillos'){g.globalCompositeOperation='screen';for(let i=0;i<16;i++){const T=1.1+azar(i)*1.2,u=((t+azar(i+40)*3)%T)/T,c=Math.floor((t+azar(i+40)*3)/T),a=Math.sin(u*Math.PI),X=azar(i*7+c)*W,y=azar(i*7+c+3)*H*.86,r=(26+azar(i+80)*52)*a;if(r<2)continue;g.fillStyle='#fff';g.beginPath();for(let j=0;j<8;j++){const w=j%2?r*.09:r,q=j*Math.PI/4;g.lineTo(X+Math.cos(q)*w,y+Math.sin(q)*w)}g.fill();luz(g,X,y,r*1.5,x.color,.35)}}
 if(k==='bokeh'){g.globalCompositeOperation='screen';for(let i=0;i<13;i++){const r=60+azar(i)*150,X=(azar(i+9)*1.3*W+t*(14+azar(i+3)*30))%(W+400)-200,y=H*azar(i+20)+Math.sin(t*.6+i)*50,a=.1+.13*Math.sin(t*1.1+i*2);if(a<=0)continue;g.fillStyle=rgba(i%3?x.color:'#ffffff',a);g.beginPath();g.arc(X,y,r,0,7);g.fill()}}
 if(k==='confeti'){const C=[x.color,'#f7d038','#2f7df6','#37c6a4','#ffffff','#ff4a6e'];for(let i=0;i<74;i++){const v=330+azar(i)*420,y=((azar(i+7)*2600+t*v)%2300)-190,X=azar(i+13)*W+Math.sin(t*2+i)*60,s=16+azar(i+5)*20;g.save();g.translate(X,y);g.rotate(t*(2+azar(i)*4)+i);g.scale(1,Math.cos(t*6+i));g.fillStyle=C[i%6];if(i%4)g.fillRect(-s/2,-s*.8/2,s,s*.8);else{g.beginPath();g.arc(0,0,s*.45,0,7);g.fill()}g.restore()}}
 if(k==='corazones'){for(let i=0;i<15;i++){const v=110+azar(i)*150,y=H+80-((azar(i+7)*2300+t*v)%2300),X=azar(i+13)*W+Math.sin(t*1.3+i*2)*46,s=.7+azar(i+5)*1.5;g.save();g.translate(X,y);g.scale(s,s);g.rotate(Math.sin(t+i)*.25);g.globalAlpha=.34+.4*azar(i+2);g.fillStyle=i%3?x.color:'#fff';g.beginPath();g.moveTo(0,14);g.bezierCurveTo(-34,-10,-18,-36,0,-17);g.bezierCurveTo(18,-36,34,-10,0,14);g.fill();g.restore()}}
 if(k==='nieve'){g.fillStyle='#fff';for(let i=0;i<95;i++){const r=2.5+azar(i)*9,y=((azar(i+7)*2200+t*(70+r*22))%2060)-60,X=(azar(i+13)*1240+Math.sin(t*.8+i)*44)-80;g.globalAlpha=.35+azar(i+3)*.55;g.beginPath();g.arc(X,y,r,0,7);g.fill()}}
 if(k==='fecha'&&!x.cierre){g.font='400 92px VT323';g.textAlign='right';g.shadowColor='#ff3c00';g.shadowBlur=22*M.e;g.fillStyle='#ffb14a';g.fillText(HOY()[0],W-110,1690)}
 if(k==='rec'&&!x.cierre){g.strokeStyle='#fff';g.lineWidth=5;const m=70,l=90,T=190,B=H-330;for(const[X,y,a,c]of[[m,T,1,1],[W-m,T,-1,1],[m,B,1,-1],[W-m,B,-1,-1]]){g.beginPath();g.moveTo(X+a*l,y);g.lineTo(X,y);g.lineTo(X,y+c*l);g.stroke()}g.font='400 70px VT323';g.fillStyle='#fff';g.shadowColor='#000';g.shadowBlur=8*M.e;g.fillText('REC',m+90,T+78);g.textAlign='right';g.fillText('00:'+String(Math.floor(t)).padStart(2,'0')+':'+String(cu%30).padStart(2,'0'),W-m-34,T+78);if(t%1<.6){g.fillStyle='#ff2d20';g.beginPath();g.arc(m+56,T+58,17,0,7);g.fill()}}
 if(k==='linea'){const p=inOut(paso(.1,1.1,t)),m=46;g.strokeStyle=x.cierre?rgba(x.color,.9):rgba(x.color,.95);g.lineWidth=4;g.setLineDash([(W+H-4*m)*2*p,99999]);g.strokeRect(m,m,W-2*m,H-2*m)}
 g.restore()}
/* ---- transiciones: A sale, B entra, p de 0 a 1 ---- */
export function transicion(k,M,g,p,i,color,t){
 const A=M.A,B=M.B,pon=(img,x=0,y=0,z=1,al=1,r=0)=>{g.save();g.globalAlpha=al;g.translate(W/2+x,H/2+y);if(r)g.rotate(r);g.scale(z,z);g.drawImage(img,-W/2,-H/2,W,H);g.restore()},v=Math.sin(p*Math.PI),q=p<.5?.5*(p*2)**3:1-.5*(2-p*2)**3,n=M.w<200?2:5;
 const mascara=f=>{pon(A);const q=M.ctx(M.C);q.clearRect(0,0,W,H);q.drawImage(B,0,0,W,H);q.globalCompositeOperation='destination-in';f(q);g.drawImage(M.C,0,0,W,H)};
 if(k==='disolver'){const q=inOut(p);pon(A,0,0,1+.05*q);pon(B,0,0,1.05-.05*q,q)}
 else if(k==='cortina')mascara(k=>{const e=inOut(p)*(W+700)-350,m=k.createLinearGradient(e-330,0,e+330,120);m.addColorStop(0,'#000');m.addColorStop(1,'rgba(0,0,0,0)');k.fillStyle=m;k.fillRect(0,0,W,H)});
 else if(k==='latigo'||k==='latigov'){const h=k==='latigo',s=i%2?1:-1;for(let j=0;j<n;j++){const d=(j-n/2)*42*v;pon(A,h?-W*q*s+d:0,h?0:-H*q*s+d,1,1/(j+1));pon(B,h?W*(1-q)*s+d:0,h?0:H*(1-q)*s+d,1,1/(j+1))}}
 else if(k==='zoom'){const o=p<.5;g.fillStyle='#000';g.fillRect(0,0,W,H);for(let j=0;j<n;j++)pon(o?A:B,0,0,(o?mez(1,2,(p*2)**2):mez(1.5,1,sal3(p*2-1)))+j*.05*v,1/(j+1))}
 else if(k==='giro'){const o=p<.5,a=o?(p*2)**2*1.1:-(1-sal3(p*2-1))*1.1;for(let j=0;j<n;j++)pon(o?A:B,0,0,1+1.1*v+.02*j,1/(j+1),a+(j-n/2)*.035*v)}
 else if(k==='glitch'){pon(p<.5?A:B);canales(M,g,g.canvas,34*v);rebana(M,g,g.canvas,12,420*v,Math.floor(t*24)*17);if(p>.3&&p<.7){const o=M.ctx(M.C);o.drawImage(p<.5?B:A,0,0,W,H);for(let j=0;j<5;j++){const y=azar(Math.floor(t*24)+j)*H;g.drawImage(M.C,0,y*M.e,M.w,110*M.e,0,y,W,110)}}}
 else if(k==='quemado'){pon(p<.5?A:B,0,0,1+.05*v);g.save();g.globalCompositeOperation='screen';const e=mez(-.3,1.3,p)*W;luz(g,e,H*.35,1100,'#ff4a00',Math.min(1,v*1.2));luz(g,e-120,H*.7,900,'#ff9d2e',Math.min(1,v*1.2));luz(g,e+60,H*.5,700,'#fff3d0',Math.min(1,v*1.3));g.globalCompositeOperation='source-over';g.fillStyle=`rgba(255,236,205,${Math.max(0,v*1.7-.8)})`;g.fillRect(0,0,W,H);g.restore()}
 else if(k==='flash'){pon(p<.5?A:B,0,0,p<.5?1:1+.06*(1-sal3(p*2-1)));g.fillStyle=`rgba(255,255,255,${p<.5?(p*2)**3:1-sal3(p*2-1)})`;g.fillRect(0,0,W,H)}
 else if(k==='negro'){pon(p<.5?A:B);g.fillStyle=`rgba(0,0,0,${p<.5?inOut(p*2):1-inOut(p*2-1)})`;g.fillRect(0,0,W,H)}
 else if(k==='iris'){pon(A,0,0,1+.06*p);const r=inOut(p)*1130;g.save();g.beginPath();g.arc(W/2,H*.46,r,0,7);g.clip();pon(B,0,0,1.14-.14*inOut(p));g.restore();if(p<.96){g.strokeStyle=rgba(color,1-p);g.lineWidth=26*(1-p)+2;g.beginPath();g.arc(W/2,H*.46,r,0,7);g.stroke()}}
 else if(k==='tiras'){pon(A);const N=6,w=W/N;for(let j=0;j<N;j++){const u=inOut(cl((p-j*.07)/.65)),y=(j%2?-1:1)*H*(1-u);g.save();g.beginPath();g.rect(j*w-1,0,w+2,H);g.clip();g.drawImage(B,0,y,W,H);g.restore()}}
 else if(k==='panel'){const q=inOut(p),D=[['#0a1522',0],[color,.1],['#22303f',.2]];const x0=u=>mez(-900,W+900,u);const poli=(a,b)=>{g.beginPath();g.moveTo(a+420,0);g.lineTo(b+420,0);g.lineTo(b-420,H);g.lineTo(a-420,H);g.closePath()};pon(A);const e=x0(cl(q*1.25-.2));g.save();poli(-4000,e-0);g.clip();pon(B);g.restore();let a=e;for(const[c,d]of D){const b=x0(cl(q*1.25-.2+.07+d*.9));if(b>a){g.fillStyle=c;poli(a-1,b);g.fill()}a=Math.max(a,b)}}
 else if(k==='empuje'){const q=inOut(p);pon(A,-W*.3*q);g.fillStyle=`rgba(8,9,12,${.5*q})`;g.fillRect(0,0,W,H);g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=50*M.e;g.drawImage(B,W*(1-q),0,W,H);g.restore()}
 else if(k==='pixel'){const s=Math.max(1,Math.round(v*70)),w=Math.max(2,Math.round(W/s/1)),h=Math.max(2,Math.round(H/s)),c=M.ctx(M.D);if(s<4){pon(p<.5?A:B);return}c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,M.w,M.h);const ww=Math.min(w,M.w),hh=Math.min(h,M.h);c.drawImage(p<.5?A:B,0,0,ww,hh);g.save();g.imageSmoothingEnabled=false;g.drawImage(M.D,0,0,ww,hh,0,0,W,H);g.restore()}
 else pon(p<.5?A:B)}

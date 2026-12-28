import{Motor,linea,tramos,tiempoVideo,desenfoque,capas,prepararLogo,lz,W,H}from'./motor.js';
import{PLANTILLAS,CATS,LETRAS,TRANS,EFECTOS,FILTROS,MOVS,resuelve}from'./plantillas.js';import{FUENTES,olvida}from'./textos.js';
import{componer,PISTAS,LIBRES,GENEROS,ritmo,SR}from'./musica.js';
import{monta,METAS,demos}from'./facil.js';import{TONOS,prepara,subtitula,graba}from'./voz.js';
const $=s=>document.querySelector(s),el=(t,a={},...h)=>{const e=document.createElement(t);for(const k in a)k.startsWith('on')?e[k]=a[k]:k in e&&k!=='list'?e[k]=a[k]:e.setAttribute(k,a[k]);e.append(...h);return e};
const cfg={estilo:'dinamico',ritmo:'normal',color:PLANTILLAS.dinamico.color,tx:null,tt:null,fil:null,ef:null,mov:null,titulo:'',sub:'',marca:'',contacto:'',musica:'impulso',vol:.9,voz:false,volVoz:1,fx3d:false,cierre:true,logo:null,cancionIni:0,entrada:false,minDur:0,vozG:null,vozDur:0,vozId:0,volG:1,subs:null};
let clips=[],sel=null,tab='estilo',cat='todas',gen='todas',L,t=0,toca=false,cancion=null,mezcla=null,claveM='',fuente=null,ac=null,t0ac=0,id=1;
try{const g=JSON.parse(localStorage.reelpedia||'{}');for(const k of['marca','contacto','color','estilo','ritmo','musica'])if(g[k]&&(k!=='estilo'||PLANTILLAS[g[k]])&&(k!=='musica'||PISTAS[g[k]]||LIBRES[g[k].slice(2)]))cfg[k]=g[k];if(g.logo!==undefined||g.marca!==undefined)cfg.visto=true;if(g.logo){const i=new Image();i.onload=()=>{if(!g.v&&Math.abs(i.width/i.height-1.17)<.03){logoDe('reelpedia.png').catch(()=>{});return}const c=lz(i.width,i.height);c.getContext('2d').drawImage(i,0,0);c.claro=g.claro;c.app=g.app;cfg.logo=c;cambia();panel()};i.src=g.logo}}catch{}
const guarda=()=>{try{localStorage.reelpedia=JSON.stringify({v:3,marca:cfg.marca,contacto:cfg.contacto,color:cfg.color,estilo:cfg.estilo,ritmo:cfg.ritmo,musica:cfg.musica==='propia'?'':cfg.musica,logo:cfg.logo?.toDataURL(),claro:cfg.logo?.claro,app:cfg.logo?.app})}catch{}};
const lienzo=$('#lienzo'),vista=new Motor(540),mini=new Motor(108);

/* ejemplo que se ve antes de elegir fotos */
const demo=[['#0a1522','#ff6a00'],['#22303f','#e01e00'],['#ff8a1f','#22303f']].map((c,i)=>{const z=lz(540,960),g=z.getContext('2d'),a=g.createLinearGradient(0,0,540,960);a.addColorStop(0,c[0]);a.addColorStop(1,c[1]);g.fillStyle=a;g.fillRect(0,0,540,960);
  for(let k=0;k<4;k++){g.globalAlpha=.13;g.fillStyle='#fff';g.beginPath();g.arc(120+k*110,300+(k*(i+2)*97)%430,150-k*22,0,7);g.fill()}return{id:-i-1,tipo:'foto',modo:'llenar',img:z,mini:z,texto:i?'':''}});
const usa=()=>clips.length?clips:demo;
const datos=()=>{const n=usa(),u=n.at(-1);return{cfg:clips.length?cfg:{...cfg,titulo:'Tu reel aquí',sub:'Elige tus fotos y sale solo'},primero:n[0],ultimo:u.borroso||(u.borroso=u.mini?desenfoque(u.mini):null),cuadro:c=>c.tipo==='foto'?c.img:(c.vid.readyState>=2?c.vid:null)}};
const pista=k=>k?.startsWith('l:')?LIBRES[k.slice(2)]:PISTAS[k];
const bpm=()=>cfg.musica==='propia'&&cancion?cancion.bpm:(pista(cfg.musica)||pista(PLANTILLAS[cfg.estilo].m)||PISTAS.seda).bpm;
const libres=new Map;function bajaPista(k){k=k.slice(2);if(!libres.has(k))libres.set(k,fetch('musica/'+k+'.mp3').then(r=>{if(!r.ok)throw new Error('red');return r.arrayBuffer()}).then(b=>new OfflineAudioContext(2,1,SR).decodeAudioData(b)).catch(e=>{libres.delete(k);throw e}));if(libres.size>7)libres.delete(libres.keys().next().value===k?null:libres.keys().next().value);return libres.get(k)}
const vel=()=>resuelve(cfg).mov==='velocidad'&&!cfg.voz?L.b:0;
function cambia(){L=linea(usa(),datos().cfg,bpm());$('#barra').max=L.dur;if(t>L.dur)t=0;$('#crear').disabled=!clips.length;$('#inicio').hidden=!!clips.length;$('#cinta').hidden=!clips.length;if(toca)suena();ver();clearTimeout(cambia.k);cambia.k=setTimeout(()=>{guarda();minis()},250)}

/* ---- sonido ---- */
async function sonido(){
  const v=cfg.voz?tramos(L).filter(x=>x.c.tipo==='video'&&x.c.audio):[],k=JSON.stringify([cfg.musica,L.dur,L.fin,cfg.vol,cfg.volVoz,cfg.cancionIni,cancion?.id,cfg.vozId,cfg.volG,L.v0,v.map(x=>[x.c.id,x.s.t0,x.s.t1,x.c.ini])]);
  if(k===claveM)return mezcla;
  const o=new OfflineAudioContext(2,Math.ceil(L.dur*SR),SR);let hay=false;
  if(cfg.musica!=='nada'){let b,ini=0;if(cfg.musica==='propia'&&cancion){b=cancion.buf;const p=60/cancion.bpm;ini=Math.max(0,cancion.fase+Math.round((cfg.cancionIni-cancion.fase)/p)*p)}else if(cfg.musica.startsWith('l:'))b=await bajaPista(cfg.musica);else b=await componer(PISTAS[cfg.musica]?cfg.musica:'seda',L.dur,L.fin);
    const s=o.createBufferSource(),g=o.createGain(),n=cfg.vol*.95;s.buffer=b;s.loop=cfg.musica.startsWith('l:')||cfg.musica==='propia';g.gain.setValueAtTime(n,0);
    for(const x of v){g.gain.setTargetAtTime(n*.28,Math.max(0,x.s.t0-.1),.08);g.gain.setTargetAtTime(n,x.s.t1,.15)}
    if(cfg.vozG){g.gain.setTargetAtTime(n*.2,Math.max(0,L.v0-.15),.09);g.gain.setTargetAtTime(n,L.v0+cfg.vozDur,.3)}
    if(s.loop){const f=o.createGain();f.gain.setValueAtTime(1,Math.max(0,L.dur-1.2));f.gain.linearRampToValueAtTime(0,L.dur);s.connect(g).connect(f).connect(o.destination)}else s.connect(g).connect(o.destination);s.start(0,ini);hay=true}
  for(const x of v){const s=o.createBufferSource(),g=o.createGain(),d=x.s.t1-x.s.t0;s.buffer=x.c.audio;g.gain.setValueAtTime(0,x.s.t0);g.gain.linearRampToValueAtTime(cfg.volVoz,x.s.t0+.06);g.gain.setValueAtTime(cfg.volVoz,x.s.t1-.08);g.gain.linearRampToValueAtTime(0,x.s.t1);s.connect(g).connect(o.destination);s.start(x.s.t0,x.c.ini,d);hay=true}
  if(cfg.vozG){const s=o.createBufferSource(),g=o.createGain();s.buffer=cfg.vozG;g.gain.value=cfg.volG;s.connect(g).connect(o.destination);s.start(L.v0);hay=true}
  mezcla=hay?await o.startRendering():null;if(mezcla){let m=0;const D=[0,1].map(i=>mezcla.getChannelData(i));for(const d of D)for(let i=0;i<d.length;i++){const v=Math.abs(d[i]);if(v>m)m=v}if(m>.86)for(const d of D)for(let i=0;i<d.length;i++)d[i]*=.86/m}claveM=k;return mezcla}
/* en iPhone, el interruptor de silencio calla el sonido de las páginas; esto lo trata como un reproductor de música */
let mudo=null;function abreSonido(){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
 ac||(ac=new(window.AudioContext||webkitAudioContext)());if(ac.state!=='running')ac.resume().catch(()=>{});
 if(!mudo&&/iP(hone|ad|od)|Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>0){const n=4410,b=new DataView(new ArrayBuffer(44+n));[...'RIFF'].forEach((c,i)=>b.setUint8(i,c.charCodeAt()));b.setUint32(4,36+n,true);[...'WAVEfmt '].forEach((c,i)=>b.setUint8(8+i,c.charCodeAt()));b.setUint32(16,16,true);b.setUint16(20,1,true);b.setUint16(22,1,true);b.setUint32(24,44100,true);b.setUint32(28,44100,true);b.setUint16(32,1,true);b.setUint16(34,8,true);[...'data'].forEach((c,i)=>b.setUint8(36+i,c.charCodeAt()));b.setUint32(40,n,true);for(let i=0;i<n;i++)b.setUint8(44+i,128);mudo=new Audio(URL.createObjectURL(new Blob([b],{type:'audio/wav'})));mudo.loop=true;mudo.setAttribute('playsinline','')}
 mudo?.play().catch(()=>{})}
let turno=0;
async function suena(){const n=++turno;const m=await sonido().catch(e=>{console.warn(e);aviso(e.message==='red'?'Necesito internet la primera vez para bajar esa canción.':'No pude preparar esa música. Prueba con otra.');return null});if(n!==turno||!toca)return;try{fuente?.stop()}catch{}fuente=null;t0ac=ac.currentTime-t;if(m){fuente=ac.createBufferSource();fuente.buffer=m;fuente.connect(ac.destination);fuente.start(0,t)}}
const ICO={si:'<svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true"><path d="M4 2.2v13.6L15.5 9z"/></svg>',no:'<svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true"><path d="M3.5 2.5h4v13h-4zM10.5 2.5h4v13h-4z"/></svg>'};
let pide=0;async function juega(si){const n=++pide;if(si===toca)return;if(si){abreSonido();if(t>=L.dur-.05)t=0;$('#juega').disabled=true;await sonido().catch(()=>{});if(ac.state!=='running')await Promise.race([ac.resume().catch(()=>{}),new Promise(r=>setTimeout(r,700))]);if(ac.state!=='running'){$('#juega').disabled=false;aviso('Toca reproducir otra vez para activar el sonido.');return}$('#juega').disabled=false;if(n!==pide)return;toca=true;await suena();requestAnimationFrame(anda)}else{toca=false;turno++;try{fuente?.stop()}catch{}fuente=null;clips.forEach(c=>c.vid?.pause());mudo?.pause()}
  $('#juega').innerHTML=toca?ICO.no:ICO.si;$('#juega').setAttribute('aria-label',toca?'Pausar':'Reproducir')}
$('#juega').innerHTML=ICO.si;$('#juega').onclick=()=>juega(!toca);

/* ---- vista previa ---- */
const mm=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
function videos(){const v=new Set,T=tramos(L).filter(x=>x.c.tipo==='video');for(const x of T){if(t<x.a||t>x.z||v.has(x.c))continue;const e=x.c.vid,q=tiempoVideo(x.c,x.s,t,vel());v.add(x.c);if(toca){if(Math.abs(e.currentTime-q)>.3&&!e.seeking)e.currentTime=q;if(q>=x.c.fin-.05)e.pause();else{if(e.paused)e.play().catch(()=>{});if(vel()){const r=(tiempoVideo(x.c,x.s,t+.05,vel())-tiempoVideo(x.c,x.s,t-.05,vel()))/.1;e.playbackRate=Math.min(3,Math.max(.25,r||1))}else if(e.playbackRate!==1)e.playbackRate=1}}else if(Math.abs(e.currentTime-q)>.03&&!e.seeking)e.currentTime=q}for(const x of T)if(!v.has(x.c)&&!x.c.vid.paused)x.c.vid.pause()}
function ver(){videos();vista.pinta(lienzo,t,L,datos());$('#barra').value=t;$('#reloj').textContent=mm(t)+' / '+mm(L.dur);const s=L.seg.find(x=>t<x.t1);document.querySelectorAll('#cinta .clip').forEach(b=>b.style.opacity=toca&&s&&!s.cs.some(c=>c.id==b.dataset.id)?.55:1)}
function anda(){if(!toca)return;t=Math.max(0,ac.currentTime-t0ac);if(t>=L.dur){t=L.dur-.01;ver();return juega(false)}ver();requestAnimationFrame(anda)}
$('#barra').oninput=e=>{t=+e.target.value;if(toca)juega(false);ver()};
const irA=c=>{const s=L.seg.find(s=>s.cs.includes(c));if(s&&!toca){t=s.cs.length>1?mez(s,s.tipo==='par'&&s.cs[0]===c?.2:.8):s.t0+Math.min(.9,(s.t1-s.t0)*.6);ver()}},mez=(s,p)=>s.t0+(s.t1-s.t0)*p;
/* arrastrar para encuadrar */
{let d=null;lienzo.onpointerdown=e=>{const s=L.seg.find(x=>t<x.t1);if(!clips.length||!s?.cs.length)return;const c=s.cs.includes(sel)?sel:s.tipo==='par'&&t>mez(s,.5)?s.cs[1]:s.cs[0];d={c,x:e.clientX,y:e.clientY,f:{...(c.foco||{x:.5,y:.5})},m:false};lienzo.setPointerCapture(e.pointerId)};
lienzo.onpointermove=e=>{if(!d)return;const r=lienzo.getBoundingClientRect(),dx=(e.clientX-d.x)/r.width*W,dy=(e.clientY-d.y)/r.height*H;if(!d.m&&Math.hypot(dx,dy)<14)return;d.m=true;if(toca)juega(false);const c=d.c,s=Math.max(W/c.w,H/c.h)*1.08,l=(v,k)=>{const m=Math.min(.5,k/2);return Math.min(1-m,Math.max(m,v))};c.foco={x:l(d.f.x-dx/(c.w*s),W/(c.w*s)),y:l(d.f.y-dy/(c.h*s),H/(c.h*s))};ver()};
lienzo.onpointerup=()=>{if(d&&!d.m)juega(!toca);d=null};lienzo.onpointercancel=()=>d=null}

/* ---- avisos ---- */
let ka;function aviso(tx,fijo,boton){const a=$('#aviso');clearTimeout(ka);a.hidden=!tx;if(!tx)return;a.replaceChildren(tx);if(boton)a.append(el('button',{textContent:boton[0],onclick:()=>{boton[1]();a.hidden=true}}));if(!fijo)ka=setTimeout(()=>a.hidden=true,boton?6000:3600)}

/* ---- cargar archivos ---- */
async function foto(f){let b;try{b=await createImageBitmap(f)}catch{b=new Image();b.src=URL.createObjectURL(f);await b.decode()}
  const k=Math.min(1,(clips.length>9?1700:2100)/Math.max(b.width,b.height)),c=lz(b.width*k,b.height*k),g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(b,0,0,c.width,c.height);b.close?.();return{tipo:'foto',img:c,w:c.width,h:c.height,mini:chica(c)}}
const chica=s=>{const w=s.videoWidth||s.width,h=s.videoHeight||s.height,k=Math.min(1,320/Math.max(w,h)),c=lz(w*k,h*k);c.getContext('2d').drawImage(s,0,0,c.width,c.height);return c};
async function video(f){const v=el('video',{muted:true,playsInline:true,preload:'auto'});v.setAttribute('playsinline','');v.src=URL.createObjectURL(f);
  await new Promise((ok,no)=>{v.onloadeddata=ok;v.onerror=()=>no(new Error('formato'));setTimeout(()=>v.readyState>=1?ok():no(new Error('formato')),9000);v.load();v.play().then(()=>v.pause()).catch(()=>{})});
  await new Promise(ok=>{v.onseeked=ok;setTimeout(ok,2500);v.currentTime=Math.min(.15,v.duration/2)});v.onseeked=()=>{if(!toca&&!haciendo)ver()};
  if(!v.videoWidth)throw new Error('formato');const c={tipo:'video',vid:v,archivo:f,w:v.videoWidth,h:v.videoHeight,dur:v.duration,ini:0,fin:v.duration,mini:chica(v)};
  if(f.size<150e6)f.arrayBuffer().then(b=>(ac||new OfflineAudioContext(2,1,SR)).decodeAudioData(b)).then(a=>{c.audio=a;if(tab==='musica')panel()}).catch(()=>{});return c}
async function entra(fs){fs=[...fs];if(!fs.length)return;let mal=0;const antes=clips.length;const cupo=20-clips.length;if(fs.length>cupo){aviso('Caben hasta 20 fotos y videos por reel.');fs=fs.slice(0,cupo)}
  for(const[i,f]of fs.entries()){aviso(`Cargando ${i+1} de ${fs.length}…`,true);try{const c=f.type.startsWith('video')||/\.(mov|mp4|m4v|webm)$/i.test(f.name)?await video(f):await foto(f);c.id=id++;c.texto='';c.modo=c.w/c.h>1.05&&c.tipo==='foto'?'completa':'llenar';c.borroso=desenfoque(c.mini);clips.push(c)}catch(e){console.warn(e);mal++}}
  aviso(mal?`No pude abrir ${mal===1?'un archivo':mal+' archivos'}. Prueba con JPG, PNG o MP4.`:'');sel=null;t=antes?mez(L.s0,.2):0;cinta();cambia();panel();if(cfg.fx3d)await profundidad();if(!antes&&clips.length&&!toca)ver()}
for(const q of['#archivos0'])$(q).onchange=e=>{const f=[...e.target.files];e.target.value='';entra(f)};
addEventListener('dragover',e=>e.preventDefault());addEventListener('drop',e=>{e.preventDefault();entra(e.dataTransfer.files)});

let en3d=false;
async function profundidad(){if(en3d)return;en3d=true;let n=0,m=0;try{for(;;){const c=clips.find(c=>c.tipo==='foto'&&!c.capas&&!c.sin3d);if(!c||!cfg.fx3d)break;aviso(`Separando la foto ${clips.filter(c=>c.tipo==='foto').indexOf(c)+1} del fondo…`,true);await new Promise(r=>setTimeout(r,40));
  try{const k=await Recorte.corta(c.img),a=Recorte.marco(k);if(a.n>.86||a.n<.01)throw new Error('vacio');c.capas=capas(c.img,k,Recorte.limpia(c.img,k));c.marco=a;n++}catch(e){if(e.message==='red'){aviso('Necesito internet la primera vez para separar el fondo.');cfg.fx3d=false;panel();return}console.warn(e);c.sin3d=true;m++}ver()}
  aviso(m&&!n?'En estas fotos no encontré una pieza clara para separar.':m?`Listo. En ${m} no encontré una pieza clara y quedó normal.`:n?'Profundidad lista.':'')}finally{en3d=false}}

/* ---- cinta ---- */
function cinta(){const z=$('#cinta');z.replaceChildren(...clips.map((c,i)=>{const k=lz(96,120),g=k.getContext('2d'),s=Math.max(96/c.mini.width,120/c.mini.height);g.drawImage(c.mini,48-c.mini.width*s/2,60-c.mini.height*s/2,c.mini.width*s,c.mini.height*s);
  return el('button',{className:'clip'+(c.tipo==='video'?' v':''),'data-id':c.id,'aria-pressed':String(c===sel),'aria-label':`${c.tipo==='video'?'Video':'Foto'} ${i+1}`,onclick:()=>{sel=c;tab='clip';juega(false);irA(c);cinta();panel()}},k,el('small',{textContent:c.tipo==='video'?(c.fin-c.ini).toFixed(1)+' s':i+1}))}),
  el('label',{className:'b sube mas'},'+',el('input',{type:'file',accept:'image/*,video/*',multiple:true,'aria-label':'Agregar más',onchange:e=>{const f=[...e.target.files];e.target.value='';entra(f)}})))}

/* ---- paneles ---- */
const TABS={estilo:'Estilos',efectos:'Efectos',clip:'Clip',texto:'Texto',musica:'Música',logo:'Logo'};
const seg=(ops,v,fn)=>el('div',{className:'seg',role:'group'},...Object.entries(ops).map(([k,n])=>el('button',{textContent:n,'aria-pressed':String(k===v),onclick:()=>{fn(k);panel()}})));
const fila=(n,...h)=>el('div',{className:'fila'},el('span',{className:'et',textContent:n}),...h);
const inter=(n,v,fn,dis)=>el('label',{className:'int'},el('input',{type:'checkbox',checked:v,disabled:!!dis,onchange:e=>fn(e.target.checked)}),n);
const campo=(n,k,o,ph='')=>el('label',{className:'campo'},el('span',{className:'et',textContent:n}),el('input',{type:'text',value:o[k]||'',maxLength:70,placeholder:ph,autocomplete:'off',oninput:e=>{o[k]=e.target.value;cambia();if(o===cfg&&!toca){const f=k==='marca'||k==='contacto'?L.fin:0;if(f!=null){t=f?Math.min(L.dur-.2,f+2.4):Math.min(L.s0.t0+1.9,L.s0.t1-.5);ver()}}}}));
const COL=['#ff6a00','#e8c99a','#e01e00','#37c6a4','#2f7df6','#f7d038','#ff3fa4','#ffffff'];
/* catálogo en movimiento: se dibuja una miniatura por vuelta para no cansar al teléfono */
let mk=[],mi=0,ml={};const T0=performance.now();
function minis(){ml={};mk=document.body.className==='casa'?[...document.querySelectorAll('.metas canvas')]:document.body.className===''&&tab==='estilo'?[...document.querySelectorAll('#estilos canvas')]:[]}
function lineaMini(k,m){const q=k+(m||'');if(ml[q])return ml[q];const P=PLANTILLAS[k],n=m?demos[m]:usa(),cs=[];for(let i=0;i<4;i++)cs.push(n[i%n.length]);const K={estilo:k,ritmo:'normal',color:P.color,titulo:m?METAS[m].vacio:cfg.titulo||P.n,sub:'',cierre:false,fx3d:cfg.fx3d};return ml[q]={K,l:linea(cs,K,pista(P.m).bpm),p:n[0]}}
let quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,ultM=0;
function vueltaM(ts){requestAnimationFrame(vueltaM);if(!mk.length||haciendo||document.hidden||(toca&&ts-ultM<90))return;ultM=ts;const z=$(document.body.className==='casa'?'#facil':'#panel').getBoundingClientRect();for(let j=0;j<mk.length;j++){mi=(mi+1)%mk.length;const c=mk[mi],r=c.getBoundingClientRect();if(r.bottom<z.top||r.top>z.bottom||(quieto&&c.dataset.v))continue;const{K,l,p}=lineaMini(c.dataset.e,c.dataset.m);try{mini.pinta(c,quieto?Math.min(1.7,l.dur*.4):((performance.now()-T0)/1000+mi*.35)%l.dur,l,{cfg:K,primero:p,ultimo:null,cuadro:c=>c.mini});c.dataset.v=1}catch(e){console.warn(e);mk.splice(mi,1)}break}}
requestAnimationFrame(vueltaM);
function pone(k,suena=true,deja=false){if(toca)juega(false);const P=PLANTILLAS[k];Object.assign(cfg,{estilo:k,color:P.color,tx:null,tt:null,fil:null,ef:null,mov:null});if(!deja&&cfg.musica!=='propia'&&cfg.musica!=='nada')cfg.musica=P.m;const an=cfg.fx3d;if(deja)cfg.fx3d=false;if(P.prof&&clips.some(c=>c.tipo==='foto'))cfg.fx3d=true;t=0;cambia();document.querySelectorAll('#estilos button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.k===k)));if(cfg.fx3d&&!an)profundidad();if(suena&&!toca)juega(true)}
const chips=(ops,v,fn,cl='chips')=>el('div',{className:cl,role:'group'},...Object.entries(ops).map(([k,n])=>el('button',{textContent:n,'aria-pressed':String(Array.isArray(v)?v.includes(k):k===v),onclick:()=>{const y=$('#panel').scrollTop;fn(k);panel();$('#panel').scrollTop=y}})));
const parte=(n,...h)=>el('section',{className:'parte'},el('h3',{textContent:n}),...h);
const prueba=()=>{if(!clips.length||toca){cambia();return}cambia();const j=L.seg.indexOf(L.s0),s=L.seg[j+1]||L.s0;t=Math.max(0,s.t0-.6);juega(true)};
const listaM=tras=>el('div',{className:'lista'},...[...Object.entries(PISTAS),...Object.entries(LIBRES).map(([k,p])=>['l:'+k,p])].sort((a,b)=>(b[1].c==='mundo')-(a[1].c==='mundo')).filter(([,p])=>gen==='todas'||p.c===gen).map(([k,p])=>el('button',{'aria-pressed':String(cfg.musica===k),onclick:e=>{juega(false);t=0;cfg.musica=k;document.querySelectorAll('.lista>*').forEach(b=>b.setAttribute('aria-pressed',String(b===e.currentTarget)));cambia();juega(true)}},p.n,el('span',{textContent:p.d||p.a}))),
   el('label',{className:'b sube','aria-pressed':String(cfg.musica==='propia')},cancion?cancion.n:'Mi canción',el('span',{textContent:cancion?'Toca para cambiarla':'Elegir un archivo de audio'}),el('input',{type:'file',accept:'audio/*,.mp3,.m4a,.wav',onchange:async e=>{const f=e.target.files[0];if(!f)return;aviso('Buscando el ritmo…',true);try{const b=await(ac||new OfflineAudioContext(2,1,SR)).decodeAudioData(await f.arrayBuffer());cancion={buf:b,n:f.name.replace(/\.\w+$/,'').slice(0,24),id:id++,...ritmo(b)};cfg.musica='propia';cfg.cancionIni=0;aviso('');cambia();tras()}catch{aviso('No pude abrir ese audio. Prueba con MP3 o M4A.')}}})),
   el('button',{'aria-pressed':String(cfg.musica==='nada'),onclick:()=>{cfg.musica='nada';cambia();tras()}},'Sin música',el('span',{textContent:'Para ponerla en Instagram'})));
const botonVoz=()=>el('div',{className:'fila'},el('button',{style:'background:var(--alto)',textContent:cfg.vozG?'Cambiar mi voz':'Grabar mi voz',onclick:()=>{juega(false);hojaVoz(F.guion())}}),...(cfg.vozG?[el('button',{style:'background:var(--alto)',textContent:'Quitar voz',onclick:()=>{ponVoz(null);panel()}})]:[]));
const PAN={
 estilo:()=>[el('div',{className:'arriba'},chips(CATS,cat,k=>cat=k),el('button',{className:'suerte',textContent:'Sorpréndeme',onclick:()=>{const q=Object.keys(PLANTILLAS).filter(k=>k!==cfg.estilo);pone(q[Math.floor(Math.random()*q.length)]);cat='todas';panel();document.querySelector(`#estilos [data-k="${cfg.estilo}"]`)?.scrollIntoView({block:'nearest'})}})),
  el('div',{id:'estilos'},...Object.entries(PLANTILLAS).filter(([,p])=>cat==='todas'||p.c===cat).map(([k,p])=>{const c=lz(108,192);c.dataset.e=k;return el('button',{'data-k':k,'aria-pressed':String(k===cfg.estilo),onclick:()=>pone(k)},c,el('span',{textContent:p.n}))}))],
 efectos:()=>{const R=resuelve(cfg);return[
  parte('Efectos',chips(EFECTOS,R.ef,k=>{const e=[...resuelve(cfg).ef],i=e.indexOf(k);i<0?e.push(k):e.splice(i,1);cfg.ef=e.slice(-4);prueba()})),
  parte('Filtro de color',chips(FILTROS,R.fil,k=>{cfg.fil=k;cambia()})),
  parte('Transición',chips({auto:'La del estilo',...TRANS},cfg.tt||'auto',k=>{cfg.tt=k==='auto'?null:k;prueba()})),
  parte('Movimiento',chips(MOVS,R.mov,k=>{cfg.mov=k;prueba()}),inter('Profundidad: mueve la pieza aparte del fondo',cfg.fx3d,v=>{cfg.fx3d=v;if(v)profundidad();else ver()},!clips.some(c=>c.tipo==='foto'))),
  parte('Duración de cada foto',seg({corto:'Corta',normal:'Media',largo:'Larga'},cfg.ritmo,k=>{cfg.ritmo=k;cambia()})),
  parte('Color',el('div',{className:'colores'},...COL.map(c=>el('button',{style:`background:${c}`,'aria-label':'Color '+c,'aria-pressed':String(c===cfg.color),onclick:()=>{cfg.color=c;cambia();panel()}})),el('input',{type:'color',value:cfg.color,'aria-label':'Otro color',oninput:e=>{cfg.color=e.target.value;cambia()}})))]},
 clip:()=>{if(!sel||!clips.includes(sel))return[el('p',{className:'ayuda',textContent:clips.length?'Toca una foto o un video de la tira para cambiarlo.':'Primero elige tus fotos y videos.'})];const c=sel,i=clips.indexOf(c),mueve=d=>{clips.splice(i,1);clips.splice(i+d,0,c);cinta();cambia();panel();irA(c)};
  const r=(k,n)=>el('label',{className:'fila rango'},el('span',{className:'et',textContent:n}),el('input',{type:'range',min:0,max:c.dur,step:.05,value:c[k],oninput:e=>{let v=+e.target.value;if(k==='ini')v=Math.min(v,c.fin-.5);else v=Math.max(v,c.ini+.5);v=Math.max(0,Math.min(c.dur,v));e.target.value=c[k]=v;L=linea(usa(),datos().cfg,bpm());if(!toca)c.vid.currentTime=Math.max(0,k==='fin'?v-.05:v),vista.pinta(lienzo,L.seg.find(s=>s.cs.includes(c)).t0+.5,L,datos())},onchange:()=>{cinta();cambia();irA(c)}}));
  return[el('div',{className:'fila'},el('button',{textContent:'← Antes',disabled:!i,style:'background:var(--alto)',onclick:()=>mueve(-1)}),el('button',{textContent:'Después →',disabled:i===clips.length-1,style:'background:var(--alto)',onclick:()=>mueve(1)}),el('button',{textContent:'Quitar',style:'background:var(--alto);color:#ffb09a;margin-left:auto',onclick:()=>{clips.splice(i,1);sel=null;cinta();cambia();panel();aviso('Quitado',false,['Deshacer',()=>{clips.splice(i,0,c);cinta();cambia()}])}})),
   campo('Texto en este clip','texto',c),...(c.tipo==='video'?[r('ini','Empieza'),r('fin','Termina')]:[]),fila('Tamaño',seg({llenar:'Llenar',completa:'Completa'},c.modo,k=>{c.modo=k;cambia();irA(c)})),el('p',{className:'ayuda',textContent:'Arrastra la imagen de arriba para encuadrarla.'})]},
 texto:()=>[campo('Título','titulo',cfg,'Ejemplo: Sonrisa nueva'),campo('Segunda línea','sub',cfg,'Opcional'),parte('Letra',chips({auto:'La del estilo',...LETRAS},cfg.tx||'auto',k=>{cfg.tx=k==='auto'?null:k;cambia();if(!toca){t=Math.min(L.s0.t0+1.9,L.s0.t1-.5);ver()}})),el('p',{className:'ayuda',textContent:'El título sale al principio. Para poner texto en una foto, tócala en la tira.'})],
 musica:()=>[parte('Voz',botonVoz()),chips(GENEROS,gen,k=>gen=k),listaM(()=>panel()),
  ...(cfg.musica==='propia'&&cancion?[fila('Empieza en',el('input',{type:'range',min:0,max:Math.max(0,cancion.buf.duration-L.dur),step:.1,value:cfg.cancionIni,'aria-label':'Dónde empieza la canción',onchange:e=>{cfg.cancionIni=+e.target.value;cambia()}}))]:[]),
  ...(cfg.musica!=='nada'?[fila('Volumen',el('input',{type:'range',min:0,max:1,step:.05,value:cfg.vol,'aria-label':'Volumen de la música',onchange:e=>{cfg.vol=+e.target.value;cambia()}}))]:[]),
  ...(clips.some(c=>c.tipo==='video')?[inter('Usar el sonido de mis videos',cfg.voz,v=>{cfg.voz=v;cambia()},!clips.some(c=>c.audio))]:[]),
  el('p',{className:'ayuda',textContent:'Las pistas con nombre de autor son de dominio público. Las demás las hace la app. Si no oyes nada, sube el volumen del teléfono mientras se reproduce.'})],
 logo:()=>[el('div',{className:'fila'},...(cfg.logo?[el('img',{id:'logoV',src:cfg.logo.toDataURL(),alt:'Tu logo',style:cfg.logo.claro?'background:#0a1522':''})]:[]),el('label',{className:'b sube',style:'background:var(--alto)'},cfg.logo?'Cambiar logo':'Elegir logo',el('input',{type:'file',accept:'image/*',onchange:async e=>{const f=e.target.files[0];if(!f)return;try{if(!await ponLogo(f))return;cambia();panel();if(!toca&&L.fin!=null){t=Math.max(0,L.fin-.3);juega(true)}}catch{aviso('No pude abrir ese logo. Prueba con PNG o JPG.')}}})),...(cfg.logo?[el('button',{textContent:'Quitar',style:'background:var(--alto)',onclick:()=>{cfg.logo=null;cambia();panel()}})]:[])),
  el('div',{className:'fila'},...[['Reelpedia','reelpedia.png'],['Precision 3D','precision.png']].map(([n,u])=>el('button',{textContent:n,onclick:()=>logoDe(u).then(()=>{if(L.fin!=null){t=Math.max(0,L.fin-.2);juega(true)}}).catch(()=>aviso('No pude cargar ese logo.'))}))),
  campo('Nombre','marca',cfg,'Opcional, si no viene en tu logo'),campo('Contacto','contacto',cfg,'WhatsApp, usuario o dirección'),inter('Empezar el video con mi logo',cfg.entrada,v=>{cfg.entrada=v;cambia();if(v){t=0;juega(true)}}),inter('Cerrar el video con mi logo y mis datos',cfg.cierre,v=>{cfg.cierre=v;cambia()})]};
function panel(){$('nav').replaceChildren(...Object.entries(TABS).map(([k,n])=>el('button',{role:'tab',textContent:n,'aria-selected':String(k===tab),onclick:()=>{tab=k;panel()}})));$('#panel').replaceChildren(...PAN[tab]());minis()}

/* ---- crear el MP4 ---- */
let haciendo=false,corta=false;
async function crear(){
  juega(false);const h=$('#hoja'),pr=el('progress',{max:1,value:0}),tx=el('p',{className:'ayuda',textContent:'Preparando…'});corta=false;haciendo=true;let velo;
  h.replaceChildren(el('h2',{textContent:'Creando tu video'}),tx,pr,el('p',{className:'ayuda',textContent:'No cambies de app ni bloquees la pantalla.'}),el('div',{className:'fila'},el('button',{className:'otro',textContent:'Cancelar',onclick:()=>corta=true})));h.oncancel=e=>{e.preventDefault();corta=true};h.showModal();
  try{velo=await navigator.wakeLock?.request('screen')}catch{}
  try{const b=await hacer((p,m)=>{pr.value=p;tx.textContent=m});if(!b){h.close();return}listo(b)}
  catch(e){console.error(e);h.replaceChildren(el('h2',{textContent:'No se pudo crear el video'}),el('p',{className:'ayuda',textContent:e.message==='viejo'?'Este navegador no puede crear videos. Actualiza tu iPhone, o ábrelo en Chrome o Edge en la computadora.':'Prueba con menos fotos o videos más cortos. Tus fotos siguen aquí.'}),el('div',{className:'fila'},el('button',{className:'otro',textContent:'Cerrar',onclick:()=>h.close()})))}
  finally{haciendo=false;velo?.release?.();ver()}}
async function hacer(avisa){
  if(!window.VideoEncoder)throw new Error('viejo');
  const M=await import('./lib/mediabunny.js');let an=W;const br=x=>x===W?10e6:6e6;
  if(!await M.canEncodeVideo('avc',{width:W,height:H,bitrate:br(W)})){an=720;if(!await M.canEncodeVideo('avc',{width:720,height:1280,bitrate:br(720)}))throw new Error('viejo')}
  const au=await sonido();if(au&&!await M.canEncodeAudio('aac',{numberOfChannels:2,sampleRate:SR,bitrate:192000}))(await import('./lib/aac.js')).registerAacEncoder();
  const mo=new Motor(an),lz1=lz(mo.w,mo.h),out=new M.Output({format:new M.Mp4OutputFormat({fastStart:'in-memory'}),target:new M.BufferTarget()}),vs=new M.CanvasSource(lz1,{codec:'avc',bitrate:br(an),keyFrameInterval:2});out.addVideoTrack(vs,{frameRate:30});
  let as;if(au){as=new M.AudioBufferSource({codec:'aac',bitrate:192000});out.addAudioTrack(as)}
  await out.start();if(as){await as.add(au);as.close()}
  const N=Math.round(L.dur*30),D=datos(),it=new Map,act=new Map,abre=[];
  for(const x of tramos(L)){if(x.c.tipo!=='video')continue;const f0=Math.max(0,Math.ceil(x.a*30-1e-6)),f1=Math.min(N-1,Math.floor(x.z*30+1e-6)),ts=[];const inp=new M.Input({source:new M.BlobSource(x.c.archivo),formats:M.ALL_FORMATS}),v=await inp.getPrimaryVideoTrack();abre.push(inp);if(!v||!await v.canDecode()){it.set(x,{f0,f1,lento:true,x});continue}
    const base=await v.getFirstTimestamp();for(let f=f0;f<=f1;f++)ts.push(base+tiempoVideo(x.c,x.s,f/30,vel()));it.set(x,{f0,f1,x,g:new M.CanvasSink(v,{width:Math.min(x.c.w,x.c.w>x.c.h?1920:1080),poolSize:3}).canvasesAtTimestamps(ts)})}
  D.cuadro=c=>c.tipo==='foto'?c.img:act.get(c);
  const ini=performance.now();
  for(let f=0;f<N;f++){if(corta){await out.cancel();return null}
    for(const q of it.values()){const c=q.x.c;if(f<q.f0||f>q.f1)continue;if(q.lento){const v=c.vid;v.pause();const z=tiempoVideo(c,q.x.s,f/30,vel());if(Math.abs(v.currentTime-z)>.01)await new Promise(ok=>{const k=setTimeout(ok,1200);v.addEventListener('seeked',()=>{clearTimeout(k);ok()},{once:true});v.currentTime=z});act.set(c,v)}
      else{const r=await q.g.next();if(r.value)act.set(c,r.value.canvas)}}
    mo.pinta(lz1,f/30,L,D);await vs.add(f/30,1/30);
    if(f%6===0){const p=f/N,s=(performance.now()-ini)/1000;avisa(p,f<18?'Empezando…':`${Math.round(p*100)} %, faltan unos ${Math.max(1,Math.round(s/p*(1-p)))} segundos`);await new Promise(r=>setTimeout(r))}}
  avisa(1,'Guardando…');for(const q of it.values())q.g?.return?.();await out.finalize();abre.forEach(i=>i.dispose?.());return new Blob([out.target.buffer],{type:'video/mp4'})}
function listo(b){const h=$('#hoja'),n='reelpedia.mp4',f=new File([b],n,{type:'video/mp4'}),u=URL.createObjectURL(b);window.__reel=b;let puede=false;try{puede=!!navigator.canShare?.({files:[f]})&&matchMedia('(pointer:coarse)').matches}catch{}
  const baja=el('a',{className:'b'+(puede?' otro':' fuerte'),href:u,download:n,textContent:'Descargar',style:'text-decoration:none'+(puede?'':';color:var(--noche)')});
  const cierra=()=>{h.close();h.querySelector('video')?.pause();setTimeout(()=>URL.revokeObjectURL(u),6e4)};h.oncancel=null;
  h.replaceChildren(el('h2',{textContent:'Tu reel está listo'}),el('p',{className:'ayuda',textContent:`${mm(L.dur)} minutos, ${(b.size/1e6).toFixed(1)} MB.${puede?' Toca Guardar y elige «Guardar video».':''}`}),el('video',{src:u,controls:true,playsInline:true}),el('div',{className:'fila'},...(puede?[el('button',{className:'fuerte',textContent:'Guardar',onclick:()=>navigator.share({files:[f]}).catch(()=>{})})]:[baja]),el('button',{className:'otro',textContent:'Volver a mi reel',onclick:cierra})))}
$('#crear').onclick=crear;
addEventListener('visibilitychange',()=>{if(document.hidden&&toca)juega(false)});
addEventListener('beforeunload',e=>{if(clips.length)e.preventDefault()});
/* ---- mi marca y mi voz ---- */
async function ponLogo(f){try{const b=await createImageBitmap(f),l=prepararLogo(b);if(!l)throw 0;cfg.logo=l;cfg.cierre=true;guarda();return true}catch{aviso('No pude abrir ese logo. Prueba con PNG o JPG.');return false}}
function ponVoz(b,texto){Object.assign(cfg,{vozG:b,vozDur:b?.duration||0,vozId:id++,subs:b&&texto?subtitula(texto,b):null});t=0;cambia()}
function hojaMusica(fin){const h=$('#hoja'),z=el('div',{className:'rueda'}),pinta=()=>{const c=el('div',{className:'chips lleva'},...Object.entries(GENEROS).map(([k,n])=>el('button',{textContent:n,'aria-pressed':String(k===gen),onclick:()=>{gen=k;pinta()}})));z.replaceChildren(c,listaM(pinta));z.scrollTop=0};pinta();h.oncancel=null;h.onclose=()=>{h.onclose=null;fin?.()};h.replaceChildren(el('h2',{textContent:'Música'}),z,el('button',{className:'fuerte ancho',textContent:'Listo',onclick:()=>h.close()}));h.showModal()}
function hojaVoz(guion){const h=$('#hoja');let g=null,crudo=null,limpio=null,tono='natural',texto=hojaVoz.t||guion||'',ver1=true,cuenta=0,oye=null,n=0;
 const calla=()=>{try{oye?.stop()}catch{}oye=null},suelta=()=>{clearInterval(cuenta);calla();g?.cancela();g=null};h.oncancel=null;h.onclose=()=>{h.onclose=null;suelta();if(document.body.className==='')panel()};
 const toque=b=>{calla();abreSonido();oye=ac.createBufferSource();oye.buffer=b;oye.connect(ac.destination);oye.start()};
 const mal=m=>inicio(m);
 function inicio(m){h.replaceChildren(el('h2',{textContent:'Mi voz'}),...(m?[el('p',{className:'mal',role:'alert',textContent:m})]:[]),el('label',{className:'campo'},el('span',{className:'et',textContent:'Qué vas a decir'}),el('textarea',{rows:4,maxLength:600,value:texto,placeholder:'Escribe tu frase para leerla al grabar',oninput:e=>texto=e.target.value})),el('button',{className:'fuerte ancho',textContent:'Grabar',onclick:empieza}),el('div',{className:'fila'},el('label',{className:'b sube otro'},'Usar un audio que ya tengo',el('input',{type:'file',accept:'audio/*,video/mp4,.m4a,.mp3,.ogg,.opus,.wav',onchange:async e=>{const f=e.target.files[0];if(!f)return;try{crudo=await new OfflineAudioContext(2,1,SR).decodeAudioData(await f.arrayBuffer());await procesa()}catch{mal('No pude abrir ese audio. Prueba con MP3 o M4A.')}}}))),el('div',{className:'fila'},...(cfg.vozG?[el('button',{className:'liso',textContent:'Quitar la voz',onclick:()=>{ponVoz(null);h.close()}})]:[]),el('button',{className:'liso',textContent:'Cerrar',onclick:()=>h.close()})))}
 async function empieza(){try{g=await graba()}catch(e){return mal(e.message==='sin'?'Este navegador no deja grabar. Puedes usar un audio que ya tengas.':'Para grabar, permite el micrófono en los ajustes de tu navegador.')}if(!h.open){g.cancela();return}
  const r=el('p',{className:'cuenta',role:'status',textContent:'3'}),b=el('button',{className:'fuerte ancho',textContent:'Terminar',disabled:true,onclick:async()=>{b.disabled=true;clearInterval(cuenta);const k=g;g=null;try{crudo=await k.para();await procesa()}catch{mal('No se escuchó tu voz. Acércate al teléfono y graba otra vez.')}}});h.replaceChildren(el('p',{className:'lee',textContent:texto||'Di lo que quieras'}),r,b);
  let c=3;cuenta=setInterval(()=>{if(--c>0){r.textContent=c;return}clearInterval(cuenta);g.empieza();b.disabled=false;const t0=performance.now();r.classList.add('va');const p=()=>{const s=(performance.now()-t0)/1000;r.textContent='Grabando '+mm(s);if(s>=60)b.click()};p();cuenta=setInterval(p,250)},750)}
 async function procesa(){try{limpio=await prepara(crudo,tono)}catch{return mal('No se escuchó tu voz. Acércate al teléfono y graba otra vez.')}elige();toque(limpio)}
 function elige(){h.replaceChildren(el('h2',{textContent:'¿Cómo quieres que suene?'}),el('div',{className:'chips lleva'},...Object.entries(TONOS).map(([k,q])=>el('button',{textContent:q,'aria-pressed':String(k===tono),onclick:async()=>{tono=k;const m=++n,b=await prepara(crudo,k);if(m!==n||!h.open)return;limpio=b;elige();toque(b)}}))),
   ...(texto.trim()?[inter('Mostrar en pantalla lo que digo',ver1,v=>ver1=v),el('details',{},el('summary',{textContent:'Corregir el texto'}),el('textarea',{rows:3,maxLength:600,value:texto,'aria-label':'Texto en pantalla',oninput:e=>texto=e.target.value}))]:[]),
   el('button',{className:'fuerte ancho',textContent:'Usar esta voz',onclick:()=>{hojaVoz.t=texto;ponVoz(limpio,ver1?texto:'');h.close();juega(true)}}),el('div',{className:'fila'},el('button',{className:'liso',textContent:'Grabar otra vez',onclick:()=>{calla();inicio()}}),el('button',{className:'liso',textContent:'Oír otra vez',onclick:()=>toque(limpio)})))}
 inicio();h.showModal()}
const cuadrito=c=>{const k=lz(96,120),g=k.getContext('2d'),s=Math.max(96/c.mini.width,120/c.mini.height);g.drawImage(c.mini,48-c.mini.width*s/2,60-c.mini.height*s/2,c.mini.width*s,c.mini.height*s);return k};
const F=monta({el,cfg,juega,minis,clips:()=>clips,entra,limpia(){juega(false);clips.forEach(c=>c.vid&&URL.revokeObjectURL(c.vid.src));clips=[];sel=null;hojaVoz.t='';if(cfg.musica==='propia')cfg.musica='impulso';Object.assign(cfg,{vozG:null,vozDur:0,vozId:0,subs:null,titulo:'',sub:'',minDur:7,ritmo:'normal'});cambia();cinta()},ponLogo,pone,cambia,panel,cinta,nombre:()=>PLANTILLAS[cfg.estilo].n+(cfg.musica==='nada'?'':' · '+(cfg.musica==='propia'?cancion.n:pista(cfg.musica).n)),hojaMusica,hojaVoz,crear,mini:cuadrito});
$('#facilB').onclick=()=>{juega(false);clips.length&&F.meta?F.resultado():F.casa()};
Object.assign(window,{__app:{F,entra,cfg,pone,cambia,panel,get L(){return L},get clips(){return clips},ir(x){t=x;ver()},hacer,Motor,datos}});
async function logoDe(u,n){const i=new Image();i.src=u;await i.decode();cfg.logo=prepararLogo(i);cfg.logo.app=u==='reelpedia.png';cfg.cierre=true;cambia();if(tab==='logo')panel();return n}
if(!cfg.visto)logoDe('reelpedia.png').catch(()=>{});
cambia();panel();cinta();F.casa();
{const z=$('#arranque'),b=$('#carga i'),t0=performance.now();let n=0;const T=[...FUENTES.map(f=>document.fonts.load(f)),$('header img').decode?.()].map(p=>Promise.resolve(p).catch(()=>{}).then(()=>{n++;b.style.transform=`scaleX(${n/T.length})`}));
 const fuera=()=>{if(z.classList.contains('fuera'))return;z.classList.add('fuera');document.querySelector('meta[name=theme-color]').content='#0a1522';setTimeout(()=>z.remove(),500)};z.onclick=fuera;
 Promise.race([Promise.all(T),new Promise(r=>setTimeout(r,6000))]).then(()=>setTimeout(fuera,Math.max(0,2300-(performance.now()-t0))))}
Promise.all(FUENTES.map(f=>document.fonts.load(f))).then(()=>{olvida();if(!clips.length&&!toca)t=1.9;ver();minis()});
if('serviceWorker'in navigator&&location.hostname.endsWith('github.io'))navigator.serviceWorker.register('sw.js').catch(()=>{});

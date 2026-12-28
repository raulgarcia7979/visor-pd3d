import{Motor,ESTILOS,RITMOS,linea,tramos,tiempoVideo,desenfoque,capas,prepararLogo,lz,W,H}from'./motor.js';
import{componer,PISTAS,ritmo,SR}from'./musica.js';
const $=s=>document.querySelector(s),el=(t,a={},...h)=>{const e=document.createElement(t);for(const k in a)k.startsWith('on')?e[k]=a[k]:k in e&&k!=='list'?e[k]=a[k]:e.setAttribute(k,a[k]);e.append(...h);return e};
const cfg={estilo:'elegante',ritmo:'normal',color:ESTILOS.elegante.color,titulo:'',sub:'',marca:'',contacto:'',musica:'seda',vol:.9,voz:false,volVoz:1,fx3d:false,cierre:true,logo:null,cancionIni:0};
let clips=[],sel=null,tab='estilo',L,t=0,toca=false,cancion=null,mezcla=null,claveM='',fuente=null,ac=null,t0ac=0,id=1;
try{const g=JSON.parse(localStorage.reelpedia||'{}');for(const k of['marca','contacto','color','estilo','ritmo','musica'])if(g[k]&&(k!=='estilo'||ESTILOS[g[k]])&&(k!=='musica'||PISTAS[g[k]]))cfg[k]=g[k];if(g.logo!==undefined||g.marca!==undefined)cfg.visto=true;if(g.logo){const i=new Image();i.onload=()=>{const c=lz(i.width,i.height);c.getContext('2d').drawImage(i,0,0);c.claro=g.claro;cfg.logo=c;cambia();panel()};i.src=g.logo}}catch{}
const guarda=()=>{try{localStorage.reelpedia=JSON.stringify({marca:cfg.marca,contacto:cfg.contacto,color:cfg.color,estilo:cfg.estilo,ritmo:cfg.ritmo,musica:cfg.musica==='propia'?'':cfg.musica,logo:cfg.logo?.toDataURL(),claro:cfg.logo?.claro})}catch{}};
const lienzo=$('#lienzo'),vista=new Motor(540),mini=new Motor(135);

/* ejemplo que se ve antes de elegir fotos */
const demo=[['#0a1522','#ff6a00'],['#22303f','#e01e00'],['#ff8a1f','#22303f']].map((c,i)=>{const z=lz(540,960),g=z.getContext('2d'),a=g.createLinearGradient(0,0,540,960);a.addColorStop(0,c[0]);a.addColorStop(1,c[1]);g.fillStyle=a;g.fillRect(0,0,540,960);
  for(let k=0;k<4;k++){g.globalAlpha=.13;g.fillStyle='#fff';g.beginPath();g.arc(120+k*110,300+(k*(i+2)*97)%430,150-k*22,0,7);g.fill()}return{id:-i-1,tipo:'foto',modo:'llenar',img:z,mini:z,texto:i?'':''}});
const usa=()=>clips.length?clips:demo;
const datos=()=>{const n=usa(),u=n.at(-1);return{cfg:clips.length?cfg:{...cfg,titulo:'Tu reel aquí',sub:'Elige tus fotos y sale solo'},ultimo:u.borroso||(u.borroso=u.mini?desenfoque(u.mini):null),cuadro:c=>c.tipo==='foto'?c.img:(c.vid.readyState>=2?c.vid:null)}};
const bpm=()=>cfg.musica==='propia'&&cancion?cancion.bpm:(PISTAS[cfg.musica]||PISTAS[ESTILOS[cfg.estilo].musica]).bpm;
function cambia(){L=linea(usa(),datos().cfg,bpm());$('#barra').max=L.dur;if(t>L.dur)t=0;$('#crear').disabled=!clips.length;$('#inicio').hidden=!!clips.length;$('#agrega').hidden=!clips.length;$('#cinta').hidden=!clips.length;if(toca)suena();ver();clearTimeout(cambia.k);cambia.k=setTimeout(()=>{guarda();minis()},250)}

/* ---- sonido ---- */
async function sonido(){
  const v=cfg.voz?tramos(L).filter(x=>x.c.tipo==='video'&&x.c.audio):[],k=JSON.stringify([cfg.musica,L.dur,L.fin,cfg.vol,cfg.volVoz,cfg.cancionIni,cancion?.id,v.map(x=>[x.c.id,x.s.t0,x.s.t1,x.c.ini])]);
  if(k===claveM)return mezcla;
  const o=new OfflineAudioContext(2,Math.ceil(L.dur*SR),SR);let hay=false;
  if(cfg.musica!=='nada'){let b,ini=0;if(cfg.musica==='propia'&&cancion){b=cancion.buf;const p=60/cancion.bpm;ini=Math.max(0,cancion.fase+Math.round((cfg.cancionIni-cancion.fase)/p)*p)}else b=await componer(PISTAS[cfg.musica]?cfg.musica:'seda',L.dur,L.fin);
    const s=o.createBufferSource(),g=o.createGain(),n=cfg.vol*.95;s.buffer=b;g.gain.setValueAtTime(n,0);
    for(const x of v){g.gain.setTargetAtTime(n*.28,Math.max(0,x.s.t0-.1),.08);g.gain.setTargetAtTime(n,x.s.t1,.15)}
    if(cfg.musica==='propia'){const f=o.createGain();f.gain.setValueAtTime(1,Math.max(0,L.dur-1.2));f.gain.linearRampToValueAtTime(0,L.dur);s.connect(g).connect(f).connect(o.destination)}else s.connect(g).connect(o.destination);s.start(0,ini);hay=true}
  for(const x of v){const s=o.createBufferSource(),g=o.createGain(),d=x.s.t1-x.s.t0;s.buffer=x.c.audio;g.gain.setValueAtTime(0,x.s.t0);g.gain.linearRampToValueAtTime(cfg.volVoz,x.s.t0+.06);g.gain.setValueAtTime(cfg.volVoz,x.s.t1-.08);g.gain.linearRampToValueAtTime(0,x.s.t1);s.connect(g).connect(o.destination);s.start(x.s.t0,x.c.ini,d);hay=true}
  mezcla=hay?await o.startRendering():null;if(mezcla){let m=0;const D=[0,1].map(i=>mezcla.getChannelData(i));for(const d of D)for(let i=0;i<d.length;i++){const v=Math.abs(d[i]);if(v>m)m=v}if(m>.86)for(const d of D)for(let i=0;i<d.length;i++)d[i]*=.86/m}claveM=k;return mezcla}
let turno=0;
async function suena(){const n=++turno;const m=await sonido();if(n!==turno||!toca)return;try{fuente?.stop()}catch{}fuente=null;t0ac=ac.currentTime-t;if(m){fuente=ac.createBufferSource();fuente.buffer=m;fuente.connect(ac.destination);fuente.start(0,t)}}
const ICO={si:'<svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true"><path d="M4 2.2v13.6L15.5 9z"/></svg>',no:'<svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true"><path d="M3.5 2.5h4v13h-4zM10.5 2.5h4v13h-4z"/></svg>'};
async function juega(si){if(si===toca)return;if(si){ac||(ac=new(window.AudioContext||webkitAudioContext)());ac.resume();if(t>=L.dur-.05)t=0;$('#juega').disabled=true;await sonido().catch(()=>{});$('#juega').disabled=false;toca=true;await suena();requestAnimationFrame(anda)}else{toca=false;turno++;try{fuente?.stop()}catch{}fuente=null;clips.forEach(c=>c.vid?.pause())}
  $('#juega').innerHTML=toca?ICO.no:ICO.si;$('#juega').setAttribute('aria-label',toca?'Pausar':'Reproducir')}
$('#juega').innerHTML=ICO.si;$('#juega').onclick=()=>juega(!toca);

/* ---- vista previa ---- */
const mm=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
function videos(){const v=new Set;for(const x of tramos(L)){if(x.c.tipo!=='video')continue;const dentro=t>=x.a&&t<=x.z,e=x.c.vid,q=tiempoVideo(x.c,x.s,t);if(dentro){v.add(x.c);if(toca){if(Math.abs(e.currentTime-q)>.3&&!e.seeking)e.currentTime=q;if(q>=x.c.fin-.05)e.pause();else if(e.paused)e.play().catch(()=>{})}else if(Math.abs(e.currentTime-q)>.03&&!e.seeking)e.currentTime=q}else if(!e.paused)e.pause()}}
function ver(){videos();vista.pinta(lienzo,t,L,datos());$('#barra').value=t;$('#reloj').textContent=mm(t)+' / '+mm(L.dur);const s=L.seg.find(x=>t<x.t1);document.querySelectorAll('#cinta .clip').forEach(b=>b.style.opacity=toca&&s&&s.a?.id!=b.dataset.id&&s.b?.id!=b.dataset.id?.55:1)}
function anda(){if(!toca)return;t=Math.max(0,ac.currentTime-t0ac);if(t>=L.dur){t=L.dur-.01;ver();return juega(false)}ver();requestAnimationFrame(anda)}
$('#barra').oninput=e=>{t=+e.target.value;if(toca)juega(false);ver()};
const irA=c=>{const s=L.seg.find(s=>s.a===c||s.b===c);if(s&&!toca){t=s.b===c?mez(s,.8):s.t0+Math.min(.9,(s.t1-s.t0)*.6);ver()}},mez=(s,p)=>s.t0+(s.t1-s.t0)*p;
/* arrastrar para encuadrar */
{let d=null;lienzo.onpointerdown=e=>{const s=L.seg.find(x=>t<x.t1);if(!clips.length||!s?.a)return;const c=s.b&&t>mez(s,.5)?s.b:s.a;d={c,x:e.clientX,y:e.clientY,f:{...(c.foco||{x:.5,y:.5})},m:false};lienzo.setPointerCapture(e.pointerId)};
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
  aviso(mal?`No pude abrir ${mal===1?'un archivo':mal+' archivos'}. Prueba con JPG, PNG o MP4.`:'');sel=null;t=antes?mez(L.seg[0],.2):0;cinta();cambia();panel();if(cfg.fx3d)await profundidad();if(!antes&&clips.length&&!toca)ver()}
for(const q of['#archivos','#archivos0'])$(q).onchange=e=>{const f=[...e.target.files];e.target.value='';entra(f)};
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
const TABS={estilo:'Estilo',clip:'Clip',texto:'Texto',musica:'Música',logo:'Logo'};
const seg=(ops,v,fn)=>el('div',{className:'seg',role:'group'},...Object.entries(ops).map(([k,n])=>el('button',{textContent:n,'aria-pressed':String(k===v),onclick:()=>{fn(k);panel()}})));
const fila=(n,...h)=>el('div',{className:'fila'},el('span',{className:'et',textContent:n}),...h);
const inter=(n,v,fn,dis)=>el('label',{className:'int'},el('input',{type:'checkbox',checked:v,disabled:!!dis,onchange:e=>fn(e.target.checked)}),n);
const campo=(n,k,o,ph='')=>el('label',{className:'campo'},el('span',{className:'et',textContent:n}),el('input',{type:'text',value:o[k]||'',maxLength:70,placeholder:ph,autocomplete:'off',oninput:e=>{o[k]=e.target.value;cambia();if(o===cfg&&!toca){const f=k==='marca'||k==='contacto'?L.fin:0;if(f!=null){t=f?Math.min(L.dur-.2,f+2.4):Math.min(1.9,L.seg[0].t1-.5);ver()}}}}));
const COL=['#ff6a00','#e8c99a','#e01e00','#37c6a4','#2f7df6','#f7d038','#f27ba5','#ffffff'];
function minis(){if(tab!=='estilo')return;document.querySelectorAll('#estilos canvas').forEach(c=>{const e=c.dataset.e,D=datos(),K={...D.cfg,estilo:e,color:e===cfg.estilo?cfg.color:ESTILOS[e].color,titulo:D.cfg.titulo||'Título'},l=linea(usa(),K,100);mini.pinta(c,e==='comparar'?l.seg[0].t0+(l.seg[0].t1-l.seg[0].t0)*.45:Math.min(1.7,l.dur*.5),l,{...D,cfg:K})})}
const PAN={
 estilo:()=>[el('div',{id:'estilos'},...Object.entries(ESTILOS).map(([k,e])=>{const c=lz(135,240);c.dataset.e=k;return el('button',{'aria-pressed':String(k===cfg.estilo),onclick:()=>{const m=cfg.musica===ESTILOS[cfg.estilo].musica;const col=cfg.color===ESTILOS[cfg.estilo].color;cfg.estilo=k;if(m)cfg.musica=e.musica;if(col)cfg.color=e.color;t=0;cambia();panel();if(!toca)juega(true)}},c,el('span',{},el('b',{textContent:e.n}),el('span',{textContent:e.d})))})),
  fila('Duración',seg({corto:'Corta',normal:'Media',largo:'Larga'},cfg.ritmo,k=>{cfg.ritmo=k;cambia()})),
  fila('Color',el('div',{className:'colores'},...COL.map(c=>el('button',{style:`background:${c}`,'aria-label':'Color '+c,'aria-pressed':String(c===cfg.color),onclick:()=>{cfg.color=c;cambia();panel()}})),el('input',{type:'color',value:cfg.color,'aria-label':'Otro color',oninput:e=>{cfg.color=e.target.value;cambia()}}))),
  inter('Profundidad: mueve la pieza aparte del fondo',cfg.fx3d,v=>{cfg.fx3d=v;if(v)profundidad();else{clips.forEach(c=>{c.capas=null;c.sin3d=false});ver()}},!clips.some(c=>c.tipo==='foto'))],
 clip:()=>{if(!sel||!clips.includes(sel))return[el('p',{className:'ayuda',textContent:clips.length?'Toca una foto o un video de la tira para cambiarlo.':'Primero elige tus fotos y videos.'})];const c=sel,i=clips.indexOf(c),mueve=d=>{clips.splice(i,1);clips.splice(i+d,0,c);cinta();cambia();panel();irA(c)};
  const r=(k,n)=>el('label',{className:'fila'},el('span',{className:'et',textContent:n}),el('input',{type:'range',min:0,max:c.dur,step:.05,value:c[k],oninput:e=>{let v=+e.target.value;if(k==='ini')v=Math.min(v,c.fin-.5);else v=Math.max(v,c.ini+.5);v=Math.max(0,Math.min(c.dur,v));e.target.value=c[k]=v;L=linea(usa(),datos().cfg,bpm());if(!toca)c.vid.currentTime=Math.max(0,k==='fin'?v-.05:v),vista.pinta(lienzo,L.seg.find(s=>s.a===c||s.b===c).t0+.5,L,datos())},onchange:()=>{cinta();cambia();irA(c)}}));
  return[el('div',{className:'fila'},el('button',{textContent:'← Antes',disabled:!i,style:'background:var(--alto)',onclick:()=>mueve(-1)}),el('button',{textContent:'Después →',disabled:i===clips.length-1,style:'background:var(--alto)',onclick:()=>mueve(1)}),el('button',{textContent:'Quitar',style:'background:var(--alto);color:#ffb09a;margin-left:auto',onclick:()=>{clips.splice(i,1);sel=null;cinta();cambia();panel();aviso('Quitado',false,['Deshacer',()=>{clips.splice(i,0,c);cinta();cambia()}])}})),
   campo('Texto en este clip','texto',c),...(c.tipo==='video'?[r('ini','Empieza'),r('fin','Termina')]:[]),fila('Tamaño',seg({llenar:'Llenar',completa:'Completa'},c.modo,k=>{c.modo=k;cambia();irA(c)})),el('p',{className:'ayuda',textContent:'Arrastra la imagen de arriba para encuadrarla.'})]},
 texto:()=>[campo('Título','titulo',cfg,'Ejemplo: Sonrisa nueva'),campo('Segunda línea','sub',cfg,'Opcional'),el('p',{className:'ayuda',textContent:'El título sale al principio. Para poner texto en una foto, tócala en la tira.'})],
 musica:()=>[el('div',{className:'lista'},...Object.entries(PISTAS).map(([k,p])=>el('button',{'aria-pressed':String(cfg.musica===k),onclick:()=>{cfg.musica=k;cambia();panel();juega(true)}},p.n,el('span',{textContent:p.d}))),
   el('label',{className:'b sube','aria-pressed':String(cfg.musica==='propia')},cancion?cancion.n:'Mi canción',el('span',{textContent:cancion?'Toca para cambiarla':'Elegir un archivo de audio'}),el('input',{type:'file',accept:'audio/*,.mp3,.m4a,.wav',onchange:async e=>{const f=e.target.files[0];if(!f)return;aviso('Buscando el ritmo…',true);try{const b=await(ac||new OfflineAudioContext(2,1,SR)).decodeAudioData(await f.arrayBuffer());cancion={buf:b,n:f.name.replace(/\.\w+$/,'').slice(0,24),id:id++,...ritmo(b)};cfg.musica='propia';cfg.cancionIni=0;aviso('');cambia();panel()}catch{aviso('No pude abrir ese audio. Prueba con MP3 o M4A.')}}})),
   el('button',{'aria-pressed':String(cfg.musica==='nada'),onclick:()=>{cfg.musica='nada';cambia();panel()}},'Sin música',el('span',{textContent:'Para ponerla en Instagram'}))),
  ...(cfg.musica==='propia'&&cancion?[fila('Empieza en',el('input',{type:'range',min:0,max:Math.max(0,cancion.buf.duration-L.dur),step:.1,value:cfg.cancionIni,'aria-label':'Dónde empieza la canción',onchange:e=>{cfg.cancionIni=+e.target.value;cambia()}}))]:[]),
  ...(cfg.musica!=='nada'?[fila('Volumen',el('input',{type:'range',min:0,max:1,step:.05,value:cfg.vol,'aria-label':'Volumen de la música',onchange:e=>{cfg.vol=+e.target.value;cambia()}}))]:[]),
  ...(clips.some(c=>c.tipo==='video')?[inter('Usar el sonido de mis videos',cfg.voz,v=>{cfg.voz=v;cambia()},!clips.some(c=>c.audio))]:[]),
  el('p',{className:'ayuda',textContent:'La música de la app es propia, sin derechos de terceros. Si no oyes nada en el iPhone, quita el modo silencio.'})],
 logo:()=>[el('div',{className:'fila'},...(cfg.logo?[el('img',{id:'logoV',src:cfg.logo.toDataURL(),alt:'Tu logo',style:cfg.logo.claro?'background:#0a1522':''})]:[]),el('label',{className:'b sube',style:'background:var(--alto)'},cfg.logo?'Cambiar logo':'Elegir logo',el('input',{type:'file',accept:'image/*',onchange:async e=>{const f=e.target.files[0];if(!f)return;try{const b=await createImageBitmap(f);cfg.logo=prepararLogo(b);cfg.cierre=true;if(!cfg.logo)throw 0;cambia();panel();if(!toca&&L.fin!=null){t=Math.max(0,L.fin-.3);juega(true)}}catch{aviso('No pude abrir ese logo. Prueba con PNG o JPG.')}}})),...(cfg.logo?[el('button',{textContent:'Quitar',style:'background:var(--alto)',onclick:()=>{cfg.logo=null;cambia();panel()}})]:[])),
  el('div',{className:'fila'},...[['Ivantra','ivantra.png'],['Precision 3D','precision.png']].map(([n,u])=>el('button',{textContent:n,onclick:()=>logoDe(u).then(()=>{if(L.fin!=null){t=Math.max(0,L.fin-.2);juega(true)}}).catch(()=>aviso('No pude cargar ese logo.'))}))),
  campo('Nombre','marca',cfg,'Opcional, si no viene en tu logo'),campo('Contacto','contacto',cfg,'WhatsApp, usuario o dirección'),inter('Cerrar el video con mi logo y mis datos',cfg.cierre,v=>{cfg.cierre=v;cambia()})]};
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
  for(const x of tramos(L)){if(x.c.tipo!=='video')continue;const f0=Math.max(0,Math.ceil(x.a*30-1e-6)),f1=Math.min(N-1,Math.floor(x.z*30+1e-6)),ts=[];const inp=new M.Input({source:new M.BlobSource(x.c.archivo),formats:M.ALL_FORMATS}),v=await inp.getPrimaryVideoTrack();abre.push(inp);if(!v||!await v.canDecode()){it.set(x.c,{f0,f1,lento:true,x});continue}
    const base=await v.getFirstTimestamp();for(let f=f0;f<=f1;f++)ts.push(base+tiempoVideo(x.c,x.s,f/30));it.set(x.c,{f0,f1,x,g:new M.CanvasSink(v,{width:Math.min(x.c.w,x.c.w>x.c.h?1920:1080),poolSize:3}).canvasesAtTimestamps(ts)})}
  D.cuadro=c=>c.tipo==='foto'?c.img:act.get(c);
  const ini=performance.now();
  for(let f=0;f<N;f++){if(corta){await out.cancel();return null}
    for(const[c,q]of it){if(f<q.f0||f>q.f1)continue;if(q.lento){const v=c.vid;v.pause();const z=tiempoVideo(c,q.x.s,f/30);if(Math.abs(v.currentTime-z)>.01)await new Promise(ok=>{const k=setTimeout(ok,1200);v.addEventListener('seeked',()=>{clearTimeout(k);ok()},{once:true});v.currentTime=z});act.set(c,v)}
      else{const r=await q.g.next();if(r.value)act.set(c,r.value.canvas)}}
    mo.pinta(lz1,f/30,L,D);await vs.add(f/30,1/30);
    if(f%6===0){const p=f/N,s=(performance.now()-ini)/1000;avisa(p,f<18?'Empezando…':`${Math.round(p*100)} %, faltan unos ${Math.max(1,Math.round(s/p*(1-p)))} segundos`);await new Promise(r=>setTimeout(r))}}
  avisa(1,'Guardando…');for(const q of it.values())q.g?.return?.();await out.finalize();abre.forEach(i=>i.dispose?.());return new Blob([out.target.buffer],{type:'video/mp4'})}
function listo(b){const h=$('#hoja'),n='reelpedia.mp4',f=new File([b],n,{type:'video/mp4'}),u=URL.createObjectURL(b);window.__reel=b;let puede=false;try{puede=!!navigator.canShare?.({files:[f]})&&matchMedia('(pointer:coarse)').matches}catch{}
  const baja=el('a',{className:'b'+(puede?' otro':' fuerte'),href:u,download:n,textContent:'Descargar',style:'text-decoration:none'+(puede?'':';color:var(--noche)')});
  const cierra=()=>{h.close();h.querySelector('video')?.pause();setTimeout(()=>URL.revokeObjectURL(u),6e4)};h.oncancel=null;
  h.replaceChildren(el('h2',{textContent:'Tu reel está listo'}),el('p',{className:'ayuda',textContent:`${mm(L.dur)} minutos, ${(b.size/1e6).toFixed(1)} MB.${puede?' Toca Guardar y elige «Guardar video».':''}`}),el('video',{src:u,controls:true,playsInline:true}),el('div',{className:'fila'},...(puede?[el('button',{className:'fuerte',textContent:'Guardar',onclick:()=>navigator.share({files:[f]}).catch(()=>{})})]:[baja]),el('button',{className:'otro',textContent:'Seguir editando',onclick:cierra})))}
$('#crear').onclick=crear;
addEventListener('visibilitychange',()=>{if(document.hidden&&toca)juega(false)});
addEventListener('beforeunload',e=>{if(clips.length)e.preventDefault()});
Object.assign(window,{__app:{entra,cfg,cambia,panel,get L(){return L},get clips(){return clips},ir(x){t=x;ver()},hacer,Motor,datos}});
async function logoDe(u,n){const i=new Image();i.src=u;await i.decode();cfg.logo=prepararLogo(i);cfg.cierre=true;cambia();if(tab==='logo')panel();return n}
if(!cfg.visto)logoDe('ivantra.png').catch(()=>{});
cambia();panel();cinta();
Promise.all(['400 20px Anton','400 20px "Bodoni Moda"','italic 400 20px "Bodoni Moda"','700 20px Bricolage'].map(f=>document.fonts.load(f))).then(()=>{vista.fz.clear();mini.fz.clear();if(!clips.length&&!toca)t=1.9;ver();minis()});
if('serviceWorker'in navigator&&location.hostname.endsWith('github.io'))navigator.serviceWorker.register('sw.js').catch(()=>{});

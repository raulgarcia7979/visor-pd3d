// Voz grabada por la persona: limpieza, tono y palabras en pantalla.
export const TONOS={natural:'Natural',locutor:'Locutor',grave:'Grave',ardilla:'Ardilla',eco:'Con eco',telefono:'Teléfono'};
const SR=44100;
const energia=b=>{const d=b.getChannelData(0),h=Math.round(b.sampleRate*.02),n=Math.floor(d.length/h),e=new Float32Array(n);let mx=0;for(let i=0;i<n;i++){let s=0;for(let j=i*h;j<(i+1)*h;j++)s+=d[j]*d[j];e[i]=Math.sqrt(s/h)}for(let i=1;i<n-1;i++){const v=(e[i-1]+e[i]+e[i+1])/3;if(v>mx)mx=v}return{e,mx,h:h/b.sampleRate}};
/* quita el silencio de las orillas, empareja el volumen y aplica el tono */
export async function prepara(buf,tono='natural'){
 const{e,mx,h}=energia(buf);if(mx<.004)throw new Error('silencio');const u=mx*.09;let a=0,z=e.length-1;while(a<z&&e[a]<u)a++;while(z>a&&e[z]<u)z--;
 const ini=Math.max(0,a*h-.12),fin=Math.min(buf.duration,(z+1)*h+.2),v={grave:.84,ardilla:1.42}[tono]||1,d=(fin-ini)/v,cola=tono==='eco'?.7:.05;if(fin-ini<.3)throw new Error('silencio');
 const c=new OfflineAudioContext(2,Math.ceil((d+cola)*SR),SR),s=c.createBufferSource(),hp=c.createBiquadFilter(),k=c.createDynamicsCompressor(),g=c.createGain();s.buffer=buf;s.playbackRate.value=v;hp.type='highpass';hp.frequency.value=tono==='telefono'?420:85;k.threshold.value=tono==='locutor'?-30:-24;k.ratio.value=tono==='locutor'?6:3.5;k.attack.value=.004;k.release.value=.16;let u2=s.connect(hp);
 const f=(t,fr,ga,q=1)=>{const x=c.createBiquadFilter();x.type=t;x.frequency.value=fr;x.gain.value=ga;x.Q.value=q;u2=u2.connect(x)};
 if(tono==='locutor'){f('lowshelf',190,6);f('peaking',420,-3);f('peaking',3300,4)}else if(tono==='telefono')f('lowpass',3000,0);else f('peaking',3000,2.5,.8);
 u2.connect(k).connect(g).connect(c.destination);if(tono==='eco'){const e1=c.createDelay(1),r=c.createGain();e1.delayTime.value=.23;r.gain.value=.36;g.connect(e1).connect(r).connect(c.destination);r.connect(e1)}s.start(0,ini,fin-ini);
 const o=await c.startRendering();let p=0;for(let i=0;i<2;i++)for(const x of o.getChannelData(i))p=Math.max(p,Math.abs(x));for(let i=0;i<2;i++){const D=o.getChannelData(i);for(let j=0;j<D.length;j++)D[j]*=.92/Math.max(p,.01)}return o}
/* reparte las palabras del guion sobre los momentos en que sí hay voz */
export function subtitula(texto,buf){
 const P=texto.trim().split(/\s+/).filter(Boolean);if(!P.length)return[];const{e,mx,h}=energia(buf),act=[];for(let i=0;i<e.length;i++)if(e[i]>mx*.11)act.push(i*h);if(!act.length)return[];
 const peso=w=>w.replace(/[^\p{L}\p{N}]/gu,'').length+1.6+(/[.,;:!?…]$/.test(w)?1:0),tot=P.reduce((s,w)=>s+peso(w),0),en=q=>act[Math.min(act.length-1,Math.max(0,Math.floor(q*act.length)))];let ac=0;
 const W=P.map(w=>{const a=en(ac/tot);ac+=peso(w);return{w,a,z:en(ac/tot)}});const G=[];let g=[];W.forEach((w,i)=>{g.push(w);const l=g.reduce((s,x)=>s+x.w.length+1,0);if(g.length>=4||l>=19||/[.,;:!?…]$/.test(w.w)||i===W.length-1){G.push({a:g[0].a,z:g.at(-1).z,p:g});g=[]}});
 G.forEach((x,i)=>x.z=G[i+1]?G[i+1].a:x.z+.5);return G}
/* graba con el micrófono */
export async function graba(){
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw new Error('sin');try{if(navigator.audioSession)navigator.audioSession.type='play-and-record'}catch{}
 const s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:true,autoGainControl:true}}),t=['audio/mp4','audio/webm;codecs=opus','audio/webm'].find(x=>MediaRecorder.isTypeSupported(x)),m=new MediaRecorder(s,t?{mimeType:t,audioBitsPerSecond:128000}:{}),B=[];m.ondataavailable=e=>e.data.size&&B.push(e.data);
 const fin=()=>{s.getTracks().forEach(x=>x.stop());try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}};
 return{empieza:()=>m.start(250),cancela(){try{m.stop()}catch{}fin()},para:()=>new Promise((ok,no)=>{m.onstop=async()=>{fin();try{const b=await new Blob(B,{type:m.mimeType}).arrayBuffer();ok(await new OfflineAudioContext(2,1,SR).decodeAudioData(b))}catch(e){no(e)}};m.stop()})}}

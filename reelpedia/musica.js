// Música propia, hecha con sonidos generados aquí mismo. No usa grabaciones de nadie.
export const PISTAS={
 seda:{n:'Seda',d:'Suave y elegante',bpm:84},
 impulso:{n:'Impulso',d:'Rápida, con golpe',bpm:124},
 calle:{n:'Calle',d:'Urbana y relajada',bpm:92},
 cine:{n:'Cine',d:'Lenta, que va creciendo',bpm:72}};
const SR=44100,hz=m=>440*2**((m-69)/12);
const ACORDES={seda:[[57,60,64,67],[53,57,60,64],[48,55,60,64],[55,59,62,67]],impulso:[[57,60,64],[53,57,60],[60,64,67],[55,59,62]],calle:[[50,57,60,65],[55,58,62,65],[48,55,58,63],[53,57,60,64]],cine:[[50,57,62,65],[46,53,58,62],[53,57,60,65],[48,55,60,64]]};
let ruidoB=null;
const ruido=c=>{if(!ruidoB){ruidoB=c.createBuffer(1,SR,SR);const d=ruidoB.getChannelData(0);let s=7;for(let i=0;i<d.length;i++){s=(s*16807)%2147483647;d[i]=s/1073741823-1}}return ruidoB};
function eco(c,seg){const b=c.createBuffer(2,SR*seg,SR);for(let k=0;k<2;k++){const d=b.getChannelData(k);let s=11+k*31;for(let i=0;i<d.length;i++){s=(s*16807)%2147483647;d[i]=(s/1073741823-1)*(1-i/d.length)**3}}const v=c.createConvolver();v.buffer=b;return v}
/* devuelve un AudioBuffer con la duración pedida */
export async function componer(id,dur,fin){
  const c=new OfflineAudioContext(2,Math.ceil(dur*SR),SR),T=PISTAS[id],b=60/T.bpm,A=ACORDES[id];
  const sal=c.createGain(),lim=c.createDynamicsCompressor();lim.threshold.value=-10;lim.ratio.value=8;lim.attack.value=.004;lim.release.value=.16;{const f=c.createGain();f.gain.value=.78;sal.connect(lim).connect(f).connect(c.destination)};
  const rev=eco(c,id==='cine'?3:1.9),rg=c.createGain();rg.gain.value=id==='impulso'?.16:.34;rev.connect(rg).connect(sal);
  sal.gain.setValueAtTime(.9,0);sal.gain.setValueAtTime(.9,Math.max(0,dur-1));sal.gain.linearRampToValueAtTime(.0001,dur);
  const env=(t,a,p,d,dest)=>{const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(p,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);g.connect(dest);return g};
  const osc=(tipo,f,t,d,dest,det=0)=>{if(t>=dur)return;const o=c.createOscillator();o.type=tipo;o.frequency.value=f;o.detune.value=det;o.connect(dest);o.start(t);o.stop(Math.min(dur,t+d));return o};
  const bombo=(t,p=.95)=>{if(t>=dur)return;const g=env(t,.002,p,.32,sal),o=osc('sine',150,t,.4,g);o.frequency.setValueAtTime(155,t);o.frequency.exponentialRampToValueAtTime(44,t+.11)};
  const golpe=(t,p,f,d,q=.8,tipo='bandpass',e=0)=>{if(t>=dur)return;const n=c.createBufferSource(),x=c.createBiquadFilter();n.buffer=ruido(c);n.loop=true;x.type=tipo;x.frequency.value=f;x.Q.value=q;const g=env(t,.001,p,d,sal);n.connect(x).connect(g);if(e){const h=c.createGain();h.gain.value=e;g.connect(h).connect(rev)}n.start(t);n.stop(Math.min(dur,t+d+.05))};
  const tecla=(m,t,p,d,tipo='triangle')=>{if(t>=dur)return;const g=env(t,.006,p,d,sal);g.connect(rev);osc(tipo,hz(m),t,d+.1,g);const h=env(t,.003,p*.35,d*.35,sal);osc('sine',hz(m)*2,t,d,h);h.connect(rev)};
  const colchon=(ns,t,d,p,corte)=>{if(t>=dur)return;const f=c.createBiquadFilter(),g=c.createGain();f.type='lowpass';f.Q.value=.6;f.frequency.setValueAtTime(corte*.6,t);f.frequency.linearRampToValueAtTime(corte,t+d*.6);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(p,t+Math.min(.5,d*.25));g.gain.setValueAtTime(p,t+d*.85);g.gain.linearRampToValueAtTime(.0001,t+d+.25);f.connect(g).connect(sal);g.connect(rev);ns.forEach(m=>{osc('sawtooth',hz(m),t,d+.3,f,-7);osc('sawtooth',hz(m),t,d+.3,f,8)})};
  const bajo=(m,t,d,p,tipo='sine')=>{if(t>=dur)return;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=380;const g=env(t,.012,p,d,sal);f.connect(g);osc(tipo,hz(m),t,d+.1,f);osc('sine',hz(m),t,d+.1,g)};
  const barras=Math.ceil(dur/(4*b));
  for(let k=0;k<barras;k++){const t=k*4*b,ac=A[k%4],raiz=ac[0]-12,quieta=t+4*b>dur-1.2,sube=Math.min(1,.45+k*.2);
    if(id==='seda'){colchon(ac,t,4*b,.05,900+k*130);bajo(raiz-0,t,3.4*b,.34);
      [0,2,1,3,2,1,3,2].forEach((n,i)=>tecla(ac[n%ac.length]+12,t+i*b/2,(i%4?.085:.14),1.1));
      if(k>0&&!quieta){bombo(t,.5);bombo(t+2*b,.42);for(let i=0;i<8;i++)golpe(t+i*b/2,i%2?.05:.025,8200,.05,.7,'highpass');golpe(t+b,.12,1900,.13,.9,'bandpass',.6);golpe(t+3*b,.12,1900,.13,.9,'bandpass',.6)}}
    if(id==='impulso'){colchon(ac.map(n=>n+12),t,4*b,.028*sube,1500+k*300);
      for(let i=0;i<4;i++){if(!quieta||i<1)bombo(t+i*b,.95);if(!quieta){golpe(t+(i+.5)*b,.16,7800,.07,.7,'highpass');if(i%2)golpe(t+i*b,.42,1700,.16,.7,'bandpass',.35)}}
      for(let i=0;i<8;i++)if(i%2||i===4)bajo(raiz+(i===7?12:0),t+i*b/2,.2,.42,'sawtooth');
      [0,3,6,8,11,14].forEach((s,i)=>tecla(ac[i%3]+12+(i%4===3?12:0),t+s*b/4,.12*sube,.24,'square'))}
    if(id==='calle'){const sw=.06*b;colchon(ac,t,4*b,.04,760);
      [0,1.5,2.5].forEach(x=>!quieta&&bombo(t+x*b,.9));[1,3].forEach(x=>!quieta&&golpe(t+x*b,.5,1500,.17,.6,'bandpass',.3));
      if(!quieta)for(let i=0;i<8;i++)golpe(t+i*b/2+(i%2?sw:0),i%2?.07:.11,8800,.05,.7,'highpass');
      [[0,.7],[1.5,.4],[2.5,.9]].forEach(([x,d])=>bajo(raiz-(raiz>40?12:0)+12,t+x*b,d,.5));
      ac.forEach((m,i)=>{tecla(m+12,t+i*.012,.09,1.2);tecla(m+12,t+2.75*b+i*.012,.07,.6)})}
    if(id==='cine'){colchon([ac[0]-12,...ac],t,4*b,.042*sube,600+k*420);bajo(raiz,t,3.6*b,.42);
      ac.concat(ac).forEach((m,i)=>tecla(m+12,t+i*b/2,.1*sube,1.6));
      if(k>0){bombo(t,.9);golpe(t,.2,240,.7,.5,'lowpass',.8)}
      if(k>1&&!quieta)for(let i=0;i<8;i++)if(i%4!==0)golpe(t+i*b/2,.1*sube,320,.12,1.2,'bandpass',.4)}}
  /* golpe donde entra el cierre */
  if(fin&&fin<dur-.3){bombo(fin,1);golpe(fin,.3,5200,1.3,.4,'highpass',.7);const n=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),t0=Math.max(0,fin-1.2);n.buffer=ruido(c);n.loop=true;f.type='bandpass';f.Q.value=1.1;f.frequency.setValueAtTime(500,t0);f.frequency.exponentialRampToValueAtTime(7000,fin);g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(.17,fin);g.gain.linearRampToValueAtTime(.0001,fin+.04);n.connect(f).connect(g).connect(sal);n.start(t0);n.stop(fin+.05)}
  return c.startRendering()}
/* calcula el ritmo de una canción propia */
export function ritmo(buf){
  const d=buf.getChannelData(0),sr=buf.sampleRate,p=512,n=Math.min(Math.floor(d.length/p),Math.floor(sr*60/p)),e=new Float32Array(n);
  let u=0;for(let i=0;i<n;i++){let s=0;for(let j=i*p;j<(i+1)*p;j+=2){const v=d[j]-(d[j-2]||0)*.6;s+=v*v}s=Math.log1p(s*50);e[i]=Math.max(0,s-u);u=s}
  const f=sr/p;let mejor=0,bpm=100;for(let q=75;q<=150;q+=.5){const L=60/q*f;let s=0;for(let i=0;i+2*L+1<n;i++){const a=i+L,b=i+2*L,ia=a|0,ib=b|0;s+=e[i]*(e[ia]*(1-a+ia)+e[ia+1]*(a-ia))+.5*e[i]*(e[ib]*(1-b+ib)+e[ib+1]*(b-ib))}s*=1-Math.abs(q-108)/260;if(s>mejor){mejor=s;bpm=q}}
  const L=60/bpm*f;let fase=0,m=0;for(let o=0;o<L;o++){let s=0;for(let i=o;i<n;i+=L)s+=e[i|0];if(s>m){m=s;fase=o}}
  return{bpm,fase:fase/f}}
export {SR};

// Música propia, hecha con sonidos generados aquí mismo. No usa grabaciones de nadie.
export const PISTAS={
 impulso:{n:'Impulso',d:'House con golpe',bpm:124,c:'ritmo'},
 phonk:{n:'Phonk',d:'Grave y agresiva',bpm:132,c:'ritmo'},
 trap:{n:'Trap',d:'Bajos y platillos',bpm:140,c:'ritmo'},
 retro80:{n:'Retro 80',d:'Sintetizadores',bpm:104,c:'ritmo'},
 reggaeton:{n:'Reguetón',d:'Ritmo dembow',bpm:94,c:'mundo'},
 sonidera:{n:'Cumbia sonidera',d:'Para bailar',bpm:92,c:'mundo'},
 fiesta:{n:'Cumbia fiesta',d:'Alegre y rápida',bpm:100,c:'mundo'},
 nortena:{n:'Norteña',d:'Acordeón y bajo sexto',bpm:118,c:'mundo'},
 bachata:{n:'Bachata',d:'Guitarra y bongó',bpm:126,c:'mundo'},
 salsa:{n:'Salsa',d:'Piano y clave',bpm:96,c:'mundo'},
 perreo:{n:'Perreo',d:'Dembow pesado',bpm:100,c:'mundo'},
 calle:{n:'Calle',d:'Urbana y relajada',bpm:92,c:'funk'},
 lofi:{n:'Lofi',d:'Tranquila, para fondo',bpm:78,c:'calma'},
 seda:{n:'Seda',d:'Suave y elegante',bpm:84,c:'calma'},
 cine:{n:'Cine',d:'Lenta, va creciendo',bpm:72,c:'epica'}};
export const GENEROS={todas:'Todas',ritmo:'Con ritmo',alegre:'Alegre',funk:'Funk',mundo:'Latina',calma:'Tranquila',epica:'Emotiva'};
/* Dominio publico (CC0), del archivo de FreePD.com. */
export const LIBRES={
 'sambaal':{n:"Sambaal",a:"Malaventura",c:'mundo',bpm:105.15},
 'beat-one':{n:"Beat One",a:"Kevin MacLeod",c:'ritmo',bpm:119.99},
 'arpent':{n:"Arpent",a:"Kevin MacLeod",c:'ritmo',bpm:120.03},
 'hear-what-they-say':{n:"Hear What They Say",a:"Kevin MacLeod",c:'ritmo',bpm:115.95},
 'blippy-trance':{n:"Blippy Trance",a:"Kevin MacLeod",c:'ritmo',bpm:100.03},
 'uberpunch':{n:"Uberpunch",a:"Alexander Nakarada",c:'ritmo',bpm:74.93},
 'soundtrack-from-the-starcourt-mall':{n:"Starcourt Mall",a:"Bryan Teoh",c:'ritmo',bpm:103.05},
 'funshine':{n:"Funshine",a:"Kevin MacLeod",c:'alegre',bpm:96.01},
 'city-sunshine':{n:"City Sunshine",a:"Kevin MacLeod",c:'alegre',bpm:85.01},
 'be-chillin':{n:"Be Chillin",a:"Alexander Nakarada",c:'alegre',bpm:133.97},
 'pickled-pink':{n:"Pickled Pink",a:"Kevin MacLeod",c:'alegre',bpm:100.01},
 'limit-70':{n:"Limit 70",a:"Kevin MacLeod",c:'alegre',bpm:102.66},
 'and-just-like-that':{n:"And Just Like That",a:"Bryan Teoh",c:'alegre',bpm:124.03},
 'wakka-wakka':{n:"Wakka Wakka",a:"Bryan Teoh",c:'alegre',bpm:124.99},
 'funky-energy-loop':{n:"Funky Energy Loop",a:"Kevin MacLeod",c:'funk',bpm:114.97},
 'funkeriffic':{n:"Funkeriffic",a:"Kevin MacLeod",c:'funk',bpm:112.01},
 'groovin':{n:"Groovin",a:"Brian Boyko",c:'funk',bpm:79.99},
 'downtown-boogie':{n:"Downtown Boogie",a:"Bryan Teoh",c:'funk',bpm:105.01},
 'gotta-keep-on-movin':{n:"Gotta Keep On Movin",a:"Bryan Teoh",c:'funk',bpm:110.01},
 'patron-saint-of-heists':{n:"Patron Saint of Heists",a:"Bryan Teoh",c:'funk',bpm:84.99},
 'cumbish':{n:"Cumbish",a:"Kevin MacLeod",c:'mundo',bpm:119.97},
 'be-jammin':{n:"Be Jammin",a:"Alexander Nakarada",c:'mundo',bpm:74.49},
 'bollywood-groove':{n:"Bollywood Groove",a:"Kevin MacLeod",c:'mundo',bpm:80.01},
 'shenzhen-nightlife':{n:"Shenzhen Nightlife",a:"Kevin MacLeod",c:'mundo',bpm:127.99},
 'del-rio-bravo':{n:"Del Rio Bravo",a:"Kevin MacLeod",c:'mundo',bpm:120.01},
 'study-and-relax':{n:"Study and Relax",a:"Kevin MacLeod",c:'calma',bpm:72.03},
 'kalimba-relaxation-music':{n:"Kalimba",a:"Kevin MacLeod",c:'calma',bpm:126.22},
 'compy-jazz':{n:"Compy Jazz",a:"Kevin MacLeod",c:'calma',bpm:99.99},
 'wisdom-in-the-sun':{n:"Wisdom in the Sun",a:"Kevin MacLeod",c:'calma',bpm:73.43},
 'slice-of-life':{n:"Slice of Life",a:"Bryan Teoh",c:'calma',bpm:72.51},
 'a-very-brady-special':{n:"A Very Brady Special",a:"Kevin MacLeod",c:'calma',bpm:121.34},
 'strength-of-the-titans':{n:"Strength of the Titans",a:"Kevin MacLeod",c:'epica',bpm:85.3},
 'honor-bound':{n:"Honor Bound",a:"Bryan Teoh",c:'epica',bpm:125.01},
 'go-on-without-me':{n:"Go On Without Me",a:"Bryan Teoh",c:'epica',bpm:88.01},
 'night-vigil':{n:"Night Vigil",a:"Kevin MacLeod",c:'epica',bpm:102.51},
 'infinite-wonder':{n:"Infinite Wonder",a:"Kevin MacLeod",c:'epica',bpm:91.91},
 'connecting-rainbows':{n:"Connecting Rainbows",a:"Kevin MacLeod",c:'epica',bpm:89.78}};
const SR=44100,hz=m=>440*2**((m-69)/12);
const ACORDES={seda:[[57,60,64,67],[53,57,60,64],[48,55,60,64],[55,59,62,67]],impulso:[[57,60,64],[53,57,60],[60,64,67],[55,59,62]],calle:[[50,57,60,65],[55,58,62,65],[48,55,58,63],[53,57,60,64]],cine:[[50,57,62,65],[46,53,58,62],[53,57,60,65],[48,55,60,64]],
 phonk:[[53,56,60],[53,56,60],[49,53,56],[51,55,58]],trap:[[50,53,57],[46,50,53],[48,51,55],[45,49,52]],retro80:[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],reggaeton:[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],sonidera:[[57,60,64],[52,56,59],[52,56,59],[57,60,64]],nortena:[[55,59,62],[50,54,57],[50,54,57],[55,59,62]],bachata:[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],salsa:[[50,53,57],[55,59,62],[48,52,55],[57,61,64]],perreo:[[52,55,59],[52,55,59],[48,52,55],[50,54,57]],fiesta:[[55,58,62],[53,57,60],[51,55,58],[50,54,57]],lofi:[[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59]]};
let ruidoB=null;const cuerdas=new Map;
const ruido=c=>{if(!ruidoB){ruidoB=c.createBuffer(1,SR,SR);const d=ruidoB.getChannelData(0);let s=7;for(let i=0;i<d.length;i++){s=(s*16807)%2147483647;d[i]=s/1073741823-1}}return ruidoB};
function eco(c,seg){const b=c.createBuffer(2,SR*seg,SR);for(let k=0;k<2;k++){const d=b.getChannelData(k);let s=11+k*31;for(let i=0;i<d.length;i++){s=(s*16807)%2147483647;d[i]=(s/1073741823-1)*(1-i/d.length)**3}}const v=c.createConvolver();v.buffer=b;return v}
/* devuelve un AudioBuffer con la duración pedida */
export async function componer(id,dur,fin){
  const c=new OfflineAudioContext(2,Math.ceil(dur*SR),SR),T=PISTAS[id],b=60/T.bpm,A=ACORDES[id];
  const sal=c.createGain(),lim=c.createDynamicsCompressor();lim.threshold.value=-10;lim.ratio.value=8;lim.attack.value=.004;lim.release.value=.16;{const f=c.createGain();f.gain.value=.78;sal.connect(lim).connect(f).connect(c.destination)};
  const rev=eco(c,id==='cine'?3:1.9),rg=c.createGain();rg.gain.value=['impulso','phonk','trap','reggaeton','fiesta','sonidera','nortena','salsa','perreo'].includes(id)?.16:.34;rev.connect(rg).connect(sal);
  sal.gain.setValueAtTime(.9,0);sal.gain.setValueAtTime(.9,Math.max(0,dur-1));sal.gain.linearRampToValueAtTime(.0001,dur);
  const env=(t,a,p,d,dest)=>{const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(p,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);g.connect(dest);return g};
  const osc=(tipo,f,t,d,dest,det=0)=>{if(t>=dur)return;const o=c.createOscillator();o.type=tipo;o.frequency.value=f;o.detune.value=det;o.connect(dest);o.start(t);o.stop(Math.min(dur,t+d));return o};
  const bombo=(t,p=.95)=>{if(t>=dur)return;const g=env(t,.002,p,.32,sal),o=osc('sine',150,t,.4,g);o.frequency.setValueAtTime(155,t);o.frequency.exponentialRampToValueAtTime(44,t+.11)};
  const golpe=(t,p,f,d,q=.8,tipo='bandpass',e=0)=>{if(t>=dur)return;const n=c.createBufferSource(),x=c.createBiquadFilter();n.buffer=ruido(c);n.loop=true;x.type=tipo;x.frequency.value=f;x.Q.value=q;const g=env(t,.001,p,d,sal);n.connect(x).connect(g);if(e){const h=c.createGain();h.gain.value=e;g.connect(h).connect(rev)}n.start(t);n.stop(Math.min(dur,t+d+.05))};
  const tecla=(m,t,p,d,tipo='triangle')=>{if(t>=dur)return;const g=env(t,.006,p,d,sal);g.connect(rev);osc(tipo,hz(m),t,d+.1,g);const h=env(t,.003,p*.35,d*.35,sal);osc('sine',hz(m)*2,t,d,h);h.connect(rev)};
  const colchon=(ns,t,d,p,corte)=>{if(t>=dur)return;const f=c.createBiquadFilter(),g=c.createGain();f.type='lowpass';f.Q.value=.6;f.frequency.setValueAtTime(corte*.6,t);f.frequency.linearRampToValueAtTime(corte,t+d*.6);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(p,t+Math.min(.5,d*.25));g.gain.setValueAtTime(p,t+d*.85);g.gain.linearRampToValueAtTime(.0001,t+d+.25);f.connect(g).connect(sal);g.connect(rev);ns.forEach(m=>{osc('sawtooth',hz(m),t,d+.3,f,-7);osc('sawtooth',hz(m),t,d+.3,f,8)})};
  const bajo=(m,t,d,p,tipo='sine')=>{if(t>=dur)return;while(m<33)m+=12;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=380;const g=env(t,.012,p,d,sal);f.connect(g);osc(tipo,hz(m),t,d+.1,f);osc('sine',hz(m),t,d+.1,g)};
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
      if(k>1&&!quieta)for(let i=0;i<8;i++)if(i%4!==0)golpe(t+i*b/2,.1*sube,320,.12,1.2,'bandpass',.4)}
    const cen=(t,m,p)=>{if(t>=dur)return;const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=hz(m)*1.3;f.Q.value=1.4;const g=env(t,.002,p,.34,sal);f.connect(g);g.connect(rev);osc('square',hz(m),t,.4,f);osc('square',hz(m)*1.48,t,.4,f)};
    const ocho=(t,m,d,p)=>{if(t>=dur)return;const w=c.createWaveShaper(),k=new Float32Array(257);for(let i=0;i<257;i++){const x=i/128-1;k[i]=Math.tanh(x*3.2)}w.curve=k;const g=env(t,.004,p,d,sal);w.connect(g);const o=osc('sine',hz(m),t,d+.1,w);o.frequency.setValueAtTime(hz(m)*2.4,t);o.frequency.exponentialRampToValueAtTime(hz(m),t+.05)};
    const plat=(t,p,d=.04)=>golpe(t,p,9200,d,.7,'highpass'),caja=(t,p)=>{golpe(t,p,1700,.17,.6,'bandpass',.3);golpe(t,p*.5,5200,.11,.5,'highpass',.2)};
    if(id==='phonk'){const R=raiz-12+(raiz<40?12:0);[0,.75,1.5,2.5,3.25].forEach(x=>!quieta&&ocho(t+x*b,R,.42,.62));if(!quieta)[0,1.5,2.5].forEach(x=>bombo(t+x*b,.8));[1,3].forEach(x=>!quieta&&caja(t+x*b,.62));if(!quieta)for(let i=0;i<8;i++)plat(t+i*b/2,.1);
      if(k>0||dur<9)[[0,0],[.5,0],[.75,2],[1.5,1],[2,0],[2.5,2],[2.75,1],[3.5,0]].forEach(([x,n])=>cen(t+x*b,ac[n]+24,.2));else[[0,0],[1.5,1],[2.5,2]].forEach(([x,n])=>cen(t+x*b,ac[n]+24,.17))}
    if(id==='trap'){const R=raiz-12+(raiz<38?12:0);[[0,1.4],[1.75,.5],[2.5,1.3]].forEach(([x,d])=>!quieta&&ocho(t+x*b,R,d*b,.62));if(!quieta){caja(t+2*b,.62);for(let i=0;i<16;i++)plat(t+i*b/4,i%2?.05:.1);if(k%2)for(let i=0;i<6;i++)plat(t+3*b+i*b/6,.09)}
      [0,2,1,2,0,2,1,0].forEach((n,i)=>tecla(ac[n]+24,t+i*b/2,.1*sube,.5));colchon(ac,t,4*b,.026,1100)}
    if(id==='retro80'){colchon(ac.map(n=>n+12),t,4*b,.035*sube+.01,2200);for(let i=0;i<8;i++)bajo(raiz+(i%2?12:0),t+i*b/2,.24,.4,'sawtooth');if(!quieta){[0,2].forEach(x=>bombo(t+x*b,.9));[1,3].forEach(x=>{golpe(t+x*b,.5,1500,.26,.5,'bandpass',.9)});for(let i=0;i<8;i++)plat(t+i*b/2,.07)}[0,1,2,1,0,2,1,2,0,1,2,1,2,1,0,1].forEach((n,i)=>tecla(ac[n]+24,t+i*b/4,.06*sube+.02,.22,'sawtooth'))}
    if(id==='reggaeton'){const R=raiz-(raiz>40?12:0);if(!quieta){for(let i=0;i<4;i++)bombo(t+i*b,.95);[.75,1.5,2.75,3.5].forEach(x=>caja(t+x*b,.44));for(let i=0;i<8;i++)plat(t+(i+.5)*b/2,.05)}[[0,.6],[.75,.5],[1.5,.4],[2,.6],[2.75,.5],[3.5,.4]].forEach(([x,d])=>bajo(R+12,t+x*b,d*b,.5));[[0,2],[.5,1],[.75,0],[1.5,2],[2,1],[2.75,2],[3.25,0]].forEach(([x,n])=>tecla(ac[n]+12+(k%2?12:0),t+x*b,.13,.32));colchon(ac,t,4*b,.022,1400)}
    if(id==='fiesta'){if(!quieta){[0,2].forEach(x=>bombo(t+x*b,.8));for(let i=0;i<4;i++){golpe(t+i*b,.13,6400,.13,.8,'highpass');golpe(t+(i+.5)*b,.09,6900,.04,.8,'highpass');golpe(t+(i+.75)*b,.09,6900,.04,.8,'highpass')}[1.5,3.5,3.75].forEach(x=>golpe(t+x*b,.24,820,.07,4,'bandpass',.2))}[[0,0],[1,7],[2,0],[3,7]].forEach(([x,n])=>bajo(raiz+n,t+x*b,.36,.5));for(let i=0;i<4;i++)ac.forEach(m=>tecla(m+12,t+(i+.5)*b,.05,.16,'square'));const mel=[[0,2],[.5,1],[1,2],[1.5,0],[2,1],[2.75,2],[3.25,1]];mel.forEach(([x,n])=>tecla(ac[n]+24,t+x*b,.12,.26,'square'))}
    /* cuerda pulsada, como guitarra */
    const cuerda=(m,t,p,br=.5)=>{if(t>=dur)return;const l=m+'|'+br;if(!cuerdas.has(l)){const N=Math.round(SR/hz(m)),n=Math.floor(SR*1.1),B=c.createBuffer(1,n,SR),d=B.getChannelData(0),R=ruido(c).getChannelData(0);let y=0;for(let i=0;i<N;i++){y=y*(1-br)+R[(i*7+m*311)%SR]*br;d[i]=y}for(let i=N;i<n;i++)d[i]=(d[i-N]*.5+d[Math.max(0,i-N-1)]*.5)*.9965;let mx=0;for(const v of d)mx=Math.max(mx,Math.abs(v));for(let i=0;i<n;i++)d[i]*=(1-i/n)/mx;cuerdas.set(l,B)}const s=c.createBufferSource(),g=c.createGain();s.buffer=cuerdas.get(l);g.gain.value=p;s.connect(g).connect(sal);g.connect(rev);s.start(t)};
    const acorde=(t,m,d,p)=>{if(t>=dur)return;const f=c.createBiquadFilter(),g=c.createGain();f.type='bandpass';f.frequency.value=1500;f.Q.value=.5;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(p,t+.025);g.gain.setValueAtTime(p,t+d*.8);g.gain.linearRampToValueAtTime(.0001,t+d);f.connect(g).connect(sal);g.connect(rev);for(const e of[-9,0,9]){osc('sawtooth',hz(m),t,d+.02,f,e);osc('square',hz(m)*2,t,d+.02,f,e*.6)}};
    const guira=(t,p,d=.05)=>golpe(t,p,6800,d,.9,'highpass'),conga=(t,f,p)=>{if(t>=dur)return;const g=env(t,.002,p,.17,sal),o=osc('sine',f,t,.25,g);o.frequency.setValueAtTime(f*1.35,t);o.frequency.exponentialRampToValueAtTime(f,t+.04);golpe(t,p*.25,f*5,.03,1)};
    const terc=n=>ac[((n%3)+3)%3]+12*Math.floor(n/3);
    if(id==='sonidera'){if(!quieta){for(let i=0;i<4;i++){guira(t+i*b,.15,.13);guira(t+(i+.5)*b,.08);guira(t+(i+.75)*b,.1)}[0,2].forEach(x=>bombo(t+x*b,.75));[[.5,210],[1,320],[1.75,210],[2.5,210],[3,320],[3.5,250],[3.75,210]].forEach(([x,f])=>conga(t+x*b,f,.42))}
      [[0,0],[1,4],[1.5,7],[2,0],[3,7],[3.5,4]].forEach(([x,n])=>bajo(raiz+(n===4?ac[1]-ac[0]:n),t+x*b,.34,.55));for(let i=0;i<4;i++)ac.forEach(m=>acorde(t+(i+.5)*b,m+12,.13,.016));
      const M=[[[0,4],[.5,5],[1,4],[1.5,3],[2,4],[3,2]],[[0,3],[.5,4],[1,3],[1.5,2],[2,3],[3,1]],[[0,5],[.5,4],[1,3],[1.5,4],[2,2],[3,3]],[[0,4],[1,3],[1.5,2],[2,3]]][k%4];if(k%8<4||k%2)M.forEach(([x,n])=>acorde(t+x*b,terc(n)+12,.36*b+.1,.036))}
    if(id==='nortena'){for(let i=0;i<4;i++){if(!quieta){golpe(t+(i+.5)*b,.2,2300,.07,.8);guira(t+i*b,.05)}bajo(i%2?raiz+7:raiz,t+i*b,.3,.6);ac.forEach((m,j)=>cuerda(m+12,t+(i+.5)*b+j*.006,.16,.8))}if(!quieta)[0,2].forEach(x=>bombo(t+x*b,.6));
      const M=[[[0,2],[.5,3],[1,4],[1.5,5],[2,4],[2.5,3],[3,2]],[[0,4],[.75,3],[1,2],[1.5,3],[2,4],[3,4]],[[0,3],[.5,4],[1,5],[1.5,4],[2,3],[2.5,2],[3,1]],[[0,2],[1,3],[2,2],[2.5,1],[3,0]]][k%4];M.forEach(([x,n],i)=>acorde(t+x*b,terc(n)+12,((M[i+1]?.[0]??4)-x)*b*.86,.04))}
    if(id==='bachata'){if(!quieta){for(let i=0;i<8;i++){conga(t+i*b/2,i%4===3?300:420,i%2?.2:.3);guira(t+i*b/2,i%2?.05:.09)}conga(t+3*b,190,.55);guira(t+3*b,.17,.12)}[[0,0],[1.5,0],[2,7],[3,0]].forEach(([x,n])=>bajo(raiz+n,t+x*b,.42,.5));
      [0,2,1,2,4,2,3,2].forEach((n,i)=>cuerda(terc(n)+12,t+i*b/2,.34,.7));if(k%2)[[3,5],[3.25,6],[3.5,5]].forEach(([x,n])=>cuerda(terc(n)+12,t+x*b,.28,.8));ac.forEach(m=>cuerda(m,t+3*b,.13,.5))}
    if(id==='salsa'){const C=k%2?[1,2]:[0,.75,1.5];if(!quieta){(k%2?[.5,1,2,2.75,3.5]:[0,.75,1.5,2.5,3]).forEach(x=>golpe(t+x*b,.2,2500,.05,9,'bandpass',.3));for(let i=0;i<8;i++)guira(t+i*b/2,i%2?.04:.08);[[.5,330],[.75,330],[1.5,210],[1.75,210],[2.5,330],[2.75,330],[3.5,210],[3.75,210]].forEach(([x,f])=>conga(t+x*b,f,.4))}
      [[.75,0],[1.5,7],[2.75,0],[3.5,7]].forEach(([x,n])=>bajo(raiz+n,t+x*b,.36,.55));[[0,0],[.5,2],[.75,1],[1.25,2],[1.75,3],[2,1],[2.5,2],[2.75,0],[3.25,2],[3.75,1]].forEach(([x,n])=>{tecla(terc(n)+12,t+x*b,.13,.26);tecla(terc(n)+24,t+x*b,.09,.22)});if(k%4===3)[0,.5,1.5,2,3].forEach(x=>ac.forEach(m=>acorde(t+x*b,m+12,.14,.024)))}
    if(id==='perreo'){const R=raiz-12+(raiz<40?12:0);if(!quieta){for(let i=0;i<4;i++)bombo(t+i*b,1);[.75,1.5,2.75,3.5].forEach(x=>{caja(t+x*b,.6);conga(t+x*b,260,.25)});for(let i=0;i<8;i++)plat(t+(i+.5)*b/2,.07);if(k%2)[3.25,3.75].forEach(x=>caja(t+x*b,.3))}[[0,.7],[.75,.6],[1.5,.4],[2,.7],[2.75,.6],[3.5,.4]].forEach(([x,d])=>ocho(t+x*b,R,d*b,.44));[[0,2],[.75,2],[1.5,1],[2,0],[2.75,1],[3.5,2]].forEach(([x,n])=>tecla(ac[n]+24,t+x*b,.1,.2,'square'))}
    if(id==='lofi'){const sw=.07*b;ac.forEach((m,i)=>{tecla(m+12,t+i*.014,.1,1.7);tecla(m+12,t+2.5*b+i*.014,.07,1)});[[0,.9],[1.5,.4],[2.5,.9]].forEach(([x,d])=>bajo(raiz-(raiz>40?12:0)+12,t+x*b,d,.42));if(!quieta){bombo(t,.6);bombo(t+1.5*b+sw,.4);bombo(t+2.5*b,.55);golpe(t+b,.26,1300,.14,.6,'bandpass',.4);golpe(t+3*b,.26,1300,.14,.6,'bandpass',.4);for(let i=0;i<8;i++)plat(t+i*b/2+(i%2?sw:0),i%2?.03:.05)}[[.5,3],[1.25,2],[3.25,1]].forEach(([x,n])=>tecla(ac[n]+24,t+x*b,.05,.9,'sine'));for(let i=0;i<9;i++)golpe(t+((i*37+k*13)%40)/40*4*b,.018,3800,.012,2,'bandpass')}}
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

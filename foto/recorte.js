// Quita el fondo dentro del teléfono. Devuelve un lienzo cuya transparencia es el recorte.
const Recorte=(()=>{
let ses=null;const N=320,base=new URL('ia/',document.baseURI).href;
const script=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>{s.remove();no(new Error('red'))};document.head.append(s)});
function listo(){return ses||(ses=(async()=>{
  if(!window.ort)await script(base+'ort.wasm.min.js');
  ort.env.wasm.numThreads=1;ort.env.wasm.wasmPaths=base;ort.env.logLevel='error';
  const r=await fetch(base+'u2netp.onnx');if(!r.ok)throw new Error('red');
  return ort.InferenceSession.create(new Uint8Array(await r.arrayBuffer()),{executionProviders:['wasm']})})().catch(e=>{ses=null;throw e}))}
const lz=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
async function red(s,c,x,y,w,h){
  const t=lz(N,N),g=t.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';g.drawImage(c,x,y,w,h,0,0,N,N);
  const d=g.getImageData(0,0,N,N).data,a=new Float32Array(3*N*N),M=[.485,.456,.406],S=[.229,.224,.225];let mx=1;
  for(let i=0;i<d.length;i+=4)mx=Math.max(mx,d[i],d[i+1],d[i+2]);
  for(let i=0,p=0;p<N*N;i+=4,p++)for(let k=0;k<3;k++)a[k*N*N+p]=(d[i+k]/mx-M[k])/S[k];
  const n=s.outputNames[0],o=(await s.run({[s.inputNames[0]]:new ort.Tensor('float32',a,[1,3,N,N])},[n]))[n].data;
  let lo=1e9,hi=-1e9;for(const v of o){if(v<lo)lo=v;if(v>hi)hi=v}
  const m=lz(N,N),q=m.getContext('2d'),im=q.createImageData(N,N),k=255/Math.max(1e-6,hi-lo);
  for(let p=0;p<N*N;p++){im.data[p*4]=im.data[p*4+1]=im.data[p*4+2]=(o[p]-lo)*k;im.data[p*4+3]=255}q.putImageData(im,0,0);return m}
function caja(d,w,h,u){let x0=w,y0=h,x1=-1,y1=-1,n=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+u]>127){n++;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  return{x:x0/w,y:y0/h,w:(x1-x0+1)/w,h:(y1-y0+1)/h,n:n/(w*h)}}
/* promedio en ventana (2r+1), en dos pasadas */
function box(a,w,h,r){const t=new Float32Array(a.length),o=new Float32Array(a.length);
  for(let y=0;y<h;y++){let s=0,n=0,b=y*w;for(let x=0;x<=r&&x<w;x++){s+=a[b+x];n++}
    for(let x=0;x<w;x++){t[b+x]=s/n;const i=x+r+1,j=x-r;if(i<w){s+=a[b+i];n++}if(j>=0){s-=a[b+j];n--}}}
  const s=new Float64Array(w);let n=0;for(let y=0;y<=r&&y<h;y++){n++;for(let x=0;x<w;x++)s[x]+=t[y*w+x]}
  for(let y=0;y<h;y++){const i=y+r+1,j=y-r;for(let x=0;x<w;x++)o[y*w+x]=s[x]/n;
    if(i<h){n++;for(let x=0;x<w;x++)s[x]+=t[i*w+x]}if(j>=0){n--;for(let x=0;x<w;x++)s[x]-=t[j*w+x]}}
  return o}
async function corta(src){
  const s=await listo(),k=Math.min(1,1000/Math.max(src.width,src.height)),w=Math.round(src.width*k),h=Math.round(src.height*k);
  const m1=await red(s,src,0,0,src.width,src.height),b=caja(m1.getContext('2d').getImageData(0,0,N,N).data,N,N,0);
  if(b.n<.004)throw new Error('vacio');
  /* segunda pasada, de cerca, para afinar el contorno de piezas chicas */
  const e=.14,X=Math.max(0,b.x-b.w*e),Y=Math.max(0,b.y-b.h*e),W=Math.min(1,b.x+b.w*(1+e))-X,H=Math.min(1,b.y+b.h*(1+e))-Y;
  const g=lz(w,h),q=g.getContext('2d',{willReadFrequently:true});q.imageSmoothingQuality='high';
  if(W*H<.72){const m2=await red(s,src,X*src.width,Y*src.height,W*src.width,H*src.height);q.fillStyle='#000';q.fillRect(0,0,w,h);q.drawImage(m2,X*w,Y*h,W*w,H*h);
    const b2=caja(m2.getContext('2d').getImageData(0,0,N,N).data,N,N,0);if(b2.n*W*H<b.n*.6)q.drawImage(m1,0,0,w,h)}
  else q.drawImage(m1,0,0,w,h);
  const P=q.getImageData(0,0,w,h).data,p=new Float32Array(w*h),I=new Float32Array(w*h);
  q.drawImage(src,0,0,w,h);const C=q.getImageData(0,0,w,h);
  for(let i=0;i<p.length;i++){p[i]=P[i*4]/255;I[i]=(.3*C.data[i*4]+.59*C.data[i*4+1]+.11*C.data[i*4+2])/255}
  /* filtro guiado: pega el contorno al borde real de la foto */
  const r=Math.max(4,Math.round(Math.max(w,h)/130)),mul=(a,b)=>a.map((v,i)=>v*b[i]);
  const mI=box(I,w,h,r),mp=box(p,w,h,r),cII=box(mul(I,I),w,h,r),cIp=box(mul(I,p),w,h,r),A=new Float32Array(w*h),B=new Float32Array(w*h);
  for(let i=0;i<A.length;i++){A[i]=(cIp[i]-mI[i]*mp[i])/(cII[i]-mI[i]*mI[i]+4e-4);B[i]=mp[i]-A[i]*mI[i]}
  const mA=box(A,w,h,r),mB=box(B,w,h,r);
  for(let i=0;i<p.length;i++){let v=mA[i]*I[i]+mB[i];if(p[i]>.97)v=Math.max(v,p[i]);if(p[i]<.03)v=Math.min(v,p[i]);
    v=Math.min(1,Math.max(0,(v-.42)/.46));C.data[i*4]=C.data[i*4+1]=C.data[i*4+2]=0;C.data[i*4+3]=v*v*(3-2*v)*255}
  q.clearRect(0,0,w,h);q.putImageData(C,0,0);return g}
/* cambia el color del filo por el de la pieza, para que no quede un halo del fondo viejo */
function limpia(img,mask){
  const w=mask.width,h=mask.height,c=lz(w,h),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(img,0,0,w,h);
  const im=g.getImageData(0,0,w,h),d=im.data,m=mask.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,h).data,n=w*h,s=new Float32Array(n);
  for(let i=0;i<n;i++)s[i]=m[i*4+3]>250?1:0;
  const er=box(s,w,h,2);for(let i=0;i<n;i++)s[i]=er[i]>.99?1:0;
  const r=Math.max(5,Math.round(Math.max(w,h)/110)),S=box(s,w,h,r),K=[0,1,2].map(k=>{const a=new Float32Array(n);for(let i=0;i<n;i++)a[i]=s[i]*d[i*4+k];return box(a,w,h,r)});
  for(let i=0;i<n;i++){if(m[i*4+3]>2&&!s[i]&&S[i]>.01){for(let k=0;k<3;k++)d[i*4+k]=K[k][i]/S[i];d[i*4+3]=255*Math.min(1,(1-er[i])*1.6)}else d[i*4+3]=0}
  g.putImageData(im,0,0);
  const o=lz(img.width,img.height),x=o.getContext('2d');x.drawImage(img,0,0);x.imageSmoothingQuality='high';x.drawImage(c,0,0,o.width,o.height);
  x.globalCompositeOperation='destination-in';x.drawImage(mask,0,0,o.width,o.height);return o}
const marco=mask=>caja(mask.getContext('2d',{willReadFrequently:true}).getImageData(0,0,mask.width,mask.height).data,mask.width,mask.height,3);
return{listo,corta,limpia,marco}})();

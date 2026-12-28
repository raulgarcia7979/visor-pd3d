export const W=1080,H=1920;
export const lz=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mez=(a,b,p)=>a+(b-a)*p,paso=(a,b,x)=>cl((x-a)/(b-a));
export const sal3=p=>1-(1-p)**3,sal5=p=>1-(1-p)**5,inOut=p=>p<.5?4*p**3:1-(-2*p+2)**3/2,rebota=p=>{const c=1.9;return 1+(c+1)*(p-1)**3+c*(p-1)**2};
export const rgba=(h,a)=>{const n=parseInt(h.slice(1),16);return`rgba(${n>>16},${n>>8&255},${n&255},${a})`};
export const lum=h=>{const n=parseInt(h.slice(1),16);return .3*(n>>16)+.59*(n>>8&255)+.11*(n&255)};
export const contraste=h=>lum(h)>150?'#14151a':'#fff';
export const azar=i=>{const s=Math.sin((i+1)*127.1)*43758.5453;return s-Math.floor(s)};

// Huella sintética (no es de nadie): campo de orientación de Sherlock-Monro (dos núcleos, dos deltas) y filtros de Gabor sobre ruido.
// node _render/huella.mjs → mapa de crestas de W×H, un bit por píxel, en base64. Es la constante HUELLA de assets/huella.js.
import fs from 'node:fs';
const W=200,H=256,L=8.6,R=9; let s=11; const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
const nuc=[[100,104],[103,138]],del=[[22,214],[180,212]];
const ang=(x,y)=>{let a=0;for(const[c,d]of nuc)a+=Math.atan2(y-d,x-c);for(const[c,d]of del)a-=Math.atan2(y-d,x-c);return a/2+Math.PI/2+Math.PI/2};
let g=new Float32Array(W*H).map(()=>rnd()*2-1); const th=new Float32Array(W*H);
for(let y=0;y<H;y++)for(let x=0;x<W;x++)th[y*W+x]=ang(x,y);
for(let it=0;it<14;it++){const n=new Float32Array(W*H);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=Math.cos(th[y*W+x]),d=Math.sin(th[y*W+x]);let v=0;
  for(let j=-R;j<=R;j++){const yy=y+j;if(yy<0||yy>=H)continue;for(let i=-R;i<=R;i++){const xx=x+i;if(xx<0||xx>=W)continue;const u=-i*d+j*c,q=i*c+j*d;v+=g[yy*W+xx]*Math.exp(-(u*u+q*q)/26)*Math.cos(2*Math.PI*u/L)}}
  n[y*W+x]=Math.max(-1,Math.min(1,v*.22))}
 g=n}
const b=new Uint8Array(W*H/8);
for(let y=0;y<H;y++)for(let x=0;x<W;x++){const ex=(x-100)/(y<118?88:88-(y-118)*.09),ey=(y-122)/(y<122?116:126),borde=Math.pow(Math.abs(ex),2.3)+Math.pow(Math.abs(ey),2.3)+(rnd()-.5)*.05;
 if(borde<1&&g[y*W+x]>.12)b[(y*W+x)>>3]|=1<<(x&7)}
const t=Buffer.from(b).toString('base64');fs.writeFileSync(process.argv[2]||'/dev/stdout',t);
if(process.argv[3]){let o='P1\n'+W+' '+H+'\n';for(let i=0;i<W*H;i++)o+=(b[i>>3]>>(i&7)&1)+' ';fs.writeFileSync(process.argv[3],o)}

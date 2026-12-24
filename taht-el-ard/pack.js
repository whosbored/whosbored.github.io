// every model, texture and sound lives in one file
let ix,buf;const un={};const T={webp:'image/webp',jpg:'image/jpeg',png:'image/png'},urls={}
export async function open(tick){ix=await fetch('pack.json?1').then(r=>r.json());const r=await fetch('pack.bin?1');if(!r.ok)throw new Error('pack.bin '+r.status);const n=Math.max(...Object.values(ix).map(a=>a[0]+a[1])),o=new Uint8Array(n);let k=0
  if(r.body){const d=r.body.getReader();for(;;){const{done,value}=await d.read();if(done)break;o.set(value.subarray(0,n-k),k);k+=value.length;tick(k/n)}}else o.set(new Uint8Array(await r.arrayBuffer()));buf=o.buffer
  // models are zipped inside the file
  await Promise.all(Object.entries(ix).filter(e=>e[1][2]).map(async([k,a])=>{un[k]=await new Response(new Blob([buf.slice(a[0],a[0]+a[1])]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}))}
export const get=k=>{const a=ix[k];if(!a)throw new Error('missing '+k);if(un[k]){const q=un[k];delete un[k];return q}return buf.slice(a[0],a[0]+a[1])}
export const url=k=>urls[k]||(urls[k]=URL.createObjectURL(new Blob([get(k)],{type:T[k.split('.').pop()]||'application/octet-stream'})))
export const json=k=>JSON.parse(new TextDecoder().decode(get(k)))
export const has=k=>!!ix[k]

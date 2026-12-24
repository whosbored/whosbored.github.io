// materials, baked light, reflections and the final picture
import * as T from 'three'
import{url,json}from'./pack.js'
const PI=Math.PI
export const U={uG:{value:Array.from({length:6},()=>new T.Vector3)},uLa:{value:null},uLb:{value:null},uPa:{value:null},uPb:{value:null},uM:{value:new Float32Array(6).fill(1)},uPM:{value:new Float32Array(6).fill(1)},uT:{value:0},uRe:{value:null},uRM:{value:new T.Matrix4},uRH:{value:0},uRon:{value:0},uHere:{value:new T.Vector3},uGl:{value:1},uHeat:{value:0}}
const col={yellow:'#d29a1c',white:'#d9d6cc',red:'#9c2018',green:'#3f5a3a',cream:'#d6c9a4',cane:'#93a04a',grey:'#7b7f7d',blue:'#24479a',teal:'#3d7a74',mint:'#4f9a4f'}
const A={}
export function load(tl,onDone){
  const names=['floor','tile','band','conc','ceil','ballast','plank','stock','gun','steel','paint','rust'];const jobs=[]
  const tex=(u,srgb,rep=1)=>new Promise((ok,no)=>tl.load(url(u),t=>{t.colorSpace=srgb?T.SRGBColorSpace:T.NoColorSpace;t.flipY=false;if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;onDone(u);ok(t)},undefined,()=>no(new Error('could not load '+u))))
  for(const n of names){jobs.push(tex(`t/${n}.webp`,1).then(t=>A[n]=t));jobs.push(tex(`t/${n}_n.webp`,0).then(t=>A[n+'_n']=t))}
  for(const n of Object.keys(json('m/guns.json'))){jobs.push(tex(`t/g_${n}.webp`,1,0).then(t=>A['g_'+n]=t));jobs.push(tex(`t/g_${n}_o.webp`,0,0).then(t=>A['g_'+n+'_o']=t))}
  for(const k of['sleeve','glove'])jobs.push(tex(`t/${k}.png`,1).then(t=>A[k]=t));jobs.push(tex('t/glove2.webp',1,0).then(t=>A.glove2=t),tex('t/glove2_n.webp',0,0).then(t=>A.glove2_n=t))
  jobs.push(tex('t/signs.webp',1,0).then(t=>A.signs=t))
  for(const[k,u]of[['uLa','lma.jpg'],['uLb','lmb.jpg'],['uPa','pra.png'],['uPb','prb.png']])jobs.push(tex('t/'+u,0,0).then(t=>{if(k[1]==='P'){t.generateMipmaps=false;t.minFilter=T.LinearFilter}else t.anisotropy=4;U[k].value=t}))
  jobs.push(Promise.resolve(json('t/lm.json')).then(j=>{U.uM.value=new Float32Array(j.lm);U.uPM.value=new Float32Array(j.pr);onDone('lm')}))
  return Promise.all(jobs)}
export const tex=A
const HEAD=`uniform vec3 uG[6];uniform sampler2D uLa,uLb,uPa,uPb;uniform float uM[6],uPM[6],uT,uRon,uRH,uGl,uHeat;uniform mat4 uRM;uniform sampler2D uRe;varying vec3 vW;varying vec2 vLm;
vec3 mixG(vec3 a,vec3 b,float m[6]){a*=a;b*=b;return uG[0]*a.r*m[0]+uG[1]*a.g*m[1]+uG[2]*a.b*m[2]+uG[3]*b.r*m[3]+uG[4]*b.g*m[4]+uG[5]*b.b*m[5];}
`
const sub=(s,a,b)=>{if(!s.includes(a))throw new Error('shader changed: '+a);return s.replace(a,b)}
// kind: s = the baked station, d = anything that moves, v = the gun in your hands
export function patch(m,kind,o={}){
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,U)
    s.vertexShader=(kind==='s'?'attribute vec2 uv1;':'')+(o.eye?'attribute vec4 color;varying float vEye;':'')+'varying vec3 vW;varying vec2 vLm;\n'+sub(s.vertexShader,'#include <fog_vertex>',`#include <fog_vertex>
    vec4 wq=vec4(transformed,1.);
    #ifdef USE_INSTANCING
    wq=instanceMatrix*wq;
    #endif
    vW=(modelMatrix*wq).xyz;vLm=${kind==='s'?'uv1':'vec2(0.)'};${o.eye?'vEye=color.r;':''}`)
    let f=HEAD+(o.eye?'varying float vEye;uniform vec3 uEye;':'')+(kind==='v'?'uniform vec3 uHere;':'')+'\n'+s.fragmentShader
    if(o.packed){f=f.replace('#include <normal_fragment_maps>',sub(T.ShaderChunk.normal_fragment_maps,'.xyz * 2.0 - 1.0;','.xyz * 2.0 - 1.0;mapN.z=sqrt(max(.05,1.-dot(mapN.xy,mapN.xy)));'));f=f.replace('#include <roughnessmap_fragment>',sub(T.ShaderChunk.roughnessmap_fragment,'texelRoughness.g','texelRoughness.b'))}
    if(kind==='s'&&!o.wet&&o.packed)f=sub(f,'#include <lights_physical_fragment>','roughnessFactor=max(roughnessFactor,.34);\n#include <lights_physical_fragment>')
    if(o.macro)f=sub(f,'#include <color_fragment>','#include <color_fragment>\nfloat mac=texture2D(map,vMapUv*.173+.31).g;diffuseColor.rgb*=mix(.62,1.25,smoothstep(.0,.42,mac));')
    if(o.paint)f=sub(f,'#include <map_fragment>','#include <map_fragment>\n#ifdef USE_MAP\nvec3 mp=texture2D(map,vMapUv).rgb;diffuseColor.rgb=mix(diffuseColor.rgb,min(mp*1.5,vec3(.115,.055,.028)),smoothstep(.015,.05,mp.r-mp.b));\n#endif')
    if(o.eye)f=sub(f,'#include <emissivemap_fragment>','float red=smoothstep(.02,.09,diffuseColor.r-diffuseColor.g*2.2);roughnessFactor=mix(.88,.36,red);float gl=dot(diffuseColor.rgb,vec3(.3,.6,.1));diffuseColor.rgb=mix(vec3(gl)*vec3(1.02,1.,.92),diffuseColor.rgb,mix(.58,.95,red))*mix(.66,.46,red);totalEmissiveRadiance+=uEye*vEye;')
    if(o.extra)f=o.extra(f)
    const gi=kind==='s'?'mixG(texture2D(uLa,vLm).rgb,texture2D(uLb,vLm).rgb,uM)':(()=>{const p=kind==='v'?'uHere':'vW';return`mixG(texture2D(uPa,vec2((${p}.x+46.)/92.,(${p}.z+22.)/53.)).rgb,texture2D(uPb,vec2((${p}.x+46.)/92.,(${p}.z+22.)/53.)).rgb,uPM)*(.62+.38*inverseTransformDirection(normal,viewMatrix).y)`})()
    f=sub(f,'#include <lights_fragment_maps>',`#include <lights_fragment_maps>
    vec3 gi=${gi};irradiance=gi*PI;
    #if defined(RE_IndirectSpecular)&&defined(USE_ENVMAP)
    radiance*=min(dot(gi,vec3(.4))*${kind==='v'?'2.6+.10':'2.2+.02'},1.3);
    #endif`)
    if(o.wet)f=sub(f,'#include <opaque_fragment>',`if(uRon>0.&&abs(vW.y-uRH)<.25){vec4 rp=uRM*vec4(vW,1.);vec3 wn=inverseTransformDirection(normal,viewMatrix);vec2 ru=rp.xy/rp.w+wn.xz*.035;float nv=max(dot(normal,normalize(vViewPosition)),0.);
      vec3 rc=textureLod(uRe,ru,roughnessFactor*8.5).rgb;outgoingLight+=min(rc,vec3(4.))*(.04+.5*pow(1.-nv,4.))*pow(max(0.,1.-roughnessFactor),1.4)*uRon;}\n#include <opaque_fragment>`)
    if(o.eye)f=sub(f,'#include <opaque_fragment>','if(uHeat>.5)outgoingLight=vec3(40.,40.*max(0.,dot(normal,normalize(vViewPosition))),0.);\n#include <opaque_fragment>')
    if(o.eye)s.uniforms.uEye=o.uEye
    s.fragmentShader=f};m.customProgramCacheKey=()=>kind+JSON.stringify([o.packed,o.macro,o.wet,!!o.eye,o.key,o.paint]);return m}
const cache={}
export function mat(name,kind='s'){
  name=name.replace(/\.\d+$/,'');if(name==='em_lens')name='glass_d';const k=name+kind;if(cache[k])return cache[k];const[n,v]=name.split('_')
  const std=(t,o={},p={})=>patch(new T.MeshStandardMaterial({normalScale:new T.Vector2(1,-1),map:A[t]||null,normalMap:A[t+'_n']||null,roughnessMap:A[t+'_n']||null,...o}),kind,{packed:kind!=='v'&&!!A[t+'_n'],...p})
  let m
  if(n==='gunx'){const o=A['g_'+v+'_o'];m=patch(new T.MeshStandardMaterial({map:A['g_'+v],roughnessMap:o,metalnessMap:o,aoMap:o,roughness:1,metalness:1}),kind)}
  else if(n==='floor')m=std('floor',{},{macro:1,wet:1});else if(n==='tile'||n==='band')m=std(n,{roughness:1.25},{macro:n==='tile'});else if(n==='conc'||n==='ceil')m=std(n,{},{macro:1})
  else if(n==='ballast'||n==='rust'||n==='plank')m=std(n,n==='rust'?{metalness:.3}:n==='plank'?{normalScale:new T.Vector2(.45,-.45)}:{})
  else if(n==='stock')m=std('stock',{roughness:.62,color:'#e8c9a8'});else if(n==='gun')m=std('gun',{metalness:.8,color:'#d5dae4',roughness:.85,normalScale:new T.Vector2(.22,-.22)})
  else if(n==='steel')m=std('steel',{normalScale:new T.Vector2(.22,-.22),metalness:v==='rail'?.95:.6,color:v==='rail'?'#e8e8e6':'#b9bbb8',roughness:v==='rail'?.65:1});else if(n==='brass'||n==='copper')m=patch(new T.MeshStandardMaterial({metalness:.9,color:n==='brass'?'#a87c2c':'#94502c',roughness:.5,envMapIntensity:.55}),kind)
  else if(n==='plas')m=patch(new T.MeshStandardMaterial({color:{red:'#a81d16',blue:'#1f57a8',yellow:'#d9a520'}[v],roughness:.5,envMapIntensity:.7}),kind)
  else if(n==='paint')m=std('paint',{color:col[v]||'#888',roughness:1.05,normalScale:new T.Vector2(.2,-.2)},{paint:1});else if(n==='leather')m=std('stock',{color:'#9a6238',roughness:.85})
  else if(n==='black')m=std('gun',{color:'#3a3a3c',roughness:1.1});else if(n==='poly')m=std('gun',{map:null,color:'#17181a',roughness:1.3})
  else if(n==='sign')m=std('',{map:A.signs,roughness:.55});else if(n==='signb')m=std('',{map:A.signs,roughness:.35,transparent:true,polygonOffset:true,polygonOffsetFactor:-2,depthWrite:false})
  else if(n==='paper')m=std('',{color:'#a79f8c',roughness:.95,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1})
  else if(n==='glass'){const c={g:'#1f5a33',r:'#6a1a14',a:'#8a5a18',d:'#0b0e10',c:'#cfe6e2'}[v];m=std('',{color:c,roughness:.08,metalness:v==='d'?.4:0,...(v==='c'?{transparent:true,opacity:.22,side:T.DoubleSide,depthWrite:false}:{})})}
  else if(n==='liq'){const c={cane:'#a9c23a',coffee:'#2a1206',kark:'#a3082c',tea:'#7a2f08'}[v];m=std('',{color:c,roughness:.12,emissive:c,emissiveIntensity:v==='coffee'?.1:.45})}
  else if(n==='em'){m=new T.MeshBasicMaterial({color:'#fff',side:/^s(mark|red|green|orange|yellow)$|^samber$|^spark$/.test(v)?T.DoubleSide:T.FrontSide,map:['neon','led','punch'].includes(v)?A.signs:v==='train'?trainTex():null});m.userData.em=v}
  else m=std('steel',{color:'#888'})
  // up close, plain clean metal and wood look better than bumpy ones
  if(kind==='v'&&!m.userData.em&&['gun','stock','steel','paint','black','poly','brass','copper','plank'].includes(n)){m.normalMap=null;m.roughnessMap=null;m.roughness={gun:.40,stock:.5,steel:v==='rail'?.26:.42,paint:.45,black:.6,poly:.55,brass:.3,copper:.35,plank:.7}[n];if(n==='gun'||n==='steel'||n==='black')m.map=null;if(n==='gun'){m.color.set('#26282c');m.metalness=.82}if(n==='steel')m.color.set(v==='rail'?'#a9abad':'#6d6f70');if(n==='black')m.color.set('#0c0c0d')}
  m.name=name;return cache[k]=m}
export const em=v=>cache['em_'+v+'s']||cache['em_'+v+'d']||cache['em_'+v+'v']
export const emAll=v=>['s','d','v'].map(k=>cache['em_'+v+k]).filter(Boolean)
export const allEm=()=>Object.values(cache).filter(m=>m.userData.em)
function trainTex(){ // lit windows with people standing in them. very still people
  const c=document.createElement('canvas');c.width=1024;c.height=128;const g=c.getContext('2d');const q=g.createLinearGradient(0,0,0,128);q.addColorStop(0,'#fff2c8');q.addColorStop(1,'#c79a52');g.fillStyle=q;g.fillRect(0,0,1024,128)
  g.fillStyle='#0a0705';for(const[x,s]of[[60,1],[210,1.1],[262,.9],[500,1.05],[640,.95],[700,1.12],[905,1]]){g.beginPath();g.arc(x,50-8*(s-1)*10,15*s,0,7);g.fill();g.beginPath();g.ellipse(x,128,34*s,58*s,0,PI,2*PI);g.fill()}
  for(let i=0;i<9;i++){g.fillRect(i*120+20,0,2,34);g.beginPath();g.arc(i*120+21,40,7,0,7);g.lineWidth=2;g.strokeStyle='#0a0705';g.stroke()}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=T.RepeatWrapping;t.wrapT=T.RepeatWrapping;t.repeat.set(1/7.35,1/.9);t.offset.set(0,-1.75/.9);return t}
// ---- post
const VS='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}'
export class Post{
  constructor(r){this.r=r;this.q=new T.Mesh(new T.PlaneGeometry(2,2));this.q.frustumCulled=false;this.s=new T.Scene;this.s.add(this.q);this.c=new T.Camera
    const M=(f,u)=>new T.ShaderMaterial({vertexShader:VS,fragmentShader:f,uniforms:u,depthTest:false,depthWrite:false})
    this.down=M(`varying vec2 v;uniform sampler2D t;uniform vec2 p;uniform float k;void main(){vec3 c=min(texture2D(t,v).rgb,vec3(90.))*4.;c+=texture2D(t,v+p*vec2(-1,-1)).rgb+texture2D(t,v+p*vec2(1,-1)).rgb+texture2D(t,v+p*vec2(-1,1)).rgb+texture2D(t,v+p*vec2(1,1)).rgb;c/=8.;c=min(c,vec3(30.));if(k>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(.75,2.2,l);}gl_FragColor=vec4(c,1.);}`,{t:{value:null},p:{value:new T.Vector2},k:{value:0}})
    this.up=M(`varying vec2 v;uniform sampler2D t;uniform vec2 p;void main(){vec3 c=vec3(0.);c+=texture2D(t,v+p*vec2(-2,0)).rgb+texture2D(t,v+p*vec2(2,0)).rgb+texture2D(t,v+p*vec2(0,2)).rgb+texture2D(t,v+p*vec2(0,-2)).rgb;c+=2.*(texture2D(t,v+p*vec2(-1,1)).rgb+texture2D(t,v+p*vec2(1,1)).rgb+texture2D(t,v+p*vec2(1,-1)).rgb+texture2D(t,v+p*vec2(-1,-1)).rgb);gl_FragColor=vec4(c/12.,1.);}`,{t:{value:null},p:{value:new T.Vector2}});this.up.blending=T.AdditiveBlending;this.up.transparent=true
    this.fin=M(`varying vec2 v;uniform sampler2D t,b;uniform float time,hurt,low,flash,bright,grain,bl;uniform vec3 tint;
      vec3 aces(vec3 x){x*=.62;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+time)*43758.5453);}
      void main(){vec2 d=v-.5;float r=dot(d,d);vec2 o=d*r*(.006+hurt*.03);vec3 c=min(vec3(texture2D(t,v+o).r,texture2D(t,v).g,texture2D(t,v-o).b),vec3(90.));c+=texture2D(b,v).rgb*bl;
      c*=bright;c*=1.-smoothstep(.12,.62,r)*.62;c=aces(c);float l=dot(c,vec3(.3,.6,.1));c=mix(vec3(l),c,mix(1.06,.25,low));c=mix(c*vec3(.94,.99,1.05),c*vec3(1.05,1.,.93),smoothstep(0.,.6,l));
      float e=smoothstep(.10,.5,r);c=mix(c,vec3(.32,.0,.0)*(.4+l),clamp(e*(hurt*1.1+low*.75),0.,.9));c+=tint*flash;
      c=pow(max(c,0.),vec3(1./2.2));c+=(h(gl_FragCoord.xy)-.5)*grain*(1.-l*.7);gl_FragColor=vec4(c,1.);}`,{t:{value:null},b:{value:null},time:{value:0},hurt:{value:0},low:{value:0},flash:{value:0},bright:{value:1},grain:{value:.035},bl:{value:.55},tint:{value:new T.Color('#fff')}})
    this.sm=M(`varying vec2 v;uniform sampler2D t;uniform vec2 p;uniform float k;void main(){vec3 c=texture2D(t,v).rgb*4.;for(int i=0;i<8;i++){float a=float(i)*.7854;c+=texture2D(t,v+p*vec2(cos(a),sin(a))*(mod(float(i),2.)<.5?1.6:2.6)).rgb;}gl_FragColor=vec4(c/12.,k);}`,{t:{value:null},p:{value:new T.Vector2},k:{value:0}});this.sm.transparent=true
    this.lv=[]}
  // out of focus world while you look through the scope
  soft(k){const r=this.r,ac=r.autoClear;r.autoClear=false;let src=this.main;for(let i=0;i<3;i++){const l=this.lv[i];this.down.uniforms.t.value=src.texture;this.down.uniforms.p.value.set(.5/l.width,.5/l.height);this.down.uniforms.k.value=0;this.pass(this.down,l);src=l}
    this.sm.uniforms.t.value=src.texture;this.sm.uniforms.p.value.set(1/src.width,1/src.height);this.sm.uniforms.k.value=k;this.pass(this.sm,this.main);r.autoClear=ac}
  size(w,h,ms,bloom){this.main?.dispose();this.lv.forEach(x=>x.dispose());this.main=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,samples:ms,colorSpace:T.LinearSRGBColorSpace});this.lv=[];this.bloom=bloom
    for(let i=0,a=w,b=h;i<5;i++){a=Math.max(2,a>>1);b=Math.max(2,b>>1);this.lv.push(new T.WebGLRenderTarget(a,b,{type:T.HalfFloatType,depthBuffer:false}))}}
  pass(m,to){this.q.material=m;this.r.setRenderTarget(to);this.r.render(this.s,this.c)}
  end(){const r=this.r,ac=r.autoClear;r.autoClear=false;if(this.bloom){let src=this.main;this.lv.forEach((l,i)=>{this.down.uniforms.t.value=src.texture;this.down.uniforms.p.value.set(.5/l.width,.5/l.height);this.down.uniforms.k.value=i?0:1;this.pass(this.down,l);src=l})
      for(let i=this.lv.length-1;i>0;i--){const a=this.lv[i],b=this.lv[i-1];this.up.uniforms.t.value=a.texture;this.up.uniforms.p.value.set(.5/a.width,.5/a.height);this.pass(this.up,b)}}
    this.fin.uniforms.t.value=this.main.texture;this.fin.uniforms.b.value=this.bloom?this.lv[0].texture:null;this.fin.uniforms.bl.value=this.bloom?.38:0;this.pass(this.fin,null);r.autoClear=ac}}
// ---- mirror for the wet floors
export class Mirror{
  constructor(){this.cam=new T.PerspectiveCamera;this.rt=null;this.pl=new T.Plane(new T.Vector3(0,1,0),0);this.no=new T.DataTexture(new Uint8Array([0,0,0,255]),1,1);this.no.needsUpdate=true}
  size(w,h){this.rt?.dispose();this.rt=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});U.uRe.value=this.rt.texture}
  draw(r,scene,cam,h,hide){const v=this.cam;if(cam.position.y<h+.05){U.uRon.value=0;return}
    const p=cam.position,d=new T.Vector3;cam.getWorldDirection(d);const up=new T.Vector3(0,1,0).applyQuaternion(cam.quaternion)
    v.position.set(p.x,2*h-p.y,p.z);v.up.set(up.x,-up.y,up.z);v.lookAt(p.x+d.x,2*h-(p.y+d.y),p.z+d.z);v.projectionMatrix.copy(cam.projectionMatrix);v.projectionMatrixInverse.copy(cam.projectionMatrixInverse);v.far=cam.far;v.updateMatrixWorld();v.matrixWorldInverse.copy(v.matrixWorld).invert()
    U.uRM.value.set(-.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(v.projectionMatrix).multiply(v.matrixWorldInverse)
    U.uRH.value=h;U.uRon.value=0;U.uRe.value=this.no
    // cut away everything under the floor by bending the near plane
    const pl=this.pl.set(new T.Vector3(0,1,0),-h-.004).clone().applyMatrix4(v.matrixWorldInverse),c=new T.Vector4(pl.normal.x,pl.normal.y,pl.normal.z,pl.constant),e=v.projectionMatrix.elements,q=new T.Vector4((Math.sign(c.x)+e[8])/e[0],(Math.sign(c.y)+e[9])/e[5],-1,(1+e[10])/e[14]);c.multiplyScalar(2/c.dot(q));e[2]=c.x;e[6]=c.y;e[10]=c.z+1;e[14]=c.w
    const vis=hide.map(o=>o.visible);hide.forEach(o=>o.visible=false);const sa=r.shadowMap.autoUpdate;r.shadowMap.autoUpdate=false;r.setRenderTarget(this.rt);r.clear();r.render(scene,v);r.setRenderTarget(null);r.shadowMap.autoUpdate=sa;hide.forEach((o,i)=>o.visible=vis[i]);U.uRe.value=this.rt.texture;U.uRon.value=1}}

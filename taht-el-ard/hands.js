// the gun in your hands: sway, kick, reloads, knife
import * as T from 'three'
import{mat,patch,U,tex}from'./look.js'
import{json}from'./pack.js'
import{THROW,LET}from'./core.js'
// hip spot per gun. sight height, ring spot and muzzle come out of the model file
const HIP={helwan:[.098,-.118,-.37],magnum:[.094,-.112,-.35],hakim:[.103,-.165,-.24],rashid:[.102,-.163,-.25],karnak:[.103,-.165,-.23],saqr:[.103,-.172,-.23],portsaid:[.098,-.165,-.27],pump:[.103,-.165,-.24],abdeen:[.103,-.160,-.26],misr:[.103,-.17,-.25],aswan:[.118,-.185,-.24],sarookh:[.125,-.205,-.27],thirdrail:[.108,-.18,-.25]}
// how hard each gun jumps: back, muzzle up, how long it takes
const KICK={helwan:[.050,.23,.050],magnum:[.070,.44,.052],hakim:[.060,.115,.055],rashid:[.045,.085,.046],karnak:[.090,.19,.070],saqr:[.105,.24,.080],portsaid:[.024,.034,.032],pump:[.085,.18,.066],abdeen:[.100,.25,.075],misr:[.031,.044,.034],aswan:[.030,.036,.034],sarookh:[.080,.13,.075],thirdrail:[.055,.09,.060]}
// where the free hand goes to change the magazine
const REACH={hakim:-.15,rashid:-.13,karnak:-.22,saqr:-.19,misr:-.15,aswan:-.16,sarookh:.16}
// pistols are held out in front when you aim, so you can see the hands
const REST={helwan:-.13}
const D={},AX={magnum:.046,thirdrail:.046,karnak:.0535,saqr:.0535},GRIP={saqr:'karnak'}
const ease=x=>x<0?0:x>1?1:x*x*(3-2*x),lerp=(a,b,t)=>a+(b-a)*t
// turn a part around its own axis instead of the gun's
function spin(o,h,a,x,y,z){o.rotation.x=a;o.position.set(x,h-h*Math.cos(a)+y,-h*Math.sin(a)+z)}
export class Hands{
  constructor(guns,arms,props,arms2){this.scene=new T.Scene;this.cam=new T.PerspectiveCamera(50,1,.012,6);this.root=new T.Group;this.scene.add(this.root);this.g={};this.up={}
    this.lens=lens();const fix=(o,g)=>o.traverse(q=>{if(q.isMesh){if(q.material.name?.startsWith('em_lens')){q.material=this.lens;q.frustumCulled=false;return}q.material=Array.isArray(q.material)?q.material.map(m=>mat(m.name,'v')):mat(q.material.name,'v');q.frustumCulled=false}})
    this.src={};const N=json('m/guns.json');for(const id in HIP){const q=N[id];D[id]={hip:HIP[id],ads:[-q.E,q.xr-q.dist+(REST[id]||0)],mz:q.mz,l:q.l}}
    for(const id in D){const s=guns.getObjectByName(id);this.src[id]=s;const o=s.clone(true);fix(o);const b=new T.Group;b.add(o);o.position.set(0,0,0);b.visible=false;this.root.add(b);const p=n=>o.getObjectByName(id+'_'+n)||new T.Object3D;this.g[id]={b,o,body:p('body'),mag:p('mag'),bolt:p('bolt')}}
    {const m=mat('black','v').clone();m.color.set('#121417');patch(m,'v');for(const[R,w,x]of[[.0240,.0031,-.0785],[.0262,.0016,-.0745],[.0262,.0016,-.052]]){const o=new T.Mesh(new T.TorusGeometry(R,w,12,56),m);o.rotation.y=1.5708;o.position.set(x,.106,0);o.frustumCulled=false;this.g.saqr.body.add(o)}}
    const am={};this.arm={};for(const o of arms.children.slice()){if(!/_[LR]$/.test(o.name))continue;const k=new T.Group,q=o.clone(true);q.position.set(0,0,0);q.traverse(m=>{if(m.isMesh){const nm=m.material.name.replace(/\.\d+$/,'');m.material=am[nm]||(am[nm]=patch(new T.MeshStandardMaterial({map:nm==='Gloves'?tex.glove:tex.sleeve,roughness:nm==='Gloves'?.6:.9,color:nm==='Gloves'?'#7f8a94':'#7d8798'}),'v'));m.frustumCulled=false}});k.add(q);k.visible=false;this.root.add(k);this.arm[o.name]=k}
    // the new hands, gun by gun. the knife keeps the old one for now
    const kr=this.arm.misr_R.clone(true),ng={Glove2:patch(new T.MeshStandardMaterial({map:tex.glove2,normalMap:tex.glove2_n,roughnessMap:tex.glove2_n,normalScale:new T.Vector2(1.15,1.15),vertexColors:true,envMapIntensity:.8}),'v',{packed:true}),Sleeve2:patch(new T.MeshStandardMaterial({map:tex.sleeve,roughness:.92,color:'#a4aec0',vertexColors:true}),'v',{key:'sl2'})}
    for(const o of arms2.children.slice()){const k=new T.Group,q=o.clone(true);q.position.set(0,0,0);q.traverse(m=>{if(m.isMesh){m.material=ng[m.material.name.replace(/\.\d+$/,'')];m.frustumCulled=false}});k.add(q);k.visible=false;if(this.arm[o.name])this.root.remove(this.arm[o.name]);this.root.add(k);this.arm[o.name]=k}
    this.kn=new T.Group;const kk=props.getObjectByName('knife').clone(true);fix(kk);kk.position.set(.03,.012,0);kk.rotation.set(0,0,-.15);const ka=kr;ka.visible=true;this.kn.add(kk,ka);this.kn.visible=false;this.scene.add(this.kn)
    this.th=new T.Group;this.thg=props.getObjectByName('grenade').clone(true);fix(this.thg);const ta=ka.clone(true);ta.scale.z=-1;ta.visible=true;this.th.add(this.thg,ta);this.th.visible=false;this.scene.add(this.th)
    this.flash=new T.Group;const fm=this.fm=new T.MeshBasicMaterial({map:burst(),transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,color:new T.Color(6,4,2)});for(let i=0;i<3;i++){const m=new T.Mesh(new T.PlaneGeometry(.26,.26),fm);if(i){m.rotation.set(i===1?0:1.57,1.57,0);m.scale.set(1.5,.6,1);m.position.x=.06}else m.rotation.y=1.57;this.flash.add(m)}this.flash.visible=false;this.root.add(this.flash)
    this.pl=new T.PointLight('#ffb060',0,3,2);this.scene.add(this.pl);this.torch=new T.DirectionalLight('#ffe6c4',.75);this.torch.position.set(.6,1.1,.5);this.scene.add(this.torch);this.scene.add(this.torch.target);const rim=this.rim=new T.DirectionalLight('#bcd2ff',.55);rim.position.set(-1.2,1.5,.2);const f2=new T.DirectionalLight('#ffd9ae',.30);f2.position.set(1.2,.2,-.8);this.scene.add(rim,f2);this.torch.target.position.set(0,-.1,-1)
    this.k=0;this.kz=0;this.vz=0;this.w=20;this.kt0=9;this.kr=0;this.sx=0;this.sy=0;this.fl=0;this.pumpT=0;this.bt=0;this.land=0;this.cur=null;this.camo={}}
  shot(id,kick){const q=KICK[id],w=1/q[2];this.w=w;const g=Math.max(.45,1-this.kz*.45);this.vz+=w*2.718*g;this.kt0=0;this.k=Math.min(1.6,this.k+1);this.ks=kick;this.fl=.045;this.kr=(Math.random()-.5);this.bt=1;if(id==='pump')this.pumpT=.62;if(id==='karnak')this.boltT=this.boltL=.56;if(id==='saqr')this.boltT=this.boltL=1.15;this.flash.rotation.x=Math.random()*6.28;this.flash.scale.setScalar(id==='helwan'||id==='portsaid'?.62:id==='magnum'||id==='pump'||id==='abdeen'?1:.8)}
  // world position of the muzzle, near enough for tracers
  muzzle(cam,gid){const d=D[gid],v=new T.Vector3(...this.at||[0,0,0]);v.x+=0;v.y+=d.mz[1];v.z-=d.mz[0];const s=Math.tan(cam.fov*Math.PI/360)/Math.tan(this.cam.fov*Math.PI/360);v.x*=s;v.y*=s;return v.applyMatrix4(cam.matrixWorld)}
  update(dt,P,G,g,look,t){const id=g?.id;for(const n in this.g)this.g[n].b.visible=n===id;const pi=id&&G[id].pose==='p';for(const n in this.arm)this.arm[n].visible=n===(GRIP[id]||id)+'_L'||n===(GRIP[id]||id)+'_R'
    this.sx+=(-look[0]*.0016-this.sx)*Math.min(1,dt*11);this.sy+=(look[1]*.0016-this.sy)*Math.min(1,dt*11);this.sx=Math.max(-.07,Math.min(.07,this.sx));this.sy=Math.max(-.07,Math.min(.07,this.sy));this.k*=Math.exp(-dt*11);this.kt0+=dt;for(let i=0;i<4;i++){const h=dt/4,w=this.w;this.vz+=(-w*w*this.kz-1.75*w*this.vz)*h;this.kz+=this.vz*h}this.fl-=dt;this.bt*=Math.exp(-dt*24);this.land*=Math.exp(-dt*8);if(this.pumpT>0)this.pumpT-=dt;if(this.boltT>0)this.boltT-=dt*(P.perks.tap?1.33:1)
    this.flash.visible=this.fl>0&&id!=='thirdrail';this.pl.intensity=this.fl>0?(id==='thirdrail'?0:2.4):0
    const kn=P.knife>0?1-P.knife/.62:0;this.kn.visible=kn>0;if(kn>0){const s=ease(Math.min(1,kn/.32)),b=ease((kn-.4)/.6);this.kn.position.set(lerp(.30,-.02,s)+b*.3,-.16-b*.35,lerp(-.22,-.62,s)+b*.35);this.kn.rotation.set(0,Math.PI/2+lerp(-.7,.45,s),lerp(.1,-.1,s))}
    // left hand comes up, goes back, throws
    const tq=P.thr>0?THROW-P.thr:-1,tw=tq<0?0:ease(tq/.12)*(1-ease((tq-.46)/.20));this.th.visible=tq>=0;if(tq>=0){const u=ease(tq/.17),b=ease((tq-.17)/.13),o=ease((tq-.34)/.30);this.thg.visible=tq<LET&&!P.thk
      this.th.position.set(lerp(-.34,-.20,u)+b*.12-o*.05,lerp(-.42,-.07,u)-b*.06-o*.40,lerp(-.30,-.36,u)-b*.30+o*.18);this.th.rotation.set(lerp(.2,.75,u)-b*1.15,Math.PI/2,0,'YXZ')}
    if(!id){this.root.visible=false;return}this.root.visible=true
    const d=D[id],q=this.g[id],a=this.a=ease(P.ads),r=this.root,sp=this.spr=lerp(this.spr||0,P.sprint&&!P.rel?1:0,1-Math.exp(-dt*9)),mv=Math.min(1,(P.real||0)/3.7)*(P.ground?1:.15),bb=P.bob,sw=P.sw>0?Math.sin(Math.min(1,P.sw/(P.swMax||.5))*1.57):0
    const br=Math.sin(t*1.7)*.0022,am=1-a*.95,k=this.k,ks=this.ks||.02
    let x=lerp(d.hip[0],0,a),y=lerp(d.hip[1],d.ads[0],a),z=lerp(d.hip[2],d.ads[1],a)
    x+=(Math.cos(bb*.5)*.011*mv+this.sx*.5)*am;y+=(-Math.abs(Math.sin(bb*.5))*.014*mv+br+this.sy*.4)*am-sw*.30-this.land*.05-kn*.22*(kn<1);const K=KICK[id],kz=Math.max(-.25,this.kz);z+=kz*K[0]*(1-a*.62);y+=kz*K[1]*.045*(1-a)
    let rx=kz*K[1]*(1-a*.80)+this.sy*1.2*am-sw*.8,ry=this.sx*1.4*am+this.kr*kz*K[1]*.35*(1-a*.8),rz=this.kr*kz*K[1]*.5*(1-a*.8)-this.sx*1.6*am+Math.cos(bb*.5)*.012*mv*am
    y-=tw*.085;x+=tw*.03;rx-=tw*.16;rz-=tw*.16;
    x-=sp*.03;y-=sp*.05;rx-=sp*.32;ry+=sp*.62;rz+=sp*.18
    q.mag.position.set(0,0,0);q.mag.rotation.set(0,0,0);q.mag.visible=true;const L=this.arm[(GRIP[id]||id)+'_L'];let lx=0,ly=0,lz=0,la=0;const sl=this.kt0<.018?this.kt0/.018:this.kt0<.055?1:Math.max(0,1-(this.kt0-.055)/.06)
    if(P.rel>0&&!G[id].shell){const p=1-P.rel/P.relMax,tilt=ease(p/.16)*(1-ease((p-.86)/.14));rx+=tilt*.16;rz+=tilt*(pi?.35:-.38);y-=tilt*.03;x-=tilt*.03
      const out=ease((p-.14)/.18),inn=ease((p-.48)/.22),m=out*(1-inn);if(id==='magnum')spin(q.bolt,.046,m*3,0,-m*.012,-m*.040);else if(id==='abdeen'){const c=.055,h=.022,e=-m*.62;la=e;q.mag.rotation.z=e;q.mag.position.set(c-c*Math.cos(e)+h*Math.sin(e),h-c*Math.sin(e)-h*Math.cos(e),0)}else if(id==='sarookh'){q.mag.position.x=m*.42;q.mag.visible=m<.97}else if(id==='karnak')spin(q.bolt,AX.karnak,-ease(p/.14)*(1-ease((p-.84)/.08))*1.05,-ease((p-.1)/.08)*(1-ease((p-.72)/.1))*.075,0,0);else{q.mag.position.set(-m*.02,-m*.34,0);q.mag.visible=m<.97}
      if(id==='abdeen'){lx=q.mag.position.x;ly=q.mag.position.y}else if(id==='portsaid'||id==='thirdrail'){lx=q.mag.position.x;ly=q.mag.position.y}else{lx=lerp(0,REACH[id]||0,tilt);ly=lerp(0,pi?-.04-m*.30:.01-m*.34,tilt)}const ck=ease((p-.76)/.06)*(1-ease((p-.86)/.05));if(!AX[id])q.bolt.position.x=-ck*(id==='helwan'?.03:.045);if(id==='saqr')spin(q.bolt,AX.saqr,-ck*1.05,-ck*.075,0,0);if(ck&&id!=='abdeen'&&!pi){lx=lerp(lx,-.17,ck);ly=lerp(ly,.03,ck)}rx+=ck*.05}
    else{q.bolt.rotation.x=0;q.bolt.position.set(0,0,0);if(P.rel>0&&G[id].shell){const p=1-P.rel/P.relMax,s=Math.sin(p*3.14);rx+=.18;rz-=.45;y-=.02;lx=lerp(-.20,-.15,s);ly=-.03-s*.09}
      else if(id==='pump'){const p=this.pumpT>0?1-this.pumpT/.62:0,s=p>.25?Math.sin(Math.min(1,(p-.25)/.6)*3.14):0;q.bolt.position.x=-s*.095;lx-=s*.095;rx+=s*.05;rz-=s*.05}
      else if(G[id].bolt){const p=this.boltT>0?1-this.boltT/this.boltL:0,u=ease((p-.22)/.13)*(1-ease((p-.84)/.13)),b=ease((p-.36)/.14)*(1-ease((p-.60)/.18));spin(q.bolt,AX.karnak,-u*1.05,-b*.075,0,0);const w=Math.sin(Math.min(1,Math.max(0,(p-.16)/.8))*3.14);const ww=w*(id==='saqr'?1-a*.85:1);rx+=ww*.05;rz-=ww*.10;y-=ww*.012;x+=ww*.006}
      else if(id==='magnum')spin(q.bolt,.046,(this.mr=(this.mr||0)+this.bt*dt*9),0,0,0);else if(id==='thirdrail')spin(q.bolt,.046,t*3,0,0,0);else if(id==='abdeen');else q.bolt.position.x=-sl*(id==='helwan'?.036:.045)
      if(id==='helwan'&&g.mag===0&&!P.rel)q.bolt.position.x=-.028}
    if(tw>.25)L.visible=false
    L.position.set(lx,ly,lz);L.rotation.z=la;r.position.set(x,y,z);r.rotation.set(rx,Math.PI/2+ry,0,'YXZ');r.rotation.set(0,0,0);r.quaternion.setFromEuler(this.e||(this.e=new T.Euler));const E=T.Euler;const q1=new T.Quaternion().setFromEuler(new E(rx,ry,rz,'YXZ')),q2=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),Math.PI/2);r.quaternion.copy(q1).multiply(q2)
    this.at=[x,y,z];this.flash.position.set(d.mz[0]+.05,d.mz[1],0);this.pl.position.set(x,y+.05,z-d.mz[0]*.6)
    // upgraded guns get a glow running along them
    if(this.cur!==id+g.up){this.cur=id+g.up;q.o.traverse(m=>{if(!m.isMesh)return;m.userData.b=m.userData.b||m.material;const one=b=>{if(!g.up)return b;const n=b.name.split('_')[0];if(n!=='gunx')return b;const k=b.name+Math.min(2,g.up);if(!this.camo[k]){const c=b.clone();c.name=b.name;c.color.set(g.up>1?'#e8b860':'#7fd0bd');patch(c,'v',{key:'up'+Math.min(2,g.up),extra:f=>f.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>\nvec3 gp=vViewPosition*9.;float pu=gp.x+gp.y*.6+gp.z*.5;float ln=smoothstep(.93,1.,sin(pu*3.+uT*2.2)*.5+.5)*(.4+.6*sin(gp.y*5.)*sin(gp.z*3.));totalEmissiveRadiance+=vec3(${g.up>1?'1.6,.62,.10':'.12,1.1,.62'})*max(0.,ln)*1.7*uGl;`)});this.camo[k]=c}return this.camo[k]};m.material=Array.isArray(m.userData.b)?m.userData.b.map(one):one(m.userData.b)})}}}
// the glass at the back of the sniper scope. shows a second, zoomed in picture of the station
export function lens(){return new T.ShaderMaterial({side:T.DoubleSide,uniforms:{t:{value:null},on:{value:0},heat:{value:0}},vertexShader:'varying vec2 d;void main(){d=vec2(position.z,position.y-.106)/.0212;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 d;uniform sampler2D t;uniform float on,heat;
  float seg(vec2 p,vec2 a,vec2 b){vec2 e=b-a;return length(p-a-e*clamp(dot(p-a,e)/dot(e,e),0.,1.));}
  float ln(float x,float w){return 1.-smoothstep(w,w+.007,x);}
  void main(){float r=length(d);vec3 c=texture2D(t,d*.5+.5).rgb;vec2 q=abs(d);
    if(heat>.5){float hot=smoothstep(3.,12.,c.r)*(1.-smoothstep(.01,.05,c.b/max(c.r,.001))),g=c.g/max(c.r,.001);float l=pow(clamp(dot(min(c,vec3(2.)),vec3(.3,.5,.2)),0.,1.),.45);
      c=mix(vec3(.006,.016,.032)+vec3(.030,.072,.130)*l,mix(vec3(.95,.20,.02),vec3(1.15,.92,.55),smoothstep(.25,.85,g)),hot);
      float m=max(max(ln(max(abs(d.y),abs(q.x-.17)-.11),.006),ln(max(abs(d.x),abs(d.y+.17)-.11),.006)),0.);vec2 k=q-vec2(.42,.36);m=max(m,ln(min(max(abs(k.x),max(k.y,-k.y-.11)),max(abs(k.y),max(k.x,-k.x-.13))),.008));c=mix(c,vec3(1.1,.42,.06),m);
    }else{float m=max(ln(max(abs(d.y),.17-q.x),.0065),ln(max(abs(d.x),d.y+.17),.0065));c*=1.-m*.94;m=min(seg(d,vec2(0.),vec2(-.095,-.105)),seg(d,vec2(0.),vec2(.095,-.105)));c=mix(c,vec3(1.25,.09,.03),ln(m,.0085));}
    c*=1.-.96*smoothstep(.74,.99,r);vec3 off=vec3(.006,.010,.014)+vec3(.03,.05,.07)*pow(max(0.,1.-length(d-vec2(-.35,.4))),3.);gl_FragColor=vec4(mix(off,c,on),1.);}`})}
function burst(){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.translate(64,64);const q=g.createRadialGradient(0,0,0,0,0,60);q.addColorStop(0,'#fff');q.addColorStop(.18,'#ffd890');q.addColorStop(.5,'rgba(255,120,30,.35)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;for(let i=0;i<7;i++){g.rotate(.9+i*.31);g.beginPath();g.moveTo(0,-9);g.lineTo(62,0);g.lineTo(0,9);g.lineTo(-14,0);g.fill()}g.beginPath();g.arc(0,0,26,0,7);g.fill();const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}

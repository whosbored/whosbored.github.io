// zombies: real mocap walks, plus arms, jaws, hits and falls done by hand on top
import * as T from 'three'
import{clone}from'./lib/SkeletonUtils.js'
import{patch,mat}from'./look.js'
import{CRAWL,GATE}from'./core.js'
const V=()=>new T.Vector3,Q=()=>new T.Quaternion,cl=(x,a,b)=>x<a?a:x>b?b:x
const NAMES={'Climb up ledge':'climb','Death (fall backward)':'back','Death (fall forward)':'front','Hit from front':'hit','Idle':'idle','Knockdown':'knock','Run':'run','Slouch walk':'slouch','Vault over obstacle':'vault','Walk':'walk'}
const BENT=['Spine1','Spine2','Neck','Jaw','LeftArm','RightArm','LeftForeArm','RightForeArm','LeftUpLeg','RightUpLeg','LeftLeg','RightLeg']
const PACE={slouch:.95,walk:1.35,run:3.5}
export const uEye={value:new T.Color(1.5,1.15,.55)}
// what the special ones wear and carry. built standing up, y up, facing z, then pinned to a bone
const G=(g,m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=true;return o},cy=(a,b,h,n=18)=>new T.CylinderGeometry(a,b,h,n),bx=(a,b,c)=>new T.BoxGeometry(a,b,c),col=(c,r=.7,m=0)=>patch(new T.MeshStandardMaterial({color:c,roughness:r,metalness:m}),'d'),lit=c=>new T.MeshBasicMaterial({color:new T.Color(...c)})
let KIT=null;const kit=()=>KIT||(KIT={navy:col('#10182e',.8),red:col('#9e1410',.55),dark:col('#0d0d0f',.45),gold:col('#c9952c',.32,.95),steel:col('#a9adb2',.3,.95),cloth:col('#2c2a26',.95),bag:col('#4a2f18',.85),scarf:col('#4a0f0d',.95),wood:col('#6b4425',.8),paper:col('#d9cfb2',.95),r1:col('#c21a12',.5),r2:col('#d9a514',.5),r3:col('#17559a',.5),hot:lit([6,2.1,.35]),glow:lit([3.4,2.0,.35]),yel:col('#e8b80c',.6)})
const WEAR={
  thief(k){const h=new T.Group,b=new T.Group; // flat cap, scarf over the face, bag on a strap
    h.add(G(cy(.088,.112,.040,24),k.cloth,0,.168,.004,-.10),G(cy(.112,.104,.030,24),k.cloth,0,.135,.006,-.10),G(bx(.13,.012,.075),k.cloth,0,.122,.118,.24),G(cy(.080,.074,.052,20),k.scarf,0,.024,.034,.08),G(cy(.074,.050,.060,20),k.scarf,0,-.030,.040,.16));
    b.add(G(bx(.24,.20,.11),k.bag,.20,-.30,.07,0,.25),G(bx(.25,.07,.12),k.cloth,.20,-.215,.07,0,.25),G(bx(.05,.62,.012),k.cloth,.02,-.02,.150,0,0,-.62),G(bx(.05,.62,.012),k.cloth,.02,-.02,-.125,0,0,-.62));const l=new T.Group;for(let i=0;i<9;i++)l.add(G(i%3?bx(.10,.05,.004):cy(.018,.018,.006,12),i%3?k.paper:k.gold,.14+(i%4)*.045,-.185+(i%2)*.02,.04+(i%3)*.03,i*.5,i,i*.7));l.name='loot';l.visible=false;b.add(l);return[['Head',h],['Spine2',b]]},
  inspector(k){const h=new T.Group,b=new T.Group,a=new T.Group; // tall red cap with a peak, whistle, ticket bag
    h.add(G(cy(.118,.112,.055,26),k.dark,0,.150,.008,-.08),G(cy(.158,.120,.060,26),k.red,0,.202,.010,-.08),G(cy(.150,.158,.014,26),k.red,0,.238,.013,-.08),G(cy(.105,.105,.012,20,1),k.dark,0,.128,.085,.30),G(cy(.024,.024,.010,16),k.gold,0,.196,.158,1.45),G(cy(.021,.021,.045,14),k.steel,.012,-.045,.135,0,0,1.57),G(bx(.030,.014,.045),k.steel,.012,-.038,.108));
    b.add(G(bx(.20,.17,.08),k.dark,-.21,-.33,.09,0,-.2),G(bx(.045,.62,.012),k.red,-.02,-.03,.155,0,0,.62),G(bx(.045,.62,.012),k.red,-.02,-.03,-.13,0,0,.62),G(bx(.20,.05,.01),k.yel,0,.03,.158));return[['Head',h],['Spine2',b]]},
  driver(k){const h=new T.Group,b=new T.Group; // navy cap, headlight strapped on his chest
    h.add(G(cy(.125,.118,.060,26),k.dark,0,.150,.008,-.06),G(cy(.168,.128,.066,26),k.navy,0,.206,.010,-.06),G(cy(.160,.168,.014,26),k.navy,0,.245,.013,-.06),G(cy(.112,.112,.012,20),k.dark,0,.126,.092,.30),G(cy(.028,.028,.010,16),k.gold,0,.200,.168,1.50));
    b.add(G(cy(.165,.145,.10,28),k.steel,0,.02,.27,1.57),G(cy(.172,.172,.022,28),k.dark,0,.02,.325,1.57));const l=G(new T.CircleGeometry(.150,28),lit([2.6,1.7,.7]),0,.02,.338);l.name='beam';l.castShadow=false;b.add(l);for(const s of[-1,1])b.add(G(bx(.05,.44,.012),k.dark,s*.16,.10,.20,-.30,0,s*.22),G(bx(.05,.60,.012),k.dark,s*.16,.02,-.21,0,0,s*-.12));b.add(G(bx(.44,.05,.012),k.gold,0,-.20,.235));return[['Head',h],['Spine2',b]]},
  gate(k){const L=()=>{const g=new T.Group,m=lit([7,2.4,.4]);for(const y of[-.17,-.25])g.add(G(cy(.088,.082,.034,20),m,0,y,.012));g.add(G(cy(.092,.090,.020,20),k.dark,0,-.21,.012),G(cy(.090,.084,.018,20),k.dark,0,-.285,.012));g.traverse(o=>o.castShadow=false);return g};return[['LeftLeg',L()],['RightLeg',L()]]},
  seller(k){const b=new T.Group,t=new T.Group; // a tray of fireworks on neck straps
    t.add(G(bx(.60,.025,.34),k.wood,0,0,0),G(bx(.62,.07,.02),k.r1,0,.03,.17),G(bx(.62,.07,.02),k.r1,0,.03,-.17),G(bx(.02,.07,.34),k.r1,-.31,.03,0),G(bx(.02,.07,.34),k.r1,.31,.03,0));for(let i=0;i<5;i++)t.add(G(bx(.05,.055,.004),k.yel,-.24+i*.12,.03,.182,0,0,.6));
    const c=[k.r1,k.r2,k.r3];for(let i=0;i<14;i++){const x=-.255+(i%7)*.085,z=i<7?-.075:.055,h=.17+(i*37%5)*.018;t.add(G(cy(.026,.026,h,12),c[i%3],x,.02+h/2,z),G(cy(.0,.032,.055,12),c[(i+1)%3],x,.045+h,z),G(cy(.0045,.0045,.05,6),k.hot,x+.012,.085+h,z,0,0,-.3))}
    const g=G(bx(.54,.012,.28),k.glow,0,.022,0);g.castShadow=false;t.add(g);t.position.set(0,-.13,.36);for(const s of[-1,1])b.add(G(bx(.035,.42,.010),k.cloth,s*.15,.02,.25,-1.02,0,s*.10));b.add(t);return[['Spine2',b]]}}
// his turnstile, in real size
function gate(k){const ST=col("#4b4f54",.68,.35);const YL=col('#a8830a',.8),g=new T.Group,H=GATE.hi-GATE.lo,Y=GATE.lo;for(const s of[-1,1]){g.add(G(bx(.20,H-.10,.20),ST,s*.63,Y+H/2,0),G(bx(.24,.09,.24),k.red2||(k.red2=col('#7d120d',.75)),s*.63,Y+H-.04,0),G(bx(.23,.05,.23),k.dark,s*.63,Y+.03,0),G(bx(.10,.16,.01),YL,s*.63,Y+H*.62,.106))}
  g.add(G(bx(1.08,.07,.07),ST,0,Y+.06,0),G(bx(1.08,.07,.07),ST,0,Y+H-.09,0));for(let i=0;i<9;i++)g.add(G(cy(.017,.017,H-.18,10),ST,-.46+i*.115,Y+H/2,0));for(let i=0;i<4;i++)g.add(G(bx(1.04,.022,.022),ST,0,Y+.30+i*.34,.012));g.add(G(bx(1.02,.52,.022),k.red2,0,Y+H*.52,.030),G(bx(.94,.44,.026),k.dark,0,Y+H*.52,.031));
  const w=new T.Group;w.position.set(0,Y+H*.52,.075);w.add(G(cy(.07,.07,.07,18),ST,0,0,0,1.57));for(let i=0;i<3;i++){const a=i*2.094;w.add(G(cy(.021,.021,.40,12),ST,Math.sin(a)*.20,Math.cos(a)*.20,.03,0,0,-a),G(cy(.027,.027,.06,12),k.red2,Math.sin(a)*.40,Math.cos(a)*.40,.03,0,0,-a))}w.name='wheel';g.add(w);return g}
export class Mobs{
  constructor(scene){this.scene=scene;this.kinds={};this.live=new Map;this.a=V();this.b=V();this.c=V();this.q=Q();this.q2=Q();this.q3=Q();this.pool={}}
  add(kind,g,map){map.colorSpace=T.SRGBColorSpace;map.flipY=false;map.anisotropy=4
    const m=patch(new T.MeshStandardMaterial({map,alphaTest:.5,roughness:.85,side:T.DoubleSide}),'d',{eye:1,uEye});const clips={}
    for(const c of g.animations){const n=NAMES[c.name];if(!n)continue;c.name=n
      for(const t of c.tracks)if(t.name.endsWith('.position')&&t.name.startsWith('Hips')){const lock=n==='vault'||n==='climb';for(let i=0;i<t.values.length;i+=3){t.values[i]=t.values[0];t.values[i+2]=n==='back'||n==='front'||n==='knock'?t.values[i+2]:t.values[2];if(lock)t.values[i+1]=t.values[1]}}
      c.tracks=c.tracks.filter(t=>!t.name.endsWith('.scale')&&(t.name.startsWith('Hips')||!t.name.endsWith('.position')));clips[n]=c}
    let h=0;g.scene.traverse(o=>{if(o.isMesh){if(!o.isSkinnedMesh)o.visible=false;else{o.material=m;o.geometry.computeBoundingBox();h=Math.max(h,o.geometry.boundingBox.max.y)}}});this.kinds[kind]={src:g.scene,clips,m,h}}
  get(kind){const p=this.pool[kind]||(this.pool[kind]=[]);if(p.length)return p.pop()
    const k=this.kinds[kind],o=clone(k.src),r=new T.Group;r.add(o);const B={};o.traverse(q=>{if(q.isBone)B[q.name]=q;if(q.isSkinnedMesh){q.frustumCulled=false;q.castShadow=true;q.receiveShadow=true;r.mesh=q}})
    const mx=new T.AnimationMixer(o),act={};for(const n in k.clips){act[n]=mx.clipAction(k.clips[n]);if(['back','front','knock','vault','climb'].includes(n)){act[n].setLoop(T.LoopOnce);act[n].clampWhenFinished=true}}
    return{kind,r,o,B,mx,act,cur:null}}
  play(m,n,fade=.2,scale=1){const a=m.act[n];if(!a)return;if(m.cur!==n){const o=m.act[m.cur];a.reset();a.enabled=true;a.setEffectiveWeight(1);a.play();if(o&&fade)o.crossFadeTo(a,fade,false);else if(o)o.stop();m.cur=n}a.timeScale=scale}
  spawn(z){const m=this.get(z.kind),r=m.r;m.mx.stopAllAction();m.cur=null;r.rotation.order='YXZ';r.rotation.x=0;Object.assign(m,{crawl:0,sv:null,z,hitK:0,hitS:0,dead:0,vx:0,vy:0,vz:0,spin:0,fl:0,ph:Math.random()*9,gore:0});for(const n in m.B)m.B[n].scale.setScalar(1)
    r.scale.setScalar(z.h/(this.kinds[z.kind].h||1.8)*(z.boss?1.04:.96+Math.random()*.07));r.rotation.set(0,z.yaw,0);r.position.set(z.x,z.y,z.z);r.visible=true
    if(z.boss==='watch'&&!m.lamp){const g=m.lamp=new T.Group,a=new T.Mesh(new T.CylinderGeometry(.13,.13,.30,14),new T.MeshBasicMaterial({color:new T.Color(7,2.6,.5)})),b=new T.Mesh(new T.TorusGeometry(.15,.03,8,16),new T.MeshStandardMaterial({color:'#222',metalness:.8,roughness:.5}));const c=b.clone();b.rotation.x=c.rotation.x=1.57;b.position.y=.15;c.position.y=-.15;g.add(a,b,c);g.position.set(0,1.62/1.07,-.40);m.lampA=a;r.add(g)}
    const wr=z.role||(z.boss&&WEAR[z.boss]?z.boss:null);if(wr)this.dress(m,wr);if(z.boss)this.boss(m,z.boss)
    this.scene.add(r);this.live.set(z.id,m);this.play(m,z.st==='out'?'idle':z.gait,0,1);m.mx.setTime(Math.random()*2);return m}
  dress(m,role){const W=m.W||(m.W={});if(!W[role]){const sk=m.r.mesh.skeleton;W[role]=WEAR[role](kit()).map(([n,g])=>{const i=sk.bones.findIndex(b=>b.name===n),at=new T.Vector3().setFromMatrixPosition(sk.boneInverses[i].clone().invert());const o=new T.Group;o.matrixAutoUpdate=false;o.matrix.copy(sk.boneInverses[i]).multiply(new T.Matrix4().makeTranslation(at));o.add(g);sk.bones[i].add(o);return o})}for(const o of W[role])o.visible=true;m.loot=W[role].map(o=>o.getObjectByName('loot')).find(Boolean);if(m.loot)m.loot.visible=false}
  // same body for all of them, so each gets his own coat colour
  boss(m,b){if(!m.mats){const o=m.r.mesh.material;m.mats={watch:o};for(const[n,c]of[['gate','#7d8868'],['driver','#46558c']])m.mats[n]=patch(new T.MeshStandardMaterial({map:o.map,alphaTest:.5,roughness:.85,side:T.DoubleSide,color:c}),'d',{eye:1,uEye,key:'b'})}m.r.mesh.material=m.mats[b];if(m.lamp)m.lamp.visible=b==='watch';if(b==='gate'&&!m.gate){m.gate=gate(kit());m.gate.scale.setScalar(1/m.r.scale.x);m.r.add(m.gate)}if(m.gate){m.gate.visible=b==='gate';m.gd=0}m.beam=null;if(b==='driver')for(const o of m.W.driver)m.beam=m.beam||o.getObjectByName('beam')}
  bare(m){for(const k in m.W||{})for(const o of m.W[k])o.visible=false;m.loot=null}
  hit(z,dir,k=1){const m=this.live.get(z.id);if(!m)return;m.hitK=Math.min(1,k);m.hitS=Math.random()<.5?-1:1}
  die(z,how,dir){const m=this.live.get(z.id);if(!m)return;m.dead=.0001;if(m.crawl){m.crawl=0;m.act.front.timeScale=1}const d=dir||[Math.sin(z.yaw+3.14),.2,Math.cos(z.yaw+3.14)],f=d[0]*Math.sin(z.yaw)+d[2]*Math.cos(z.yaw)
    const fling=how==='train'?17:how==='boom'?5.5:how==='nuke'?1:how==='zap'||how==='trap'?.8:1.3+Math.random()
    m.vx=d[0]*fling;m.vz=d[2]*fling;m.vy=how==='train'?5+Math.random()*4:how==='boom'?4.5:how==='body'?0:.6;m.air=how==='train'||how==='boom';m.spin=how==='train'?(Math.random()-.5)*16:how==='boom'?(Math.random()-.5)*6:0
    this.play(m,z.st0==='climb'?'knock':f>0?'front':'back',.12,how==='train'?2:.95+Math.random()*.4);if(how==='head'&&!z.boss){m.B.Head.scale.setScalar(.001);m.gore=1}m.shock=how==='zap'||how==='trap'?1.1:0}
  // the mixer skips bones that didnt move, so remember them before bending anything
  keep(m){const s=m.sv||(m.sv={});for(const n of BENT)if(m.B[n])(s[n]||(s[n]=Q())).copy(m.B[n].quaternion)}
  // point a bone (towards its child) at a direction in the world
  aim(b,child,d,w){if(!b||!child)return;b.updateWorldMatrix(false,false);child.updateWorldMatrix(false,false);const a=this.a.setFromMatrixPosition(b.matrixWorld),c=this.b.setFromMatrixPosition(child.matrixWorld).sub(a).normalize();this.q.setFromUnitVectors(c,d);b.getWorldQuaternion(this.q2);b.parent.getWorldQuaternion(this.q3).invert();this.q.multiply(this.q2);this.q.premultiply(this.q3);b.quaternion.slerp(this.q,w);b.updateWorldMatrix(false,false);child.updateWorldMatrix(false,false)}
  rot(b,ax,a,yaw){if(!b)return;this.c.set(ax==='x'?Math.cos(yaw):Math.sin(yaw),0,ax==='x'?-Math.sin(yaw):Math.cos(yaw));b.getWorldQuaternion(this.q2);b.parent.getWorldQuaternion(this.q3).invert();this.q.setFromAxisAngle(this.c,a).multiply(this.q2).premultiply(this.q3);b.quaternion.copy(this.q);b.updateWorldMatrix(false,false)}
  update(S,dt,floorAt,cam){const seen=new Set,t=S.t
    for(const z of S.zs){seen.add(z.id);const m=this.live.get(z.id)||this.spawn(z),r=m.r,B=m.B
      if(z.st==='dead'){m.dead+=dt;const f=floorAt(r.position.x,r.position.z)??z.y;r.position.x+=m.vx*dt;r.position.z+=m.vz*dt;m.vy-=13*dt;r.position.y+=m.vy*dt;if(r.position.y<f+(m.fl||0)){r.position.y=f;if(m.air&&m.vy<-4){m.vy*=-.25;m.vx*=.5;m.vz*=.5}else m.vy=0;m.vx*=Math.exp(-dt*6);m.vz*=Math.exp(-dt*6);m.spin*=Math.exp(-dt*7);m.air=0}
        if(floorAt(r.position.x,r.position.z)===null){r.position.x-=m.vx*dt*1.5;r.position.z-=m.vz*dt*1.5;m.vx*=-.2;m.vz*=-.2}
        r.rotation.y+=m.spin*dt;r.rotation.x*=Math.exp(-dt*7);if(m.dead>7)r.position.y-=(m.dead-7)*.35;m.mx.update(dt);if(m.gore)B.Head.scale.setScalar(.001)
        if(m.shock>0){m.shock-=dt;for(const n of['LeftArm','RightArm','Spine1','LeftUpLeg','RightUpLeg','Neck'])if(B[n]){B[n].rotation.x+=(Math.random()-.5)*.7;B[n].rotation.z+=(Math.random()-.5)*.5}}
        continue}
      if(m.loot)m.loot.visible=!!z.loot;z.st0=z.st;const k=1-Math.exp(-dt*18);r.position.x+=(z.x-r.position.x)*k;r.position.y+=(z.y-r.position.y)*(z.st==='walk'?k:1);r.position.z+=(z.z-r.position.z)*k
      let d=(z.yaw-r.rotation.y)%6.28318;if(d>Math.PI)d-=6.28318;if(d<-Math.PI)d+=6.28318;r.rotation.y+=d*(1-Math.exp(-dt*12))
      const far=(r.position.x-cam.x)**2+(r.position.z-cam.z)**2
      if(z.st==='vault'){const c=CRAWL(cl(z.t,0,1)),a=m.act.front,D=a.getClip().duration;this.play(m,'front',.25,1);a.timeScale=0;a.paused=false;a.time=D*Math.min(.985,c[2]*(z.t<.5?.9:.985)+(z.t>=.5?0:c[2]*.085));r.rotation.x=-.10*c[2]*(1-c[3])*(z.t<.6?1:0)+c[3]*.62;m.crawl=1}else if(m.crawl){m.crawl=0;r.rotation.x=0;m.act.front.timeScale=1}
      if(z.st==='vault');else if(z.st==='climb')z.leap?this.play(m,'vault',.08,1.17/z.dur):this.play(m,'climb',.12,2.75/z.dur);else if(z.st==='out'||!(z.vel>.1)||z.rest>0)this.play(m,'idle',.25,1);else{const n=z.dash>0?'run':z.vel>2.7?'run':z.vel>1.55?'walk':'slouch';this.play(m,n,.25,cl(z.vel/PACE[n]/(r.scale.x||1),.6,2.2))}
      if(m.sv)for(const n in m.sv)B[n].quaternion.copy(m.sv[n]);m.mx.update(dt);this.keep(m);r.updateMatrixWorld(true);const yaw=r.rotation.y,fx=Math.sin(yaw),fz=Math.cos(yaw),rx=-fz,rz=fx // rx: the zombie's own right
      if(z.st!=='vault'&&z.st!=='climb'){
        const run=m.cur==='run',w=run?.35:.86,s=t*2.1+m.ph
        if(!run||z.atk>0){this.rot(B.Spine1,'x',.20+Math.sin(s*.7)*.06+(z.rest>0?.5:0),yaw);this.rot(B.Neck,'z',Math.sin(m.ph*3)*.34+Math.sin(s*1.3)*.07,yaw)}
        let up=0,sw=0;if(z.atk>0){const T0=z.boss?.85:.6,p=1-z.atk/T0;up=p<.45?p/.45:1-(p-.45)/.3;up=cl(up,-.6,1);sw=1}
        if(z.tear>0){z.tear-=dt;up=Math.sin(z.tear*12)*.5;sw=.8}
        if(z.wind>0){up=1.1;sw=1}const GT=z.boss==='gate'&&!(z.stag>0),CL=z.callT>0
        for(const e of[1,-1]){const A=e>0?'Right':'Left',o=Math.sin(s+e*1.7)*.12+(e>0?.05:-.08),lift=-.12+o+up*1.05*sw,d1=this.dir||(this.dir=V())
          d1.set(fx*(1-Math.abs(up)*.25)+rx*e*.20,lift,fz*(1-Math.abs(up)*.25)+rz*e*.20).normalize();const W=GT||CL?1:Math.max(w,sw);if(z.rest>0)d1.set(fx*.35+rx*e*.2,-1,fz*.35+rz*e*.2).normalize();else if(GT)d1.set(fx*.62+rx*e*.42,-.62,fz*.62+rz*e*.42).normalize();else if(CL&&e>0)d1.set(rx*.25,1,rz*.25).normalize();else if(z.role==='seller'&&!sw)d1.set(fx*.22+rx*e*.30,-1,fz*.22+rz*e*.30).normalize();else if(z.role==='inspector'&&e>0&&(z.inh>0||z.blew>0))d1.set(fx*.75+rx*.35,-.42,fz*.75+rz*.35).normalize();else if(z.role==='inspector'&&z.inh>0)d1.set(-rx*.35,1,-rz*.35).normalize()
          this.aim(B[A+'Arm'],B[A+'ForeArm'],d1,W);d1.set(fx-rx*e*.10,lift*.7+.02+Math.sin(s*1.4+e)*.10-(sw&&up<.2?.5:0),fz-rz*e*.10).normalize();if(z.rest>0)d1.set(fx*.6,-.9,fz*.6).normalize();else if(GT)d1.set(fx+rx*e*.10,.22,fz+rz*e*.10).normalize();else if(CL&&e>0)d1.set(-rx*.1,1+Math.sin(t*16)*.25,-rz*.1).normalize();else if(z.role==='seller'&&!sw)d1.set(fx+rx*e*.12,.10,fz+rz*e*.12).normalize();else if(z.role==='inspector'&&e>0&&(z.inh>0||z.blew>0))d1.set(-rx*.62-fx*.15,.80,-rz*.62-fz*.15).normalize();else if(z.role==='inspector'&&z.inh>0)d1.set(rx*.1,1,rz*.1).normalize();this.aim(B[A+'ForeArm'],B[A+'Hand'],d1,W)}
        if(z.inh>0){this.rot(B.Spine2||B.Spine1,'x',-.62*Math.min(1,(2.5-z.inh)*.75),yaw);this.rot(B.Neck,'x',-.26,yaw)}else if(z.blew>0)this.rot(B.Spine1,'x',.22,yaw)}
      if(z.st==='vault'){const c=CRAWL(cl(z.t,0,1)),s=z.t*15+m.ph,w=Math.min(1,z.t*7)*(1-cl((z.t-.80)/.2,0,1)),up=(1-c[2])*.30-c[3]*.75
        for(const e of[1,-1]){const A=e>0?'Right':'Left',p=Math.sin(s+(e>0?0:3.14)),d1=this.dir||(this.dir=V());d1.set(fx*(1+p*.35)+rx*e*.34,up+.10*p-.12,fz*(1+p*.35)+rz*e*.34).normalize();this.aim(B[A+'Arm'],B[A+'ForeArm'],d1,w);d1.set(fx+rx*e*(.05-p*.12),up-.38-.25*p,fz+rz*e*(.05-p*.12)).normalize();this.aim(B[A+'ForeArm'],B[A+'Hand'],d1,w);this.rot(B[A+'UpLeg'],'x',-p*.26*c[2]*w,yaw);this.rot(B[A+'Leg'],'x',(.22+p*.20)*c[2]*w,yaw)}
        this.rot(B.Neck,'x',-.62*c[2]*w,yaw);this.rot(B.Spine1,'z',Math.sin(s)*.12*w,yaw)}
      if(B.Jaw)B.Jaw.rotation.x+=.12+Math.max(0,Math.sin(t*1.9+m.ph)*.10)+(z.atk>0||z.wind>0?.25:0)
      if(m.hitK>0){m.hitK-=dt*4.5;const h=Math.sin(Math.max(0,m.hitK)*3.14);this.rot(B.Spine2||B.Spine1,'x',-h*.42,yaw);this.rot(B.Spine1,'z',h*.18*m.hitS,yaw);this.rot(B.Neck,'x',-h*.3,yaw)}
      if(z.stag>.3&&z.st!=='out')this.rot(B.Spine1,'x',.5*Math.min(1,z.stag),yaw)
      B.Head.updateWorldMatrix(true,false);const H=B.Head.matrixWorld.elements;const hs=.085*r.scale.x;z.hx=H[12]+H[4]*hs;z.hy=H[13]+H[5]*hs;z.hz=H[14]+H[6]*hs
      if(z.boss==='gate'&&m.gate){m.gd+=((z.stag>0?1:0)-m.gd)*(1-Math.exp(-dt*7));const q=m.gate,s=1/r.scale.x,wd=z.wind>0?-.12:z.dash>0?.16:0;q.position.set(0,(-GATE.lo*m.gd*.9+Math.abs(Math.sin(t*3.2+m.ph))*.012)*s,(GATE.z+m.gd*.12+wd)*s);q.rotation.set(m.gd*.72,0,m.gd*.16);const w=q.getObjectByName('wheel');m.gs=(m.gs||0)*Math.exp(-dt*1.6);if(z.clang){m.gs=9;z.clang=0}w.rotation.z+=m.gs*dt}
      if(m.beam){const c=z.callT>0,b=c?9+Math.sin(t*22)*4:z.stag>0?.3:2.0+Math.sin(t*3)*.4;m.beam.material.color.setRGB(b,b*(c?.96:.62),b*(c?.86:.22))}
      if(m.lampA)m.lampA.material.color.setRGB(z.rest>0||z.stag>0?12:6+Math.sin(t*9)*1.5,z.rest>0?5:2.2,.5)}
    for(const[id,m]of this.live)if(!seen.has(id)){this.scene.remove(m.r);this.bare(m);this.live.delete(id);this.pool[m.kind].push(m)}}
  clear(){for(const[,m]of this.live){this.scene.remove(m.r);this.bare(m);this.pool[m.kind].push(m)}this.live.clear()}}

// the rules. no drawing in here, so it runs without a browser too
export const GUNS={
  helwan:{name:'Helwan',type:'pistol',up:'Last Stop',dmg:48,head:2.4,mag:8,res:80,rpm:430,reload:1.35,hip:.020,kick:.013,pen:1,pose:'p',move:1,aim:.13,zoom:.82},
  hakim:{name:'Hakim',type:'rifle',up:'The Pharaoh',dmg:150,head:3,mag:10,res:90,rpm:250,reload:2.1,hip:.032,kick:.026,pen:2,pose:'r',move:.97,aim:.20,zoom:.68},
  rashid:{name:'Rashid',type:'carbine',up:'Rosetta',dmg:98,head:2.8,mag:15,res:120,rpm:400,reload:1.7,hip:.028,kick:.015,pen:2,pose:'r',move:1,aim:.15,zoom:.74},
  karnak:{name:'Karnak',type:'bolt-action rifle',up:'The Obelisk',dmg:215,head:3,mag:7,res:77,rpm:96,reload:2.0,hip:.040,kick:.032,pen:3,pose:'r',move:.97,aim:.22,zoom:.56,bolt:1},
  saqr:{name:'Saqr',type:'sniper rifle',up:'Eye of Horus',dmg:800,head:2,mag:3,res:12,rpm:46,reload:2.6,hip:.090,kick:.050,pen:5,pose:'r',move:.93,aim:.30,zoom:.94,bolt:1,scope:13,one:1},
  portsaid:{name:'Port Said',type:'submachine gun',up:'Canal Cutter',dmg:52,head:2.2,mag:36,res:216,rpm:630,auto:1,reload:1.9,hip:.030,kick:.0072,pen:1,pose:'r',move:1,aim:.14,zoom:.80},
  pump:{name:'Pump',type:'shotgun',up:'Door Closer',dmg:62,head:1.5,mag:6,res:48,rpm:72,pellets:8,shell:.46,reload:.5,hip:.055,ads:.040,kick:.040,pen:2,pose:'r',move:.97,aim:.18,zoom:.80},
  abdeen:{name:'Abdeen',type:'double barrel',up:'Palace Doors',dmg:88,head:1.5,mag:2,res:44,rpm:260,pellets:12,reload:1.75,hip:.075,ads:.058,kick:.055,pen:3,pose:'r',move:1,aim:.16,zoom:.84},
  misr:{name:'Misr',type:'assault rifle',up:'Mother of the World',dmg:84,head:2.4,mag:30,res:240,rpm:620,auto:1,reload:2.2,hip:.030,kick:.0092,pen:2,pose:'r',move:.95,aim:.19,zoom:.72},
  magnum:{name:'Magnum',type:'revolver',up:'Final Call',dmg:480,head:2.2,mag:6,res:54,rpm:300,reload:2.8,hip:.026,kick:.042,pen:4,pose:'p',move:1,aim:.16,zoom:.74},
  aswan:{name:'Aswan',type:'machine gun',up:'High Dam',dmg:96,head:2.2,mag:100,res:300,rpm:680,auto:1,reload:4.6,hip:.040,kick:.0080,pen:3,pose:'r',move:.86,aim:.30,zoom:.74},
  sarookh:{name:'Sarookh',type:'firework launcher',up:'Eid Mubarak',dmg:1500,head:1,mag:4,res:28,rpm:80,rocket:3.6,reload:2.7,hip:.02,kick:.030,pen:1,pose:'r',move:.93,aim:.22,zoom:.82},
  thirdrail:{name:'Third Rail',type:'wonder weapon',up:'Live Wire',dmg:3200,head:1,mag:4,res:24,rpm:66,zap:7,reload:2.6,hip:.01,kick:.024,pen:1,pose:'r',move:.95,aim:.20,zoom:.80}}
const BOX={hakim:.7,saqr:.8,rashid:.8,karnak:.9,portsaid:1,pump:.9,abdeen:1.2,misr:1.3,magnum:1.3,aswan:1.2,sarookh:.8,thirdrail:.7}
// refill prices, better gun costs more. each upgrade adds to it
export const AMMO={helwan:500,portsaid:750,pump:750,hakim:750,rashid:750,karnak:750,saqr:1000,abdeen:1000,misr:1000,magnum:1000,aswan:1250,sarookh:1500,thirdrail:2000}
const refill=g=>Math.round(AMMO[g.id]*[1,2,2][Math.min(2,g.up)]/50)*50
// upgrades never end: damage per level, what the next one costs, and what a gun can do from level 3
export const DM=(n,id)=>n<3?[1,2.6,5][n]:5*1.25**(n-2+(id==='sarookh'||id==='thirdrail'?0:1.5)),UPCOST=n=>n<2?[5000,10000][n]:Math.round(15000*1.25**(n-2)/500)*500
// the level two guns would be at by some round if you spend about half your points on them
export const FAIR=r=>{let p=0,n=0;for(let i=1;i<r;i++)p+=COUNT(i)*27;while((p-=UPCOST(n))>=0)n++;return Math.max(3,n)}
export const FXG={misr:'fire',portsaid:'fire',aswan:'fire',hakim:'jump',rashid:'jump',karnak:'jump',saqr:'jump',helwan:'back',magnum:'back',pump:'push',abdeen:'push',sarookh:'split',thirdrail:'pool'}
export const FXSAY={fire:'Bullets set zombies on fire',jump:'Headshot kills jump to the next zombie',back:'Headshot kills give the bullet back',push:'Throws back everyone it hits',split:'Rockets split into smaller fireworks',pool:'Leaves electricity on the floor'}
const roman=n=>{let o='';for(const[v,t]of[[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']])while(n>=v){o+=t;n-=v}return o}
// the speaker you throw: price, how long it talks, wait between throws, how many you carry, how far they hear it
export const SPK={cost:5000,on:5,cd:60,max:2,far:26,at:[3.2,3.2,16.4]}
export const NUKE=3,REST=25,SELF={d:20,r:3},FLOOR=60
// half of each guns length, for laying it down
const LEN={helwan:.12,magnum:.18,portsaid:.36,sarookh:.39,abdeen:.43,rashid:.47,thirdrail:.48,misr:.49,pump:.5,aswan:.58,hakim:.59,karnak:.62,saqr:.7}
// stand, crouch, prone: eye height, speed, how much the gun jumps
export const STANCE=[[1.64,1,1],[1.02,.52,.72],[.38,.20,.45]]
export const THROW=.66,LET=.24
export const PLANK=[1.05,.085]
export const HEAT=3000
export const PERKS={
  jug:{name:'Juggernaut Juice',cost:2500,say:'Health 100 → 200. Takes 6 hits to die instead of 3.',c:'#b8d94a'},
  speed:{name:'Speed Coffee',cost:3000,say:'Reload twice as fast. Board windows faster.',c:'#d08a4a'},
  tap:{name:'Double Tap Karkade',cost:2000,say:'Every gun shoots 33% faster.',c:'#e0355a'},
  revive:{name:'Quick Revive Tea',cost:1500,say:'Get back up once when you die. The price doubles every time you buy it.',c:'#4fd6a0'}}
export const DROPS={max:'Max Ammo',insta:'Insta-Kill',double:'Double Points',nuke:'Nuke'}
// special zombies. they take the place of a normal one: from which round, how often, how many at once. nastier means rarer
export const ROLES={
  thief:{name:'Pickpocket',kind:'suit',from:3,odds:.060,max:2,say:'He grabs your points and runs for the tunnel. Kill him to get them back.'},
  inspector:{name:'Ticket inspector',kind:'guard',from:5,odds:.040,max:1,gap:3,say:'When they all stop and look at him, shoot him. His whistle makes them run.'},
  seller:{name:'Street seller',kind:'elder',from:6,odds:.026,max:1,say:'His tray is full of fireworks. Shoot it, but not up close.'}}
// bosses, and the order they come in: round 5, 10, 15 and so on, then it repeats the last one
export const BOSS={
  watch:{name:'The Watchman',hp:11,sp:1.75,say:'Dodge his charge, then shoot the lantern on his back'},
  gate:{name:'The Gatekeeper',hp:9,sp:1.35,say:'Lie down and shoot his glowing shins under the gate'},
  driver:{name:'The Driver',hp:10,sp:2.0,say:'Shoot the headlight on his chest, best while he calls'}}
export const LINEUP=[['watch'],['gate'],['driver','watch'],['gate','watch'],['driver','gate','watch']]
export const GATE={w:.74,lo:.34,hi:1.98,z:.80},DOORS=[-18,-12,-6,0,6,12,18]
export const BLAST=4.2,PACK={from:4,odds:.5,n:5}
export const R=.32,EYE=1.64,HP=r=>r<10?50+100*r:r<=20?950*1.1**(r-9):950*1.1**11*1.05**(r-20)
// how many can be alive at once
export const ALIVE=r=>r<24?Math.min(24,8+r*2):Math.min(32,24+2*((r-20)/4|0))
export const COUNT=r=>r<10?[0,6,8,13,18,24,27,28,28,29][r]:Math.round(.0842*r*r+.1954*r+22.05)
// climbing in: lean on the sill, drag the belly over it, drop on the floor, get up. gives [how far, how high, how flat, nose down]
const ss=(a,b,x)=>{x=x<a?0:x>b?1:(x-a)/(b-a);return x*x*(3-2*x)}
export const CRAWL=k=>[ss(0,.2,k)*.22+ss(.24,.66,k)*.78,(ss(.02,.17,k)-ss(.58,.76,k))*.86,ss(.09,.33,k)-ss(.78,1,k),(ss(.46,.60,k)-ss(.60,.74,k))*.85]
const CS=.5,GX=184,GZ=106,OX=-46,OZ=-22,TL=54,TV=25
export const TRAIN={L:TL,v:TV,from:80}
const hyp=Math.hypot,clamp=(x,a,b)=>x<a?a:x>b?b:x
export const ROMAN=roman
export function make(M,seed=1){
  let s0=seed|0
  const rnd=()=>{s0=s0+0x6D2B79F5|0;let t=Math.imul(s0^s0>>>15,1|s0);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
  const pick=a=>a[rnd()*a.length|0]
  const S={t:0,round:0,wait:4,left:0,kills:0,heads:0,trainKills:0,zs:[],ev:[],rk:[],over:false,power:false,zones:{start:true},doors:{},drops:[],nades:[],insta:0,double:0,
    win:M.windows.map(()=>({n:5})),box:{at:0,st:'closed',t:0,uses:0,gun:null},bossQ:[],bossLeft:0,trap:{on:0,cd:0},train:{ph:'idle',t:38,dir:1,x:-999,v:0,want:null,stop:null},punch:{st:'idle',t:0,gun:null},id:0,dropN:0,sinceDrop:0,revives:0,met:{},stolen:0,pops:[],pools:[],floor:[],spk:null,nk:null,nukeR:-9,nukeGap:NUKE,inspR:-9}
  const E=(k,o={})=>{S.ev.push({k,...o})}
  const P=S.p={x:M.start[0],y:0,z:M.start[1],vy:0,yaw:0,pitch:0,hp:100,max:100,hurt:9,pts:500,total:500,perks:{},guns:[],cur:0,cool:0,rel:0,sw:0,knife:0,nades:2,nadeT:0,thr:0,thk:0,spk:0,spkT:0,ground:true,stam:1,sprint:false,ads:0,bob:0,down:0,use:0,boardT:0,boardPts:0,bloom:0,eye:EYE,st:0,lean:0,lx:0,kt:0,kp:0,kyt:0,ky:0,vx:0,vz:0,
    in:{mx:0,mz:0,sprint:0,jump:0,fire:0,ads:0,use:0,reload:0,knife:0,nade:0,swap:0}}
  const newGun=(id,up=0)=>{const g={id,up};g.mag=mag(g);g.res=res(g);return g}
  const mag=g=>Math.round(GUNS[g.id].mag*(g.up?1.5:1)),res=g=>Math.round(GUNS[g.id].res*(g.up?1.35:1))
  P.guns=[newGun('helwan')]
  const gun=()=>P.guns[P.cur]
  const gname=g=>(g.up?GUNS[g.id].up+(g.up>1?' '+roman(g.up):''):GUNS[g.id].name)+` (${GUNS[g.id].type})`
  // ---- world
  const F=M.floors,SO=M.solids
  function floorAt(x,z){for(let i=0;i<F.length;i++){const f=F[i];if(x>=f[0]&&x<=f[1]&&z>=f[2]&&z<=f[3])return f[4]===f[5]?f[4]:f[4]+(f[5]-f[4])*clamp((z-9.4)/7,0,1)}return null}
  const closed=()=>M.doors.filter(d=>!S.doors[d.id]).map(d=>d.box)
  let solid=[],shots=[],tbox=null;const redo=()=>{const c=closed().concat(tbox?[tbox]:[]);solid=SO.concat(c.map(b=>[b[0],b[1],b[2],b===tbox?b[3]:99,b[4],b[5]]));shots=M.rays.concat(c)};redo()
  // the hall floor hangs over some of the window rooms, so those get their own floor
  const under=(x,y,z)=>{for(const a of M.alc)if(x>a[0]&&x<a[1]&&z>a[2]&&z<a[3]&&y>a[4]-.3&&y<a[4]+3)return a[4];return null},floorR=(x,y,z)=>under(x,y,z)??floorAt(x,z)
  const inside=(x,z,y,r)=>{for(const b of solid)if(x>b[0]-r&&x<b[1]+r&&z>b[4]-r&&z<b[5]+r&&b[2]<y+1.6&&b[3]>y+.38)return b;return null}
  // ceilings. some of them slope, like the ones over the stairs
  const RO=M.roofs||[],roofAt=(x,z)=>{for(const f of RO)if(x>=f[0]&&x<=f[1]&&z>=f[2]&&z<=f[3])return f[4]+(f[5]-f[4])*(z-f[2])/(f[3]-f[2]);return null}
  // lowest thing over your head
  const over=(x,z,y)=>{let t=99;for(const e of[-.2,0,.2]){const q=roofAt(x,z+e);if(q!==null&&q<t)t=q}for(const b of solid)if(b[2]>y+.9&&b[2]<t&&x>b[0]-.2&&x<b[1]+.2&&z>b[4]-.2&&z<b[5]+.2)t=b[2];return t}
  // the thing under your feet, if any
  const topOf=(x,z,y)=>{let t=null;for(const b of solid)if(b[3]<=y+.38&&x>b[0]-.12&&x<b[1]+.12&&z>b[4]-.12&&z<b[5]+.12&&(!t||b[3]>t[3]))t=b;return t}
  // shortest way off a box that ends on real floor
  const off=(b,o)=>{let q=null;for(const[x,z]of[[b[0]-.5,o.z],[b[1]+.5,o.z],[o.x,b[4]-.5],[o.x,b[5]+.5]]){const f=floorAt(x,z);if(f===null||inside(x,z,f,.25))continue;const d=hyp(x-o.x,z-o.z);if(!q||d<q[2])q=[x,z,d]}return q}
  // slides along walls. up is how high it can step
  function slide(o,dx,dz,r,up){
    const go=(ax,d)=>{if(!d)return;const s=Math.sign(d),nx=o.x+(ax?d:0),nz=o.z+(ax?0:d)
      const px=nx+(ax?s*r:0),pz=nz+(ax?0:s*r),f=floorAt(px,pz);if(f===null||f>o.y+up)return
      const b=inside(nx,nz,o.y,r);if(b){const c=inside(o.x,o.z,o.y,r);if(!c)return;const cx=(b[0]+b[1])/2,cz=(b[4]+b[5])/2;if((ax?nx-cx:nz-cz)*d<0)return}
      if(ax)o.x=nx;else o.z=nz}
    go(1,dx);go(0,dz)}
  function ray(x,y,z,dx,dy,dz,max,walk){let best=max,n=null
    for(const b of walk?solid:shots){let t0=0,t1=best,ax=0,sg=0;const lo=[b[0],b[2],b[4]],hi=[b[1],b[3],b[5]],o=[x,y,z],d=[dx,dy,dz];let ok=1
      for(let i=0;i<3&&ok;i++){if(Math.abs(d[i])<1e-9){if(o[i]<lo[i]||o[i]>hi[i])ok=0;continue}
        let a=(lo[i]-o[i])/d[i],c=(hi[i]-o[i])/d[i],q=-1;if(a>c){[a,c]=[c,a];q=1}if(a>t0){t0=a;ax=i;sg=q}if(c<t1)t1=c;if(t0>t1)ok=0}
      if(ok&&t0>0&&t0<best){best=t0;n=[0,0,0];n[ax]=sg}}
    // floors and ceilings by walking the ray
    for(let t=.3;t<best;t+=.3){const h=y+dy*t,f=floorR(x+dx*t,h,z+dz*t);if(f!==null&&h<f){let a=t-.3,b=t;for(let i=0;i<6;i++){const m=(a+b)/2,q=floorR(x+dx*m,y+dy*m,z+dz*m);q!==null&&y+dy*m<q?b=m:a=m}best=b;const w=f-(floorAt(x+dx*(b-.12),z+dz*(b-.12))??f);n=Math.abs(w)>.3?[0,0,-Math.sign(dz)]:[0,1,0];break}
      const c=f===null?null:under(x+dx*t,h,z+dz*t)===null?roofAt(x+dx*t,z+dz*t):null;if(f!==null&&h>(c===null?f+4.2:f<0?f+6.5:c)){best=t;n=[0,-1,0];break}
      if(f===null&&t>1&&!n&&0){best=t;break}}
    return{t:best,n}}
  const see=(ax,ay,az,bx,by,bz,walk)=>{const d=hyp(bx-ax,by-ay,bz-az)||1;return ray(ax,ay,az,(bx-ax)/d,(by-ay)/d,(bz-az)/d,d,walk).t>=d-.05}
  // arm goes back, then lets go. the throw lands where you look, if its close enough to reach
  function wind(k){P.thr=THROW;P.thk=k;if(P.rel&&!GUNS[gun()?.id]?.shell)P.rel=0}
  function lob(v){const e=eye(),c=Math.cos(P.pitch),dx=-Math.sin(P.yaw)*c,dy=Math.sin(P.pitch),dz=-Math.cos(P.yaw)*c;const t=ray(...e,dx,dy,dz,40).t
    const s=Math.min(.4,t*.5),x=e[0]+dx*s,y=e[1]+dy*s,z=e[2]+dz*s,h=Math.max(.05,(t-s)*c),d=dy*(t-s),a=11*h*h/(2*v*v),q=h*h-4*a*(a+d),up=P.pitch+.35,w=q>0?Math.min(up,Math.atan((h-Math.sqrt(q))/(2*a))):up,o=Math.cos(w)*v
    return{x,y,z,vx:-Math.sin(P.yaw)*o,vy:Math.sin(w)*v,vz:-Math.cos(P.yaw)*o}}
  const eye=()=>{const o=(P.lx||0),c=Math.cos(P.yaw),n=Math.sin(P.yaw);return[P.x+c*o,P.y+P.eye-Math.abs(o)*.16,P.z-n*o]}
  // which boards does a line cross
  function boards(x,y,z,dx,dy,dz,max){const o=[];for(let w=0;w<M.windows.length;w++){const n=S.win[w].n;if(!n)continue;const W=M.windows[w],v=dx*W[2]+dz*W[3];if(Math.abs(v)<.02)continue
      for(let i=0;i<n;i++){const p=M.planks[w][i],t=((W[0]-x)*W[2]+(W[1]-z)*W[3]+p[2]+.02)/v;if(t<=0||t>max)continue
        const a=(x+dx*t-W[0])*W[3]-(z+dz*t-W[1])*W[2]-p[0],b=y+dy*t-W[4]-p[1],c=Math.cos(p[3]),s=Math.sin(p[3]);if(Math.abs(a*c+b*s)<PLANK[0]&&Math.abs(b*c-a*s)<PLANK[1])o.push({t,w,i,n:[-Math.sign(v)*W[2],0,-Math.sign(v)*W[3]]})}}
    return o}
  // ---- pathfinding: one map of distances to the player, shared by every zombie
  const N=GX*GZ,fl=new Float32Array(N).fill(-99),open=new Uint8Array(N),cost=new Float32Array(N)
  const ci=(x,z)=>{const i=(x-OX)/CS|0,j=(z-OZ)/CS|0;return i<0||j<0||i>=GX||j>=GZ?-1:j*GX+i},cx=i=>OX+(i%GX+.5)*CS,cz=i=>OZ+((i/GX|0)+.5)*CS
  function grid(){for(let i=0;i<N;i++){const x=cx(i),z=cz(i),f=floorAt(x,z);fl[i]=f===null?-99:f;open[i]=f!==null&&!inside(x,z,f,.27)?1:0}}
  grid()
  // a train standing in the station is a wall
  function park(on){const d=S.train.dir;tbox=on?[Math.min(d*25,d*-29),Math.max(d*25,d*-29),-1.1,2.8,-1.45,1.45]:null;redo();for(let j=0;j<GZ;j++){const z=OZ+(j+.5)*CS;if(Math.abs(z)>1.75)continue;for(let i=0;i<GX;i++){const x=OX+(i+.5)*CS,f=fl[j*GX+i];open[j*GX+i]=f>-9&&!inside(x,z,f,.27)?1:0}}flow();exits()}
  const NB=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]]
  const near=(x,z,y)=>{let c=ci(x,z);if(c>=0&&open[c])return c;let b=-1,bd=9;for(let a=-4;a<=4;a++)for(let e=-4;e<=4;e++){const q=ci(x+a*CS,z+e*CS);if(q<0||!open[q])continue;const d=hyp(cx(q)-x,cz(q)-z)+Math.abs(fl[q]-(y??P.base??P.y));if(d<bd){bd=d;b=q}}return b}
  const away=new Float32Array(N) // distance to the nearest tunnel, for whoever is running off
  function flow(){const s=near(P.x,P.z);if(s>=0)spread_(cost,[s])}
  const lure=new Float32Array(N) // distance to the speaker
  function exits(){spread_(away,M.tunnels.map(t=>near(Math.sign(t[0])*38,0,-1.1)).filter(c=>c>=0))}
  function spread_(cost,from){cost.fill(1e9);const Q=Array.from({length:700},()=>[]);for(const s of from){cost[s]=0;Q[0].push(s)}
    for(let b=0;b<Q.length;b++)for(let k=0;k<Q[b].length;k++){const c=Q[b][k];if((cost[c]*2|0)<b)continue;const i=c%GX,j=c/GX|0
      for(const[a,e,w]of NB){const ni=i+a,nj=j+e;if(ni<0||nj<0||ni>=GX||nj>=GZ)continue;const n=nj*GX+ni;if(!open[n])continue
        if(a&&e&&(!open[j*GX+ni]||!open[nj*GX+i]))continue
        const dy=fl[c]-fl[n];if(dy>1.4||dy<-1.4||(a&&e&&Math.abs(dy)>.5))continue // going n to c
        const v=cost[c]+w*CS+(dy>.5?2.2:dy<-.5?.4:0);if(v<cost[n]-1e-4){cost[n]=v;const q=v*2|0;if(q<Q.length)Q[q].push(n)}}}}
  let flowT=0;exits()
  // ---- money
  const give=(n,tag)=>{if(S.double>0)n*=2;P.pts+=n;P.total+=n;E('pts',{n,tag})}
  const pay=n=>{if(P.pts<n)return false;P.pts-=n;E('pts',{n:-n});return true}
  // ---- zombies
  const KINDS=['suit','worker','nurse','elder','woman','guard']
  function spawn(boss,role){const RL=ROLES[role];if(boss&&!BOSS[boss])boss='watch';const BB=BOSS[boss]
    const r=S.round,sp=[];M.windows.forEach((w,i)=>{if(S.zones[w[5]]){const d=hyp(w[0]-P.x,w[1]-P.z)+Math.abs(w[4]-P.y)*3;sp.push([i,(i===S.lastW?.35:1)/(20+d)])}})
    // close windows are only a bit more likely, and rarely the same one twice. tunnels get their own share
    const ws=sp.reduce((a,q)=>a+q[1],0),ts=P.y>2?.08:.32;M.tunnels.forEach((t,i)=>sp.push([-1-i,ws*ts/(1-ts)/M.tunnels.length]))
    let s=0;for(const q of sp)s+=q[1];let k=rnd()*s,w=sp[0][0];for(const q of sp)if((k-=q[1])<0){w=q[0];break}
    if(boss)w=-1-(rnd()*2|0)
    if(w>=0)S.lastW=w
    const run=clamp((r-2)/8,0,1),a=rnd(),sp0=a<run*.75?3.3+rnd()*1.0:a<run*.75+.35?1.9+rnd()*.5:.95+rnd()*.35
    const z={id:++S.id,kind:boss?'brute':RL?RL.kind:pick(KINDS),role:RL?role:null,boss,hp:boss?HP(r)*BB.hp+500:HP(r),st:'walk',t:0,x:0,y:0,z:0,yaw:0,sp:boss?BB.sp:Math.min(sp0,4.35),h:boss?2.25:1.78,cd:0,win:-1,slow:0,vy:0,ph:rnd()*9,stag:0,wob:rnd()*6.3,gait:sp0>2.8?'run':sp0>1.6?'walk':'slouch',lane:(rnd()-.5)*1.2,rest:0,hx:0,hy:0,hz:0}
    if(role==='thief'){z.sp=3.5;z.gait='run';z.hp*=.75}else if(role==='inspector'){z.sp=1.9;z.gait='walk';z.hp*=1.25;z.wcd=2+rnd()*3;z.blows=r>=20?2:1}else if(role==='seller'){z.sp=1.15;z.gait='slouch';z.hp*=1.4}
    if(RL&&!S.met[role]){S.met[role]=1;E('meet',{role})}
    z.max=z.hp
    if(w<0){const t=M.tunnels[-1-w];z.x=Math.sign(t[0])*(33+rnd()*5);z.z=(rnd()-.5)*2;z.y=-1.1}
    else{const W=M.windows[w];z.win=w;z.st='out';z.x=W[0]-W[2]*(1.0+rnd()*.35)+(W[3]?(rnd()-.5)*.9:0);z.z=W[1]-W[3]*(1.0+rnd()*.35)+(W[2]?(rnd()-.5)*.9:0);z.y=W[4];z.yaw=Math.atan2(W[2],W[3]);z.t=.6+rnd()}
    head(z);S.zs.push(z);E('spawn',{z});return z}
  // five normal ones that walk out of a tunnel shoulder to shoulder
  function pack(){const t=pick(M.tunnels),s=Math.sign(t[0]),id=++S.id,sp=Math.max(1.9,Math.min(3.1,1.7+S.round*.1));for(let i=0;i<PACK.n;i++){const z=spawn();z.win=-1;z.st='walk';z.x=s*(34+(i>>1)*.75);z.z=(i%2?.45:-.45)*(i===4?0:1);z.y=-1.1;z.yaw=-s*1.57;z.pack=id;z.psp=z.sp=sp;z.gait=sp>2.7?'run':'walk';z.lane=0;head(z)}E('pack',{dir:s})}
  // out of the train and onto the platform
  function step_(z,x){const s=S.train.side;z.win=-1;z.st='exit';z.t=0;z.dur=.75;z.fx=x;z.fz=s*1.15;z.fy=.05;z.tx=x+(rnd()-.5)*.6;z.tz=s*(2.75+rnd()*.35);z.ty=0;z.x=x;z.z=z.fz;z.y=z.fy;z.yaw=s>0?0:3.1416;z.vel=1.6;head(z)}
  // rough head spot, the game overwrites it with the real one from the model
  const head=z=>{z.hx=z.x+Math.sin(z.yaw)*.18;z.hz=z.z+Math.cos(z.yaw)*.18;z.hy=z.y+z.h*.93}
  function kill(z,how,dir,free){if(z.st==='dead')return;z.st='dead';z.t=0;z.how=how;z.dir=dir;S.kills++;if(how==='head')S.heads++;if(how==='train')S.trainKills++
    if(z.loot){P.pts+=z.loot;E('lootback',{n:z.loot,z});z.loot=0}
    if(how!=='nuke'&&!free)give(z.boss?500:how==='head'?100:how==='knife'?130:how==='trap'?40:60,how)
    E('die',{z,how,dir});S.sinceDrop++
    if(z.boss){drop(z,'max')}else if(how!=='nuke'&&S.dropN<4&&z.y>-1&&(rnd()<.025||S.sinceDrop>28)){const k=['max','insta','double'];if(S.round-S.nukeR>=S.nukeGap)k.push('nuke');drop(z,pick(k))}}
  function drop(z,kind){S.sinceDrop=0;S.dropN++;if(kind==='nuke')S.nukeR=S.round;let x=clamp(z.x,-28,28),q=z.z,y=z.y;const W=M.windows[z.win];if(W){x=W[0]+W[2]*1.3;q=W[1]+W[3]*1.3;y=W[4]}
    const c=near(x,q,y);if(c>=0&&ci(x,q)!==c){x=cx(c);q=cz(c)}S.drops.push({kind,x,z:q,y:floorAt(x,q)??y,t:26,id:++S.id});E('drop',{kind})}
  // the tray goes off: takes everyone near him with it
  function blow(z){if(z.st==='dead')return;const x=z.x,y=z.y+1,q=z.z;kill(z,'boom',[0,.6,0]);boom(x,y,q,BLAST,HP(S.round)*2.6+300,'boom',1);E('tray',{x,y,z:q});const e=hyp(P.x-x,P.z-q);if(e<BLAST*.86&&Math.abs(P.y-z.y)<2)hurtP(62*(1-e/BLAST*.55),{x,z:q,tray:1})}
  function hurtZ(z,d,o){if(z.st==='dead')return
    if(z.role==='seller'&&(o.tray||o.how==='boom'||o.how==='zap')){E('hit',{z,at:o.at,how:'boom',dir:o.dir,weak:1});blow(z);return}
    // he chokes on the whistle and everyone around him loses it for a moment
    if(z.inh>0&&o.pts!==0){z.inh=0;calm(z);let n=0;for(const q of S.zs)if(q!==z&&!q.boss&&q.st==='walk'&&hyp(q.x-z.x,q.z-z.z)<10&&Math.abs(q.y-z.y)<2.5){q.stag=Math.max(q.stag,3);n++}z.stag=1.3;E('choke',{z,n});give(50,'choke')}
    if((S.insta>0||o.one)&&!z.boss)d=1e9
    if(z.boss&&o.how!=='train'){if(o.weak){d=d*(z.boss==='driver'&&!(z.callT>0)?3:6)+z.max*.022;if(z.callT>0&&(z.lampD=(z.lampD||0)+d)>z.max*.045){z.callT=0;z.ccd=24;z.stag=1.8;E('cancel',{z});give(100,'cancel')}z.lamp=(z.lamp||0)+1;z.rage=(z.rage||0)+d;if(z.rage>z.max*.22&&S.t>(z.calm||0)){z.rage=0;z.stag=z.boss==='gate'?2.8:1.5;z.calm=S.t+4.5;z.dash=z.wind=0;z.st='walk';E('bosshurt',{z})}}else if(o.how!=='zap'&&o.how!=='boom'&&!(z.boss==='gate'&&z.stag>0))d*=.42}
    z.hp-=d;E('hit',{z,at:o.at,how:o.how,dir:o.dir,weak:o.weak});if(z.hp<=0)kill(z,o.how,o.dir);else{if(o.pts!==0)give(10);if(!z.boss&&(o.how==='head'||d>z.max*.35))z.stag=Math.max(z.stag,.28)}}
  // done whistling, now he comes for you like the rest
  const calm=z=>{z.blows=0;z.done=1;z.sp=S.round>=10?3.5:2.2;z.gait=z.sp>2.8?'run':'walk'}
  function hurtP(d,from){if(P.down>0||S.over||P.safe>0||S.god||d<=0)return;P.hp-=d;P.hurt=0;E('hurt',{d,x:from?.x,z:from?.z})
    if(P.hp<=0){P.hp=0;if(P.perks.revive){P.down=1.7;delete P.perks.revive;E('down')}else{S.over=true;E('over',{by:from})}}}
  // ---- shooting
  // down the sights the first shot goes exactly where the post points
  // your hands can be empty while the only gun is in the ticket machine
  const spread=()=>{const g=GUNS[gun()?.id];if(!g)return .03;const m=hyp(P.vx,P.vz),a=P.ads*P.ads*(3-2*P.ads);return g.hip*(1+m*.09)*(1-a)+(g.ads||m*.0006)*a+P.bloom*(1-a*.72)+(P.ground?0:.02)-(P.st&&P.ground?g.hip*(1-a)*(P.st>1?.5:.3):0)}
  function ballistic(dx,dy,dz,g,G){
    const[ox,oy,oz]=eye(),w=ray(ox,oy,oz,dx,dy,dz,70),hs=[]
    for(const z of S.zs){if(z.st==='dead')continue
      const hr=z.boss?.24:.175,ex=z.hx-ox,ey=z.hy-oy,ez=z.hz-oz,t=ex*dx+ey*dy+ez*dz;let hit=null
      if(t>0&&t<w.t+.1){const q=ex*ex+ey*ey+ez*ez-t*t;if(q<hr*hr)hit={z,t:t-Math.sqrt(hr*hr-q),how:'head'}}
      if(z.boss==='gate'){const fx=Math.sin(z.yaw),fz=Math.cos(z.yaw);
        // under the gate his shins are open
        {const bx=z.x-ox,bz=z.z-oz,q=dx*dx+dz*dz,u=q>1e-6?(bx*dx+bz*dz)/q:0,h=oy+dy*u-z.y;if(u>0&&u<w.t+.1&&h>.06&&h<.50&&(bx-dx*u)**2+(bz-dz*u)**2<.105)hit={z,t:u-.2,how:'body',weak:1}}
        // and bullets from the front bounce off
        const v=dx*fx+dz*fz;if(!(z.stag>0)&&v<-.05){const u=((z.x+fx*GATE.z-ox)*fx+(z.z+fz*GATE.z-oz)*fz)/v,h=oy+dy*u-z.y,s=(ox+dx*u-z.x)*fz-(oz+dz*u-z.z)*fx;if(u>0&&u<w.t+.1&&h>GATE.lo&&h<GATE.hi&&Math.abs(s)<GATE.w){hs.push({z,t:u,shield:1,sn:[fx,0,fz]});continue}}}
      if(z.boss==='driver'){const bx=z.x+Math.sin(z.yaw)*.36-ox,by=z.y+1.50-oy,bz=z.z+Math.cos(z.yaw)*.36-oz,u=bx*dx+by*dy+bz*dz;if(u>0&&u<w.t+.1&&bx*bx+by*by+bz*bz-u*u<.055)hit={z,t:u-.3,how:'body',weak:1}}
      if(z.boss==='watch'){const bx=z.x-Math.sin(z.yaw)*.42-ox,by=z.y+1.62-oy,bz=z.z-Math.cos(z.yaw)*.42-oz,u=bx*dx+by*dy+bz*dz;if(u>0&&u<w.t+.1&&bx*bx+by*by+bz*bz-u*u<.075)hit={z,t:u-.2,how:'body',weak:1}}
      if(z.role==='seller'){const bx=z.x+Math.sin(z.yaw)*.36-ox,by=z.y+z.h*.60-oy,bz=z.z+Math.cos(z.yaw)*.36-oz,u=bx*dx+by*dy+bz*dz;if(u>0&&u<w.t+.1&&bx*bx+by*by+bz*bz-u*u<.078&&(!hit||u-.2<hit.t))hit={z,t:u-.24,how:'body',tray:1}}
      if(!hit){ // body as a leaning capsule from the feet to the neck
        const ax=z.x-ox,ay=z.y+.25-oy,az=z.z-oz,bx=(z.hx-z.x)*.8,by=(z.hy-z.y)-.42,bz=(z.hz-z.z)*.8,r=z.boss?.42:.27
        const dd=1,db=dx*bx+dy*by+dz*bz,bb=bx*bx+by*by+bz*bz,da=dx*ax+dy*ay+dz*az,ab=ax*bx+ay*by+az*bz,den=dd*bb-db*db
        let v=den>1e-6?clamp((db*da-ab)/den,0,1):0;const u=da+db*v;if(u>0&&u<w.t+.1){const qx=ax+bx*v-dx*u,qy=ay+by*v-dy*u,qz=az+bz*v-dz*u,q=qx*qx+qy*qy+qz*qz;if(q<r*r)hit={z,t:u-Math.sqrt(r*r-q),how:'body'}}}
      if(hit)hs.push(hit)}
    hs.sort((a,b)=>a.t-b.t);return{w,hs}}
  function fire(){const g=gun(),G=GUNS[g.id];g.mag--;g.gave=0;P.cool+=60/G.rpm/(P.perks.tap?1.33:1)
    const mul=DM(g.up,g.id),lv=Math.min(3,g.up),ex=g.up>2?FXG[g.id]:null,n=G.pellets||1,done=new Set,sp=spread(),tr=[]
    for(let i=0;i<n;i++){const a=rnd()*6.283,q=Math.sqrt(rnd())*sp,yw=P.yaw+P.ky+Math.cos(a)*q,pt=P.pitch+P.kp+Math.sin(a)*q,c=Math.cos(pt),dx=-Math.sin(yw)*c,dy=Math.sin(pt),dz=-Math.cos(yw)*c
      const b=ballistic(dx,dy,dz,g,G);let end=b.w.t,k=0,wd=1,pen=G.pen+lv,hitN=b.w.n,wood=0
      const[X,Y,Z]=eye();if(G.rocket){S.rk.push({id:++S.id,x:X+dx*.5+Math.cos(yw)*.12,y:Y+dy*.5-.08,z:Z+dz*.5-Math.sin(yw)*.12,dx,dy,dz,t:4,d:G.dmg*mul,r:G.rocket+Math.min(2,g.up)*.5,up:g.up,ex});E('rocket');break}
      if(G.zap){let first=b.hs[0]?.z;if(!first){let bd=.93;for(const z of S.zs){if(z.st==='dead')continue;const ex=z.x-X,ey=z.y+1.2-Y,ez=z.z-Z,d=hyp(ex,ey,ez),q=(ex*dx+ey*dy+ez*dz)/d;if(d<16&&q>bd&&see(X,Y,Z,z.x,z.y+1.2,z.z)){bd=q;first=z}}}
        const chain=[];let at=first;while(at&&chain.length<G.zap+lv*3){chain.push(at);let nx=null,nd=5;for(const z of S.zs)if(z.st!=='dead'&&!chain.includes(z)){const d=hyp(z.x-at.x,z.y-at.y,z.z-at.z);if(d<nd){nd=d;nx=z}}at=nx}
        E('zap',{chain:chain.map(z=>[z.x,z.y+1.25,z.z]),end:[X+dx*end,Y+dy*end,Z+dz*end]});if(ex){const a=chain[0],x=a?a.x:X+dx*(end-.3),z=a?a.z:Z+dz*(end-.3);S.pools.push({id:++S.id,x,z,y:floorAt(x,z)??P.y,t:4,n:0,d:G.dmg*mul*.15})}for(const z of chain)hurtZ(z,G.dmg*mul,{how:'zap',at:[z.x,z.y+1.2,z.z]});break}
      const ev=b.hs.concat(boards(X,Y,Z,dx,dy,dz,b.w.t)).sort((p,q)=>p.t-q.t)
      for(const h of ev){if(pen<=0)break
        // small bullets stop in the wood, bigger ones go through but lose a bit
        if(h.n&&!h.shield){if(i<4)E('wood',{at:[X+dx*h.t,Y+dy*h.t,Z+dz*h.t],n:h.n});if(G.pen<2){end=h.t;hitN=null;wood=1;break}wd*=.7;continue}
        if(h.shield){if(i<4)E('shield',{at:[X+dx*h.t,Y+dy*h.t,Z+dz*h.t],n:h.sn});end=h.t;hitN=null;wood=1;break}
        pen--;const fall=G.pellets?clamp(1.35-h.t/14,.15,1):1,at=[X+dx*h.t,Y+dy*h.t,Z+dz*h.t]
        hurtZ(h.z,G.dmg*mul*fall*(h.how==='head'?G.head:1)*(k?.75:1)*wd,{how:h.how,weak:h.weak,one:G.one,tray:h.tray,at,dir:[dx,dy,dz],pts:done.has(h.z)?0:1});done.add(h.z);k++;if(ex)extra(ex,g,G,h,mul,dx,dz);if(h.z.boss){end=h.t;break}}
      tr.push([dx,dy,dz,end,k<1&&end<69&&!wood?hitN:null])}
    P.bloom=Math.min(.045,P.bloom+G.hip*(G.auto?.13:.18));{const m=(1-P.ads*.3)*STANCE[P.st][2];P.kt+=G.kick*(.8+rnd()*.35)*m;P.kyt+=(rnd()-.5)*G.kick*.7*m;P.pitch=clamp(P.pitch+G.kick*.16*m,-1.45,1.45)}E('shot',{gun:g.id,up:g.up,tr,last:g.mag===0})}
  // what a level 3 gun does on top of the hit
  function extra(ex,g,G,h,mul,dx,dz){const z=h.z,dead=z.st==='dead'
    if(ex==='fire'){if(!dead){z.burn=3;z.bd=Math.max(z.bd||0,G.dmg*mul*(z.boss?.2:.6))}}
    else if(ex==='push'){if(!dead&&!z.boss&&z.st==='walk'&&h.t<10&&!(z.kt>0)){const l=hyp(dx,dz)||1;z.kx=dx/l*8;z.kz=dz/l*8;z.kt=.32;z.stag=Math.max(z.stag,.8)}}
    else if(dead&&h.how==='head'){if(ex==='back'){if(g.mag<mag(g)&&!g.gave){g.gave=1;g.mag++;E('back')}}else if(ex==='jump')hop(z,G,mul,3)}}
  // the bullet carries on into the closest one it can see
  function hop(z,G,mul,n){let b=null,bd=6;for(const q of S.zs){if(q.st==='dead'||q===z||q.st==='gone')continue;const d=hyp(q.x-z.x,q.y-z.y,q.z-z.z);if(d<bd&&see(z.x,z.y+1.5,z.z,q.x,q.y+1.4,q.z)){bd=d;b=q}}
    if(!b)return;E('hop',{a:[z.x,z.y+1.6,z.z],b:[b.hx,b.hy,b.hz]});const l=bd||1;hurtZ(b,G.dmg*mul*G.head*.8,{how:'head',one:G.one,at:[b.hx,b.hy,b.hz],dir:[(b.x-z.x)/l,.1,(b.z-z.z)/l]});if(b.st==='dead'&&n>1)hop(b,G,mul,n-1)}
  const canRel=()=>{const g=gun();return g.mag<mag(g)&&g.res>0&&!P.rel&&!P.sw}
  const relTime=()=>{const g=GUNS[gun().id];return(g.shell||g.reload)*(P.perks.speed?.5:1)}
  function reload(){if(!canRel())return;P.rel=relTime()+(GUNS[gun().id].shell?.25:0);P.relMax=P.rel;E('reload',{gun:gun().id,t:P.rel})}
  // your own rockets and grenades hurt a bit up close, but they never finish you off
  function boom(x,y,z,r,d,how,fire,own){E('boom',{x,y,z,fire,small:r<2.5});if(own){const e=hyp(P.x-x,P.z-z),v=Math.max(0,P.y-y,y-P.y-1.7);if(e<SELF.r&&v<1&&(e<.8||see(x,y+.15,z,P.x,P.y+1,P.z)))hurtP(Math.max(0,Math.min(SELF.d*(1-e/SELF.r),P.hp-1)),{x,z,self:1})}
    for(const q of S.zs){const e=hyp(q.x-x,q.y+.9-y,q.z-z);if(e<r&&q.st!=='dead')hurtZ(q,d*(1-e/r*.6),{how,at:[q.x,q.y+1,q.z],dir:[(q.x-x)/e,.4,(q.z-z)/e]})}}
  // ---- things to use
  const fmt=n=>n.toLocaleString('en-US')
  const coming=i=>S.zs.some(q=>q.win===i&&q.st==='vault')
  function target(){const o=[],fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),b=S.box
    const add=(x,y,z,r,q,any)=>{const dx=x-P.x,dz=z-P.z,d=hyp(dx,dz);if(d>r||Math.abs(y-P.y)>1.3)return;const dot=d<.5?1:(dx*fx+dz*fz)/d;if(dot<.35&&!any)return;o.push([d-dot+(any&&dot<.35?4:0),q])}
    M.windows.forEach((w,i)=>{if(S.win[i].n<5&&!coming(i))add(w[0]+w[2]*.5,w[4],w[1]+w[3]*.5,2.5,{id:'win',i,text:'Hold to board up',free:1},1)})
    for(const d of M.doors)if(!S.doors[d.id])add(d.at[0]+clamp(P.x-d.at[0],-(d.box[1]-d.box[0])/2,(d.box[1]-d.box[0])/2)*(d.box[1]-d.box[0]>1?1:0),d.at[1],d.box[5]-d.box[4]>1.5?d.at[2]+clamp(P.z-d.at[2],-1,1):(d.box[4]+d.box[5])/2,2.1,{id:'door',d,text:d.kind==='rubble'?'Clear the rubble':'Open: '+d.name,cost:d.cost})
    for(const w of M.wallguns){const G=GUNS[w.gun],own=P.guns.find(g=>g?.id===w.gun),a=[w.p[0]+w.n[0]*.5,w.p[1]-1.45,w.p[2]+w.n[1]*.5]
      if(own){const c=own.up?refill(own):w.cost/2|0;add(...a,1.9,{id:'wammo',g:own,text:`${gname(own)} ammo`,cost:c,off:own.res>=res(own)?'Ammo is full':null})}else add(...a,1.9,{id:'wgun',w,text:`${G.name} (${G.type})`,cost:w.cost})}
    for(const d of S.floor)add(d.x,d.y,d.z,1.7,{id:'pick',d,text:`Pick up ${gname(d.g)}`,free:1,off:P.guns.some(g=>g?.id===d.g.id)||S.punch.gun?.id===d.g.id?'You already have one':null}),o.length&&o.at(-1)[1].d===d&&(o.at(-1)[0]-=.6)
    const bp=M.boxes[b.at];if(b.st==='closed')add(bp[0],bp[1],bp[2],1.9,{id:'box',text:'Mystery Box',cost:950});else if(b.st==='spin')add(bp[0],bp[1],bp[2],2.0,{id:'boxskip',key:'skip',text:'Show it now',free:1});else if(b.st==='ready')add(bp[0],bp[1],bp[2],2.0,{id:'take',text:`Take ${GUNS[b.gun].name} (${GUNS[b.gun].type})`,free:1,back:1})
    for(const k of M.perks){const p=PERKS[k.id];add(k.p[0],k.p[1],k.p[2],1.25,{id:'perk',p:k.id,text:p.name,cost:p.cost*(k.id==='revive'?2**S.revives:1),say:p.say,off:P.perks[k.id]?'You already have this':!S.power?'Needs electricity':null})}
    if(gun())for(const a of M.ammo){const g=gun(),c=refill(g);add(a[0]+Math.sin(a[3])*.5,a[1],a[2]+Math.cos(a[3])*.5,1.8,{id:'ammo',text:`Refill ${gname(g)}`,cost:c,say:'Works on any gun, even from the box',off:g.res>=res(g)&&g.mag>=mag(g)?'Ammo is full':null})}
    {const g=gun(),c=g?UPCOST(g.up):0,q=S.punch;if(q.st==='ready')add(4,0,-19.7,2.1,{id:'ptake',text:`Take ${gname(q.gun)}`,free:1});else if(q.st==='idle'&&g)add(4,0,-19.7,2.1,{id:'punch',text:`Punch-a-Ticket: ${gname(g)}`,cost:c,say:!g.up?'Damage x2.6, bigger mag, full ammo':g.up<2?'Damage x5 in total, full ammo':g.up<3?`${FXSAY[FXG[g.id]]}. Damage x${+DM(3,g.id).toFixed(1)}, full ammo`:`Level ${roman(g.up+1)}. Damage x${+DM(g.up+1,g.id).toFixed(1)}, full ammo`,off:!S.power?'Needs electricity':null})}
    add(SPK.at[0],SPK.at[1],SPK.at[2]+.5,1.7,{id:'spk',text:'Station speaker',cost:SPK.cost,say:'Throw it and they run to it. On the tracks, a train follows.',off:P.spk>=SPK.max?`You can only carry ${SPK.max}`:null})
    {const f=P.guns.some(g=>g&&g.id==='saqr');add(-.3,0,-19.85,1.9,{id:'heat',text:'Heat scope for the Saqr',cost:HEAT,say:'Zombies glow in the dark. You can turn it on and off.',off:P.heat?'You already have this':!f?'Only fits the Saqr sniper from the Mystery Box':null})}
    if(!S.power)add(M.power[0],0,M.power[2],2.0,{id:'power',text:'Turn on the electricity',free:1})
    for(const a of M.trap.at)add(a[0],a[1],a[2],1.5,{id:'trap',text:'Electric gate, 25 seconds',cost:1000,off:!S.power?'Needs electricity':S.trap.on>0?'Running':S.trap.cd>0?'Cooling down':null})
    o.sort((a,b)=>a[0]-b[0]);return o[0]?.[1]||null}
  const take=(g,n=2)=>{if(P.guns[0]===null)P.guns=[g],P.cur=0;else if(P.guns.length<Math.max(2,n)){P.guns.push(g);P.cur=P.guns.length-1}else P.guns[P.cur]=g;P.rel=0;P.cool=0;P.sw=.5;P.swMax=.5;E('equip',{gun:g.id})}
  // put a gun on the floor in front of you. you can grab it back for a while.
  // tries spots around you and keeps the closest one where the whole gun lies flat, touches nothing and you can see it
  const rest=(x,z)=>{const t=P.on?topOf(x,z,P.y+.05):null,f=floorAt(x,z);if(t&&(f===null||t[3]>f))return t[3];if(f===null)return null
    if(f<-.5)return Math.abs(z)<.5?-1:Math.abs(z)<1.35?null:-1.1 // sleepers, or the gravel past the rails
    if(z>9.4&&z<16.4&&((x>8&&x<13)||(x>-19&&x<-14)))return 3.2*(Math.floor((z-9.4)/.35+1e-6)+1)/20 // the step, not the slope
    return f}
  const fits=(x,z,y,a,h)=>{const c=Math.cos(a),s=-Math.sin(a),k=Math.max(1,Math.ceil(h/.12));for(let i=-k;i<=k;i++)for(const w of[-.16,0,.16]){const px=x+c*h*i/k-s*w,pz=z+s*h*i/k+c*w,f=rest(px,pz);if(f===null||Math.abs(f-y)>.03)return false;for(const b of solid)if(px>b[0]-.04&&px<b[1]+.04&&pz>b[4]-.04&&pz<b[5]+.04&&b[2]<y+.3&&b[3]>y+.03)return false}return true}
  const SPOTS=[];for(const a of[0,.4,-.4,.8,-.8,1.3,-1.3,1.9,-1.9,2.5,-2.5,3.14])for(const k of[1.2,1,.8,.6,.4,.2,0])SPOTS.push([a,k,Math.abs(a)*.55+Math.abs(k-1.1)]);SPOTS.sort((a,b)=>a[2]-b[2])
  function lay(g,n=0){const h=LEN[g.id]+.03,e=eye();let o=null
    out:for(const[drop,gap]of[[.6,.6],[1.35,.6],[1.35,0]])for(const[a,k]of SPOTS){let x=P.x-Math.sin(P.yaw+a)*k,z=P.z-Math.cos(P.yaw+a)*k;const f=floorAt(x,z),pit=f!==null&&f<-.5&&!P.on,st=f!==null&&z>9.4&&z<16.4&&((x>8&&x<13)||(x>-19&&x<-14))
        if(pit){x=-45.5+.7*Math.round((x+45.5)/.7);if(Math.abs(z)<1.35)z=clamp(z,-.3,.3)}else if(st)z=9.4+.35*(Math.floor((z-9.4)/.35)+.5)
        const y=rest(x,z);if(y===null||hyp(x-P.x,z-P.z)>1.5||Math.abs(y-P.y)>drop||(gap&&S.floor.some(d=>hyp(d.x-x,d.z-z)<gap&&Math.abs(d.y-y)<.6)))continue
        if(!see(e[0],e[1],e[2],x,y+.12,z))continue
        for(const t of pit||st?[0]:[P.yaw+.5,P.yaw,P.yaw-.5,P.yaw+1.05,P.yaw-1.05,P.yaw+1.57])if(fits(x,z,y,t,h)){o={x,y,z,yaw:t};break out}}
    if(!o)o={x:P.x,y:P.y,z:P.z,yaw:P.yaw}
    S.floor.push({id:++S.id,g,n,...o,t:FLOOR});if(S.floor.length>5)S.floor.shift()}
  function toss(){const n=P.guns.length;if(n<2||!gun()){E('nodrop');return}const g=gun();lay(g,n);P.guns.splice(P.cur,1);P.cur=Math.min(P.cur,P.guns.length-1);P.rel=P.cool=0;P.sw=P.swMax=.4;E('tossed',{g});E('equip',{gun:gun().id})}
  function use(q){if(!q)return;if(q.off){E('no');return}if(q.cost&&!pay(q.cost)){E('no',{poor:1});return}
    if(q.id==='door'){S.doors[q.d.id]=true;for(const z of q.d.opens)S.zones[z]=true;redo();grid();flow();exits();E('door',{d:q.d})}
    else if(q.id==='wgun'){take(newGun(q.w.gun));E('buy')}
    else if(q.id==='wammo'){q.g.res=res(q.g);E('buy')}
    else if(q.id==='ammo'){const g=gun();g.res=res(g);g.mag=mag(g);P.rel=0;E('buy')}
    else if(q.id==='box'){const b=S.box;b.uses++;b.st='spin';b.t=3.6;b.lost=b.uses>3&&rnd()<.24;const o=Object.entries(BOX).filter(([k])=>!P.guns.some(g=>g?.id===k));let s=0;for(const e of o)s+=e[1];let k=rnd()*s;b.gun=o[0][0];for(const e of o)if((k-=e[1])<0){b.gun=e[0];break}E('box')}
    else if(q.id==='pick'){S.floor=S.floor.filter(d=>d!==q.d);if(P.guns[0]!==null&&P.guns.length>1&&P.guns.length>=Math.max(2,q.d.n))lay(gun());take(q.d.g,q.d.n)}
    else if(q.id==='spk'){P.spk++;E('buy');E('gotspk',{n:P.spk})}
    else if(q.id==='take'){take(newGun(S.box.gun));S.box.st='closed';E('buy')}
    else if(q.id==='perk'){P.perks[q.p]=1;if(q.p==='jug'){P.max=200;P.hp=200}if(q.p==='revive')S.revives++;E('perk',{p:q.p})}
    else if(q.id==='heat'){P.heat=1;P.heatOn=1;E('heat')}
    else if(q.id==='power'){S.power=true;E('power')}
    else if(q.id==='trap'){S.trap.on=25;E('trap')}
    else if(q.id==='punch'){const g=gun();S.punch={st:'work',t:3.2,gun:g,slots:Math.max(2,P.guns.length)};P.guns.splice(P.cur,1);P.cur=0;if(!P.guns.length)P.guns.push(null);P.rel=0;P.sw=.4;P.swMax=.4;E('punch')}
    else if(q.id==='ptake'){const g=S.punch.gun,sl=S.punch.slots||2;S.punch={st:'idle',t:0,gun:null};if(P.guns[0]===null)P.guns=[g],P.cur=0;else if(P.guns.length<sl)P.guns.push(g),P.cur=P.guns.length-1;else P.guns[P.cur]=g;P.sw=.5;P.swMax=.5;E('equip',{gun:g.id})}}
  // the speaker landed. if thats on the tracks the train gets there right as it stops talking
  function talk(n){const c=near(n.x,n.z,n.y),x=c>=0&&floorAt(n.x,n.z)===null?cx(c):n.x,z=c>=0&&floorAt(n.x,n.z)===null?cz(c):n.z,y=floorAt(x,z)??0,rail=y<-.9&&Math.abs(z)<1.75&&Math.abs(x)<30,T=S.train
    S.spk={id:n.id,x,y,z,on:SPK.on,rail};if(c>=0)spread_(lure,[c]);if(rail&&T.ph==='idle'&&!T.want)T.want={spk:1,x};E('spkon',{x,y,z,rail,busy:rail&&!T.want?.spk})}
  // ---- one step
  const soon=()=>{const t=S.train;if(t.ph==='idle')t.t=Math.min(t.t,1.2)}
  function step(dt){S.t+=dt;if(S.over){for(const z of S.zs)z.t+=dt;return}
    const I=P.in;P.safe=Math.max(0,(P.safe||0)-dt)
    // player
    if(P.down>0){P.down-=dt;if(P.down<=0){P.hp=P.max;P.safe=2;E('revived');for(const z of S.zs)if(z.st!=='dead'&&hyp(z.x-P.x,z.z-P.z)<7&&Math.abs(z.y-P.y)<2){z.stag=2.4;const d=hyp(z.x-P.x,z.z-P.z)||1;slide(z,(z.x-P.x)/d*1.8,(z.z-P.z)/d*1.8,.25,.4)}}}
    const g=gun(),G=g?GUNS[g.id]:null,live=P.down<=0
    P.ads=clamp(P.ads+((I.ads&&g&&!P.rel&&!P.sw&&live&&!P.knife&&!P.thr)?dt/(G.aim||.18):-dt*7),0,1)
    let mx=I.mx,mz=I.mz,ml=hyp(mx,mz);if(ml>1){mx/=ml;mz/=ml}
    // crouch and prone. sprint or jump gets you back up
    if(I.sprint&&mz>.5&&!I.ads&&P.st)P.st=0;if(I.jump&&P.st){P.st=0;I.jump=0}if(!live)P.st=0
    {const e=STANCE[P.st][0],q=(P.st>1||P.eye<.95?3.4:5.2)*dt;P.eye+=clamp(e-P.eye,-q,q)
      // lean, but never through a wall
      const w=live&&!P.sprint?clamp(I.lean||0,-1,1)*(P.st>1?.6:1):0;P.lean+=(w-P.lean)*(1-Math.exp(-dt*11));let o=P.lean*.44;if(Math.abs(o)>.01){const c=Math.cos(P.yaw)*Math.sign(o),n=-Math.sin(P.yaw)*Math.sign(o),r=Math.min(ray(P.x,P.y+P.eye+.06,P.z,c,0,n,.75,1).t,ray(P.x,P.y+P.eye-.1,P.z,c,0,n,.75,1).t);o=Math.sign(o)*Math.min(Math.abs(o),Math.max(0,r-.24))}P.lx=o}
    const wantS=I.sprint&&mz>.5&&!I.ads&&!I.fire&&live;P.sprint=wantS&&P.stam>.02&&(P.sprint||P.stam>.2);P.stam=clamp(P.stam+(P.sprint?-dt/7:dt/4),0,1)
    const v=(live?1:0)*(P.sprint?5.7:3.75)*(G?G.move:1)*(P.ground?STANCE[P.st][1]*(1-Math.abs(P.lean)*.25):1)*(1-P.ads*.45)*(mz<0?.85:1),sn=Math.sin(P.yaw),cs=Math.cos(P.yaw),tx=(mx*cs-mz*sn)*v,tz=(-mx*sn-mz*cs)*v,k=1-Math.exp(-dt*(P.ground?13:3))
    P.vx+=(tx-P.vx)*k;P.vz+=(tz-P.vz)*k;const bx=P.x,bz=P.z;slide(P,P.vx*dt,P.vz*dt,R,.42);P.x=clamp(P.x,-31.5,31.5);if(Math.abs(P.x)>=31.5&&!P.far){P.far=1;E('far')}else if(Math.abs(P.x)<29)P.far=0
    P.real=hyp(P.x-bx,P.z-bz)/dt
    if(P.ground&&I.jump&&live){P.vy=5.15;P.ground=false;E('jump')}I.jump=0
    // low things you can stand on, tall things you slide off
    const fy=floorAt(P.x,P.z)??P.y,tp=topOf(P.x,P.z,P.y);let gy=fy;P.on=0
    if(tp&&tp[3]>fy+.05){gy=tp[3];if(tp[3]-fy<=1.45)P.on=P.y<gy+1.3?1:0;else if(P.y<=gy+.06){P.on=tp[3]-fy<2.2?1:0;const q=off(tp,P);if(q){const w=4.2*dt/(q[2]||1);P.x+=(q[0]-P.x)*w;P.z+=(q[1]-P.z)*w}P.ground=false;P.slip=.2}}
    P.base=P.on?fy:P.y;P.slip=Math.max(0,(P.slip||0)-dt)
    if(!P.ground){const b=inside(P.x,P.z,P.y,R*.8);if(b){const q=off(b,P);if(q&&q[2]<R+.6){const w=2.4*dt/(q[2]||1);P.x+=(q[0]-P.x)*w;P.z+=(q[1]-P.z)*w}}}
    if(P.ground&&gy>=P.y-.42){P.y+=(gy-P.y)*Math.min(1,dt*18)}else{P.ground=false;P.vy-=11.5*dt;P.y+=P.vy*dt;if(P.y<=gy){if(P.vy<-3)E('land',{v:P.vy});P.y=gy;P.vy=0;P.ground=!(P.slip>0&&tp)}}
    // mind your head
    {const hh=P.eye+.18,t=over(P.x,P.z,P.y);if(P.y+hh>t){const y=t-hh;if(y<fy-.02||(P.ground&&y<gy-.02)){P.x=bx;P.z=bz;P.vx=P.vz=0;P.y=Math.min(P.y,over(bx,bz,P.y)-hh)}else P.y=y;P.vy=Math.min(P.vy,0)}}
    P.hurt+=dt;if(P.hurt>3.6&&P.hp<P.max&&live)P.hp=Math.min(P.max,P.hp+dt*45)
    P.cool=Math.max(P.cool-dt,I.fire?-dt:-1);P.bloom*=Math.exp(-dt*9);{const f=G&&G.auto&&I.fire?4.5:8.5;P.kt*=Math.exp(-dt*f);P.kyt*=Math.exp(-dt*f);const q=1-Math.exp(-dt*42);P.kp+=(P.kt-P.kp)*q;P.ky+=(P.kyt-P.ky)*q}P.knife=Math.max(0,P.knife-dt);P.nadeT=Math.max(0,P.nadeT-dt)
    if(P.sw>0){P.sw-=dt;if(P.sw<=0)P.sw=0}
    if(P.rel>0&&g){P.rel-=dt;if(P.rel<=0){P.rel=0;if(G.shell){g.mag++;g.res--;E('shell');if(g.mag<mag(g)&&g.res>0&&!I.fire){P.rel=relTime();P.relMax=P.rel}else E('pump')}else{const n=Math.min(mag(g)-g.mag,g.res);g.mag+=n;g.res-=n;E('reloaded')}}}
    if(live){
      if(I.swap&&P.guns.length>1&&!P.sw){const n=I.swap>9?(P.cur+1)%P.guns.length:I.swap-1;if(n!==P.cur&&n<P.guns.length){P.cur=n;P.rel=0;P.cool=0;P.sw=.5;P.swMax=.5;E('equip',{gun:gun()?.id})}}I.swap=0
      if(I.knife&&!P.knife&&!P.sw&&!P.thr){P.knife=.62;if(P.rel&&!G?.shell)P.rel=0;E('knife');let b=null,bd=2.15;for(const z of S.zs){if(z.st==='dead')continue;const dx=z.x-P.x,dz=z.z-P.z,d=hyp(dx,dz);if(d<bd&&Math.abs(z.y-P.y)<1.2&&(d<.6||(dx*-sn+dz*-cs)/d>.72)){bd=d;b=z}}if(b)hurtZ(b,150+S.round*30,{how:'knife',at:[b.x,b.y+1.3,b.z],dir:[-sn,0,-cs]})}I.knife=0
      if(I.nade&&P.nades>0&&!P.nadeT&&!P.knife&&!P.thr)wind(0);I.nade=0
      if(P.thr>0){const a=P.thr;P.thr=Math.max(0,a-dt);if(a>THROW-LET&&P.thr<=THROW-LET){if(P.thk){if(!S.spkFree){P.spk--;P.spkT=SPK.cd}}else{P.nades--;P.nadeT=.5}S.nades.push({spk:P.thk,...lob(P.thk?13:15),t:P.thk?1.15:1.7,id:++S.id});E('nade')}}
      if(g){if(I.reload&&!P.thr)reload();I.reload=0
        if(I.fire&&P.cool<=0&&!P.sw&&!P.knife&&!P.thr&&(G.auto||!I.held)&&(!P.rel||G.shell)){if(g.mag>0){if(P.rel)P.rel=0;fire()}else{if(!I.held)E('empty');if(g.res>0)reload()}I.held=1}
        if(!I.fire)I.held=0;if(g.mag===0&&g.res>0&&(P.dry=(P.dry||0)+dt)>.12&&P.cool<=0&&!P.rel&&!P.thr){P.dry=0;reload()}}
      const q=P.tg=target()
      if(I.use&&q){if(q.id==='win'){P.boardT+=dt*(P.perks.speed?1.7:1);if(P.boardT>.62){P.boardT=0;S.win[q.i].n++;E('board',{i:q.i});if(P.boardPts<120){P.boardPts+=10;give(10,'board')}}}else if(!P.use&&!q.key){P.use=1;use(q)}}else P.boardT=.25
      if(!I.use)P.use=0
      // its own key, so nobody sends a gun back by accident
      if(I.skip&&q?.id==='boxskip'){S.box.t=0;I.skip=0}else if(I.skip&&q?.back){S.box.st='shut';S.box.t=1;I.skip=0;E('boxshut',{back:1})}
      if(I.drop)toss();I.drop=0
      if(I.spk){if(P.spk<1)E('nospk');else if(P.spkT>0)E('nospk',{t:P.spkT});else{if(!P.thr&&!P.knife)wind(1)}}I.spk=0}else P.thr=0
    P.spkT=Math.max(0,P.spkT-dt);for(const d of S.floor)d.t-=dt;if(S.floor[0]?.t<=0)S.floor=S.floor.filter(d=>d.t>0)
    // grenades
    for(const n of S.nades){n.t-=dt;n.vy-=11*dt;const l=hyp(n.vx,n.vy,n.vz)*dt||1e-6,r=ray(n.x,n.y,n.z,n.vx*dt/l,n.vy*dt/l,n.vz*dt/l,l+.06);{const b=boards(n.x,n.y,n.z,n.vx*dt/l,n.vy*dt/l,n.vz*dt/l,l+.06)[0];if(b&&b.t<r.t){r.t=b.t;r.n=b.n}};if(r.n&&r.t<=l+.05){const d=n.vx*r.n[0]+n.vy*r.n[1]+n.vz*r.n[2];if(d<0){const u=r.n[1]>.5?d<-1.2?.2:Math.exp(-dt*9):.6;n.vx=(n.vx-1.45*d*r.n[0])*u;n.vy=(n.vy-1.45*d*r.n[1])*.6;n.vz=(n.vz-1.45*d*r.n[2])*u;if(Math.abs(d)>1.5)E('clink',{x:n.x,y:n.y,z:n.z})}}else{n.x+=n.vx*dt;n.y+=n.vy*dt;n.z+=n.vz*dt}const f=floorR(n.x,n.y,n.z);if(f!==null&&n.y<f+.05){n.y=f+.05;if(n.vy<-1.2){n.vy*=-.3;n.vx*=.25;n.vz*=.25}else{n.vy=0;const k=Math.exp(-dt*6);n.vx*=k;n.vz*=k}}
      if(n.t<=0&&n.spk)talk(n);else if(n.t<=0)boom(n.x,n.y,n.z,5.2,420+S.round*70,'boom',0,1)}
    S.nades=S.nades.filter(n=>n.t>0)
    for(const n of S.rk){n.t-=dt;const l=26*dt,rr=ray(n.x,n.y,n.z,n.dx,n.dy,n.dz,l+.1),bd=boards(n.x,n.y,n.z,n.dx,n.dy,n.dz,l);let h=rr.n||bd.length;for(const z of S.zs)if(z.st!=='dead'&&hyp(z.x-n.x,z.z-n.z)<.5+l*.5&&n.y>z.y-.1&&n.y<z.y+z.h+.15)h=1
      n.x+=n.dx*Math.min(l,rr.t-.08);n.y+=n.dy*Math.min(l,rr.t-.08);n.z+=n.dz*Math.min(l,rr.t-.08);if(h||n.t<=0){n.t=-1;boom(n.x,n.y,n.z,n.r,n.d,'boom',1,1);if(n.ex)for(let i=0;i<5;i++){const a=i*1.257+rnd(),q=1.7+rnd()*.9;S.pops.push({x:n.x+Math.cos(a)*q,y:n.y+.2,z:n.z+Math.sin(a)*q,t:.22+i*.11,d:n.d*.4})}}}
    for(const n of S.pops)if((n.t-=dt)<=0)boom(n.x,n.y,n.z,2.3,n.d,'boom',1)
    S.pops=S.pops.filter(n=>n.t>0)
    // electricity on the floor
    for(const n of S.pools){n.t-=dt;if((n.n-=dt)<=0){n.n=.5;for(const z of S.zs)if(z.st!=='dead'&&hyp(z.x-n.x,z.z-n.z)<2.1&&Math.abs(z.y-n.y)<1){hurtZ(z,n.d,{how:'zap',at:[z.x,z.y+.6,z.z],pts:0});if(z.st!=='dead'&&!z.boss)z.stag=Math.max(z.stag,.3)}}}
    S.pools=S.pools.filter(n=>n.t>0)
    S.rk=S.rk.filter(n=>n.t>0)
    // train
    {const T=S.train;T.t-=dt
      if(T.ph==='idle'&&!T.want&&S.zs.some(z=>z.boss==='driver'&&z.st!=='dead'))T.t=Math.max(T.t,6)
      if(T.ph==='idle'&&(T.t<=0||T.want)){T.ph='warn';T.dir=rnd()<.5?1:-1;const k=T.want;T.want=null;T.spk=k?.spk?1:0;T.stop=k&&!k.spk?k:null;T.t=T.spk?Math.max(.3,SPK.on-.1-(TRAIN.from+T.dir*k.x)/TV):T.stop?5:6.2;T.left=0;E('warn',{dir:T.dir,stop:!!T.stop})}
      else if(T.ph==='warn'&&T.t<=0){T.ph='pass';T.x=-TRAIN.from;T.v=TV;E('train',{dir:T.dir,stop:!!T.stop})}
      // the driver's train: stands at the platform with its doors open
      if(T.ph==='stop'){const Q=T.stop,a=T.age=(T.age||0)+dt;if(a>.9&&!T.open){T.open=1;E('doors',{side:T.side})}
        if(T.open&&a>1.3&&Q.who){Q.who=0;const z=spawn('driver');z.trains=2;z.ccd=22;step_(z,T.dir*18);E('boss',{z})}
        if(T.open&&Q.n>0&&a>(T.next||1.7)){T.next=a+.42;if(S.zs.reduce((q,z)=>q+(z.st!=='dead'),0)<ALIVE(S.round)){Q.n--;const d=DOORS.filter(x=>x!==T.dir*18);step_(spawn(),d[(Q.n*3)%d.length]+(rnd()-.5)*.4)}else if(a>9)Q.n=0}
        if(a>7&&Q.n<=0&&!Q.who){T.ph='pass';T.left=1;T.v=0;T.open=0;E('depart',{dir:T.dir})}}
      if(T.ph==='pass'){if(T.stop&&!T.left){T.v=Math.min(TV,Math.sqrt(Math.max(0,10.4*(25-T.x)))+.3);if(T.x>=24.9){T.x=25;T.v=0;T.ph='stop';T.age=0;T.next=0;T.open=0;T.side=P.y>2||P.z>0?1:-1;for(const o of[P,...S.zs])if(Math.abs(o.z)<1.85&&o.y<-.15&&o.st!=='dead'){o.z=(o.z>0?1:-1)*1.95}park(1);E('stopped',{dir:T.dir})}}else if(T.left){T.v=Math.min(TV,T.v+6.5*dt);if(tbox&&T.v>2)park(0)}else T.v=TV
        T.x+=T.v*dt;const a=T.dir*T.x,b=T.dir*(T.x-TL),lo=Math.min(a,b)-.3,hi=Math.max(a,b)+.3,on=o=>T.v>2&&o.x>lo&&o.x<hi&&Math.abs(o.z)<1.8&&o.y<-.15
        for(const z of S.zs)if(z.st!=='dead'&&on(z)){z.hp=0;kill(z,'train',[T.dir,.3,z.z>0?.4:-.4],T.spk)}
        if(on(P)&&P.down<=0&&!(P.safe>0)){hurtP(999,{x:P.x-T.dir,z:P.z,train:1});if(!S.over){P.z=P.z>0?3:-3;P.y=0;P.vy=0}}
        for(const n of S.nades)if(on(n))n.t=0
        if(T.x>12&&S.box.st==='gone'){let n;do n=rnd()*M.boxes.length|0;while(n===S.box.at||(n===1&&!S.zones.hall)||(n===2&&!S.zones.depot)||(n===4&&!S.zones.power));S.box={at:n,st:'closed',t:0,uses:0,gun:null};E('boxback',{at:n})}
        if(T.x-TL>TRAIN.from){T.ph='idle';T.t=34+rnd()*30;T.x=-999;T.stop=null;T.left=0;E('trainout')}}}
    // machines
    {const b=S.box;if(b.st==='spin'&&(b.t-=dt)<=0){if(b.lost){b.st='lost';b.t=2.6;P.pts+=950;E('lost')}else{b.st='ready';b.t=11;E('boxready')}}else if(b.st==='ready'&&(b.t-=dt)<=0){b.st='closed';E('boxshut')}else if(b.st==='shut'&&(b.t-=dt)<=0)b.st='closed';else if(b.st==='lost'&&(b.t-=dt)<=0){b.st='gone';soon()}
      if(b.st==='gone')soon()
      const q=S.punch;if(q.st==='work'&&(q.t-=dt)<=0){q.st='ready';q.gun.up++;q.gun.mag=mag(q.gun);q.gun.res=res(q.gun);E('punched')}
      const t=S.trap;if(t.on>0){t.on-=dt;if(t.on<=0){t.cd=22;E('trapoff')}const c=M.trap;for(const z of S.zs)if(z.st!=='dead'&&Math.abs(z.x-c.x)<.55&&z.z>c.z0-.2&&z.z<c.z1+.2&&Math.abs(z.y-c.y)<1){if(z.boss)hurtZ(z,z.max*dt*.3,{how:'zap',at:[z.x,z.y+1.2,z.z],pts:0});else{E('fry',{z});kill(z,'trap',[0,.2,0])}}
        if(Math.abs(P.x-c.x)<.5&&P.z>c.z0&&P.z<c.z1&&Math.abs(P.y-c.y)<1&&!(P.zapT>S.t)){P.zapT=S.t+.6;hurtP(45,{x:c.x,z:P.z})}}else if(t.cd>0)t.cd-=dt}
    // drops
    S.insta=Math.max(0,S.insta-dt);S.double=Math.max(0,S.double-dt)
    for(const d of S.drops){d.t-=dt;if(hyp(d.x-P.x,d.z-P.z)<1.1&&Math.abs(d.y-P.y)<1.4&&live){d.t=-1;E('got',{kind:d.kind})
      if(d.kind==='max'){for(const g of P.guns)if(g)g.res=res(g),g.mag=mag(g);P.nades=4}else if(d.kind==='insta')S.insta=30;else if(d.kind==='double')S.double=30;else{S.nk={id:++S.id,t:0,x:P.x,y:P.y,z:P.z};if(S.zs.some(z=>z.boss&&z.st!=='dead'))E('nukeboss');for(const z of S.zs)if(z.st!=='dead')z.nk=S.nk.id;give(400)}}}
    S.drops=S.drops.filter(d=>d.t>0)
    // the nuke rolls out from you and drops them as it goes
    if(S.nk){const n=S.nk;n.t+=dt;const r=n.t*34;for(const z of S.zs)if(z.nk===n.id&&(n.t>1.5||hyp(z.x-n.x,z.z-n.z)<r)){z.nk=0;if(z.st==='dead'||z.st==='gone')continue;const d=hyp(z.x-n.x,z.z-n.z)||1;if(z.boss)hurtZ(z,z.max*.4,{how:'boom',at:[z.x,z.y+1,z.z],pts:0});else kill(z,'nuke',[(z.x-n.x)/d*.7,.4,(z.z-n.z)/d*.7])}if(n.t>1.5)S.nk=null}
    if(S.spk&&(S.spk.on-=dt)<=0){E('spkoff',{x:S.spk.x,y:S.spk.y,z:S.spk.z});S.spk=null}
    // rounds
    if(I.skip&&S.wait>1.5&&S.round>0)S.wait=1.2;I.skip=0
    if(S.wait>0){S.wait-=dt;if(S.wait<=0){S.round++;S.skip=0;S.left=COUNT(S.round);S.bossQ=S.round%5===0?LINEUP[Math.min(S.round/5,LINEUP.length)-1].slice():[];S.bossLeft=S.bossQ.length;S.dropN=0;S.spT=1;P.boardPts=0;P.nades=Math.min(4,P.nades+(S.round>1?2:0));S.packAt=S.round>=PACK.from&&rnd()<PACK.odds?COUNT(S.round)*(.35+rnd()*.4)|0:0;E('round',{n:S.round,boss:S.bossLeft>0,who:S.bossQ[0]})}}
    else{const alive=S.zs.reduce((a,z)=>a+(z.st!=='dead'),0);if((S.left>0||S.bossLeft>0)&&alive<ALIVE(S.round)&&!S.nk&&(S.spT-=dt)<=0){S.spT=Math.max(.2,2.1*.93**S.round);if(S.bossLeft>0&&S.left<COUNT(S.round)*.6){const b=S.bossQ.shift();if(b==='driver'){if(S.train.want||S.train.stop)S.bossQ.push(b);else{S.bossLeft--;S.train.want={who:1,n:6}}}else{S.bossLeft--;const z=spawn(b);E('boss',{z})}}else if(S.packAt&&S.left<=S.packAt&&S.left>=PACK.n&&alive<=ALIVE(S.round)-PACK.n){S.packAt=0;S.left-=PACK.n;pack()}
      else if(S.left>0){S.left--;let role=null;for(const k in ROLES){const q=ROLES[k];if(S.round>=q.from&&S.zs.reduce((a,z)=>a+(z.role===k&&z.st!=='dead'),0)<q.max&&(!q.gap||(S.round%5&&S.round-S.inspR>=q.gap))&&rnd()<q.odds){role=k;if(q.gap)S.inspR=S.round;break}}spawn(false,role)}}
      if(!S.left&&!S.bossLeft&&!alive&&!S.train.want&&!(S.train.stop&&!S.train.left)){S.wait=S.round%5?9:REST;S.rest=S.wait>10;E('clear',{n:S.round,rest:S.rest})}}
    if((flowT-=dt)<=0){flowT=.22;flow()}
    for(const z of S.zs)zstep(z,dt)
    const Z=S.zs;for(let i=0;i<Z.length;i++){const a=Z[i];if(a.st!=='walk'&&a.st!=='hit')continue;for(let j=i+1;j<Z.length;j++){const b=Z[j];if((b.st!=='walk'&&b.st!=='hit')||Math.abs(a.y-b.y)>.8)continue;const dx=b.x-a.x,dz=b.z-a.z,r=(a.boss||b.boss)?.85:.56,q=dx*dx+dz*dz;if(q<r*r&&q>1e-6){const d=Math.sqrt(q),m=(r-d)*.3/d;slide(a,-dx*m,-dz*m,.2,.3);slide(b,dx*m,dz*m,.2,.3)}}}
    S.zs=S.zs.filter(z=>z.st!=='gone'&&(z.st!=='dead'||z.t<9))}
  function zstep(z,dt){z.t=z.st==='dead'?z.t+dt:z.t;if(z.st==='dead')return
    if(z.burn>0){z.burn-=dt;z.hp-=z.bd*dt;if(z.hp<=0){if(z.role==='seller')blow(z);else kill(z,'fire',[0,.2,0]);return}if(z.burn<=0)z.bd=0}
    if(z.kt>0){z.kt-=dt;if(z.st==='walk'){slide(z,z.kx*dt,z.kz*dt,.22,.42);ground(z,dt)}}
    z.cd-=dt;const dx=P.x-z.x,dz=P.z-z.z,d=hyp(dx,dz)
    if(z.stag>0){z.stag-=dt;z.vel=0;if(z.stag>0&&z.st!=='vault'&&z.st!=='climb'){head(z);return}}
    if(z.st==='out'){const w=S.win[z.win],W=M.windows[z.win];z.vel=0
      if(!w.n&&d<1.9&&Math.abs(P.y-z.y)<1&&z.cd<=0&&P.down<=0){z.cd=1.5;z.atk=.5;z.hitT=.42}
      if((z.t-=dt)<=0){if(w.n>0){if(S.t<(w.q||0)){z.t=.1;strike(z,dt,d);head(z);return}w.q=S.t+.4;w.n--;z.t=Math.max(.75,1.7-S.round*.06);z.tear=.5;E('tear',{i:z.win})}else if(!coming(z.win)){z.st='vault';z.t=0;z.fx=z.x;z.fz=z.z;z.tx=W[0]+W[2]*.75+(W[3]?clamp(z.x-W[0],-.4,.4):0);z.tz=W[1]+W[3]*.75+(W[2]?clamp(z.z-W[1],-.4,.4):0);z.dur=z.sp>2.8?1.35:z.sp>1.6?1.9:2.3;z.yaw=Math.atan2(W[2],W[3]);E('crawl',{z})}}
      strike(z,dt,d);head(z);return}
    if(z.st==='vault'||z.st==='climb'){z.t+=dt/z.dur;const k=Math.min(1,z.t);if(z.st==='vault'){const q=CRAWL(k);z.x=z.fx+(z.tx-z.fx)*q[0];z.z=z.fz+(z.tz-z.fz)*q[0];z.y=M.windows[z.win][4]+q[1]}else if(z.leap){z.y=z.fy+(z.ty-z.fy)*ss(0,.5,k)+Math.sin(k*Math.PI)*.28;z.x=z.fx+(z.tx-z.fx)*k;z.z=z.fz+(z.tz-z.fz)*k}else{z.y=z.fy+(z.ty-z.fy)*Math.min(1,k*1.35);const q=clamp((k-.45)/.55,0,1);z.x=z.fx+(z.tx-z.fx)*q;z.z=z.fz+(z.tz-z.fz)*q}
      if(k>=1){z.st='walk';z.x=z.tx;z.z=z.tz;z.y=floorAt(z.x,z.z)??z.y;z.win=-1;if(z.leap){z.dash=Math.max(.6,z.leap);z.leap=0;E('leapt',{z})}}head(z);return}
    if(z.st==='exit'){z.t+=dt/z.dur;const k=Math.min(1,z.t);z.x=z.fx+(z.tx-z.fx)*k;z.z=z.fz+(z.tz-z.fz)*k;z.y=z.fy*(1-k);if(k>=1){z.st='walk';z.y=0}head(z);return}
    // the driver pulls the cord and another train comes
    if(z.boss==='driver'){const T=S.train;if(z.callT>0){z.callT-=dt;z.vel=0;turn(z,Math.atan2(dx,dz),dt*6);if(z.callT<=0){z.callT=0;z.trains--;z.ccd=30;T.want={who:0,n:6};E('called',{z})}head(z);return}
      z.ccd-=dt;if(z.ccd<=0&&z.trains>0&&T.ph==='idle'&&!T.want&&P.down<=0){z.callT=2.8;z.lampD=0;E('calling',{z});head(z);return}}
    // big guy charges in a straight line, then stands there out of breath
    if(z.boss&&z.boss!=='driver'){const GT=z.boss==='gate';if(z.rest>0){z.rest-=dt;z.vel=0;head(z);return}
      if(z.wind>0){z.wind-=dt;z.vel=0;turn(z,Math.atan2(dx,dz),dt*(GT?2.4:5));if(z.wind<=0){z.dash=GT?1.15:1.5+clamp((S.round-5)*.045,0,1.1);z.dv=(GT?5.8:7.2)+clamp((S.round-5)*.05,0,1.2);z.dx=Math.sin(z.yaw);z.dz=Math.cos(z.yaw);E('dash',{z})}head(z);return}
      if(z.dash>0){z.dash-=dt;const bx=z.x,bz=z.z,dv=z.dv||7.2
        // an edge in the way: jump up it and carry on
        {const ax=z.x+z.dx*.95,az=z.z+z.dz*.95,f=floorAt(ax,az),lx=z.x+z.dx*1.5,lz=z.z+z.dz*1.5,f2=floorAt(lx,lz);if(f!==null&&f2!==null&&f-z.y>.5&&f-z.y<1.5&&Math.abs(f2-f)<.3&&!inside(lx,lz,f,.35)){z.st='climb';z.leap=z.dash;z.t=0;z.dur=.52;z.fx=z.x;z.fz=z.z;z.fy=z.y;z.tx=lx;z.tz=lz;z.ty=f;z.vel=0;E('leap',{z});head(z);return}}
        slide(z,z.dx*dv*dt,z.dz*dv*dt,.42,.5);z.vel=dv;const hitW=hyp(z.x-bx,z.z-bz)<dv*dt*.35;ground(z,dt);if(d<(GT?1.6:1.35)&&Math.abs((P.base??P.y)-z.y)<.9){hurtP(GT?50:60,z);if(GT){P.vx+=z.dx*11;P.vz+=z.dz*11}z.dash=0;z.rest=1.3}else if(z.dash<=0||hitW){z.dash=0;z.rest=hitW?3:1.9;if(hitW)E('crash',{z})}head(z);return}
      if(z.cd<=0&&d>(GT?5.5:4.5)&&d<16&&!(GT&&P.st>1)&&Math.abs((P.base??P.y)-z.y)<1.4&&see(z.x,z.y+1.2,z.z,P.x,P.y+1.2,P.z,1)){z.cd=7;z.wind=1.0;E('roar',{z});head(z);return}}
    // the inspector hangs back and blows his whistle while there are others to send
    const K=S.spk&&!z.boss&&!z.flee?S.spk:null,lc=K?near(z.x,z.z,z.y):-1,lu=lc>=0&&lure[lc]<SPK.far
    if(lu)z.inh=0
    if(z.role==='inspector'&&P.down<=0&&!z.done&&!lu){z.wcd-=dt;const vis=d<20&&Math.abs((P.base??P.y)-z.y)<3.5&&see(z.x,z.y+1.5,z.z,P.x,P.y+1.4,P.z,1)
      if(z.inh>0){z.inh-=dt;z.vel=0;turn(z,Math.atan2(dx,dz),dt*6);if(z.inh<=0){z.inh=0;z.wcd=15;z.blew=.9;if(--z.blows<1)calm(z);for(const q of S.zs)if(q!==z&&!q.boss&&!q.flee&&q.st!=='dead'&&hyp(q.x-z.x,q.z-z.z)<22)q.rush=S.t+4;E('whistle',{z,more:z.blows>0})}head(z);return}
      if(z.blew>0){z.blew-=dt;z.vel=0;head(z);return}
      const pals=S.zs.reduce((a,q)=>a+(q!==z&&!q.boss&&q.st!=='dead'&&q.st!=='out'&&hyp(q.x-z.x,q.z-z.z)<22),0)
      if(vis&&pals>1){if(z.wcd<=0){z.inh=2.5;for(const q of S.zs)if(q!==z&&!q.boss&&!q.flee&&q.st==='walk')q.gz=z;E('inhale',{z});head(z);return}if(d<9&&d>2.2){z.vel=0;turn(z,Math.atan2(dx,dz),dt*5);head(z);return}}}
    // got the points, now gone down the tunnel
    if(z.flee&&Math.abs(z.x)>33&&z.y<-.6){z.st='gone';E('escaped',{n:z.loot});return}
    const reach=(z.boss?1.7:1.18)+(P.on?.35:0),py=P.base??P.y
    if(!z.flee&&!lu&&d<reach&&Math.abs(py-z.y)<1.1&&P.down<=0){z.vel=0;turn(z,Math.atan2(dx,dz),dt*(z.boss==='gate'?2.4:9));if(z.cd<=0){z.cd=z.boss?1.7:1.15;z.atk=z.boss?.85:.6;z.hitT=z.boss?.5:.36;E('swing',{z})}strike(z,dt,d);head(z);return}
    if(!lu)strike(z,dt,d);else z.atk=z.hitT=0
    // everyone near him stops and looks when he breathes in
    if(z.gz){if(z.gz.inh>0&&z.gz.st!=='dead'&&!lu){z.vel=0;turn(z,Math.atan2(z.gz.x-z.x,z.gz.z-z.z),dt*7);head(z);return}z.gz=null}
    if(lu&&hyp(K.x-z.x,K.z-z.z)<.95&&Math.abs(K.y-z.y)<.6){z.vel=0;turn(z,Math.atan2(K.x-z.x,K.z-z.z),dt*7);head(z);return}
    const C=lu?lure:z.flee?away:cost;let tx=lu?K.x:P.x,tz=lu?K.z:P.z;const c=near(z.x,z.z,z.y);let straight=lu?hyp(tx-z.x,tz-z.z)<5&&Math.abs(K.y-z.y)<.4&&see(z.x,z.y+.7,z.z,tx,K.y+.7,tz,1):!z.flee&&d<5&&!P.on&&Math.abs(P.y-z.y)<.4&&see(z.x,z.y+.7,z.z,P.x,P.y+.7,P.z,1)
    if(!straight&&c>=0){let b=c;const look=z.sp>2.5?3:2;for(let n=0;n<look;n++){let q=b,i=b%GX,j=b/GX|0;for(const[a,e]of NB){const ni=i+a,nj=j+e;if(ni<0||nj<0||ni>=GX||nj>=GZ)continue;const m=nj*GX+ni;if(!open[m]||(a&&e&&(!open[j*GX+ni]||!open[nj*GX+i])))continue;if(Math.abs(fl[m]-fl[b])>1.4||(a&&e&&Math.abs(fl[m]-fl[b])>.5))continue;if(C[m]<C[q])q=m}
        if(q===b)break;const up=fl[q]-z.y;if(up>.5){if(n===0||hyp(cx(q)-z.x,cz(q)-z.z)<.85){z.st='climb';z.t=0;z.dur=z.sp>2.8?.75:1.25;z.fx=z.x;z.fz=z.z;z.fy=z.y;z.tx=cx(q);z.tz=cz(q)+Math.sign(cz(q)-z.z)*.3;z.ty=fl[q];z.yaw=Math.atan2(0,cz(q)-z.z);z.vel=0;head(z);return}break}b=q}
      tx=cx(b);tz=cz(b)}
    const ax=tx-z.x,az=tz-z.z,al=hyp(ax,az)||1,far=c>=0&&C[c]>34&&!z.flee?1.55:1,sp=(z.rush>S.t?clamp(z.sp*1.7,4.1,4.7):z.sp)*(z.pack?together(z,c):1)*far*(z.atk>0?.35:1);z.vel=sp
    const wob=z.sp<2.8?Math.sin(S.t*1.3+z.wob)*.28:0;turn(z,Math.atan2(ax,az)+wob,dt*(z.boss==='gate'?1.9:z.sp>2.5?7:4.2));const bx=z.x,bz=z.z
    slide(z,(ax/al*.75+Math.sin(z.yaw)*.25)*sp*dt,(az/al*.75+Math.cos(z.yaw)*.25)*sp*dt,.22,.42);if(hyp(z.x-bx,z.z-bz)<sp*dt*.2){z.stuck=(z.stuck||0)+dt;if(z.stuck>1.2&&c>=0){z.x+=(cx(c)-z.x)*.5;z.z+=(cz(c)-z.z)*.5;z.stuck=0}}else z.stuck=0
    ground(z,dt);head(z)}
  // the pack waits for whoever falls behind
  const together=(z,c)=>{let s=0,n=0;for(const q of S.zs)if(q.pack===z.pack&&q.st!=='dead'){const k=near(q.x,q.z,q.y);if(k>=0&&cost[k]<1e8){s+=cost[k];n++}}return n>1&&c>=0&&cost[c]<1e8?clamp(1+(cost[c]-s/n)*.22,.55,1.3):1}
  const ground=(z,dt)=>{const f=floorAt(z.x,z.z);if(f===null)return;if(f<z.y-.45){z.vy=(z.vy||0)-12*dt;z.y=Math.max(f,z.y+z.vy*dt)}else{z.y+=(f-z.y)*Math.min(1,dt*14);z.vy=0}}
  const turn=(z,a,k)=>{let d=(a-z.yaw)%6.28318;if(d>Math.PI)d-=6.28318;if(d<-Math.PI)d+=6.28318;z.yaw+=clamp(d,-k,k)}
  function strike(z,dt,d){if(z.atk>0){z.atk-=dt;if(z.hitT>0&&(z.hitT-=dt)<=0){if(z.st==='out'&&S.win[z.win].n)return;if(d<(z.boss?2.2:z.st==='out'?1.9:1.55)+(P.on?.25:0)&&Math.abs((P.base??P.y)-z.y)<1.2){if(S.t<(P.grace||0)&&!z.boss)return;P.grace=S.t+.45;if(z.role==='thief'&&!z.loot&&P.pts>=50&&!z.boss){const n=Math.min(2000,Math.max(50,Math.round(P.pts*.2/10)*10));P.pts-=n;z.loot=n;z.flee=1;z.sp=4.05;E('steal',{n,z});hurtP(8,z)}else hurtP(z.boss?60:35,z)}}}}
  // for testing
  function cheat(k){S.cheat=true;(S.used??={})[k]=(S.used[k]||0)+1
    if(k==='money'){P.pts+=10000;E('pts',{n:10000})}
    else if(k==='round'){if(S.skip)S.round++;else{S.skip=1;for(const z of S.zs)if(z.st!=='dead')kill(z,'nuke',[0,.3,0]);S.left=S.bossLeft=0;S.bossQ=[];S.train.want=null;if(S.train.stop)S.train.stop.n=S.train.stop.who=0}S.wait=1;E('skip',{n:S.round+1})}
    else if(k==='god')S.god=!S.god
    else if(k==='open'){for(const d of M.doors)if(!S.doors[d.id]){S.doors[d.id]=true;for(const z of d.opens)S.zones[z]=true;E('door',{d})}redo();grid();flow();exits();if(!S.power){S.power=true;E('power')}}
    else if(k==='gun'){const a=Object.keys(GUNS),g=gun(),i=g?a.indexOf(g.id):-1;let n=a[(i+1)%a.length];for(let q=1;q<=a.length;q++){const k=a[(i+q)%a.length];if(!P.guns.some((h,j)=>h&&j!==P.cur&&h.id===k)){n=k;break}}P.guns[P.cur]=newGun(n,g?.up||0);P.rel=P.cool=0;P.sw=P.swMax=.3;E('equip',{gun:gun().id})}
    // for testing only: carry as many as you like
    else if(k==='add'){const a=Object.keys(GUNS),i=a.indexOf(P.guns[P.guns.length-1]?.id);for(let q=1;q<=a.length;q++){const n=a[(i+q)%a.length];if(P.guns.some(g=>g?.id===n)||S.punch.gun?.id===n)continue;const g=newGun(n);if(P.guns[0]===null)P.guns=[g];else P.guns.push(g);P.cur=P.guns.length-1;P.rel=P.cool=0;P.sw=P.swMax=.3;E('equip',{gun:n});E('added',{name:GUNS[n].name,n:P.guns.length});return}E('no')}
    else if(k==='maxall'){let c=0;const n=FAIR(S.round);for(const g of P.guns)if(g){g.up=n;g.mag=mag(g);g.res=res(g);c++}P.rel=0;E('maxed',{n:c,up:n})}
    else if(k==='up'){const g=gun();if(g){g.up++;g.mag=mag(g);g.res=res(g)}}
    else if(k==='odd'){const a=[...Object.keys(ROLES),'pack'],n=a[S.oddN=((S.oddN??-1)+1)%a.length];if(S.round<1){S.round=1;S.wait=0;S.left=COUNT(1);S.spT=1;S.bossLeft=0;E('round',{n:1})}if(n==='pack')pack();else{S.met[n]=0;spawn(false,n)}}
    else if(k==='spk'){P.spk=SPK.max;P.spkT=0;S.spkFree=1;E('gotspk',{n:P.spk})}
    else if(k==='nuke'){S.drops.push({kind:'nuke',x:P.x,z:P.z,y:P.y,t:26,id:++S.id})}
    else if(k==='boss'){if(S.round<1){S.round=1;S.wait=0;S.left=COUNT(1);S.spT=1;S.bossLeft=0;E('round',{n:1})}const a=Object.keys(BOSS),n=a[S.bossN=((S.bossN??-1)+1)%a.length];if(n==='driver')S.train.want={who:1,n:6};else E('boss',{z:spawn(n)})}}
  // what the crosshair is on, for the red crosshair
  const eyeOn=()=>{const p=P.pitch+P.kp,y=P.yaw+P.ky,c=Math.cos(p),dx=-Math.sin(y)*c,dy=Math.sin(p),dz=-Math.cos(y)*c,b=ballistic(dx,dy,dz);const h=b.hs[0];P.look=h?h.z:null;if(!h||h.shield)return 0;if((GUNS[gun()?.id]?.pen||1)<2&&boards(...eye(),dx,dy,dz,h.t).length)return 0;return h.how==='head'||h.weak||h.tray?2:1}
  return{S,P,roofAt,step,cheat,eyeOn,eye,refill,boards,coming,GUNS,gun,mag,res,gname,floorAt,ray,see,spread,flow,spawn,cost:(x,z)=>cost[ci(x,z)],away:(x,z)=>away[ci(x,z)],pack,blow,newGun,rnd,M,kill,hurtP,open:(x,z)=>open[ci(x,z)],use,target,talk,boom,drop,lure:(x,z)=>lure[ci(x,z)]}}

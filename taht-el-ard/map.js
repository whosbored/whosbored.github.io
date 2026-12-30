// the station map. flat, because no two rooms sit on top of each other
import{PERKS,HEAT,SPK}from'./core.js'
const X0=-27,X1=31,Z0=-22.2,Z1=31,fmt=n=>n.toLocaleString('en-US')
const NAME={S:['Platform 1',-21,5.4],N:['Platform 2',-20,-4.6],hall:['Ticket hall',-15,25.6],power:['Electrical room',-6.2,-12.3],depot:['Workshop',5.2,-12.6],cafe:['Coffee shop',-8.6,13.3],lug:['Luggage room',24,13]}
export const roomOpen=(M,S,n)=>{const d=M.doors.filter(d=>d.opens.includes(n));return!d.length||d.some(d=>S.doors[d.id])}
// s is the game state, or nothing for the one on the wall. me is [x,z,yaw]
export function drawMap(g,w,h,M,s,me,t,key,guns){
  const f=Math.max(11,Math.min(17,h/46,w/78)),top=f*(s?3.1:4.6),bot=f*2,k=Math.min((w-f*2)/(X1-X0),1.65*(h-top-bot)/(Z1-Z0)),kz=(h-top-bot)/(Z1-Z0),ox=(w-k*(X1-X0))/2,px=x=>ox+(x-X0)*k,pz=z=>top+(z-Z0)*kz
  const S=s?.S||{doors:{},power:false,revives:0},pts=s?.P.pts??0
  const T=(q,x,y,c,z=1,a='center',b=800)=>{g.font=`${b} ${f*z}px Cairo`;g.textAlign=a;g.textBaseline='middle';g.fillStyle=c;g.fillText(q,x,y)}
  g.clearRect(0,0,w,h);g.fillStyle=s?'#0b1a3af2':'#0b1a3a';g.fillRect(0,0,w,h)
  // the line itself
  g.strokeStyle='#d3261a';g.lineWidth=kz*2.1;g.beginPath();g.moveTo(px(X0)-ox,pz(0));g.lineTo(px(X1)+ox,pz(0));g.stroke();T('Tracks. Watch for trains',px(0),pz(0),'#fff',.95)
  const ok={};for(const n in NAME)ok[n]=roomOpen(M,S,n)
  for(const[x0,x1,z0,z1,,,n]of M.floors){if(n==='pit')continue;const o=n==='stE'?S.doors.d1:n==='stW'?S.doors.d2:n==='dr3'?S.doors.d3:n==='dr4'?S.doors.d4:n==='dr5'?S.doors.d5:n in ok?ok[n]:1;g.fillStyle=o?'#efe6d0':'#3b4660';g.fillRect(px(x0),pz(z0),(x1-x0)*k+.5,(z1-z0)*kz+.5)
    if(n[0]==='s'){g.fillStyle=o?'#cfc4a8':'#2f394f';for(let i=1;i<9;i++)g.fillRect(px(x0),pz(z0+(z1-z0)*i/9),(x1-x0)*k,1.5)}}
  const ink=n=>ok[n]?'#1b1a17':'#dfe5f0',cash=(c,n)=>!s?(ok[n]?'#7a4a00':'#ffd66b'):ok[n]?(pts>=c?'#176b2c':'#a3271a'):pts>=c?'#8fe3a0':'#ffb3a6'
  for(const n in NAME){const[a,x,z]=NAME[n];T(a,px(x),pz(z),ok[n]?'#6b6250':'#aab4c8',1.12);if(!ok[n])T('Locked',px(x),pz(z)+f*1.25,'#aab4c8',.9)}
  // a stop: dot, name, price. d is where the text goes, 1 under it and -1 above
  const stop=(x,z,n,c,a,p,o={})=>{const X=px(x),Z=pz(z),d=o.d||1,al=o.a||'center',tx=X+(o.dx||0)*f;let y=Z+(o.dy??1.45)*f*d;g.beginPath();g.arc(X,Z,f*.52,0,7);g.fillStyle=c;g.fill();g.lineWidth=f*.17;g.strokeStyle='#fff';g.stroke()
    const l=[[a,ink(n)],[typeof p==='number'?fmt(p):p,typeof p==='number'?cash(p,n):o.c?cash(o.c,n):ink(n)]];if(o.x)l.push([o.x,ok[n]?'#8a5a00':'#ffd66b']);if(d<0)l.reverse();for(const[q,cc]of l){T(q,tx,y,cc,.92,al);y+=f*1.12*d}}
  const np=S.power?null:'needs electricity'
  for(const q of M.wallguns){const[x,,z]=q.p,n=z<-9.5?'power':z<0?'N':z<9.2?'S':z<16?'cafe':x>16?'lug':'hall';stop(x,z,n,'#b3180f',guns[q.gun].name,q.cost,z>0&&z<9.2?{d:-1}:x>16?{a:'left',dx:1,dy:-.1}:{})}
  stop(-20.6,17.05,'hall','#2c7a3c','Ammo','from 500',{c:500,dx:.9});stop(24.6,-3.65,'N','#2c7a3c','Ammo','from 500',{c:500,d:-1,dx:-.6})
  stop(SPK.at[0],SPK.at[2]+.2,'hall','#1f5fb0','Speaker',SPK.cost)
  stop(4,-20.1,'depot','#1f5fb0','Upgrade guns','from 5,000',{c:5000,x:np,a:'left',dx:-1.6});stop(-.3,-20,'depot','#1f5fb0','Heat scope',HEAT,{dx:-.1})
  stop(M.trap.x,(M.trap.z0+M.trap.z1)/2,'hall','#1f5fb0','Electric gate',1000,{x:np})
  {const x=10,z=28.6,n='hall';stop(x,z,n,'#1f5fb0','','');let y=pz(z)-f*1.45;const l=M.perks.map(p=>[PERKS[p.id].name,PERKS[p.id].cost*(p.id==='revive'?2**S.revives:1)]).reverse();for(const[a,c]of l){T(a,px(x)+f*1.2,y,ink(n),.92,'right');T(fmt(c),px(x)+f*1.7,y,cash(c,n),.92,'left');y-=f*1.12}T('Juice kiosk'+(np?', '+np:''),px(x),y,ok[n]?'#8a5a00':'#ffd66b',1)}
  if(s){const b=S.box,p=M.boxes[b.at],n=['N','hall','depot','lug','power'][b.at];if(b.st==='lost'||b.st==='gone')T('The Mystery Box is on the train',px(0),pz(0)-f*1.9,'#6b4a00',1);else stop(p[0],p[2],n,'#e0a21a','Mystery Box',950,b.at===1?{a:'right',dx:-1,dy:-.1}:b.at===3?{a:'left',dx:1,dy:-.6}:{})}
  // doors you can still buy
  for(const d of M.doors){if(S.doors[d.id])continue;const x=px((d.box[0]+d.box[1])/2),y=pz((d.box[4]+d.box[5])/2),a=(d.kind==='rubble'?'Rubble ':'Door ')+fmt(d.cost);g.font=`900 ${f*.95}px Cairo`;const W=g.measureText(a).width+f*1.1;g.fillStyle=!s||pts>=d.cost?'#ffd66b':'#8d95a6';g.fillRect(x-W/2,y-f*.78,W,f*1.56);T(a,x,y+f*.05,'#141414',.95,'center',900)}
  // the switch. the one thing you have to find
  {const X=px(M.power[0]),Z=pz(M.power[2]),on=S.power,q=on?0:.5+.5*Math.sin(t*5);if(!on){g.beginPath();g.arc(X,Z+f*.2,f*(1.35+q*.5),0,7);g.fillStyle=`rgba(255,200,40,${.55-q*.3})`;g.fill()}
    g.beginPath();g.arc(X,Z+f*.2,f*1.05,0,7);g.fillStyle=on?'#2c7a3c':'#ffc21a';g.fill();g.lineWidth=f*.2;g.strokeStyle='#fff';g.stroke();g.beginPath();g.fillStyle=on?'#fff':'#141414';g.arc(X,Z+f*.02,f*.44,0,7);g.fill();for(const[y,w]of[[.42,.5],[.62,.42],[.80,.24]])g.fillRect(X-w*f/2,Z+f*(y+.03),w*f,f*.13)
    T(on?'Electricity is on':'Electricity switch',X,Z+f*2.15,on?ink('power'):ok.power?'#7a4a00':'#ffd66b',on?.92:1.15,'center',900);if(!on)T('Free, turns on lights and machines',X,Z+f*3.4,ink('power'),.85)}
  if(me){const X=px(me[0]),Z=pz(me[1]);g.save();g.translate(X,Z);if(me.length>2){g.rotate(Math.atan2(-Math.cos(me[2])*kz,-Math.sin(me[2])*k)+Math.PI/2);g.beginPath();g.moveTo(0,-f*1.25);g.lineTo(f*.85,f*.85);g.lineTo(0,f*.4);g.lineTo(-f*.85,f*.85);g.closePath()}else{g.beginPath();g.arc(0,0,f*.7,0,7)}g.fillStyle='#e8148c';g.fill();g.lineWidth=f*.22;g.strokeStyle='#fff';g.stroke();g.restore();const a=me.length>2?'You':'You are here';T(a,X,Z+f*1.75,'#b00a66',.95,'center',900)}
  if(s){T('Station map',f*1.2,f*1.6,'#efe6d0',1.5,'left',900);{const a='Time slowed',q=.5+.5*Math.sin(t*4);g.font=`900 ${f*1.3}px Cairo`;const W=g.measureText(a).width+f*2;g.fillStyle=`rgba(255,214,107,${.82+q*.18})`;g.fillRect(w/2-W/2,f*.6,W,f*2);T(a,w/2,f*1.65,'#141414',1.3,'center',900)}T(`You have ${fmt(pts)} points`,w-f*1.2,f*1.6,'#ffd66b',1.2,'right');T('Green prices are ones you can pay. Gray rooms are locked.',w/2,h-f*.95,'#c9d1e0',.95,'center',600)}
  else{T('Station map',f*1.2,f*2.3,'#efe6d0',2.5,'left',900);T(`Hold ${key} for this map and slow time`,w-f*1.2,f*2.3,'#ffd66b',2.3,'right',900)}
}

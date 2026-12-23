// race with friends. same setup as food fight: the host's browser keeps the scores and the clock,
// everyone plays their own board and just sends it over when it changes
const PRE='blastblocks1-',V=2,LEN=180,HOLD=3,MAX=6
const local=/^(localhost|127\.0\.0\.1)$/.test(location.hostname),params=new URLSearchParams(local?location.search:'')
const raceLen=+params.get('len')||LEN
let LAG=0
const say=t=>{$('msg').textContent=t||''}
const clean=n=>String(n||'').replace(/\s+/g,' ').trim().slice(0,10)||'Friend'
const send=(c,m)=>{const s=JSON.stringify(m),go=()=>{if(c&&c.open)c.send(s)};LAG?setTimeout(go,LAG):go()}
const parse=(d,f)=>{let m;try{m=JSON.parse(d)}catch{return}if(m&&typeof m=='object')f(m)}
const script=(src,ms)=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=src;e.onload=ok;e.onerror=no;document.head.append(e);if(ms)setTimeout(no,ms)})
async function lib(){
  if(!window.Peer)await script('../food-fight/peerjs.min.js')
  if(!window.RELAY&&!local)try{await script('https://swanrox.github.io/noodle-brawl/relay.js',5000)}catch{}
}
function popts(){
  const r=window.RELAY||{},h=String(r.server||'').trim().replace(/^turns?:/,'').replace(/\?.*$/,'')
  return{config:{iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun.cloudflare.com:3478'},...(h&&r.username?[{urls:['turn:'+h+'?transport=udp','turn:'+h+'?transport=tcp'],username:String(r.username).trim(),credential:String(r.password).trim()}]:[])]},...(local?{host:location.hostname,port:9000,path:'/'}:{})}
}
const flat=g=>g.map(v=>v<0?'.':v).join(''),blank='.'.repeat(64)
const okBoard=b=>typeof b=='string'&&/^[.0-6]{64}$/.test(b)?b:blank
const int=v=>Number.isFinite(v)?Math.max(0,Math.floor(v)):0
const mine=()=>[S.score,flat(S.g),S.streak,S.stuck,S.top]
const row=r=>Array.isArray(r)?[int(r[0]),okBoard(r[1]),int(r[2]),int(r[3]),int(r[4])]:[0,blank,0,0,0]
const ding=()=>{beep(660,.2,.16);beep(990,.35,.16,'triangle',.13)}

// ---- screens
function view(k){
  $('veil').hidden=!k
  for(const i of['fmenu','lobby','results'])$(i).hidden=i!=k
}
function menuOpen(){
  if(net)return
  letgo();if($('look').classList.contains('show'))panel(false)
  view('fmenu');if(matchMedia('(pointer:fine)').matches)$($('name').value?'code':'name').focus()
}
const veiled=()=>!$('veil').hidden
function people(L){
  $('lc').textContent=L.code;$('ll').replaceChildren(...L.p.map(([n,w,b],i)=>{
    const d=document.createElement('div'),c=document.createElement('canvas'),a=document.createElement('b'),s=document.createElement('span')
    c.width=c.height=56;c.getContext('2d').drawImage(tiles[i%7][0],0,0,56,56)
    a.textContent=n;s.textContent=[i?'':'host',i==L.me?'you':'',w?w+(w==1?' win':' wins'):'',b?'best '+b.toLocaleString('en'):''].filter(Boolean).join(', ')
    d.append(c,a,s);return d
  }))
  const h=!!net.start
  $('lgo').hidden=!h;$('lw').hidden=h;$('lm').textContent=h&&L.p.length<2?'You can start alone to practice.':''
  say('');view('lobby')
}
function results(l,tab){
  const me=race.id;l=l.slice().sort((a,b)=>b[2]-a[2])
  const top=l[0][2],won=l.filter(r=>r[2]==top)
  $('rh').textContent=won.some(r=>r[0]==me)?(won.length>1?'Tie!':'You win!'):clean(won[0][1])+' wins!'
  const fill=(id,head,rows)=>{
    const t=$(id);t.replaceChildren()
    for(const[i,r]of[head,...rows].entries()){const tr=t.insertRow();r.c.forEach(v=>{const x=document.createElement(i?'td':'th');x.textContent=v;tr.append(x)});if(r.me)tr.className='me'}
  }
  fill('rt',{c:['','This race','Score','Streak','Stuck']},l.map((r,i)=>({me:r[0]==me,c:[i+1,clean(r[1]),r[2].toLocaleString('en'),'x'+r[4],r[3]]})))
  fill('rs',{c:['Since the room opened','Wins','Best']},tab.map(r=>({me:r[3]==me,c:[clean(r[0]),r[1],r[2].toLocaleString('en')]})))
  $('ragain').hidden=$('rlob').hidden=!net.start;$('rw').hidden=!!net.start
  view('results')
  if(won.some(r=>r[0]==me))[0,1,2,4].forEach((k,i)=>beep(440*2**(k/6),.3,.15,'triangle',i*.12))
}

// ---- one race, same for host and guests
function begin(o){
  const now=performance.now()
  race={id:o.id,seed:o.seed,start:now+o.wait*1000,end:now+(o.wait+o.left)*1000,unlock:0,ps:new Map(),done:false,tick:99,dirty:true}
  for(const[i,n,r]of o.ps)race.ps.set(i,{n:clean(n),r:row(r)})
  S=racer(o.seed,int(o.k)&7);fx=[];pops=[];rep=null;squish=null;shown=0;$('score').textContent=0
  document.body.classList.remove('dead');document.body.classList.add('racing');letgo();hud();view(null);rivals();layout()
}
function quitRace(){
  race=null;document.body.classList.remove('racing');$('rivals').replaceChildren()
  S=load()||fresh(Math.random);shown=S.score;$('score').textContent=shown.toLocaleString('en')
  fx=[];pops=[];letgo();hud();layout()
}
const locked=()=>!!race&&(race.done||performance.now()<race.start||S.over)
// called after every piece you place
function raced(){
  race.dirty=true
  if(!S.over)return
  S.stuck++;race.unlock=performance.now()+HOLD*1000
  pops.push({x:bx+u*4,y:by+u*2.2,m:'Stuck!',s:1.1,c:'#ff6b6b',t:performance.now()})
  beep(220,.25,.12);beep(165,.4,.12,'triangle',.16)
}
function big(now){
  if(!race||race.done)return''
  if(now<race.start)return Math.ceil((race.start-now)/1000)
  if(S.over)return Math.max(1,Math.ceil((race.unlock-now)/1000))
  return''
}
function rivals(){
  if(!race)return
  const l=[...race.ps].filter(([i])=>i!=race.id).sort((a,b)=>b[1].r[0]-a[1].r[0]),box=$('rivals')
  for(const k of[...box.children])if(!race.ps.has(+k.dataset.i))k.remove()
  l.forEach(([i,p])=>{
    let d=box.querySelector(`[data-i="${i}"]`)
    if(!d){d=document.createElement('div');d.dataset.i=i;d.innerHTML='<canvas width="136" height="136"></canvas><p><b></b><span></span><em></em></p>'}
    d.querySelector('b').textContent=p.n;d.querySelector('span').textContent=p.r[0].toLocaleString('en');d.querySelector('em').textContent=p.r[2]>1?'Streak x'+p.r[2]:''
    const look=p.r[1]+C.cell+colors().join()
    if(d.dataset.b!=look){
      d.dataset.b=look;const q=d.firstChild.getContext('2d'),cs=colors();q.fillStyle=C.board;q.fillRect(0,0,136,136)
      for(let j=0;j<64;j++){const v=p.r[1][j];q.fillStyle=v=='.'?C.cell:cs[+v];q.beginPath();q.roundRect(4+(j&7)*16+1,4+(j>>3)*16+1,14,14,v=='.'?2:3);q.fill()}
    }
    box.append(d)
  })
  const all=[...race.ps].map(([i,p])=>i==race.id?S.score:p.r[0]),at=all.filter(v=>v>S.score).length+1
  $('place').textContent=all.length>1?['1st','2nd','3rd','4th','5th','6th'][at-1]+' of '+all.length:'Practice race'
}
function raceTick(){
  if(!net)return
  const now=performance.now()
  net.beat(now)
  if(!race)return
  const pre=now<race.start,left=Math.max(0,race.end-now),s=Math.ceil((pre?race.end-race.start:left)/1000)
  $('clock').textContent=(s/60|0)+':'+String(s%60).padStart(2,'0');$('clock').classList.toggle('hurry',!pre&&s<=10)
  const n=pre?-Math.ceil((race.start-now)/1000):s
  if(n!=race.tick){
    if(pre)beep(440,.12,.14);else if(race.tick<0)beep(880,.3,.16);else if(s<=10&&s)beep(s<=3?660:520,.09,.12)
    race.tick=n;ask()
  }
  if(S.over)ask()
  if(S.over&&!race.done&&now>=race.unlock){
    if(!calm)S.g.forEach((k,i)=>{if(k>=0)fx.push({i,k,t:now+(i>>3)*25})})
    wipe(S);race.dirty=true;hud();ask()
  }
  if(!race.done&&now>=race.end){race.done=true;race.dirty=false;letgo();pops.push({x:bx+u*4,y:by+u*4,m:'Time!',s:1.3,c:'#fff3e6',t:now});beep(520,.5,.15);net.finish(mine());ask()}
}

// ---- host
async function host(){
  if(net)return
  say('Opening a room...');try{await lib()}catch{return say("Couldn't load the connection code. Check your internet.")}
  const code='B'+Array.from({length:4},()=>'ABCDEFGHJKMNPQRSTUVWXYZ'[Math.random()*23|0]).join('')
  const peer=new Peer(PRE+code,popts()),conns=new Map(),left=new Map(),me={id:0,w:0,b:0}
  let up=false,ids=0,sent=0,beatAt=0,fin=null,closed=false
  const named=()=>[...conns.values()].filter(c=>c.name),all=m=>named().forEach(c=>send(c.c,m))
  const myName=()=>clean($('name').value||'Host')
  const tab=()=>[[myName(),me.w,me.b,0],...named().map(c=>[c.name,c.w,c.b,c.id]),...[...left.values()].map(c=>[c.name,c.w,c.b,-1])].sort((a,b)=>b[1]-a[1]||b[2]-a[2]).slice(0,8)
  const list=()=>[[myName(),me.w,me.b],...named().map(c=>[c.name,c.w,c.b])]
  const lobby=()=>{if(race)return;people({code,p:list(),me:0});named().forEach((c,i)=>send(c.c,{t:'lobby',p:list(),me:i+1}))}
  const table=()=>[...race.ps].map(([i,p])=>[i,p.n,i?p.r:mine()])
  // everyone's own rotation, never the same as someone else's
  let turns=[]
  const turn=()=>{const u=[me,...named().filter(c=>c.in)].map(c=>c.k),f=turns.filter(k=>!u.includes(k));return f[0]??0}
  const go=()=>{
    if(race&&!race.over)return
    const seed=Math.random()*2**31|0,ps=[[0,myName()],...named().map(c=>[c.id,c.name])]
    turns=[0,1,2,3,4,5,6,7].map(k=>[Math.random(),k]).sort((a,b)=>a[0]-b[0]).map(a=>a[1]);me.k=turns[0]
    named().forEach((c,i)=>c.k=turns[i+1])
    fin=new Map();begin({id:0,k:me.k,seed,wait:3,left:raceLen,ps})
    named().forEach(c=>{c.in=true;send(c.c,{t:'go',id:c.id,k:c.k,seed,wait:3,left:raceLen,ps})})
  }
  const wrap=()=>{
    if(race.over)return
    race.over=true
    const l=[...race.ps].map(([i,p])=>{const r=fin.get(i)||p.r;return[i,p.n,r[0],r[3],r[4]]}),top=Math.max(...l.map(r=>r[2]))
    for(const c of[me,...named()]){const r=l.find(r=>r[0]==c.id);if(!r)continue;c.b=Math.max(c.b,r[2]);if(top&&r[2]==top&&l.length>1)c.w++}
    all({t:'end',l,b:tab()});results(l,tab())
  }
  const gone=c=>{
    if(!conns.delete(c.c)||!c.name)return
    if(c.w||c.b)left.set(c.name.toLowerCase(),{name:c.name,w:c.w,b:c.b})
    if(race&&!race.over){race.ps.delete(c.id);all({t:'who',ps:table()});rivals();note(c.name+' left',2500)}
    else if(!race)lobby()
  }
  const hear=(c,m)=>{
    c.seen=performance.now()
    if(m.t=='hi'&&!c.name){
      if(m.v!==V)return send(c.c,{t:'no',w:'old'})
      c.name=clean(m.name);const was=left.get(c.name.toLowerCase());c.w=was?.w||0;c.b=was?.b||0;left.delete(c.name.toLowerCase());ding()
      if(race&&!race.over&&!race.done){
        const now=performance.now(),wait=Math.max(0,(race.start-now)/1000)
        race.ps.set(c.id,{n:c.name,r:row()});c.k=turn();c.in=true
        send(c.c,{t:'go',id:c.id,k:c.k,seed:race.seed,wait,left:(race.end-now)/1000-wait,ps:table()});all({t:'who',ps:table()});rivals();note(c.name+' joined',2500)
      }else if(race)send(c.c,{t:'lobby',p:list(),me:named().indexOf(c)+1})
      else lobby()
    }
    else if(m.t=='p')send(c.c,{t:'p',n:m.n})
    else if(m.t=='m'&&race&&!race.over&&m.s===race.seed&&race.ps.has(c.id)){race.ps.get(c.id).r=row(m.r);c.new=true;if(m.f)fin.set(c.id,row(m.r))}
  }
  const api={code,start:go,
    lobby(){if(race&&!race.over)return;if(race)quitRace();lobby()},
    finish(r){fin.set(0,row(r))},
    beat(now){
      for(const c of[...conns.values()])if(now-c.seen>12000){try{c.c.close()}catch{}gone(c)}
      if(!race||race.over)return
      if(race.done&&(now>race.end+2500||[...race.ps.keys()].every(i=>fin.has(i))))return wrap()
      const fresh=named().filter(c=>c.new)
      if((race.dirty||fresh.length)&&now-sent>90||now-beatAt>1000){
        const full=now-beatAt>1000,l=[]
        if(full||race.dirty)l.push([0,mine()])
        for(const c of full?named():fresh)if(race.ps.has(c.id))l.push([c.id,race.ps.get(c.id).r])
        all({t:'s',l:(race.end-now)/1000,p:l,n:race.seed});race.dirty=false;named().forEach(c=>c.new=false);sent=now;if(full)beatAt=now
        rivals()
      }
    },
    close(){closed=true;for(const c of conns.keys())try{c.close()}catch{}setTimeout(()=>peer.destroy(),100)}
  }
  peer.on('open',()=>{if(up)return;up=true;net=api;lobby()})
  peer.on('connection',c=>{
    const o={c,id:++ids,seen:performance.now()}
    c.on('open',()=>{if(conns.size>=MAX-1){send(c,{t:'no'});setTimeout(()=>c.close(),600);return}conns.set(c,o)})
    c.on('data',d=>{if(conns.has(c))parse(d,m=>hear(o,m))});c.on('close',()=>{if(!closed)gone(o)});c.on('error',()=>gone(o))
  })
  peer.on('disconnected',()=>{if(net==api)setTimeout(()=>{try{if(!peer.destroyed)peer.reconnect()}catch{}},1500)})
  peer.on('error',e=>{if(!up)say(e.type=='network'||e.type=='server-error'?"Couldn't reach the matchmaking server. Try again in a bit.":"Couldn't host: "+e.type)})
}

// ---- guest
async function join(code){
  if(net)return
  code=code.trim().toUpperCase();if(!/^[A-Z]{5}$/.test(code))return say('Codes are 5 letters.')
  say('Joining '+code+'...');try{await lib()}catch{return say("Couldn't load the connection code. Check your internet.")}
  const peer=new Peer(popts());let c=null,done=false,ping=0,pinged=0,sent=0,heard=performance.now(),crowd=0
  const quit=t=>{
    if(done)return
    done=true;clearTimeout(timer);try{peer.destroy()}catch{}
    if(net==api){net=null;if(race)quitRace()}
    view('fmenu');say(t)
  }
  const timer=setTimeout(()=>quit("Couldn't connect. The host may have closed the room, or one of your networks blocks it. Try another Wi-Fi or a hotspot."),15000)
  const hear=m=>{
    heard=performance.now()
    if(m.t=='no')return quit(m.w=='old'?'You two have different versions. Both press Ctrl+Shift+R, then try again.':'That room is full.')
    if(m.t=='p'){const r=heard-m.n;ping=ping?ping*.8+r*.2:r;return}
    if(m.t=='lobby'){clearTimeout(timer);net=api;if(race)quitRace();if(crowd&&m.p.length>crowd)ding();crowd=m.p.length;return people({code,p:m.p.slice(0,MAX).map(q=>[clean(q[0]),int(q[1]),int(q[2])]),me:m.me})}
    if(m.t=='go'){clearTimeout(timer);net=api;say('');return begin(m)}
    if(!race||race.over)return
    if(m.t=='who'){race.ps=new Map(m.ps.map(q=>[q[0],{n:clean(q[1]),r:row(q[2])}]));return rivals()}
    if(m.t=='end'){race.over=race.done=true;return results(m.l,m.b)}
    if(m.t=='s'&&m.n===race.seed){
      const end=heard+m.l*1000-ping/2;if(!race.done&&Math.abs(end-race.end)>300)race.end=end
      for(const[i,r]of m.p){const p=race.ps.get(i);if(p&&i!=race.id)p.r=row(r)}
      rivals()
    }
  }
  const api={code,
    finish(r){send(c,{t:'m',s:race.seed,r,f:1})},
    beat(now){
      if(now-heard>12000)return quit('Lost the connection to the host.')
      if(now-pinged>1000){pinged=now;send(c,{t:'p',n:now})}
      if(race&&!race.done&&race.dirty&&now-sent>90){race.dirty=false;sent=now;send(c,{t:'m',s:race.seed,r:mine()});rivals()}
    },
    close(){done=true;clearTimeout(timer);try{c.close()}catch{}setTimeout(()=>peer.destroy(),100)}
  }
  peer.on('open',()=>{
    if(c)return
    c=peer.connect(PRE+code,{reliable:true,serialization:'raw'})
    c.on('open',()=>send(c,{t:'hi',name:$('name').value,v:V}));c.on('data',d=>{if(!done)parse(d,hear)});c.on('close',()=>quit('The host closed the room.'))
  })
  peer.on('error',e=>{if(e.type=='peer-unavailable')quit('No room with the code '+code+'. It may have closed.');else if(net!=api)quit(e.type=='network'||e.type=='server-error'?"Couldn't reach the matchmaking server. Try again in a bit.":"Couldn't connect: "+e.type)})
}
function leave(){
  if(net){net.close();net=null}
  if(race)quitRace()
  if(location.hash)history.replaceState(null,'',location.pathname+location.search)
  view(null);say('')
}

addEventListener('pagehide',()=>net?.close())
// a worker so the clock keeps going when you're on another tab
try{new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),50)']))).onmessage=raceTick}catch{setInterval(raceTick,50)}
if(window.top===window&&window.RTCPeerConnection){
  const N=$('name');try{N.value=localStorage.getItem('ff.name')||''}catch{}
  N.onchange=()=>{try{localStorage.setItem('ff.name',N.value)}catch{}}
  const on=(i,f)=>$(i).addEventListener('click',e=>{const b=e.currentTarget;f(e);b.blur()})
  on('friends',menuOpen);on('fhost',host);on('fjoin',()=>join($('code').value));on('fclose',leave)
  $('code').onkeydown=e=>{if(e.key=='Enter')join($('code').value)}
  on('lgo',()=>net?.start?.());on('ragain',()=>net?.start?.());on('rlob',()=>net?.lobby?.());on('lleave',leave);on('rleave',leave);on('quit',leave)
  on('lcopy',async()=>{const b=$('lcopy'),l=location.origin+location.pathname+'#'+net.code;try{await navigator.clipboard.writeText(l);b.textContent='Copied'}catch{b.textContent=l}setTimeout(()=>b.textContent='Copy link',1800)})
  const inv=()=>{const h=location.hash.slice(1).toUpperCase();if(/^[A-Z]{5}$/.test(h)&&!net){menuOpen();$('code').value=h;say("You're invited to "+h+'. Type your name, then press Join.');N.value||N.focus()}}
  inv();addEventListener('hashchange',inv)
}else $('friends').hidden=true

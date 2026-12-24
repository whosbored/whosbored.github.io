// race with friends. same setup as food fight: the host's browser keeps the scores and the clock,
// everyone plays their own board and just sends it over when it changes
const PRE='blastblocks1-',V=5,HOLD=3,MAX=6,POINTS=[10,7,5,3,2,1]
const local=/^(localhost|127\.0\.0\.1)$/.test(location.hostname),params=new URLSearchParams(local?location.search:'')
const BREAK=5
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
const mine=()=>[S.score,S.streak,S.stuck,S.top,S.moves,S.over?1:0]
const row=r=>Array.isArray(r)?[0,1,2,3,4,5].map(i=>int(r[i])):[0,0,0,0,0,0]
// one entry per move: [move, which of the three pieces, board after it]. piece -1 = board got wiped
const steps=h=>Array.isArray(h)?h.slice(0,40).map(e=>[int(e[0]),e[1]===-1?-1:int(e[1])%3,okBoard(e[2])]):[]
const clockText=s=>(s/60|0)+':'+String(s%60).padStart(2,'0')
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
const minutes=(set,n)=>{
  const one=(set.len+3+BREAK)/60,lo=Math.max(1,Math.round(one*(n==2?(set.best+1)/2:set.best))),hi=Math.max(1,Math.round(one*set.best))
  return n<2?'':'About '+(lo==hi?lo:lo+' to '+hi)+(hi==1?' minute':' minutes')
}
function people(L){
  $('lc').textContent=L.code;$('ll').replaceChildren(...L.p.map(([n,w,b],i)=>{
    const d=document.createElement('div'),c=document.createElement('canvas'),a=document.createElement('b'),s=document.createElement('span')
    c.width=c.height=56;c.getContext('2d').drawImage(tiles[i%7][0],0,0,56,56)
    a.textContent=n;s.textContent=[i?'':'host',i==L.me?'you':'',w?w+(w==1?' match won':' matches won'):''].filter(Boolean).join(', ')
    d.append(c,a,s);return d
  }))
  const h=!!net.start,n=L.p.length,set=L.set
  $('len').value=set.len;$('len').disabled=!h;$('lenv').textContent=clockText(set.len)
  for(const b of $('bests').children){b.className=+b.dataset.b==set.best?'on':'';b.disabled=!h&&+b.dataset.b!=set.best}
  $('how2').textContent=n<2?'Start alone to practice one round, or wait for a friend.'
    :n==2?(set.best==1?'One round, highest score wins.':'First to win '+(set.best+1)/2+' rounds.')
    :(set.best==1?'One round':'All '+set.best+' rounds')+', points for your place: '+POINTS.slice(0,n).join(', ')+'.'
  $('est').textContent=minutes(set,n)
  $('lgo').hidden=!h||!!L.busy;$('lw').hidden=h&&!L.busy;$('lw').textContent=L.busy||'Waiting for the host to start...'
  say('');view('lobby')
}
const nth=i=>['1st','2nd','3rd','4th','5th','6th'][i]
// standings, best first. st = [id, name, rounds won, points, total score]
const ranked=m=>m.st.slice().sort((a,b)=>m.two?b[2]-a[2]:b[3]-a[3]||b[4]-a[4])
// the match so far: rounds won with a dot per win needed, or everyone's points when it's 3+.
// one round matches show who's won how many in this room instead
function status(){
  const m=race.m,one=m.best==1,meFirst=(a,b)=>(b[0]==race.id)-(a[0]==race.id)
  const rows=m.solo?[]:m.two?m.st.slice().sort(meFirst):one?m.st.slice().sort((a,b)=>b[5]-a[5]||meFirst(a,b)):ranked(m)
  $('round').textContent=m.solo?'Practice':one?'Matches won':'Round '+m.no+(m.two?'':' of '+m.best)
  $('tally').className=m.two?'duel':'';$('tally').replaceChildren(...rows.map(q=>{
    const d=el('div',q[0]==race.id?'me':'')
    if(!m.two&&!one)d.append(el('em','',nth(rows.findIndex(o=>o[3]==q[3]&&o[4]==q[4]))))
    d.append(el('span','',q[0]==race.id?'You':clean(q[1])))
    if(m.two&&!one)d.append(el('i','',...Array.from({length:(m.best+1)/2},(_,k)=>el('u',k<q[2]?'on':''))))
    d.append(el('b','',one?q[5]:m.two?q[2]:q[3]));return d
  }))
  $('mw').textContent=m.two&&!one&&rows.some(q=>q[5])?'Matches won: '+rows.map(q=>q[5]).join(' - '):''
}
const el=(t,c,...kids)=>{const x=document.createElement(t);if(c)x.className=c;x.append(...kids);return x}
const num=v=>v.toLocaleString('en')
function results(o){
  const me=race.id,m=race.m=o.m,l=o.l,top=l[0][2],won=l.filter(q=>q[2]==top).map(q=>q[0]),who=i=>i==me?'You':clean((m.st.find(q=>q[0]==i)||[0,'?'])[1])
  const says=(w,x)=>w.length>1?w.map(who).join(' and ')+' tie!':who(w[0])+(w[0]==me?' win':' wins')+x
  $('rh').textContent=m.solo?'Time!':o.done?says(o.win,m.best>1?' the match!':'!'):o.again?"Tie! We'll replay that one":says(won,' round '+m.no+'!')
  $('rn').textContent=o.left?clean(o.left)+' left the match.':'';$('rn').hidden=!o.left
  const box=$('sum'),mine=l.find(q=>q[0]==me),them=l.find(q=>q[0]!=me);box.replaceChildren()
  if(m.solo)box.append(el('div','vs one',el('div','me',el('b','',num(mine[2])),el('span','','points'))))
  else if(m.two&&them){
    // you on the left, them on the right, rounds in the middle
    const w=i=>m.st.find(q=>q[0]==i)[2],side=(q,v,x)=>el('div',(x?'win ':'')+(q[0]==me?'me':''),el('b','',v),el('span','',who(q[0]))),one=m.best==1
    const a=one?mine[2]:w(me),b=one?them[2]:w(them[0]);box.append(el('div','vs'+(one?' long':''),side(mine,num(a),a>b),el('em','','-'),side(them,num(b),b>a)))
    if(!one){
      const t=el('div','rounds'),add=(x,n,y)=>t.append(el('span',x>y?'win':'',num(x)),el('em','',n),el('span',y>x?'win':'',num(y)))
      m.h.forEach((h,k)=>{const g=i=>(h.find(q=>q[0]==i)||[0,0])[1];add(g(me),'Round '+(k+1),g(them[0]))})
      if(o.again)add(mine[2],'Tie',them[2]);box.append(t)
    }
  }else if(!m.two){
    // one row each: place, name, points per round, total
    const t=el('table'),one=m.best==1,rows=one?l:ranked(m),n=m.h.length
    if(!one)t.append(el('tr','',el('th'),el('th'),...m.h.map((_,k)=>el('th',k==n-1?'now':'','R'+(k+1))),el('th','','Total')))
    rows.forEach(q=>{
      const at=one?q[5]:rows.findIndex(x=>x[3]==q[3]&&x[4]==q[4]),now=l.find(x=>x[0]==q[0]),name=el('td','name',who(q[0]))
      if(!one&&now)name.append(el('small','','scored '+num(now[2])))
      t.append(el('tr',q[0]==me?'me':'',el('td','at',nth(at)),name,...(one?[]:m.h.map((h,k)=>{const x=h.find(x=>x[0]==q[0]);return el('td',k==n-1?'now':'',x?'+'+x[2]:'-')})),el('td','tot',num(one?q[2]:q[3]))))
    });box.append(t)
  }
  $('rs').textContent=o.done&&!m.solo?'Matches won in this room: '+o.b.map(q=>(q[3]==me?'You':clean(q[0]))+' '+q[1]).join(', '):''
  race.next=o.done?0:performance.now()+BREAK*1000
  $('ragain').hidden=$('rlob').hidden=!net.start||!o.done;$('rw').hidden=o.done&&!!net.start;$('rw').textContent=o.done?'Waiting for the host...':''
  view('results')
  if((o.done?o.win:won).includes(me))(o.done?[0,1,2,4]:[0,2]).forEach((k,i)=>beep(440*2**(k/6),.3,.15,'triangle',i*.12))
}

// ---- one race, same for host and guests
function begin(o){
  const now=performance.now()
  race={id:o.id,seed:o.seed,m:o.m,start:now+o.wait*1000,end:now+(o.wait+o.left)*1000,unlock:0,ps:new Map(),done:false,tick:999,dirty:true,out:[],mine:new Set,next:0}
  for(const[i,n]of o.ps)race.ps.set(i,{n:clean(n),r:row(),log:[]})
  S=racer(o.seed);fx=[];pops=[];rep=null;squish=null;shown=0;$('score').textContent=0;$('rivals').replaceChildren();$('rivals').dataset.n=''
  document.body.classList.remove('dead');document.body.classList.add('racing');letgo();hud();view(null);status();rivals();layout()
  $('endm').hidden=!net.start
}
function quitRace(){
  race=null;document.body.classList.remove('racing');$('rivals').replaceChildren()
  S=load()||fresh(Math.random);shown=S.score;$('score').textContent=shown.toLocaleString('en')
  fx=[];pops=[];letgo();hud();layout()
}
const locked=()=>!!race&&(race.done||performance.now()<race.start||S.over)
// called after every piece you place
function raced(slot){
  const g=S.moves-1
  race.mine.add((g/3|0)*3+slot);race.out.push([g,slot,flat(S.g)]);race.dirty=true;rivals()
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
// no spoilers: a friend's move only shows once you've placed that same piece yourself
function visible(p){
  let b=blank
  for(const[g,slot,after]of p.log){
    if(!race.done&&slot>=0&&!race.mine.has((g/3|0)*3+slot))break
    b=after
  }
  return b
}
// new numbers from a friend. scores, streaks and getting stuck are always live
function update(p,r,h){
  const gain=r[0]-p.r[0],stuck=r[2]>p.r[2]
  p.r=r;p.log.push(...h)
  if(gain>=100)p.pop='+'+gain.toLocaleString('en')
  if(stuck)p.shake=true
}
// friends' boards get as big as there's room for, so 1 friend is big and 5 still fit
function fit(){
  if(!race)return
  const n=race.ps.size-1,W=innerWidth,H=innerHeight,box=$('rivals').style,low=H<=560&&W>=H,phone=!low&&(W<=760||W<=H)
  let big=false,m=0
  if(phone)m=Math.floor(Math.min(n<2?W*.26:n<3?W*.2:W*.135,170))
  else{
    const h=H-(low?16:44),free=W-(low?178:296)-h/8.3*11.9
    m=Math.floor(Math.min(low?Math.max(118,Math.min(free,170)):Math.max(W<1200?160:200,Math.min(free,320)),(h-(n-1)*12)/Math.max(n,1)-46))
    big=m>=(low?70:100);if(!big)m=low?44:Math.floor(Math.max(92,Math.min(120,(h-(n-1)*12)/n)))
  }
  box.setProperty('--m',m+'px');$('app').style.setProperty('--col',(big?m:low?120:m+112)+'px')
  $('rivals').className=big?'big':phone&&n==1?'beside':'';$('app').classList.toggle('crowd',n>2)
}
function rivals(){
  if(!race)return
  if($('rivals').dataset.n!=race.ps.size){$('rivals').dataset.n=race.ps.size;fit()}
  const l=[...race.ps].filter(([i])=>i!=race.id).sort((a,b)=>b[1].r[0]-a[1].r[0]||a[0]-b[0]),box=$('rivals')
  for(const k of[...box.children])if(!race.ps.has(+k.dataset.i))k.remove()
  l.forEach(([i,p],at)=>{
    let d=box.querySelector(`[data-i="${i}"]`)
    if(!d){d=document.createElement('div');d.dataset.i=i;d.innerHTML='<canvas width="400" height="400"></canvas><p><b></b><span></span><em></em></p>'}
    if(box.children[at]!=d)box.insertBefore(d,box.children[at]||null)
    const ahead=p.r[4]-S.moves,c=d.firstChild
    d.querySelector('b').textContent=p.n;d.querySelector('span').textContent=p.r[0].toLocaleString('en')
    d.querySelector('em').textContent=p.r[5]?'Stuck!':race.done?'':[ahead>0?ahead+' ahead':'',p.r[1]>1?'x'+p.r[1]:''].filter(Boolean).join(', ')
    d.classList.toggle('stuck',!!p.r[5]);d.style.setProperty('--g',p.r[1]>1?Math.min(1,.25+p.r[1]*.08):0)
    if(p.pop){const s=document.createElement('i');s.textContent=p.pop;d.querySelector('i')?.remove();d.append(s);setTimeout(()=>s.remove(),1000);p.pop=''}
    if(p.shake){p.shake=false;d.classList.remove('shake');void d.offsetWidth;d.classList.add('shake')}
    const g=visible(p),key=g+C.cell+colors().join()+look.tex+look.shape
    if(d.dataset.b!=key){
      d.dataset.b=key;const q=c.getContext('2d'),R=SHAPE[look.shape][1]*42;q.fillStyle=C.board;q.fillRect(0,0,400,400)
      for(let j=0;j<64;j++){
        const v=g[j],x=8+(j&7)*48,y=8+(j>>3)*48
        q.fillStyle=C.cell;q.beginPath();q.roundRect(x+3,y+3,42,42,R);q.fill()
        if(v!='.')q.drawImage(tiles[+v][(j*5+(j>>3)*3)&3],x,y,48,48)
      }
    }
  })
  const all=[...race.ps].map(([i,p])=>i==race.id?S.score:p.r[0]),at=all.filter(v=>v>S.score).length
  $('place').textContent=all.length>1?nth(at)+' of '+all.length:''
}
function raceTick(){
  if(!net)return
  const now=performance.now()
  net.beat(now)
  if(!race)return
  const pre=now<race.start,left=Math.max(0,race.end-now),s=Math.ceil((pre?race.end-race.start:left)/1000)
  $('clock').textContent=clockText(s);$('clock').classList.toggle('hurry',!pre&&s<=10)
  const n=pre?-Math.ceil((race.start-now)/1000):s
  if(n!=race.tick){
    if(pre)beep(440,.12,.14);else if(race.tick<0)beep(880,.3,.16);else if(s<=10&&s)beep(s<=3?660:520,.09,.12)
    race.tick=n;ask()
  }
  if(S.over)ask()
  if(S.over&&!race.done&&now>=race.unlock){
    if(!calm)S.g.forEach((k,i)=>{if(k>=0)fx.push({i,k,t:now+(i>>3)*25})})
    race.out.push([S.moves-1,-1,blank]);wipe(S);race.dirty=true;hud();ask()
  }
  if(!race.done&&now>=race.end){race.done=true;race.dirty=false;letgo();pops.push({x:bx+u*4,y:by+u*4,m:'Time!',s:1.3,c:'#fff3e6',t:now});beep(520,.5,.15);net.finish(mine(),race.out.splice(0));rivals();ask()}
  if(race.next&&!$('results').hidden)$('rw').textContent='Next round in '+Math.max(0,Math.ceil((race.next-now)/1000))+'...'
}

// ---- host
async function host(){
  if(net)return
  say('Opening a room...');try{await lib()}catch{return say("Couldn't load the connection code. Check your internet.")}
  const code='B'+Array.from({length:4},()=>'ABCDEFGHJKMNPQRSTUVWXYZ'[Math.random()*23|0]).join('')
  const peer=new Peer(PRE+code,popts()),conns=new Map(),left=new Map(),me={id:0,w:0,r:0}
  let up=false,ids=0,sent=0,beatAt=0,fin=null,closed=false,match=null
  const set=Object.assign({len:90,best:3},store.get('match'));if(!(set.len>=60&&set.len<=300))set.len=90;if(![1,3,5,7].includes(set.best))set.best=3
  const named=()=>[...conns.values()].filter(c=>c.name),playing=()=>named().filter(c=>match?.ps.has(c.id)),all=m=>playing().forEach(c=>send(c.c,m))
  const myName=()=>clean($('name').value||'Host'),on=()=>!!match&&!match.over
  const tab=()=>[[myName(),me.w,me.r,0],...named().map(c=>[c.name,c.w,c.r,c.id]),...[...left.values()].map(c=>[c.name,c.w,c.r,-1])].sort((a,b)=>b[1]-a[1]||b[2]-a[2]).slice(0,8)
  const list=()=>[[myName(),me.w,me.r],...named().map(c=>[c.name,c.w,c.r])]
  const lobby=()=>{if(match)return;people({code,p:list(),me:0,set});named().forEach((c,i)=>send(c.c,{t:'lobby',p:list(),me:i+1,set}))}
  const hold=c=>send(c.c,{t:'lobby',p:list(),me:named().indexOf(c)+1,set,busy:match.two||match.solo||match.no>=match.best?"They're in the middle of a match. You're in the next one.":"They're playing. You're in from the next round."})
  const info=()=>({no:match.no,best:match.best,two:match.two,solo:match.solo,h:match.h,st:[...match.ps].map(([i,p])=>[i,p.n,p.w,p.pts,p.tot,(i?named().find(c=>c.id==i):me)?.w||0])})
  const enter=(i,n)=>match.ps.set(i,{n,w:0,pts:0,tot:0})
  const round=()=>{
    if(!match.two&&!match.solo)named().forEach(c=>{if(!match.ps.has(c.id))enter(c.id,c.name)})
    const seed=Math.random()*2**31|0,ps=[...match.ps].map(([i,p])=>[i,p.n]),o={seed,wait:3,left:+params.get('len')||match.len,ps,m:info()}
    fin=new Map();begin({id:0,...o});named().forEach(c=>c.q=[]);playing().forEach(c=>send(c.c,{t:'go',id:c.id,...o}))
  }
  const go=()=>{
    if(on())return
    const n=named();match={no:1,best:n.length?set.best:1,len:set.len,two:n.length==1,solo:!n.length,ps:new Map(),h:[],over:false}
    enter(0,myName());n.forEach(c=>enter(c.id,c.name));round()
  }
  // l is empty when the match ends because someone left between rounds
  const wrap=gone=>{
    race.over=race.done=true
    const l=[...race.ps].map(([i,p])=>{const r=fin.get(i)||(i?p.r:mine());return[i,p.n,r[0],r[2],r[3]]}).sort((a,b)=>b[2]-a[2])
    l.forEach(q=>{q[5]=l.filter(o=>o[2]>q[2]).length;q[6]=match.two||match.solo?0:POINTS[q[5]]})
    const first=l.filter(q=>!q[5]),again=!gone&&match.two&&first.length>1
    const who=i=>i?named().find(c=>c.id==i):me
    if(!again&&!gone)match.h.push(l.map(q=>[q[0],q[2],q[6]]))
    if(!again&&!gone)for(const q of l){const p=match.ps.get(q[0]);p.pts+=q[6];p.tot+=q[2];if(!q[5]&&first.length<l.length){p.w++;who(q[0]).r++}}
    const done=!!gone||match.solo||!again&&(match.two?[...match.ps.values()].some(p=>p.w>=(match.best+1)/2):match.no>=match.best)
    let win=[]
    if(done){
      match.over=true
      const s=[...match.ps],score=([,p])=>match.two?p.w:p.pts*1e9+p.tot,top=Math.max(...s.map(score));win=(gone?s.slice(0,1):s.filter(q=>score(q)==top)).map(q=>q[0])
      if(!match.solo&&win.length<Math.max(2,s.length))win.forEach(i=>who(i).w++)
    }
    const o={l,m:info(),done,win,again,b:tab(),left:gone||''}
    all({t:'end',...o});results(o)
    if(!done&&!again)match.no++
  }
  const gone=c=>{
    if(!conns.delete(c.c)||!c.name)return
    if(c.w||c.r)left.set(c.name.toLowerCase(),{name:c.name,w:c.w,r:c.r})
    if(!on()||!match.ps.has(c.id))return match||lobby()
    match.ps.delete(c.id);race.ps.delete(c.id);note(c.name+' left',2500)
    if(match.ps.size<2)return wrap(c.name)
    all({t:'gone',i:c.id});rivals()
  }
  const hear=(c,m)=>{
    c.seen=performance.now()
    if(m.t=='hi'&&!c.name){
      if(m.v!==V)return send(c.c,{t:'no',w:'old'})
      c.name=clean(m.name);const was=left.get(c.name.toLowerCase());c.w=was?.w||0;c.r=was?.r||0;c.q=[];left.delete(c.name.toLowerCase());ding()
      if(match){hold(c);note(c.name+' joined',2500)}
      else lobby()
    }
    else if(m.t=='p')send(c.c,{t:'p',n:m.n})
    else if(m.t=='m'&&race&&!race.over&&m.s===race.seed&&race.ps.has(c.id)){
      const r=row(m.r),h=steps(m.h);update(race.ps.get(c.id),r,h);c.q.push(...h);c.new=true
      if(m.f)fin.set(c.id,r)
    }
  }
  const api={code,start:go,
    lobby(){if(match){match.over=true;match=null}if(race)quitRace();lobby()},
    pick(k,v){if(match)return;set[k]=v;store.set('match',set);lobby()},
    finish(r,h){fin.set(0,row(r));race.last=h},
    beat(now){
      for(const c of[...conns.values()])if(now-c.seen>12000){try{c.c.close()}catch{}gone(c)}
      if(!race)return
      if(race.over){if(on()&&now>=race.next)round();return}
      const fresh=playing().filter(c=>c.new),full=now-beatAt>1000
      if((race.dirty||race.last?.length||fresh.length)&&now-sent>90||full){
        const l=[[0,mine(),[...race.out.splice(0),...(race.last||[])]]]
        for(const c of full?playing():fresh)l.push([c.id,race.ps.get(c.id).r,c.q.splice(0)])
        all({t:'s',l:(race.end-now)/1000,p:l,n:race.seed});race.dirty=false;race.last=null;playing().forEach(c=>c.new=false);sent=now;if(full)beatAt=now
        rivals()
      }
      if(race.done&&(now>race.end+2500||[...race.ps.keys()].every(i=>fin.has(i))))wrap()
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
    if(m.t=='lobby'){clearTimeout(timer);net=api;if(race)quitRace();if(crowd&&m.p.length>crowd)ding();crowd=m.p.length;return people({code,p:m.p.slice(0,MAX).map(q=>[clean(q[0]),int(q[1]),int(q[2])]),me:m.me,set:{len:int(m.set.len),best:int(m.set.best)},busy:m.busy})}
    if(m.t=='go'){clearTimeout(timer);net=api;say('');return begin(m)}
    if(!race||race.over)return
    if(m.t=='gone'){note((race.ps.get(m.i)?.n||'Someone')+' left',2500);race.ps.delete(m.i);return rivals()}
    if(m.t=='end'){race.over=race.done=true;rivals();return results(m)}
    if(m.t=='s'&&m.n===race.seed){
      const end=heard+m.l*1000-ping/2;if(!race.done&&Math.abs(end-race.end)>300)race.end=end
      for(const[i,r,h]of m.p){const p=race.ps.get(i);if(p&&i!=race.id)update(p,row(r),steps(h))}
      rivals()
    }
  }
  const api={code,
    finish(r,h){send(c,{t:'m',s:race.seed,r,h,f:1})},
    beat(now){
      if(now-heard>12000)return quit('Lost the connection to the host.')
      if(now-pinged>1000){pinged=now;send(c,{t:'p',n:now})}
      if(race&&!race.done&&race.dirty&&now-sent>90){race.dirty=false;sent=now;send(c,{t:'m',s:race.seed,r:mine(),h:race.out.splice(0)});rivals()}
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

addEventListener('resize',fit)
addEventListener('pagehide',()=>net?.close())
// a worker so the clock keeps going when you're on another tab
try{new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),50)']))).onmessage=raceTick}catch{setInterval(raceTick,50)}
if(window.top===window&&window.RTCPeerConnection){
  const N=$('name');try{N.value=localStorage.getItem('ff.name')||''}catch{}
  N.onchange=()=>{try{localStorage.setItem('ff.name',N.value)}catch{}}
  const on=(i,f)=>$(i).addEventListener('click',e=>{const b=e.currentTarget;f(e);b.blur()})
  on('friends',menuOpen);on('fhost',host);on('fjoin',()=>join($('code').value));on('fclose',leave)
  $('code').onkeydown=e=>{if(e.key=='Enter')join($('code').value)}
  for(const[b,t]of[[1,'1 round'],[3,'Best of 3'],[5,'Best of 5'],[7,'Best of 7']]){const x=document.createElement('button');x.dataset.b=b;x.textContent=t;x.onclick=()=>{net?.pick?.('best',b);x.blur()};$('bests').append(x)}
  $('len').oninput=e=>net?.pick?.('len',+e.target.value)
  for(const b of document.querySelectorAll('#marks button'))b.onclick=()=>{net?.pick?.('len',+b.dataset.l);b.blur()}
  let sure=0
  on('endm',()=>{if(performance.now()<sure){sure=0;$('endm').textContent='End match';net?.lobby?.()}else{sure=performance.now()+2500;$('endm').textContent='Sure?';setTimeout(()=>$('endm').textContent='End match',2500)}})
  on('lgo',()=>net?.start?.());on('ragain',()=>net?.start?.());on('rlob',()=>net?.lobby?.());on('lleave',leave);on('rleave',leave);on('quit',leave)
  on('lcopy',async()=>{const b=$('lcopy'),l=location.origin+location.pathname+'#'+net.code;try{await navigator.clipboard.writeText(l);b.textContent='Copied'}catch{b.textContent=l}setTimeout(()=>b.textContent='Copy link',1800)})
  const inv=()=>{const h=location.hash.slice(1).toUpperCase();if(/^[A-Z]{5}$/.test(h)&&!net){menuOpen();$('code').value=h;say("You're invited to "+h+'. Type your name, then press Join.');N.value||N.focus()}}
  inv();addEventListener('hashchange',inv)
}else $('friends').hidden=true

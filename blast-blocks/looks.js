// everything about how the blocks and background look
// new texture = one more entry in TEX. q is a canvas, s the block size, c its color, r a random function
const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16))
const shade=(c,t)=>'#'+rgb(c).map(v=>Math.round(t>0?v+(255-v)*t:v*(1+t)).toString(16).padStart(2,'0')).join('')
const alpha=(c,a)=>c+Math.round(a*255).toString(16).padStart(2,'0')
const lum=c=>{const[r,g,b]=rgb(c).map(v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4);return r*.2126+g*.7152+b*.0722}
// how different two colors look, roughly 0 to 760
const gap=(a,b)=>{a=rgb(a);b=rgb(b);const m=(a[0]+b[0])/2,x=a[0]-b[0],y=a[1]-b[1],z=a[2]-b[2];return Math.sqrt((2+m/256)*x*x+4*y*y+(2+(255-m)/256)*z*z)}
const seeded=n=>()=>(n=n*16807%2147483647)/2147483647
const circ=(q,x,y,r,f)=>{q.fillStyle=f;q.beginPath();q.arc(x,y,r,0,7);q.fill()}
const ell=(q,x,y,a,b,t,f)=>{q.fillStyle=f;q.beginPath();q.ellipse(x,y,a,b,t,0,7);q.fill()}
const poly=(q,f,...p)=>{q.fillStyle=f;q.beginPath();p.forEach(a=>q.lineTo(...a));q.fill()}
const line=(q,f,w,...p)=>{q.strokeStyle=f;q.lineWidth=w;q.lineCap=q.lineJoin='round';q.beginPath();p.forEach(a=>q.lineTo(...a));q.stroke()}
const grad=(q,s,...st)=>{const g=q.createLinearGradient(0,0,0,s);st.forEach(([p,c])=>g.addColorStop(p,c));return g}
function star(q,x,y,r,f,n=5,k=.45){
  q.fillStyle=f;q.beginPath()
  for(let i=0;i<n*2;i++){const a=i*Math.PI/n-Math.PI/2,d=i%2?r*k:r;q.lineTo(x+Math.cos(a)*d,y+Math.sin(a)*d)}
  q.fill()
}
const TEX={
chunky:['Chunky',(q,s,c)=>{
  q.fillStyle='#0000002e';q.fillRect(0,s*.8,s,s)
  q.fillStyle='#ffffff59';q.beginPath();q.roundRect(s*.16,s*.13,s*.68,s*.13,s*.07);q.fill()}],
squishy:['Squishy',(q,s,c)=>{
  const g=q.createRadialGradient(s*.38,s*.3,0,s*.5,s*.5,s*.72)
  g.addColorStop(0,shade(c,.45));g.addColorStop(.5,c);g.addColorStop(1,shade(c,-.38));q.fillStyle=g;q.fillRect(0,0,s,s)
  ell(q,s*.36,s*.24,s*.2,s*.1,-.35,'#ffffffcc');circ(q,s*.62,s*.2,s*.04,'#ffffffb0')
  q.strokeStyle='#ffffff50';q.lineWidth=s*.05;q.beginPath();q.arc(s*.5,s*.46,s*.37,.5,2.1);q.stroke()}],
flat:['Flat',()=>{}],
dotted:['Dotted',(q,s,c)=>{for(let y=0;y<4;y++)for(let x=0;x<4;x++)circ(q,s*(.14+x*.24+(y%2)*.06-.03),s*(.14+y*.24),s*.062,shade(c,lum(c)>.55?-.3:.6))}],
marble:['Marble',(q,s,c,r)=>{
  q.fillStyle=shade(c,.42);q.fillRect(0,0,s,s)
  for(let i=0;i<5;i++)ell(q,r()*s,r()*s,s*(.15+r()*.25),s*(.06+r()*.12),r()*3,alpha(c,.32))
  for(let i=0;i<6;i++){
    let x=r()*s*1.4-s*.4,y=-s*.05;const p=[[x,y]]
    while(y<s*1.05)p.push([x+=s*(r()*.2-.04),y+=s*(.05+r()*.13)])
    line(q,i%3?alpha(shade(c,-.35),.75):'#ffffffd0',s*(i%3?.012+r()*.03:.03),...p)
    if(i%2)line(q,alpha(shade(c,-.35),.5),s*.01,p[p.length>>1],[p[p.length>>1][0]+s*(r()-.5)*.6,p[p.length>>1][1]+s*.3])
  }
  poly(q,'#ffffff2e',[0,0],[s*.55,0],[0,s*.55])}],
wood:['Wood',(q,s,c,r)=>{
  q.fillStyle=shade(c,-.12);q.fillRect(0,0,s,s)
  const k=s*(.3+r()*.4),h=s*(.35+r()*.3)
  for(let y=-s*.3;y<s*1.3;y+=s*.085){const p=[];for(let x=0;x<=s;x+=s/12){const d=Math.exp(-(((x-k)/(s*.2))**2));p.push([x,y+(y<h?-1:1)*d*s*.1*Math.exp(-Math.abs(y-h)/(s*.3))+Math.sin(x/s*4+y)*s*.012])}line(q,alpha(shade(c,-.45),.6),s*(.012+r()*.022),...p)}
  ell(q,k,h,s*.09,s*.05,0,shade(c,-.5));ell(q,k,h,s*.045,s*.022,0,shade(c,-.2))
  q.fillStyle='#ffffff30';q.fillRect(0,0,s,s*.08)}],
stripes:['Candy stripes',(q,s,c)=>{for(let i=-1;i<4;i++)poly(q,shade(c,lum(c)>.55?-.22:.5),[i*s*.4,s],[i*s*.4+s*.2,s],[i*s*.4+s*.7,0],[i*s*.4+s*.5,0]);q.fillStyle='#ffffff38';q.fillRect(0,0,s,s*.16)}],
knit:['Knitted',(q,s,c)=>{
  q.fillStyle=shade(c,-.35);q.fillRect(0,0,s,s);const n=4,w=s/n
  for(let y=-1;y<6;y++)for(let x=0;x<n;x++)for(const d of[-1,1]){const a=(x+.5)*w+d*w*.24,b=(y+.5)*s/5;ell(q,a,b,w*.21,s*.135,d*-.5,c);ell(q,a-w*.04,b-s*.02,w*.07,s*.08,d*-.5,shade(c,.35))}}],
bricks:['Bricks',(q,s,c,r)=>{
  q.fillStyle=shade(c,.6);q.fillRect(0,0,s,s);const h=s/4
  for(let y=0;y<4;y++)for(let x=-1;x<3;x++){q.fillStyle=shade(c,-.2*r());q.beginPath();q.roundRect(x*s/2+(y%2)*s/4+s*.02,y*h+s*.02,s/2-s*.04,h-s*.04,s*.02);q.fill()}}],
gem:['Gem',(q,s,c)=>{
  const a=s*.27,b=s*.73
  poly(q,shade(c,.55),[0,0],[s,0],[b,a],[a,a]);poly(q,shade(c,.2),[0,0],[a,a],[a,b],[0,s]);poly(q,shade(c,-.25),[s,0],[s,s],[b,b],[b,a]);poly(q,shade(c,-.45),[0,s],[a,b],[b,b],[s,s])
  poly(q,shade(c,.12),[a,a],[b,a],[a,b]);star(q,s*.3,s*.28,s*.13,'#ffffffe0',4,.2)}],
glass:['Glass',(q,s,c)=>{
  q.clearRect(0,0,s,s);q.fillStyle=alpha(c,.58);q.fillRect(0,0,s,s)
  poly(q,'#ffffff50',[s*.12,s],[s*.4,s],[s*.95,0],[s*.67,0]);poly(q,'#ffffff38',[s*.5,s],[s*.58,s],[s*1.13,0],[s*1.05,0])
  q.strokeStyle=shade(c,.55);q.lineWidth=s*.11;q.stroke()}],
metal:['Metal',(q,s,c,r)=>{
  q.fillStyle=grad(q,s,[0,shade(c,.6)],[.25,c],[.45,shade(c,-.3)],[.55,shade(c,.4)],[1,shade(c,-.35)]);q.fillRect(0,0,s,s)
  for(let i=0;i<26;i++){q.fillStyle=r()>.5?'#ffffff1c':'#0000001a';q.fillRect(0,r()*s,s,s*.012)}
  for(const x of[.18,.82])for(const y of[.18,.82]){circ(q,x*s,y*s,s*.065,shade(c,-.5));circ(q,(x-.012)*s,(y-.015)*s,s*.042,shade(c,.55))}}],
pixel:['Pixel',(q,s,c,r)=>{const n=6;for(let y=0;y<n;y++)for(let x=0;x<n;x++){const e=!x||!y?.32:x==n-1||y==n-1?-.36:r()*.3-.15;q.fillStyle=shade(c,e);q.fillRect(Math.floor(x*s/n),Math.floor(y*s/n),Math.ceil(s/n)+1,Math.ceil(s/n)+1)}}],
galaxy:['Galaxy',(q,s,c,r)=>{
  const g=q.createRadialGradient(s*r(),s*r(),0,s/2,s/2,s*.85);g.addColorStop(0,shade(c,.3));g.addColorStop(.55,shade(c,-.25));g.addColorStop(1,shade(c,-.55));q.fillStyle=g;q.fillRect(0,0,s,s)
  for(let i=0;i<16;i++)circ(q,r()*s,r()*s,s*(.008+r()*.016),'#ffffffd0')
  star(q,s*(.25+r()*.5),s*(.25+r()*.5),s*.15,'#fff',4,.16)}],
bubbles:['Bubbles',(q,s,c,r)=>{for(let i=0;i<9;i++){const x=r()*s,y=r()*s,d=s*(.05+r()*.13);circ(q,x,y,d,'#ffffff38');q.strokeStyle='#ffffffa0';q.lineWidth=s*.018;q.stroke();circ(q,x-d*.35,y-d*.35,d*.22,'#ffffffd0')}}],
cheese:['Cheese',(q,s,c,r)=>{for(const[x,y,d]of[[.28,.3,.15],[.72,.24,.09],[.62,.64,.17],[.2,.76,.09],[.94,.86,.1]]){const a=(x+(r()-.5)*.1)*s,b=(y+(r()-.5)*.1)*s;circ(q,a,b,d*s,shade(c,-.42));circ(q,a+s*.012,b+s*.028,d*s*.84,shade(c,-.24))}q.fillStyle='#ffffff40';q.fillRect(0,0,s,s*.09)}],
fuzzy:['Fuzzy',(q,s,c,r)=>{for(let i=0;i<340;i++){const x=r()*s,y=r()*s,a=Math.atan2(y-s/2,x-s/2)+(r()-.5),l=s*(.05+r()*.08);line(q,shade(c,r()*.75-.38),s*.017,[x,y],[x+Math.cos(a)*l,y+Math.sin(a)*l])}}],
crayon:['Crayon',(q,s,c,r)=>{q.fillStyle=shade(c,.5);q.fillRect(0,0,s,s);for(let i=-9;i<20;i++){const x=i*s*.07;line(q,alpha(shade(c,-.12*r()),.9),s*(.03+r()*.035),[x,s*1.05],[x+s*(.42+r()*.1),s*.5],[x+s*.9,-s*.05])}}],
lava:['Cracked',(q,s,c,r)=>{
  q.fillStyle=shade(c,.35);q.fillRect(0,0,s,s);const n=4,g=[]
  for(let y=0;y<=n;y++){g.push([]);for(let x=0;x<=n;x++)g[y].push([(x+(r()-.5)*.6)*s/(n-1)-s/6,(y+(r()-.5)*.6)*s/(n-1)-s/6])}
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const p=[g[y][x],g[y][x+1],g[y+1][x+1],g[y+1][x]],a=p.reduce((t,v)=>t+v[0],0)/4,b=p.reduce((t,v)=>t+v[1],0)/4;poly(q,shade(c,-.3-r()*.25),...p.map(v=>[a+(v[0]-a)*.84,b+(v[1]-b)*.84]))}}],
camo:['Camo',(q,s,c,r)=>{for(const k of[-.35,.4,-.6])for(let i=0;i<4;i++){const x=r()*s,y=r()*s;for(let j=0;j<4;j++)ell(q,x+(r()-.5)*s*.26,y+(r()-.5)*s*.16,s*(.07+r()*.08),s*(.05+r()*.05),r()*3,shade(c,k))}}],
waves:['Waves',(q,s,c)=>{for(let i=0;i<5;i++){q.fillStyle=shade(c,.5-i*.2);q.beginPath();q.moveTo(0,s);for(let x=0;x<=s;x+=s/24)q.lineTo(x,s*(i*.2+.06)+Math.sin(x/s*Math.PI*4+i*1.6)*s*.045);q.lineTo(s,s);q.fill()}}],
slime:['Slime',(q,s,c,r)=>{
  q.fillStyle=shade(c,-.38);q.fillRect(0,0,s,s);q.fillStyle=shade(c,.12);q.fillRect(0,0,s,s*.26)
  for(let i=0;i<5;i++){const h=s*(.32+r()*.45),w=s*.2;q.fillStyle=shade(c,.12);q.beginPath();q.roundRect(i*w,-s*.2,w*.96,h+s*.2,w/2);q.fill();circ(q,i*w+w*.36,h-w*.45,w*.12,'#ffffffb0')}
  q.fillStyle='#ffffff50';q.beginPath();q.roundRect(s*.12,s*.08,s*.5,s*.07,s*.04);q.fill()}],
hearts:['Hearts',(q,s,c)=>{const f=shade(c,lum(c)>.55?-.3:.6),h=(x,y,z)=>{q.fillStyle=f;q.beginPath();q.moveTo(x,y+z);q.bezierCurveTo(x-z*1.7,y-z*.2,x-z*.8,y-z*1.3,x,y-z*.4);q.bezierCurveTo(x+z*.8,y-z*1.3,x+z*1.7,y-z*.2,x,y+z);q.fill()};h(s*.3,s*.3,s*.15);h(s*.72,s*.42,s*.1);h(s*.42,s*.72,s*.12);h(s*.8,s*.8,s*.13)}],
googly:['Googly eyes',(q,s,c,r)=>{
  q.fillStyle=grad(q,s,[0,shade(c,.18)],[1,shade(c,-.2)]);q.fillRect(0,0,s,s)
  const a=r()*7;for(const[x,d]of[[.32,.17],[.69,.145]]){circ(q,x*s,s*.4,d*s,'#fff');circ(q,x*s+Math.cos(a)*d*s*.45,s*.4+Math.sin(a)*d*s*.45,d*s*.5,'#1b1420')}
  q.strokeStyle=shade(c,-.65);q.lineWidth=s*.045;q.lineCap='round';q.beginPath();r()>.4?q.arc(s*.5,s*.66,s*.13,.3,2.84):q.arc(s*.5,s*.76,s*.06,0,7);q.stroke()}]
}
const WOBBLY=['squishy','slime','googly','fuzzy']
const PAL={
candy:['Candy','#ffc93c','#ff6b57','#57b8ff','#4fd1a1','#b79cff','#ff9640','#ff86b8'],
fruit:['Fruit salad','#ffe14d','#e8394a','#7b6cf0','#6cc644','#ff5f9e','#ff8a1f','#22b8b0'],
pastel:['Pastel','#fff0a8','#ffb3ae','#aedcff','#b5ecc9','#d6c4ff','#ffd2a3','#ffc4e1'],
neon:['Neon','#f6ff00','#ff2e63','#00e1ff','#2bff88','#c44dff','#ff9500','#ff4df0'],
retro:['Retro','#e9b44c','#d1495b','#4d9de0','#5fad56','#9d79bc','#e07a3f','#e6d5b8'],
ocean:['Ocean','#d7f9f1','#3fa7d6','#6c8cff','#35d0ba','#a3e4ff','#ffd166','#ff8c7a'],
sunset:['Sunset','#ffe066','#ff5e5b','#c65ccd','#ffa94d','#ff8fab','#ff7b2e','#8f7bff'],
forest:['Forest','#d9c54a','#c8553d','#7fb7a3','#7fb041','#b08968','#e09f3e','#c5d86d'],
berry:['Berry','#ffd6e8','#ff477e','#8c7bff','#e56bff','#c9b6ff','#ff85a1','#ff5c8a'],
stone:['Stone','#e8e4da','#c08a7d','#8fa9bf','#9db89a','#aaa0bd','#cfae7e','#d3bcbc'],
mint:['Ice cream','#fff3c4','#f59ab5','#9fd8ef','#a5e8cf','#c7a98f','#ffb48a','#d8b4f0'],
mono:['One color','#ffd84f','#f5b81f','#ffe58a','#e8a20c','#fff0b8','#ffc63b','#f0b030']
}
// name, background, accent. the rest is worked out from the background
const BG={
plum:['Plum','#4a2347','#ffc93c'],midnight:['Midnight','#1b2a52','#7fd6ff'],forest:['Forest','#1f4431','#ffd35c'],
ocean:['Deep sea','#0d4a5a','#ffb35c'],coal:['Coal','#26282d','#ff7a59'],cherry:['Cherry','#6d1c2b','#ffd0a6'],
ember:['Ember','#7a3215','#ffd75e'],grape:['Grape','#3d2a78','#ff9ad5'],black:['Blackout','#0b0b0d','#4dffa6'],
sky:['Sky','#9fd6f2','#b3261e'],bubble:['Bubblegum','#f9b4d0','#8a1250'],mintbg:['Mint','#b5e6cd','#0b5e58'],
sand:['Sand','#ecd59c','#9c3410'],lilac:['Lilac','#cbbdf3','#5b1fa8'],paper:['Paper','#f3f1ea','#c22a2a'],
sun:['Sunshine','#ffd447','#a3221b'],peach:['Peach','#ffc3a1','#8f1f4a'],lime:['Lime','#c4e85a','#1d5a2c']
}
const PAT={plain:'Plain',dots:'Dots',grid:'Grid',stripes:'Stripes',checks:'Checks',zigzag:'Zigzag'}
const SHAPE={square:['Square',.04],soft:['Soft',.2],round:['Round',.34],circle:['Circle',.5]}
function scheme(bg,hot){
  const lit=lum(bg)>.25
  return lit?{bg,hot,board:shade(bg,-.24),cell:shade(bg,-.4),slot:shade(bg,-.13),btn:shade(bg,.5),ink:'#1f1722',soft:shade(bg,-.68),onhot:'#fff',lit}
    :{bg,hot,board:shade(bg,-.42),cell:shade(bg,lum(bg)<.01?.1:.03),slot:shade(bg,-.2),btn:shade(bg,-.42),ink:'#fff6ec',soft:shade(bg,.68),onhot:'#1f1722',lit}
}
// z shrinks it for the little previews
function pattern(k,c,z=1){
  const a=c.lit?shade(c.bg,-.09):shade(c.bg,.075)
  return{plain:'none',dots:`radial-gradient(${a} 22%,#0000 24%) 0 0/34px 34px`,grid:`linear-gradient(${a} 2px,#0000 2px) 0 0/44px 44px,linear-gradient(90deg,${a} 2px,#0000 2px) 0 0/44px 44px`,
    stripes:`repeating-linear-gradient(45deg,${a} 0 20px,#0000 20px 40px)`,checks:`conic-gradient(${a} 25%,#0000 0 50%,${a} 0 75%,#0000 0) 0 0/80px 80px`,
    zigzag:`linear-gradient(135deg,${a} 25%,#0000 25%) 0 0/40px 40px,linear-gradient(225deg,${a} 25%,#0000 25%) 0 0/40px 40px`}[k].replace(/(\d+)px/g,(_,n)=>n*z+'px')
}
function block(s,tex,c,round,v=0){
  const t=document.createElement('canvas');t.width=t.height=s
  const q=t.getContext('2d'),g=s*.035,w=s-2*g
  q.beginPath();q.roundRect(g,g,w,w,w*round);q.save();q.clip()
  const edge=new Path2D;edge.roundRect(g,g,w,w,w*round)
  q.fillStyle=c;q.fillRect(0,0,s,s)
  // the color is put in the seed so blocks of different colors don't share a pattern
  TEX[tex][1](q,s,c,seeded(97+v*7919+parseInt(c.slice(1),16)))
  q.strokeStyle=alpha(shade(c,-.6),.6);q.lineWidth=s*.055;q.stroke(edge);q.restore()
  return t
}

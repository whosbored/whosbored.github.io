// which sound each texture makes when you place a block
const FEEL={plastic:'chunky flat dotted hearts stripes picture',stone:'marble bricks lava',wood:'wood',squish:'squishy slime googly cheese',soft:'knit fuzzy camo',glass:'glass gem',metal:'metal',water:'waves bubbles',paper:'crayon',retro:'pixel',space:'galaxy'}
const MADE={};for(const f in FEEL)for(const t of FEEL[f].split(' '))MADE[t]=f
const SND={};let ac
// mp3s start with a bit of silence, o is where the sound really starts
async function loadSounds(){
  try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch{return}
  for(const n of[...Object.keys(FEEL),...'grab clear big empty stuck tick go last round match lose join'.split(' ')])try{
    const b=await ac.decodeAudioData(await(await fetch('snd/'+n+'.mp3')).arrayBuffer()),d=b.getChannelData(0)
    let i=0;while(i<d.length&&Math.abs(d[i])<.008)i++
    SND[n]={b,o:Math.max(0,i/b.sampleRate-.002)}
  }catch{}
}
const wake=()=>{if(ac&&ac.state!='running')ac.resume().catch(()=>{})}
for(const e of['pointerdown','pointerup','keydown'])addEventListener(e,wake,true)
function snd(n,v=1,rate=1,late=0){
  if(!sound||!ac||!SND[n])return
  // a sleeping tab would save them all up and play them at once
  if(ac.state!='running'){wake();if(!navigator.userActivation?.isActive)return}
  const s=ac.createBufferSource(),g=ac.createGain()
  s.buffer=SND[n].b;s.playbackRate.value=rate;g.gain.value=v
  s.connect(g).connect(ac.destination);s.start(ac.currentTime+late,SND[n].o)
}
const thud=(piece,tex=look.tex)=>snd(MADE[tex=='mix'?MIX[P[piece].k]:tex]||'plastic',1,.94+Math.random()*.12)
const UP=[0,2,4,7,9,12]
// the streak moves the notes up. both sounds move together so they stay in tune
function cleared(n,streak,empty){
  if(empty)return snd('empty')
  const r=2**(UP[Math.min(streak,6)-1]/12)
  snd('clear',1,r);if(n>1)snd('big',.8,r,.06)
}
loadSounds()

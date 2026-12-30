// what the station speaker can say, picked at random. files are s2/<name>.mp3
export const LINES=['ar1','ar2','ar4','ar7','ar8','en1','en2','en4','en7','en8']
import{get,has}from'./pack.js'
// sound. everything goes through a station-sized echo
const L=['g_pistol','g_rifle','g_smg','g_shotgun','g_ar','g_magnum','g_mg','g_zap','r_out','r_in','r_bolt','r_shell','empty','z1','z2','z3','z4','z5','z_big','z_dash','z_scream','step0','step1','step2','step3','hit0','hit1','hit2','crack','kill','fall0','fall1','wood0','wood1','g_carb','g_bolt','g_dbl','g_fire','whistle','party','swing','board','tear','heart','door1','door','buy','no','power','powerdn','spark','horn','rumble','engine','boom','boom2','splat','box','ready','coin','round','round2','clear','drink','drop','got','punch','stamp','clink','drip','breath','down','metal','w_blow','w_in','steal','loot','fuse','pack','t_brake','t_door','shield']
export class Sound{
  constructor(){this.b={};this.raw={};this.vol=.8}
  load(){for(const n of L)if(has(`s/${n}.mp3`))this.raw[n]=get(`s/${n}.mp3`)
    // newer ones sit next to the pack so it doesnt have to be sent again
    for(const n of[...LINES,'speaker','breath','nuke'])fetch(`s2/${n}.mp3?3`).then(r=>r.ok?r.arrayBuffer():null).then(b=>{if(b){this.raw[n]=b;if(this.c)this.c.decodeAudioData(b.slice(0)).then(q=>this.b[n]=q).catch(()=>{})}}).catch(()=>{})}
  start(){if(this.c){this.c.resume();return}const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const c=this.c=new C;this.out=c.createDynamicsCompressor();this.out.threshold.value=-14;this.out.ratio.value=5;this.g=c.createGain();this.g.gain.value=this.vol;this.g.connect(this.out);this.out.connect(c.destination)
    const n=c.sampleRate*2.1|0,ir=c.createBuffer(2,n,c.sampleRate);for(let k=0;k<2;k++){const d=ir.getChannelData(k);let lp=0;for(let i=0;i<n;i++){const t=i/c.sampleRate;lp+=((Math.random()*2-1)-lp)*(.55-.4*t/2.1);d[i]=lp*Math.exp(-t*2.9)*(i<900?i/900*.5:1)}}
    this.rev=c.createConvolver();this.rev.buffer=ir;const rg=c.createGain();rg.gain.value=.55;this.rev.connect(rg);rg.connect(this.g)
    for(const k in this.raw)c.decodeAudioData(this.raw[k].slice(0)).then(b=>this.b[k]=b).catch(()=>{})
    // the hum of an empty station
    const o=c.createOscillator(),o2=c.createOscillator(),h=c.createGain(),f=c.createBiquadFilter();o.type='sawtooth';o.frequency.value=50;o2.type='sine';o2.frequency.value=33.5;f.type='lowpass';f.frequency.value=130;h.gain.value=.028;o.connect(f);o2.connect(f);f.connect(h);h.connect(this.g);o.start();o2.start();this.hum=h
    const w=c.createBufferSource(),wb=c.createBuffer(1,c.sampleRate*4,c.sampleRate),wd=wb.getChannelData(0);let l=0;for(let i=0;i<wd.length;i++){l+=(Math.random()*2-1-l)*.02;wd[i]=l*3}w.buffer=wb;w.loop=true;const wf=c.createBiquadFilter();wf.type='bandpass';wf.frequency.value=260;wf.Q.value=.7;this.wind=c.createGain();this.wind.gain.value=.10;w.connect(wf);wf.connect(this.wind);this.wind.connect(this.g);w.start()}
  // freezes everything mid sound, and carries on from there
  hush(on){const c=this.c;if(c)(on?c.suspend():c.resume()).catch(()=>{})}
  setVol(v){this.vol=v;if(this.g)this.g.gain.value=v}
  play(n,o={}){const c=this.c,b=this.b[n];if(!c||!b||c.state!=='running')return null;const s=c.createBufferSource();s.buffer=b;s.playbackRate.value=(o.rate||1)*(1+(Math.random()-.5)*(o.vary??.08));s.loop=!!o.loop;const g=c.createGain();g.gain.value=o.vol??1;s.connect(g);let t=g
    if(o.at){const p=c.createPanner();p.panningModel=o.cheap?'equalpower':'HRTF';p.distanceModel='inverse';p.refDistance=o.ref||2.2;p.rolloffFactor=o.roll||1.25;this.pos(p,o.at);g.connect(p);t=p;s.pan=p}
    t.connect(this.g);if(o.wet!==0){const w=c.createGain();w.gain.value=o.wet??.35;t.connect(w);w.connect(this.rev)}s.start(c.currentTime+(o.delay||0));s.gain=g;return s}
  pos(p,a){if(p.positionX){p.positionX.value=a[0];p.positionY.value=a[1];p.positionZ.value=a[2]}else p.setPosition(...a)}
  ear(p,f){const l=this.c?.listener;if(!l)return;if(l.positionX){l.positionX.value=p.x;l.positionY.value=p.y;l.positionZ.value=p.z;l.forwardX.value=f.x;l.forwardY.value=f.y;l.forwardZ.value=f.z;l.upX.value=0;l.upY.value=1;l.upZ.value=0}else{l.setPosition(p.x,p.y,p.z);l.setOrientation(f.x,f.y,f.z,0,1,0)}}}
export const COUNT=L.length

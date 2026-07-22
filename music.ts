// Multi-track music with instant switching
let ctx: AudioContext | null = null;
let playing = false;
let currentTrack: 'snow' | 'wf' | 'battle' | 'tem' | 'ruins' = 'snow';
let areaTrack: 'snow' | 'wf' | 'tem' | 'ruins' = 'snow';
let rafId = 0;

const N: Record<string, number> = {
  R:0,A2:110,B2:123.47,C3:130.81,D3:146.83,E3:164.81,F3:174.61,G3:196,A3:220,B3:246.94,
  C4:261.63,D4:293.66,E4:329.63,F4:349.23,G4:392,A4:440,B4:493.88,
  C5:523.25,D5:587.33,E5:659.25,F5:698.46,G5:783.99,
};
type Seq = [string, number][];

const SM: Seq = [
  ['G4',.375],['E4',.125],['C4',.25],['D4',.25],['E4',.5],['G4',.25],['F4',.25],
  ['E4',.25],['D4',.25],['C4',.5],['R',.25],['C4',.25],
  ['D4',.25],['E4',.25],['F4',.25],['G4',.25],['A4',.375],['G4',.125],
  ['F4',.25],['E4',.25],['D4',.5],['R',.5],
  ['E4',.25],['G4',.25],['A4',.25],['G4',.25],['C5',.5],['B4',.25],['A4',.25],
  ['G4',.25],['F4',.25],['E4',.25],['D4',.25],['C4',.5],['R',.25],['E4',.25],
  ['F4',.25],['A4',.25],['G4',.375],['F4',.125],['E4',.25],['D4',.25],
  ['C4',.25],['D4',.25],['E4',.5],['C4',.75],['R',.25],
];
const SB: Seq = [
  ['C3',.5],['G3',.5],['E3',.5],['G3',.5],['A3',.5],['E3',.5],['F3',.5],['G3',.5],
  ['C3',.5],['G3',.5],['F3',.5],['C3',.5],['G3',.5],['D3',.5],['G3',.75],['R',.25],
  ['C3',.5],['E3',.5],['A3',.5],['E3',.5],['F3',.5],['C3',.5],['G3',.5],['E3',.5],
  ['F3',.5],['A3',.5],['G3',.5],['F3',.5],['C3',.5],['G3',.5],['C3',.75],['R',.25],
];

const WM: Seq = [
  ['E4',.75],['R',.25],['D4',.5],['C4',.75],['R',.25],['D4',.5],['E4',.75],['R',.25],
  ['C4',.5],['D4',.5],['E4',.5],['G4',.5],['F4',.75],['E4',.25],['D4',.5],['R',.5],
  ['C4',.5],['E4',.5],['D4',.75],['R',.25],['C4',.5],['A3',.75],['R',.25],['C4',.5],
  ['D4',.75],['E4',.25],['C4',.5],['D4',.5],['C4',.75],['R',.75],
];
const WB: Seq = [
  ['A2',1],['R',.5],['E3',.5],['A2',1],['R',.5],['E3',.5],
  ['C3',1],['R',.5],['G3',.5],['F3',1],['R',.5],['C3',.5],
  ['A2',1],['R',.5],['E3',.5],['F3',1],['R',.5],['C3',.5],
  ['D3',1],['E3',.5],['R',.5],['A2',.75],['R',.75],
];

const BM: Seq = [
  ['E5',.125],['R',.125],['E5',.125],['R',.125],['D5',.125],['C5',.125],['D5',.25],['E5',.25],['R',.25],
  ['C5',.125],['R',.125],['C5',.125],['R',.125],['B4',.125],['A4',.125],['B4',.25],['C5',.25],['R',.25],
  ['A4',.25],['C5',.25],['E5',.25],['D5',.25],['C5',.125],['B4',.125],['A4',.25],['R',.25],
  ['B4',.25],['D5',.25],['C5',.25],['A4',.25],['B4',.125],['C5',.125],['D5',.25],['E5',.25],['R',.25],
];
const BB: Seq = [
  ['A3',.25],['R',.25],['A3',.25],['E3',.25],['A3',.25],['R',.25],['A3',.25],['E3',.25],
  ['F3',.25],['R',.25],['F3',.25],['C3',.25],['G3',.25],['R',.25],['G3',.25],['D3',.25],
  ['A3',.25],['E3',.25],['A3',.25],['R',.25],['F3',.25],['C3',.25],['G3',.25],['R',.25],
  ['E3',.25],['R',.25],['A3',.25],['E3',.25],['G3',.25],['D3',.25],['A3',.25],['R',.25],
];

// Ruins — mysterious, gentle, slightly melancholic
const RM: Seq = [
  ['D4',.5],['F4',.5],['A4',.75],['R',.25],['G4',.5],['F4',.25],['E4',.25],
  ['D4',.5],['C4',.5],['D4',.75],['R',.25],['F4',.5],['E4',.25],['D4',.25],
  ['C4',.5],['E4',.5],['G4',.75],['R',.25],['F4',.5],['E4',.5],
  ['D4',.5],['F4',.25],['E4',.25],['D4',.5],['C4',.75],['R',.75],
];
const RB: Seq = [
  ['D3',.5],['A3',.5],['D3',.5],['A3',.5],['C3',.5],['G3',.5],['F3',.5],['C3',.5],
  ['D3',.5],['A3',.5],['F3',.5],['C3',.5],['G3',.5],['D3',.5],['G3',.75],['R',.25],
  ['C3',.5],['G3',.5],['E3',.5],['G3',.5],['F3',.5],['C3',.5],['G3',.5],['E3',.5],
  ['D3',.5],['A3',.5],['F3',.5],['D3',.5],['C3',.75],['R',.75],
];

// Temmie Village — goofy, bouncy, derpy melody
const TM: Seq = [
  ['C5',.125],['E5',.125],['G5',.125],['E5',.125],['C5',.125],['G4',.125],['C5',.125],['R',.125],
  ['D5',.125],['F5',.125],['A4',.125],['F5',.125],['D5',.125],['A4',.125],['D5',.125],['R',.125],
  ['E5',.125],['G5',.125],['B4',.125],['G5',.125],['E5',.125],['B4',.125],['E5',.25],
  ['C5',.125],['D5',.125],['E5',.125],['C5',.125],['G4',.25],['R',.25],
  ['G5',.125],['E5',.125],['C5',.125],['E5',.125],['G5',.125],['E5',.125],['C5',.125],['R',.125],
  ['F5',.125],['D5',.125],['A4',.125],['D5',.125],['F5',.25],['D5',.25],
  ['E5',.125],['C5',.125],['G4',.125],['C5',.125],['E5',.25],['C5',.5],['R',.25],
];
const TB2: Seq = [
  ['C3',.25],['C4',.25],['C3',.25],['C4',.25],['D3',.25],['D4',.25],['D3',.25],['D4',.25],
  ['E3',.25],['E4',.25],['E3',.25],['E4',.25],['C3',.25],['G3',.25],['C3',.5],
  ['C3',.25],['C4',.25],['C3',.25],['C4',.25],['F3',.25],['F4',.25],['F3',.25],['F4',.25],
  ['E3',.25],['C4',.25],['G3',.25],['C3',.25],['C4',.5],['R',.25],
];

function pn(a:AudioContext,f:number,t:number,d:number,v:number,ty:OscillatorType='square'){
  if(!f)return;const o=a.createOscillator(),g=a.createGain();
  o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(0.001,t+d*0.85);
  o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d);
}

function sched(a:AudioContext,s:number,m:Seq,b:Seq,bpm:number,mv:number,bv:number,mt:OscillatorType,bt:OscillatorType):number{
  const bp=60/bpm;let t=s;
  for(const[n,x]of m){const d=x*bp;if(n!=='R')pn(a,N[n],t,d,mv,mt);t+=d;}
  let u=s;for(const[n,x]of b){const d=x*bp;if(n!=='R')pn(a,N[n],u,d,bv,bt);u+=d;}
  return t;
}

function schedCur(a:AudioContext,s:number):number{
  if(currentTrack==='ruins')return sched(a,s,RM,RB,64,0.05,0.04,'triangle','sine');
  if(currentTrack==='snow')return sched(a,s,SM,SB,72,0.06,0.05,'square','triangle');
  if(currentTrack==='wf')return sched(a,s,WM,WB,56,0.08,0.06,'triangle','sine');
  if(currentTrack==='tem')return sched(a,s,TM,TB2,107,0.07,0.05,'square','square');
  return sched(a,s,BM,BB,112,0.07,0.05,'square','square');
}

function startLoop(){
  if(!ctx)return;
  let next=ctx.currentTime+0.05;
  next=schedCur(ctx,next);
  const tick=()=>{
    if(!ctx||!playing)return;
    if(ctx.currentTime>next-2) next=schedCur(ctx,next);
    rafId=requestAnimationFrame(tick);
  };
  rafId=requestAnimationFrame(tick);
}

function killCtx(){
  cancelAnimationFrame(rafId);
  if(ctx){try{ctx.close().catch(()=>{});}catch{}ctx=null;}
}

export function startMusic(){
  if(playing)return;
  playing=true;currentTrack='snow';areaTrack='snow';
  try{ctx=new AudioContext();startLoop();}catch{}
}

export function setTrack(track:'snow'|'waterfall'|'battle'|'temmie'|'ruins'){
  const newT = track==='snow'?'snow':track==='waterfall'?'wf':track==='temmie'?'tem':track==='ruins'?'ruins':'battle';
  if(newT===currentTrack)return;
  if(track!=='battle'){areaTrack=newT as 'snow'|'wf'|'tem'|'ruins';}
  currentTrack=newT;
  if(!playing)return;
  killCtx();
  try{ctx=new AudioContext();startLoop();}catch{}
}

export function returnToAreaTrack(){
  if(currentTrack===areaTrack)return;
  currentTrack=areaTrack;
  if(!playing)return;
  killCtx();
  try{ctx=new AudioContext();startLoop();}catch{}
}

export function stopMusic(){
  playing=false;killCtx();
}

/* Kitaptaki basılı notaları çalan küçük sentezleyici. İnsan sesi taklidi değildir. */
window.SESLI=(function(){
let ctx=null,calan=null;
const M=x=>typeof x==='number'?x:FIG.midi(x);
const hz=m=>440*Math.pow(2,(m-69)/12);
const C=()=>{if(!ctx){ctx=new (window.AudioContext||window.webkitAudioContext)();try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(x){}} /* iPhone sessizdeyken de çalsın */
  if(ctx.state==='suspended')ctx.resume();return ctx};
const sure=s=>s.n.reduce((a,q)=>a+q[1],0)*60/s.hiz;
function kur(s,hedef,ust){               // sesi zamanla, durdurma işlevi döndür
  const c=C(),b=60/s.hiz,t0=c.currentTime+.06,bit=t0+Math.min(sure(s),ust||1e9);
  const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=2100;
  const g=c.createGain(),ana=c.createGain();g.gain.value=0;ana.gain.value=.32;
  const o1=c.createOscillator(),o2=c.createOscillator(),g2=c.createGain();o1.type='triangle';o2.type='sawtooth';g2.gain.value=.22;
  o1.connect(g);o2.connect(g2);g2.connect(g);g.connect(f);f.connect(ana);hedef.forEach(h=>ana.connect(h));
  const kay=s.kay||0;let t=t0,acik=false;const fr=[o1.frequency,o2.frequency];const st=s.stil;
  s.n.forEach((q,i)=>{const d=q[1]*b;const G=g.gain;
    if(q[0]===null){G.setTargetAtTime(0,t,.02);acik=false;t+=d;return}const e=q[2]||null;
    const h=hz(M(q[0])+kay),on=i?s.n[i-1][0]:null,son=s.n[i+1]?s.n[i+1][0]:null;
    fr.forEach(x=>{
      if(st==='kayan'){x.setValueAtTime(h*Math.pow(2,-5/12),t);x.exponentialRampToValueAtTime(h,t+.55)}
      else x.setValueAtTime(h,t);
      if(st==='portamento'&&son){x.setValueAtTime(h,t+d*.45);x.exponentialRampToValueAtTime(hz(M(son)+kay),t+d)}});
    if(e){const v=.75*(e.v??1),kes=st==='staccato'||e.st==='st',ayni=on!=null&&M(on)===M(q[0]);
      if(!acik){G.setValueAtTime(0,t);G.linearRampToValueAtTime(v,t+Math.min(.025,d*.3))}
      else if(st==='marcato'||e.v>1){G.setTargetAtTime(v*1.1,t,.008);G.setTargetAtTime(v*.7,t+.05,d*.4)}
      else if(ayni){G.setTargetAtTime(v*.25,Math.max(t0,t-.03),.008);G.setTargetAtTime(v,t+.012,.012)}
      else G.setTargetAtTime(v,t,.015);
      acik=true;
      if(st==='messa'){G.cancelScheduledValues(t);G.setValueAtTime(.04,t);G.linearRampToValueAtTime(1,t+d/2);G.linearRampToValueAtTime(.02,t+d*.97);acik=false}
      else if(kes){G.setTargetAtTime(0,t+Math.min(d*.45,.2),.02);acik=false}
      else if(e.st==='son'){G.setTargetAtTime(0,t+d*.6,.02);acik=false}
      t+=d;return}
    if(st==='staccato'){G.setValueAtTime(0,t);G.linearRampToValueAtTime(1,t+.012);G.setTargetAtTime(0,t+Math.min(d*.5,.2),.03)}
    else if(st==='marcato'){G.setValueAtTime(.25,t);G.linearRampToValueAtTime(1,t+.015);G.setTargetAtTime(.3,t+.05,d*.35)}
    else if(st==='aspirato'){G.setTargetAtTime(0,Math.max(t0,t-.02),.008);G.setValueAtTime(0,t+.09);G.linearRampToValueAtTime(.8,t+.13);G.setValueAtTime(.8,t+d*.85);
      const n=c.createBufferSource(),bf=c.createBuffer(1,c.sampleRate*.1,c.sampleRate),a=bf.getChannelData(0);for(let k=0;k<a.length;k++)a[k]=(Math.random()*2-1)*.25;n.buffer=bf;n.connect(f);n.start(t)}
    else if(st==='messa'){G.setValueAtTime(.04,t);G.linearRampToValueAtTime(1,t+d/2);G.linearRampToValueAtTime(.03,t+d)}
    else if(!on){G.setValueAtTime(0,t);G.linearRampToValueAtTime(.75,t+.03)}
    t+=d});
  if(s.tik){for(let k=0;k*s.tik*b<bit-t0-.02;k++){const z=t0+k*s.tik*b,o=c.createOscillator(),y=c.createGain();o.frequency.value=k%(s.tikb||4)?1300:1800;y.gain.setValueAtTime(.5,z);y.gain.exponentialRampToValueAtTime(.001,z+.05);o.connect(y);y.connect(ana);o.start(z);o.stop(z+.06)}}
  g.gain.setTargetAtTime(0,bit-.05,.03);
  o1.start(t0);o2.start(t0);o1.stop(bit+.25);o2.stop(bit+.25);
  return {t0,bit,c,dur(){try{ana.gain.setTargetAtTime(0,c.currentTime,.02);o1.stop(c.currentTime+.12);o2.stop(c.currentTime+.12)}catch(e){}}};
}
function dur(){if(calan){const x=calan;calan=null;x.k.dur();clearTimeout(x.z);x.bitti&&x.bitti(true)}}
function cal(s,o={}){dur();const c=C();const k=kur(s,[c.destination,...(o.hedef?[o.hedef]:[])],o.ust);const L=Math.min(sure(s),o.ust||1e9);
  const me={k,bitti:o.bitti,id:s.id};me.z=setTimeout(()=>{if(calan===me){calan=null;o.bitti&&o.bitti(false)}},L*1000+150);calan=me;
  return {vurus:()=>calan===me?Math.max(0,(c.currentTime-k.t0)*s.hiz/60):null,oran:()=>calan===me?Math.max(0,(c.currentTime-k.t0)/sure(s)):null}}
const nota=(m)=>cal({id:'nota',hiz:60,stil:'staccato2',n:[[adi(m),1.1]]});
const adi=m=>['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'][m%12]+(Math.floor(m/12)-1);
return {cal,dur,sure,nota,C,calan:()=>calan&&calan.id};
})();

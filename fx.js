/* 演出と音と声。「なんで？？」を開く時の4つの演出が、じゅんばんに出る */
self.FX=(()=>{
  const $=i=>document.getElementById(i),N=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  let ac=null,on=true,k=0;
  // iPad：消音モードでも鳴らす（playback）。ほかのアプリから戻ると interrupted で止まるので、running 以外は動かし直す
  const ctx=()=>{try{if(!ac){try{navigator.audioSession.type='playback'}catch{}ac=new(self.AudioContext||self.webkitAudioContext)()}if(ac.state!=='running')ac.resume().catch(()=>{});return ac}catch{return null}},renew=()=>{const o=ac;ac=null;try{o?.close()?.catch(()=>{})}catch{}};
  const tone=(f,t,d=.25,v=.12,type='sine')=>{if(!on)return;try{const ac=ctx(),o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+t;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v,s+.02);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+d+.05)}catch{}};
  const play={hai:()=>[523,659,784].forEach((f,i)=>tone(f,i*.07)),maru:()=>[659,784,1047].forEach((f,i)=>tone(f,i*.08,.35)),maku:()=>{[392,440,494,523,587,659,784].forEach((f,i)=>tone(f,i*.06,.3,.08,'triangle'));tone(1047,.5,.7,.1)},wow:()=>[784,988,1175,1568].forEach((f,i)=>tone(f,i*.09,.5,.1)),sodatsu:()=>[523,523,659,784,1047,1319].forEach((f,i)=>tone(f,i*.13,.6,.12,'triangle')),tap:()=>tone(880,0,.08,.05)};
  const S=(c,s=1)=>`<svg viewBox="-14 -14 28 28" style="--s:${s}">${STARS.spark(0,0,1,c)}</svg>`,F=c=>`<svg viewBox="-14 -16 28 32">${STARS.flower(0,0,1,c)}</svg>`;
  const SHOW=[
    ()=>`<i class="maku l"></i><i class="maku r"></i>`, // まく
    ()=>`<i class="wa"></i><i class="wa b"></i>${N(18,i=>`<b class="tobu" style="--a:${i*20}deg;--d:${26+i%3*9}vmin">${S(['#ffd65c','#ff9dbb','#8fd6c2'][i%3])}</b>`)}`, // ひかりの わ
    ()=>N(26,i=>`<b class="furu" style="left:${(i*37)%100}%;animation-delay:${(i%7)*.07}s">${F(['#ff9dbb','#ffd65c','#bfe3ff','#fff'][i%4])}</b>`), // はなふぶき
    ()=>`<i class="ana"></i><div class="hyoko">${hate()}</div>`]; // ハテが、ひょこっ
  function open(mid){const el=$('fx');const n=k++%SHOW.length;play.maku();if(calm()){mid();return}
    el.innerHTML=SHOW[n]();el.className='go e'+n;el.querySelector('.hate')?.setAttribute('data-m','wow');setTimeout(mid,n===0?430:360);clearTimeout(open.t);open.t=setTimeout(()=>{el.className='';el.innerHTML=''},1250)}
  function kira(box,n=10){if(calm())return;const d=document.createElement('div');d.className='kira';d.innerHTML=N(n,i=>`<b style="left:${(i*41+6)%92}%;top:${(i*29+4)%88}%;animation-delay:${(i%5)*.08}s">${i%3?S(['#ffd65c','#ff9dbb'][i%2]):F('#ffb1c8')}</b>`);box.append(d);setTimeout(()=>d.remove(),1500)}
  let v=null;const pick=()=>{try{const a=speechSynthesis.getVoices().filter(x=>/^ja/i.test(x.lang));v=a.find(x=>/kyoko|o-ren|nanami|google/i.test(x.name))||a[0]||null}catch{}};
  try{pick();speechSynthesis.onvoiceschanged=pick}catch{}
  let yomi=null;const say=t=>{if(!on)return;try{speechSynthesis.cancel();const u=yomi=new SpeechSynthesisUtterance(t);u.lang='ja-JP';if(v)u.voice=v;u.rate=.85;u.onstart=()=>BGM.quiet(2500+t.length*300);u.onend=u.onerror=()=>{if(yomi===u)BGM.quiet(0)};speechSynthesis.speak(u)}catch{}};
  return{ctx,renew,play,open,kira,say,hush(){BGM.quiet(0);try{speechSynthesis.cancel()}catch{}},sound(x){on=x;if(!x)this.hush();BGM.sound(x)},calm}})();

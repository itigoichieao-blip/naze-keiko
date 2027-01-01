/* BGM。レビューの舞台みたいな、自作の 5曲。音のファイルは持たず、端末の中で 曲を組み立てて くり返す。
   問題が変わるたびに、ちがう曲・ちがう高さ・ちがう楽器になる */
self.BGM=(()=>{
  // メロディは「音 長さ（拍）」。- は休み。和音は 1小節に 1つ
  const SONGS=[
    {n:'パレード',bpm:126,b:4,st:'march',c:'C C G7 G7 Dm G7 C G7 C C7 F Fm C G7 C C',m:'C5 1 E5 .5 D5 .5 C5 1 G4 1|E5 1 G5 .5 F5 .5 E5 1 C5 1|D5 1 F5 .5 E5 .5 D5 1 B4 1|G5 1.5 F5 .5 D5 1 B4 1|A4 1 D5 .5 E5 .5 F5 1 A5 1|G5 1 F5 .5 E5 .5 D5 1 F5 1|E5 1.5 D5 .5 C5 1 E5 1|D5 2 G4 .5 A4 .5 B4 .5 D5 .5|C5 1 E5 .5 D5 .5 C5 1 G5 1|Bb5 1.5 A5 .5 G5 1 E5 1|A5 1.5 G5 .5 F5 1 A5 1|C6 1 Ab5 1 F5 1 C5 1|E5 1 G5 1 C6 1.5 B5 .5|A5 .5 G5 .5 F5 1 D5 1 B4 1|C5 1 E5 1 G5 1 E5 1|C5 2 - 1 G4 1'},
    {n:'ひかりの ワルツ',bpm:160,b:3,st:'waltz',c:'C C Am Am Dm Dm G7 G7 Em Em A7 A7 Dm G7 C G7 F F Em Em Dm Dm C C7 F Fm C A7 Dm G7 C C',m:'G4 1 C5 1 E5 1|G5 3|A5 2 G5 1|E5 3|F5 1 E5 1 D5 1|A5 3|G5 2 F5 1|D5 3|E5 1 G5 1 B5 1|B5 2 A5 1|G5 2 E5 1|C#5 3|D5 1 F5 1 A5 1|G5 1 F5 1 D5 1|E5 3|D5 2 G5 1|A5 2 C6 1|A5 3|G5 2 B5 1|G5 3|F5 2 A5 1|F5 1 E5 1 D5 1|E5 3|G5 1 A5 1 Bb5 1|A5 2 C6 1|Ab5 3|G5 2 E5 1|C#5 1 E5 1 G5 1|F5 2 A5 1|B4 1 D5 1 F5 1|E5 2 D5 1|C5 2 - 1'},
    {n:'ラインダンス',bpm:148,b:4,st:'swing',c:'C A7 Dm G7 C A7 Dm G7 C C7 F Fm C A7 Dm G7',m:'- .5 G4 .5 C5 .5 D5 .5 E5 1 G5 1|- .5 E5 .5 G5 .5 A5 .5 G5 1 C#5 1|D5 .5 F5 .5 A5 1 F5 .5 D5 .5 A4 1|B4 .5 D5 .5 F5 1 D5 2|- .5 G4 .5 C5 .5 D5 .5 E5 1 G5 1|A5 1.5 G5 .5 E5 1 C#5 1|D5 .5 E5 .5 F5 .5 A5 .5 C6 1 A5 1|B5 1 G5 1 F5 .5 D5 .5 B4 1|C5 1 E5 .5 G5 1.5 E5 1|Bb5 1 G5 .5 E5 1.5 C5 1|A5 1 F5 .5 C5 1.5 F5 1|Ab5 1 F5 .5 C5 1.5 F5 1|E5 .5 G5 .5 C6 1 G5 1 E5 1|E5 .5 G5 .5 A5 1 G5 1 C#5 1|D5 1 F5 1 E5 .5 D5 .5 A4 1|G4 .5 B4 .5 D5 .5 F5 .5 D5 1 G4 1'},
    {n:'ばらの タンゴ',bpm:118,b:4,st:'tango',c:'Am Am Dm Dm E7 E7 Am Am A7 Dm G7 C F Dm E7 Am',m:'A4 1.5 B4 .5 C5 1 E5 1|A5 1.5 G#5 .5 A5 2|F5 1.5 E5 .5 D5 1 F5 1|A5 3 - 1|G#5 1.5 F5 .5 E5 1 D5 1|B4 1 D5 1 G#4 1 B4 1|C5 1.5 D5 .5 E5 1 C5 1|A4 3 - 1|C#5 1 E5 1 G5 1.5 E5 .5|F5 3 D5 1|B4 1 D5 1 F5 1.5 D5 .5|E5 3 G5 1|A5 1.5 G5 .5 F5 1 C5 1|F5 1.5 E5 .5 D5 1 A4 1|B4 1 E5 1 G#5 1 B5 1|A5 2 A4 1 - 1'},
    {n:'ほしの だいかいだん',bpm:96,b:4,st:'ballad',c:'C G Am Em F C Dm G7 C E7 Am C7 F G7 C C',m:'E5 2 G5 1 E5 1|D5 3 B4 1|C5 2 E5 1 A5 1|G5 3 E5 1|F5 1.5 G5 .5 A5 1 C6 1|G5 2 E5 1 C5 1|D5 1.5 E5 .5 F5 1 A5 1|G5 3 G4 1|E5 2 G5 1 C6 1|B5 3 G#5 1|A5 2 C6 1 A5 1|G5 2 Bb5 1 G5 1|A5 1.5 G5 .5 F5 1 A5 1|G5 1 F5 1 D5 1 B4 1|C5 2 E5 1 G5 1|C5 3 - 1'}];
  const KEYS=[-1,0,0,1],LEAD=['brass','flute','strings'],SR=24000,TAIL=2,VOL=.26;
  const P={C:0,D:2,E:4,F:5,G:7,A:9,B:11},midi=s=>12*(+s.slice(-1)+1)+P[s[0]]+(s[1]==='#'?1:s[1]==='b'?-1:0),hz=n=>440*2**((n-69)/12);
  const chord=s=>{const r=P[s[0]],q=s.slice(1);return{r,t:[0,q[0]==='m'?3:4,7].concat(q.includes('7')?[10]:[]).map(x=>(r+x)%12)}};

  /* 1曲を 組み立てる。うしろの ひびきは 頭に足して、つなぎ目が 切れないようにする */
  async function render(i,key=0,lead='brass'){const s=SONGS[i],q=60/s.bpm,cs=s.c.split(' ').map(chord),L=cs.length*s.b*q,N=Math.round(L*SR);
    const o=new(self.OfflineAudioContext||self.webkitOfflineAudioContext)(1,N+TAIL*SR,SR),out=o.createGain();out.connect(o.destination);
    const ir=o.createBuffer(1,1.5*SR,SR),d=ir.getChannelData(0);let x=1;const rnd=()=>{x=(x*16807)%2147483647;return x/1073741823.5-1};for(let k=0;k<d.length;k++)d[k]=rnd()*(1-k/d.length)**3;
    const rev=o.createConvolver();rev.buffer=ir;const wet=o.createGain();wet.gain.value=.3;wet.connect(rev).connect(out);
    const bus=(lp,v,w)=>{const f=o.createBiquadFilter(),g=o.createGain(),h=o.createGain();f.type='lowpass';f.frequency.value=lp;g.gain.value=v;h.gain.value=w;f.connect(g).connect(out);g.connect(h).connect(wet);return f};
    const B={brass:bus(2100,.5,.7),flute:bus(5000,.6,.9),strings:bus(2600,.5,1),pad:bus(1300,.28,1),hit:bus(1700,.36,.5),bass:bus(700,.9,.1),bell:bus(9000,.2,1),drum:bus(9000,.5,.3)};
    const no=(to,type,n,t,d,v,{a=.015,r=.08,det=0,vib=0}={})=>{const c=o.createOscillator(),g=o.createGain();c.type=type;c.frequency.value=hz(n+key);c.detune.value=det;
      if(vib&&d>.35){const l=o.createOscillator(),m=o.createGain();l.frequency.value=5.4;m.gain.setValueAtTime(0,t+.15);m.gain.linearRampToValueAtTime(vib,t+.4);l.connect(m).connect(c.detune);l.start(t);l.stop(t+d+r)}
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setValueAtTime(v,Math.max(t+a,t+d-.02));g.gain.linearRampToValueAtTime(0,t+d+r);c.connect(g).connect(to);c.start(t);c.stop(t+d+r+.02)};
    const pl=(to,type,n,t,d,v)=>{const c=o.createOscillator(),g=o.createGain();c.type=type;c.frequency.value=hz(n+key);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.001,t+d);c.connect(g).connect(to);c.start(t);c.stop(t+d+.02)};
    const nb=o.createBuffer(1,SR,SR),nd=nb.getChannelData(0);for(let k=0;k<SR;k++)nd[k]=rnd();
    const dr=(t,d,v,hp)=>{const c=o.createBufferSource(),f=o.createBiquadFilter(),g=o.createGain();c.buffer=nb;f.type='highpass';f.frequency.value=hp;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);c.connect(f).connect(g).connect(B.drum);c.start(t,0,d+.02)};
    const sing=(w,n,t,d,v)=>{if(w==='flute'){no(B.flute,'sine',n,t,d,v*1.2,{a:.03,vib:9});no(B.flute,'triangle',n,t,d,v*.35,{a:.03,vib:9})}
      else if(w==='strings'){for(const e of[-7,7])no(B.strings,'sawtooth',n,t,d,v*.5,{a:.06,r:.16,det:e,vib:11})}
      else for(const e of[-4,4])no(B.brass,'sawtooth',n,t,d,v*.6,{a:.02,det:e,vib:10})};
    const sw=u=>s.st==='swing'&&Math.abs(u%1-.5)<.01?u+.16:u,half=cs.length/2,near=(pc,lo)=>lo+((pc-lo)%12+12)%12;
    cs.forEach((c,b)=>{const T=b*s.b,t=u=>(T+sw(u))*q,ro=near(c.r,38),fi=near((c.r+7)%12,38),v=c.t.map(p=>near(p,55)),st=(u,d,g)=>v.forEach(n=>pl(B.hit,'sawtooth',n,t(u),d*q,g));
      v.slice(0,3).forEach(n=>{for(const e of[-6,6])no(B.pad,'sawtooth',n,t(0),s.b*q*.96,s.st==='ballad'?.16:.1,{a:.12,r:.2,det:e})});
      const ba=(n,u,d=.9)=>pl(B.bass,'triangle',n,t(u),d*q,.5);
      if(s.st==='march'){ba(ro,0);ba(fi,2);st(1,.4,.16);st(3,.4,.16);[1,3].forEach(u=>dr(t(u),.12,.2,1800));[0,.5,1.5,2,2.5,3.5].forEach(u=>dr(t(u),.04,.06,6000))}
      if(s.st==='waltz'){ba(b%2?fi:ro,0,1.4);st(1,.45,.12);st(2,.45,.12);dr(t(1),.05,.06,6000);dr(t(2),.05,.06,6000)}
      if(s.st==='swing'){const th=near(c.t[1],38);[ro,th,fi,th].forEach((n,u)=>ba(n,u));st(1.5,.3,.15);st(3,.3,.13);[0,1,1.5,2,3,3.5].forEach(u=>dr(t(u),.07,u%2===1?.12:.07,7000));[1,3].forEach(u=>dr(t(u),.1,.12,2200))}
      if(s.st==='tango'){ba(ro,0);ba(fi,2);ba(ro,3.5,.5);[0,1,2,3].forEach(u=>st(u,.28,u?.12:.18));st(3.5,.22,.16);dr(t(3.5),.1,.12,2000);dr(t(0),.08,.1,2500)}
      if(s.st==='ballad'){ba(ro,0,2);ba(fi,2,2);const a=[v[0],v[1],v[2],v[0]+12,v[1]+12,v[0]+12,v[2],v[1]];a.forEach((n,k)=>pl(B.flute,'triangle',n,t(k/2),1.3*q,.13))}
      if(b===0||b===half)dr(t(0),1.1,.16,5000)});
    s.m.split('|').forEach((bar,b)=>{const k=bar.trim().split(/\s+/);let u=0;for(let j=0;j<k.length;j+=2){const d=+k[j+1];if(k[j]!=='-'){const n=midi(k[j]),t=(b*s.b+sw(u))*q,e=((b*s.b+sw(u+d))*q-t)*.92;
        sing(lead,n,t,e,.34);
        if(b>=half){const un=cs[b].t.map(p=>near(p,n-14)).filter(y=>n-y>=3).sort((p,r)=>r-p)[0];if(un)sing('strings',un,t,e,.16);pl(B.bell,'sine',n+12,t,.7,.4)}}u+=d}});
    const r=(await o.startRendering()).getChannelData(0),y=new Float32Array(N);for(let k=0;k<r.length;k++)y[k%N]+=r[k];
    let pk=0,e=0;for(const z of y){pk=Math.max(pk,Math.abs(z));e+=z*z}const v=Math.min(.95/pk,.14/Math.sqrt(e/N));for(let k=0;k<N;k++)y[k]*=v;return y} // どの曲も 同じくらいの 大きさに そろえる

  /* 鳴らす。曲は 1回だけ組み立てて 取っておく（5曲で 約16MB）。高さは 回す速さで すこし変える */
  let on=false,want=false,now=null,last=-1,prev=-1,job=0,timer=0,making=0,duck=1,dt=0,bad=false,seen=-1,still=0;const made=[];
  const fade=f=>{if(!now)return;const{s,g}=now;now=null;try{const t=s.context.currentTime;s.onended=null;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(0,t+f);s.stop(t+f+.05)}catch{}},stop=f=>{job++;making=0;clearTimeout(timer);timer=0;fade(f)};
  const song=async i=>{if(!made[i]){const y=await Promise.race([render(i,0,LEAD[Math.floor(Math.random()*LEAD.length)]),new Promise((_,n)=>setTimeout(n,12000,Error('slow')))]),b=new AudioBuffer({length:y.length,numberOfChannels:1,sampleRate:SR});b.getChannelData(0).set(y);made[i]=b}return made[i]};
  async function play(){if(!FX.ctx()||!on||document.hidden)return;const j=++job,ng=now?.i??last;making=j;let i;do i=Math.floor(Math.random()*SONGS.length);while(i===ng||i===prev);
    try{let b;try{b=await song(i)}catch{i=made.findIndex((x,k)=>x&&k!==ng);if(i<0)i=made.findIndex(x=>x);b=made[i]} // 作れない時は、もう作ってある曲にする
      if(j!==job||!on||document.hidden||!b)return;const ac=FX.ctx(),s=ac.createBufferSource(),g=ac.createGain(),t=ac.currentTime;s.buffer=b;s.loop=true;s.playbackRate.value=2**(KEYS[Math.floor(Math.random()*KEYS.length)]/12);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(VOL*duck,t+.8);s.connect(g).connect(ac.destination);s.start(t);
      fade(.5);now={s,g,i};if(i!==last)prev=last;last=i;s.onended=()=>{if(now?.s===s)now=null}}catch{}finally{if(making===j)making=0}}
  function next(w=300){if(!want||!on)return;clearTimeout(timer);timer=setTimeout(()=>{timer=0;play()},w)}
  // 音は、画面に さわってからでないと 鳴らせない（iPadの きまり）。さわった時に 動き出す。止まっていたら、さわった時に 音の出口から 作り直す
  const wake=()=>{want=true;if(!on||document.hidden)return;if(bad){bad=false;still=0;stop(0);FX.renew()}if(FX.ctx()&&!now&&!timer&&!making)next(0)};
  // 見はり。音の時計が 進んでいなければ、止まっている
  setInterval(()=>{if(!on||!want||document.hidden)return;const ac=FX.ctx();if(!ac)return;const t=ac.currentTime;still=t===seen?still+1:0;seen=t;bad=still>=2;if(!bad&&!now&&!timer&&!making)next(0)},1500);
  for(const e of['pointerup','touchend','click'])addEventListener(e,wake,{capture:true,passive:true});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){stop(.05);bad=want}});addEventListener('pagehide',()=>{stop(.05);bad=want});
  const vol=()=>{if(!now)return;try{const t=now.s.context.currentTime,g=now.g.gain;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(VOL*duck,t+.25)}catch{}};
  return{next,render,SONGS,get now(){return now?.i??-1},sound(x){on=x;if(!x)stop(.08);else if(want&&!now)next(0)},
    quiet(ms){clearTimeout(dt);duck=ms?.3:1;vol();if(ms)dt=setTimeout(()=>{duck=1;vol()},ms)}}})(); // 読み上げの 終わりの合図が 来なくても、時間で もどす

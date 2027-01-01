/* 算数。1年生の総復習（1年生で一般に習う範囲で作った物）。
   答えは全部、問題の数から計算して出す。b が付く物は「もうすこし」の後に会う、数を変えた 1問 */
self.SANSU=(()=>{
  const P='#f78fb0',Y='#ffc94d',G='#8fd6c2',L='#8fb4f0',I='#4a2338',R='#e0527f',N=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const svg=(g,w=220,h=120)=>`<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${g}</svg>`,T=(x,y,t,s=12,c=I)=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="700" text-anchor="middle" fill="${c}">${t}</text>`;
  const dot=(x,y,c,o='')=>`<g ${o}><circle cx="${x}" cy="${y}" r="8" fill="${c}"/><circle cx="${x-3}" cy="${y-3}" r="2.4" fill="#fff"/></g>`;
  const pos=(i,x0,y0)=>[x0+12+(i%5)*20,y0+12+Math.floor(i/5)*20],frame=(x,y)=>`<rect x="${x}" y="${y}" width="104" height="44" rx="8" fill="#fff" stroke="${I}" stroke-width="2"/>${N(4,i=>`<path d="M${x+22+i*20} ${y}v44" stroke="#eadac4"/>`)}<path d="M${x} ${y+22}h104" stroke="#eadac4"/>`;
  const gone=(x,y)=>`<g opacity=".28">${dot(x,y,'#bbb')}</g><path d="M${x-6} ${y-6}l12 12M${x+6} ${y-6}l-12 12" stroke="${R}" stroke-width="3" stroke-linecap="round" class="pop"/>`;
  const NZ=(key,q,a,f)=>Object.assign([q,a,f],{key});
  /* たしざん：10の へやを いっぱいにする */
  const add=(a,b)=>{const n=10-a,r=b-n;return NZ('m-tasu','10の へやを、いっぱいに できる？',`${a}は、あと ${n}で 10。${b}を ${n}と ${r}に わけて あげよう。10と ${r}で ${a+b}！`,s=>svg(frame(4,30)+frame(114,30)+N(a,i=>dot(...pos(i,4,30),P))+(s?N(n,i=>dot(...pos(a+i,4,30),Y,'class="pop"'))+N(r,i=>dot(...pos(i,114,30),Y)):N(b,i=>dot(...pos(i,114,30),Y)))+(s?T(56,98,'10',20,R)+T(111,98,'と',13)+T(166,98,r,20,'#c98f2b'):T(56,98,a,20,R)+T(111,98,'＋',16)+T(166,98,b,20,'#c98f2b'))))};
  /* ひきざん：10から 先に とる */
  const sub=(a,b)=>{const r=a-10,k=10-b;return NZ('m-hiku',`${r}からは ${b}を とれない。どうする？`,`10の へやから ${b}を とると ${k}。のこっていた ${r}と あわせて ${a-b}！`,s=>svg(frame(4,30)+frame(114,30)+N(10,i=>s&&i<b?gone(...pos(i,4,30)):dot(...pos(i,4,30),P))+N(r,i=>dot(...pos(i,114,30),Y))+(s?T(56,98,k,20,R)+T(111,98,'と',13)+T(166,98,r,20,'#c98f2b'):T(56,98,'10',20,R)+T(111,98,'と',13)+T(166,98,r,20,'#c98f2b'))))};
  /* 10の ぼうと、1の つぶ */
  const ju=(t,o,x=0,c=P,c2=Y,k='')=>N(t,i=>`<g ${k}><rect x="${x+4+i*13}" y="20" width="10" height="66" rx="4" fill="${c}"/>${N(9,j=>`<path d="M${x+4+i*13} ${26.6+j*6.6}h10" stroke="#fff" stroke-width="1"/>`)}</g>`)+N(o,i=>`<rect x="${x+10+t*13+(i%2)*12}" y="${78-Math.floor(i/2)*12}" width="10" height="9" rx="3" fill="${c2}" ${k}/>`);
  const kazu=(t,o)=>NZ('m-100',`${t}${o}の「${t}」って、なんの ${t}？`,`10の ぼうが ${t}ほんで ${t}0。1の つぶが ${o}こ。だから ${t}0と ${o}で ${t}${o}！`,s=>svg(ju(t,o,20)+(s?T(20+t*6.5,108,t+'0',17,R)+T(34+t*13,108,o,17,'#c98f2b'):T(100,110,`${t}${o}`,18))));
  const juu=(a,b,sg)=>{const A=a/10,B=b/10,r=sg>0?a+b:a-b;return NZ('m-nanju','10の ぼうで かんがえると…？',sg>0?`10の ぼうが ${A}ほんと ${B}ほんで、${A+B}ほん。だから ${r}！`:`10の ぼう ${A}ほんから、${B}ほん とると ${A-B}ほん。だから ${r}！`,s=>svg(sg>0?ju(A,0,10)+ju(B,0,s?10+A*13:120,Y)+T(100,110,s?r:`${a}＋${b}`,18,s?R:I):ju(s?A-B:A,0,30)+(s?`<g opacity=".25">${ju(B,0,30+(A-B)*13,'#999')}</g>`:'')+T(110,110,s?r:`${a}－${b}`,18,s?R:I)))};
  const ichi=(a,b,sg)=>{const t=Math.floor(a/10),o=a%10,r=a+sg*b;return NZ('m-ichi',`うごくのは、10の ぼう？ 1の つぶ？`,`1の つぶだけ！${o}${sg>0?'と':'から'} ${b}${sg>0?' で':'を とって'} ${o+sg*b}。${t}0は そのままで、${r}！`,s=>svg(ju(t,s?o+sg*b:o,50)+T(110,110,s?r:`${a}${sg>0?'＋':'－'}${b}`,18,s?R:I)))};
  /* 3つの かず：まえから じゅんばんに */
  const mitsu=(a,s1,b,s2,c)=>{const m=a+s1*b,r=m+s2*c,g=x=>x>0?'＋':'－';return NZ('m-3tsu','3つも ある！どこから やる？',`まえから じゅんばん！${a}${g(s1)}${b}で ${m}。${m}${g(s2)}${c}で ${r}。${m===10?'さきに 10が できると、らくだね。':''}`,s=>{const xy=i=>[14+(i%10)*20,18+Math.floor(i/10)*20],top=s1>0?a+b+(s2>0?c:0):a,left=r;return svg(N(s?top:a,i=>i>=left&&s?gone(...xy(i)):dot(...xy(i),i<a?P:i<a+b&&s1>0?Y:L))+(s?`<g class="pop">${T(110,72,`${a}${g(s1)}${b}＝${m}`,17,R)}</g>`+T(110,104,`${m}${g(s2)}${c}＝${r}`,17,'#3b6fb0'):T(110,84,`${a}${g(s1)}${b}${g(s2)}${c}`,20)))})};
  /* かずの ならび */
  const narabi=(from,step,hole,a)=>NZ('m-narabi','いくつずつ、ふえて いる？',`${step}ずつ ふえて いるよ。だから □は ${a}！`,s=>svg(`<path d="M8 60H212" stroke="${I}" stroke-width="3"/>`+N(4,i=>`<path d="M${30+i*53} 52v16" stroke="${I}" stroke-width="3"/>`+T(30+i*53,90,i===hole?(s?a:'□'):from+i*step,17,i===hole?R:I)+(s&&i<3?`<path d="M${34+i*53} 46q22-26 45 0" fill="none" stroke="${Y}" stroke-width="4" class="pop"/>`+T(56+i*53,26,'＋'+step,12,'#c98f2b'):''))));
  const hitotsu=(a,d)=>NZ('m-tonari','かずの みちで、となりを みると…？',`${a}の ${d<0?'ひとつ まえ':'ひとつ あと'}が ${a+d}。ちいさいは まえ、おおきいは あと！`,s=>svg(`<path d="M8 60H212" stroke="${I}" stroke-width="3"/>`+N(3,i=>{const v=a-1+i;return`<path d="M${40+i*70} 52v16" stroke="${I}" stroke-width="3"/>`+(s||i===1?T(40+i*70,92,v,18,v===a+d?R:I):T(40+i*70,92,'？',18,'#b9a3ab'))})+(s?`<path d="M110 44q${35*d}-30 ${70*d} 0" fill="none" stroke="${R}" stroke-width="5" stroke-linecap="round" class="pop"/>`:'')));
  const ookii=(a,b)=>NZ('m-dai','どこから くらべる？',`まず 10の ぼうの かず！${Math.floor(a/10)}ほんと ${Math.floor(b/10)}ほん。だから ${Math.max(a,b)}の ほうが おおきい。`,s=>svg(ju(Math.floor(a/10),a%10,0)+ju(Math.floor(b/10),b%10,136,L,G)+T(56,110,a,18,s&&a>b?R:I)+T(196,110,b,18,s&&b>a?R:I),276,120));
  /* とけい。みじかい はりは「なんじ」、ながい はりは「なんぷん」 */
  const clock=(h,m,hi)=>{const p=(a,r)=>[60+Math.sin(a*Math.PI/180)*r,60-Math.cos(a*Math.PI/180)*r],H=p((h%12)*30+m/2,28),M=p(m*6,43);return`<circle cx="60" cy="60" r="56" fill="#fff" stroke="#a3234f" stroke-width="5"/>${N(60,i=>{const a=p(i*6,i%5?51:48),b=p(i*6,53);return`<path d="M${a.map(v=>v.toFixed(1))}L${b.map(v=>v.toFixed(1))}" stroke="${hi&&i<=m&&i?R:I}" stroke-width="${i%5?1:2.4}"/>`})}${N(12,i=>{const q=p((i+1)*30,39);return T(q[0].toFixed(1),(q[1]+4).toFixed(1),i+1,11)})}<path d="M60 60L${H.map(v=>v.toFixed(1))}" stroke="${hi?'#3b6fb0':I}" stroke-width="6" stroke-linecap="round"/><path d="M60 60L${M.map(v=>v.toFixed(1))}" stroke="${hi?R:I}" stroke-width="3.4" stroke-linecap="round"/><circle cx="60" cy="60" r="4" fill="${I}"/>`};
  const toki=(h,m)=>{const t=m===0?'':m===30?'はん':m+'ふん',pun=m?`${m}${[1,3,4,6,8,0].includes(m%10)?'ぷん':'ふん'}`:'';return{t:m===30?`${h}じはん`:m?`${h}じ ${pun}`:`${h}じ`,z:NZ('m-tokei','みじかい はりと、ながい はり。どっちから よむ？',m===0?`みじかい はりが ぴったり ${h}。ながい はりは 12。だから ${h}じ！`:`みじかい はりは、${h}を すぎた ところ。だから ${h}じ。ながい はりは ${m/5}の ところ。5、10…と かぞえて ${m}。${m===30?'30ぷんは「はん」とも いうよ。':''}`,s=>svg(clock(h,m,s),120,120))}};
  /* ぶんしょうだい */
  const men=(n,c,y,x0=14)=>N(n,i=>dot(x0+i*19,y,c));
  const awase=(a,b)=>NZ('m-awase','ふえる？ へる？',`「あわせて」だから たしざん。${a}と ${b}を がっちゃん！${a}＋${b}＝${a+b}`,s=>svg(s?N(a+b,i=>dot(20+(i%10)*20,40+Math.floor(i/10)*22,i<a?P:Y))+T(110,108,`${a}＋${b}＝${a+b}`,17,R):men(Math.min(a,11),P,30)+men(Math.min(b,11),Y,64)));
  const nokori=(a,b)=>NZ('m-nokori','ふえる？ へる？',`へるから ひきざん。${a}こから ${b}こ なくなると、${a}－${b}＝${a-b}`,s=>svg(N(a,i=>{const x=20+(i%10)*20,y=34+Math.floor(i/10)*24;return s&&i>=a-b?gone(x,y):dot(x,y,P)})+(s?T(110,108,`${a}－${b}＝${a-b}`,17,R):'')));
  const chigai=(a,b)=>NZ('m-chigai','2つを、ならべて くらべると…？',`1つずつ せんで つなぐと、はみだしたのが ${a-b}ひき。ちがいは ひきざん！${a}－${b}＝${a-b}`,s=>svg((s?N(b,i=>`<path d="M${14+i*17} 34V62" stroke="#c9b3bd" stroke-width="2"/>`)+`<rect x="${4+b*17}" y="14" width="${(a-b)*17+3}" height="26" rx="9" fill="#ffe08a" class="pop"/>`:'')+N(a,i=>dot(14+i*17,26,P))+N(b,i=>dot(14+i*17,70,L))+(s?T(110,108,`${a}－${b}＝${a-b}`,17,R):'')));
  const ooi=(a,b)=>NZ('m-ooi','おおいのは、どっち？',`${a}と おなじだけ ならべて、あと ${b}こ。だから たしざん！${a}＋${b}＝${a+b}`,s=>svg(N(a,i=>dot(14+i*17,26,P))+N(a,i=>dot(14+i*17,70,L))+(s?N(b,i=>dot(14+(a+i)*17,70,Y,'class="pop"'))+T(110,108,`${a}＋${b}＝${a+b}`,17,R):'')));
  const banme=(a,b)=>NZ('m-banme','「4ばんめ」と「4にん」は ちがう？'.replace(/4/g,a),`まえから ${a}ばんめ までに、じぶんも いれて ${a}にん。うしろに ${b}にん。${a}＋${b}＝${a+b}`,s=>svg(T(18,16,'まえ',12,R)+N(a+b,i=>`<g transform="translate(${18+i*21},50)"><circle cy="-14" r="7" fill="#ffd9c2"/><path d="M-8 16Q-8-6 0-6Q8-6 8 16Z" fill="${i===a-1?R:s?i<a?P:L:'#d8c9d0'}"/></g>`)+(s?T(18+(a-1)*10.5,92,a+'にん',13,R)+T(18+(a+(b-1)/2)*21,92,b+'にん',13,'#3b6fb0'):T(18+(a-1)*21,92,'↑'+a+'ばんめ',11,R))));
  const Qs=[],K={};const put=(id,q,a,o)=>{const x={id,t:'m',q,a:String(a),...o};Qs.push(x);K[id]=x;return x};
  let n=0;const two=(mk,A,B,o={})=>{n++;const a=mk(...A),b=mk(...B);put('m'+n,a.q,a.a,{...a,...o,alt:'m'+n+'b'});put('m'+n+'b',b.q,b.a,{...b,...o,base:'m'+n})};
  const sh=(e,a,z,p)=>({q:`<b class="shiki">${e}</b>`,y:e.replace('＋','たす').replace('－','ひく').replace('＋','たす').replace('－','ひく'),a,naze:z,p});
  const tasu=(a,b)=>sh(`${a}＋${b}`,a+b,add(a,b)),hiku=(a,b)=>sh(`${a}－${b}`,a-b,sub(a,b)),j=(a,b,s)=>sh(`${a}${s>0?'＋':'－'}${b}`,a+s*b,juu(a,b,s)),i1=(a,b,s)=>sh(`${a}${s>0?'＋':'－'}${b}`,a+s*b,ichi(a,b,s)),m3=(a,s1,b,s2,c)=>sh(`${a}${s1>0?'＋':'－'}${b}${s2>0?'＋':'－'}${c}`,a+s1*b+s2*c,mitsu(a,s1,b,s2,c));
  const bun=(t,a,w,sk,z)=>({q:`<span class="bun">${t}</span>`,y:t.replace(/<br>/g,' '),a,w:`${w}　<small>しき　${sk}＝${a}</small>`,naze:z,p:'たんいも かいたかな？'});
  two(tasu,[9,4],[9,6]);
  two(hiku,[13,9],[14,9]);
  two((t,o)=>({q:`<span class="bun">10が ${t}こと、<br>1が ${o}こで いくつ？</span>`,y:`じゅうが ${t}こと、いちが ${o}こで いくつ？`,a:t*10+o,naze:kazu(t,o)}),[3,4],[5,2]);
  const tk=(h,m)=>{const x=toki(h,m);return{q:`<span class="bun">なんじ なんぷん？</span>${svg(clock(h,m),120,120).replace('<svg','<svg class="fig"')}`.replace('なんじ なんぷん？',m?'なんじ なんぷん？':'なんじ？'),y:'とけいを よもう',a:x.t,naze:x.z,p:m===30?`「${h}じ 30ぷん」でも まる！`:''}};
  two(tk,[3,0],[8,0]);
  two((a,b)=>bun(`あかい はなが ${a}ほん、<br>しろい はなが ${b}ほん。<br>あわせて なんぼん？`,a+b,({0:'ぽん',1:'ぽん',3:'ぼん',6:'ぽん',8:'ぽん'})[(a+b)%10]||'ほん',`${a}＋${b}`,awase(a,b)),[6,7],[8,4]);
  two(tasu,[8,5],[8,7]);
  two(hiku,[12,8],[16,8]);
  two(m3,[3,1,7,1,2],[6,1,4,1,5]);
  two((f,s,h)=>({q:`<span class="bun">□に はいる かずは？<br>${[0,1,2,3].map(i=>i===h?'□':f+i*s).join('、')}</span>`,y:'しかくに はいる かずは？',a:f+h*s,naze:narabi(f,s,h,f+h*s)}),[68,1,2],[40,10,2]);
  two((a,b)=>bun(`みかんが ${a}こ あります。<br>${b}こ たべると、<br>のこりは なんこ？`,a-b,'こ',`${a}－${b}`,nokori(a,b)),[14,6],[13,7]);
  two(j,[30,40,1],[20,50,1]);
  two(tk,[7,30],[10,30]);
  two(tasu,[7,6],[7,5]);
  two(hiku,[15,7],[13,6]);
  two((a,d)=>({q:`<span class="bun">${a}より 1 ${d<0?'ちいさい':'おおきい'} かずは？</span>`,y:`${a}より いち ${d<0?'ちいさい':'おおきい'} かずは？`,a:a+d,naze:hitotsu(a,d)}),[100,-1],[80,-1]);
  two((a,b)=>bun(`いぬが ${a}ひき、<br>ねこが ${b}ひき います。<br>ちがいは なんびき？`,a-b,({1:'ぴき',3:'びき',6:'ぴき',8:'ぴき'})[a-b]||'ひき',`${a}－${b}`,chigai(a,b)),[12,7],[11,7]);
  two(m3,[12,-1,2,-1,5],[15,-1,5,-1,3]);
  two(j,[60,20,-1],[80,50,-1]);
  two(tk,[10,25],[4,40]);
  two((a,b)=>({q:`<span class="bun">どっちが おおきい？<br>${a} と ${b}</span>`,y:`どっちが おおきい？ ${a} と ${b}`,a:Math.max(a,b),naze:ookii(a,b)}),[58,85],[74,47]);
  two((a,b)=>bun(`たまいれを しました。<br>あかは ${a}こ。しろは、<br>あかより ${b}こ おおい。<br>しろは なんこ？`,a+b,'こ',`${a}＋${b}`,ooi(a,b)),[7,4],[8,3]);
  two(tasu,[6,8],[5,8]);
  two(hiku,[11,6],[12,5]);
  two(i1,[25,3,1],[32,6,1]);
  two((a,b)=>bun(`まえから ${a}ばんめに います。<br>うしろに ${b}にん います。<br>みんなで なんにん？`,a+b,'にん',`${a}＋${b}`,banme(a,b)),[4,3],[5,4]);
  two(m3,[8,1,2,-1,4],[7,1,3,-1,5]);
  two(i1,[47,5,-1],[68,4,-1]);
  two((t,o)=>({q:`<span class="bun">${t}0と ${o}で いくつ？</span>`,y:`${t}0と ${o}で いくつ？`,a:t*10+o,naze:kazu(t,o)}),[7,6],[9,1]);
  return{Q:Qs.filter(q=>!q.base),B:Qs.filter(q=>q.base),clock}})();

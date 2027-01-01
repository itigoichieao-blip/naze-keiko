/* 進め方。ホームは無い。開いたら、前の つづきの 1問が すぐ出る。記録は この端末の中だけ */
{
const $=i=>document.getElementById(i),KEY='ema-keiko:v1',esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pad2=n=>String(n).padStart(2,'0'),dayOf=(d=new Date())=>`${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())}`,after=n=>{const d=new Date();d.setDate(d.getDate()+n);return dayOf(d)};
let soon=[],cnt=0;
let S={v:1,q:{},naze:{},p:0,tomo:[],te:true,snd:true,cur:null,day:'',got:{},test:null,hold:null,soon:[],cnt:0,ink:null};
try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(o&&o.v===1)S={...S,...o}}catch{}
const save=()=>{S.soon=soon;S.cnt=cnt;try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const M=self.SANSU?.Q||[],ALL=[...Q,...M],byId=Object.fromEntries([...ALL,...(self.SANSU?.B||[])].map(q=>[q.id,q])),rec=id=>S.q[id]||(S.q[id]={s:0,m:0,d:'',due:''});
const ORDER=NAKAMA.flatMap(([name,ns])=>ns.map(n=>({id:IDP+n,name}))),nameOf=Object.fromEntries(ORDER.map(o=>[o.id,o.name])),isK=c=>!!STROKES[c]&&!/[ぁ-ん]/.test(c);
let hard=0,late=[],lateN=0;
/* その日に はじめて来たら、ひかりが 3つ。休んでも へらない */
soon=Array.isArray(S.soon)?S.soon:[];cnt=S.cnt||0;
let today=dayOf();function newDay(){today=dayOf();if(S.day!==today){soon=[];lateN=0;loadLate();const first=!S.day;S.day=today;S.got={};if(!first)S.p+=3;save()}}
newDay();
/* 音と声の オン・オフ。上の おんぷの ボタンと、おうちの ひとへ の 両方から */
function oto(x){S.snd=x;FX.sound(x);const b=$('oto');b.setAttribute('aria-pressed',x);b.setAttribute('aria-label',x?'おと：あり':'おと：なし')}oto(S.snd);

/* ---- つぎに出す 1問を えらぶ ---- */
function loadLate(){late=ALL.filter(q=>{const r=S.q[q.id];return r&&r.due&&r.due<=today}).sort((a,b)=>S.q[a.id].due<S.q[b.id].due?-1:1).map(q=>({id:q.id,c:S.q[q.id].c||null,f:'late'}))}loadLate();
const unseen=()=>ORDER.find(o=>!S.q[o.id]?.s),unM=skip=>M.find(q=>!S.q[q.id]?.s&&q.id!==skip),fits=id=>!S.only||byId[id]?.t===S.only;
function choose(n,skip){ // n＝何問目か。えらぶだけで、まだ何も変えない
  const ng=x=>x.id===skip;
  if(hard>=2){const ok=ALL.filter(q=>q.id!==skip&&fits(q.id)&&S.q[q.id]?.s===1&&!S.q[q.id].m);if(ok.length)return{id:ok[(n*7)%ok.length].id,f:'ok'}}
  const a=soon.find(x=>x.at<=n&&!ng(x)&&fits(x.id));if(a)return a;
  if(lateN<4&&late.length&&n%2===1){const l=late.find(x=>!ng(x)&&fits(x.id));if(l)return l}
  const m=unM(skip),k=unseen();
  if(S.only==='m'&&M.length){if(m&&!ng(m))return{id:m.id}}
  else{if(m&&n%5===0&&S.only!=='k'&&!ng(m))return{id:m.id};
    if(k){const at=ORDER.indexOf(k),x=ORDER.slice(at).find(o=>!S.q[o.id]?.s&&!ng(o));if(x)return{id:x.id}}
    if(m&&S.only!=='k'&&!ng(m))return{id:m.id}}
  if(late.length){const l=late.find(x=>!ng(x)&&fits(x.id));if(l)return l}
  const pool=(S.only==='m'&&M.length?M:S.only==='k'?Q:ALL).filter(q=>!ng(q)).sort((a,b)=>(S.q[a.id]?.d||'')<(S.q[b.id]?.d||'')?-1:1),old=pool.slice(0,12);return{id:old[(n*5)%old.length].id,f:'mata'}}
function take(x){soon=soon.filter(y=>y!==x);if(late.includes(x)){late=late.filter(y=>y!==x);lateN++}hard=x.f==='ok'?0:hard}

/* ---- 1問 ---- */
let cur=null,q=null,cells=[],at=0,inks={},step='kaku',focus=0,tips={},pad,busy=false,train=null,next=null;
const senHtml=s=>esc(s).replace(/\[([^\]]+)\]/g,'<u>$1</u>').replace(/\{([^}]+)\}/g,'<u class="w">$1</u>'),plain=s=>s.replace(/[[\]{}]/g,'');
const cellsOf=a=>{const r=[];let p=false;for(const c of a){if(c==='(')p=true;else if(c===')')p=false;else r.push({c,p})}return r};
const betsu=()=>cur?.f==='soon'&&cur.c&&BETSU[cur.c]&&q.t==='k';
const say=(w,t,m='n')=>{$('who').innerHTML=w<0?'':STARS.TEAM[w][1]();$('who').querySelector('.hate')?.setAttribute('data-m',m);$('say').innerHTML=t};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const B=(t,cls,f,o={})=>{const b=document.createElement('button');b.textContent=t;b.className=cls||'';b.onclick=f;if(o.id)b.id=o.id;if(o.off)b.disabled=true;return b};
const btns=(...b)=>$('btn').replaceChildren(...b.filter(Boolean));
const ruby=x=>x?x.t==='m'?'さんすう':`「${plain((x.q.match(/[[{][^\]}]+[\]}]/)||[x.q])[0])}」`:'';

/* ---- まえ・つぎ。通った順に もどれる。その前は、番号の順に もどる。見るだけでは、記録は変わらない ---- */
let hi=(Array.isArray(S.hi)?S.hi:[]).filter(x=>byId[x?.id]),hp=Math.min(Math.max(S.hp|0,0),Math.max(hi.length-1,0));const kaki={},kk=x=>x.id+'|'+(x.f==='soon'&&x.c||'');
const tonari=d=>{const l=q.t==='m'?M:ORDER,i=l.findIndex(x=>x.id===(q.base||q.id));return i<0?null:l[i+d]||null};
function put(x){const e={id:x.id,f:x.f||'',c:x.c||null},a=hi[hp],n=hi.length-1;if(!(a&&a.id===e.id&&a.f===e.f)){if(hi[n]?.id===e.id)hi[n]=e;else hi.push(e);if(hi.length>80)hi.shift();hp=hi.length-1}S.hi=hi;S.hp=hp}
const saigo=()=>{const l=hi[hi.length-1];return hp<hi.length-1&&l.id!==q?.id?l:null}; // もどって やった あとは、さいごに 見ていた 問題へ
function iki(){const T=S.test;$('mae').disabled=T?T.i<1:!hp&&!tonari(-1);$('saki').disabled=T?T.i>=Q.length-1:hp>=hi.length-1&&!tonari(1)}
function move(d){if(busy||!q)return;const T=S.test;
  if(T){if(!Q[T.i+d])return;if(T.f==='mite'){testCheck(d);return}stash();if(S.te)T.ink[q.id]=Object.fromEntries(Object.entries(inks).map(([i,k])=>[i,thin(k)]));T.i+=d;save();const id=Q[T.i].id,k=T.ink[id];if(k)inks=k;show({id},!!k);return}
  stash();if(S.te&&Object.values(inks).some(k=>k?.length))kaki[kk(cur)]=inks;
  if(d<0){if(hp)hp--;else{const p=tonari(-1);if(!p)return;hi.unshift({id:p.id,f:'',c:null})}}
  else if(hp<hi.length-1)hp++;else{const n=tonari(1);if(!n)return;hi.push({id:n.id,f:'',c:null});hp++}
  const x=hi[hp],k=kaki[kk(x)];if(k)inks=k;next=null;show(x,!!k)}

function show(x,keep){cur={id:x.id,f:x.f||'',c:x.c||null};q=byId[x.id];if(!q){go();return}S.cur=cur;if(!S.test)put(cur);save();BGM.next();
  cells=betsu()?[{c:cur.c,p:false}]:q.t==='m'?[{c:q.a,p:false,m:1}]:cellsOf(q.a);if(!keep)inks={};tips={};train=null;at=cells.findIndex(c=>!c.p);focus=at;if(keep){const e=cells.findIndex((c,i)=>!c.p&&!inks[i]?.length);if(e>=0)at=e}busy=false;
  $('sen').innerHTML=q.t==='m'?q.q:senHtml(betsu()?BETSU[cur.c][0]:q.q);$('card').classList.remove('out');$('card').style.animation='none';void $('card').offsetWidth;$('card').style.animation='';
  $('now').textContent=S.test?`ほんばん ${S.test.i+1}ばんめ`:q.t==='m'?'さんすう':nameOf[q.id]||'';kaku();face();iki()}
function masu(){const m=$('masu');m.classList.toggle('one',cells.length<2);m.replaceChildren(...cells.map((c,i)=>{
  if(c.p){const s=document.createElement('span');s.textContent=c.c;return s}
  const b=document.createElement('button');b.setAttribute('aria-label',`${i+1}つめの マス`);if(step==='kurabe')b.textContent=c.c;else if(inks[i]?.length)b.innerHTML=inkSvg(inks[i]);if((step==='kurabe'||train?focus:at)===i)b.className='on';
  b.onclick=()=>{if(busy)return;if(step==='kurabe'){focus=i;kurabe(S.peek)}else if(!train){stash();at=i;kaku()}};return b}))}
const inkSvg=(k,c='#33222b',w=5)=>`<svg viewBox="0 0 109 109" aria-hidden="true">${k.map(s=>`<path d="M${s.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')}${s.length<2?'l.1 0':''}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</svg>`;
const thin=k=>k.map(s=>s.filter((_,j)=>j%2===0||j===s.length-1)),stash=()=>{if(S.te&&!train&&step==='kaku'){inks[at]=pad.ink;S.ink={id:q.id,f:cur.f,k:Object.fromEntries(Object.entries(inks).map(([i,k])=>[i,thin(k)]))};save()}};
function mode(){const d=document.createElement('div');d.className='seg';[['ここに かく',true],['かみに かく',false]].forEach(([t,v])=>{const b=B(t,'',()=>{stash();S.te=v;save();kaku()});b.setAttribute('aria-pressed',S.te===v);d.append(b)});return d}

function kaku(){step='kaku';$('card').dataset.step=step;$('card').classList.toggle('wide',q.t==='m');masu();$('kurabe').hidden=true;$('pad').hidden=!S.te;$('paper').hidden=S.te;
  const last=cells.every((c,i)=>c.p||i<=at||inks[i]?.length),test=S.test&&S.test.f==='kaku';
  const first=q.t==='k'&&(!Object.keys(S.q).length||!S.q[Q[0].id]?.s&&q.id===Q[0].id);
  if(S.te){pad.set(inks[at]||[]);$('padSay').textContent=q.t==='m'?'ここで けいさんして、こたえも かこう':'';
    const end=()=>{if(!pad.ink.length&&!test){say(1,'1かい、かいて みよう！\nわからない ときは「みせて」で いいよ。');return}stash();if(!last){at=cells.findIndex((c,i)=>i>at&&!c.p);kaku()}else test?testNext():judgeAll()};
    btns(B('1ぽん もどす','s',()=>pad.undo()),B('けす','s',()=>pad.clear()),B(last?(test?'つぎの もんだい':'できた！'):'つぎの じ','go',end,{id:'done'}))
    if(!test)$('btn').prepend(B('みせて','s',()=>{stash();kurabe(true)}))}
  else{$('paper').innerHTML=`${STARS.face(S.p,'joy')}<p>かみに、おおきく かいて みよう！</p>`;
    btns(test?B('つぎの もんだい','go',testNext):B('かいたよ！ こたえあわせ','go',()=>judgeAll()))}
  $('peek').replaceChildren(mode());
  if(first)say(0,'いらっしゃい！エマの おけいこだよ。\nせんの ところを、かんじで かいてね。');
  else if(at>0&&S.te&&cells.length>1&&!last||at>cells.findIndex(c=>!c.p))say(-1,'');
  else if(cur.f==='soon')say(0,q.t==='m'?'さっきの かんがえかた、つかえるかな？':pick(['また あえたね！こんどは べつの ことばだよ。','さっきの じが、べつの ところに いるよ。']),'joy');
  else if(cur.f==='late')say(2,`このまえ なかよく なりかけた ${q.t==='m'?'もんだい':'じ'}だよ。\nおぼえてるかな？`);
  else if(cur.f==='ok')say(1,'これは とくい だよね！');
  else if(test)say(2,pick(['ていねいに、ただしく、うつくしく。','ゆっくりで いいよ。','わからない ときは、かかないで つぎへ いって いいよ。']));
  else if(q.t==='m')say(-1,'');
  else say(...pick([[2,'ていねいに、ただしく、うつくしく。'],[1,'げんきに かいて みよう！'],[0,'どんな じ だったかな？'],[2,'ゆっくりで いいよ。'],[-1,''],[-1,'']]))}
function judgeAll(){tips={};if(S.te&&q.t==='k'){cells.forEach((c,i)=>{if(!c.p&&isK(c.c)&&inks[i]?.length)tips[i]=JUDGE.check(c.c,inks[i],STROKES[c.c],pad.pen)});
    const i=[...Object.keys(tips)].find(i=>tips[i].tip&&tips[i].sure)??[...Object.keys(tips)].find(i=>tips[i].tip)??cells.findIndex(c=>isK(c.c)&&!S.naze[c.c]&&!c.p);focus=+i;if(focus<0)focus=cells.findIndex(c=>!c.p)}else focus=cells.findIndex(c=>!c.p);
  if(q.t==='k'&&!S.te){const i=cells.findIndex(c=>isK(c.c)&&!S.naze[c.c]);if(i>=0)focus=i}
  earn('w:'+q.id);FX.play.hai();kurabe()}
const model=(c,hi=[],anim=true)=>{const s=STROKES[c];if(!s)return`<svg viewBox="0 0 109 109"><text x="54" y="84" font-size="84" text-anchor="middle" class="kj">${esc(c)}</text></svg>`;
  return`<svg viewBox="0 0 109 109" aria-hidden="true">${s.map((d,i)=>`<path d="${d}" pathLength="100" ${anim?`class="dr" style="animation-delay:${i*.32}s"`:''} fill="none" stroke="#33222b" stroke-width="5.4" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}${hi.map(n=>`<path class="pika" d="${s[n-1]}" fill="none" stroke="#e0527f" stroke-width="7.4" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</svg>`};
let over=false;
function kurabe(peeked){step='kurabe';$('card').dataset.step=step;$('pad').hidden=$('paper').hidden=true;const K=$('kurabe'),c=cells[focus].c,my=S.te&&inks[focus]?.length?inks[focus]:null;K.hidden=false;masu();over=false;
  if(q.t==='m'){K.className=my?'two san':'one san';const f=my?my.flat():[],x0=Math.min(...f.map(p=>p[0]))-8,y0=Math.min(...f.map(p=>p[1]))-8,vb=my?`${x0} ${y0} ${Math.max(40,Math.max(...f.map(p=>p[0]))+8-x0)} ${Math.max(40,Math.max(...f.map(p=>p[1]))+8-y0)}`:'';
    K.innerHTML=(my?`<figure><figcaption>きみの こたえ</figcaption><div class="sq">${inkSvg(my).replace('0 0 109 109',vb)}</div></figure>`:'')+`<figure><figcaption>こたえ</figcaption><div class="sq"><div><div class="wideans${/じ/.test(q.a)||q.a.length>4?' nagai':''}">${esc(q.a)}${q.w?`<small>${q.w.split('　')[0]}</small>`:''}</div>${q.w?`<p>${q.w.slice(q.w.indexOf('　')+1)}</p>`:''}</div></div></figure>`;
    say(pick([0,1,2]),`<b>${q.p||'おなじ かずに なったかな？'}</b>`,'joy')}
  else{const t=tips[focus],ok=q.a.replace(/[()]/g,''),okuri=!betsu()&&OKURI[ok],pt=POINT[c],hi=t?.tip?.at?.length?t.tip.at:t&&!t.tip?[]:(pt?.[0]||[]);
    K.className=my?'two':'one';K.innerHTML=(my?`<figure><figcaption>きみの じ</figcaption><button class="sq" id="mine" aria-label="おてほんを かさねて みる">${inkSvg(my)}</button></figure>`:'')+`<figure><figcaption>おてほん</figcaption><button class="sq" id="tehon" aria-label="かきじゅんを もういちど みる">${model(c,hi)}</button></figure>`;
    $('tehon').onclick=()=>{$('tehon').innerHTML=model(c,hi)};
    if(my)$('mine').onclick=()=>{over=!over;const T=(STROKES[c]||[]).map(JUDGE.trace);$('mine').innerHTML=over&&T.length?`<svg viewBox="0 0 109 109">${STROKES[c].map(d=>`<path d="${d}" fill="none" stroke="#ffb1c8" stroke-width="9" stroke-linecap="round"/>`).join('')}</svg>`.replace('</svg>',inkSvg(JUDGE.fit(my,T)).replace(/<\/?svg[^>]*>/g,'')+'</svg>'):inkSvg(my)};
    if(t?.tip)say(2,`<b>${t.good}</b>\n${t.tip.say}`);
    else if(t)say(1,`<b>${t.good}</b>${okuri?'\n'+okuri:''}`,'joy');
    else if(okuri&&!isK(c)||okuri&&!my)say(0,`<b>ここ みて！</b> ${okuri}`);
    else if(pt)say(0,`<b>ここ みて！</b> ${pt[1]}`);
    else say(0,'おなじ かたちに なったかな？')}
  next=S.test?null:saigo()||choose(cnt+1,q.id);
  const nz=q.t==='m'?q.naze:NAZE.D[c]||cells.some(x=>NAZE.D[x.c]),nc=q.t==='m'?null:NAZE.D[c]?c:cells.find(x=>NAZE.D[x.c])?.c;
  btns(nz?B(nc?`「${nc}」は なんで？？`:'なんで？？','naze',()=>naze(nc),{id:'naze'}):null,
    ...peeked===true&&!S.test?[B(q.t==='m'?'ずで かんがえる':'なぞって みる','go',()=>mou(),{id:'mou'})]:[B(cells.filter(x=>!x.p).length>1?`「${c}」を もうすこし`:'もうすこし','',()=>mou(),{id:'mou'}),B('まる！','go',()=>maru(),{id:'maru'})]);S.peek=peeked===true;
  $('peek').textContent=next?`つぎは…${ruby(byId[next.id])}`:''}

/* まる。じぶんで つける */
function maru(){if(busy)return;busy=true;const r=rec(q.id),was=r.m,old=r.ms;r.s=1;r.d=today;let tomo=null;
  if(cur.f!=='soon'&&was){if(old&&old<today){r.m=0;r.due='';tomo=r.c&&isK(r.c)?r.c:cells.find(c=>isK(c.c))?.c;if(tomo&&!S.tomo.includes(tomo))S.tomo.push(tomo);else tomo=null}else r.due=after(1)}
  else if(cur.f==='soon'&&!cur.z&&!soon.some(x=>x.id===q.id&&x.z))soon.push({id:q.id,c:cur.c,f:'mata',z:1,at:cnt+8});
  if(cur.f!=='ok'||true)hard=0;
  const up=earn('o:'+q.id);FX.play.maru();const h=document.createElement('div');h.className='hanko';h.innerHTML=hana;$('work').append(h);FX.kira($('work'),8);$('btn').inert=true;
  say(pick([0,1,2]),`<b>${pick(['すてき！','はなまる！','いいね！','きれいに かけたね！','その ちょうし！'])}</b>`,'joy');
  setTimeout(()=>{h.remove();$('btn').inert=false;if(tomo)nakama(tomo,()=>up?grow(go):go());else up?grow(go):go()},820)}
const hana=`<svg viewBox="-60 -60 120 120" opacity=".92">${Array.from({length:8},(_,i)=>`<path d="M-13-40Q0-62 13-40" transform="rotate(${i*45})" fill="none" stroke="#e0527f" stroke-width="5" stroke-linecap="round"/>`).join('')}<circle r="40" fill="none" stroke="#e0527f" stroke-width="5"/><path d="M0 0q8-8 14 2t-8 18-28-4 0-36 40 2" fill="none" stroke="#e0527f" stroke-width="5" stroke-linecap="round"/></svg>`;
function go(){if(S.test){testCheck(1);return}$('card').classList.add('out');delete kaki[kk(cur)];setTimeout(()=>{const l=saigo();if(l){const k=kaki[kk(l)];newDay();hp=hi.length-1;next=null;if(k)inks=k;show(l,!!k);rest();return}cnt++;newDay();const a=nameOf[q?.id],x=next&&byId[next.id]&&next.id!==q?.id?next:choose(cnt,q?.id);take(x);next=null;show(x);
  const b=nameOf[x.id];if(a&&b&&a!==b&&!x.f)say(0,`つぎは「${b}」の じだよ！`,'joy');rest()},FX.calm()?0:230)}

/* もうすこし。こつを1つ見て、なぞって、じぶんで 1かい かけて おわる */
function mou(){if(busy)return;const c=cells[focus].c,r=rec(q.base||q.id);if(!r.m||r.ms!==today){r.m=1;r.ms=today;r.c=isK(c)?c:null}r.due=after(1);r.d=today;if(!r.s)r.s=1;hard++;
  if(cur.f!=='soon'&&soon.length<4&&!soon.some(x=>x.id===(q.alt||q.id)))soon.push({id:q.alt||q.id,c:q.t==='k'&&isK(c)?c:null,f:'soon',at:cnt+3});save();
  if(q.t==='m'){const d=rec(q.id);d.s=1;d.d=today;busy=true;$('btn').inert=true;naze(null,up=>{$('btn').inert=false;const u=earn('r:'+q.id)||up;u?grow(go):go()});return}
  train={c,n:0};nazoru()}
function nazoru(){step='nazoru';$('card').dataset.step=step;$('kurabe').hidden=$('paper').hidden=true;$('pad').hidden=false;$('padSay').textContent='';const c=train.c,g=STROKES[c];pad.set([],train.n?null:g);masu();
  const p=POINT[c];train.n?say(1,'こんどは、みないで 1かい！'):say(2,`ゆっくり なぞって みよう。${p?'\n'+p[1]:''}`);
  btns(B('けす','s',()=>pad.clear()),B('できた！','go',()=>{if(!pad.ink.length){say(1,train.n?'おぼえてる ところだけでも いいよ。':'ピンクの せんの うえを、なぞってね。');return}if(!train.n){train.n=1;FX.play.hai();nazoru();return}
    inks[focus]=pad.ink;const t=isK(c)?JUDGE.check(c,pad.ink,g,pad.pen):null;train=null;tips={};const up=earn('r:'+q.id);step='kurabe';
    // 書き直せた 字を、お手本と ならべて 見せて、そのまま次へ
    const te=S.te;S.te=true;kurabe();S.te=te;say(1,`<b>${t&&!t.tip?t.good:'かけたね！さっきより なかよし。'}</b>`,'joy');FX.play.maru();FX.kira($('work'),8);
    btns(B('もう1かい かく','',()=>{train={c,n:0};nazoru()}),B('つぎへ','go',()=>{if(busy)return;busy=true;up?grow(go):go()}))},{id:'done'}));
  $('peek').textContent=''}

/* ---- ひかり（がんばった りょう）と そだつ ---- */
function earn(k,n=1){if(S.got[k])return false;const a=STARS.level(S.p);S.got[k]=1;S.p+=n;save();face();return STARS.level(S.p)>a}
let faceAt=-1;function face(){const l=STARS.level(S.p),a=STARS.AT[l],b=STARS.AT[l+1];if(faceAt!==l){$('meFace').innerHTML=STARS.face(S.p);$('butai').innerHTML=STARS.scene(S.p,'joy').replaceAll('"lg"','"lg2"').replaceAll('#lg)','#lg2)');faceAt=l}$('meBar').style.width=(b?Math.round((S.p-a)/(b-a)*100):100)+'%'}
function sheet(html,done,label='とじる'){$('body').innerHTML=html;$('sheet').hidden=false;$('close').textContent=label;$('sheetBox').scrollTop=0;$('sheetBox').focus({preventScroll:true});$('close').onclick=()=>{FX.hush();$('sheet').hidden=true;$('body').innerHTML='';done?.()};if(pad)pad.size()}
const shut=()=>$('close').onclick();
function grow(done){const l=STARS.level(S.p);FX.play.sodatsu();sheet(`<div class="grow">${STARS.scene(S.p,'joy')}<h2>${STARS.ST[l].n}</h2><p>${STARS.ST[l].say}</p><button class="big" id="ok">つぎへ</button></div>`,done);$('ok').onclick=shut;FX.kira($('body').firstChild,14)}
function nakama(c,done){FX.play.wow();sheet(`<div class="grow"><svg viewBox="0 0 400 260"><rect width="400" height="260" fill="#ffe9a8"/><path d="M200 130L60-40H340Z" fill="#fff" opacity=".6"/><ellipse cx="200" cy="226" rx="130" ry="22" fill="#fff"/><g transform="translate(124,54) scale(1.4)">${NAZE.ji(c)}</g>${STARS.flower(50,210,1.6,'#ff9dbb')}${STARS.flower(350,210,1.6,'#8fd6c2')}</svg><h2>「${c}」が なかまに なった！</h2><p>べつの ひにも、ちゃんと かけたね。ぶたいに いっしょに たつよ。</p><button class="big" id="ok">つぎへ</button></div>`,done);$('ok').onclick=shut;FX.kira($('body').firstChild,14)}

/* ---- なんで？？ ---- */
function naze(c,done){const D=q.t==='m'&&!c?q.naze:NAZE.D[c],key=c||q.naze.key;let s=0;
  const draw=()=>{const a=$('body');a.innerHTML=`<div class="nz"><h2>${esc(s?'そういう ことだったんだ！':D[0])}</h2><div class="e"><button id="nzGo" aria-label="えを さわる">${D[2](s)}</button></div><p>${s?esc(D[1]):''}</p>${s?`<div class="chips" id="nzMore"></div><button class="big" id="nzEnd">もどる</button>`:`<button class="big" id="nzOpen">ひらいて みる！</button>`}</div>`;
    const op=()=>{if(s){a.querySelector('.e button').innerHTML=D[2](1);return}s=1;FX.play.wow();draw();FX.kira(a.querySelector('.e'),12);earnN()};
    $('nzGo').onclick=op;if(s){const more=c?[...new Set(cells.map(x=>x.c).concat(q.t==='k'?[...q.a]:[]))].filter(x=>x!==c&&NAZE.D[x]):[];$('nzMore').replaceChildren(...more.map(x=>{const b=B(x,S.naze[x]?'':'mi',()=>naze(x,done));b.setAttribute('aria-label',`「${x}」は なんで`);return b}));$('nzEnd').onclick=shut}else $('nzOpen').onclick=op};
  const earnN=()=>{if(S.naze[key])return false;S.naze[key]=today;const a=STARS.level(S.p);S.p++;save();face();const up=STARS.level(S.p)>a;if(up)naze.up=1;return up};
  FX.open(()=>{sheet('',()=>{const up=naze.up;naze.up=0;done?done(up):up&&grow(()=>{})});draw()})}

/* ---- ほんばん：番号の じゅんに 49もん。さいごに まとめて 見くらべる ---- */
const pause=()=>{if(S.test){if(S.test.f==='kaku'&&S.te)S.test.ink[q.id]=Object.fromEntries(Object.entries(inks).map(([i,k])=>[i,thin(k)]));S.hold=S.test;S.test=null;save()}};
function testStart(f,keep){S.test=keep&&S.hold?S.hold:{f,i:0,ink:{}};S.hold=null;f=S.test.f;soon=[];save();shut();if(f==='kaku'){const id=Q[S.test.i].id,k=S.test.ink[id];if(k){inks=k;show({id},true)}else show({id})}else testCheck(0)}
function testNext(){if(busy)return;busy=true;const T=S.test;if(S.te)T.ink[q.id]=Object.fromEntries(Object.entries(inks).map(([i,k])=>[i,thin(k)]));T.i++;save();earn('w:'+q.id);if(T.i<Q.length){$('card').classList.add('out');setTimeout(()=>show({id:Q[T.i].id}),200)}else{T.f='mite';T.i=0;save();FX.open(()=>testCheck(0))}}
function testCheck(d){const T=S.test;T.i+=d;if(T.i>=Q.length){const no=Q.filter(x=>S.q[x.id]?.m).length;S.test=null;save();FX.play.sodatsu();sheet(`<div class="grow">${STARS.scene(S.p,'joy')}<h2>49もん、ぜんぶ やりきった！</h2><p>${no?'もうすぐ なかよしに なる じは、また あとで あおうね。':'エマも おおよろこび！'}</p><button class="big" id="ok">つぎへ</button></div>`,()=>go());$('ok').onclick=shut;return}
  save();const x=Q[T.i];cur={id:x.id,f:''};const te=S.te;show(cur);inks=T.ink[x.id]||{};S.te=!!Object.keys(inks).length;judgeAll();S.te=te}

/* ---- メニューの おく ---- */
function menu(){stashNow();sheet(`<h2>メニュー</h2><div class="menu"><button class="w" id="mBack">つづきを する</button><button id="mMe">エマの ぶたい</button><button id="mFind">みつけた ひみつ</button><button id="mMap">じの ちず</button><button id="mTest">${S.test?'ほんばんを おやすみ':'ほんばん'}</button>${M.length?'<button id="mOnly"></button>':''}<button id="mAd"${M.length?'':' class="w"'}>おうちの ひとへ</button></div>`);
  $('mBack').onclick=shut;$('mMe').onclick=stage;$('mFind').onclick=finds;$('mMap').onclick=map;$('mAd').onclick=adult;$('mTest').onclick=()=>{if(S.test){pause();shut();go()}else testMenu()};
  if(M.length){const L={'':'いま：まぜて やる',k:'いま：かんじ だけ',m:'いま：さんすう だけ'},b=$('mOnly'),d=()=>b.textContent=L[S.only||''];d();b.onclick=()=>{S.only=({'':'k',k:'m',m:''})[S.only||''];save();d();next=null}}}
const stashNow=()=>{stash()};
function stage(){sheet(`<div class="grow">${STARS.scene(S.p,'joy')}<h2>${STARS.ST[STARS.level(S.p)].n}</h2><p>かいたり、「なんで？？」を ひらいたり すると、エマが そだつよ。</p>${S.tomo.length?`<h3>なかまに なった じ</h3><p class="list">${S.tomo.join(' ')}</p>`:''}<button class="big" id="ok">つづきを する</button></div>`);$('ok').onclick=shut}
const MEI={'m-tasu':'10を つくる','m-hiku':'10から とる','m-100':'10の ぼう','m-nanju':'なんじゅう','m-ichi':'1の つぶ','m-3tsu':'3つの かず','m-narabi':'かずの ならび','m-tonari':'となりの かず','m-dai':'おおきい かず','m-tokei':'とけい','m-awase':'あわせて','m-nokori':'のこりは','m-chigai':'ちがいは','m-ooi':'おおい ほう','m-banme':'なんばんめ'};
function finds(){const mz=Object.fromEntries(M.map(x=>[x.naze.key,x.naze])),D0=c=>NAZE.D[c]||mz[c],k=Object.keys(S.naze).filter(D0);sheet(`<h2>みつけた ひみつ</h2><p>${k.length?'さわると、もういちど みられるよ。':'「なんで？？」を ひらくと、ここに あつまるよ。'}</p><div class="chips" id="fc"></div>`);$('fc').replaceChildren(...k.map(c=>B(NAZE.D[c]?c:(MEI[c]||'さんすう'),NAZE.D[c]?'':'ji',()=>{const D=D0(c);sheet(`<div class="nz"><h2>そういう ことだったんだ！</h2><div class="e">${D[2](1)}</div><p>${esc(D[1])}</p><button class="big" id="ok">もどる</button></div>`);$('ok').onclick=finds})))}
function map(){sheet(`<h2>じの ちず</h2><p>すきな もんだいに とべるよ。</p>${NAKAMA.map(([n,a],i)=>`<h3>${n}</h3><div class="map" id="mp${i}"></div>`).join('')}`);NAKAMA.forEach(([,a],i)=>$('mp'+i).replaceChildren(...a.map(n=>{const x=byId[IDP+n],b=document.createElement('button'),o=S.q[x.id]?.s;b.className=o?'o':'';b.innerHTML=`${o?x.a.replace(/[()]/g,''):'？'}<small>${plain((x.q.match(/[[{][^\]}]+[\]}]/))[0])}</small>`;b.onclick=()=>{pause();shut();show({id:x.id})};return b})))}
function testMenu(){sheet(`<h2>ほんばん</h2><p>49もん、とおして やってみよう。とちゅうで やめても、つづきから できるよ。</p>${S.hold?`<button class="big" id="t0">つづきから（${S.hold.i+1}ばんめ）</button>`:''}<button class="big" id="t1">1もんずつ かいて いく</button><button class="big" id="t2">プリントに かいた。こたえあわせ する</button>`);if(S.hold)$('t0').onclick=()=>testStart('',1);const sure=(b,f)=>{let n=!S.hold;$(b).onclick=()=>{if(n)testStart(f);else{n=true;$(b).textContent='まえの つづきは きえるよ。はじめから する？'}}};sure('t1','kaku');sure('t2','mite')}
function adult(){const no=Q.filter(x=>S.q[x.id]?.m),mno=M.filter(x=>S.q[x.id]?.m),yet=Q.filter(x=>!S.q[x.id]?.s),web=self===top&&/^http/.test(location.protocol),w=x=>x.a.replace(/[()]/g,'');
  sheet(`<div class="ad"><h2>おうちの人へ</h2>
  <h3>いま まだ書けない字</h3><p class="list">${no.length?no.map(w).join('、'):'ありません'}</p><p>まだ出ていない問題は${yet.length}問です。${yet.length&&yet.length<20?`（${yet.map(w).join('、')}）`:''}</p>
  <h3>算数で、もう少しの問題</h3><p>${mno.length?mno.map(x=>/とけい/.test(x.y)?`時計（${x.a}）`:x.y).join('、'):'ありません'}</p><p>算数は、1年生で一般に習う範囲から作った${M.length}問です。学校のテストの範囲とは、まだ合わせていません。</p>
  <h3>100点までの進め方（漢字）</h3><ol><li>はじめの2日で49問をひと回り（1日25問、4回に分けても大丈夫）</li><li>3日目からは、開くと「もう少し」の字が先に出ます。1日10分ほどです</li><li>テストの3日前に、紙のプリントで本番を1回。上の一覧に残った字だけを見ます</li><li>前の日は、プリントをもう1回。できた字を一緒に喜んで終わりです</li></ol>
  ${web?'<p><a href="prints/kanji.pdf" target="_blank" rel="noopener">漢字プリント</a>　<a href="prints/sansu.pdf" target="_blank" rel="noopener">算数プリント</a></p>':''}
  <h3>横で見る所</h3><ul><li>送りがな（休む、下りる、上げるなど）の書き忘れ</li><li>「入る」を「いる」と読んでいないか</li><li>画面の「ここ みて」は、教科書の形に合わせた目安です。とめ・はねは、学校の先生の見方が優先です</li><li>丸はお子さんが自分でつけます。甘くても、次の日にもう一度出るので大丈夫です</li></ul>
  <h3>手書きの見くらべについて</h3><p>線の数、書き順、向き、長さを見ます。はっきり違う時だけ、1つだけ伝えます。指では、とめ・はね・はらいまでは見分けきれません。</p>
  <div class="row"><button id="aS"></button><button id="aR">記録を消して最初から</button></div>
  <h3>記録と、使った素材</h3><p>記録はこの端末の中だけに残ります。どこにも送りません。別の端末とは、つながりません。</p>
  <p>書き順の線：<a href="https://kanjivg.tagaini.net" target="_blank" rel="noopener">KanjiVG</a>（© Ulrich Apel、<a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a>、使う字だけ抜き出し）。文字：Klee One、Zen Maru Gothic（SIL Open Font License 1.1）。絵は自作です。</p></div>`);
  const s=()=>$('aS').textContent=S.snd?'音：あり':'音：なし';s();$('aS').onclick=()=>{oto(!S.snd);save();s()};
  let n=0;$('aR').onclick=()=>{if(!n++){$('aR').textContent='本当に消す（もう一度押す）';return}try{localStorage.removeItem(KEY)}catch{}location.reload()}}
function oyasumi(){stashNow();save();sheet(`<div class="grow">${STARS.scene(S.p,'joy')}<h2>きょうも ありがとう！</h2><p>ここまでの ぶんは、ちゃんと のこってるよ。\nまた つづきから あそぼうね。</p></div>`,null,'つづける')}
/* 20ぷん つづいたら、1かいだけ きゅうけいを すすめる */
let t0=Date.now(),tl=Date.now(),told=false;function rest(){const n=Date.now();if(n-tl>6e5)t0=n;tl=n;if(!told&&n-t0>12e5){told=true;sheet(`<div class="grow">${STARS.TEAM[2][1]().replace('<svg','<svg style="max-width:200px;margin:auto"')}<h2>めと てを、やすめよう</h2><p>とおくを みて、ゆびを ぐーぱー。\nつづけても、おしまいでも いいよ。</p><button class="big" id="ok">つづける</button><button id="bye" style="width:100%">きょうは おしまい</button></div>`);$('ok').onclick=shut;$('bye').onclick=oyasumi}}

pad=PAD($('pad'));$('menu').onclick=menu;$('me').onclick=()=>{stashNow();stage()};$('stop').onclick=oyasumi;$('mae').onclick=()=>move(-1);$('saki').onclick=()=>move(1);$('oto').onclick=()=>{oto(!S.snd);save();if(S.snd)FX.play.hai()};$('yomu').onclick=()=>!S.snd?say(0,'いまは おとなし だよ。\nうえの おんぷを おすと、よめるよ。'):FX.say(q.t==='m'?(q.y||$('sen').textContent):plain(betsu()?BETSU[cur.c][0]:q.q));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('sheet').hidden)shut()});
document.addEventListener('gesturestart',e=>e.preventDefault());
if(S.test?.f==='mite')testCheck(0);else if(S.test){const id=Q[S.test.i].id;if(S.ink?.id===id){inks=S.ink.k;show({id},true)}else show({id})}else if(S.cur&&byId[S.cur.id]&&S.cur.f!=='ok'){const r=S.q[S.cur.id];if(r?.s&&r.d===today&&S.cur.f!=='soon'){cnt++;const x=choose(cnt,S.cur.id);take(x);show(x)}else{late=late.filter(x=>x.id!==S.cur.id);if(S.ink?.id===S.cur.id&&S.ink.f===S.cur.f){inks=S.ink.k;show(S.cur,true)}else show(S.cur)}}else{cnt++;const x=choose(cnt);take(x);show(x)}
if('serviceWorker'in navigator&&self===top&&/^https?:$/.test(location.protocol)){const W=navigator.serviceWorker,had=!!W.controller;let late=false; // 新しい版が来たら、開いた直後か、画面を閉じている間に 入れ替える。書いている途中では替えない
  W.addEventListener('controllerchange',()=>{if(!had)return;if(document.hidden||performance.now()<6000){stash();location.reload()}else late=true});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&late)location.reload()});
  W.register('sw.js').then(r=>document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})})).catch(()=>{})}
addEventListener('pagehide',()=>stash());document.addEventListener('visibilitychange',()=>{if(document.hidden)stash();else newDay()});
self.__app={show,get inks(){return inks},get pad(){return pad},get S(){return S},get cur(){return cur},get cnt(){return cnt},get soon(){return soon}};
}

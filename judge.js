/* 手書きの字を、お手本の線と見くらべる。画面も通信も使わない、計算だけのファイル。
   方針：正しく書いた字を「ちがう」と言わないことを、いちばん優先する。
   はっきり違う時だけ言い、言うのは1つだけ。丸を付けるのは、いつも本人。 */
self.JUDGE=(()=>{
  const N=20; // 1本の線を、同じ間かくの20の点にする
  const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  const len=p=>{let s=0;for(let i=1;i<p.length;i++)s+=dist(p[i-1],p[i]);return s};
  function even(p,n=N){ // 同じ間かくの点にならす
    const L=len(p);if(p.length<2||L<.01)return Array.from({length:n},()=>[p[0][0],p[0][1]]);
    const out=[[p[0][0],p[0][1]]],step=L/(n-1);let i=1,a=p[0],acc=0;
    while(out.length<n-1){const d=dist(a,p[i]);if(acc+d>=step){const k=(step-acc)/d;a=[a[0]+(p[i][0]-a[0])*k,a[1]+(p[i][1]-a[1])*k];out.push(a);acc=0}else{acc+=d;a=p[i];if(++i>=p.length)break}}
    while(out.length<n)out.push([p[p.length-1][0],p[p.length-1][1]]);return out}
  function trace(d){ // お手本の道すじ（M, c, C, s, S）を点の列にする
    const t=d.match(/[McCsS]|-?\d*\.?\d+(?:e-?\d+)?/g),P=[];let i=0,c='',x=0,y=0,cx=0,cy=0;const n=()=>+t[i++];
    while(i<t.length){if(/[McCsS]/.test(t[i]))c=t[i++];
      if(c==='M'){x=n();y=n();cx=x;cy=y;P.push([x,y]);continue}
      const r=c==='c'||c==='s',ox=r?x:0,oy=r?y:0,sm=c==='s'||c==='S';
      const x1=sm?2*x-cx:ox+n(),y1=sm?2*y-cy:oy+n(),x2=ox+n(),y2=oy+n(),x3=ox+n(),y3=oy+n();
      for(let k=1;k<=10;k++){const u=k/10,v=1-u;P.push([v*v*v*x+3*v*v*u*x1+3*v*u*u*x2+u*u*u*x3,v*v*v*y+3*v*v*u*y1+3*v*u*u*y2+u*u*u*y3])}
      cx=x2;cy=y2;x=x3;y=y3}
    return P}
  const box=S=>{const b=[1e9,1e9,-1e9,-1e9];for(const s of S)for(const [x,y] of s){b[0]=Math.min(b[0],x);b[1]=Math.min(b[1],y);b[2]=Math.max(b[2],x);b[3]=Math.max(b[3],y)}return b};
  function fit(U,T){ // 大きさと場所のずれを取りのぞく。たて横のつぶれは、少しだけ直す
    const u=box(U),t=box(T),uw=u[2]-u[0],uh=u[3]-u[1],tw=t[2]-t[0],th=t[3]-t[1],s=Math.max(tw,th)/Math.max(uw,uh,1);
    const near=(r)=>Math.min(s*1.3,Math.max(s/1.3,r)),sx=tw>25&&uw>8?near(tw/uw):s,sy=th>25&&uh>8?near(th/uh):s;
    const um=[(u[0]+u[2])/2,(u[1]+u[3])/2],tm=[(t[0]+t[2])/2,(t[1]+t[3])/2];
    return U.map(p=>p.map(([x,y])=>[(x-um[0])*sx+tm[0],(y-um[1])*sy+tm[1]]))}
  const gap=(a,b)=>{let s=0;for(let i=0;i<N;i++)s+=dist(a[i],b[i]);return s/N};
  function match(C){ // いちばん合う組み合わせ（ハンガリー法）。行＝書いた線、列＝お手本。足りない側は高い値でうめる
    const n=Math.max(C.length,C[0].length),A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>C[i]?.[j]??60));
    const u=Array(n+1).fill(0),v=Array(n+1).fill(0),p=Array(n+1).fill(0),w=Array(n+1).fill(0);
    for(let i=1;i<=n;i++){p[0]=i;let j0=0;const m=Array(n+1).fill(1e9),q=Array(n+1).fill(false);
      do{q[j0]=true;const i0=p[j0];let d=1e9,j1=0;for(let j=1;j<=n;j++)if(!q[j]){const c=A[i0-1][j-1]-u[i0]-v[j];if(c<m[j]){m[j]=c;w[j]=j0}if(m[j]<d){d=m[j];j1=j}}
        for(let j=0;j<=n;j++)if(q[j]){u[p[j]]+=d;v[j]-=d}else m[j]-=d;j0=j1}while(p[j0]);
      do{const j1=w[j0];p[j0]=p[j1];j0=j1}while(j0)}
    const r=Array(n);for(let j=1;j<=n;j++)r[p[j]-1]=j-1;return r}
  const ang=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0]),turn=(a,b)=>{let d=Math.abs(a-b)*180/Math.PI;return d>180?360-d:d};
  /* はね：終わりの近くで、急に向きが変わって短く出るか。返り値は曲がった角度（度）のいちばん大きい所 */
  function hook(raw,size){const p=even(raw,40),L=len(raw);if(L<size*.15)return 0;let best=0;
    for(let i=24;i<38;i++){const a=ang(p[i-4],p[i]),b=ang(p[i],p[39]);if(dist(p[i],p[39])>size*.018)best=Math.max(best,turn(a,b))}return best}
  /* お手本の はねの所：曲がる前の向きと、はねた後の向き */
  function tipOf(raw){const p=even(raw,60);let k=0,b=0;for(let i=42;i<57;i++){const t=turn(ang(p[i-5],p[i]),ang(p[i],p[59]));if(t>b){b=t;k=i}}return{pre:ang(p[k-5],p[k]),post:ang(p[k],p[59]),deg:b}}
  /* 書いた線の終わりが、曲がる前の向きのまま なら、はねを 書き忘れたかも */
  function noHane(raw,T){const t=tipOf(T);if(t.deg<50)return false;const p=even(raw,60),e=ang(p[54],p[59]),f=ang(p[56],p[59]);return turn(e,t.pre)<32&&turn(e,t.post)>48&&turn(f,t.post)>45}
  function endSpeed(s){ // 最後の速さ ÷ ふだんの速さ。時刻がなければ null
    const n=s.length;if(n<6||s[0][2]==null)return null;const T=s[n-1][2]-s[0][2];if(T<120)return null;
    let i=n-1;while(i>0&&s[n-1][2]-s[i][2]<45)i--;const dt=s[n-1][2]-s[i][2];return dt?len(s.slice(i))/dt/(len(s)/T):null}

  /* 終わりがはねる線。教科書の形にそろえた一覧（番号は書き順） */
  const HANE={九:[2],円:[2],学:[7],先:[6],男:[6],子:[2],月:[2],水:[1],村:[6],町:[7],花:[7],竹:[6],青:[6],気:[4],雨:[3],字:[5],見:[7],手:[4],小:[1]};
  const NOHANE={木:[2],本:[2],校:[2],休:[4],糸:[4],七:[2],十:[2],中:[4],車:[7],年:[6],下:[2]};
  const HARAI={八:[1,2],人:[1,2],入:[1,2],大:[2,3],天:[3,4],火:[3,4],木:[3,4],本:[3,4],休:[5,6],文:[3,4],男:[7],月:[1],川:[1],金:[1,2]};
  /* 長さをくらべる所。[長い方, 短い方, ことば] */
  const LONG={土:[3,1,'したの せんを ながく すると「土」。'],二:[2,1,'したの せんが ながいよ。'],三:[3,2,'いちばん したが いちばん ながいよ。'],天:[1,2,'うえの せんが ながいよ。'],生:[5,4,'いちばん したが いちばん ながいよ。'],本:[1,5,'うえの せんが ながいよ。'],青:[4,3,'3ぼんの なかで、したが いちばん ながいよ。'],手:[3,2,'したの せんが ながいよ。'],音:[5,2,'したの せんが ながいよ。'],正:[5,1,'いちばん したが ながいよ。']};
  const cache={};
  const model=(c,D)=>cache[c]||(cache[c]=D.map(d=>{const raw=trace(d);return{raw,p:even(raw),L:len(raw)}}));

  /* user: [[[x,y,t],...],...]（0〜109の目もり） strokes: お手本の線 pen: ペンで書いたか
     返り値: {good:ほめる言葉, tip:{say,at:[お手本の線の番号]}|null, look:見くらべる所, sure:はっきり違うか} */
  function check(c,user,strokes,pen){
    user=user.filter(s=>s.length&&(len(s)>1.2||user.length<=strokes.length));
    const T=model(c,strokes),n=T.length,m=user.length;if(!m)return{good:'',tip:{say:'まだ まっしろだよ。',at:[]},sure:true};
    const F=fit(user,T.map(t=>t.raw)),U=F.map(s=>even(s)),UL=F.map(len);
    const fwd=U.map(u=>T.map(t=>gap(u,t.p))),rev=U.map(u=>{const r=[...u].reverse();return T.map(t=>gap(r,t.p))}),C=fwd.map((r,i)=>r.map((v,j)=>Math.min(v,rev[i][j]+2)));
    const r=match(C),pairs=[];for(let i=0;i<m;i++)if(r[i]<n)pairs.push([i,r[i],C[i][r[i]]]);
    const mean=pairs.reduce((s,p)=>s+p[2],0)/Math.max(1,pairs.length),worst=Math.max(...pairs.map(p=>p[2]));
    const R=(good,say,at=[],sure=true)=>({good,tip:{say,at},sure,mean,worst});
    if(m<n){const used=new Set(pairs.map(p=>p[1])),miss=[];for(let j=0;j<n;j++)if(!used.has(j))miss.push(j+1);
      return mean>20?R('さいごまで かいたね。','おてほんと くらべて みよう。なんぼんの せんかな？'):R(mean<11?'かたちは いいかんじ！':'さいごまで かいたね。',miss.length===1?'せんが 1ぽん たりないかも。ここ、あるかな？':`せんの かずを かぞえて みよう。おてほんは ${n}かくだよ。`,miss.length<3?miss:[])}
    if(m>n)return R(mean<11?'かたちは いいかんじ！':'さいごまで かいたね。',`せんが おおいかも。おてほんは ${n}かくだよ。`);
    if(mean>15||worst>34)return R('せんの かずは ぴったり！','かたちを おてほんと くらべて みよう。',[pairs.reduce((a,b)=>b[2]>a[2]?b:a)[1]+1]);
    // ここから下は、形は合っている
    if((c==='人'||c==='入')&&n===2){const d=F[1][0][1]-F[0][0][1];if(c==='人'?d<-4:d>4)return R('せんの かずは ぴったり！',c==='人'?'「人」は、ひだりの せんが うえから はじまるよ。':'「入」は、みぎの せんが うえに でるよ。',[c==='人'?1:2])}
    let same=0;for(let i=0;i<n;i++)same+=Math.min(fwd[i][i],rev[i][i]+2);
    const best=pairs.reduce((s,p)=>s+p[2],0);
    if(same-best>9){const i=pairs.filter(p=>p[0]!==p[1]).sort((a,b)=>a[1]-b[1])[0];return R('かたち、きれい！',`かく じゅんばんを みて みよう。${i[1]+1}ばんめは、ここだよ。`,[i[1]+1])}
    for(let i=0;i<n;i++)if(T[i].L>18&&rev[i][i]+10<fwd[i][i])return R('かたち、きれい！','かく むきを みて みよう。まるが はじまりだよ。',[i+1]);
    if(LONG[c]){const [a,b,w]=LONG[c];if(UL[a-1]<UL[b-1]*.9)return R('せんの かずも じゅんばんも ばっちり！',w,[a])}
    const size=Math.max(...box(F).slice(2).map((v,i)=>v-box(F)[i]));
    for(const h of HANE[c]||[])if(noHane(F[h-1],T[h-1].raw))return{...R('せんの かずも じゅんばんも ばっちり！','ここの さいご、ぴょんと はねてるかな？',[h],false)};
    for(const h of NOHANE[c]||[])if(hook(F[h-1],size)>75&&c!=='七')return{...R('せんの かずも じゅんばんも ばっちり！','ここは はねずに、ぴたっと とまるよ。',[h],false)};
    if(pen)for(const h of HARAI[c]||[]){const v=endSpeed(user[h-1]);if(v!==null&&v<.12)return{...R('かたちも じゅんばんも ばっちり！','ここは、すーっと はらえたかな？',[h],false)}}
    return{good:mean<6.5?'せんも じゅんばんも、とっても うつくしい！':'せんの かずも じゅんばんも ばっちり！',tip:null,sure:false,mean,worst}}
  return{tipOf,fit,check,trace,even,len,hook,model,HANE,NOHANE,HARAI,LONG}})();
if(typeof module!=='undefined')module.exports=self.JUDGE;

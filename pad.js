/* 手で書く マス。指、Apple Pencil、マウス。書いた線は 0〜109 の目もりで持つ */
self.PAD=(box,{onChange}={})=>{
  let cv=null,g=null;const fresh=()=>{const n=document.createElement('canvas');if(cv)cv.replaceWith(n);else box.append(n);cv=n;g=n.getContext('2d')};fresh(); // 1字ごとに 新しい紙にする（前の字の線が残らないように）
  let W=0,ink=[],cur=null,id=null,pen=false,penAt=0,guide=null;
  const size=()=>{const r=cv.getBoundingClientRect(),d=devicePixelRatio||1;if(!r.width)return;W=r.width;const w=Math.round(r.width*d),h=Math.round(r.height*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}g.setTransform(d*W/109,0,0,d*W/109,0,0);draw()};
  const path=s=>{g.beginPath();g.moveTo(s[0][0],s[0][1]);if(s.length===1)g.lineTo(s[0][0]+.1,s[0][1]);for(let i=1;i<s.length-1;i++)g.quadraticCurveTo(s[i][0],s[i][1],(s[i][0]+s[i+1][0])/2,(s[i][1]+s[i+1][1])/2);const e=s[s.length-1];g.lineTo(e[0],e[1]);g.stroke()};
  function draw(){g.save();g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.restore();g.lineCap=g.lineJoin='round';
    if(guide){g.strokeStyle='#f3b9cb';g.lineWidth=6.5;guide.forEach(d=>g.stroke(new Path2D(d)));const n=Math.min(ink.length+(cur?1:0),guide.length);const k=cur?n-1:n;if(guide[k]){g.strokeStyle='#e0527f';g.lineWidth=6.5;g.globalAlpha=.55;g.stroke(new Path2D(guide[k]));g.globalAlpha=1;const [x,y]=JUDGE.trace(guide[k])[0];g.fillStyle='#e0527f';g.beginPath();g.arc(x,y,5,0,7);g.fill();g.fillStyle='#fff';g.font='700 7px sans-serif';g.textAlign='center';g.fillText(k+1,x,y+2.5)}}
    g.strokeStyle='#33222b';g.lineWidth=4.6;ink.forEach(path);if(cur)path(cur)}
  const pt=e=>{const r=cv.getBoundingClientRect();return[+((e.clientX-r.left)/W*109).toFixed(1),+((e.clientY-r.top)/W*109).toFixed(1),Math.round(e.timeStamp)]};
  box.addEventListener('pointerdown',e=>{if(e.pointerType==='pen'){if(cur&&Date.now()-penAt>4000)cur=null;pen=true;penAt=Date.now()}else if(e.pointerType==='touch'&&(Date.now()-penAt<4000||e.width>70))return;else pen=false; // ペンで書いている間は、手のひらを拾わない。4びょう たてば、指でも書ける
    if(id!==null&&!(e.pointerType==='pen'&&!cur))return;e.preventDefault();id=e.pointerId;try{box.setPointerCapture(id)}catch{}cur=[pt(e)];draw()});
  box.addEventListener('pointermove',e=>{if(e.pointerId!==id||!cur)return;e.preventDefault();for(const q of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e]){const p=pt(q),l=cur[cur.length-1];if(Math.hypot(p[0]-l[0],p[1]-l[1])>.5)cur.push(p);else l[2]=p[2]}draw()});
  const up=(e,ok)=>{if(e.pointerId!==id)return;if(e.pointerType==='pen')penAt=Date.now();if(cur&&ok)ink.push(cur);cur=null;id=null;draw();onChange?.(ink)};
  box.addEventListener('pointerup',e=>up(e,true));box.addEventListener('pointercancel',e=>up(e,cur&&cur.length>6));
  for(const t of['touchstart','touchmove','touchend'])box.addEventListener(t,e=>e.preventDefault(),{passive:false}); // 画面が動いたり、広がったりしないように
  box.addEventListener('contextmenu',e=>e.preventDefault());
  new ResizeObserver(size).observe(box);
  return{get ink(){return ink},get pen(){return pen},set(i,gd=null){ink=i||[];cur=null;id=null;guide=gd;fresh();size();onChange?.(ink)},undo(){ink.pop();draw();onChange?.(ink)},clear(){ink=[];draw();onChange?.(ink)},size}};

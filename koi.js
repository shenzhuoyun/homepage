'use strict';
(()=>{
const small=matchMedia('(max-width:850px),(max-aspect-ratio:11/10)'),still=matchMedia('(prefers-reduced-motion: reduce)');
const layout=[
 ['实践与荣誉',3,[20,16,11,35],[50,15,21,35]],
 ['语言能力',2,[37,47,16,-27],[71,28,28,-35]],
 ['关于我',1,[93,19,11,66],[87,15,20,90]],
 ['照片墙',4,[80,87,10,-25],[32,43,21,15]]
];
let armed=null;
function clear(){if(armed)armed.classList.remove('active');armed=null}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.fish'))clear()});
const fish=[];
for(const [title,fallback,big,little] of layout){
 let idx=pages.findIndex(p=>p[0]===title);if(idx<1)idx=fallback;
 const gallery=title==='照片墙'&&$('#gallery');
 if(!gallery&&(!pages[idx]||fish.some(f=>f.idx===idx)))continue;
 const btn=make(pond,'button','','fish'),label=gallery?title:pages[idx][0],canvas=make(btn,'canvas'),link=nav.children[idx];
 canvas.width=640;canvas.height=280;canvas.setAttribute('aria-hidden','true');
 make(btn,'span',label+' ↗');btn.setAttribute('aria-label',label);
 const f={idx,btn,c:canvas.getContext('2d'),t:idx*3,speed:1};
 function resize(){
  const [x,y,w,a]=small.matches?little:big;
  btn.style.setProperty('--x',x+'%');btn.style.setProperty('--y',y+'%');btn.style.setProperty('--w',w+'%');f.a=a
 }
 resize();small.addEventListener('change',resize);
 for(const el of gallery?[btn]:[btn,link]){
  el.onpointerenter=e=>{if(e.pointerType==='mouse')btn.classList.add('active')};
  el.onpointerleave=e=>{if(e.pointerType==='mouse')btn.classList.remove('active')};
  el.onfocus=()=>{if(el.matches(':focus-visible'))btn.classList.add('active')};
  el.onblur=()=>{if(armed!==btn)btn.classList.remove('active')}
 }
 let touch=false;
 btn.onpointerdown=e=>touch=e.pointerType!=='mouse';
 btn.onclick=e=>{
  if(touch&&e.detail&&armed!==btn){clear();armed=btn;btn.classList.add('active');return}
  clear();btn.classList.remove('active');
  const pulse=make(pond,'div','','wave'),r=btn.getBoundingClientRect();
  pulse.style.left=r.left+r.width/2+'px';pulse.style.top=r.top+r.height/2-pond.getBoundingClientRect().top+'px';
  setTimeout(()=>{pulse.remove();location.hash=gallery?'gallery':ids[idx]},still.matches?0:320)
 };
 fish.push(f)
}
// The tail and fin tips follow a travelling wave along the fish's spine.
function paint(f,dt){
 let {btn,c}=f,hover=btn.classList.contains('active');
 f.speed+=((hover?0:1)-f.speed)*Math.min(1,dt*7);f.t+=dt*f.speed;
 let t=f.t,a=f.a+10*Math.sin(t*.86),x=9*Math.sin(.65*t),y=6*Math.sin(.94*t);
 btn.style.transform='translate('+(-50+x)+'%,'+(-50+y)+'%)';
 c.canvas.style.transform='rotate('+a+'deg)';
 c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,320,140);
 c.translate(0,70);
 const wave=u=>Math.sin(t*3.6+u/39)*Math.pow(Math.max(0,(263-u)/260),1.7)*36;
 const point=(x,y)=>[x,y+wave(x)];
 function shape(fill,pts,stroke,width=1){
 c.beginPath();c.moveTo(...point(...pts[0]));
 for(let j=1;j<pts.length;j++)c.bezierCurveTo(...point(...pts[j].slice(0,2)),...point(...pts[j].slice(2,4)),...point(...pts[j].slice(4)));
 if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke()}
 }
 for(let side of [-1,1]){
  c.save();c.scale(1,side);
  shape('#fff0d48a',[[144,0],[97,10,75,35,12,17],[68,20,83,-8,144,0]],'#ffe9cdcb');
  for(let i=0;i<4;i++)shape(null,[[138,1],[89,6+i*3,65,19+i,17,17]],'#fff2cda3',.8);
  shape('#ffe6c5ab',[[232,12],[225,30,194,40,173,39],[198,30,193,17,213,13]],'#fff4da');
  shape('#ffcfa999',[[188,8],[173,21,160,22,147,23],[166,13,161,8,185,6]]);
  c.restore()
 }
 const grad=c.createLinearGradient(0,-22,0,24);
 ['#fffbe8','#ffe4c4','#fdf2db','#cca78d'].forEach((v,j)=>grad.addColorStop(j/3,v));
 shape(grad,[[304,0],[298,-31,226,-30,179,-16],[147,-7,129,-3,99,-1],[132,6,151,10,179,16],[254,32,297,24,304,0]],'#ffeeda',1.4);
 c.save();c.clip();
 const red=f.idx%2?'#f35635':'#ff7147';
 shape(red,[[284,-16],[297,5,266,18,251,7],[241,-4,223,17,203,6],[211,-8,169,-5,185,-19],[205,-38,264,-9,284,-16]]);
 shape('#e94029',[[180,-8],[179,12,147,4,133,3],[98,0,159,-13,180,-8]]);
 shape('#fff4ddad',[[260,-6],[215,-18,192,0,169,0],[210,-5,230,-8,260,-6]]);
 for(let i=0;i<36;i++){c.fillStyle='#fff7c74d';c.fillRect(150+(i*37)%120,Math.cos(i*5)*12,3,1.5)}
 c.restore();
 for(const s of [-1,1]){c.fillStyle='#272335';c.beginPath();c.ellipse(284,13*s,3.7,2.5,0,0,7);c.fill();c.fillStyle='white';c.fillRect(284,13*s-1,1.6,1.6)}
}
let last=0;
function run(now){
 if(!document.hidden&&!$('#home').hidden&&scrollY<pond.offsetHeight&&now-last>32){
  for(const f of fish)paint(f,still.matches?0:Math.min(.08,(now-last)/1000));last=now
 }
 requestAnimationFrame(run)
}
requestAnimationFrame(run)
})();

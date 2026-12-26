'use strict';
const $=s=>document.querySelector(s), pond=$('#pond'),nav=$('#nav'),menu=$('#menu'),letter=$('#letter'),zoom=$('#zoom');
const make=(parent,tag,text='',cls='')=>{const el=document.createElement(tag);el.className=cls;el.textContent=text;parent.append(el);return el};
const [,cn,school,bio,quote,translation,score,email,phone]=pages[0][1][0],intro=$('#intro');
$('#brand').textContent=cn+'  ✳  PORTFOLIO';
let sign=make(intro,'img');sign.src='assets/sign.png';sign.alt='Zhuoyun Shen';
make(intro,'h1',cn+'　/　'+school);make(intro,'p',bio);make(intro,'i',quote).lang='de';make(intro,'small',translation);make(intro,'div',score,'scores');
const english={'关于我':'About Me','语言能力':'Languages','实践与荣誉':'Experience & Honors'};
function asset(t){return window.files?.[t]||'assets/'+t}
function enlarge(src,alt){
 const img=zoom.querySelector('img');img.src=src;img.alt=alt;
 zoom.querySelector('p').textContent=alt;
 zoom.classList.remove('actual');zoom.showModal();zoom.scrollTop=0;zoom.scrollLeft=0
}
zoom.querySelector('img').onclick=()=>zoom.classList.toggle('actual');
function album(parent,lines){
 const photos=[];
 for(const line of lines){
  if(/\.(webp|png|jpe?g|gif|avif)$/i.test(line))photos.push({src:asset(line)});
  else if(photos.length)photos.at(-1).caption=line
 }
 if(!photos.length)return;
 const wall=make(parent,'section','','album');wall.id='gallery';
 const head=make(wall,'div','','wallHeading');
 make(head,'h3','照片墙');
 make(head,'small','FIELD NOTES');
 const label=make(head,'span','点击照片查看大图');
 const deck=make(wall,'div','','deck');
 photos.forEach(({src,caption},i)=>{
  const btn=make(deck,'button','','print'),img=make(btn,'img');
  img.src=src;
  img.alt=caption||'活动照片 '+(i+1);
  btn.setAttribute('aria-haspopup','dialog');
  btn.onpointerenter=btn.onfocus=()=>{label.textContent=img.alt};
  btn.onpointerleave=btn.onblur=()=>{label.textContent='点击照片查看大图'};
  btn.onclick=()=>enlarge(src,img.alt);
 });
}
const paths=[
 'M4 6 Q10 4 16 8 Q22 4 28 6 V25 Q22 23 16 27 Q10 23 4 25 Z M16 8 V27',
 'M2 12 16 5 30 12 16 19Z M7 15 V22 Q16 28 25 22 V15 M29 13V23',
 'M4 27 7 18 22 3 29 10 14 25Z M7 18 14 25 M19 6 26 13',
 'M10 4H22V18L16 23 10 18Z M10 8H4Q4 17 10 16 M22 8H28Q28 17 22 16 M16 23V28 M10 28H22',
 'M3 27H29 M6 27V13H26V27 M11 27V20A5 5 0 0 1 21 20V27 M3 13Q13 10 16 4Q19 10 29 13Z',
 'M12 22V7L26 4V19 M12 22a5 4 0 1 1-10 0a5 4 0 1 1 10 0 M26 19a5 4 0 1 1-10 0a5 4 0 1 1 10 0'
];
function moduleView(parent,fields,index){
 const [heading,...lines]=fields,row=make(parent,'article'),copy=make(row,'div');
 const icon=make(copy,'span','','mark');
 let key=/奖|优秀/.test(heading)?3:/大明/.test(heading)?4:/音乐/.test(heading)?5:index%3;
 icon.innerHTML='<svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[key]+'"/></svg>';
 make(copy,'h3',heading);
 for(const t of lines){
  let m=t.match(/^\[(.+?)\]\((https?:\/\/[^ ]+)\)$/);
  if(m||/\.pdf$/i.test(t)){
   const link=make(copy,'a',(m?m[1]:t)+' ↗');link.href=m?m[2]:asset(t);link.target='_blank';link.rel='noopener';
  }else if(/\.(webp|png|jpe?g|gif|avif)$/i.test(t)){
   let btn=make(row,'button','','preview'),img=make(btn,'img');img.src=asset(t);img.alt=heading;img.loading='lazy';btn.onclick=()=>enlarge(img.src,heading)
  }else if(t)make(copy,'p',t)
 }
}
const ids=pages.map(([name,cols],i)=>{
 const id=i?(name==='关于我'?'about':'p'+i):'home',link=make(nav,'a',name);link.href='#'+id;
 let container=i?make($('main'),'section'):$('#extras');
 if(i){
  container.id=id;container.className='sheet';container.dataset.page=name;
  const banner=make(container,'div','','banner');
  make(banner,'h2',name);make(banner,'i',english[name]||'');
  const art=make(banner,'img');art.src='assets/boat.png';art.alt='';
  if(id==='about'){
   const contacts=make(banner,'div','','contacts');
   if(email)make(contacts,'a',email).href='mailto:'+email;
   if(phone)make(contacts,'a',phone.replace(/^(\d{3})(\d{4})(\d{4})$/,'$1 $2 $3')).href='tel:'+phone.replace(/[^+0-9]/g,'')
  }
  const pictures=cols.find(c=>c[0]==='照片墙');
  if(pictures)album(container,pictures.slice(1));
  container=make(container,'div','','entries')
 }
 cols.slice(i?0:1).filter(c=>!i||c[0]!=='照片墙').forEach((c,j)=>moduleView(container,c,j));return id
});
const profile=pages.findIndex(([n])=>n==='关于我');
$('.down').href='#'+(ids[profile]||ids[1]||'home');
$('.down').textContent=(pages[profile]||pages[1]||pages[0])[0]+' ↗';
$('.down').hidden=pages.length<2;
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'关闭 ×':'目录 ☰'}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
function route(){
 const hash=location.hash.slice(1),idx=Math.max(0,hash==='gallery'?pages.findIndex(p=>p[1].some(c=>c[0]==='照片墙')):ids.indexOf(hash));
 ids.forEach((id,j)=>{$('#'+id).hidden=j!==idx;nav.children[j].setAttribute('aria-current',idx===j?'page':'false')});
 document.title=cn+' · '+pages[idx][0]+' | Zhuoyun Shen';
 window.scrollTo(0,0)
}
window.addEventListener('hashchange',route);route();
for(let a of document.querySelectorAll('a[href^="#"]'))a.addEventListener('click',()=>{if(location.hash===a.hash)route()});
for(const d of [letter,zoom]){d.querySelector('button').onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()}}
$('#mail').textContent=email;$('#mail').href='mailto:'+email;
$('#contact').onclick=$('#boat').onclick=()=>{letter.showModal();$('#copy').textContent='复制邮箱'};
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(email);$('#copy').textContent='已复制'}catch{let r=document.createRange();r.selectNodeContents($('#mail'));getSelection().removeAllRanges();getSelection().addRange(r);$('#copy').textContent='已选中，请复制'}};
function headerTone(){document.body.classList.toggle('solid',$('#home').hidden||scrollY>40)}
window.addEventListener('scroll',headerTone,{passive:true});window.addEventListener('hashchange',headerTone);headerTone();

'use strict';
const $=(s,el=document)=>el.querySelector(s);
const $$=(s,el=document)=>Array.from(el.querySelectorAll(s));
const motionOK=!matchMedia('(prefers-reduced-motion: reduce)').matches;
if('IntersectionObserver' in window && motionOK){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(e.isIntersecting){e.target.classList.remove('waiting');observer.unobserve(e.target)}
 }),{rootMargin:'0px 0px 4% 0px'});
 $$('.reveal').forEach(el=>{
   if(el.getBoundingClientRect().top>innerHeight)el.classList.add('waiting');
   el.style.setProperty('--stagger',Array.from(el.parentElement.children).indexOf(el)%3*72+'ms');
   observer.observe(el);
 });
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('#nav.show')){bootstrap.Collapse.getOrCreateInstance($('#nav')).hide();$('.menu-btn').focus()}
});
const mainNav=$('.navbar-collapse');
if(mainNav){
 const nav=document.createElement('nav');
 nav.className='scroll-nav';
 nav.setAttribute('aria-label','Quick navigation');
 nav.innerHTML='<button type="button" aria-expanded="false" aria-controls="quick-links"><span aria-hidden="true"></span>Menu</button><div id="quick-links" data-lenis-prevent hidden></div>';
 const button=$('button',nav), links=$('#quick-links',nav);
 const home=$('.monogram');
 [home,...$$('a.navitem',mainNav)].forEach((source,i)=>{
  const link=document.createElement('a');
  link.href=source.href;
  link.textContent=i===0?'Home':source.textContent.trim();
  if(link.pathname.replace(/index\.html$/,'')===location.pathname.replace(/index\.html$/,''))link.setAttribute('aria-current','page');
  link.style.setProperty('--order',i);
  links.append(link);
 });
 document.body.append(nav);
 function setOpen(open){
  links.hidden=!open;
  button.setAttribute('aria-expanded',String(open));
  button.lastChild.textContent=open?'Close':'Menu';
 }
 button.onclick=()=>setOpen(links.hidden);
 links.addEventListener('click',()=>setOpen(false));
 function dismiss(event){
  if(!links.hidden&&!nav.contains(event.target))setOpen(false);
 }
 document.addEventListener('pointerdown',dismiss);
 document.addEventListener('focusin',dismiss);
 document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&!links.hidden){setOpen(false);button.focus()}
 });
 function updateFloatingNav(){
  const show=scrollY>Math.max(180,innerHeight*.22)&&!mainNav.classList.contains('show');
  if(!show&&!links.hidden)setOpen(false);
  nav.inert=!show;
  nav.classList.toggle('is-visible',show);
 }
 addEventListener('scroll',updateFloatingNav,{passive:true});
 addEventListener('resize',updateFloatingNav);
 mainNav.addEventListener('shown.bs.collapse',updateFloatingNav);
 mainNav.addEventListener('hidden.bs.collapse',updateFloatingNav);
 updateFloatingNav();
}
const filterButtons=$$('[data-filter]'), gallery=$('#gallery'), front=!!$('.front-programs');
const slowOut='cubic-bezier(.18,.72,.18,1)';
function filter(requested,initial=false){
 const type=filterButtons.find(b=>b.dataset.filter.toLowerCase()===requested.toLowerCase())?.dataset.filter||filterButtons[0].dataset.filter;
 filterButtons.forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===type));
 const items=$$('.piece',gallery), old=new Map();
 if(motionOK&&!initial)for(const item of items)if(!item.hidden)old.set(item,item.getBoundingClientRect());
 for(const item of items)item.hidden=type!=='All'&&!item.dataset.type.split(' ').includes(type);
 const shown=items.filter(el=>!el.hidden);
 const total=$('.result-total');
 if(total)total.textContent=shown.length+' projects';
 if(motionOK){
   shown.forEach((item,i)=>{
     const box=item.getBoundingClientRect(),before=old.get(item);
     if(box.top>innerHeight||box.bottom<0)return;
     const offset=before?'translate('+(before.left-box.left)+'px,'+(before.top-box.top)+'px) scale(.97)':'translateY(20px) scale(.97)';
     item.getAnimations().forEach(a=>a.cancel());
     item.animate([{transform:offset,opacity:before ? .86 : 0,clipPath:before?'inset(0)':'inset(0 0 95% 0)'},{transform:'none',opacity:1,clipPath:'inset(0)'}],{duration:560,delay:Math.min(i,7)*47,easing:slowOut,fill:'backwards'});
   });
 }
}
if(filterButtons.length){
 filterButtons.forEach(b=>b.onclick=()=>{
  if(b.getAttribute('aria-pressed')==='true')return;
  if(!front)history.pushState(null,'','#'+b.dataset.filter.toLowerCase());
  filter(b.dataset.filter);
 });
 if(!front)addEventListener('hashchange',()=>filter(location.hash.slice(1)));
 filter(front?'Featured':location.hash.slice(1),true);
}
const dialog=$('#viewer'),stage=$('#stage'),navSteps=$('.viewer-steps');
const viewer=new bootstrap.Modal(dialog);
let activeProject=-1,returnFocus,stopReel;
function openViewer(source){
 returnFocus=source;viewer.show();
}
dialog.addEventListener('hidden.bs.modal',()=>{
 if(stopReel)stopReel();
 stopReel=null;stage.replaceChildren();activeProject=-1;
 returnFocus?.focus({preventScroll:true});
});
function renderProject(index){
 if(motionOK&&dialog.classList.contains('show'))stage.animate([{opacity:.35,clipPath:'inset(22% 0 22% 0)'},{opacity:1,clipPath:'inset(0)'}],{duration:400,easing:slowOut});
 activeProject=index;
 const p=projects[index],photo=p.category==='Photography',vimeo=/^\d+$/.test(p.id);
 const url=photo?'https://unsplash.com/photos/'+p.id:vimeo?'https://vimeo.com/'+p.id:'https://www.youtube.com/watch?v='+p.id;
 const embed='https://player.vimeo.com/video/'+p.id+'?dnt=1';
 const label=photo?'View on Unsplash':vimeo?'Watch on Vimeo':'Watch on YouTube';
 navSteps.hidden=false;
 const still='<a class="film-still" href="'+url+'" target="_blank" rel="noopener" aria-label="Watch '+p.title+' on YouTube"><img class="media" src="assets/images/'+p.image+'.webp" alt=""><span><svg viewBox="0 0 24 24" width="20" aria-hidden="true"><path d="M7 4L20 12 7 20Z" fill="currentColor"/></svg>Watch on YouTube</span></a>';
 stage.innerHTML=(photo?'<img class="media" src="assets/images/'+p.image+'.webp" alt="'+p.desc+'">':!vimeo?still:'<iframe class="media" title="'+p.title+'" src="'+embed+'" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>')+
 '<div class="detail"><span class="caption">'+p.role+'</span><h2>'+p.title+'</h2><p>'+p.desc+'</p>'+((photo||vimeo)?'<a class="line-link" href="'+url+'" target="_blank" rel="noopener">'+label+'</a>':'')+'</div>';
}
function moveProject(dir){
 if(activeProject<0)return;
 const group=returnFocus?.closest('[data-gallery]');
 const set=group?$$('[data-project]',group).filter(b=>!b.closest('[hidden]')).map(b=>+b.dataset.project):[];
 const list=set.includes(activeProject)?set:projects.map((_,i)=>i);
 renderProject(list[(list.indexOf(activeProject)+dir+list.length)%list.length]);
}
$$('[data-project]').forEach(b=>b.onclick=()=>{renderProject(+b.dataset.project);openViewer(b)});
$$('button',navSteps).forEach(b=>b.onclick=()=>moveProject(+b.dataset.step));
dialog.addEventListener('keydown',e=>{
 if(e.key==='ArrowRight'||e.key==='ArrowLeft')moveProject(e.key==='ArrowRight'?1:-1);
});
$$('[data-image]').forEach(b=>b.onclick=()=>{
 const key=b.dataset.image,title={calendar:'Indian Navy 2026 calendar',jury:'Punjab Animation Awards jury',editorial:'When a Nation Serves, It Heals'}[key];
 navSteps.hidden=true;
 stage.innerHTML='<div class="document"><img alt="'+title+'" src="assets/images/'+key+'.webp"><div class="detail"><a class="line-link" target="_blank" rel="noopener" href="assets/images/'+key+'.webp">Open full image</a></div></div>';
 openViewer(b);
});
// Silent, seekable stills reel. All media is served from this site.
$$('[data-reel]').forEach(b=>b.onclick=()=>{
 const frames=[['field','Charanjeet Dhiman','Selected work'],...([0,4,1,2,8,3,9,6,13].map(i=>[projects[i].image,projects[i].title,projects[i].role])),['studio','AWDORG Foundation','Media education'],['lamp','Charanjeet Dhiman','Film & photography']];
 const total=frames.length*2.5;
 navSteps.hidden=true;
 stage.innerHTML='<div class="reel-frame"></div><div class="reel-controls"><button id="pause">Pause</button><input aria-label="Showreel position" type="range" min="0" max="'+total+'" step="0.01" value="0"><span></span></div>';
 const screen=$('.reel-frame'),range=$('input',stage),toggle=$('#pause'),counter=$('.reel-controls span');
 let frame=-1,position=0,time=performance.now(),playing=true,timer;
 const draw=()=>{
  let i=Math.min(frames.length-1,Math.floor(position/2.5));
  if(i!==frame){
   frame=i;
   const [image,title,role]=frames[i];
   screen.innerHTML='<img src="assets/images/'+image+'.webp" alt=""><div><span class="caption">'+role+'</span><h2>'+title+'</h2></div>';
   if(i<frames.length-1)new Image().src='assets/images/'+frames[i+1][0]+'.webp';
  }
  range.value=position;counter.textContent='0:'+String(Math.floor(position)).padStart(2,'0')+' / 0:'+total;
  toggle.textContent=position>=total?'Replay':playing?'Pause':'Play';
 };
 function update(now){
   if(playing){
    position=Math.min(total,position+Math.max(0,now-time)/1000);
    if(position>=total)playing=false;
    draw();
   }
   time=now;timer=requestAnimationFrame(update);
 }
 toggle.onclick=()=>{time=performance.now();if(position>=total){position=0;playing=true}else playing=!playing;draw()};
 range.oninput=()=>{position=+range.value;draw()};
 stopReel=()=>cancelAnimationFrame(timer);
 draw();openViewer(b);timer=requestAnimationFrame(update);
});

const delhiClock=new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',hour12:true});
function clock(){ $('#delhi').textContent=delhiClock.format(new Date())+' IST' }
clock();setInterval(clock,15000);

const fine=matchMedia('(pointer:fine) and (hover:hover)').matches;
if(fine && motionOK && window.Lenis){
 const scroll=new Lenis({lerp:.115,autoRaf:true,smoothWheel:true,anchors:true,syncTouch:false});
 dialog.addEventListener('show.bs.modal',()=>scroll.stop());
 dialog.addEventListener('hidden.bs.modal',()=>scroll.start());
 addEventListener('pageshow',()=>scroll.resize());
}
if(fine && motionOK){
 const dot=$('.cursor');
 let x=0,y=0,tx=0,ty=0,id=0;
 const follow=()=>{
  x+=(tx-x)*.24; y+=(ty-y)*.24;
  dot.style.transform='translate3d('+x+'px,'+y+'px,0)';
  id=Math.abs(tx-x)+Math.abs(ty-y)>.18?requestAnimationFrame(follow):0;
 };
 addEventListener('pointermove',e=>{
  tx=e.clientX;ty=e.clientY;
  if(!dot.classList.contains('tracking')){x=tx;y=ty;dot.classList.add('tracking')}
  if(!id)id=requestAnimationFrame(follow);
 },{passive:true});
 addEventListener('pointerover',e=>dot.classList.toggle('over',!!e.target.closest('a,button,input')));
 document.documentElement.addEventListener('pointerleave',()=>dot.classList.remove('tracking'));
 addEventListener('blur',()=>dot.classList.remove('tracking','pressed'));
 addEventListener('pointerdown',()=>dot.classList.add('pressed'));
 addEventListener('pointerup',()=>dot.classList.remove('pressed'));
}
const poster=$('.poster'),strip=$('.negatives'),pageMeter=$('.progress-line');
let pending=false;
function paintScroll(){
 pending=false;
 const limit=document.documentElement.scrollHeight-innerHeight;
 const top=poster?.getBoundingClientRect().top,film=strip?.getBoundingClientRect();
 pageMeter.style.transform='scaleX('+Math.max(0,Math.min(1,scrollY/Math.max(1,limit)))+')';
 if(!motionOK)return;
 if(poster&&top>-innerHeight){
   const distance=Math.max(0,-top);
   poster.style.setProperty('--word-y',distance*.13+'px');
   poster.style.setProperty('--split',distance*.16+'px');
 }
 if(film&&film.top<innerHeight&&film.bottom>0)strip.style.setProperty('--perfs',Math.round((film.top-innerHeight)*-.16)+'px');
}
function schedulePaint(){if(!pending){pending=true;requestAnimationFrame(paintScroll)}}
addEventListener('scroll',schedulePaint,{passive:true});
addEventListener('resize',schedulePaint);addEventListener('load',schedulePaint);paintScroll();

if(motionOK){
 // Keep the original values available to assistive technology during the entrance.
 $$('.stats a').forEach((row,i)=>{
  const b=$('b',row),final=b.textContent,end=parseInt(final,10);
  row.setAttribute('aria-label',final+' '+$('span',row).innerText.replace(/\s+/g,' '));
  const start=performance.now()+180+i*95;
  function run(now){
   const p=Math.min(1,Math.max(0,(now-start)/860));
   b.textContent=p===1?final:Math.round(end*(1-Math.pow(1-p,3)))+(final.endsWith('+')?'+':'');
   if(p<1)requestAnimationFrame(run);
  }
  requestAnimationFrame(run);
 });
}
if(fine&&motionOK){
 // Light follows the pointer locally. Motion never changes the hit area.
 let lit=null,frame=0,cx=0,cy=0;
 function reflect(){
  frame=0;
  if(!lit)return;
  const r=lit.getBoundingClientRect(),x=cx-r.left,y=cy-r.top;
  lit.style.setProperty('--hot-x',x+'px');lit.style.setProperty('--hot-y',y+'px');
  lit.style.setProperty('--shift-x',(x/r.width-.5)*-14+'px');
  lit.style.setProperty('--shift-y',(y/r.height-.5)*-10+'px');
 }
 document.addEventListener('pointermove',e=>{
  lit=e.target.closest('.panel,.pick,.negative');
  cx=e.clientX;cy=e.clientY;
  if(lit&&!frame)frame=requestAnimationFrame(reflect);
 },{passive:true});
 document.addEventListener('pointerover',e=>{
  $('.cursor').classList.toggle('view',!!e.target.closest('.pick,.negative'));
 });
}

const peopleGallery = document.getElementById('album');
if (peopleGallery) new bootstrap.Carousel(peopleGallery, { interval: false, ride: false });

const portrait = document.querySelector('.poster button.subject');
if (portrait) {
 portrait.addEventListener('click', () => {
  if (!matchMedia('(hover:hover)').matches) portrait.classList.toggle('show-quote');
 });
 portrait.addEventListener('pointerleave', () => portrait.classList.remove('quote-dismissed'));
 portrait.addEventListener('blur', () => portrait.classList.remove('show-quote'));
 document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  portrait.classList.remove('show-quote');
  if (portrait.matches(':hover')) portrait.classList.add('quote-dismissed');
  if (document.activeElement === portrait) portrait.blur();
 });
}

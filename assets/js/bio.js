(() => {
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 const figures = document.querySelectorAll('[data-figure]');
 if (!reduced.matches && window.IntersectionObserver) {
  const counter = new IntersectionObserver(entries => {
   entries.forEach(({target, isIntersecting}) => {
    if (!isIntersecting) return;
    counter.unobserve(target);
    const label = target.dataset.figure;
    const total = Number(label.replace(/[^0-9]/g,''));
    const suffix = label.endsWith('+') ? '+' : '';
    const number = new Intl.NumberFormat('en-US');
    const start = performance.now();
    target.setAttribute('aria-label',label);
    function frame(now) {
     const progress = Math.min(1,Math.max(0, (now-start)/1050));
     target.textContent = progress === 1 ? label : number.format(Math.round(total*(1-(1-progress)**3)))+suffix;
     if(progress<1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
   });
  }, {threshold:.45});
  figures.forEach(el=>counter.observe(el));
 }
 if (reduced.matches) return;
 const sign = document.querySelector('.sign');
 if(window.IntersectionObserver){
  const pen = new IntersectionObserver(entries=>{
   if(entries.some(e=>e.isIntersecting)){sign.classList.add('signed');pen.disconnect()}
  });
  pen.observe(sign);
 }
 const hero=document.querySelector('.story-stage');
 const images=document.querySelectorAll('.story-image');
 let pending=false;
 const parallax=()=>{
   pending=false;
   const top=hero.getBoundingClientRect().top;
   if(top>-hero.offsetHeight)hero.querySelector('h1').style.translate='0 '+Math.max(0,-top)*.14+'px';
   for(const img of images){
    const r=img.getBoundingClientRect();
    if(r.top<innerHeight && r.bottom>0)img.style.setProperty('--drift',(1-2*(r.top+r.height)/(innerHeight+r.height))*r.height*.04+'px');
   }
 };
 addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(parallax)}},{passive:true});
 parallax();
})();

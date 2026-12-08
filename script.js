
document.addEventListener('DOMContentLoaded',()=>{
 const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav-links');
 if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'✕':'☰';});}
 const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
 const slides=[...document.querySelectorAll('.hero-slide')],dots=[...document.querySelectorAll('.slide-dot')],photos=[...document.querySelectorAll('.hero-photo')];let current=0,timer;
 function show(i){if(!slides.length)return;current=(i+slides.length)%slides.length;slides.forEach((s,n)=>s.classList.toggle('active',n===current));dots.forEach((d,n)=>d.classList.toggle('active',n===current));photos.forEach((p,n)=>p.classList.toggle('active',n===current));}
 if(slides.length){dots.forEach((d,i)=>d.addEventListener('click',()=>{show(i);restart();}));document.getElementById('prevSlide')?.addEventListener('click',()=>{show(current-1);restart();});document.getElementById('nextSlide')?.addEventListener('click',()=>{show(current+1);restart();});function restart(){clearInterval(timer);timer=setInterval(()=>show(current+1),5500);}restart();}
 const form=document.getElementById('contactForm');if(form){form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const status=document.getElementById('formStatus');status.textContent='Your details have been validated. Connect this form to an email or backend endpoint to submit enquiries securely.';});}

 // Motion system: reveal sections and cards as they enter the viewport.
 const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!reduceMotion){
   const revealTargets=document.querySelectorAll('main section, .card, .project, .stat, .step, .photo-card, .image-feature, .visual-panel, .contact-form, .faq .card');
   revealTargets.forEach((el,i)=>{
     if(el.closest('.hero')) return;
     el.classList.add('reveal');
     if(el.matches('.photo-card,.card,.project,.stat,.step')) el.style.transitionDelay=(Math.min(i%5,4)*65)+'ms';
   });
   if('IntersectionObserver' in window){
     const observer=new IntersectionObserver((entries,obs)=>{
       entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');obs.unobserve(entry.target);}});
     },{threshold:.12,rootMargin:'0px 0px -35px 0px'});
     revealTargets.forEach(el=>observer.observe(el));
   }else{revealTargets.forEach(el=>el.classList.add('is-visible'));}
 }
 // Keep hero visuals responsive and accessible.
 document.querySelectorAll('img[loading="lazy"]').forEach(img=>{img.decoding='async';});

});


document.addEventListener('DOMContentLoaded',()=>{
 const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav-links');
 if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'✕':'☰';});}
 const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
 const slides=[...document.querySelectorAll('.hero-slide')],dots=[...document.querySelectorAll('.slide-dot')];let current=0,timer;
 function show(i){if(!slides.length)return;current=(i+slides.length)%slides.length;slides.forEach((s,n)=>s.classList.toggle('active',n===current));dots.forEach((d,n)=>d.classList.toggle('active',n===current));}
 if(slides.length){dots.forEach((d,i)=>d.addEventListener('click',()=>{show(i);restart();}));document.getElementById('prevSlide')?.addEventListener('click',()=>{show(current-1);restart();});document.getElementById('nextSlide')?.addEventListener('click',()=>{show(current+1);restart();});function restart(){clearInterval(timer);timer=setInterval(()=>show(current+1),5500);}restart();}
 const form=document.getElementById('contactForm');if(form){form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const status=document.getElementById('formStatus');status.textContent='Your details have been validated. Connect this form to an email or backend endpoint to submit enquiries securely.';});}
});

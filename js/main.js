// Split navigation and shared inner-page banner / Розділена навігація та банер внутрішніх сторінок
const siteNav=document.querySelector('#nav');
if(siteNav){
 const left=document.createElement('div'),right=document.createElement('div');
 left.className='nav-left';right.className='nav-right';
 const links=[...siteNav.querySelectorAll('a')];
 links.forEach(a=>{if(a.textContent.trim()==='Home')return;(/^(News|About|About Me|Live|Music|Repertoire)$/i.test(a.textContent.trim())?left:right).append(a);});
 siteNav.replaceChildren(left,right);
}
/* Move the page heading into its banner / Перенесення заголовка до банера */
if(!document.body.classList.contains('home')){
 const main=document.querySelector('main'),heading=main?.querySelector('h1');
 if(heading){const banner=document.createElement('section');banner.className='page-banner';banner.setAttribute('aria-label','Page introduction');banner.append(heading);main.before(banner);}
}
// Toggle mobile navigation / Перемикання мобільної навігації
const menu=document.querySelector('.menu'),nav=document.querySelector('#nav');
menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav?.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.focus();}});

// Manual campaign carousel / Ручне перемикання промослайдів
const slides=[...document.querySelectorAll('.slide')];
const controls=document.querySelector('.slide-controls');
let current=0;
if(slides.length&&controls){
  controls.hidden=false;
  /* Update active slide and counter / Оновлення активного слайда та лічильника */
const show=(index)=>{
    current=(index+slides.length)%slides.length;
    slides.forEach((slide,i)=>{slide.hidden=i!==current;});
    document.querySelector('#slide-count').textContent=String(current+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0');
  };
  controls.querySelectorAll('[data-step]').forEach(button=>button.addEventListener('click',()=>show(current+Number(button.dataset.step))));
}

// Progressive scroll reveal / Поступова поява під час прокручування
const motionPreference=window.matchMedia('(prefers-reduced-motion: reduce)');
const desktopMotion=window.matchMedia('(min-width: 801px) and (pointer: fine)');
const revealItems=[...document.querySelectorAll('main > .section, main > section:not(.showcase)')];
let revealObserver=null;
/* Configure visibility observer / Налаштування спостерігача видимості */
function configureReveal(){
 revealObserver?.disconnect();
 document.documentElement.classList.remove('motion-ready');
 revealItems.forEach(el=>el.classList.remove('reveal-pending','reveal-visible'));
 if(motionPreference.matches||!('IntersectionObserver' in window))return;
 revealObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove('reveal-pending');entry.target.classList.add('reveal-visible');revealObserver.unobserve(entry.target);}});},{threshold:0,rootMargin:'0px 0px -20px 0px'});
 revealItems.forEach(el=>{if(el.getBoundingClientRect().top>window.innerHeight){el.classList.add('reveal-pending');revealObserver.observe(el);}});
 document.documentElement.classList.add('motion-ready');
}
configureReveal();
motionPreference.addEventListener?.('change',configureReveal);
// Lightweight desktop parallax / Легкий паралакс для комп’ютерів
const showcase=document.querySelector('.showcase');
let framePending=false;
/* Calculate bounded background offset / Обчислення обмеженого зміщення фону */
function paintParallax(){
 framePending=false;
 if(!showcase)return;
 const bounds=showcase.getBoundingClientRect();
 const offset=motionPreference.matches||!desktopMotion.matches||bounds.bottom<0?0:Math.max(-24,Math.min(24,-bounds.top*.08));
 showcase.style.setProperty('--parallax',offset+'px');
}
function scheduleParallax(){if(!framePending){framePending=true;requestAnimationFrame(paintParallax);}}
if(showcase){window.addEventListener('scroll',scheduleParallax,{passive:true});window.addEventListener('resize',scheduleParallax);motionPreference.addEventListener?.('change',scheduleParallax);desktopMotion.addEventListener?.('change',scheduleParallax);scheduleParallax();}

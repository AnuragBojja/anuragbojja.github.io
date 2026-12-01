const menu = document.querySelector('.mobile-nav');
const toggle = document.querySelector('.menu-btn');
function closeMenu(){menu?.classList.remove('open');toggle?.setAttribute('aria-expanded','false');}
toggle?.addEventListener('click',()=>{const open=menu.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
menu?.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu?.classList.contains('open')){closeMenu();toggle.focus();}});
window.matchMedia('(min-width: 821px)').addEventListener('change',e=>{if(e.matches)closeMenu();});
if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}}),{threshold:.05});
  document.querySelectorAll('.project-grid > article,.timeline-item,.skill-card,.portrait').forEach(el=>{el.classList.add('reveal-item');observer.observe(el);});
  document.documentElement.classList.add('motion-ready');
}

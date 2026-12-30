const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(window.gsap && window.ScrollTrigger && !reduce){
 gsap.registerPlugin(ScrollTrigger);
 gsap.from('.entrance',{y:45,opacity:0,duration:1.05,stagger:.13,ease:'power3.out'});
 document.querySelectorAll('[data-reveal]').forEach(e=>gsap.from(e,{y:35,opacity:0,duration:.85,ease:'power2.out',scrollTrigger:{trigger:e,start:'top 89%',once:true}}));
 document.querySelectorAll('[data-parallax]').forEach(e=>gsap.fromTo(e,{yPercent:-5,scale:1.12},{yPercent:5,scale:1.12,ease:'none',scrollTrigger:{trigger:e.parentElement,start:'top bottom',end:'bottom top',scrub:true}}));
 const progress=document.querySelector('.progress');if(progress)gsap.to(progress,{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:true}});
}
document.querySelectorAll('[data-switch]').forEach(group=>group.addEventListener('click',e=>{const b=e.target.closest('button[data-value]');if(!b)return;group.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));let out=document.querySelector(group.dataset.switch);if(!out)return;out.textContent=b.dataset.value;if(b.dataset.color)document.documentElement.style.setProperty('--choice',b.dataset.color);if(window.gsap&&!reduce)gsap.fromTo(out,{opacity:.2,y:8},{opacity:1,y:0,duration:.35});}));
document.querySelectorAll('input[type=range][data-output]').forEach(r=>{let update=()=>{document.querySelector(r.dataset.output).textContent=r.value+r.dataset.unit;document.documentElement.style.setProperty('--range',r.value+'%')};r.addEventListener('input',update);update()});
document.querySelectorAll('[data-gallery]').forEach(g=>{const list=g.querySelector('.gallery-track');g.querySelectorAll('button[data-step]').forEach(b=>b.onclick=()=>list.scrollBy({left:Number(b.dataset.step)*list.clientWidth*.8,behavior:reduce?'instant':'smooth'}))});
document.querySelectorAll('[data-demo-form]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();f.querySelector('[role=status]').textContent='Демонстрация: данные не отправлены.';}));

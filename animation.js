const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const doors=document.getElementById('doors'),main=document.querySelector('main');
main.inert=true;
document.getElementById('open').onclick=()=>{
  doors.classList.add('opening');document.body.classList.add('open');main.inert=false;
  setTimeout(()=>doors.remove(),still?0:1800);
};
const seen=new IntersectionObserver(es=>es.filter(e=>e.isIntersecting).forEach((e,i)=>{seen.unobserve(e.target);setTimeout(()=>e.target.classList.add('in'),still?0:i*130)}),{threshold:.08});
document.querySelectorAll('.reveal').forEach(el=>seen.observe(el));
if(!still){
  const petals=document.getElementById('petals');
  for(let i=0;i<10;i++){const p=document.createElement('i');p.style.cssText=`left:${i*10+3}%;animation-duration:${9+i%5*2}s;animation-delay:-${i*2.3}s`;petals.append(p)}
  // gentle parallax on the illustrations
  addEventListener('scroll',()=>document.querySelectorAll('.par').forEach(el=>{const r=el.parentElement.getBoundingClientRect();el.style.translate=`0 ${Math.max(-18,Math.min(18,r.top*.04))}px`}),{passive:true});
}
// scroll progress bar
const bar=document.body.appendChild(Object.assign(document.createElement('div'),{id:'progress'}));
addEventListener('scroll',()=>{bar.style.scale=`${scrollY/(document.documentElement.scrollHeight-innerHeight)} 1`},{passive:true});

// scroll cue: tap to go down, hides itself once the guest has started scrolling
const cue=document.getElementById('cue');
cue.onclick=()=>document.querySelector('main > section:nth-of-type(2)').scrollIntoView({behavior:still?'auto':'smooth'});
const checkCue=()=>cue.classList.toggle('gone',scrollY>60);
addEventListener('scroll',checkCue,{passive:true});checkCue();

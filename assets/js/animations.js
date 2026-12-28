// All decorative motion is optional; content remains visible without GSAP.
const motionQuery = matchMedia("(prefers-reduced-motion: reduce)");
let activeReveals = [];
function refreshReveals(scope=document) {
  if (motionQuery.matches || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  activeReveals=activeReveals.filter(item=>{
    if(!document.contains(item.element)){item.animation.scrollTrigger?.kill();item.animation.kill();return false;}return true;
  });
  scope.querySelectorAll(".reveal:not([data-motion-ready])").forEach(el=>{
    el.dataset.motionReady="true";
    const animation=gsap.fromTo(el,{y:22,opacity:.15},{y:0,opacity:1,duration:.7,ease:"power2.out",clearProps:"transform,opacity",scrollTrigger:{trigger:el,start:"top 94%",once:true}});
    activeReveals.push({element:el,animation});
  });
  ScrollTrigger.refresh();
}
function initAnimations(){
  if(motionQuery.matches || !window.gsap || !window.ScrollTrigger)return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.fromTo(".hero-anim",{opacity:0,y:24},{opacity:1,y:0,duration:.85,stagger:.12,ease:"power3.out",clearProps:"transform,opacity"});
  document.querySelectorAll("[data-count]").forEach(el=>{
    const state={value:0},goal=Number(el.dataset.count);
    gsap.to(state,{value:goal,duration:1.2,ease:"power2.out",scrollTrigger:{trigger:el,start:"top 95%",once:true},onUpdate:()=>el.textContent=Math.round(state.value)});
  });
  // Subtle parallax for the coding illustration; disabled on small screens.
  gsap.matchMedia().add("(min-width: 992px)",()=>{
    gsap.to(".parallax-visual",{y:30,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:true}});
  });
  refreshReveals();
}
motionQuery.addEventListener("change",e=>{
  if(e.matches&&window.gsap){ScrollTrigger.getAll().forEach(t=>t.kill());gsap.killTweensOf(".hero-anim,.reveal,.parallax-visual");gsap.set(".hero-anim,.reveal,.parallax-visual",{clearProps:"opacity,transform"});document.querySelectorAll("[data-count]").forEach(el=>el.textContent=el.dataset.count);}
});

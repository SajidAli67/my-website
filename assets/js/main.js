"use strict";
const $=(s,scope=document)=>scope.querySelector(s);
const $$=(s,scope=document)=>[...scope.querySelectorAll(s)];
const escapeHTML=(s="")=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const icon=(name)=>'<i data-lucide="'+name+'"></i>';
const icons=()=>window.lucide?.createIcons();
const serviceData=[
 ["code-2","Custom web application development","Tailored web applications built around business workflows."],
 ["layers-3","Laravel & PHP development","Maintainable Laravel and PHP solutions for modern applications."],
 ["plug","Backend & REST API development","Backend services and integrations connecting systems and data."],
 ["building-2","ERP & POS systems","Business management and point-of-sale application development."],
 ["shopping-cart","E-commerce development","Online shopping experiences and commerce integrations."],
 ["calendar-days","Booking & management systems","Digital tools for organizing bookings and operational workflows."],
 ["database","Database design & integration","Structured data models, queries, and integrations."],
 ["sparkles","AI & automation integration","AI-enabled features and automation using connected services."]
];
let PROJECTS=[],SKILLS={groups:[],technologies:{},projectSkillFilters:[]},SITE_CONFIG={};
let activeSkill="All",activeCategory="All Projects",activeTechnology="All technologies",limit=6,pageSize=6,query="";
const categories=["All Projects","Business Applications","E-commerce","Corporate Websites","Booking and Transport","Healthcare","Other Projects"];
const normalizeSkill=s=>String(s).trim().toLowerCase().replace(/[^a-z0-9]/g,"").replace(/^vuejs3$|^vuejs$/,"vue3").replace(/^html$/,"html5").replace(/^css$/,"css3");
function techMarkup(name){
  const tech=SKILLS.technologies[name]||Object.entries(SKILLS.technologies).find(([key])=>normalizeSkill(key)===normalizeSkill(name))?.[1];
  if(tech?.logo)return '<img class="tech-logo'+(tech.contrast?' tech-contrast':'')+'" src="'+escapeHTML(tech.logo)+'" alt="" width="24" height="24" loading="lazy">';
  return '<span class="tech-generic">'+icon(tech?.icon||"code-2")+'</span>';
}
function filters(el,labels,current,onClick){
  el.replaceChildren();
  labels.forEach(label=>{
    const btn=document.createElement("button");
    btn.type="button";btn.textContent=label;btn.className="filter-btn"+(label===current?" active":"");btn.setAttribute("aria-pressed",String(label===current));btn.addEventListener("click",()=>onClick(label));el.append(btn);
  });
}
function projectTags(items=[]){
  return '<div class="project-stack">'+items.map(s=>'<button type="button" class="stack-tag" data-filter-tech="'+escapeHTML(s)+'" title="Filter projects by '+escapeHTML(s)+'">'+techMarkup(s)+'<span>'+escapeHTML(s)+'</span></button>').join("")+'</div>';
}
function renderSkills(){
  filters($("#skillFilters"),["All",...SKILLS.groups.map(s=>s.filter)],activeSkill,x=>{activeSkill=x;renderSkills();});
  $("#skillGrid").innerHTML=SKILLS.groups.filter(s=>activeSkill==="All"||activeSkill===s.filter).map(s=>'<div class="col-md-6 col-lg-4 reveal"><article class="skill-card"><div class="skill-card-heading"><div class="skill-icon">'+icon(s.icon)+'</div><div><h3>'+escapeHTML(s.name)+'</h3>'+(s.note?'<small class="muted">'+escapeHTML(s.note)+'</small>':"")+'</div></div><div class="skill-tiles">'+s.items.map(item=>'<button type="button" class="skill-tile" data-skill-project="'+escapeHTML(item)+'" title="Browse projects using '+escapeHTML(item)+'">'+techMarkup(item)+'<span>'+escapeHTML(item)+'</span></button>').join("")+'</div></article></div>').join("");
  $$("[data-skill-project]").forEach(btn=>btn.addEventListener("click",()=>{setTechnology(btn.dataset.skillProject,true);}));
  icons();refreshReveals($("#skillGrid"));
}
function renderServices(){
  $("#serviceGrid").innerHTML=serviceData.map(([i,t,d])=>'<div class="col-md-6 col-xl-3 reveal"><article class="service-card"><div class="service-icon">'+icon(i)+'</div><h3>'+escapeHTML(t)+'</h3><p>'+escapeHTML(d)+'</p></article></div>').join("");
  icons();
}
function projectImages(p){return Array.isArray(p.screenshots)?p.screenshots:[];}
function placeholder(){return '<div class="project-placeholder">'+icon("image")+'<span>Project screenshot unavailable</span><small>Visit the live website</small></div>';}
function media(p){const image=projectImages(p)[0];return image?'<img src="'+escapeHTML(image)+'" width="1280" height="800" alt="'+escapeHTML(p.name)+' website screenshot" loading="lazy" decoding="async">':placeholder();}
function domain(p){try{return new URL(p.url).hostname.replace(/^www\./,"");}catch{return p.url;}}
function projectCard(p){
  const stack=Array.isArray(p.stack)?p.stack:[];
  return '<div class="col-md-6 col-xl-4 reveal"><article class="project-card"><div class="project-image">'+media(p)+'</div><div class="project-body"><div class="project-kicker">'+escapeHTML(p.category)+'</div><h3>'+escapeHTML(p.name)+'</h3><p>'+escapeHTML(p.description||domain(p))+'</p>'+(stack.length?projectTags(stack):'<div class="stack-empty">Technology stack not yet confirmed</div>')+'<div class="project-actions"><button class="btn btn-outline-custom" type="button" data-project="'+escapeHTML(p.id)+'">View details '+icon("arrow-right")+'</button><a class="text-link" target="_blank" rel="noopener noreferrer" href="'+escapeHTML(p.url)+'">Visit website '+icon("arrow-up-right")+'</a></div></div></article></div>';
}
function matchesTech(p,skill){return skill==="All technologies"||(p.stack||[]).some(s=>normalizeSkill(s)===normalizeSkill(skill));}
function baseMatches(p){
  return (activeCategory==="All Projects"||p.category===activeCategory)&&[p.name,p.category,p.url,p.description||"",...(Array.isArray(p.stack)?p.stack:[])].join(" ").toLowerCase().includes(query);
}
function technologyChoices(){
  const values=[...(SKILLS.projectSkillFilters||[]),...PROJECTS.flatMap(p=>p.stack||[]),...(activeTechnology!=="All technologies"?[activeTechnology]:[])];
  return ["All technologies",...values.filter((v,i,a)=>a.findIndex(x=>normalizeSkill(x)===normalizeSkill(v))===i)];
}
function setTechnology(name,fromSkills=false){
  activeTechnology=name;limit=pageSize;
  if(fromSkills){activeCategory="All Projects";query="";$("#projectSearch").value="";renderProjectFilters();}
  renderTechnologyFilters();renderProjects();
  if(fromSkills)$("#projects").scrollIntoView({behavior:motionQuery.matches?"instant":"smooth"});
}
function renderTechnologyFilters(){
  const el=$("#technologyFilters");el.replaceChildren();
  const base=PROJECTS.filter(baseMatches);
  technologyChoices().forEach(name=>{
    const count=base.filter(p=>matchesTech(p,name)).length;
    const btn=document.createElement("button");btn.type="button";btn.className="filter-btn technology-chip"+(normalizeSkill(name)===normalizeSkill(activeTechnology)?" active":"");
    btn.setAttribute("aria-pressed",String(normalizeSkill(name)===normalizeSkill(activeTechnology)));
    btn.innerHTML=(name==="All technologies"?icon("layers-3"):techMarkup(name))+'<span>'+escapeHTML(name)+'</span><span class="tech-count">'+count+'</span>';
    btn.addEventListener("click",()=>setTechnology(name));el.append(btn);
  });
  icons();
}
function renderProjects(){
  const valid=PROJECTS.filter(p=>baseMatches(p)&&matchesTech(p,activeTechnology)).sort((a,b)=>Number(a.position??Number.MAX_SAFE_INTEGER)-Number(b.position??Number.MAX_SAFE_INTEGER)||Number(projectImages(b).length>0)-Number(projectImages(a).length>0));
  const shown=Math.min(valid.length,limit);
  $("#resultsLabel").textContent="Showing "+shown+" of "+valid.length+" projects"+(valid.length!==PROJECTS.length?" · "+PROJECTS.length+" total":"");
  const explanation=activeTechnology!=="All technologies"?"No projects are currently tagged with "+activeTechnology+" in this selection.":"No projects match your search. Try a different category or keyword.";
  $("#projectGrid").innerHTML=valid.length?valid.slice(0,limit).map(projectCard).join(""):'<div class="col-12"><div class="empty-state">'+icon("search")+'<p>'+escapeHTML(explanation)+'</p><button type="button" class="btn btn-outline-custom" id="clearProjectFilters">Clear filters</button></div></div>';
  $("#showMore").hidden=limit>=valid.length;$("#showAll").hidden=limit>=valid.length;
  if(limit<valid.length){$("#showMore").innerHTML='Load more projects ('+Math.min(pageSize,valid.length-limit)+') '+icon("chevron-down");$("#showAll").textContent="View all "+valid.length+" projects";}
  $$("#projectGrid [data-project]").forEach(btn=>btn.addEventListener("click",()=>openProject(btn.dataset.project)));
  $$("#projectGrid [data-filter-tech]").forEach(btn=>btn.addEventListener("click",()=>{setTechnology(btn.dataset.filterTech);$(".project-filter-panel").scrollIntoView({block:"start",behavior:motionQuery.matches?"instant":"smooth"});}));
  $$(".project-image img").forEach(img=>img.addEventListener("error",()=>{img.parentElement.innerHTML=placeholder();icons();}));
  $("#clearProjectFilters")?.addEventListener("click",()=>{activeCategory="All Projects";activeTechnology="All technologies";query="";$("#projectSearch").value="";limit=pageSize;renderProjectFilters();renderTechnologyFilters();renderProjects();});
  icons();refreshReveals($("#projectGrid"));
}
function renderProjectFilters(){filters($("#projectFilters"),[...new Set([...categories,...PROJECTS.map(p=>p.category)])],activeCategory,x=>{activeCategory=x;limit=pageSize;renderProjectFilters();renderTechnologyFilters();renderProjects();});}
function details(label,value){
  const content=Array.isArray(value)&&value.length?'<ul>'+value.map(x=>'<li>'+escapeHTML(x)+'</li>').join("")+'</ul>':'<p>'+escapeHTML(Array.isArray(value)?"Details not yet provided.":value||"Details not yet provided.")+'</p>';
  return '<h3>'+label+'</h3>'+content;
}
function openProject(id){
  const p=PROJECTS.find(x=>x.id===id);if(!p)return;
  $("#modalTitle").textContent=p.name;
  const images=projectImages(p);
  const gallery=images.length?images.map(src=>'<div class="modal-image"><img src="'+escapeHTML(src)+'" alt="'+escapeHTML(p.name)+' project screenshot"></div>').join(""):'<div class="modal-image">'+placeholder()+'</div>';
  const technology='<h3>Technologies used</h3>'+((p.stack||[]).length?projectTags(p.stack):'<p>Technology stack not yet confirmed.</p>')+(p.stackNotes?'<p class="stack-note">'+escapeHTML(p.stackNotes)+'</p>':'');
  $("#modalContent").innerHTML='<div class="row g-4"><div class="col-lg-7">'+gallery+'<div class="d-flex flex-wrap gap-2"><a class="btn btn-primary" href="'+escapeHTML(p.url)+'" target="_blank" rel="noopener noreferrer">Visit live website '+icon("arrow-up-right")+'</a>'+(p.dashboard?'<a class="btn btn-outline-custom" target="_blank" rel="noopener noreferrer" href="'+escapeHTML(p.dashboard)+'">View dashboard '+icon("external-link")+'</a>':"")+'</div></div><div class="col-lg-5"><div class="modal-data"><div class="project-kicker">'+escapeHTML(p.category)+'</div>'+details("Overview",p.description||p.name+" — "+domain(p))+technology+details("Business purpose",p.purpose)+details("Key features",p.features)+details("My role and contributions",p.role)+details("Implementation and challenges",p.challenges)+'</div></div></div>';
  $("#modalContent").querySelectorAll("[data-filter-tech]").forEach(btn=>btn.addEventListener("click",()=>{bootstrap.Modal.getOrCreateInstance($("#projectModal")).hide();setTechnology(btn.dataset.filterTech);}));
  icons();bootstrap.Modal.getOrCreateInstance($("#projectModal")).show();
}
function toast(message){$("#noticeText").textContent=message;bootstrap.Toast.getOrCreateInstance($("#noticeToast"),{delay:4500}).show();}
function setTheme(theme){document.documentElement.dataset.theme=theme;document.documentElement.dataset.bsTheme=theme;try{localStorage.setItem("sajid-theme",theme);}catch{}$("#themeToggle").innerHTML=icon(theme==="dark"?"sun":"moon");$("#themeToggle").setAttribute("aria-label","Switch to "+(theme==="dark"?"light":"dark")+" theme");icons();}
function composeMessage(data){return "Hello Sajid,\n\nI am contacting you via your portfolio.\n\nFull name: "+data.name+"\nEmail: "+data.email+"\n\nMessage:\n"+data.message;}
function contactURL(data,config=SITE_CONFIG){
  if(!/^\d{7,15}$/.test(config.whatsapp))return null;
  return "https://wa.me/"+config.whatsapp+"?text="+encodeURIComponent(composeMessage(data));
}
function formStatus(text,type){const status=$("#formStatus");status.textContent=text;status.className="form-status "+type;}
function setupContact(){
  const form=$("#contactForm");form.addEventListener("submit",e=>{
    e.preventDefault();if(!form.reportValidity())return;
    const data=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,String(v).trim()]));
    if(["name","email","message"].some(k=>!data[k])){formStatus("Please complete all required fields.","error");return;}
    const url=contactURL(data);
    if(!url){formStatus("WhatsApp number is not configured.","error");return;}
    window.open(url,"_blank","noopener,noreferrer");formStatus("WhatsApp is opening with your message ready to review and send.","success");
  });
}
function setupNavigation(){
  const links=$$(".nav-link");const sections=links.map(link=>$(link.getAttribute("href"))).filter(Boolean);
  const update=()=>{
    const y=window.scrollY;$("#siteHeader").classList.toggle("scrolled",y>15);$("#backTop").classList.toggle("visible",y>500);
    let current=sections[0];for(const s of sections){if(s.getBoundingClientRect().top<=155)current=s;}
    links.forEach(a=>{const active=a.getAttribute("href")==="#"+current.id;a.classList.toggle("active",active);if(active)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current");});
  };
  window.addEventListener("scroll",update,{passive:true});update();
  links.forEach(a=>a.addEventListener("click",()=>{const collapse=$("#navLinks");if(collapse.classList.contains("show"))bootstrap.Collapse.getOrCreateInstance(collapse).hide();}));
  $("#backTop").addEventListener("click",()=>window.scrollTo({top:0,behavior:motionQuery.matches?"instant":"smooth"}));
}
document.addEventListener("DOMContentLoaded",async()=>{
  const data=await loadPortfolioData();PROJECTS=data.projects;SKILLS=data.skills;SITE_CONFIG=data.config;
  pageSize=Math.max(1,Number(SITE_CONFIG.projectsPerPage)||6);limit=pageSize;
  $("#projectTotal").textContent=PROJECTS.length;$("#heroProjectCount").textContent=PROJECTS.length;$("#heroProjectCount").dataset.count=PROJECTS.length;
  setTheme(document.documentElement.dataset.theme||"dark");$("#themeToggle").addEventListener("click",()=>setTheme(document.documentElement.dataset.theme==="dark"?"light":"dark"));
  renderSkills();renderServices();renderProjectFilters();renderTechnologyFilters();renderProjects();
  $("#projectSearch").addEventListener("input",e=>{query=e.target.value.trim().toLowerCase();limit=pageSize;renderTechnologyFilters();renderProjects();});
  $("#showMore").addEventListener("click",()=>{limit+=pageSize;renderProjects();});
  $("#showAll").addEventListener("click",()=>{limit=PROJECTS.length;renderProjects();});
  $$(".cv-link").forEach(btn=>btn.addEventListener("click",()=>{if(SITE_CONFIG.cv){const a=document.createElement("a");a.href=SITE_CONFIG.cv;a.download="Sajid-Ali-CV.pdf";a.click();}else toast("The CV file has not been added yet.");}));
  $("#year").textContent=new Date().getFullYear();
  setupNavigation();setupContact();icons();initAnimations();
});

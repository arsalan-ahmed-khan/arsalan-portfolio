const projects=[
{name:"LeafLens",type:"AI-POWERED TOMATO LEAF DISEASE CLASSIFICATION",description:"An AI-based web application that classifies tomato leaf diseases across 10 classes using a fine-tuned MobileNetV2 model trained on the PlantVillage dataset. The model achieved 86.31% test accuracy on 3,645 test images and was optimized for edge deployment with TensorFlow Lite, reducing its size from approximately 21.9 MB to 2.44 MB. A Flask prediction API powers the React frontend.",tech:["Python","TensorFlow","MobileNetV2","Transfer Learning","TensorFlow Lite","Flask","React"],demo:"https://leaf-lens-gamma-ten.vercel.app/",source:"https://github.com/arsalan-ahmed-khan/LeafLens"},{name:"MediQuest",type:"AI-BASED CPR TRAINING · TEAM PROJECT",description:"An AI-Based CPR Training Platform. The project includes an AI-powered voice guidance workflow for real-time CPR training and a React Native training guide covering compression techniques, rescue breathing and emergency response protocols.",tech:["React Native","JavaScript","Voice API"],demo:"https://mediquest-949j.vercel.app/",source:"https://github.com/arsalan-ahmed-khan/mediquest"},
{name:"TaskFlow",type:"FULL-STACK TASK MANAGEMENT APPLICATION",description:"A task management application with a responsive frontend, Flask API and MongoDB database. The application supports task creation, viewing, editing and deletion, with task status and priority tracking.",tech:["Python","Flask","MongoDB","HTML","Tailwind CSS","JavaScript"],demo:"https://taskflow-frontend-taupe-mu.vercel.app/",source:"https://github.com/arsalan-ahmed-khan/TaskFlow"},
{name:"Maher Enterprises",type:"FREELANCE PROJECT · CLIENT WEBSITE",description:"A freelance website project for Maher Enterprises. Visit the live website to see the completed client website.",tech:["Freelance","Web Development"],demo:"https://maher-enterprises-website.vercel.app/",source:""},
{name:"Cafe Management System",type:"ACADEMIC MINI PROJECT",description:"A cafe management system with an analytics dashboard for sales, orders and revenue tracking. The project also includes role-based access, POS integration, order tracking and wallet payment features through REST APIs.",tech:["HTML","CSS","JavaScript","Node.js","MongoDB","REST APIs"],demo:"",source:"https://github.com/arsalan-ahmed-khan/cafe-management"},
{name:"Student Management System",type:"LARAVEL ACADEMIC DASHBOARD",description:"A Laravel-based academic dashboard with CRUD operations and secure file storage using MySQL. It uses Blade for dynamic interfaces and Eloquent ORM for database operations.",tech:["Laravel","PHP","MySQL","Blade","Eloquent ORM"],demo:"",source:"https://github.com/arsalan-ahmed-khan/in-house-project"},

];
const $=id=>document.getElementById(id),grid=$("projectGrid"),modal=$("projectModal");let lastFocused=null;
function openProject(i){const p=projects[i];if(!p)return;lastFocused=document.activeElement;$("modalKicker").textContent=`PROJECT FILE / 0${i+1} — ${p.type}`;$("modalTitle").textContent=p.name;$("modalDescription").textContent=p.description;$("modalTech").replaceChildren(...p.tech.map(t=>{const s=document.createElement("span");s.textContent=t;return s;}));const actions=[];if(p.demo){const a=document.createElement("a");a.href=p.demo;a.target="_blank";a.rel="noopener noreferrer";a.textContent="LIVE WEBSITE ↗";actions.push(a);}if(p.source){const a=document.createElement("a");a.href=p.source;a.target="_blank";a.rel="noopener noreferrer";a.className="secondary";a.textContent="SOURCE CODE ↗";actions.push(a);}$("modalActions").replaceChildren(...actions);modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";}
function closeProject(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow="";if(lastFocused)lastFocused.focus();}
projects.forEach((p,i)=>{const c=document.createElement("article");c.className="project-card";c.tabIndex=0;c.setAttribute("role","button");c.setAttribute("aria-label",`Open ${p.name} project details`);const top=document.createElement("div");top.className="card-top";const t=document.createElement("span");t.textContent=p.type;const n=document.createElement("span");n.textContent=`0${i+1} / 06`;top.append(t,n);const h=document.createElement("h3");h.textContent=p.name;const d=document.createElement("p");d.textContent=p.description;const b=document.createElement("div");b.className="card-bottom";b.innerHTML="<span>OPEN PROJECT FILE</span><span>↗</span>";c.append(top,h,d,b);c.addEventListener("pointermove",e=>{const r=c.getBoundingClientRect();c.style.setProperty("--mx",`${e.clientX-r.left}px`);c.style.setProperty("--my",`${e.clientY-r.top}px`);});c.addEventListener("click",()=>openProject(i));c.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openProject(i);}});grid.append(c);});
// Six-planet orbital animation. One RAF loop updates all planets from their own orbit radius.
const solar=$("solar");
const planetButtons=[...solar.querySelectorAll(".planet")];
const orbitRings=[...solar.querySelectorAll(".orbit")];
const orbitAngles=[-Math.PI/2,0.7,2.35,Math.PI,4.65,5.55];
const orbitRates=[0.00042,-0.00031,0.00024,-0.00018,0.00014,0.00011];
const reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let orbitFrame=0;
let previousFrame=0;
planetButtons.forEach(button=>button.addEventListener("click",event=>{
 event.preventDefault();
 event.stopPropagation();
 openProject(Number(button.dataset.project));
}));
function renderOrbits(timestamp){
 const bounds=solar.getBoundingClientRect();
 const centerX=solar.clientWidth/2;
 const centerY=solar.clientHeight/2;
 if(previousFrame){
  const delta=Math.min(timestamp-previousFrame,40);
  if(!reducedMotion)orbitAngles.forEach((angle,i)=>{orbitAngles[i]=angle+delta*orbitRates[i];});
 }
 previousFrame=timestamp;
 planetButtons.forEach((button,i)=>{
  const ring=orbitRings[i];
  if(!ring)return;
  const radiusX=ring.offsetWidth/2;
  const radiusY=ring.offsetHeight/2;
  const angle=orbitAngles[i];
  button.style.left=(centerX+Math.cos(angle)*radiusX)+"px";
  button.style.top=(centerY+Math.sin(angle)*radiusY)+"px";
  button.style.zIndex=String(8+Math.round((Math.sin(angle)+1)*5));
 });
 if(!reducedMotion)orbitFrame=requestAnimationFrame(renderOrbits);
}
function restartOrbitAnimation(){
 cancelAnimationFrame(orbitFrame);
 previousFrame=0;
 renderOrbits(performance.now());
}
restartOrbitAnimation();
window.addEventListener("resize",restartOrbitAnimation,{passive:true});
document.querySelectorAll("[data-close]").forEach(x=>x.addEventListener("click",closeProject));document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(modal.classList.contains("open"))closeProject();toggleOracle(false);}});$("sunButton").addEventListener("click",()=>$("about").scrollIntoView({behavior:"smooth"}));
const nav=$("nav"),menu=$("menuBtn");menu.addEventListener("click",()=>{const v=nav.classList.toggle("show");menu.setAttribute("aria-expanded",String(v));});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("show");menu.setAttribute("aria-expanded","false");}));document.addEventListener("pointermove",e=>{const a=$("ambient");a.style.left=e.clientX+"px";a.style.top=e.clientY+"px";},{passive:true});
const oracle=$("oracle"),messages=$("oracleMessages");function toggleOracle(force){const show=typeof force==="boolean"?force:!oracle.classList.contains("open");oracle.classList.toggle("open",show);oracle.setAttribute("aria-hidden",String(!show));if(show)$("oracleInput").focus();}$("oracleLaunch").addEventListener("click",()=>toggleOracle());$("oracleClose").addEventListener("click",()=>toggleOracle(false));function addMessage(text,who){const e=document.createElement("div");e.className=`message ${who}`;e.textContent=text;messages.append(e);messages.scrollTop=messages.scrollHeight;}function answer(q){q=q.toLowerCase();if(/project|work|built|mediquest|taskflow|maher|cafe|student|leaflens|leaf lens/.test(q))return"The archive features six projects: LeafLens, MediQuest, TaskFlow, Maher Enterprises, Cafe Management System and Student Management System. LeafLens is an AI-powered tomato leaf disease classifier using MobileNetV2, with 86.31% test accuracy and a TensorFlow Lite optimized model. Select a planet or project card to see details and available links.";if(/experience|intern|hertzsoft|iit|ecell|career/.test(q))return"The experience section lists a current Junior Full-Stack Developer role at Hertzsoft Technologies (since 1 December 2026), a Project Intern role at IIT Dharwad (August 2025–April 2026), and Head of Content & Information at E-Cell, FCRIT (2024–2026).";if(/skill|technology|stack|language/.test(q))return"The published skills include Python, Java, JavaScript, HTML, CSS, React, MySQL, Data Structures and Algorithms, Machine Learning and OOP.";if(/education|college|degree|cgpa|ielts/.test(q))return"Arsalan is pursuing a B.Tech in Information Technology with Honors in Cybersecurity at Fr. Conceicao Rodrigues Institute of Technology (2023–2027). The listed CGPA is 7.54/10 and IELTS Academic overall band is 7.0.";if(/resume|cv/.test(q))return"You can open or download the resume using the RESUME link in the top navigation or the download button in the Contact section.";if(/contact|email|hire|linkedin|github/.test(q))return"Use the Contact section to reach out by email, or open the GitHub and LinkedIn links there.";if(/hello|hi|hey/.test(q))return"Hey! Ask me about the projects, experience, skills, education or contact details shown on this portfolio.";return"I can answer questions about the information published here: projects, experience, skills, education, resume and contact.";}function ask(q){q=q.trim();if(!q)return;addMessage(q,"user");addMessage(answer(q),"bot");}$("oracleForm").addEventListener("submit",e=>{e.preventDefault();const i=$("oracleInput");ask(i.value);i.value="";i.focus();});document.querySelectorAll("[data-prompt]").forEach(b=>b.addEventListener("click",()=>ask(b.dataset.prompt)));

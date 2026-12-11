/* ===== Masooma Ali Portfolio: script.js ===== */

/* PORTFOLIO LIST: ["Title", "Filter (Posters / Social / Logos)", "Label shown on tile", "image path"] */
var items=[
  ["The Coffee Chapter","Social","Social Media","images/coffee-chapter.jpg"],
  ["Cooking Class Poster","Posters","Poster","images/cooking-class.jpg"],
  ["Little Bag, Big Vibes","Social","Social Media","images/handbag-promo.jpg"],
  ["Coffee Shop Case Study","Posters","Poster","images/coffee-case-study.jpg"],
  ["Hamburger Deal Flyer","Social","Social Media","images/hamburger-flyer.jpg"],
  ["This Is Not The End","Posters","Poster","images/this-is-not-the-end.jpg"],
  ["V Beauty Logo","Logos","Logo","images/v-beauty-logo.jpg"],
  ["Creativity Logo","Logos","Logo","images/creativity-logo.jpg"]
];

/* Build portfolio tiles */
var w=document.getElementById("work");
items.forEach(function(i){var d=document.createElement("div");d.className="tile";d.dataset.c=i[1];var im=document.createElement("img");im.src=i[3];im.alt=i[0];im.loading="lazy";var cp=document.createElement("div");cp.className="cap";cp.innerHTML="<b>"+i[0]+"</b><span>"+i[2]+"</span>";d.appendChild(im);d.appendChild(cp);d.onclick=function(){lbi.src=i[3];lbi.alt=i[0];lb.classList.add("on")};w.appendChild(d)});

/* Image viewer (click a design to enlarge, click again or press Esc to close) */
var lb=document.getElementById("lb"),lbi=document.getElementById("lbi");
lb.onclick=function(){lb.classList.remove("on")};
addEventListener("keydown",function(e){if(e.key=="Escape")lb.classList.remove("on")});

/* Case study image */
var cs=document.getElementById("csimg"),it=items.filter(function(i){return i[0]=="Coffee Shop Case Study"})[0];
if(cs&&it){cs.src=it[3];cs.onclick=function(){lbi.src=it[3];lb.classList.add("on")}}

/* Portfolio filter buttons */
document.querySelectorAll(".filters button").forEach(function(b){b.onclick=function(){document.querySelectorAll(".filters button").forEach(function(x){x.classList.remove("on")});b.classList.add("on");document.querySelectorAll(".tile").forEach(function(t){t.style.display=(b.dataset.f=="all"||t.dataset.c==b.dataset.f)?"":"none"})}});

/* Service cards open/close */
document.querySelectorAll(".glass").forEach(function(g){g.onclick=function(){g.classList.toggle("open")}});

/* Skill bars fill when scrolled into view */
var done=false;
function fill(){if(done)return;var s=document.getElementById("skills").getBoundingClientRect();if(s.top<innerHeight*.8){done=true;document.querySelectorAll(".bar").forEach(function(b){b.querySelector(".fill").style.width=b.dataset.v+"%"})}}
addEventListener("scroll",fill);fill();

/* Fade-in on scroll */
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){var t=x.target;t.classList.add("in");io.unobserve(t);setTimeout(function(){t.classList.add("done");t.style.transitionDelay=""},1300)}})},{threshold:.12});
document.querySelectorAll("section .wrap>*,.step,.glass,.tile").forEach(function(el,i){if(el.closest(".hero"))return;el.classList.add("reveal");el.style.transitionDelay=(i%4)*80+"ms";io.observe(el)});

/* Typing text in hero */
var roles=["Freelance Graphic Designer","Poster Designer","Logo Designer","Social Media Designer"],ri=0,ci=roles[0].length,del=false,tp=document.getElementById("typed");
function type(){var r=roles[ri];if(!del){ci++;tp.textContent=r.slice(0,ci);if(ci>=r.length){del=true;return setTimeout(type,1600)}}else{ci--;tp.textContent=r.slice(0,ci);if(ci<=0){del=false;ri=(ri+1)%roles.length}}setTimeout(type,del?40:80)}
setTimeout(type,1800);

/* Background particles (react to mouse / finger) */
(function(){
if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
var cv=document.getElementById("bg"),x=cv.getContext("2d"),W,H,P=[],m={x:-999,y:-999},dpr=Math.min(devicePixelRatio||1,2);
function rs(){W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);var n=Math.min(70,Math.floor(W*H/16000));P=[];for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.45,vy:(Math.random()-.5)*.45,r:Math.random()*1.8+.8})}
rs();addEventListener("resize",rs);
addEventListener("mousemove",function(e){m.x=e.clientX;m.y=e.clientY});
addEventListener("touchmove",function(e){m.x=e.touches[0].clientX;m.y=e.touches[0].clientY},{passive:true});
function d(){x.clearRect(0,0,W,H);for(var i=0;i<P.length;i++){var p=P[i];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fillStyle="rgba(143,200,240,.6)";x.fill();
for(var j=i+1;j<P.length;j++){var q=P[j],dx=p.x-q.x,dy=p.y-q.y,ds=Math.sqrt(dx*dx+dy*dy);if(ds<130){x.strokeStyle="rgba(143,200,240,"+(.22*(1-ds/130))+")";x.lineWidth=1;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}
var mx=p.x-m.x,my=p.y-m.y,md=Math.sqrt(mx*mx+my*my);if(md<160){x.strokeStyle="rgba(59,153,218,"+(.6*(1-md/160))+")";x.beginPath();x.moveTo(p.x,p.y);x.lineTo(m.x,m.y);x.stroke();p.x+=mx/md*.5;p.y+=my/md*.5}}
requestAnimationFrame(d)}
d();
})();

/* Scroll progress bar, header shadow, back-to-top button */
var pg=document.getElementById("prog"),hd=document.querySelector("header"),tb=document.getElementById("top");
addEventListener("scroll",function(){var h=document.documentElement.scrollHeight-innerHeight;pg.style.width=(h>0?scrollY/h*100:0)+"%";hd.classList.toggle("sc",scrollY>20);tb.classList.toggle("show",scrollY>500)});

/* Light that follows the mouse on service cards */
document.querySelectorAll(".glass").forEach(function(g){g.addEventListener("mousemove",function(e){var r=g.getBoundingClientRect();g.style.setProperty("--mx",(e.clientX-r.left)+"px");g.style.setProperty("--my",(e.clientY-r.top)+"px")})});

/* Contact form: opens the visitor's email app with the message ready */
document.getElementById("f").onsubmit=function(e){e.preventDefault();var g=function(i){return document.getElementById(i).value},a=document.createElement("a");a.href="mailto:masoomamali03@gmail.com?subject="+encodeURIComponent(g("s")||"Project inquiry")+"&body="+encodeURIComponent(g("m")+"\n\nFrom: "+g("n")+" ("+g("e")+")");a.target="_top";a.click();document.getElementById("ok").textContent="Opening your email app. You can also write to me directly at masoomamali03@gmail.com"};
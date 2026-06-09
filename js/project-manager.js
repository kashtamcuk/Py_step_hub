document.addEventListener("DOMContentLoaded", () => {

let projects = JSON.parse(localStorage.getItem("pystep_projects")) || [];

const grid = document.querySelector(".projects-grid");
const createBtn = document.querySelector(".hero .primary-btn");
const viewBtn = document.querySelector(".hero .secondary-btn");

function save(){
localStorage.setItem("pystep_projects",JSON.stringify(projects));
}

function fixUrl(url){
if(!url) return "";
if(url.startsWith("http")) return url;
return "https://"+url;
}

function renderProjects(){
if(!grid) return;
grid.innerHTML="";
projects.forEach(p=>{
const card=document.createElement("div");
card.className="project-card";

card.innerHTML=`
<div class="delete-btn">🗑</div>
<img src="${p.img||'images/default.jpg'}">
<div class="project-content">
<h3>${p.title}</h3>
<p>${p.desc}</p>
</div>
`;

card.addEventListener("click",(e)=>{
if(e.target.classList.contains("delete-btn"))return;
openProject(p);
});

card.querySelector(".delete-btn").addEventListener("click",(e)=>{
e.stopPropagation();
deleteProject(p.id);
});

grid.appendChild(card);
});
}

function deleteProject(id){
projects=projects.filter(p=>p.id!==id);
save();
renderProjects();
}

function openProject(p){
const overlay=document.createElement("div");
overlay.className="overlay";

overlay.innerHTML=`
<div class="modal">
<button class="close">✖</button>
<h1>${p.title}</h1>
<img src="${p.img||''}" style="width:100%;border-radius:12px;margin:15px 0;">
<p>${p.desc}</p>
<div class="links">
${p.site?`<a href="${fixUrl(p.site)}" target="_blank">🌐 Сайт</a>`:""}
${p.github?`<a href="${fixUrl(p.github)}" target="_blank">💻 GitHub</a>`:""}
${p.drive?`<a href="${fixUrl(p.drive)}" target="_blank">📁 Drive</a>`:""}
</div>
</div>
`;

document.body.appendChild(overlay);
overlay.querySelector(".close").onclick=()=>overlay.remove();
}

function openCreateForm(){

const overlay=document.createElement("div");
overlay.className="overlay";

overlay.innerHTML=`
<div class="modal">
<h2>Створити проєкт</h2>
<input id="title" placeholder="Назва">
<textarea id="desc" placeholder="Опис"></textarea>
<input id="img" placeholder="Зображення URL">
<input id="site" placeholder="Сайт">
<input id="github" placeholder="GitHub">
<input id="drive" placeholder="Drive">
<button id="save">Створити</button>
<button id="close">Закрити</button>
</div>
`;

document.body.appendChild(overlay);

overlay.querySelector("#close").onclick=()=>overlay.remove();

overlay.querySelector("#save").onclick=()=>{

const newProject={
id:Date.now(),
title:overlay.querySelector("#title").value,
desc:overlay.querySelector("#desc").value,
img:overlay.querySelector("#img").value,
site:overlay.querySelector("#site").value,
github:overlay.querySelector("#github").value,
drive:overlay.querySelector("#drive").value
};

if(!newProject.title)return alert("Введи назву!");

projects.push(newProject);
save();
overlay.remove();
renderProjects();
};

}

if(createBtn){
createBtn.addEventListener("click",openCreateForm);
}

if(viewBtn){
viewBtn.addEventListener("click",()=>{
document.querySelector(".projects-section")?.scrollIntoView({behavior:"smooth"});
});
}

renderProjects();

});
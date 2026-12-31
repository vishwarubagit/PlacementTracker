const defaultMissions=[
 {id:1,title:"Solve 2 aptitude questions",desc:"Practice percentages, averages or reasoning.",xp:20,icon:"🧠"},
 {id:2,title:"Write one Java coding solution",desc:"Arrays, strings, loops or problem solving.",xp:30,icon:"💻"},
 {id:3,title:"Revise one CS / full-stack concept",desc:"DBMS, OOP, OS, Java or web development.",xp:20,icon:"📚"},
 {id:4,title:"Speak English for 5 minutes",desc:"Explain a project or tell a short story aloud.",xp:15,icon:"🎤"}
];
const defaultSkills=[{name:"Java & DSA",value:15},{name:"Aptitude",value:10},{name:"Communication",value:20},{name:"Core CS",value:20},{name:"Full Stack",value:15},{name:"Projects",value:25}];
let state=JSON.parse(localStorage.getItem("pq-state")||"null")||{xp:0,streak:0,lastDate:"",completed:[],skills:defaultSkills,companies:[]};
const today=new Date().toISOString().slice(0,10);
if(state.lastDate!==today){const yesterday=new Date(Date.now()-86400000).toISOString().slice(0,10);if(state.lastDate!==yesterday)state.streak=0;state.completed=[];}
function save(){localStorage.setItem("pq-state",JSON.stringify(state));render();}
function render(){
 const done=state.completed.length;document.getElementById("xp").textContent=state.xp;document.getElementById("streak").textContent=state.streak;document.getElementById("sideStreak").textContent=state.streak;document.getElementById("done").textContent=done;const level=Math.floor(state.xp/150)+1;document.getElementById("level").textContent=level;document.getElementById("levelName").textContent=["Rookie","Learner","Problem Solver","Rising Star","Placement Pro"][Math.min(level-1,4)];document.getElementById("missionCount").textContent=`${done}/4`;document.getElementById("goalText").textContent=`${done} of 4 completed`;document.getElementById("goalProgress").style.width=(done/4*100)+"%";document.getElementById("goalMessage").textContent=done===4?"Amazing! Today's quest is complete. Come back tomorrow!":"You're "+(4-done)+" mission(s) away from today's goal.";
 document.getElementById("missionList").innerHTML=defaultMissions.map(m=>{let yes=state.completed.includes(m.id);return `<div class="mission ${yes?'completed':''}"><div class="check" onclick="toggleMission(${m.id})">${yes?'✓':m.icon}</div><div class="mission-info"><b>${m.title}</b><small>${m.desc}</small></div><span class="xp-tag">+${m.xp} XP</span></div>`}).join("");
 document.getElementById("skillList").innerHTML=state.skills.map((s,i)=>`<div class="skill"><div class="skill-head">${s.name}<span>${s.value}%</span></div><input aria-label="${s.name} progress" type="range" min="0" max="100" value="${s.value}" oninput="updateSkill(${i},this.value)"><small>Move the slider as your confidence grows</small></div>`).join("");
 document.getElementById("companyList").innerHTML=state.companies.map((c,i)=>`<span class="company-chip">${escapeHtml(c)}<button aria-label="Remove ${escapeHtml(c)}" onclick="removeCompany(${i})">×</button></span>`).join("");
}
function toggleMission(id){if(state.completed.includes(id))return;let m=defaultMissions.find(x=>x.id===id);state.completed.push(id);state.xp+=m.xp;if(state.completed.length===4){if(state.lastDate!==today)state.streak+=1;state.lastDate=today;}save();}
function updateSkill(i,v){state.skills[i].value=Number(v);localStorage.setItem("pq-state",JSON.stringify(state));document.querySelectorAll(".skill-head span")[i].textContent=v+"%";}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
document.getElementById("companyForm").addEventListener("submit",e=>{e.preventDefault();let v=document.getElementById("companyInput").value.trim();if(v&&!state.companies.some(c=>c.toLowerCase()===v.toLowerCase()))state.companies.push(v);document.getElementById("companyInput").value="";save();});
function removeCompany(i){state.companies.splice(i,1);save();}
document.getElementById("today").textContent=new Date().toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short",year:"numeric"});
render();
const demoOpportunities = [
 {id:1,title:"Graduate trainee programme",type:"Graduate",location:"Nigeria",category:"Business & Operations",description:"Example listing showing how a graduate programme will appear on CareerLaunch Africa."},
 {id:2,title:"Software development internship",type:"Internship",location:"Remote",category:"Technology",description:"Example listing for students building practical software and problem-solving skills."},
 {id:3,title:"Entry-level customer support role",type:"Job",location:"Nigeria",category:"Customer Experience",description:"Example listing for candidates interested in communication and customer service."},
 {id:4,title:"Digital marketing internship",type:"Internship",location:"Africa",category:"Marketing & Media",description:"Example listing for learners interested in content, social media and digital campaigns."},
 {id:5,title:"Junior data analyst role",type:"Job",location:"Remote",category:"Data & Analytics",description:"Example listing for candidates developing spreadsheet and data interpretation skills."},
 {id:6,title:"Africa graduate development programme",type:"Graduate",location:"Africa",category:"Multiple disciplines",description:"Example listing illustrating a regional early-career opportunity."}
];
const $ = id => document.getElementById(id);
function renderOpportunities(){
 const term=$("searchInput").value.trim().toLowerCase(),type=$("typeFilter").value,loc=$("locationFilter").value;
 const filtered=demoOpportunities.filter(o=>(type==="all"||o.type===type)&&(loc==="all"||o.location===loc)&&[o.title,o.category,o.description].join(" ").toLowerCase().includes(term));
 $("opportunityGrid").innerHTML=filtered.map(o=>`<article class="opportunity-card"><div class="card-meta"><span class="pill">${o.type}</span><span class="demo-pill">DEMO · NOT A VACANCY</span></div><h3>${o.title}</h3><p>${o.description}</p><div class="card-bottom"><span>${o.category}</span><span>${o.location}</span></div></article>`).join("");
 $("emptyState").hidden=filtered.length>0;
}
$("searchButton").addEventListener("click",renderOpportunities);
$("searchInput").addEventListener("input",renderOpportunities);
$("typeFilter").addEventListener("change",renderOpportunities);
$("locationFilter").addEventListener("change",renderOpportunities);
$("menuToggle").addEventListener("click",()=>{const open=$("mainNav").classList.toggle("open");$("menuToggle").setAttribute("aria-expanded",String(open));});
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>{$("mainNav").classList.remove("open");$("menuToggle").setAttribute("aria-expanded","false");}));
function makeCv(){
 const fields=[["Name",$("cvName").value],["Email",$("cvEmail").value],["Phone",$("cvPhone").value],["Location",$("cvLocation").value],["Education",$("cvEducation").value],["Experience",$("cvExperience").value],["Skills",$("cvSkills").value],["Additional achievements",$("cvExtra").value]];
 if(!fields.some(([,v])=>v.trim())){alert("Please enter at least one detail before creating your CV.");return;}
 const [name,email,phone,location,education,experience,skills,extra]=fields.map(([,v])=>v.trim());
 let out=(name||"YOUR NAME").toUpperCase()+"\n"+[email,phone,location].filter(Boolean).join(" | ")+"\n\n";
 if(education)out+="EDUCATION & QUALIFICATIONS\n"+education+"\n\n";
 if(experience)out+="EXPERIENCE, PROJECTS & VOLUNTEERING\n"+experience+"\n\n";
 if(skills)out+="SKILLS\n"+skills+"\n\n";
 if(extra)out+="ADDITIONAL ACHIEVEMENTS\n"+extra+"\n";
 $("cvResult").value=out.trim();$("cvOutput").hidden=false;updateWords();$("cvOutput").scrollIntoView({behavior:"smooth",block:"nearest"});
}
function updateWords(){$("cvWordCount").textContent=$("cvResult").value.trim()?$("cvResult").value.trim().split(/\s+/).length+" words":"0 words";}
$("makeCv").addEventListener("click",makeCv);
$("cvResult").addEventListener("input",updateWords);
$("copyCv").addEventListener("click",async()=>{try{await navigator.clipboard.writeText($("cvResult").value);$("copyCv").textContent="Copied!";setTimeout(()=>$("copyCv").textContent="Copy CV",1600);}catch(e){$("cvResult").select();alert("Select the CV text and use your browser's Copy option.");}});
$("clearCv").addEventListener("click",()=>{$("cvResult").value="";$("cvOutput").hidden=true;updateWords();});
const questions=[
 "Tell me about yourself and the experience you would bring to this role.",
 "Why are you interested in this organisation and this position?",
 "Describe a challenge you faced and how you handled it.",
 "Tell me about a time you worked with other people to achieve a goal.",
 "What skills are you currently improving, and how are you developing them?"
];let questionIndex=0;
function showQuestion(){$("questionText").textContent=questions[questionIndex];$("questionCount").textContent="QUESTION "+(questionIndex+1)+" OF "+questions.length;$("prevQuestion").disabled=questionIndex===0;$("nextQuestion").textContent=questionIndex===questions.length-1?"Start again ↻":"Next question →";}
$("prevQuestion").addEventListener("click",()=>{questionIndex=Math.max(0,questionIndex-1);showQuestion();});
$("nextQuestion").addEventListener("click",()=>{questionIndex=questionIndex===questions.length-1?0:questionIndex+1;showQuestion();});
const TRACK_KEY="careerlaunch_applications_v1";
function getTracks(){try{return JSON.parse(localStorage.getItem(TRACK_KEY)||"[]");}catch(e){return [];}}
function saveTracks(items){localStorage.setItem(TRACK_KEY,JSON.stringify(items));}
function renderTracks(){
 const items=getTracks();
 if(!items.length){$("trackerList").innerHTML='<div class="tracker-empty">Your saved applications will appear here.</div>';return;}
 $("trackerList").innerHTML=items.map(item=>`<article class="tracker-item"><div><strong>${escapeHtml(item.role)}</strong><small>${item.deadline?"Deadline: "+item.deadline:"No deadline added"}</small><button class="remove-track" data-remove="${item.id}">Remove</button></div><select data-stage="${item.id}" aria-label="Application stage for ${escapeHtml(item.role)}">${["Interested","Preparing application","Applied","Interview","Offer received","Not successful"].map(s=>`<option ${s===item.stage?"selected":""}>${s}</option>`).join("")}</select></article>`).join("");
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
$("trackerForm").addEventListener("submit",e=>{e.preventDefault();const role=$("trackRole").value.trim();if(!role)return;const items=getTracks();items.unshift({id:Date.now().toString(),role,stage:$("trackStage").value,deadline:$("trackDeadline").value});saveTracks(items);$("trackerForm").reset();renderTracks();});
$("trackerList").addEventListener("change",e=>{if(!e.target.dataset.stage)return;const items=getTracks().map(x=>x.id===e.target.dataset.stage?{...x,stage:e.target.value}:x);saveTracks(items);});
$("trackerList").addEventListener("click",e=>{const id=e.target.dataset.remove;if(!id)return;if(!confirm("Remove this application from your tracker?"))return;saveTracks(getTracks().filter(x=>x.id!==id));renderTracks();});
$("year").textContent=new Date().getFullYear();
renderOpportunities();renderTracks();showQuestion();
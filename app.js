const opportunities = [
 {id:1,title:"ICT Intern – ICT Operations & Asset Management",type:"Internship",location:"Lagos, Nigeria",category:"Information Technology",employer:"International Organization for Migration (IOM)",deadline:"15 December 2026",description:"IOM's official careers search page shows this vacancy in Lagos. Open the employer page and select this exact title to review requirements and apply.",url:"https://fa-evlj-saasfaprod1.fa.ocs.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1001/jobs?location=Nigeria&locationId=300000000471922&locationLevel=country&mode=location",checked:"1 Dec 2026"},
 {id:2,title:"Development of Roadmaps to Support the Roll-out of the ECOWAS National Biometric Identity Card (ENBIC) in Five Member States",type:"Job",location:"Abuja, Nigeria and 5 more locations",category:"Consultancy & Project Development",employer:"International Organization for Migration (IOM)",deadline:"13 December 2026",description:"This title and deadline are visible in the IOM official careers search screenshot supplied by the site owner. Open IOM's page and search the exact title for full details.",url:"https://fa-evlj-saasfaprod1.fa.ocs.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1001/jobs?location=Nigeria&locationId=300000000471922&locationLevel=country&mode=location",checked:"1 Dec 2026"},
 {id:3,title:"Development of ECOWAS Border Management Standard Operating Procedures (SOPs)",type:"Job",location:"Abuja, Nigeria",category:"Consultancy & Border Management",employer:"International Organization for Migration (IOM)",deadline:"13 December 2026",description:"This title and deadline are visible in the IOM official careers search screenshot supplied by the site owner. Open IOM's page and search the exact title for full details.",url:"https://fa-evlj-saasfaprod1.fa.ocs.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1001/jobs?location=Nigeria&locationId=300000000471922&locationLevel=country&mode=location",checked:"1 Dec 2026"},
 {id:5,title:"Senior Programme Associate (G-7), Temporary Appointment",type:"Job",location:"Abuja, Nigeria",category:"Programme Support",employer:"UNICEF",deadline:"4 December 2026 · 23:55 CET",description:"UNICEF Nigeria vacancy. This is a G-7 role; read the official requirements carefully to confirm that your qualifications and experience match before applying.",url:"https://jobs.unicef.org/jobs/senior-programme-associate-g-7-ta-364-days-139139-abuja-nigeria-wcar-nigeria",checked:"1 Dec 2026"},
 {id:4,title:"Data Entry Manager",type:"Job",location:"Lagos, Nigeria",category:"Data & Research",employer:"LEAF Africa",deadline:"Not stated on careers page",description:"LEAF Africa's careers page lists this role and says fresh graduates are encouraged to apply. Applicants should currently live in Lagos; check the official page for current status.",url:"https://www.leafafrica.org/careers",checked:"1 Dec 2026"}
];
const $ = id => document.getElementById(id);
function parseOpportunityDeadline(value){
 const match=value.match(/(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/);
 if(!match)return null;
 const monthNames={january:0,february:1,march:2,april:3,may:4,june:5,july:6,august:7,september:8,october:9,november:10,december:11};
 const month=monthNames[match[2].toLowerCase()];
 if(month===undefined)return null;
 const hourMinute=value.match(/(\d{1,2}):(\d{2})\s*CET/i);
 if(hourMinute)return new Date(Date.UTC(Number(match[3]),month,Number(match[1]),Number(hourMinute[1])-1,Number(hourMinute[2])));
 return new Date(Number(match[3]),month,Number(match[1]),23,59,59,999);
}
function renderClosingSoon(){
 const now=new Date();
 const upcoming=opportunities.map(item=>({item,date:parseOpportunityDeadline(item.deadline)}))
  .filter(entry=>entry.date&&entry.date>=now&&entry.date-now<=7*24*60*60*1000)
  .sort((a,b)=>a.date-b.date);
 $("closingSoon").hidden=upcoming.length===0;
 $("closingSoonGrid").innerHTML=upcoming.map(({item,date})=>{
  const days=Math.ceil((date-now)/86400000);
  const countdown=days<=1?"Closes within 24 hours":days+" days left";
  return `<article class="closing-card"><span class="closing-countdown">${countdown}</span><h4>${escapeHtml(item.title)}</h4><p>${escapeHtml(item.employer)} · ${escapeHtml(item.location)}</p><p class="closing-deadline">Deadline: ${escapeHtml(item.deadline)}</p><a class="button button-green" href="${item.url}" target="_blank" rel="noopener noreferrer">Check official listing ↗</a></article>`;
 }).join("");
}
const SAVED_JOBS_KEY="careerlaunch_saved_jobs_v1";
function getSavedJobs(){try{return JSON.parse(localStorage.getItem(SAVED_JOBS_KEY)||"[]");}catch(e){return [];}}
function isJobSaved(id){return getSavedJobs().some(item=>String(item.id)===String(id));}
function renderSavedJobs(){
 const items=getSavedJobs();
 $("savedJobsGrid").innerHTML=items.map(item=>`<article class="saved-job-card"><div class="card-meta"><span class="pill">${escapeHtml(item.type||"Opportunity")}</span><button class="remove-saved-button" type="button" data-remove-saved="${escapeHtml(String(item.id))}">Remove ×</button></div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.employer)} · ${escapeHtml(item.location)}</p><p>Deadline: ${escapeHtml(item.deadline||"Check official listing")}</p><a class="button button-green" href="${item.url}" target="_blank" rel="noopener noreferrer">View official listing ↗</a></article>`).join("");
 $("savedJobsEmpty").hidden=items.length>0;
}
function toggleSavedJob(id){
 const current=getSavedJobs();
 const existing=current.some(item=>String(item.id)===String(id));
 if(existing){localStorage.setItem(SAVED_JOBS_KEY,JSON.stringify(current.filter(item=>String(item.id)!==String(id))));}
 else{
  const opportunity=opportunities.find(item=>String(item.id)===String(id));
  if(!opportunity)return;
  current.unshift({id:opportunity.id,title:opportunity.title,employer:opportunity.employer,location:opportunity.location,deadline:opportunity.deadline,type:opportunity.type,url:opportunity.url});
  localStorage.setItem(SAVED_JOBS_KEY,JSON.stringify(current));
 }
 renderOpportunities();renderSavedJobs();
}
function renderOpportunities(){
 const term=$("searchInput").value.trim().toLowerCase(),type=$("typeFilter").value,cat=$("categoryFilter").value,loc=$("locationFilter").value;
 const categoryMatches=(o)=>{if(cat==="all")return true;const c=cat.toLowerCase();const value=o.category.toLowerCase();if(c.includes("programme"))return value.includes("programme")||value.includes("ngo")||o.employer.toLowerCase().includes("unicef")||o.employer.toLowerCase().includes("iom");if(c.includes("finance"))return value.includes("finance")||value.includes("account");if(c.includes("data"))return value.includes("data")||value.includes("research");if(c.includes("consultancy"))return value.includes("consult")||value.includes("project");return value.includes(c);};
 const filtered=opportunities.filter(o=>(type==="all"||o.type===type)&&categoryMatches(o)&&(loc==="all"||(loc==="Nigeria"&&o.location.includes("Nigeria"))||(loc==="Africa"&&o.location.includes("Africa"))||(loc==="Remote"&&o.location.includes("Remote")))&&[o.title,o.category,o.description,o.employer,o.location].join(" ").toLowerCase().includes(term));
 $("opportunityGrid").innerHTML=filtered.map(o=>`<article class="opportunity-card"><div class="card-meta"><span class="pill">${o.type}</span><span class="demo-pill">SOURCE CHECKED · ${o.checked}</span></div><h3>${escapeHtml(o.title)}</h3><p>${escapeHtml(o.description)}</p><div class="card-bottom"><span>${escapeHtml(o.employer)}<br>${escapeHtml(o.location)} · Deadline: ${escapeHtml(o.deadline)}</span></div><div class="opportunity-actions"><button class="save-job-button" type="button" data-save-job="${o.id}">${isJobSaved(o.id)?"★ Saved":"☆ Save job"}</button><a class="button button-green" href="${o.url}" target="_blank" rel="noopener noreferrer" style="margin-top:14px;text-align:center">View official listing ↗</a></div></article>`).join("");
 $("emptyState").hidden=filtered.length>0;
}
document.addEventListener("click",e=>{
 const save=e.target.closest("[data-save-job]");
 if(save){toggleSavedJob(save.dataset.saveJob);return;}
 const remove=e.target.closest("[data-remove-saved]");
 if(remove){localStorage.setItem(SAVED_JOBS_KEY,JSON.stringify(getSavedJobs().filter(item=>String(item.id)!==String(remove.dataset.removeSaved))));renderSavedJobs();renderOpportunities();}
});
$("searchButton").addEventListener("click",renderOpportunities);
$("searchInput").addEventListener("input",renderOpportunities);
$("typeFilter").addEventListener("change",renderOpportunities);
$("locationFilter").addEventListener("change",renderOpportunities);
$("categoryFilter").addEventListener("change",renderOpportunities);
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
function updateWords(){$("cvWordCount").textContent=$("cvResult").value.trim() ? $("cvResult").value.trim().split(/\s+/).length+" words":"0 words";}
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
function prepareJobApplication(){
 const role=$("assistantRole").value.trim(),employer=$("assistantEmployer").value.trim();
 const requirements=$("assistantRequirements").value.trim(),experience=$("assistantExperience").value.trim();
 const name=$("assistantName").value.trim(),email=$("assistantEmail").value.trim();
 if(!role||!employer||!requirements||!experience||!name||!email){alert("Please complete all fields so the plan and email can be tailored to your information.");return;}
 const lower=requirements.toLowerCase();
 const suggestions=["Read the full advert on the employer's official website and confirm the vacancy is still open.","Check that you meet every essential qualification, experience and location requirement.","Prepare an up-to-date CV tailored to this role.","Prepare a short personal statement explaining your interest and relevant evidence.","Check the application deadline, time zone and submission method."];
 const docs=[["cv","CV or résumé"],["resume","CV or résumé"],["cover letter","Cover letter"],["transcript","Academic transcript"],["certificate","Qualification certificate"],["reference","Reference or referee details"],["portfolio","Portfolio or work samples"],["id","Identification document"],["passport","Passport or work authorisation"]];
 const matched=docs.filter(([key])=>lower.includes(key));
 matched.forEach(([,label])=>suggestions.push("Prepare: "+label+" (only if required by the official advert)."));
 $("assistantChecklist").innerHTML="<ul>"+suggestions.map(item=>"<li>"+escapeHtml(item)+"</li>").join("")+"</ul><p class='small-note'>This is a preparation aid. Follow the employer's exact instructions; do not send documents that were not requested.</p>";
 $("assistantEmailDraft").value="Subject: Application for "+role+" – "+name+"\n\nDear Hiring Team,\n\nI am writing to apply for the "+role+" opportunity at "+employer+". I am interested in this role because [briefly explain your genuine reason].\n\nMy relevant education and experience include:\n"+experience+"\n\nI have attached the documents requested in the vacancy notice for your consideration. I would welcome the opportunity to discuss how my background may meet the needs of the role.\n\nThank you for your time and consideration.\n\nKind regards,\n"+name+"\n"+email;
 $("assistantOutput").hidden=false;
}
$("prepareApplication").addEventListener("click",prepareJobApplication);
$("copyAssistantEmail").addEventListener("click",async()=>{try{await navigator.clipboard.writeText($("assistantEmailDraft").value);alert("Application email copied.");}catch(e){$("assistantEmailDraft").select();alert("Select and copy the email text.");}});
$("clearAssistant").addEventListener("click",()=>{["assistantRole","assistantEmployer","assistantRequirements","assistantExperience","assistantName","assistantEmail","assistantEmailDraft"].forEach(id=>$(id).value="");$("assistantOutput").hidden=true;});
$("year").textContent=new Date().getFullYear();
renderOpportunities();renderClosingSoon();renderSavedJobs();renderTracks();showQuestion();
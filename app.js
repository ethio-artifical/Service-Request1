const seed=[
{id:'SR-2026-0017',category:'Network / Wi-Fi',title:'Wi-Fi access in Room 204',location:'Computing Building, Room 204',date:'Dec 06, 2026',status:'In Progress',details:'The room has weak Wi-Fi coverage during lectures.',requester:'Selam Lulu',events:[['Submitted','Request received'],['Approved','Approved for service'],['Assigned','Assigned to ICT support'],['In Progress','Work started']]},
{id:'SR-2026-0018',category:'Electrical maintenance',title:'Power outlet inspection',location:'Main Building, Office 12',date:'Dec 07, 2026',status:'Submitted',details:'Please inspect a power outlet that is not working.',requester:'Selam Lulu',events:[['Submitted','Request received']]},
{id:'SR-2026-0019',category:'Computer maintenance',title:'Desktop computer repair',location:'Computing Building, Lab 3',date:'Dec 02, 2026',status:'Completed',details:'Desktop computer does not start.',requester:'Selam Lulu',events:[['Submitted','Request received'],['Approved','Approved for service'],['Assigned','Assigned to support'],['In Progress','Repair started'],['Completed','Repair completed']]}
];
let requests=JSON.parse(JSON.stringify(seed)); let counter=20;
const $=id=>document.getElementById(id);
function statusClass(s){return s.toLowerCase().replaceAll(' ','-')}
function badge(s){return `<span class="status ${statusClass(s)}">${s}</span>`}
function dateShort(d){return d}
function render(){
$('statTotal').textContent=requests.length;
$('statPending').textContent=requests.filter(r=>['Submitted','Under Review','Needs Information'].includes(r.status)).length;
$('statProgress').textContent=requests.filter(r=>['Assigned','In Progress'].includes(r.status)).length;
$('statDone').textContent=requests.filter(r=>r.status==='Completed').length;
$('reviewCount').textContent=requests.filter(r=>r.status==='Submitted'||r.status==='Under Review').length;
$('infoCount').textContent=requests.filter(r=>r.status==='Needs Information').length;
$('workCount').textContent=requests.filter(r=>['Assigned','In Progress'].includes(r.status)).length;
$('completeCount').textContent=requests.filter(r=>r.status==='Completed').length;
$('recentRows').innerHTML=requests.slice(0,4).map(r=>`<tr><td><span class="ref">${r.id}</span></td><td><span class="service">${r.category}</span><span class="subcell">${r.title}</span></td><td>${r.date}</td><td>${badge(r.status)}</td><td><button class="row-action" data-detail="${r.id}">View →</button></td></tr>`).join('');
const q=$('searchInput')?.value.toLowerCase()||'',f=$('statusFilter')?.value||'';
const filtered=requests.filter(r=>(!q||`${r.id} ${r.category} ${r.title}`.toLowerCase().includes(q))&&(!f||r.status===f));
$('allRows').innerHTML=filtered.map(r=>`<tr><td><span class="ref">${r.id}</span></td><td><span class="service">${r.category}</span><span class="subcell">${r.title}</span></td><td>${r.location}</td><td>${r.date}</td><td>${badge(r.status)}</td><td><button class="row-action" data-detail="${r.id}">Details →</button></td></tr>`).join('');
$('emptyState').classList.toggle('hidden',filtered.length>0);
$('reviewRows').innerHTML=requests.map(r=>`<tr><td><span class="ref">${r.id}</span></td><td>Selam Lulu</td><td>${r.category}</td><td>${badge(r.status)}</td><td class="review-action">${['Submitted','Under Review','Needs Information'].includes(r.status)?`<button class="mini-btn" data-action="approve" data-id="${r.id}">Approve</button><button class="mini-btn reject" data-action="reject" data-id="${r.id}">Reject</button>`:`<button class="mini-btn" data-detail="${r.id}">View</button>`}</td></tr>`).join('');
const counts=['Submitted','Under Review','Needs Information','Approved','Assigned','In Progress','Completed','Rejected'].map(s=>[s,requests.filter(r=>r.status===s).length]);
$('bars').innerHTML=counts.map(([s,n])=>`<div class="bar-row"><span>${s}</span><div class="bar-track"><div class="bar-fill" style="width:${requests.length?n/requests.length*100:0}%"></div></div><b>${n}</b></div>`).join('');
}
function showToast(msg){const t=$('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2600)}
function go(view){document.querySelectorAll('.view').forEach(v=>v.classList.add('hidden'));$('view-'+view).classList.remove('hidden');document.querySelectorAll('.nav').forEach(b=>b.classList.toggle('active',b.dataset.view===view));const titles={overview:'Overview',new:'New request',requests:'My requests',review:'Review queue',reports:'Insights'};$('pageTitle').textContent=titles[view]||'Overview';if(view==='requests')render()}
document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.view)));
document.querySelectorAll('[data-goto]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.goto)));
$('requestForm').addEventListener('submit',e=>{e.preventDefault();const r={id:`SR-2026-${String(counter++).padStart(4,'0')}`,category:$('category').value,title:$('title').value.trim(),location:$('location').value.trim(),date:'Dec 08, 2026',status:'Submitted',details:$('details').value.trim(),requester:'Selam Lulu',events:[['Submitted','Request received']]};requests.unshift(r);e.target.reset();render();go('requests');showToast(`Request submitted. Reference: ${r.id}`)});
$('searchInput').addEventListener('input',render);$('statusFilter').addEventListener('change',render);
document.body.addEventListener('click',e=>{const d=e.target.closest('[data-detail]');if(d){openDetail(d.dataset.detail);return}const a=e.target.closest('[data-action]');if(a){const r=requests.find(x=>x.id===a.dataset.id);if(!r)return;if(a.dataset.action==='approve'){r.status='Approved';r.events.push(['Approved','Approved in demo review']);showToast(`${r.id} marked approved (demo).`)}else{r.status='Rejected';r.events.push(['Rejected','Rejected in demo review']);showToast(`${r.id} marked rejected (demo).`)}render()}});
function openDetail(id){const r=requests.find(x=>x.id===id);if(!r)return;$('modalContent').innerHTML=`<span class="eyebrow">REQUEST DETAILS</span><h2>${r.id}</h2><p><b>${r.title}</b><br><span class="subcell">${r.category} · ${r.location}</span></p>${badge(r.status)}<p>${r.details}</p><h3>Request history</h3><div class="timeline">${r.events.map(([s,n])=>`<div><b>${s}</b><small>${n}</small></div>`).join('')}</div><p class="hint">Demo data only. A production system would record authenticated actors and server timestamps.</p>`;$('detailModal').classList.remove('hidden')}
$('closeModal').addEventListener('click',()=>$('detailModal').classList.add('hidden'));$('detailModal').addEventListener('click',e=>{if(e.target===$('detailModal'))$('detailModal').classList.add('hidden')});
$('resetBtn').addEventListener('click',()=>{requests=JSON.parse(JSON.stringify(seed));counter=20;render();go('overview');showToast('Demo data reset.')});
render();
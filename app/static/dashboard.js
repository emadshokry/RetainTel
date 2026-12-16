'use strict';
const $=s=>document.querySelector(s),main=$('#main'),dlg=$('#dlg');
const paths={
overview:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
users:'M15 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M12.5 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M16 3.3a4 4 0 0 1 0 7.4 M22 21v-2a4 4 0 0 0-4-4',
activity:'M2 12h5l3-9 5 18 3-9h4',
moon:'M20.8 13.3A9 9 0 0 1 10.7 3.2a9 9 0 1 0 10.1 10.1Z',
sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0 M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5',
help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9.3 9a2.8 2.8 0 1 1 4.2 2.4Q12 12.3 12 14 M12 17v.1',
down:'m6 9 6 6 6-6',plus:'M5 12h14M12 5v14',close:'M6 6l12 12M6 18 18 6',
upload:'M3 15v4q0 2 2 2h14q2 0 2-2v-4M12 15V3M7 8l5-5 5 5',
download:'M3 16v3q0 2 2 2h14q2 0 2-2v-3M12 3v12M7 10l5 5 5-5',
flag:'M5 21V4q4-2 8 0t7 0v10q-3 2-7 0t-8 0',
risk:'M2.7 18 11 3.8q1-1.7 2 0L21.3 18q1 2-1.4 2H4.1q-2.4 0-1.4-2ZM12 9v4m0 3v.1',
check:'M3 21v-2a4 4 0 0 1 4-4h5a4 4 0 0 1 4 4v2 M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M16 10l2 2 4-5',
gauge:'M3 18a10 10 0 1 1 18 0ZM12 14l4-6',
data:'M20 5a8 3 0 1 1-16 0 8 3 0 1 1 16 0M4 5v14a8 3 0 0 0 16 0V5M4 12a8 3 0 0 0 16 0',
info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 11v5m0-9v.2',
search:'M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0m-2 6 6 6',
sort:'M8 4v16m-4-4 4 4 4-4 M16 20V4m-4 4 4-4 4 4',
chart:'M4 20V10m8 10V4m8 16V8',
ok:'m4 12 5 5L20 6', file:'M5 3h10l5 5v13H5ZM14 3v6h6M9 13h7M9 17h4'
};
const icon=k=>`<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[k]}"/></svg>`;
document.querySelectorAll('[data-i]').forEach(e=>e.innerHTML=icon(e.dataset.i));
function theme(dark){
 document.documentElement.classList.toggle('dark',dark);
 $('#theme').innerHTML=icon(dark?'sun':'moon');
 $('#theme').title=dark?'Use light mode':'Use dark mode';
}
try{theme(localStorage.getItem('rt-theme')==='dark')}catch{}
const safe=v=>String(v??'').replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>n.toLocaleString('en-US');
const pct=x=>(x*100).toFixed(1)+'%';
const avg=arr=>arr.reduce((a,b)=>a+b,0)/Math.max(1,arr.length);
const btn=(action,text,ico='',style='',attr='')=>`<button type="button" class="btn ${style}" data-act="${action}" ${attr}>${ico?icon(ico):''}${text}</button>`;
const mini=(id,label,choices,sel='')=>`<select id="${id}" class="mini" aria-label="${label}">${Object.entries(choices).map(([v,t])=>`<option value="${v}" ${sel===v?'selected':''}>${t}</option>`).join('')}</select>`;
const color={High:['red','rsoft','rd'],Medium:['gold','gsoft','gd'],Low:['teal','tsoft','td'],Purple:['violet','vsoft','vio']};
function tone(level){const [a,p,t]=color[level];return `--accent:var(--${a});--pale:var(--${p});--label:var(--${t})`}
const bands=['High','Medium','Low'];
const band=score=>score>=.7?'High':score>=.3?'Medium':'Low';
const level=r=>`<span class="level" style="${tone(band(r.score))}"><span class="dot"></span>${band(r.score)}</span>`;
const names=['Mariam','Omar','Salma','Youssef','Laila','Adam','Farah','Ziad','Sara','Karim','Nada','Hana','Ali','Amira','Hassan','Dina','Nadia','Mostafa','Malak','Adel','Aya','Lina','Amr','Mona','Nour','Samir','Dalia','Yara','Khaled','Reem','Tarek','Ibrahim'];
const surnames=['Hassan','Mahmoud','Ibrahim','Kamal','Adel','Mansour','Saleh','Said','Hamed','Khalil','Fathy','Elsayed','Nader','Gamal','Magdy','Nabil','Farid','Taha','Salem','Sharif'];
const alias=i=>names[i%names.length]+' '+surnames[(Math.floor(i/names.length)+i*7)%20];
const avatarColors=['Purple','High','Low','Medium'];
function person(r,detail=false){
 const initials=r.name.split(/[\s-]+/).map(w=>w[0]).join('').slice(0,2).toUpperCase();
 return `<span class="customer ${detail?'detailtitle':''}"><span class="avatar" style="${tone(avatarColors[(r.index*7+3)%4])};color:var(--label)">${safe(initials)}</span><span><b>${safe(r.name)}</b><small>${safe(r.id)}</small></span></span>`
}
const defaultFilter=()=>({q:'',risk:'all',status:'all',order:'risk',page:0});
let data=[],demo=[],fields={},source='Demo data',filters=defaultFilter(),view='overview',groupBy='tenure',current,modalId=0,timer;
const reviewed=new Set();
async function api(path,body){
 const controller=new AbortController(), timeout=setTimeout(()=>controller.abort(),30000);
 try{
  const response=await fetch(path,{signal:controller.signal,...(body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{})});
  if(!response.headers.get('content-type')?.includes('application/json'))throw Error('The scoring service is unavailable. Please retry.');
  const result=await response.json();
  if(!response.ok)throw Error(result.error||'Unable to score these customers.');
  return result;
 }catch(e){if(e.name==='AbortError'||e.name==='TypeError')throw Error('Could not reach '+path+'. Check your connection and retry.');throw e}
 finally{clearTimeout(timeout)}
}
function toast(msg){clearTimeout(timer);$('#toast').textContent=msg;timer=setTimeout(()=>$('#toast').textContent='',3600)}
function modal(title,body,drawer=false){
 modalId++;dlg.className=drawer?'drawer':'';
 dlg.innerHTML=`<div class="dhead row"><h2 id="dtitle">${title}</h2><button type="button" data-act="close" class="round" aria-label="Close">${icon('close')}</button></div><div class="content">${body}</div>`;
 if(!dlg.open)dlg.showModal();
 dlg.scrollTop=0;
}
dlg.addEventListener('click',e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}});
function head(title,sub,actions=true){
 return `<div class="head"><div><div class="flex"><h1>${title}</h1>${actions?`<button class="tag" data-act="source">${icon('data')}${source}${icon('down')}</button>`:''}</div><p class="sub">${sub}</p></div><div class="actions">${actions?btn('import','Import CSV','upload')+btn('new','New prediction','plus','primary'):btn('guide','Input guide','file')}</div></div>`
}
function changePage(page){
 if(location.hash==='#'+page){render();window.scrollTo(0,0)}
 else location.hash=page;
}
function list(risk='all',status='all'){
 filters={...defaultFilter(),risk,status};
 changePage('customers');
}
function render(){
 if(!data.length)return;
 view=location.hash.slice(1);
 if(!['overview','customers','model'].includes(view))view='overview';
 document.querySelectorAll('nav a').forEach(a=>{a.removeAttribute('aria-current');if(a.dataset.page===view)a.setAttribute('aria-current','page')});
 document.title='RetainTel — '+({overview:'Overview',customers:'Customers',model:'Model insights'}[view]);
 if(view==='overview')overview();
 if(view==='customers')customers();
 if(view==='model')modelView();
}
window.addEventListener('hashchange',()=>{if(dlg.open)dlg.close();render();window.scrollTo(0,0)});
const points=(ys,w,h,max)=>ys.map((v,i)=>[i*w/Math.max(ys.length-1,1),h-(v/max)*h]);
function curve(p){
 let d='M'+p[0].join(' ');
 for(let i=1;i<p.length;i++){
  const [x,y]=p[i], [a,b]=p[i-1],dx=(x-a)*.4;
  d+=` C${a+dx} ${b} ${x-dx} ${y} ${x} ${y}`;
 }
 return d;
}
function area(d,id,col,w,h){
 return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${col}" stop-opacity=".23"/><stop offset="100%" stop-color="${col}" stop-opacity=".015"/></linearGradient></defs><path d="${d} L${w} ${h}L0 ${h}Z" fill="url(#${id})"/>`
}
function spark(rows,i){
 const bins=Array(16).fill(0);
 rows.forEach(r=>{bins[Math.min(15,Math.floor(r.x.frequency_of_use/10))]++});
 const d=curve(points(bins,115,40,Math.max(1,...bins)));
 return `<svg class="spark" viewBox="0 -4 115 50" preserveAspectRatio="none" aria-hidden="true">${area(d,'s'+i,'var(--accent)',115,45)}<path d="${d}" stroke="var(--accent)" stroke-width="2.35" stroke-linecap="round" vector-effect="non-scaling-stroke" fill="none"/></svg>`
}
function kpi(name,val,ico,theme,rows,i,act,tip){
 return `<button class="card kpi" data-act="${act}" title="${tip} Mini chart: number of customers per ten-call band, ending at 150+." style="${tone(theme)}"><span class="klabel"><span class="tile">${icon(ico)}</span>${name}</span><span class="row"><span class="num">${val}</span>${spark(rows,i)}</span></button>`;
}
function overview(){
 const flagged=data.filter(r=>r.flagged), active=data.filter(r=>r.x.status===1), high=data.filter(r=>r.score>=.7);
 const queue=flagged.filter(r=>!reviewed.has(r.index)).sort((a,b)=>b.score-a.score);
 main.innerHTML=head('Retention overview','Monitor churn risk and prioritize customer outreach.')+
 `<section class="kpis" aria-label="Portfolio summary">
 ${kpi('Total customers',fmt(data.length),'users','Purple',data,1,'all','Open all customers.')}
 ${kpi('High risk',fmt(high.length),'risk','High',high,2,'high','Risk score of at least 70.')}
 ${kpi('Flagged for review',fmt(flagged.length),'flag','Medium',flagged,3,'flagged','All scores of 30 or higher, including high risk.')}
 ${kpi('Active accounts',fmt(active.length),'check','Low',active,4,'active','Active during the observation period.')}
 </section>
 <section class="charts">
 <div class="card panel"><div class="row"><h2>Customer activity</h2>${mini('group','Group activity by',{tenure:'By tenure',age:'By age group',risk:'By risk level'},groupBy)}</div>
 <div class="chartlegend"><span class="key"><span class="dot" style="--dot:var(--violet)"></span>Avg. calls</span><span class="key"><span class="dot" style="--dot:var(--teal)"></span>Avg. SMS</span></div>
 <div class="chart" id="plot"></div></div>
 <div class="card panel"><div class="row riskhead"><h2>Risk distribution</h2><button class="round tiny" title="About risk levels" aria-label="About risk levels" data-act="levels">${icon('info')}</button></div>
 ${donut()}</div></section>
 <section class="card tablecard"><div class="row tablehead"><div class="flex"><h2>Priority queue</h2><span class="chip">${fmt(queue.length)}</span></div>
 <button class="link" data-act="queue">View all${icon('users')}</button></div>${queue.length?table(queue.slice(0,5),true):'<div class="no">No flagged customers awaiting review.</div>'}</section>`;
 $('#group').onchange=e=>{groupBy=e.target.value;plot()};
 plot();
}
function donut(){
 let offset=0,lines='',legend='';
 for(const b of bands){
  const n=data.filter(r=>band(r.score)===b).length,share=n/data.length;
  if(n){
   const gap=share===1?0:Math.min(1.3,share*40);
   lines+=`<circle cx="100" cy="100" r="83" pathLength="100" fill="none" stroke="var(--${color[b][0]})" stroke-width="25" stroke-dasharray="${share*100-gap} 100" stroke-dashoffset="${-offset-gap/2}" data-act="band" data-band="${b}" style="cursor:pointer"><title>${b} risk: ${n}</title></circle>`;
   offset+=share*100;
  }
  legend+=`<button class="band" data-act="band" data-band="${b}"><span class="key"><span class="dot" style="--dot:var(--${color[b][0]})"></span>${b} risk</span><span class="row"><strong>${fmt(n)}</strong><small>${pct(share)}</small></span></button>`;
 }
 return `<div class="riskbody"><div class="ring"><svg viewBox="0 0 200 200" aria-label="Risk bands">${lines}</svg><div class="middle"><b>${fmt(data.length)}</b>Customers</div></div><div class="bands">${legend}</div></div>`;
}
function plot(){
 const host=$('#plot');if(!host)return;
 const mobile=host.clientWidth<490;
 const stops=mobile?[12,24,30,36,42,Infinity]:[12,18,24,27,30,32,34,36,38,40,42,Infinity];
 const groups=groupBy==='tenure'?stops.map((v,i)=>{
  const start=i?stops[i-1]+1:1;
  const range=v===Infinity?start+'+':start+'–'+v;
  return {label:v===Infinity?start+'+':(i?'≤'+v:'≤12'),unit:range+' months',rows:data.filter(r=>r.x.subscription_length>=start&&r.x.subscription_length<=v)};
 }):groupBy==='age'?[1,2,3,4,5].map(v=>({label:'Group '+v,unit:'Age group '+v,rows:data.filter(r=>r.x.age_group===v)})):bands.slice().reverse().map(v=>({label:v,unit:v+' risk',rows:data.filter(r=>band(r.score)===v)}));
 const list=groups.filter(g=>g.rows.length);
 const left=mobile?33:43,top=12,w=Math.max(host.clientWidth-left-19,100),h=host.clientHeight-43;
 const series=['frequency_of_use','frequency_of_sms'].map(key=>list.map(g=>avg(g.rows.map(r=>r.x[key]))));
 const maximum=Math.max(4,...series.flat()),step=Math.pow(10,Math.floor(Math.log10(maximum/4))),max=4*step*Math.ceil(maximum/(4*step));
 const pos=i=>list.length===1?w/2:w*i/(list.length-1);
 const labelVal=v=>v>=1000?(v/1000).toFixed(v%1000?1:0)+'k':v;
 let svg='';
 for(let i=0;i<=4;i++){
  const y=h*i/4;
  svg+=`<text x="-11" y="${y+4}" text-anchor="end">${labelVal(max*(4-i)/4)}</text><path d="M0 ${y} H${w}" stroke="var(--border)" stroke-dasharray="${i===4?'':'4 4'}"/>`
 }
 for(let i=0;i<list.length;i++){
  let label=list[i].label;
  if(groupBy==='tenure')label=list[i].unit.replace(' months','');
  svg+=`<text x="${pos(i)}" y="${h+21}" text-anchor="middle">${label}</text>`;
 }
 for(let j=1;j>=0;j--){
  const c=j?'var(--teal)':'var(--violet)',p=points(series[j],w,h,max),d=curve(p);
  if(list.length>1)svg+=area(d,'grad'+j,c,w,h)+`<path d="${d}" stroke="${c}" stroke-width="2.8" fill="none" stroke-linecap="round"/>`;
  else svg+=`<circle cx="${w/2}" cy="${p[0][1]}" r="5" fill="${c}"/>`
 }
 const tip=i=>`<b>${list[i].unit} · ${list[i].rows.length} records</b><br>Avg. calls: ${series[0][i].toFixed(1)}<br>Avg. SMS: ${series[1][i].toFixed(1)}`;
 const summary=list.map((g,i)=>tip(i).replace(/<[^>]*>/g,' ')).join('. ');
 host.innerHTML=`<svg role="img" aria-label="${summary}" tabindex="0"><g transform="translate(${left},${top})">${svg}<g id="pointer"></g></g></svg><div class="charttip" hidden></div>`;
 let idx=0;
 function show(i){
  idx=i;const x=pos(i);
  $('#pointer').innerHTML=`<path d="M${x} 0V${h}" stroke="var(--muted)" stroke-dasharray="4 3"/>`+series.map((s,j)=>`<circle cx="${x}" cy="${h-s[i]*h/max}" r="5" stroke="var(--card)" stroke-width="2" fill="var(--${j?'teal':'violet'})"/>`).join('');
  const box=$('.charttip');box.hidden=false;box.innerHTML=tip(i);
  box.style.left=Math.max(0,Math.min(x+left+(x>w/2?-box.offsetWidth-12:12),host.clientWidth-box.offsetWidth))+'px';
 }
 host.onpointermove=e=>show(Math.max(0,Math.min(list.length-1,Math.round((e.clientX-host.getBoundingClientRect().left-left)/w*(list.length-1)))));
 host.onpointerdown=host.onpointermove;
 host.onpointerleave=host.onfocusout=()=>{$('#pointer').innerHTML='';$('.charttip').hidden=true};
 host.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();show((idx+(e.key==='ArrowRight'?1:-1)+list.length)%list.length)}};
}
let resizeTimer;
window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(plot,90)});
function table(rows,compact=false){
 return `<div class="tablewrap"><table><thead><tr><th>Customer</th><th class="hide-small">Plan</th><th class="hide-tab">Tenure</th><th class="hide-phone">Status</th><th>Risk score</th><th>Risk level</th><th class="hide-phone">Action</th></tr></thead>
 <tbody>${rows.map(r=>`<tr data-act="detail" data-index="${r.index}"><td><button data-act="detail" data-index="${r.index}" aria-label="Review ${safe(r.name)}">${person(r)}</button></td>
 <td class="hide-small">${r.x.tariff_plan===1?'Pay as you go':'Contract'}</td><td class="hide-tab">${r.x.subscription_length} mo</td>
 <td class="hide-phone"><span class="status"><span class="dot" style="--dot:${r.x.status===1?'var(--teal)':'var(--dim)'}"></span>${r.x.status===1?'Active':'Inactive'}</span></td>
 <td><div class="score" style="${tone(band(r.score))}"><span class="track list"><span style="width:${pct(r.score)}"></span></span>${(r.score*100).toFixed(1)}<span class="muted" style="margin-left:-9px;font-size:.8rem">/100</span></div></td>
 <td>${level(r)}</td><td class="hide-phone"><button class="btn small" style="margin-left:auto" data-act="detail" data-index="${r.index}">${reviewed.has(r.index)?icon('ok')+'Reviewed':'Review'}</button></td></tr>`).join('')}</tbody></table></div>`
}
function filtered(){
 const {risk,q,status,order}=filters;
 let rows=data.filter(r=>(r.id+' '+r.name).toLowerCase().includes(q.toLowerCase().trim())&&
 (risk==='all'||risk===band(r.score)||risk==='flagged'&&r.flagged||risk==='queue'&&r.flagged&&!reviewed.has(r.index)||risk==='done'&&reviewed.has(r.index))&&
 (status==='all'||r.x.status===Number(status)));
 if(order==='name')rows.sort((a,b)=>a.name.localeCompare(b.name));
 else rows.sort((a,b)=>(b.score-a.score)*(order==='asc'?-1:1));
 return rows;
}
function customers(){
 main.innerHTML=head('Customers',source==='Demo data'?'Explore test records with fictional names and IDs.':'Review scored records from this session.')+
 `<section class="card tablecard"><div class="filter">
 <label class="search">${icon('search')}<input id="search" type="search" placeholder="Search name or ID" aria-label="Search customers" value="${safe(filters.q)}"></label>
 ${mini('risk','Risk filter',{all:'All customers',queue:'Priority queue',flagged:'Flagged',High:'High risk',Medium:'Medium risk',Low:'Low risk',done:'Reviewed'},filters.risk)}
 ${mini('status','Account status',{all:'All statuses',1:'Active',2:'Inactive'},filters.status)}
 ${mini('order','Sort customers',{risk:'Highest risk',asc:'Lowest risk',name:'Name A–Z'},filters.order)}
 ${btn('export','Export CSV','download','small')}</div><div id="results"></div></section>`;
 $('#search').oninput=e=>{filters.q=e.target.value;filters.page=0;results()};
 for(const key of ['risk','status','order'])$('#'+key).onchange=e=>{filters[key]=e.target.value;filters.page=0;results()};
 results();
}
function results(){
 const rows=filtered(),limit=10;
 filters.page=Math.min(filters.page,Math.max(0,Math.ceil(rows.length/limit)-1));
 const start=filters.page*limit;
 $('#results').innerHTML=rows.length?table(rows.slice(start,start+limit))+`<div class="pager"><span aria-live="polite">${start+1}–${Math.min(rows.length,start+limit)} of ${fmt(rows.length)} customers</span><div class="flex"><button class="pagebtn" data-act="prev" ${!start?'disabled':''}>Previous</button><button class="pagebtn" data-act="next" ${start+limit>=rows.length?'disabled':''}>Next</button></div></div>`:`<div class="no">No matching customers. <button class="textbtn" data-act="all">Clear filters</button></div>`;
 $('[data-act="export"]').disabled=!rows.length;
}
function modelView(){
 const metrics=[['Accuracy','94.50%','601 of 636 correct'],['Precision','77.24%','95 of 123 alerts'],['Recall','93.14%','95 of 102 departures'],['F1 score','84.44%','Balance of precision and recall']];
 const rows=[['Random Forest','97.23','94.50','77.24','93.14','84.44'],['KNN','95.92','94.97','79.17','93.14','85.59'],['Decision Tree','96.90','94.18','82.18','81.37','81.77'],['Logistic Regression','91.52','89.94','85.19','45.10','58.97'],['Naive Bayes','80.75','77.67','41.15','91.18','56.71'],['Majority baseline','84.50','83.96','0.00','0.00','0.00']];
 main.innerHTML=head('Model insights','Random Forest · 100 trees · 11 inputs · 636 held-out test records',false)+
 `<section class="kpis modelcards">${metrics.map(([k,v,s])=>`<div class="card kpi"><div class="klabel">${k}</div><div class="num">${v}</div><small>${s}</small></div>`).join('')}</section>
 <section class="card tablecard"><div class="row tablehead"><h2>Classifier comparison</h2><span class="chip">Test results</span></div>
 <div class="tablewrap"><table class="staticTable"><thead><tr><th>Model</th><th>Validation accuracy</th><th>Test accuracy</th><th>Precision</th><th>Recall</th><th>F1 score</th></tr></thead>
 <tbody>${rows.map((row,i)=>`<tr class="${i===0?'selected':''}">${row.map((v,j)=>`<td>${v}${j?'%':''}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
 <div class="panel prose">We chose Random Forest on the 613 validation records, before testing. KNN made three more correct decisions on the test set. We kept our original selection to avoid tuning on the test set.</div></section>
 <section class="charts models"><div class="card panel prose"><h2>How the score works</h2>
 <p>The forest uses nine months of activity to estimate churn risk by the end of month 12. Each tree returns a score. We average 100 tree scores and multiply by 100. A score of 30 or more triggers a review.</p>
 <p>Scores rank risk. They are not calibrated probabilities. The model uses a sample of 3,150 records from one telecom provider in Iran. Its accuracy may change for other providers or time periods.</p>
 <h3>What if you can make 50 calls?</h3><p>The 50 top-ranked test records included 49 departures. A complaint-first list of 50 included 39, using a fixed random tie break. These figures measure targeting, not how many departures a call could prevent.</p>
 <a class="link" href="https://archive.ics.uci.edu/dataset/563/iranian+churn+dataset" target="_blank" rel="noopener">UCI Iranian Churn dataset (CC BY 4.0)</a></div>
 <div class="card panel"><h2>Decision breakdown</h2><div class="matrix"><div><b>506</b>Correct stays</div><div class="bad"><b>28</b>False alerts</div><div class="bad"><b>7</b>Missed departures</div><div><b>95</b>Correct alerts</div></div><div class="prose">Results use the original test split. Importing data changes the overview and customer list only.</div></div></section>`
}
function notice(x){
 const issues=[];
 if(x.charge_amount===10)issues.push('Charge level 10 appears in the dataset but exceeds the documented range of 0–9.');
 if(x.distinct_called_numbers>x.frequency_of_use)issues.push('Distinct numbers exceed calls. Verify the measurement periods.');
 if(x.subscription_length<3||x.subscription_length>47||x.call_failure>36||x.frequency_of_use>255||x.seconds_of_use>17090||x.frequency_of_sms>522||x.distinct_called_numbers>97)issues.push('Some inputs are outside observed ranges. Interpret the score cautiously.');
 return issues.join(' ');
}
function recommend(r){
 if(!r.flagged)return 'Keep routine support in place. Recheck after the next activity update.';
 if(r.x.complains)return 'Follow up on the recorded complaint. Check whether it was resolved before discussing offers.';
 if(r.x.status===2)return 'Check whether the customer still uses the service and ask about any access issues.';
 if(r.x.call_failure>=8)return 'Ask about failed calls and offer a network quality check.';
 if(r.x.frequency_of_use<=30)return 'Ask about the change in service needs and check whether a lower-usage plan would fit.';
 return 'Schedule a check-in to review service quality and whether the plan fits current usage.';
}
const fieldLabel=(k,v)=>fields[k][3]?.[v-fields[k][1]]??fmt(v);
async function details(r){
 current=r;
 modal('Customer review',`<div class="loading" role="status">Reading model signals…</div>`,true);
 const id=modalId;
 try{
  if(!r.effects)Object.assign(r,await api('/api/predict',r.x));
  if(!dlg.open||id!==modalId)return;
  const effects=Object.entries(r.effects).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).slice(0,4);
  const warning=notice(r.x);
  $('.content').innerHTML=`<div class="row">${person(r,true)}${level(r)}</div>
  <div class="scoring" style="${tone(band(r.score))}"><div class="row"><strong>Churn risk score</strong><span class="num">${(r.score*100).toFixed(1)}<small> / 100</small></span></div>
  <span class="track"><span style="width:${pct(r.score)}"></span></span><small>${r.flagged?'Flagged for review':'Below the review cutoff'} · Threshold 30 / 100</small></div>
  ${warning?`<div class="warn">${warning}</div>`:''}
  <h3>Recommended action</h3><p>${recommend(r)}</p>
  <h3>Top score drivers</h3>
  ${effects.map(([k,v])=>`<div class="pair"><span>${fields[k][0]} · ${fieldLabel(k,r.x[k])}</span><b class="nowrap" style="color:var(--${v>0?'rd':'td'})">${v>0?'+':''}${(v*100).toFixed(1)} pts</b></div>`).join('')}
  <details><summary>How to read this score</summary><p>Points show average changes along this customer’s decision paths in 100 trees. A positive value increased the score. These four signals explain part of the model’s estimate, not why someone will leave. The score is not a calibrated probability.</p></details>
  <details><summary>All 11 inputs</summary>${Object.keys(fields).map(k=>`<div class="pair"><span>${fields[k][0]}</span><b>${fieldLabel(k,r.x[k])}</b></div>`).join('')}</details>
  <div class="formfoot">${btn('edit','Try changes') + (r.index>=0?btn('review',reviewed.has(r.index)?'Undo review':'Mark reviewed','ok','primary'):btn('save','Add to list','plus','primary'))}</div>`;
 }catch(e){if(id===modalId)$('.content').innerHTML=`<p class="err">${safe(e.message)}</p><div class="formfoot">${btn('retry-detail','Retry')}</div>`}
}
function buildInput(k,x){
 const [title,min,max,opts]=fields[k],val=x?.[k];
 return `<label>${title}${opts?`<select required name="${k}"><option value="">Select…</option>${opts.map((opt,i)=>`<option value="${i+min}" ${val===i+min?'selected':''}>${opt}</option>`).join('')}</select>`:
 `<input required type="number" inputmode="numeric" name="${k}" step="1" min="${min}" max="${max}" placeholder="${k==='charge_amount'?'0–9':'Enter value'}" value="${val??''}">`}</label>`
}
function editor(x=null){
 const keys=Object.keys(fields);
 modal('New prediction',`<form id="scoreForm"><p>Use activity from the first nine months. Try an example or enter a customer profile.</p>
 <div class="actions spacer">${btn('example','Low risk example','','small','data-band="Low"')}${btn('example','High risk example','','small','data-band="High"')}${btn('clear','Clear','','small')}</div>
 <div class="formtitle">Account details</div><div class="fields">${keys.slice(0,6).map(k=>buildInput(k,x)).join('')}</div>
 <div class="formtitle">Service activity</div><div class="fields">${keys.slice(6).map(k=>buildInput(k,x)).join('')}</div>
 <div class="err" role="alert"></div><div class="formfoot">${btn('close','Cancel')}<button class="btn primary" type="submit">${icon('activity')}Predict risk</button></div></form>`);
 const form=$('#scoreForm'),id=modalId;
 form.onsubmit=async e=>{
  e.preventDefault();
  const x=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,Number(v)]));
  const error=form.querySelector('.err'),submit=form.querySelector('button[type=submit]');
  error.textContent='';submit.disabled=true;submit.textContent='Scoring…';
  const fs=form.querySelectorAll('input,select,button');fs.forEach(el=>el.disabled=true);
  try{
   const out=await api('/api/predict',x);
   if(id===modalId&&dlg.open)details({x,...out,id:'Unsaved prediction',name:'New customer',index:-1});
  }catch(err){error.textContent=err.message;error.scrollIntoView({block:'nearest'})}
  finally{fs.forEach(el=>el.disabled=false);submit.textContent='Predict risk'}
 };
}
function about(){
 modal('About RetainTel',`<div class="brand"><img src="/static/logo.svg" alt="">RetainTel</div><p class="spacer">Telecom churn prediction and customer outreach prioritization. Built for the 2026–2027 machine learning course.</p><h3>Project team</h3>
 <div class="people">${[['Emad Shokry','emad-shokry'],['Nour Elbedwehy','nour-elbedwehy'],['Hossam Elshafei','hossam-elshafeii']].map(([name,url])=>`<a target="_blank" rel="noopener" href="https://www.linkedin.com/in/${url}/">${name}<small>LinkedIn</small></a>`).join('')}</div>
 <div class="notice">Demo records come from <a class="textbtn" href="https://doi.org/10.24432/C5JW3Z" target="_blank" rel="noopener">UCI Iranian Churn (2020)</a>, CC BY 4.0. We selected the test rows, removed outcome labels and assigned fictional names and IDs.</div>`)
}
function guide(){
 modal('Input guide',`<p>Use a single nine-month observation period. Enter non-negative whole numbers. Charge level and age group are category codes, not currency or exact age.</p>
 ${Object.entries(fields).map(([k,[label,lo,hi,opts]])=>`<div class="pair"><span>${label}</span><b>${k==='age_group'?'1 (youngest) to 5 (oldest)':opts?opts.map((s,i)=>`${i+lo} = ${s}`).join(', '):k==='charge_amount'?'0–9, or 10 with warning':fmt(lo)+'–'+fmt(hi)}</b></div>`).join('')}
 <div class="notice">For CSV imports, use the column names in the template. The original UCI column names also work. Additional columns, including Churn, are ignored. Only use anonymous records.</div>
 <div class="formfoot"><a class="btn" download href="/static/sample.csv">${icon('download')}CSV template</a>${btn('new','New prediction','plus','primary')}</div>`);
}
function help(){
 modal('How to use RetainTel',`<p>The overview starts with 636 test records and fictional names. Each small chart counts customers by call volume in groups of ten, ending at 150+ calls.</p>
 <h3>Review a customer</h3><p>Open a customer to see the model’s score drivers and a suggested action. Mark a flagged customer reviewed to remove them from the priority queue. You can undo this in Customers.</p>
 <h3>Run a prediction</h3><p>Use an example or fill in the 11 inputs. Trying changes creates a new prediction and leaves the original customer unchanged.</p>
 <h3>Work with a list</h3><p>Import up to 1,000 anonymous records and export the filtered ranking. Imports, manual records and review marks last until you reload or switch lists. Only numerical fields go to the scoring API.</p>
 <div class="formfoot">${btn('levels','Risk levels')+btn('guide','Input guide','file','primary')}</div>`)
}
function levels(){
 modal('Risk levels',`<p>The model scores each account from 0 to 100. Use the score to prioritize outreach. It is not a calibrated probability.</p>
 ${bands.map((b,i)=>`<div class="pair">${level({score:[.8,.4,.1][i]})}<b>${['70 and above','30 to below 70','Below 30'][i]}</b></div>`).join('')}
 <div class="notice">At 30 points the model flags a customer for review. We use 70 to highlight the highest-priority group in this interface. The review queue excludes records you marked reviewed.</div>`)
}
function csvRows(text){
 // Read quoted fields and doubled quotes. Validate row lengths before scoring.
 const rows=[];let row=[],cell='',quoted=false,endQuote=false;
 text=text.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n')+'\n';
 for(let i=0;i<text.length;i++){
  const ch=text[i];
  if(quoted){
   if(ch==='"'){if(text[i+1]==='"'){cell+='"';i++}else{quoted=false;endQuote=true}}
   else cell+=ch;
  }else if(ch===','||ch==='\n'){
   row.push(cell.trim());cell='';endQuote=false;
   if(ch==='\n'){if(row.length>1||row[0])rows.push(row);row=[]}
  }else if(ch==='"'&&cell===''&&!endQuote)quoted=true;
  else if(ch==='"'||endQuote)throw Error('Check quotation marks in your CSV.');
  else cell+=ch;
 }
 if(quoted)throw Error('An entry is missing a closing quote.');
 if(rows.length<2||rows.length>1001)throw Error('Include a header and 1 to 1,000 customer records.');
 const cols=rows.shift().map(h=>h.toLowerCase().replace(/\s+/g,'_'));
 if(new Set(cols).size!==cols.length)throw Error('Column names must be unique.');
 const keys=Object.keys(fields);
 const missing=keys.filter(k=>!cols.includes(k));
 if(missing.length)throw Error('Missing columns: '+missing.join(', ')+'. Download the template for the correct header.');
 const ids=new Set();
 return rows.map((a,i)=>{
  if(a.length!==cols.length)throw Error('Record '+(i+1)+' has the wrong number of columns.');
  const x={};
  for(const k of keys){
   const value=a[cols.indexOf(k)];
   if(!/^\d+(?:\.0+)?$/.test(value)||!Number.isSafeInteger(Number(value)))throw Error('Record '+(i+1)+': enter a whole number for '+k+'.');
   x[k]=Number(value);
  }
  const id=a[cols.indexOf('customer_id')]||'CSV-'+String(i+1).padStart(4,'0');
  if(id.length>48||/[\r\n]/.test(id)||ids.has(id))throw Error('Record '+(i+1)+': enter a unique ID up to 48 characters.');
  ids.add(id);
  return {x,id,index:i,name:'Customer '+(i+1)};
 });
}
async function loadRows(rows){
 const results=await api('/api/score-list',rows.map(r=>r.x));
 if(!Array.isArray(results)||results.length!==rows.length)throw Error('Incomplete scoring response. Retry the import.');
 return rows.map((row,i)=>({...row,...results[i]}));
}
function replace(rows,label){
 data=rows.slice();source=label;reviewed.clear();filters=defaultFilter();dlg.close();changePage('overview');
}
function importer(){
 modal('Import customers',`<p>Choose a CSV with 11 numeric inputs and an optional anonymous customer_id. Use up to 1,000 records (1 MB).</p>
 <button class="drop" type="button" id="zone" style="width:100%">${icon('upload')}<strong>Drop a CSV here or browse files</strong><small>Only numeric inputs are sent for scoring.</small></button><input type="file" accept=".csv,text/csv" hidden id="file">
 <div class="row"><a class="link" href="/static/sample.csv" download>${icon('download')}Download sample CSV</a><button class="textbtn" data-act="guide">Input guide</button></div>
 <div class="notice" id="importnote">Scoring a file replaces the current list and review marks. Export the current list first if you need to keep it. Reloading restores the demo.</div>
 <div class="err" role="alert"></div>
 <div class="formfoot">${btn('close','Cancel')+btn('submitfile','Score customers','activity','primary','disabled')}</div>`);
 const zone=$('#zone'),file=$('#file'),confirm=$('[data-act="submitfile"]'),err=$('.err'),id=modalId;
 let rows,version=0;
 async function select(f){
  if(!f)return;
  const run=++version;confirm.disabled=true;err.textContent='';rows=null;
  zone.querySelector('strong').textContent=f.name;
  try{
   if(!f.name.toLowerCase().endsWith('.csv')||f.size>1000000)throw Error('Select a .csv file no larger than 1 MB.');
   const text=await f.text();
   if(run!==version||modalId!==id)return;
   rows=csvRows(text);
   const warnings=rows.filter(r=>notice(r.x)).length;
   zone.querySelector('small').textContent=fmt(rows.length)+' records ready'+(warnings?' · '+warnings+' with data warnings':'');
   confirm.disabled=false;
  }catch(e){zone.querySelector('small').textContent='Choose another file';err.textContent=e.message}
 }
 zone.onclick=()=>file.click();
 file.onchange=()=>select(file.files[0]);
 zone.ondragover=e=>{e.preventDefault();zone.classList.add('drag')};
 zone.ondragleave=()=>zone.classList.remove('drag');
 zone.ondrop=e=>{e.preventDefault();zone.classList.remove('drag');if(!zone.disabled)select(e.dataTransfer.files[0])};
 confirm.onclick=async()=>{
  if(!rows)return;
  confirm.disabled=zone.disabled=true;confirm.textContent='Scoring…';
  try{
   const ready=await loadRows(rows);
   if(modalId===id&&dlg.open){replace(ready,'CSV import');toast(fmt(rows.length)+' customers scored')}
  }catch(e){err.textContent=e.message;confirm.disabled=zone.disabled=false;confirm.textContent='Retry'}
 };
}
function exportRows(){
 const quote=v=>{let t=String(v);if(/^\s*[=+@-]/.test(t))t="'"+t;return '"'+t.replaceAll('"','""')+'"'};
 const cols=Object.keys(fields);
 const values=filtered().map(r=>[r.id,...cols.map(k=>r.x[k]),(r.score*100).toFixed(2),band(r.score),r.flagged,reviewed.has(r.index),notice(r.x),recommend(r)]);
 const text=[['customer_id',...cols,'risk_score','risk_level','flagged','reviewed','warnings','suggested_action'],...values].map(row=>row.map(quote).join(',')).join('\r\n');
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([text],{type:'text/csv;charset=utf-8'}));a.download='retaintel-customers.csv';a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),5000);
 toast(fmt(values.length)+' customers exported');
}
function selectSource(){
 modal('Customer list',`<p>You’re viewing ${fmt(data.length)} records from ${source.toLowerCase()}. The demo uses test records with fictional names and identifiers. An import replaces this list.</p>
 <div class="formfoot">${btn('reset','Restore demo','data')+btn('import','Import CSV','upload','primary')}</div>`)
}
document.addEventListener('click',e=>{
 const target=e.target.closest('[data-act]');
 if(!target)return;
 const {act,index}=target.dataset;
 switch(act){
  case 'theme':theme(document.documentElement.classList.toggle('dark'));try{localStorage.setItem('rt-theme',document.documentElement.classList.contains('dark')?'dark':'light')}catch{}break;
  case 'close':dlg.close();break;
  case 'about':about();break;
  case 'help':help();break;
  case 'levels':levels();break;
  case 'guide':guide();break;
  case 'source':selectSource();break;
  case 'reset':modal('Restore demo data?',`<p>Your current list, added predictions and review marks will be cleared. Restore the original 636 demo records?</p><div class="formfoot">${btn('close','Cancel')+btn('restore','Restore demo','','primary')}</div>`);break;
  case 'restore':replace(demo,'Demo data');break;
  case 'new':editor();break;
  case 'edit':editor(current.x);break;
  case 'clear':editor();break;
  case 'example':{
   const entry=demo.find(r=>band(r.score)===target.dataset.band&&!notice(r.x)&&r.score<.99&&r.score>.005);
   for(const [k,v] of Object.entries(entry.x))$('#scoreForm').elements[k].value=v;
   $('.err').textContent='';break;
  }
  case 'detail':details(data[Number(index)]);break;
  case 'retry-detail':details(current);break;
  case 'review':{
   const done=reviewed.has(current.index);
   if(done)reviewed.delete(current.index);else reviewed.add(current.index);
   dlg.close();render();toast(done?'Review mark removed':'Customer marked reviewed');break;
  }
  case 'save':{
   const i=data.length;
   let id='NEW-'+(i+1);while(data.some(r=>r.id===id))id+='X';
   data.push({...current,index:i,id,name:'New customer '+(i+1)});
   dlg.close();filters=defaultFilter();changePage('customers');details(data[i]);break;
  }
  case 'import':importer();break;
  case 'export':exportRows();break;
  case 'prev':filters.page--;results();break;
  case 'next':filters.page++;results();break;
  case 'all':list();break;
  case 'queue':list('queue');break;
  case 'high':list('High');break;
  case 'flagged':list('flagged');break;
  case 'active':list('all','1');break;
  case 'band':list(target.dataset.band);break;
  case 'retry':init();break;
 }
});
async function init(){
 try{
  const [schema,rows]=await Promise.all([api('/api/fields'),api('/static/demo.json')]);
  fields=schema.fields;
  demo=await loadRows(rows.map((x,i)=>({x,index:i,id:'RT-'+String(10401+i),name:alias(i)})));
  data=demo.slice();render();
 }catch(e){main.innerHTML=`<div class="loading"><p>${safe(e.message)}</p><div class="flex spacer" style="justify-content:center">${btn('retry','Try again','','primary')}</div></div>`}
}
init();

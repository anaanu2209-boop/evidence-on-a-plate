const paper = {
  "id": "006",
  "code": "N",
  "folder": "nutrition-gene-stats",
  "field": "Nutrigenomics · Evidence synthesis",
  "title": "Food evidence atlas",
  "question": "Does a published study actually connect this food to the requested biomarker, tissue and time window?",
  "dataset": "Human studies",
  "sample": "6 endpoint records",
  "method": "Evidence mapping",
  "map": [
    [
      "references",
      "Evidence",
      "Feeding and crossover studies"
    ],
    [
      "knowledge",
      "Method",
      "Match exposure, tissue, time and assay"
    ],
    [
      "poc",
      "Experiment",
      "Change food or endpoint"
    ],
    [
      "idea",
      "Decision",
      "Report a direct match or abstain"
    ],
    [
      "thesis",
      "Test",
      "Blinded review of unseen studies"
    ],
    [
      "future",
      "Remaining gap",
      "Independent curation and replication"
    ]
  ],
  "idea": [
    [
      "The question behind a food search",
      "A researcher types salmon and asks about gene expression. A study measuring blood fats after salmon [N1] and a different study measuring RNA after fish oil [N5] do not establish a salmon-to-RNA effect. The same issue arises when a sprout study is used to describe mature broccoli."
    ],
    [
      "A practical tool",
      "The atlas compares an intended claim with recorded exposures and assays. Select salmon and gene expression, then switch to fish oil and white adipose tissue. The evidence changes because both the material and the measurement matter. Every recorded endpoint links back to its source."
    ],
    [
      "Research gap",
      "Can preserving the original food preparation, tissue and sampling window reduce unsupported citations without hiding too many directly measured outcomes? Existing biomarker validation criteria [N6] motivate the checks. The proposed contribution is a testable retrieval and abstention policy."
    ],
    [
      "Why the platform stops here",
      "The roadmap proposes a whole-food health score. This prototype stops at study-level measurements. It cannot infer personal response, changes in DNA sequence, tissue concentrations, therapeutic benefit or a causal pathway."
    ]
  ],
  "thesis": [
    [
      "MSc · How often does a food claim outrun its source?",
      "Hypothesis: requiring material, assay, tissue and time agreement will reduce false direct citations by at least 15 percentage points versus keyword retrieval while sacrificing no more than five points of recall. Margins are proposed for review with nutrition researchers."
    ],
    [
      "Benchmark design",
      "Sample human dietary intervention papers by food family. Two reviewers independently label claim–paper pairs as directly measured, indirect or unsupported. Resolve disagreements blind to system output. Keep all publications from one trial in the same split. Reserve entire food families for the final test."
    ],
    [
      "Analysis plan",
      "Measure false matches per 100 requests and recall among answerable requests. Count abstentions and review time. Use paired trial-cluster bootstrap intervals. Select the sample size by simulation for 80% joint power after a separate annotation pilot. Lock the ontology and cutoffs before the test. If precision cannot be achieved, report a feasibility study."
    ],
    [
      "PhD · Transport of nutrition evidence",
      "Test whether context-aware retrieval with calibrated abstention transfers across dietary cultures, cohorts and specimen types. Compare curated, keyword and learned retrieval at the same coverage. Audit omissions by evidence availability and language before supporting clinical research workflows."
    ],
    [
      "24-month route",
      "Months 1–6 define the evidence schema and dual-review rubric. Months 7–12 curate trials and measure agreement. Months 13–18 freeze and test the comparator systems. Months 19–24 repeat on another food family, publish the audit protocol and defend the findings."
    ]
  ],
  "knowledge": [
    [
      "Source boundaries",
      "The supplied roadmap, pages 1–2, 12–16 and 25–27, motivates the question. Its prototype values on pages 18–24 are examples. This atlas uses independently located evidence. It contains six records from five sources. Two endpoints in the salmon study count as one trial."
    ],
    [
      "Matching algorithm",
      "Select the same exposure, outcome family and any specified tissue and time filters. Wildcards leave that field unrestricted. Related preparations are shown for review only. A tick means the filter passed, not that a statistically significant change was observed. Open the source before using a matching record."
    ],
    [
      "Four kinds of measurement",
      "The salmon study measured inflammation markers and plasma fatty acids [N1]. The broccoli soup study measured gastric gene expression [N3]. A sprout study measured HDAC activity in blood cells [N4]. The collection has no direct DNA methylation or microRNA record. RNA expression, enzyme activity and methylation are distinct outcomes."
    ],
    [
      "Model boundaries",
      "AlphaFold 3 predicts structures [N7]. Enformer predicts regulatory measurements from sequence [N8]. Neither turns a meal into a measured tissue response. No structural predictions, personalized variants or molecular affinities are fabricated here."
    ],
    [
      "Data flow",
      "Published source → manually checked endpoint record → local matching API → evidence table and downloadable records. The table includes timing and preparation mismatches so an analyst can see why a result was excluded. The site sends no food or genomic data to external models."
    ]
  ],
  "future": [
    [
      "01 · Check the records",
      "Add a second curator, a trial identifier, comparator, confidence interval, detailed timing, attrition and risk-of-bias fields. Keep partially reported effects ungraded."
    ],
    [
      "02 · Test retrieval errors",
      "Include hard negatives such as a structurally similar food, a different specimen or an RNA outcome substituted for a protein outcome. Release the test set only where permissions allow."
    ],
    [
      "03 · Extend coverage responsibly",
      "Add food composition identifiers and carefully matched intervention cohorts. Seek independent evidence for exposure and response separately. Leave unsupported links blank. Consider genotype effect modification only with consented data and adequate interaction power."
    ]
  ],
  "refs": [
    [
      "Raatz et al. · PMID 23351633",
      "Dose-dependent consumption of farmed Atlantic salmon",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC3572904/",
      "Abstract and trial design. Four-week periods, plasma phospholipid n-3 proportions and measured inflammatory endpoints."
    ],
    [
      "Vermeulen et al. · PMID 18950181",
      "Bioavailability and kinetics of sulforaphane after cooked versus raw broccoli",
      "https://pubmed.ncbi.nlm.nih.gov/18950181/",
      "Small crossover study. Preparation affected exposure."
    ],
    [
      "Gasper et al. · PMID 17585021",
      "Broccoli intake and human gastric mucosal gene expression",
      "https://pubmed.ncbi.nlm.nih.gov/17585021/",
      "Six-hour crossover assay. Standard and high-glucosinolate preparations differed."
    ],
    [
      "Myzak et al. · PMID 17259330",
      "Human blood-cell HDAC activity after broccoli sprouts",
      "https://pubmed.ncbi.nlm.nih.gov/17259330/",
      "Only the human substudy informs the atlas. The other experiments are not dietary outcome evidence."
    ],
    [
      "NCBI GEO · GSE27386",
      "Fish oil and placebo · human white adipose tissue",
      "https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE27386",
      "The series matrix is adipose tissue. The umbrella study mentions additional tissues."
    ],
    [
      "Dragsted et al. · 2018",
      "Validation of biomarkers of food intake",
      "https://pubmed.ncbi.nlm.nih.gov/29861790/",
      "Framework for evaluating candidate intake markers. Exposure does not imply efficacy."
    ],
    [
      "Abramson et al. · Nature 2024",
      "Accurate structure prediction of biomolecular interactions with AlphaFold 3",
      "https://www.nature.com/articles/s41586-024-07487-w",
      "Structural prediction scope."
    ],
    [
      "Avsec et al. · Nature Methods 2021",
      "Effective gene expression prediction from sequence by integrating long-range interactions",
      "https://www.nature.com/articles/s41592-021-01252-x",
      "Sequence-based model inputs and outputs."
    ]
  ]
}
const main=document.querySelector('main')
const id = 'atlas'
const page = location.pathname.split('/')[2] || 'idea'
const tabs={idea:'Idea',poc:'Working POC',thesis:'Thesis proposal',references:'References',knowledge:'Knowledge',future:'Future work'}
const pct=(n,d=1)=>(n*100).toFixed(d)+'%', num=n=>Math.round(n).toLocaleString('en-US')
const link=(slug,key,text)=>`<a href="/${slug}/${key}">${text}</a>`

const btn=(href,label)=>`<a class="btn" href="${href}">${label} <span>↗</span></a>`
const title=(kicker,heading,subtitle)=>`<section class="intro"><div class="eyebrow">${kicker}</div><h1>${heading}</h1><p>${subtitle}</p></section>`
const select=(n,vals)=>`<select id="${n}" name="${n}">${vals.map(v=>`<option value="${v[0]}">${v[1]}</option>`).join('')}</select>`
const refs=s=>s.replace(/([FBGTCNS])(\d+)/g,(_,a,b)=>`<a class="cite" href="/${id}/references#${a+b}">${a+b}</a>`)
function map(){
  document.title=paper.title+' · Knowledge map'
  main.className=id
  main.innerHTML=title(paper.title,'Knowledge map',paper.question)+
    '<section class="branches"><article>'+paper.map.map(([route,label,detail])=>
      link(id,route,'<small>'+label+'</small>'+detail+' <span>↗</span>')).join('')+'</article></section>'
 }
function project(){
 document.title=paper.title+' · '+tabs[page]+' | Anushka'
 main.className=id
 main.innerHTML=`<section class="mast"><div><div class="eyebrow"><a href="/">Overview</a> / ${paper.id} &nbsp; · &nbsp; ${paper.field}</div><h1>${paper.title}</h1><p>${paper.question}</p></div>
 ${page==='poc'?'<button id="download" disabled>Download results ↓</button>':btn('/'+id+'/poc','Open experiment')}</section>
 <nav class="tabs" aria-label="Project">${Object.entries(tabs).map(([k,t])=>`<a href="/${id}/${k}" ${k===page?'aria-current="page"':''}>${t}</a>`).join('')}</nav><div id="panel"></div>`
 const panel=document.querySelector('#panel')
 if(page==='poc') return experiment(panel)
 const isRefs=page==='references'
 const sections=isRefs?paper.refs:paper[page]
 panel.innerHTML=`<div class="reading"><aside><div class="eyebrow">${paper.id} / ${tabs[page]}</div>
 <h2>${isRefs?sections.length+' sources':paper.method}</h2><p>${isRefs?'Targeted literature review, 31 Dec 2026. Follow links for the original work.':'Research pilot · '+paper.folder+' · '+paper.sample}</p>
 <button id="print">Print / save PDF</button></aside><div>
 ${sections.map(([a,b,c,d],i)=>isRefs?`<section class="ref" id="${paper.code+(i+1)}"><small>[${paper.code+(i+1)}] &nbsp; ${a}</small><h3><a href="${c}" target="_blank" rel="noopener">${b} ↗</a></h3><p>${d}</p><span class="printurl">${c}</span></section>`:`<section><h3>${a}</h3><p>${refs(b)}</p></section>`).join('')}
 <div class="actions">${btn('/'+id+'/poc','Run the pilot')}${link(id,page==='future'?'idea':Object.keys(tabs)[Object.keys(tabs).indexOf(page)+1],'Continue →')}</div></div></div>`
 document.querySelector('#print').onclick=()=>window.print()
 if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView()
}
const controls={"atlas":[["food","Study exposure",[["salmon","Salmon"],["oil","Fish oil"],["broccoli","Broccoli"],["sprouts","Broccoli sprouts"]]],["outcome","Endpoint",[["rna","Gene expression"],["exposure","Exposure marker"],["inflammation","Inflammation"],["hdac","HDAC activity"],["methylation","DNA methylation"],["mirna","MicroRNA"]]],["tissue","Compartment",[["any","Any"],["blood","Blood"],["gastric","Gastric mucosa"],["adipose","White adipose"]]],["window","Timing",[["any","Any"],["acute","Hours"],["weeks","Weeks"]]]]}
async function experiment(panel){
 const search=new URLSearchParams(location.search)
 panel.innerHTML=`<form>${controls[id].map(([n,t,v])=>`<label>${t}${select(n,v)}</label>`).join('')}<button type="reset">Reset</button></form>
 <div id="out" aria-live="polite"></div>`
 const form=panel.querySelector('form'),out=panel.querySelector('#out'),down=document.querySelector('#download')
 for(const el of form.querySelectorAll('select'))if([...el.options].some(o=>o.value===search.get(el.name)))el.value=search.get(el.name)
 let request=0
 async function update(){
  const ticket=++request,q=new URLSearchParams(new FormData(form))
  down.disabled=true
  out.innerHTML='<p>Computing the comparison…</p>'
  try{
   const res=await fetch('/api/'+id+'?'+q)
   if(!res.ok)throw Error('API error')
   const data=await res.json()
   if(ticket!==request)return
   history.replaceState(null,'','?'+q)
   out.innerHTML=nutritionPanel(data,{metrics,figure,table,pct})+
   `<div class="actions"><button id="csv">Export rows · CSV ↓</button>${link(id,'knowledge','Methods and assumptions →')}</div>`
   const view=out.querySelector('#view')
   const redraw=()=>nutritionChart(data,view.value)
   view.onchange=redraw
   redraw()
   down.disabled=false
   down.onclick=()=>download(JSON.stringify(data,null,2),'json')
   out.querySelector('#csv').onclick=()=>{
    const keys=Object.keys(data.rows[0])
    const csv=v=>typeof v==='string'?'"'+v.replaceAll('"','""')+'"':v??''
    download([keys.join(','),...data.rows.map(r=>keys.map(k=>csv(r[k])).join(','))].join('\n'),'csv')
   }
  }catch(e){if(ticket===request)out.innerHTML='<p role="alert">Could not load this run. Check the local container and retry.</p>';console.error(e)}
 }
 form.onchange=update
 form.onreset=()=>setTimeout(update,0)
 await update()
}
function download(s,ext){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([s],{type:ext==='json'?'application/json':'text/csv'}))
 a.download=paper.folder+'-'+id+'.'+ext
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
const metrics=items=>`<div class="metrics">${items.map(([name,value,sub])=>`<div><small>${name}</small><strong>${value}</strong><span>${sub}</span></div>`).join('')}</div>`
const figure=(heading,options)=>`<section class="figure"><div class="fighead"><h2>${heading}</h2><label>View ${select("view",options)}</label></div><div id="plot"></div></section>`
const table=(summary,cols,rows)=>`<details open><summary>${summary}</summary><div class="scroll"><table><thead><tr>${cols.map(x=>'<th>'+x+'</th>').join('')}</tr></thead><tbody>${rows.map(row=>'<tr>'+row.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')}</tbody></table></div></details>`
const foods={salmon:'Salmon',oil:'Fish oil',broccoli:'Broccoli',sprouts:'Broccoli sprouts'}
const endpoints={rna:'Gene expression',exposure:'Exposure marker',inflammation:'Inflammation',hdac:'HDAC activity',methylation:'DNA methylation',mirna:'MicroRNA'}
function nutritionPanel(d,{metrics,figure,table}){
 const p=d.parameters
  const pool=d.rows.filter(r=>r.family)
  return metrics([['Exposure',foods[p.food],'Study material'],['Related records',pool.length,'Across preparations'],['Endpoint matches',pool.filter(r=>r.same_endpoint).length,'Within related records'],['Direct matches',d.direct,'All filters applied']])+
  figure('Evidence path',[['evidence','Closest evidence'],['all','All records']])+
  '<aside class="notice"><b>'+(d.direct?'Endpoint measured.':'No direct match in this collection.')+'</b> A match does not imply benefit. Missing evidence does not establish no effect. Six endpoint records from five sources.</aside>'+
  '<section class="sources">'+pool.map(r=>'<article><small>'+r.status+' · <a class="cite" href="/atlas/references#'+r.ref+'">'+r.ref+' ↗</a></small><h3>'+foods[r.item]+' · '+r.label+'</h3><p>'+r.design+' · '+r.location+'</p><p>'+r.result+'</p></article>').join('')+'</section>'
}
function nutritionChart(d,view){
 const box=document.querySelector('#plot'),p=d.parameters
 let svg='',info,n,start=0
  const rows=d.rows.filter(r=>view==='all'||r.family)
  n=rows.length
  info=i=>rows[i].ref+' · '+rows[i].status+' · '+rows[i].label
  svg='<div class="chain">'+foods[p.food]+' → '+endpoints[p.outcome]+' → '+(d.direct?'Measured':'Evidence gap')+'</div><div class="scroll"><table><thead><tr><th>Study</th><th>Exposure</th><th>Endpoint</th><th>Tissue</th><th>Timing</th></tr></thead><tbody>'+rows.map(r=>'<tr><td>'+r.ref+'</td>'+[[r.same_food,foods[r.item]],[r.same_endpoint,endpoints[r.endpoint]],[p.tissue==='any'||p.tissue===r.location,r.location],[p.window==='any'||p.window===r.window,r.window]].map(([ok,s])=>'<td>'+(ok?'✓ ':'× ')+s+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
 box.innerHTML=svg+'<input aria-label="Inspect evidence" type="range" min="0" max="'+(n-1)+'"><output></output>'
 const range=box.querySelector('input')
 range.value=start
 range.oninput=()=>{
  const i=Number(range.value)
  box.querySelector('output').textContent=info(i)
  box.querySelectorAll('tbody tr').forEach((row,j)=>row.classList.toggle('chosen',i===j))
 }
 range.oninput()
}

document.querySelector('header nav a[href="'+(location.pathname==='/map'?'/map':'/')+'"]').setAttribute('aria-current','page')
if(location.pathname==='/map')map()
else project()

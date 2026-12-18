const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/pdf-utils-B-ZZEIYu.js","assets/vendor-DUt92hyM.js","assets/vendor-Bm9pc7OI.css","assets/RequestChainExecutionFlow-DAogDajy.js","assets/button-DEu2jfc9.js","assets/radix-ui-cH73mdy_.js","assets/index-BUxf7YiC.js","assets/tanstack-BSUVGi02.js","assets/icons-DT8-bHmv.js","assets/router-CSMLMebU.js","assets/index-B57rIJ1g.css","assets/curlImporter-UdubpsKl.js","assets/TestCaseDetail-B5-ReqXa.js","assets/VariablesAndDataFlow-COQoOcdg.js","assets/card-Px4hFF1v.js","assets/RequestGrouping-De5TQHhQ.js"])))=>i.map(i=>d[i]);
import{E as He,_ as W}from"./pdf-utils-B-ZZEIYu.js";import{j as t,b3 as Ve,r as $,z as q}from"./vendor-DUt92hyM.js";import{b as ue,u as Ne}from"./router-CSMLMebU.js";import{b as Ge}from"./tanstack-BSUVGi02.js";import{a as Y,e as ce}from"./exportDate-Dtt2FZeP.js";import{L as $e}from"./OptraLogo-Cw5cE5z2.js";import{r as me,w as se,T as P,l as U,m as O,n as We}from"./index-BUxf7YiC.js";import{T as Ke,a9 as Ye,c8 as Xe,k as K,z as Qe,p as Ze,a_ as xe,ag as he,X as et,i as ne,al as fe,b4 as tt,aJ as ke,r as st,N as Te,b8 as Se,aa as Ce,bh as Re,H as at,v as nt,Q as rt,aB as Ee,j as Ae,c9 as ze,bf as ot}from"./icons-DT8-bHmv.js";import{u as ae}from"./useWorkspace-C8j9Bx5t.js";import{J as Me}from"./JiraIcon-Ds3Dr8Jg.js";import{g as Fe,c as it}from"./integrationTools.service-Bihrtz32.js";import{I as lt}from"./input-BHTTwYlm.js";import{T as ct}from"./textarea-CQk5ilbm.js";import{B as re}from"./button-DEu2jfc9.js";import{D as dt,a as pt,b as ut,c as mt}from"./dialog-Cel4j05W.js";import"./radix-ui-cH73mdy_.js";import"./collectionStore-BygBaqcB.js";const Ie=(e,n)=>{const r=`${window.location.origin}/executions/report/test_suite/${e}?executionId=${n}`;navigator.share?navigator.share({title:"Test Suite Report",text:"View this comprehensive API test suite report",url:r}).catch(console.error):navigator.clipboard?navigator.clipboard.writeText(r).then(()=>alert("Shareable link copied to clipboard!")).catch(()=>prompt("Copy this shareable link:",r)):prompt("Copy this shareable link:",r)},xt=(e,n,r={})=>{const s=r.data??window.__REPORT_DATA__;if(!s){alert("Report data not available for export");return}const a=zt(s,e,{codeTheme:r.codeTheme??"light"}),c=new Blob([a],{type:"text/html"}),d=URL.createObjectURL(c),l=document.createElement("a");l.href=d,l.download=n,document.body.appendChild(l),l.click(),l.remove(),URL.revokeObjectURL(d)},N=e=>String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;"),B=e=>String(e??"").toLowerCase().trim(),ht=e=>`${(Number(e||0)/1e3).toFixed(2)}s`,Le=e=>e==null||!Number.isFinite(Number(e))?"—":`${Math.round(Number(e))} ms`,ge=e=>{if(e==null)return"—";const n=Number(e);return!n||n<0?"0 B":n<1024?`${n} B`:n<1024*1024?`${(n/1024).toFixed(1)} KB`:`${(n/(1024*1024)).toFixed(1)} MB`},de={200:"OK",201:"Created",202:"Accepted",204:"No Content",301:"Moved",302:"Found",304:"Not Modified",400:"Bad Request",401:"Unauthorized",403:"Forbidden",404:"Not Found",405:"Method Not Allowed",409:"Conflict",415:"Unsupported Media",422:"Unprocessable",429:"Too Many Requests",431:"Headers Too Large",500:"Server Error",502:"Bad Gateway",503:"Unavailable",504:"Gateway Timeout"},_e=e=>{const n=typeof e=="string"?parseInt(e,10):e;return typeof n=="number"&&Number.isFinite(n)&&n>0?n:null},gt=e=>{try{const n=new URL(e);return`${n.protocol}//${n.host.toLowerCase()}${n.pathname.replace(/\/$/,"")}${n.search}`}catch{return(e||"").trim().replace(/\/$/,"")}},Be=e=>{let n=e;if(typeof e=="string")try{n=JSON.parse(e)}catch{return{code:null,body:e,isJson:!1}}if(n&&typeof n=="object"&&"statusCode"in n){const r=n.body;let s="",a=!1;if(typeof r=="string")try{s=JSON.stringify(JSON.parse(r),null,2),a=!0}catch{s=r}else r!=null&&(s=JSON.stringify(r,null,2),a=!0);return{code:_e(n.statusCode),body:s,isJson:a}}return{code:null,body:n==null?"":JSON.stringify(n,null,2),isJson:!0}},ft=e=>Array.isArray(e.informationDisclosure)?e.informationDisclosure:[],ee="••••••••",bt="password|passwd|pwd|secret|token|accessToken|access_token|refreshToken|refresh_token|idToken|id_token|apiKey|api_key|clientSecret|client_secret",De=e=>e.replace(new RegExp(`("(?:${bt})"\\s*:\\s*")([^"]*)(")`,"gi"),`$1${ee}$3`),yt=(e="")=>De(e.replace(/\s*-H\s+(["'])User-Agent:.*?\1\s*\\?\n?/gi," ").replace(/(-H\s+["'](?:proxy-)?authorization\s*:\s*)((?:bearer|basic|token)\s+)?([^"']+)(["'])/gi,(n,r,s="",a,c)=>`${r}${s}${ee}${c}`).replace(/(-H\s+["'][\w-]*(?:api[-_]?key|token|secret|cookie|session)[\w-]*\s*:\s*)([^"']+)(["'])/gi,`$1${ee}$3`).replace(/(\s(?:-u|--user)\s+["']?)([^:\s"']+):([^\s"']+)/g,`$1$2:${ee}`)),vt=(e,n)=>{if(!Array.isArray(n)||!n.length||!e.length)return e;const r=new Map,s=e.find(a=>B(a.category)==="positive"||B(a.subCategory)==="happy path")??e[0];for(const a of n){const c=(a==null?void 0:a.testCaseId)??(a==null?void 0:a.testcaseId)??(a==null?void 0:a.testCaseID);let d=c?e.find(l=>l.id===c||l.testcase_id===c):void 0;if(!d&&(a==null?void 0:a.responseTime)!=null){const l=e.filter(p=>Number(p.duration)===Number(a.responseTime)&&(a.responseStatus==null||Be(p.response).code===Number(a.responseStatus)));l.length===1&&(d=l[0])}d??(d=s),r.set(d,[...r.get(d)??[],{status:B(a==null?void 0:a.status)||"skipped",summary:(a==null?void 0:a.description)||(a==null?void 0:a.type),type:a==null?void 0:a.type,category:a==null?void 0:a.category,field:a==null?void 0:a.field,expectedValue:(a==null?void 0:a.expectedValue)===""||a==null?void 0:a.expectedValue,actualValue:a==null?void 0:a.actualValue,details:a!=null&&a.errorMessage?[String(a.errorMessage)]:void 0}])}return e.map(a=>r.has(a)?{...a,assertionResults:[...a.assertionResults??[],...r.get(a)]}:a)},wt=e=>{const n=[],r=new Set,s=(a,c)=>{if(a){if(a.id){if(r.has(a.id))return;r.add(a.id)}n.push({...a,method:a.method||(c==null?void 0:c.method),url:a.url||(c==null?void 0:c.url)})}};for(const a of e.requests??[]){const c=n.length;for(const[l,p]of Object.entries(a||{}))l.endsWith("Tests")&&Array.isArray(p==null?void 0:p.testCases)&&p.testCases.forEach(m=>s(m,a));const d=vt(n.slice(c),a==null?void 0:a.assertionLogs);n.splice(c,d.length,...d)}if(n.length)return n;for(const[a,c]of Object.entries(e||{}))a.endsWith("Tests")&&Array.isArray(c==null?void 0:c.apis)&&c.apis.forEach(d=>s(d));return n},jt=e=>{var c;const n=["passed","failed","skipped"].includes(B(e.status))?B(e.status):"unknown",r=Be(e.response),s=_e((c=e.expectedResponse)==null?void 0:c.status),a=r.code;return{...e,st:n,expected:s,actual:a,mismatch:n==="failed"&&s!=null&&s!==a,resp:r,disclosures:ft(e)}},Nt=e=>{const n=new Map;for(const r of e){const s=gt(r.url||"");n.has(s)||n.set(s,{endpoint:r.url||"(no URL)",rows:[]}),n.get(s).rows.push(r)}return[...n.values()].sort((r,s)=>s.rows.filter(a=>a.st==="failed").length-r.rows.filter(a=>a.st==="failed").length)},Pe={passed:"✓ Passed",failed:"✕ Failed",skipped:"– Skipped",unknown:"? Unknown"},te=(e,n=!1)=>e==null?'<span class="muted">—</span>':`<span class="${n?"bad b":""}"><span class="mono">${e}</span>${de[e]?` <span class="muted">${N(de[e])}</span>`:""}</span>`,oe=5e4,be=(e,n)=>{const r=e||"",s=r.length>oe;return`<pre class="code${n?" dark":""}">${N(s?r.slice(0,oe):r)}</pre>${s?`<p class="muted small">Truncated — showing the first ${oe.toLocaleString()} characters.</p>`:""}`},$t=(e,n)=>{const r=[];if(e.st==="failed"){const a=(e.errorMessage||"").trim()||(e.mismatch?`Expected status ${e.expected}, but got ${e.actual??"no response"}`:"The test failed, but no reason was returned.");r.push(`
      <div class="box box-bad">
        <div class="box-h">Failure reason</div>
        <div class="box-b"><p class="pre-wrap">${N(a)}</p>
          ${e.expected!=null||e.actual!=null?`<p class="small">Expected ${te(e.expected)} → Actual ${te(e.actual,e.mismatch)}</p>`:""}
        </div>
      </div>`)}e.disclosures.length&&r.push(`
      <div class="box box-warn">
        <div class="box-h">🔒 Information disclosure · ${e.disclosures.length} finding${e.disclosures.length===1?"":"s"}</div>
        <div class="box-b">${e.disclosures.map(a=>`<div class="finding">
              <span class="sev">${N(a.severity??"")}</span> <b>${N(a.category??"")}</b>
              ${a.location?`<span class="muted">in response ${N(a.location)}${a.header?` <span class="mono">${N(a.header)}</span>`:""}</span>`:""}
              ${a.message?`<div>${N(a.message)}</div>`:""}
              ${Array.isArray(a.markers)&&a.markers.length?`<div class="small">Found: ${a.markers.map(c=>`<code>${N(c)}</code>`).join(" ")}</div>`:""}
            </div>`).join("")}</div>
      </div>`);const s=Array.isArray(e.assertionResults)?e.assertionResults:[];if(s.length){const a={failed:0,skipped:1,passed:2},c=[...s].sort((d,l)=>(a[B(d.status)]??3)-(a[B(l.status)]??3));r.push(`
      <div class="sub-h">Assertions</div>
      <table class="inner">
        <thead><tr><th>Status</th><th>Check</th><th>Expected</th><th>Actual</th></tr></thead>
        <tbody>${c.map(d=>{const l=B(d.status);return`<tr>
              <td class="nowrap st-${N(l)}">${N(Pe[l]??l)}</td>
              <td>${N(d.summary||d.description||d.type||"")}${Array.isArray(d.details)&&d.details.length?`<ul class="details">${d.details.map(p=>`<li>${N(p)}</li>`).join("")}</ul>`:""}</td>
              <td class="mono">${N(d.expectedValue??"—")}</td>
              <td class="mono ${l==="failed"?"bad":""}">${N(d.actualValue??"—")}</td>
            </tr>`}).join("")}</tbody>
      </table>`)}return e.requestCurl&&r.push(`<div class="sub-h">Request (cURL) <span class="muted small">secrets masked</span></div>${be(yt(e.requestCurl),n)}`),r.push(`<div class="sub-h">Response <span class="muted small">${e.actual??"—"} · ${Le(e.duration)} · ${ge(e.responseSize)}</span></div>${be(e.resp.body?De(e.resp.body):"(empty response body)",n)}`),r.join("")},kt=e=>{const n=Array.isArray(e.assertionResults)?e.assertionResults:[];if(!n.length)return"";const r=n.filter(s=>B(s.status)==="failed").length;return r?`<div class="reason">${r} of ${n.length} checks failed</div>`:`<div class="muted small">${n.length}/${n.length} checks passed</div>`},Tt=(e,n)=>{const r=Nt(e),s=p=>e.filter(m=>m.st===p).length,a=e.filter(p=>p.disclosures.length).length;let c=0;const d=r.map(p=>{const m=p.rows.filter(u=>u.st==="failed").length,x=p.rows.filter(u=>u.st==="passed").length,h=p.rows.length-m-x,i=p.rows.filter(u=>u.disclosures.length).length,o=p.rows.map(u=>{const w=`tc-${c++}`,R=(u.errorMessage||"").trim().split(`
`)[0],T=u.st==="failed"&&!u.mismatch?R:"";return`
          <tr class="tc" data-status="${u.st}" data-disc="${u.disclosures.length?1:0}" data-target="${w}">
            <td class="chev">›</td>
            <td class="nowrap st-${u.st} b">${Pe[u.st]}</td>
            <td class="mono b nowrap">${N((u.method||"—").toUpperCase())}</td>
            <td class="name">${N(u.name)}${u.disclosures.length?` <span class="disc" title="Information disclosure">🔒 ${u.disclosures.length}</span>`:""}
              ${T?`<div class="reason">${N(T)}</div>`:""}
              ${kt(u)}</td>
            <td class="nowrap">${N(u.subCategory||u.category||"—")}</td>
            <td class="nowrap cap">${N(u.severity||"—")}</td>
            <td class="nowrap">${te(u.expected)}</td>
            <td class="nowrap">${te(u.actual,u.mismatch)}</td>
            <td class="num nowrap">${Le(u.duration)}</td>
            <td class="num nowrap">${ge(u.responseSize)}</td>
          </tr>
          <tr class="detail hidden" id="${w}"><td></td><td colspan="9">${$t(u,n)}</td></tr>`}).join("");return`
        <tbody class="grp">
          <tr class="grp-h"><td colspan="10">
            <span class="mono">${N(p.endpoint)}</span>
            <span class="muted small">${p.rows.length} test${p.rows.length===1?"":"s"} · ${x} passed ·
              <span class="${m?"bad b":""}">${m} failed</span>${h?` · ${h} skipped`:""}</span>
            ${i?`<span class="disc">🔒 ${i} with info disclosure</span>`:""}
          </td></tr>
          ${o}
        </tbody>`}).join(""),l=(p,m,x,h="")=>`<button class="fbtn${p==="all"?" on":""}${h}" data-filter="${p}">${m} <span class="cnt">${x}</span></button>`;return`
  <section class="card">
    <div class="toolbar">
      <h2>Results <span class="muted small">${r.length} endpoint${r.length===1?"":"s"}</span></h2>
      <div class="filters">
        ${l("all","All",e.length)}
        ${l("failed","Failed",s("failed"),s("failed")?" warn-red":"")}
        ${l("passed","Passed",s("passed"))}
        ${s("skipped")?l("skipped","Skipped",s("skipped")):""}
        ${a?l("disc","🔒 Info disclosure",a," warn-amber"):""}
        <button class="fbtn" id="expand-all">Expand all</button>
        <button class="fbtn" id="collapse-all">Collapse all</button>
      </div>
    </div>
    <p class="muted small">Click a row to see the failure reason, assertions, request and response.</p>
    <div class="table-wrap">
      <table class="results">
        <thead><tr>
          <th></th><th>Status</th><th>Method</th><th>Test case</th><th>Category</th>
          <th>Severity</th><th>Expected</th><th>Actual</th><th class="num">Time</th><th class="num">Size</th>
        </tr></thead>
        ${d}
      </table>
    </div>
  </section>`},St=(e,n)=>{var a;let r="";try{const{dateTime:c,tz:d}=Y(Date.parse(e.lastExecutionDate));r=`${c}, ${d}`}catch{r=String(e.lastExecutionDate??"")}const s=typeof e.environment=="string"?e.environment:((a=e.environment)==null?void 0:a.name)??"No Environment";return`
  <section class="card head">
    <div>
      <h1>${N(e.name)}</h1>
      ${e.description?`<p class="muted">${N(e.description)}</p>`:""}
      <p class="meta">📅 ${N(r)} &nbsp;·&nbsp; ⏱ ${ht(e.duration)} &nbsp;·&nbsp; 👤 ${N(e.executedBy||"—")} &nbsp;·&nbsp; 🗄 ${N(s)}</p>
    </div>
    ${n?`<img src="${N(n)}" alt="Optraflow logo" class="logo" />`:""}
  </section>`},Ct=e=>{const n=e.length,r=e.filter(h=>h.st==="passed").length,s=e.filter(h=>h.st==="failed").length,a=e.filter(h=>h.st==="skipped").length,c=e.filter(h=>h.disclosures.length).length,d=n?Math.round(r/n*100):0,l=e.map(h=>Number(h.duration)).filter(h=>Number.isFinite(h)),p=l.length?Math.round(l.reduce((h,i)=>h+i,0)/l.length):0,m=h=>n?h/n*100:0;return`
  <section class="card summary">
    <div class="rate">
      <span class="big ${d>=80?"good":d>=60?"warn":"bad"}">${d}%</span> <span class="muted">success · ${n} test case${n===1?"":"s"}</span>
      <div class="bar"><span class="g" style="width:${m(r)}%"></span><span class="r" style="width:${m(s)}%"></span><span class="y" style="width:${m(a)}%"></span></div>
    </div>
    <div class="chips">
      <span class="chip c-red">✕ ${s} Failed</span>
      <span class="chip c-green">✓ ${r} Passed</span>
      ${a?`<span class="chip c-yellow">– ${a} Skipped</span>`:""}
      ${c?`<span class="chip c-amber">🔒 ${c} Info disclosure</span>`:""}
      <span class="muted">⏱ ${p}ms avg</span>
    </div>
  </section>`},ye=e=>e.actual==null?"No response":e.mismatch&&e.expected!=null&&e.expected>=400&&e.actual<300?`Unexpected success (${e.actual}) — API accepted requests it should have rejected`:e.actual>=500?`Server error (${e.actual})`:e.mismatch?`Wrong status code (expected ${e.expected}, got ${e.actual})`:"Response checks failed (status code was correct)",Rt=e=>{const n=e.filter(o=>o.st==="failed"),r=new Map;n.forEach(o=>r.set(ye(o),(r.get(ye(o))??0)+1));const s=new Map;e.forEach(o=>o.actual!=null&&s.set(o.actual,(s.get(o.actual)??0)+1));const a=e.filter(o=>Number.isFinite(Number(o.duration))&&o.duration!=null),c=a.map(o=>Number(o.duration)),d=c.length?Math.min(...c):0,l=c.length?Math.max(...c):0,p=c.length?Math.round(c.reduce((o,u)=>o+u,0)/c.length):0,m=[...a].sort((o,u)=>Number(u.duration)-Number(o.duration)).slice(0,3),x=new Map;e.forEach(o=>{const u=(o.method||"—").toUpperCase();x.set(u,(x.get(u)??0)+1)});const h=e.reduce((o,u)=>o+(Number(u.responseSize)||0),0),i=o=>o.map(([u,w])=>`<div class="kv"><span>${u}</span><b>${w}</b></div>`).join("");return`
  <section class="card">
    <h2>Metrics</h2>
    <div class="grid2">
      <div class="mbox"><h3>Failure breakdown</h3>${r.size?i([...r.entries()].sort((o,u)=>u[1]-o[1]).map(([o,u])=>[N(o),u])):'<p class="muted">No failures in this run.</p>'}</div>
      <div class="mbox"><h3>Status codes</h3>${s.size?i([...s.entries()].sort((o,u)=>o[0]-u[0]).map(([o,u])=>[`<span class="mono">${o}</span> <span class="muted">${N(de[o]??"")}</span>`,u])):'<p class="muted">No responses recorded.</p>'}</div>
      <div class="mbox"><h3>Response time</h3>
        <div class="kv"><span>Fastest</span><b>${d} ms</b></div>
        <div class="kv"><span>Average</span><b>${p} ms</b></div>
        <div class="kv"><span>Slowest</span><b>${l} ms</b></div>
        ${m.length?`<p class="muted small" style="margin-top:8px">Slowest tests</p>${i(m.map(o=>[N(o.name),`${Math.round(Number(o.duration))} ms`]))}`:""}
      </div>
      <div class="mbox"><h3>Traffic</h3>
        <div class="kv"><span>Requests sent</span><b>${e.length}</b></div>
        <div class="kv"><span>Data transferred</span><b>${ge(h)}</b></div>
        <p class="muted small" style="margin-top:8px">By method</p>
        ${i([...x.entries()].map(([o,u])=>[`<span class="mono">${N(o)}</span>`,u]))}
      </div>
    </div>
  </section>`},Et=`
*{box-sizing:border-box}
body{margin:0;padding:16px;background:#fafafa;color:#111827;font:14px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}
.wrap{max-width:1280px;margin:0 auto}
.card{background:#fff;border:1px solid #e5e7eb;border-radius:8px;padding:16px 20px;margin-bottom:12px}
h1{font-size:22px;margin:0 0 4px} h2{font-size:17px;margin:0} h3{font-size:14px;margin:0 0 8px}
.head{display:flex;justify-content:space-between;gap:16px;align-items:flex-start}
.logo{max-height:40px}
.meta{margin:8px 0 0;color:#4b5563;font-size:13px}
.muted{color:#6b7280}.small{font-size:12px}.b{font-weight:600}.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
.cap{text-transform:capitalize}.nowrap{white-space:nowrap}.num{text-align:right}
.good{color:#16a34a}.warn{color:#ca8a04}.bad{color:#b91c1c}
.summary{display:flex;flex-wrap:wrap;gap:16px 32px;align-items:center}
.rate{min-width:240px}.big{font-size:26px;font-weight:700}
.bar{display:flex;height:8px;background:#e5e7eb;border-radius:99px;overflow:hidden;margin-top:6px}
.bar .g{background:#22c55e}.bar .r{background:#ef4444}.bar .y{background:#facc15}
.chips{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.chip{border:1px solid;border-radius:6px;padding:4px 10px;font-weight:500}
.c-red{border-color:#fecaca;background:#fef2f2;color:#b91c1c}.c-green{border-color:#bbf7d0;background:#f0fdf4;color:#15803d}
.c-yellow{border-color:#fde68a;background:#fefce8;color:#a16207}.c-amber{border-color:#fcd34d;background:#fffbeb;color:#92400e}
.toolbar{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px}
.filters{display:flex;flex-wrap:wrap;gap:6px}
.fbtn{border:1px solid #d1d5db;background:#fff;border-radius:6px;padding:4px 10px;font-size:12px;cursor:pointer;color:#374151}
.fbtn.on{background:#111827;color:#fff;border-color:#111827}
.fbtn .cnt{background:#e5e7eb;color:#374151;border-radius:99px;padding:0 6px;font-size:11px}
.fbtn.warn-red .cnt{background:#fee2e2;color:#b91c1c}.fbtn.warn-amber .cnt{background:#fef3c7;color:#92400e}
.table-wrap{overflow-x:auto;border:1px solid #e5e7eb;border-radius:8px;margin-top:8px}
table{border-collapse:collapse;width:100%}
.results th{position:sticky;top:0;background:#fff;text-align:left;font-size:11px;text-transform:uppercase;letter-spacing:.04em;color:#6b7280;padding:9px 10px;border-bottom:1px solid #e5e7eb}
.results td{padding:8px 10px;border-bottom:1px solid #f3f4f6;vertical-align:top}
.grp-h td{background:#f9fafb;border-bottom:1px solid #e5e7eb;padding:8px 10px}
.grp-h .mono{font-size:13px;margin-right:12px;word-break:break-all}
tr.tc{cursor:pointer} tr.tc:hover{background:#f9fafb} tr.tc.open{background:#f3f4f6}
.chev{color:#9ca3af;width:18px;transition:transform .15s} tr.tc.open .chev{transform:rotate(90deg)}
.name{min-width:260px}.reason{color:#b91c1c;font-size:12px;margin-top:2px}
.st-passed{color:#15803d}.st-failed{color:#b91c1c}.st-skipped,.st-unknown{color:#6b7280}
.disc{display:inline-block;border:1px solid #fcd34d;background:#fffbeb;color:#92400e;border-radius:99px;padding:0 7px;font-size:11px;font-weight:600;margin-left:6px}
tr.detail td{background:#fcfcfd;border-bottom:1px solid #e5e7eb}
.hidden{display:none}
.box{border:1px solid;border-radius:8px;margin:6px 0 10px;overflow:hidden}
.box-h{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;padding:7px 12px;border-bottom:1px solid}
.box-b{padding:10px 12px}.box-b p{margin:0 0 4px}
.box-bad{border-color:#fecaca;background:#fef2f2;color:#991b1b}.box-bad .box-h{border-color:#fecaca}
.box-warn{border-color:#fde68a;background:#fffbeb;color:#78350f}.box-warn .box-h{border-color:#fde68a}
.finding{padding:6px 0;border-top:1px solid #fef3c7}.finding:first-child{border-top:0}
.sev{text-transform:uppercase;font-size:10px;font-weight:700;border:1px solid #fcd34d;border-radius:4px;padding:0 4px}
code{background:#fff;border:1px solid #e5e7eb;border-radius:4px;padding:0 4px;font-size:12px}
.pre-wrap{white-space:pre-wrap;word-break:break-word}
.sub-h{font-weight:600;margin:12px 0 6px}
table.inner{border:1px solid #e5e7eb;border-radius:6px;font-size:12px;background:#fff}
table.inner th{background:#f9fafb;text-align:left;padding:6px 8px;border-bottom:1px solid #e5e7eb;font-size:11px;text-transform:uppercase;color:#6b7280}
table.inner td{padding:6px 8px;border-bottom:1px solid #f3f4f6;vertical-align:top;word-break:break-word}
.details{margin:4px 0 0;padding-left:18px;color:#b91c1c}
pre.code{margin:0;background:#f8fafc;border:1px solid #e2e8f0;border-radius:6px;padding:10px 12px;font:12px/1.45 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;white-space:pre-wrap;word-break:break-word;max-height:480px;overflow:auto}
pre.code.dark{background:#1f2937;color:#e5e7eb;border-color:#374151}
.grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px;margin-top:12px}
.mbox{border:1px solid #e5e7eb;border-radius:8px;padding:12px 14px}
.kv{display:flex;justify-content:space-between;gap:12px;padding:3px 0;border-bottom:1px dashed #f3f4f6}
.footer{text-align:center;color:#9ca3af;font-size:12px;margin:16px 0 4px}
@media print{.filters,#expand-all,#collapse-all{display:none} tr.detail{display:table-row!important} body{background:#fff}}
`,At=`
(function(){
  function rows(){return Array.prototype.slice.call(document.querySelectorAll('tr.tc'));}
  function setOpen(tr,open){
    var d=document.getElementById(tr.getAttribute('data-target'));
    if(!d)return; d.classList.toggle('hidden',!open); tr.classList.toggle('open',open);
  }
  document.addEventListener('click',function(e){
    var t=e.target;
    var tr=t.closest&&t.closest('tr.tc');
    if(tr){setOpen(tr,!tr.classList.contains('open'));return;}
    var f=t.closest&&t.closest('[data-filter]');
    if(f){
      var v=f.getAttribute('data-filter');
      document.querySelectorAll('[data-filter]').forEach(function(b){b.classList.toggle('on',b===f);});
      rows().forEach(function(r){
        var show=v==='all'||(v==='disc'?r.getAttribute('data-disc')==='1':r.getAttribute('data-status')===v);
        r.style.display=show?'':'none';
        if(!show)setOpen(r,false);
      });
      document.querySelectorAll('tbody.grp').forEach(function(g){
        var any=Array.prototype.some.call(g.querySelectorAll('tr.tc'),function(r){return r.style.display!=='none';});
        g.style.display=any?'':'none';
      });
      return;
    }
    if(t.id==='expand-all'){rows().forEach(function(r){if(r.style.display!=='none')setOpen(r,true);});}
    if(t.id==='collapse-all'){rows().forEach(function(r){setOpen(r,false);});}
  });
})();
`,zt=(e,n,r)=>{let s=null;const a=document.getElementById(n)||document.body,c=a==null?void 0:a.querySelector('img[alt="Optraflow logo"]');c!=null&&c.src&&(s=c.src);const d=wt(e).map(jt),l=r.codeTheme==="dark";return`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${N(e.name)} – Test Suite Report</title>
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <style>${Et}</style>
</head>
<body>
  <div class="wrap">
    ${St(e,s)}
    ${Ct(d)}
    ${Tt(d,l)}
    ${Rt(d)}
    <p class="footer">Generated by OptraFlow · Test Suite Report · Secrets in requests and responses are masked</p>
  </div>
  <script>${At}<\/script>
</body>
</html>`},pe={200:"OK",201:"Created",202:"Accepted",204:"No Content",301:"Moved",302:"Found",304:"Not Modified",400:"Bad Request",401:"Unauthorized",403:"Forbidden",404:"Not Found",405:"Method Not Allowed",409:"Conflict",415:"Unsupported Media",422:"Unprocessable",429:"Too Many Requests",431:"Headers Too Large",500:"Server Error",502:"Bad Gateway",503:"Unavailable",504:"Gateway Timeout"},Mt=e=>{if(!e)return"0 B";const n=1024,r=["B","KB","MB","GB"],s=Math.min(Math.floor(Math.log(e)/Math.log(n)),r.length-1);return`${parseFloat((e/Math.pow(n,s)).toFixed(2))} ${r[s]}`},Q=e=>`${Number(e??0).toFixed(0)}ms`,ve=e=>e>=500?"5xx":e>=400?"4xx":e>=300?"3xx":e>=200?"2xx":"other",G={"2xx":{bar:"bg-green-500",chip:"bg-green-50 text-green-700 border-green-200",label:"Success"},"3xx":{bar:"bg-blue-500",chip:"bg-blue-50 text-blue-700 border-blue-200",label:"Redirect"},"4xx":{bar:"bg-amber-400",chip:"bg-amber-50 text-amber-700 border-amber-200",label:"Client error"},"5xx":{bar:"bg-red-500",chip:"bg-red-50 text-red-700 border-red-200",label:"Server error"},other:{bar:"bg-gray-400",chip:"bg-gray-50 text-gray-700 border-gray-200",label:"No response"}},Ft=e=>{switch((e||"").toUpperCase()){case"GET":return"bg-blue-100 text-blue-800";case"POST":return"bg-green-100 text-green-800";case"PUT":return"bg-yellow-100 text-yellow-800";case"DELETE":return"bg-red-100 text-red-800";case"PATCH":return"bg-purple-100 text-purple-800";default:return"bg-gray-100 text-gray-800"}},It=e=>{const n=e.match(/^failed\s*\((\d{3})\)$/i);if(!n)return{label:e,hint:"",code:null,emphasis:!1};const r=Number(n[1]);return r<300?{label:`Unexpected success (${r} ${pe[r]??""})`.replace(" )",")"),hint:"API accepted requests it should have rejected",code:String(r),emphasis:!0}:r>=500?{label:`Server error (${r})`,hint:"API crashed on these inputs",code:String(r),emphasis:!1}:{label:`Wrong error status (${r})`,hint:"API rejected the request, but with a different status than expected",code:String(r),emphasis:!1}},Z=({title:e,icon:n,children:r})=>t.jsxs("div",{className:"bg-background rounded-lg border border-gray-200 p-4 md:p-5",children:[t.jsxs("h3",{className:"mb-4 flex items-center gap-2 text-sm md:text-base font-semibold text-gray-900",children:[n,e]}),r]}),ie=({onClick:e,title:n,children:r,className:s=""})=>e?t.jsxs("button",{type:"button",onClick:e,title:n,className:`group flex w-full items-center justify-between gap-3 rounded-md px-2 py-1.5 text-left hover:bg-gray-50 ${s}`,children:[r,t.jsx(Ze,{className:"h-3.5 w-3.5 flex-shrink-0 text-gray-300 group-hover:text-blue-600"})]}):t.jsx("div",{className:`flex items-center justify-between gap-3 px-2 py-1.5 ${s}`,children:r}),Lt=({metrics:e,onStatusCodeClick:n,onErrorTypeClick:r,onRequestClick:s})=>{const a=Object.entries(e.statusCodeDistribution||{}).map(([i,o])=>({code:i,n:Number(i),count:Number(o)||0})).sort((i,o)=>i.n-o.n),c=a.reduce((i,o)=>i+o.count,0)||1,d=["2xx","3xx","4xx","5xx","other"].map(i=>({f:i,count:a.filter(o=>ve(o.n)===i).reduce((o,u)=>o+u.count,0)})).filter(i=>i.count>0),l=Object.entries(e.errorTypes||{}).map(([i,o])=>({raw:i,count:Number(o)||0,...It(i)})).sort((i,o)=>Number(o.emphasis)-Number(i.emphasis)||o.count-i.count),p=Math.max(...l.map(i=>i.count),1),m=Object.entries(e.requestsByMethod||{}),x=(e.slowestRequests||[]).slice(0,3),h=(e.fastestRequests||[]).slice(0,3);return t.jsxs("div",{className:"space-y-4",children:[t.jsxs("div",{className:"grid grid-cols-1 gap-4 lg:grid-cols-2",children:[t.jsx(Z,{title:"Failure breakdown",icon:t.jsx(Ke,{className:"h-4 w-4 text-red-600"}),children:l.length===0?t.jsx("p",{className:"py-6 text-center text-sm text-gray-400",children:"No failures in this run 🎉"}):t.jsx("div",{className:"space-y-1",children:l.map(i=>t.jsxs(ie,{onClick:r?()=>r(i.code,i.label):void 0,title:"Show these test cases",className:i.emphasis?"bg-red-50/60":"",children:[t.jsxs("div",{className:"min-w-0 flex-1",children:[t.jsx("p",{className:`truncate text-sm ${i.emphasis?"font-semibold text-red-800":"text-gray-800"}`,children:i.label}),i.hint&&t.jsx("p",{className:"truncate text-xs text-gray-500",children:i.hint})]}),t.jsxs("div",{className:"flex items-center gap-2",children:[t.jsx("div",{className:"h-2 w-16 rounded-full bg-gray-200",children:t.jsx("div",{className:"h-2 rounded-full bg-red-500",style:{width:`${i.count/p*100}%`}})}),t.jsx("span",{className:"w-6 text-right text-sm font-semibold text-gray-900",children:i.count})]})]},i.raw))})}),t.jsx(Z,{title:"Status codes",children:a.length===0?t.jsx("p",{className:"py-6 text-center text-sm text-gray-400",children:"No responses recorded"}):t.jsxs(t.Fragment,{children:[t.jsx("div",{className:"mb-2 flex h-2.5 w-full overflow-hidden rounded-full bg-gray-100",children:d.map(({f:i,count:o})=>t.jsx("div",{className:G[i].bar,style:{width:`${o/c*100}%`},title:`${G[i].label}: ${o}`},i))}),t.jsx("div",{className:"mb-3 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-gray-500",children:d.map(({f:i,count:o})=>t.jsxs("span",{className:"flex items-center gap-1",children:[t.jsx("span",{className:`h-2 w-2 rounded-full ${G[i].bar}`}),i," ",G[i].label," · ",o]},i))}),t.jsx("div",{className:"space-y-0.5",children:a.map(i=>t.jsxs(ie,{onClick:n?()=>n(i.code):void 0,title:`Show test cases that got ${i.code}`,children:[t.jsxs("span",{className:`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 font-mono text-xs font-semibold ${G[ve(i.n)].chip}`,children:[i.code,pe[i.n]&&t.jsx("span",{className:"font-sans font-medium opacity-80",children:pe[i.n]})]}),t.jsx("span",{className:"ml-auto text-sm font-semibold text-gray-900",children:i.count})]},i.code))})]})})]}),t.jsxs("div",{className:"grid grid-cols-1 gap-4 lg:grid-cols-2",children:[t.jsxs(Z,{title:"Response time",icon:t.jsx(K,{className:"h-4 w-4 text-blue-600"}),children:[t.jsxs("div",{className:"mb-4 grid grid-cols-3 gap-2 text-center",children:[t.jsxs("div",{className:"rounded-md bg-green-50 py-2",children:[t.jsx("p",{className:"text-[11px] text-gray-500",children:"Fastest"}),t.jsx("p",{className:"font-semibold text-green-700",children:Q(e.minResponseTime)})]}),t.jsxs("div",{className:"rounded-md bg-blue-50 py-2",children:[t.jsx("p",{className:"text-[11px] text-gray-500",children:"Average"}),t.jsx("p",{className:"font-semibold text-blue-700",children:Q(e.averageResponseTime)})]}),t.jsxs("div",{className:"rounded-md bg-red-50 py-2",children:[t.jsx("p",{className:"text-[11px] text-gray-500",children:"Slowest"}),t.jsx("p",{className:"font-semibold text-red-700",children:Q(e.maxResponseTime)})]})]}),[{label:"Slowest tests",icon:t.jsx(Ye,{className:"h-3.5 w-3.5 text-red-600"}),list:x,cls:"text-red-600"},{label:"Fastest tests",icon:t.jsx(Xe,{className:"h-3.5 w-3.5 text-green-600"}),list:h,cls:"text-green-600"}].map(i=>i.list.length>0&&t.jsxs("div",{className:"mt-3",children:[t.jsxs("p",{className:"mb-1 flex items-center gap-1.5 px-2 text-[11px] font-semibold uppercase tracking-wider text-gray-500",children:[i.icon,i.label]}),i.list.map(o=>t.jsxs(ie,{onClick:s?()=>s(o.name):void 0,title:"Show this test case",children:[t.jsxs("div",{className:"min-w-0 flex-1",children:[t.jsx("p",{className:"truncate text-sm text-gray-800",children:o.name}),t.jsxs("p",{className:"truncate text-xs text-gray-500",children:[o.method," ",o.url]})]}),t.jsx("span",{className:`text-sm font-semibold ${i.cls}`,children:Q(o.duration)})]},o.id))]},i.label))]}),t.jsxs(Z,{title:"Traffic",icon:t.jsx(Qe,{className:"h-4 w-4 text-purple-600"}),children:[t.jsxs("div",{className:"mb-4 grid grid-cols-2 gap-2",children:[t.jsxs("div",{className:"rounded-md bg-gray-50 px-3 py-2",children:[t.jsx("p",{className:"text-[11px] text-gray-500",children:"Requests sent"}),t.jsx("p",{className:"font-semibold text-gray-900",children:e.totalRequests})]}),t.jsxs("div",{className:"rounded-md bg-gray-50 px-3 py-2",children:[t.jsx("p",{className:"text-[11px] text-gray-500",children:"Data transferred"}),t.jsx("p",{className:"font-semibold text-gray-900",children:Mt(e.totalDataTransferred)})]})]}),m.length>0&&t.jsxs(t.Fragment,{children:[t.jsx("p",{className:"mb-2 text-[11px] font-semibold uppercase tracking-wider text-gray-500",children:"Requests by method"}),t.jsx("div",{className:"flex flex-wrap gap-1.5",children:m.map(([i,o])=>t.jsxs("span",{className:`inline-flex items-center gap-1.5 rounded px-2 py-1 text-xs font-medium ${Ft(i)}`,children:[i,t.jsx("span",{className:"font-semibold",children:o})]},i))})]})]})]})]})};function _t(e){var R,T;const n=[];for(const g of e.requests??[]){const b=[g.positiveTests,g.negativeTests,g.functionalTests,g.semanticTests,g.edgeCaseTests,g.securityTests,g.advancedSecurityTests].filter(Boolean);for(const S of b)for(const k of S.testCases??[])k.method||(k.method=g.method),k.url||(k.url=g.url),n.push(k)}const r=g=>{if(g)try{return JSON.parse(g)}catch{return}};let s=0,a=0,c=Number.POSITIVE_INFINITY,d=0;const l={},p={},m={},x=[];for(const g of n){const b=r(g.response),S=b==null?void 0:b.statusCode,k=S!=null?String(S):"";k&&(p[k]=(p[k]||0)+1);const y=(g.method||"OTHER").toUpperCase();l[y]=(l[y]||0)+1;const L=((R=b==null?void 0:b.metrics)==null?void 0:R.bytesReceived)??g.responseSize??0;s+=L;const E=((T=b==null?void 0:b.metrics)==null?void 0:T.responseTime)??g.duration??0;if(a+=E,E>0&&(E<c&&(c=E),E>d&&(d=E)),g.status&&g.status.toLowerCase()!=="passed"){const M=`Failed (${k||"unknown"})`;m[M]=(m[M]||0)+1}x.push({id:g.id,name:g.name,method:y,url:g.url||"",duration:E,statusCode:S})}const h=n.length,i=h?a/h:0,o=[...x].sort((g,b)=>g.duration-b.duration),u=[...x].sort((g,b)=>b.duration-g.duration),w=new Set((e.requests??[]).map(g=>g.url)).size;return{totalRequests:h,uniqueEndpoints:w,averageResponseTime:i,minResponseTime:Number.isFinite(c)?c:0,maxResponseTime:d,totalDataTransferred:s,requestsByMethod:l,statusCodeDistribution:p,errorTypes:m,slowestRequests:u.slice(0,10),fastestRequests:o.slice(0,10)}}function Bt({reportData:e}){const{toast:n}=me(),r=p=>{const m=document.createElement("div");return m.textContent=p,m.innerHTML},s=()=>{if(e.requestExecutions.length===0)return 0;const p=e.requestExecutions.reduce((m,x)=>m+x.duration,0);return Math.round(p/e.requestExecutions.length)},a=()=>e.requestExecutions.reduce((p,m)=>p+m.responseSize,0),c=p=>{if(p===0)return"0 B";const m=1024,x=["B","KB","MB","GB"],h=Math.floor(Math.log(p)/Math.log(m));return`${parseFloat((p/Math.pow(m,h)).toFixed(2))} ${x[h]}`},d=()=>{const p=s(),m=a(),x=r,i=(()=>{const o=document.querySelector('img[alt="Optraflow logo"]');if(!(o!=null&&o.src))return"";if(o.src.startsWith("data:"))return o.src;try{const u=document.createElement("canvas");u.width=o.naturalWidth||o.width,u.height=o.naturalHeight||o.height;const w=u.getContext("2d");return w==null||w.drawImage(o,0,0),u.toDataURL("image/png")}catch{return""}})();return`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${x(e.name)} - API Test Report</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
  <script src="https://unpkg.com/lucide@latest"><\/script>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      background: #ffffff;
      color: #0f172a;
      line-height: 1.6;
    }
    
    .container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 24px;
    }
    
  .header-section {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 20px;
}
.header-title {
  font-size: 26px;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 4px;
}
.header-description {
  font-size: 14px;
  color: #64748b;
  margin-bottom: 20px;
}
.header-meta {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
  border-top: 1px solid #f1f5f9;
  padding-top: 16px;
}
.meta-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}
.meta-icon {
  font-size: 18px;
  margin-top: 2px;
  flex-shrink: 0;
}
.meta-label {
  font-size: 12px;
  color: #64748b;
  margin-bottom: 2px;
}
.meta-value {
  font-size: 14px;
  font-weight: 600;
  color: #0f172a;
}
.metrics-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 16px;
  margin-bottom: 24px;
}
.metric-card {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 16px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.metric-label {
  font-size: 13px;
  color: #64748b;
  margin-bottom: 4px;
  font-weight: 400;
}
.metric-value {
  font-size: 24px;
  font-weight: 700;
  color: #0f172a;
}
.metric-unit {
  font-size: 13px;
  color: #64748b;
  margin-left: 2px;
}
.metric-icon {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  flex-shrink: 0;
}
@media (max-width: 640px) {
  .header-meta { grid-template-columns: 1fr 1fr; }
  .metrics-grid { grid-template-columns: 1fr 1fr; }
  .header-title { font-size: 20px; }
  .request-header { flex-wrap: wrap; }
  .request-name { min-width: 0; word-break: break-word; }
  .request-stats { flex-wrap: wrap; gap: 8px; }
  .logo-wrap img { height: 28px; }
  .metric-card { padding: 12px 14px; }
  .metric-value { font-size: 20px; }
  .section { padding: 16px; }
  .container { padding: 0 12px; }
}
   
   
    .section {
      background: white;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 24px;
      margin-bottom: 24px;
    }
    
    .section-title {
      font-size: 20px;
      font-weight: 700;
      margin-bottom: 20px;
      color: #0f172a;
    }
    
    .request-item {
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 20px;
      margin-bottom: 16px;
    }
    
    .request-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 16px;
    }

.meta-icon-wrap {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  margin-top: 3px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.meta-icon-wrap i { display: block; width: 18px; height: 18px; }
.meta-icon-wrap svg { width: 18px; height: 18px; }
.metric-icon i { display: block; width: 22px; height: 22px; }
.metric-icon svg { width: 22px; height: 22px; }

.logo-wrap {
  display: flex;
  align-items: flex-start;
  justify-content: flex-end;
}
.logo-wrap img {
  height: 40px;
  width: auto;
  object-fit: contain;
}
    
    .request-order {
      background: #f1f5f9;
      color: #475569;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      font-size: 14px;
    }
    
    .request-name {
      font-size: 16px;
      font-weight: 600;
      color: #0f172a;
      flex: 1;
    }
    
    .method-badge {
      padding: 4px 12px;
      border-radius: 6px;
      font-size: 12px;
      font-weight: 600;
      font-family: 'JetBrains Mono', monospace;
    }
    
    .method-get { background: #dbeafe; color: #1e40af; }
    .method-post { background: #dcfce7; color: #15803d; }
    .method-put { background: #fef3c7; color: #a16207; }
    .method-delete { background: #fee2e2; color: #b91c1c; }
    .method-patch { background: #f3e8ff; color: #6b21a8; }
    
    .status-badge {
      padding: 4px 12px;
      border-radius: 6px;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
    }
    
    .status-passed { background: #dcfce7; color: #15803d; }
    .status-failed { background: #fee2e2; color: #b91c1c; }
    .status-skipped { background: #fef3c7; color: #a16207; }
    
    .request-url {
      font-family: 'JetBrains Mono', monospace;
      font-size: 13px;
      color: #475569;
      margin-bottom: 12px;
      word-break: break-all;
    }
    
    .request-stats {
      display: flex;
      gap: 24px;
      font-size: 13px;
      color: #64748b;
    }
    
    .code-block {
      background: #1e293b;
      color: #e2e8f0;
      padding: 16px;
      border-radius: 6px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 12px;
      overflow-x: auto;
      margin-top: 12px;
    }
    
    .code-block pre {
      margin: 0;
      white-space: pre-wrap;
      word-break: break-all;
    }
    
    .variable-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 16px;
    }
    
    .variable-table th {
      background: #f8fafc;
      padding: 12px 16px;
      text-align: left;
      font-size: 13px;
      font-weight: 600;
      color: #475569;
      border-bottom: 2px solid #e2e8f0;
    }
    
    .variable-table td {
      padding: 12px 16px;
      border-bottom: 1px solid #e2e8f0;
      font-size: 13px;
    }
    
    .variable-table tr:last-child td {
      border-bottom: none;
    }
    
    .variable-name {
      font-family: 'JetBrains Mono', monospace;
      color: #0f172a;
      font-weight: 500;
    }
    
    .variable-value {
      font-family: 'JetBrains Mono', monospace;
      color: #475569;
      word-break: break-all;
    }
    
    .type-badge {
      padding: 2px 8px;
      border-radius: 4px;
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
    }
    
    .type-dynamic { background: #dbeafe; color: #1e40af; }
    .type-static { background: #f1f5f9; color: #475569; }
    .type-environment { background: #fef3c7; color: #a16207; }
    .type-extracted { background: #dcfce7; color: #15803d; }
    
    .footer {
      text-align: center;
      padding: 32px 0;
      color: #64748b;
      font-size: 14px;
      border-top: 1px solid #e2e8f0;
      margin-top: 32px;
    }
    
    @media print {
      .header-section {
        background: #667eea !important;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
    }
  </style>
</head>
<body>



<div class="container">
  <div class="header-section">
    <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:16px; margin-bottom:4px;">
      <h1 class="header-title">${x(e.name)}</h1>
      <div class="logo-wrap">
      ${i?`<img src="${x(i)}" alt="Optraflow logo" style="height:40px; width:auto;" />`:""}
      </div>
    </div>
    <p class="header-description">Request chain execution report</p>
    <div class="header-meta">
      <div class="meta-item">
        <span class="meta-icon-wrap" style="color:#3b82f6;">
          <i data-lucide="calendar"></i>
        </span>
        <div>
          <div class="meta-label">Execution Date</div>
          <div class="meta-value">${(()=>{const{dateTime:o,tz:u}=Y(Date.parse(e.lastExecutionDate));return`${o}, ${u}`})()}</div>
        </div>
      </div>
      <div class="meta-item">
        <span class="meta-icon-wrap" style="color:#10b981;">
          <i data-lucide="clock"></i>
        </span>
        <div>
          <div class="meta-label">Duration</div>
          <div class="meta-value">${e.duration}ms</div>
        </div>
      </div>
      <div class="meta-item">
        <span class="meta-icon-wrap" style="color:#8b5cf6;">
          <i data-lucide="user"></i>
        </span>
        <div>
          <div class="meta-label">Executed By</div>
          <div class="meta-value">${x(e.executedBy)}</div>
        </div>
      </div>
      <div class="meta-item">
        <span class="meta-icon-wrap" style="color:#f59e0b;">
          <i data-lucide="database"></i>
        </span>
        <div>
          <div class="meta-label">Environment</div>
          <div class="meta-value">${x(e.environment)}</div>
        </div>
      </div>
    </div>
  </div>
</div>

<div class="container">
  <div class="metrics-grid">
    <div class="metric-card">
      <div>
        <div class="metric-label">Success Rate</div>
        <div class="metric-value">${e.successRate}<span class="metric-unit">%</span></div>
      </div>
      <div class="metric-icon" style="background:#fce7f3; color:#e11d48;">
        <i data-lucide="trending-up"></i>
      </div>
    </div>
    <div class="metric-card">
      <div>
        <div class="metric-label">Total Requests</div>
        <div class="metric-value">${e.totalRequests}</div>
      </div>
      <div class="metric-icon" style="background:#dbeafe; color:#2563eb;">
        <i data-lucide="clock"></i>
      </div>
    </div>
    <div class="metric-card">
      <div>
        <div class="metric-label">Successful</div>
        <div class="metric-value" style="color:#10b981">${e.successfulRequests}</div>
      </div>
      <div class="metric-icon" style="background:#dcfce7; color:#16a34a;">
        <i data-lucide="check-circle"></i>
      </div>
    </div>
    <div class="metric-card">
      <div>
        <div class="metric-label">Failed</div>
        <div class="metric-value" style="color:#ef4444">${e.failedRequests}</div>
      </div>
      <div class="metric-icon" style="background:#fee2e2; color:#dc2626;">
        <i data-lucide="x-circle"></i>
      </div>
    </div>
    <div class="metric-card">
      <div>
        <div class="metric-label">Skipped</div>
        <div class="metric-value" style="color:#f59e0b">${e.skippedRequests}</div>
      </div>
      <div class="metric-icon" style="background:#fef3c7; color:#d97706;">
        <i data-lucide="alert-triangle"></i>
      </div>
    </div>
    <div class="metric-card">
      <div>
        <div class="metric-label">Avg Response Time</div>
        <div class="metric-value">${p}<span class="metric-unit">ms</span></div>
      </div>
      <div class="metric-icon" style="background:#f3e8ff; color:#7c3aed;">
        <i data-lucide="clock"></i>
      </div>
    </div>
    <div class="metric-card">
      <div>
        <div class="metric-label">Data Transferred</div>
        <div class="metric-value" style="font-size:18px">${c(m)}</div>
      </div>
      <div class="metric-icon" style="background:#fef3c7; color:#d97706;">
        <i data-lucide="database"></i>
      </div>
    </div>
  </div>
</div>

    <div class="container">
    <div class="section">
      <h2 class="section-title">Request Execution Timeline</h2>
      ${e==null?void 0:e.requestExecutions.map(o=>`
        <div class="request-item">
          <div class="request-header">
            <div class="request-order">${o==null?void 0:o.order}</div>
            <div class="request-name">${x(o==null?void 0:o.name)}</div>
            <span class="method-badge method-${x(o==null?void 0:o.method.toLowerCase())}">${x(o.method)}</span>
            <span class="status-badge status-${x(o==null?void 0:o.status.toLowerCase())}">${x(o.status)}</span>
          </div>
          <div class="request-url">${x(o.url)}</div>
          <div class="request-stats">
            <span><strong>Status Code:</strong> ${o==null?void 0:o.responseStatusCode}</span>
            <span><strong>Duration:</strong> ${o==null?void 0:o.duration}ms</span>
            <span><strong>Size:</strong> ${x(c(o==null?void 0:o.responseSize))}</span>
          </div>
          
          
          
          <div style="margin-top: 16px;">
            <strong style="font-size: 14px; color: #475569;">Request cURL</strong>
            <div class="code-block"><pre>${x(o.requestCurl)}</pre></div>
          </div>
          
          <div style="margin-top: 16px;">
            <strong style="font-size: 14px; color: #475569;">Response</strong>
            <div class="code-block"><pre>${x(o.response)}</pre></div>
          </div>
        </div>
      `).join("")}
    </div>
 </div>

    <div class="footer">
      Generated on ${new Date().toLocaleDateString()} • OptraFlow API Testing Platform
    </div>
 
  <script>
  if (window.lucide) window.lucide.createIcons();
  document.addEventListener('DOMContentLoaded', function() {
    if (window.lucide) window.lucide.createIcons();
  });
<\/script>
</body>
</html>`},l=()=>{try{const p=d(),m=new Blob([p],{type:"text/html;charset=utf-8"}),x=URL.createObjectURL(m),h=document.createElement("a"),i=`${e.name.replace(/\s+/g,"_")}_Report_${new Date().getTime()}.html`;h.href=x,h.download=i,h.setAttribute("data-testid","download-link-html"),document.body.appendChild(h),h.click(),setTimeout(()=>{document.body.removeChild(h),URL.revokeObjectURL(x),n({title:"HTML Report Ready",description:"Your report has been downloaded successfully."})},100)}catch(p){console.error("HTML export error:",p),n({title:"Export Failed",description:"There was an error generating the HTML report.",variant:"destructive"})}};return t.jsx(se,{children:t.jsxs(P,{children:[t.jsx(U,{asChild:!0,children:t.jsx("button",{onClick:l,"data-testid":"export-html-button",className:"p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors group",children:t.jsx(xe,{className:"w-5 h-5"})})}),t.jsx(O,{children:"Download HTML Report"})]})})}function Dt({reportData:e}){const{toast:n}=me(),r=()=>{try{const s=new He,a=s.internal.pageSize.getWidth(),c=s.internal.pageSize.getHeight(),d=20;let l=d;s.setFontSize(20),s.setFont("helvetica","bold"),s.text(e.name,d,l),l+=8,s.setFontSize(10),s.setFont("helvetica","normal"),s.setTextColor(100,100,100),s.text("API Request Chain Execution Report",d,l),l+=15,s.setDrawColor(200,200,200),s.line(d,l,a-d,l),l+=10,s.setFontSize(12),s.setFont("helvetica","bold"),s.setTextColor(0,0,0),s.text("Execution Summary",d,l),l+=8,s.setFontSize(10),s.setFont("helvetica","normal"),[`Execution Date:  ${(()=>{const{dateTime:g,tz:b}=Y(Date.parse(e.lastExecutionDate));return`${g}, ${b}`})()}`,`Duration: ${e.duration<1e3?`${e.duration}ms`:`${(e.duration/1e3).toFixed(2)}s`}`,`Executed By: ${e.executedBy}`,`Environment: ${e.environment}`].forEach(g=>{s.text(g,d+5,l),l+=6}),l+=5,s.setDrawColor(200,200,200),s.line(d,l,a-d,l),l+=10,s.setFontSize(12),s.setFont("helvetica","bold"),s.text("Performance Metrics",d,l),l+=8;const m=e.requestExecutions.length>0?Math.round(e.requestExecutions.reduce((g,b)=>g+b.duration,0)/e.requestExecutions.length):0,x=e.requestExecutions.reduce((g,b)=>g+b.responseSize,0),h=g=>g<1024?`${g} B`:g<1024*1024?`${(g/1024).toFixed(2)} KB`:`${(g/(1024*1024)).toFixed(2)} MB`;s.setFontSize(10),s.setFont("helvetica","normal");const i=d+5,o=a/2,u=(a-2*d-10)/2;s.setFillColor(240,240,240),s.rect(i-5,l-5,u,50,"F"),s.rect(o,l-5,u,50,"F"),s.setTextColor(0,0,0),s.setFont("helvetica","bold"),s.text("Total Requests",i,l),s.text("Success Rate",o+5,l),l+=7,s.setFontSize(18),s.setTextColor(33,150,243),s.text(e.totalRequests.toString(),i,l);const w=e.successRate===100?[76,175,80]:e.successRate>=80?[255,152,0]:[244,67,54];s.setTextColor(w[0],w[1],w[2]),s.text(`${e.successRate}%`,o+5,l),l+=10,s.setFontSize(10),s.setTextColor(0,0,0),s.setFont("helvetica","normal"),s.text(`Passed: ${e.successfulRequests}`,i,l),s.text(`Avg Response: ${m}ms`,o+5,l),l+=6,s.text(`Failed: ${e.failedRequests}`,i,l),s.text(`Data Transfer: ${h(x)}`,o+5,l),l+=6,s.text(`Skipped: ${e.skippedRequests}`,i,l),l+=15,s.setDrawColor(200,200,200),s.line(d,l,a-d,l),l+=10,s.setFontSize(12),s.setFont("helvetica","bold"),s.setTextColor(0,0,0),s.text("Request Execution Details",d,l),l+=8,s.setFontSize(9),s.setFont("helvetica","bold"),s.text("#",d,l),s.text("Request Name",d+10,l),s.text("Status",d+90,l),s.text("Duration",d+120,l),s.text("Status Code",d+155,l),l+=5,s.setFont("helvetica","normal"),[...e.requestExecutions].sort((g,b)=>g.order-b.order).forEach((g,b)=>{l>c-30&&(s.addPage(),l=d);const S=g.status==="passed"?[76,175,80]:g.status==="failed"?[244,67,54]:[158,158,158];s.setTextColor(0,0,0),s.text(g.order.toString(),d,l);const k=g.name.length>35?g.name.substring(0,32)+"...":g.name;s.text(k,d+10,l),s.setTextColor(S[0],S[1],S[2]),s.text(g.status.toUpperCase(),d+90,l),s.setTextColor(0,0,0),s.text(`${g.duration}ms`,d+120,l),s.text(g.responseStatusCode.toString(),d+155,l),l+=6}),l+=10,l>c-30&&(s.addPage(),l=d),s.setDrawColor(200,200,200),s.line(d,l,a-d,l),l+=5,s.setFontSize(8),s.setTextColor(150,150,150),s.text(`Generated on ${Ve(new Date,"MM/dd/yyyy 'at' h:mm a")} • OptraFlow API Testing Platform`,d,l);const T=`${e.name.replace(/[^a-z0-9]/gi,"_")}_Summary_${Date.now()}.pdf`;s.save(T),n({title:"PDF Summary Ready",description:`${T} has been downloaded.`})}catch(s){console.error("PDF export error:",s),n({title:"Export Failed",description:"There was an error generating the PDF. Please try again.",variant:"destructive"})}};return t.jsx(se,{children:t.jsxs(P,{children:[t.jsx(U,{asChild:!0,children:t.jsx("button",{onClick:r,"data-testid":"export-html-button",className:"p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors group",children:t.jsx(he,{className:"w-5 h-5"})})}),t.jsx(O,{children:"Download PDF Summary"})]})})}const J=()=>({total:0,passed:0,failed:0,skipped:0,apis:[]}),H=(e,n)=>{n&&(e.total+=n.total??0,e.passed+=n.passed??0,e.failed+=n.failed??0,e.skipped+=n.skipped??0,Array.isArray(n.testCases)&&n.testCases.forEach(r=>{const s={id:r.id,name:r.name,method:r.method,url:r.url,status:r.status,severity:r.severity,duration:r.duration,responseSize:r.responseSize,requestCurl:r.requestCurl,response:r.response};e.apis.push(s)}))},Pt=e=>{const n=J(),r=J(),s=J(),a=J(),c=J(),d=J(),l=J();let p=0,m=0,x=0,h=0;(e.requests??[]).forEach(y=>{p+=y.totalTestCases??0,m+=y.successfulTestCases??0,x+=y.failedTestCases??0,h+=y.skippedTestCases??0,H(n,y.positiveTests),H(r,y.negativeTests),H(s,y.functionalTests),H(a,y.semanticTests),H(c,y.edgeCaseTests),H(d,y.securityTests),H(l,y.advancedSecurityTests)});const i=[...n.apis,...r.apis,...s.apis,...a.apis,...c.apis,...d.apis,...l.apis],o=i.map(y=>y.duration??0),u=i.map(y=>y.responseSize??0),w=o.length?Math.min(...o):0,R=o.length?Math.max(...o):0,T=o.length?o.reduce((y,L)=>y+L,0)/o.length:0,g=u.reduce((y,L)=>y+L,0),b=new Set(i.map(y=>`${y.method} ${y.url}`)).size,S=p>0?Math.round(m/p*100):0;return{id:e.id,name:e.name,description:e.description??"",environment:e.environment??e.environmentId??"Unknown",lastExecutionDate:e.lastExecutionDate,duration:e.duration??0,executedBy:e.executedBy??"Unknown",successRate:S,totalTestCases:p,successfulTestCases:m,failedTestCases:x,skippedTestCases:h,requestMetrics:{minResponseTime:w,maxResponseTime:R,averageResponseTime:T,totalRequests:i.length,totalDataTransferred:g,uniqueEndpoints:b},positiveTests:n,negativeTests:r,functionalTests:s,semanticTests:a,edgeCaseTests:c,securityTests:d,advancedSecurityTests:l}},Ut=e=>{var d,l,p,m,x,h;const n=i=>new Date(i).toLocaleDateString("en-US",{year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}),r=i=>`${(i/1e3).toFixed(1)}s`,s=i=>{if(i===0)return"0 B";const o=1024,u=["B","KB","MB"],w=Math.floor(Math.log(i)/Math.log(o));return parseFloat((i/Math.pow(o,w)).toFixed(1))+" "+u[w]},a=[{title:"Positive Tests",category:e.positiveTests},{title:"Negative Tests",category:e.negativeTests},{title:"Functional Tests",category:e.functionalTests},{title:"Semantic Tests",category:e.semanticTests},{title:"Edge Case Tests",category:e.edgeCaseTests},{title:"Security Tests",category:e.securityTests},{title:"Advanced Security Tests",category:e.advancedSecurityTests}],c=Jt(a);return`
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; background: white;">
      <!-- Header -->
      <div style="border-bottom: 2px solid #e5e7eb; padding-bottom: 20px; margin-bottom: 30px;">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <div>
            <h1 style="font-size: 24px; font-weight: 700; color: #111827; margin: 0 0 8px 0;">${e.name}</h1>
            <p style="color: #6b7280; margin: 0; font-size: 14px;">${e.description}</p>
          </div>
          <div style="text-align: right;">
            <h2 style="font-size: 18px; font-weight: 600; color: #2563eb; margin: 0;">Optraflow</h2>
            <p style="font-size: 12px; color: #6b7280; margin: 0;">API Testing Report</p>
          </div>
        </div>
        
        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-top: 20px;">
          <div style="text-align: center;">
            <div style="font-size: 20px; font-weight: 700; color: ${e.successRate>=80?"#059669":e.successRate>=60?"#d97706":"#dc2626"};">${e.successRate}%</div>
            <div style="font-size: 12px; color: #6b7280;">Success Rate</div>
          </div>
          <div style="text-align: center;">
            <div style="font-size: 20px; font-weight: 700; color: #111827;">${e.totalTestCases}</div>
            <div style="font-size: 12px; color: #6b7280;">Total Tests</div>
          </div>
          <div style="text-align: center;">
            <div style="font-size: 20px; font-weight: 700; color: #111827;">${r(e.duration)}</div>
            <div style="font-size: 12px; color: #6b7280;">Duration</div>
          </div>
          <div style="text-align: center;">
            <div style="font-size: 20px; font-weight: 700; color: #111827;">${Object.keys(c).length}</div>
            <div style="font-size: 12px; color: #6b7280;">API Endpoints</div>
          </div>
        </div>
      </div>

      <!-- Test Results Summary -->
      <div style="margin-bottom: 30px;">
        <h2 style="font-size: 18px; font-weight: 600; color: #111827; margin: 0 0 15px 0;">Test Results Summary</h2>
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px;">
          <div style="text-align: center; padding: 15px; background: #f0fdf4; border-radius: 8px;">
            <div style="font-size: 24px; font-weight: 700; color: #059669;">${e.successfulTestCases}</div>
            <div style="font-size: 12px; color: #059669; font-weight: 500;">PASSED</div>
          </div>
          <div style="text-align: center; padding: 15px; background: #fef2f2; border-radius: 8px;">
            <div style="font-size: 24px; font-weight: 700; color: #dc2626;">${e.failedTestCases}</div>
            <div style="font-size: 12px; color: #dc2626; font-weight: 500;">FAILED</div>
          </div>
          <div style="text-align: center; padding: 15px; background: #fefce8; border-radius: 8px;">
            <div style="font-size: 24px; font-weight: 700; color: #d97706;">${e.skippedTestCases}</div>
            <div style="font-size: 12px; color: #d97706; font-weight: 500;">SKIPPED</div>
          </div>
        </div>
      </div>

      <!-- API Endpoints Summary -->
      <div style="margin-bottom: 30px;">
        <h2 style="font-size: 18px; font-weight: 600; color: #111827; margin: 0 0 15px 0;">API Endpoints Summary</h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 12px;">
          <thead>
            <tr style="background: #f9fafb; border-bottom: 1px solid #e5e7eb;">
              <th style="text-align: left; padding: 8px; font-weight: 600; color: #374151;">Endpoint</th>
              <th style="text-align: center; padding: 8px; font-weight: 600; color: #374151;">Method</th>
              <th style="text-align: center; padding: 8px; font-weight: 600; color: #374151;">Tests</th>
              <th style="text-align: center; padding: 8px; font-weight: 600; color: #374151;">Success</th>
              <th style="text-align: center; padding: 8px; font-weight: 600; color: #374151;">Avg Time</th>
            </tr>
          </thead>
          <tbody>
            ${Object.entries(c).slice(0,15).map(([i,o],u)=>{const w=Math.round(o.passedTests/o.totalTests*100);return`
                <tr style="background: ${u%2===0?"#ffffff":"#f9fafb"}; border-bottom: 1px solid #f3f4f6;">
                  <td style="padding: 8px; color: #374151; max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${o.endpoint}</td>
                  <td style="text-align: center; padding: 8px;">
                    <span style="background: ${Ot(o.method)}; color: white; padding: 2px 6px; border-radius: 4px; font-size: 10px; font-weight: 500;">${o.method}</span>
                  </td>
                  <td style="text-align: center; padding: 8px; color: #374151;">${o.totalTests}</td>
                  <td style="text-align: center; padding: 8px; color: ${w>=80?"#059669":w>=60?"#d97706":"#dc2626"}; font-weight: 600;">${w}%</td>
                  <td style="text-align: center; padding: 8px; color: #374151;">${o.avgDuration}ms</td>
                </tr>
              `}).join("")}
          </tbody>
        </table>
        ${Object.keys(c).length>15?`
          <p style="font-size: 11px; color: #6b7280; margin: 8px 0 0 0; text-align: center;">
            Showing top 15 endpoints. Full report available in HTML export.
          </p>
        `:""}
      </div>

      <!-- Performance Metrics -->
      <div style="margin-bottom: 30px;">
        <h2 style="font-size: 18px; font-weight: 600; color: #111827; margin: 0 0 15px 0;">Performance Metrics</h2>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
          <div>
            <h3 style="font-size: 14px; font-weight: 600; color: #374151; margin: 0 0 10px 0;">Response Times</h3>
            <table style="width: 100%; font-size: 12px;">
              <tr><td style="padding: 4px 0; color: #059669;">Fastest:</td><td style="text-align: right; font-weight: 600;">${(d=e==null?void 0:e.requestMetrics)==null?void 0:d.minResponseTime}ms</td></tr>
              <tr><td style="padding: 4px 0; color: #2563eb;">Average:</td><td style="text-align: right; font-weight: 600;">${Math.round((l=e==null?void 0:e.requestMetrics)==null?void 0:l.averageResponseTime)}ms</td></tr>
              <tr><td style="padding: 4px 0; color: #dc2626;">Slowest:</td><td style="text-align: right; font-weight: 600;">${(p=e==null?void 0:e.requestMetrics)==null?void 0:p.maxResponseTime}ms</td></tr>
            </table>
          </div>
          <div>
            <h3 style="font-size: 14px; font-weight: 600; color: #374151; margin: 0 0 10px 0;">Data Transfer</h3>
            <table style="width: 100%; font-size: 12px;">
              <tr><td style="padding: 4px 0;">Total Requests:</td><td style="text-align: right; font-weight: 600;">${(m=e==null?void 0:e.requestMetrics)==null?void 0:m.totalRequests}</td></tr>
              <tr><td style="padding: 4px 0;">Data Transferred:</td><td style="text-align: right; font-weight: 600;">${s((x=e==null?void 0:e.requestMetrics)==null?void 0:x.totalDataTransferred)}</td></tr>
              <tr><td style="padding: 4px 0;">Unique Endpoints:</td><td style="text-align: right; font-weight: 600;">${(h=e==null?void 0:e.requestMetrics)==null?void 0:h.uniqueEndpoints}</td></tr>
            </table>
          </div>
        </div>
      </div>

      <!-- Test Categories -->
      <div style="margin-bottom: 30px;">
        <h2 style="font-size: 18px; font-weight: 600; color: #111827; margin: 0 0 15px 0;">Test Categories</h2>
        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px;">
          ${a.filter(i=>{var o;return((o=i==null?void 0:i.category)==null?void 0:o.total)>0}).map(({title:i,category:o})=>{const u=Math.round(o.passed/o.total*100);return`
              <div style="padding: 12px; border: 1px solid #e5e7eb; border-radius: 6px; background: #fafafa;">
                <div style="font-size: 13px; font-weight: 600; color: #374151; margin-bottom: 4px;">${i}</div>
                <div style="font-size: 11px; color: #6b7280;">
                  ${o.total} tests • ${u}% success
                </div>
                <div style="display: flex; gap: 8px; margin-top: 4px; font-size: 10px;">
                  <span style="color: #059669;">✓ ${o.passed}</span>
                  <span style="color: #dc2626;">✗ ${o.failed}</span>
                  ${o.skipped>0?`<span style="color: #d97706;">⚠ ${o.skipped}</span>`:""}
                </div>
              </div>
            `}).join("")}
        </div>
      </div>

      <!-- Footer -->
      <div style="border-top: 1px solid #e5e7eb; padding-top: 15px; text-align: center; font-size: 11px; color: #6b7280;">
        <p style="margin: 0;">Generated by Optraflow • ${n(e.lastExecutionDate)}</p>
        <p style="margin: 4px 0 0 0;">For detailed test cases and responses, download the full HTML report</p>
      </div>
    </div>
  `},Ot=e=>({GET:"#2563eb",POST:"#059669",PUT:"#d97706",DELETE:"#dc2626",PATCH:"#7c3aed",OPTIONS:"#6b7280"})[e]||"#6b7280",qt=async(e,n)=>{if(!document.getElementById(e))return;const s=window.__REPORT_DATA__;if(!s){alert("Report data not available for export");return}const[{default:a},{default:c}]=await Promise.all([W(()=>import("./pdf-utils-B-ZZEIYu.js").then(l=>l.h),__vite__mapDeps([0,1,2])),W(()=>import("./pdf-utils-B-ZZEIYu.js").then(l=>l.j),__vite__mapDeps([0,1,2]))]),d=document.createElement("div");d.style.cssText="position:absolute;left:-9999px;top:0;width:800px;background:#fff;",d.innerHTML=Ut(s),document.body.appendChild(d);try{const l=await a(d,{allowTaint:!0,useCORS:!0,backgroundColor:"#ffffff",scale:1,logging:!1,width:800,height:d.scrollHeight}),p=l.toDataURL("image/png"),m=new c({orientation:"portrait",unit:"mm",format:"a4",compress:!0}),x=210,h=295,i=l.height*x/l.width;let o=i,u=0;for(m.addImage(p,"PNG",0,u,x,i),o-=h;o>=0;)u=-(i-o),m.addPage(),m.addImage(p,"PNG",0,u,x,i),o-=h;m.save(n)}catch(l){console.error("Error generating PDF:",l),alert("Failed to generate PDF. Please try again.")}finally{document.body.removeChild(d)}},Jt=e=>{const n={};return e==null||e.forEach(({title:r,category:s})=>{if(!s)return;(s.apis??s.testCases??[]).forEach(c=>{const d=`${c.method} ${c.url}`;n[d]||(n[d]={endpoint:c.url,method:c.method,testCases:[],totalTests:0,passedTests:0,failedTests:0,skippedTests:0,avgDuration:0}),n[d].testCases.push({...c,category:r}),n[d].totalTests++,c.status==="passed"?n[d].passedTests++:c.status==="failed"?n[d].failedTests++:c.status==="skipped"&&n[d].skippedTests++})}),Object.values(n).forEach(r=>{const s=r.testCases.reduce((a,c)=>a+(c.duration??0),0);r.avgDuration=r.testCases.length?Math.round(s/r.testCases.length):0}),n},Ue=({openJiraModal:e,setOpenJiraModal:n,testSuiteData:r})=>{const[s,a]=$.useState(""),[c,d]=$.useState(""),[l,p]=$.useState("Bug"),[m,x]=$.useState(!1),[h,i]=$.useState(null),[o,u]=$.useState(null),[w,R]=$.useState(!1),T=typeof window<"u"?window.location.href:"";$.useEffect(()=>(e?document.body.style.overflow="hidden":document.body.style.overflow="unset",()=>{document.body.style.overflow="unset"}),[e]),$.useEffect(()=>{const j=z=>{z.key==="Escape"&&e&&!m&&C()};return document.addEventListener("keydown",j),()=>document.removeEventListener("keydown",j)},[e,m]);const g=j=>{try{const z=new Date(j);return isNaN(z.getTime())?"Invalid Date":z.toLocaleString("en-US",{year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",timeZone:"UTC",timeZoneName:"short"})}catch{return"Invalid Date"}},b=()=>{const{name:j,lastExecutionDate:z,environment:_}=r;return`Name: ${j},
Executed date: ${g(z)},
Environment: ${_||"N/A"},
Execution url: ${T}

Additional Description :
${c.trim()}

To access the report:
Click the above mentioned report link
If you have access by providing the valid credentials you will be able to access the report.`},[S,k]=$.useState(!1),[y,L]=$.useState([]),{currentWorkspace:E}=ae(),M=E==null?void 0:E.id,V=async()=>{try{k(!0),u(null);const z=await await Fe(M||"");L(z)}catch(j){console.error(j),u(j.message||"Failed to fetch integrations")}finally{k(!1)}};$.useEffect(()=>{M&&V()},[M]);const f=y==null?void 0:y.find(j=>j.type==="jira"&&j.isActive),F=f==null?void 0:f.id,I=async j=>{if(j.preventDefault(),!s.trim()){u("Summary is required");return}x(!0),u(null);try{const z={summary:s.trim(),description:b(),issueType:l},_=await it(F||"",z,M||"");if(!(_!=null&&_.issueKey)||!(_!=null&&_.issueUrl))throw new Error("Invalid response from server");i(_)}catch(z){console.error("Jira API Error:",z),u(z instanceof Error?z.message:"Failed to create Jira issue. Please try again.")}finally{x(!1)}},D=async()=>{if(h!=null&&h.issueUrl)try{if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(h.issueUrl);else{const j=document.createElement("textarea");j.value=h.issueUrl,j.style.position="fixed",j.style.left="-999999px",document.body.appendChild(j),j.select(),document.execCommand("copy"),document.body.removeChild(j)}R(!0),setTimeout(()=>R(!1),2e3)}catch(j){console.error("Failed to copy:",j),u("Failed to copy URL. Please copy manually.")}},C=()=>{m||(a(""),d(""),p("Bug"),i(null),u(null),R(!1),n())},X=j=>{j.target===j.currentTarget&&!m&&C()};return e?t.jsxs("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn",onClick:X,role:"dialog","aria-modal":"true","aria-labelledby":"modal-title",children:[t.jsxs("div",{className:"relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden animate-slideUp",style:{maxHeight:"90vh"},children:[t.jsx("div",{className:"relative px-4 sm:px-6 py-4 sm:py-5",children:t.jsxs("div",{className:"flex items-center justify-between gap-4",children:[t.jsxs("div",{className:"flex-1 min-w-0",children:[t.jsx("h2",{id:"modal-title",className:"text-xl sm:text-2xl font-bold text-black tracking-tight truncate",children:h?"Issue Created Successfully":"Create Jira Issue"}),t.jsx("p",{className:"text-black text-xs sm:text-sm mt-1",children:h?"Your bug report has been submitted":"Report a bug from test suite execution"})]}),t.jsx("button",{onClick:C,disabled:m,className:"p-2 rounded-lg hover:bg-white/20 transition-all duration-200 text-white disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0","aria-label":"Close modal",type:"button",children:t.jsx(et,{size:24,className:"text-black"})})]})}),t.jsx("div",{className:"overflow-y-auto",style:{maxHeight:"calc(90vh - 100px)"},children:h?t.jsxs("div",{className:"p-4 sm:p-6 space-y-4 sm:space-y-6",children:[t.jsxs("div",{className:"text-center py-6 sm:py-8",children:[t.jsx("div",{className:"inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 mb-4 animate-scaleIn",children:t.jsx(fe,{size:40,className:"text-white"})}),t.jsx("h3",{className:"text-xl sm:text-2xl font-bold text-slate-800 mb-2",children:h.message}),t.jsx("p",{className:"text-slate-600 text-sm sm:text-base px-4",children:"Your bug report has been successfully submitted to Jira"})]}),t.jsx("div",{className:"bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-4 sm:p-6 border border-indigo-100",children:t.jsxs("div",{className:"space-y-4",children:[t.jsxs("div",{children:[t.jsx("label",{className:"text-sm font-medium text-slate-600 block mb-2",children:"Issue Key"}),t.jsxs("div",{className:"flex items-center gap-3 flex-wrap",children:[t.jsx("span",{className:"text-2xl sm:text-3xl font-bold text-indigo-600 break-all",children:h.issueKey}),t.jsx("span",{className:"px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full",children:"Created"})]})]}),t.jsxs("div",{children:[t.jsx("label",{className:"text-sm font-medium text-slate-600 block mb-2",children:"Issue URL"}),t.jsxs("div",{className:"flex flex-col sm:flex-row gap-2",children:[t.jsxs("a",{href:h.issueUrl,target:"_blank",rel:"noopener noreferrer",className:"flex-1 px-4 py-3 bg-white rounded-lg border border-indigo-200 text-indigo-600 hover:bg-indigo-50 transition-all duration-200 flex items-center justify-between group overflow-hidden min-w-0",children:[t.jsx("span",{className:"text-sm font-medium truncate mr-2",children:h.issueUrl}),t.jsx(tt,{size:18,className:"flex-shrink-0 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200"})]}),t.jsx(re,{onClick:D,size:"lg",type:"button",children:w?t.jsxs(t.Fragment,{children:[t.jsx(fe,{size:18}),t.jsx("span",{children:"Copied!"})]}):t.jsxs(t.Fragment,{children:[t.jsx(ke,{size:18}),t.jsx("span",{children:"Copy URL"})]})})]})]})]})}),t.jsx("div",{className:"bg-blue-50 border border-blue-200 rounded-lg p-4",children:t.jsxs("div",{className:"flex gap-3",children:[t.jsx(ne,{className:"text-blue-600 flex-shrink-0 mt-0.5",size:20}),t.jsxs("div",{className:"text-sm text-blue-800 min-w-0",children:[t.jsx("p",{className:"font-medium mb-1",children:"Share with your team"}),t.jsx("p",{className:"text-blue-700",children:"Copy the issue URL and share it with your team members. They can access the full report using their Jira credentials."})]})]})}),t.jsx("div",{className:"flex justify-end pt-2",children:t.jsx(re,{onClick:C,type:"button",children:"Close"})})]}):t.jsxs("form",{onSubmit:I,className:"p-4 sm:p-6 space-y-4 sm:space-y-6",children:[t.jsxs("div",{className:"bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-4 sm:p-5 border border-slate-200",children:[t.jsxs("h3",{className:"text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2",children:[t.jsx(ne,{size:16,className:"text-indigo-600 flex-shrink-0"}),t.jsx("span",{children:"Test Suite Information (Auto-populated)"})]}),t.jsxs("div",{className:"space-y-2 text-sm",children:[t.jsxs("div",{className:"flex flex-col sm:flex-row sm:gap-2",children:[t.jsx("span",{className:"font-medium text-slate-600 sm:min-w-[140px]",children:"Suite Name:"}),t.jsx("span",{className:"text-slate-800 break-words",children:r==null?void 0:r.name})]}),t.jsxs("div",{className:"flex flex-col sm:flex-row sm:gap-2",children:[t.jsx("span",{className:"font-medium text-slate-600 sm:min-w-[140px]",children:"Executed Date:"}),t.jsx("span",{className:"text-slate-800 break-words",children:g(r==null?void 0:r.lastExecutionDate)})]}),t.jsxs("div",{className:"flex flex-col sm:flex-row sm:gap-2",children:[t.jsx("span",{className:"font-medium text-slate-600 sm:min-w-[140px]",children:"Environment:"}),t.jsx("span",{className:"text-slate-800 break-words",children:(r==null?void 0:r.environment)||"N/A"})]}),t.jsxs("div",{className:"flex flex-col sm:flex-row sm:gap-2",children:[t.jsx("span",{className:"font-medium text-slate-600 sm:min-w-[140px]",children:"Executed By:"}),t.jsx("span",{className:"text-slate-800 break-words",children:r==null?void 0:r.executedBy})]})]})]}),t.jsxs("div",{className:"space-y-2",children:[t.jsxs("label",{htmlFor:"summary",className:"block text-sm font-semibold text-slate-700",children:["Summary ",t.jsx("span",{className:"text-red-500",children:"*"})]}),t.jsx(lt,{id:"summary",type:"text",value:s,onChange:j=>a(j.target.value),placeholder:"Brief description of the bug",required:!0,maxLength:200,disabled:m,"aria-required":"true"}),t.jsxs("p",{className:"text-xs text-slate-500",children:[s.length,"/200 characters"]})]}),t.jsxs("div",{className:"space-y-2",children:[t.jsx("label",{htmlFor:"userDescription",className:"block text-sm font-semibold text-slate-700",children:"Additional Description"}),t.jsx(ct,{id:"userDescription",value:c,onChange:j=>d(j.target.value),placeholder:"Add any additional details about the bug (steps to reproduce, expected vs actual behavior, etc.)",rows:3,maxLength:2e3,disabled:m}),t.jsxs("p",{className:"text-xs text-slate-500",children:[c.length,"/2000 characters"]})]}),t.jsxs("div",{className:"space-y-2",children:[t.jsx("label",{htmlFor:"issueType",className:"block text-sm font-semibold text-slate-700",children:"Issue Type"}),t.jsxs("select",{id:"issueType",value:l,onChange:j=>p(j.target.value),disabled:m,className:"w-full px-4 py-3 rounded-lg border-2 border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all duration-200 text-slate-800 bg-white cursor-pointer disabled:bg-slate-100 disabled:cursor-not-allowed",children:[t.jsx("option",{value:"Bug",children:"Bug"}),t.jsx("option",{value:"Task",children:"Task"}),t.jsx("option",{value:"Story",children:"Story"}),t.jsx("option",{value:"Epic",children:"Epic"})]})]}),o&&t.jsxs("div",{className:"p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3",role:"alert",children:[t.jsx(ne,{className:"text-red-600 flex-shrink-0 mt-0.5",size:20}),t.jsxs("div",{className:"flex-1 min-w-0",children:[t.jsx("p",{className:"text-sm font-medium text-red-800",children:"Error creating issue"}),t.jsx("p",{className:"text-sm text-red-600 mt-1 break-words",children:o})]})]}),t.jsx("div",{className:"flex justify-end flex-col-reverse sm:flex-row gap-3 pt-4",children:t.jsx(re,{type:"submit",disabled:m||!s.trim(),size:"lg",children:m?t.jsxs("span",{className:"flex items-center justify-center gap-2",children:[t.jsxs("svg",{className:"animate-spin h-5 w-5",viewBox:"0 0 24 24","aria-hidden":"true",children:[t.jsx("circle",{className:"opacity-25",cx:"12",cy:"12",r:"10",stroke:"currentColor",strokeWidth:"4",fill:"none"}),t.jsx("path",{className:"opacity-75",fill:"currentColor",d:"M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"})]}),"Creating..."]}):"Create Issue"})})]})})]}),t.jsx("style",{children:`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }

        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }

        .animate-scaleIn {
          animation: scaleIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        .animate-spin {
          animation: spin 1s linear infinite;
        }
      `})]}):null},Ht={low:"bg-green-100 text-green-700 border-green-200",medium:"bg-yellow-100 text-yellow-700 border-yellow-200",high:"bg-red-100 text-red-700 border-red-200"},we=(e,n)=>[n?`AI Summary — ${n}`:"AI Summary",`Risk Level: ${e.riskLevel}`,`Generated: ${new Date(e.generatedAt).toLocaleString()}`,`Generated By: ${e.generatedByEmail}`,"","What's Working Well",e.workingWell,"","What Might Be Broken",e.broken,"","Impact",e.impact,"","Next Step",e.nextStep].join(`
`),Vt=(e,n)=>[`# AI Summary${n?` — ${n}`:""}`,"",`**Risk Level:** ${e.riskLevel}`,`**Generated:** ${new Date(e.generatedAt).toLocaleString()}`,`**Generated By:** ${e.generatedByEmail}`,"","## What's Working Well",e.workingWell,"","## What Might Be Broken",e.broken,"","## Impact",e.impact,"","## Next Step",e.nextStep].join(`
`),je=(e,n,r)=>{const s=new Blob([e],{type:r}),a=URL.createObjectURL(s),c=document.createElement("a");c.href=a,c.download=n,document.body.appendChild(c),c.click(),document.body.removeChild(c),URL.revokeObjectURL(a)};function Gt({open:e,onClose:n,suiteName:r,summary:s}){var m;const[a,c]=$.useState(!1);if(!s)return null;const d=async()=>{await navigator.clipboard.writeText(we(s,r)),c(!0),setTimeout(()=>c(!1),1500)},l=()=>{const x=r?r.replace(/\s+/g,"_"):"test-suite";je(we(s,r),`${x}_ai_summary.txt`,"text/plain")},p=()=>{const x=r?r.replace(/\s+/g,"_"):"test-suite";je(Vt(s,r),`${x}_ai_summary.md`,"text/markdown")};return t.jsx(dt,{open:e,onOpenChange:n,children:t.jsxs(pt,{className:"max-w-2xl max-h-[80vh] overflow-y-auto",children:[t.jsx(ut,{children:t.jsxs(mt,{className:"flex items-center justify-between gap-2",children:[t.jsx("span",{children:"AI Summary"}),t.jsxs("span",{className:`text-xs font-medium px-2 py-0.5 rounded-full border capitalize ${Ht[(m=s.riskLevel)==null?void 0:m.toLowerCase()]||"bg-gray-100 text-gray-700 border-gray-200"}`,children:[s.riskLevel," risk"]})]})}),t.jsxs("div",{className:"space-y-4 text-sm",children:[t.jsxs("div",{children:[t.jsx("h4",{className:"font-semibold text-green-700 mb-1",children:"What's Working Well"}),t.jsx("p",{className:"text-gray-700 leading-relaxed",children:s.workingWell})]}),t.jsxs("div",{children:[t.jsx("h4",{className:"font-semibold text-amber-700 mb-1",children:"What Might Be Broken"}),t.jsx("p",{className:"text-gray-700 leading-relaxed",children:s.broken})]}),t.jsxs("div",{children:[t.jsx("h4",{className:"font-semibold text-red-700 mb-1",children:"Impact"}),t.jsx("p",{className:"text-gray-700 leading-relaxed",children:s.impact})]}),t.jsxs("div",{children:[t.jsx("h4",{className:"font-semibold text-blue-700 mb-1",children:"Next Step"}),t.jsx("p",{className:"text-gray-700 leading-relaxed",children:s.nextStep})]}),t.jsxs("div",{className:"text-xs text-gray-400 pt-2 border-t",children:["Generated ",new Date(s.generatedAt).toLocaleString()," by"," ",s.generatedByEmail]})]}),t.jsxs("div",{className:"flex items-center gap-2 pt-4 border-t mt-2",children:[t.jsxs("button",{onClick:d,className:"flex items-center gap-1.5 px-3 py-2 text-sm border rounded-lg hover:bg-gray-50 transition-colors",children:[a?t.jsx(st,{className:"w-4 h-4 text-green-600"}):t.jsx(ke,{className:"w-4 h-4"}),a?"Copied":"Copy"]}),t.jsxs("button",{onClick:l,className:"flex items-center gap-1.5 px-3 py-2 text-sm border rounded-lg hover:bg-gray-50 transition-colors",children:[t.jsx(xe,{className:"w-4 h-4"}),"Download .txt"]}),t.jsxs("button",{onClick:p,className:"flex items-center gap-1.5 px-3 py-2 text-sm border rounded-lg hover:bg-gray-50 transition-colors",children:[t.jsx(he,{className:"w-4 h-4"}),"Download .md"]})]})]})})}const Wt=q.lazy(()=>W(()=>import("./RequestChainExecutionFlow-DAogDajy.js"),__vite__mapDeps([3,1,2,4,5,6,7,8,0,9,10,11,12,13,14]))),Kt=q.lazy(()=>W(()=>import("./VariablesAndDataFlow-COQoOcdg.js"),__vite__mapDeps([13,1,2,14,6,7,5,8,0,9,10]))),Yt=q.lazy(()=>W(()=>import("./RequestGrouping-De5TQHhQ.js"),__vite__mapDeps([15,1,2,12,11,8])).then(e=>({default:e.RequestGrouping}))),Oe=()=>t.jsx("div",{className:"min-h-[160px] flex items-center justify-center text-sm text-gray-500",children:"Loading section..."}),Xt=e=>{var a,c;const n=((a=e==null?void 0:e.response)==null?void 0:a.status)??(e==null?void 0:e.status),r=((c=e==null?void 0:e.response)==null?void 0:c.data)??(e==null?void 0:e.data),s=typeof r=="string"?r:r==null?void 0:r.error;return n===429||s==="quota exceeded"?"You've reached your AI summary limit for the month. Consider upgrade your plan.":n===401||n===403?"You are not authorized to generate a summary.":n>=500?"The server ran into a problem generating the summary. Please try again in a moment.":!(e!=null&&e.response)&&(e!=null&&e.request)?"Network error. Please check your connection and try again.":"Could not generate the summary. Please try again."},Qt=()=>{const e=typeof window<"u"?window.location.search:"";return q.useMemo(()=>new URLSearchParams(e),[e])},Zt=e=>!!e&&typeof e=="object"&&Array.isArray(e.testCases),es=e=>{const n=[],r=new Set,s=a=>{if(a!=null&&a.id){if(r.has(a.id))return;r.add(a.id)}n.push(a)};if(Array.isArray(e==null?void 0:e.requests)){for(const a of e.requests)for(const[c,d]of Object.entries(a||{}))c.endsWith("Tests")&&Zt(d)&&d.testCases.forEach(s);if(n.length)return n}for(const[a,c]of Object.entries(e||{}))a.endsWith("Tests")&&Array.isArray(c==null?void 0:c.apis)&&c.apis.forEach(s);return n},ts=e=>{const n=es(e),r=n.length>0,s=r?n.length:Number((e==null?void 0:e.totalTestCases)||0),a=r?n.filter(i=>i.status==="passed").length:Number((e==null?void 0:e.successfulTestCases)||0),c=r?n.filter(i=>i.status==="failed").length:Number((e==null?void 0:e.failedTestCases)||0),d=r?n.filter(i=>i.status==="skipped").length:Number((e==null?void 0:e.skippedTestCases)||0),l=s>0?Math.round(a/s*100):Number((e==null?void 0:e.successRate)||0),p=n.filter(i=>Number.isFinite(Number(i==null?void 0:i.duration))&&(i==null?void 0:i.duration)!=null),m=p.length?Math.round(p.reduce((i,o)=>i+Number(o.duration),0)/p.length):0,x=n.filter(i=>Array.isArray(i==null?void 0:i.informationDisclosure)),h=x.length?x.filter(i=>i.informationDisclosure.length>0).length:Array.isArray(e==null?void 0:e.requests)?e.requests.reduce((i,o)=>i+(Number(o==null?void 0:o.informationDisclosure)||0),0):0;return{total:s,passed:a,failed:c,skipped:d,successRate:l,avgDuration:m,infoDisclosure:h}},qe="optraflow:report-tab",ss=()=>{try{const e=new URLSearchParams(window.location.search).get("tab");if(e==="results"||e==="metrics")return e;const n=window.localStorage.getItem(qe);if(n==="results"||n==="metrics")return n}catch{}return"results"},as=({overall:e,onSelect:n})=>{const{total:r,passed:s,failed:a,skipped:c,successRate:d,avgDuration:l,infoDisclosure:p}=e,m=i=>r?i/r*100:0,x=d>=80?"text-green-600":d>=60?"text-yellow-600":"text-red-600",h="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-sm font-medium transition-colors";return t.jsx("div",{className:"border border-gray-200 bg-background rounded-lg px-4 py-3 md:px-6 mt-3 animate-fade-in",children:t.jsxs("div",{className:"flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-6",children:[t.jsxs("button",{type:"button",onClick:()=>n("all"),className:"flex min-w-[220px] flex-col gap-1.5 text-left",title:"Show all test cases",children:[t.jsxs("span",{className:"flex items-baseline gap-2",children:[t.jsxs("span",{className:`text-2xl font-bold ${x}`,children:[d,"%"]}),t.jsxs("span",{className:"text-sm text-gray-500",children:["success · ",r," test case",r===1?"":"s"]})]}),t.jsxs("span",{className:"flex h-2 w-full overflow-hidden rounded-full bg-gray-200",children:[t.jsx("span",{className:"bg-green-500",style:{width:`${m(s)}%`}}),t.jsx("span",{className:"bg-red-500",style:{width:`${m(a)}%`}}),t.jsx("span",{className:"bg-yellow-400",style:{width:`${m(c)}%`}})]})]}),t.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[t.jsxs("button",{type:"button",onClick:()=>n("failed"),className:`${h} ${a>0?"border-red-200 bg-red-50 text-red-700 hover:bg-red-100":"border-gray-200 text-gray-500 hover:bg-gray-50"}`,title:"Show failed test cases",children:[t.jsx(Ee,{className:"h-4 w-4"}),a," Failed"]}),t.jsxs("button",{type:"button",onClick:()=>n("passed"),className:`${h} border-green-200 bg-green-50 text-green-700 hover:bg-green-100`,title:"Show passed test cases",children:[t.jsx(Ae,{className:"h-4 w-4"}),s," Passed"]}),c>0&&t.jsxs("button",{type:"button",onClick:()=>n("skipped"),className:`${h} border-yellow-200 bg-yellow-50 text-yellow-700 hover:bg-yellow-100`,title:"Show skipped test cases",children:[t.jsx(ze,{className:"h-4 w-4"}),c," Skipped"]}),p>0&&t.jsxs("button",{type:"button",onClick:()=>n("disclosure"),className:`${h} border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100`,title:"Show test cases whose response discloses sensitive information",children:[t.jsx(ot,{className:"h-4 w-4"}),p," Info disclosure"]}),t.jsxs("span",{className:"inline-flex items-center gap-1.5 px-1 text-sm text-gray-500",children:[t.jsx(K,{className:"h-4 w-4"}),l,"ms avg"]})]})]})})},ns=({data:e,integrations:n,integrationsLoading:r})=>{const s=$.useMemo(()=>ts(e),[e]),a=$.useMemo(()=>_t(e),[e]),c=v=>`${(Number(v||0)/1e3).toFixed(2)}s`,[d,l]=$.useState(ss),[p,m]=$.useState(void 0),x=$.useRef(null),h=v=>{l(v);try{window.localStorage.setItem(qe,v);const A=new URL(window.location.href);A.searchParams.set("tab",v),window.history.replaceState(window.history.state,"",A.toString())}catch{}},i=v=>{h("results"),m({...v,nonce:Date.now()}),requestAnimationFrame(()=>{var A;return(A=x.current)==null?void 0:A.scrollIntoView({behavior:"smooth",block:"start"})})},u=new URLSearchParams(window.location.search).get("executionId"),{entityId:w}=ue(),R=()=>{Ie(w,u||"")},{toast:T}=me(),[g,b]=$.useState(null),S=async()=>{if(g)return;b("pdf");const v=window.__REPORT_DATA__;try{const A=Pt(e);window.__REPORT_DATA__=A,await qt("report-content",`${A.name}_report.pdf`)}catch(A){console.error("PDF export failed",A),T({title:"Could not download PDF",description:"Please try again.",variant:"destructive"})}finally{window.__REPORT_DATA__=v??e,b(null)}},k=async()=>{if(!g){b("html");try{await xt("report-content",`${e.name}_report.html`,{data:e})}catch(v){console.error("HTML export failed",v),T({title:"Could not download report",variant:"destructive"})}finally{b(null)}}},y=n==null?void 0:n.find(v=>v.type==="jira"&&v.isActive),[L,E]=$.useState(!1),{currentWorkspace:M}=ae(),[,V]=Ne(),[f,F]=$.useState(!1),[I,D]=$.useState(null),[C,X]=$.useState(!1),j=async()=>{if(!(!w||!(M!=null&&M.id)))try{F(!0);const v=await ce.getTestSuiteAISummary(w,M.id,u||void 0);D(v.data),X(!0)}catch(v){console.error("Failed to fetch AI summary",v),T({title:"Could not generate summary",description:Xt(v),variant:"destructive"})}finally{F(!1)}},z=d==="results",_=d==="metrics",Je=(()=>{const{dateTime:v,tz:A}=Y(e.lastExecutionDate);return`${v}, ${A}`})();return t.jsxs("div",{id:"report-content",children:[t.jsxs("div",{className:"border border-gray-200 bg-background rounded-lg px-4 py-3 md:px-6 animate-fade-in mt-3",children:[t.jsxs("div",{className:"flex justify-between items-start gap-4",children:[t.jsxs("div",{className:"min-w-0",children:[t.jsx("h1",{className:"text-lg md:text-2xl font-bold text-gray-900 break-words",children:e.name}),e.description&&t.jsx("p",{className:"text-sm text-gray-600 mt-0.5",children:e.description}),t.jsxs("div",{className:"mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs md:text-sm text-gray-600",children:[t.jsxs("span",{className:"flex items-center gap-1.5",title:"Execution date",children:[t.jsx(Te,{className:"w-4 h-4 text-blue-500"}),Je]}),t.jsxs("span",{className:"flex items-center gap-1.5",title:"Duration",children:[t.jsx(K,{className:"w-4 h-4 text-green-500"}),c(e.duration)]}),t.jsxs("span",{className:"flex items-center gap-1.5",title:"Executed by",children:[t.jsx(Se,{className:"w-4 h-4 text-purple-500"}),e.executedBy||"—"]}),t.jsxs("span",{className:"flex items-center gap-1.5",title:"Environment",children:[t.jsx(Ce,{className:"w-4 h-4 text-orange-500"}),e.environment||"No Environment"]})]})]}),t.jsx("img",{src:$e,alt:"Optraflow logo",className:"max-h-[40px] w-auto object-contain flex-shrink-0"})]}),t.jsxs("div",{className:"flex flex-wrap items-center gap-2 mt-3",children:[t.jsxs(se,{children:[t.jsxs(P,{children:[t.jsx(U,{asChild:!0,children:t.jsx("button",{onClick:k,disabled:!!g,"aria-busy":g==="html",className:"p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed",children:t.jsx(xe,{className:`w-5 h-5 ${g==="html"?"animate-pulse":""}`})})}),t.jsx(O,{children:"Download html Report"})]}),t.jsxs(P,{children:[t.jsx(U,{asChild:!0,children:t.jsx("button",{onClick:S,disabled:!!g,"aria-busy":g==="pdf",className:"p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed",children:t.jsx(he,{className:`w-5 h-5 ${g==="pdf"?"animate-pulse":""}`})})}),t.jsx(O,{children:"Download pdf Summary"})]}),t.jsxs(P,{children:[t.jsx(U,{asChild:!0,children:t.jsx("button",{onClick:R,className:"p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors",children:t.jsx(Re,{className:"w-5 h-5"})})}),t.jsx(O,{children:"Share Report"})]}),r?t.jsx("div",{className:"p-2",children:t.jsx("div",{className:"w-6 h-6 rounded bg-gray-200 animate-pulse"})}):t.jsxs(P,{children:[t.jsx(U,{asChild:!0,children:t.jsxs("button",{onClick:()=>{y?E(!0):V("/settings/account?tab=external-tools")},className:`p-2 rounded-lg transition-colors relative ${y?"hover:bg-blue-50 cursor-pointer":"opacity-40 cursor-not-allowed grayscale"}`,"aria-label":y?"Create Jira issue":"Connect Jira to enable",children:[t.jsx(Me,{}),y&&t.jsx("span",{className:"absolute top-1 right-1 w-2 h-2 bg-green-500 rounded-full ring-1 ring-white"})]})}),t.jsx(O,{side:"bottom",children:y?"Create Jira issue":t.jsxs("span",{className:"flex items-center gap-1.5",children:[t.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-gray-400"}),"Jira not connected — click to configure"]})})]}),t.jsxs("button",{onClick:j,disabled:f,title:"Summarize the report","aria-label":"Summarize the test suite report",className:"shrink-0 flex items-center justify-center gap-2 p-2 sm:px-3 sm:py-1.5 text-sm text-gray-700 border border-gray-300 rounded-full hover:bg-purple-50 hover:border-purple-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed",children:[t.jsx(at,{className:`w-5 h-5 sm:w-4 sm:h-4 text-purple-600 ${f?"animate-pulse":""}`}),t.jsx("span",{className:"hidden sm:inline whitespace-nowrap",children:f?"Summarizing...":"Summarize the report"})]})]}),t.jsx(Ue,{openJiraModal:L,setOpenJiraModal:()=>E(!1),testSuiteData:e}),t.jsx(Gt,{open:C,onClose:()=>X(!1),suiteName:e.name,summary:I})]})]}),t.jsx(as,{overall:s,onSelect:v=>i({status:v,search:""})}),t.jsxs("div",{ref:x,className:"mt-3 scroll-mt-3",children:[t.jsx("div",{role:"tablist","aria-label":"Report sections",className:"flex items-center gap-1 border-b border-gray-200 mb-3",children:[{id:"results",label:"Results",icon:nt,count:s.total},{id:"metrics",label:"Metrics",icon:rt}].map(v=>{const A=d===v.id;return t.jsxs("button",{type:"button",role:"tab","aria-selected":A,onClick:()=>h(v.id),className:`-mb-px inline-flex items-center gap-2 border-b-2 px-4 py-2.5 text-sm font-medium transition-colors ${A?"border-blue-600 text-blue-700":"border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-300"}`,children:[t.jsx(v.icon,{className:"h-4 w-4"}),v.label,"count"in v&&t.jsx("span",{className:`rounded-full px-1.5 text-[11px] font-semibold ${A?"bg-blue-100 text-blue-700":"bg-gray-100 text-gray-600"}`,children:v.count})]},v.id)})}),t.jsx("div",{role:"tabpanel",className:z?"":"hidden",children:t.jsx(q.Suspense,{fallback:t.jsx(Oe,{}),children:t.jsx(Yt,{report:e,focus:p})})}),t.jsx("div",{role:"tabpanel",className:_?"":"hidden",children:t.jsx(Lt,{metrics:a,onStatusCodeClick:v=>i({status:"all",search:v}),onErrorTypeClick:(v,A)=>i({status:"failed",search:v??A}),onRequestClick:v=>i({status:"all",search:v})})})]})]})};function rs(e){var l;const n=Number(e==null?void 0:e.totalRequests)||((l=e==null?void 0:e.requestExecutions)==null?void 0:l.length)||0,r=Number(e==null?void 0:e.successfulRequests)||0,s=Number(e==null?void 0:e.failedRequests)||0,a=Number(e==null?void 0:e.skippedRequests)||0,c=n||r+s+a,d=c?Math.round(r/c*100):0;return{total:c,successful:r,failed:s,skipped:a,successRate:d}}function os(e,n){if(!e.length)return 0;const r=[...e].sort((a,c)=>a-c),s=Math.min(r.length-1,Math.max(0,Math.ceil(n/100*r.length)-1));return r[s]}const le=e=>e<1e3?`${e}ms`:`${(e/1e3).toFixed(2)}s`,is=({data:e,integrations:n,integrationsLoading:r})=>{var M,V;const s=((M=e.requestExecutions)==null?void 0:M.map((f,F)=>{var I,D;return{step:f.order||F+1,method:f.method,name:f.name,url:f.url,statusCode:f.responseStatusCode,requestCurl:f.requestCurl,response:f.response,responseSize:Number(f.responseSize)||0,duration:Number(f.duration)||0,substitutedVariables:f.substitutedVariables||[],assertionResults:((I=f==null?void 0:f.assertionResults)==null?void 0:I.map(C=>({status:C.status,category:C.category,description:C.description,field:C.field,responseSize:C.responseSize,responseStatus:C.responseStatus,responseTime:C.responseTime,type:C.type,actualValue:C.actualValue,operator:C.operator,expectedValue:C.expectedValue})))??[],status:f.status==="passed"?"success":f.status==="failed"?"fail":"skipped",extractedVars:((D=f.extractedVariables)==null?void 0:D.map(C=>({key:C.name,value:C.value})))||[],errorMessage:f.errorMessage||f.error||(Array.isArray(f.validationErrors)?f.validationErrors[0]:void 0)}}))||[],a=e.globalVariables||{},c=((V=e.extractedVariables)==null?void 0:V.reduce((f,F)=>(f[F.name]=F.value,f),{}))||{},d=q.useMemo(()=>rs(e),[e]),l=q.useMemo(()=>{const f=((e==null?void 0:e.requestExecutions)||[]).map(I=>Number(I.duration)).filter(I=>Number.isFinite(I));return{avg:f.length?Math.round(f.reduce((I,D)=>I+D,0)/f.length):0,p95:Math.round(os(f,95)),hasData:f.length>0}},[e]);ae();const p=n==null?void 0:n.find(f=>f.type==="jira"&&f.isActive),[m,x]=$.useState(!1),[,h]=Ne(),{entityId:i}=ue(),o=new URLSearchParams(window.location.search).get("executionId"),u=$.useRef(null),w=()=>{var f;return(f=u.current)==null?void 0:f.scrollIntoView({behavior:"smooth",block:"start"})},R=(()=>{const{dateTime:f,tz:F}=Y(e.lastExecutionDate);return`${f}, ${F}`})(),{total:T,successful:g,failed:b,skipped:S,successRate:k}=d,y=f=>T?f/T*100:0,L=k>=80?"text-green-600":k>=60?"text-yellow-600":"text-red-600",E="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-sm font-medium transition-colors";return t.jsxs("div",{children:[t.jsxs("div",{className:"border border-gray-200 bg-background rounded-lg px-4 py-3 md:px-6 animate-fade-in mt-3",children:[t.jsxs("div",{className:"flex justify-between items-start gap-4",children:[t.jsxs("div",{className:"min-w-0",children:[t.jsx("h1",{className:"text-lg md:text-2xl font-bold text-gray-900 break-words",children:e.name}),e.description&&t.jsx("p",{className:"text-sm text-gray-600 mt-0.5",children:e.description}),t.jsxs("div",{className:"mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs md:text-sm text-gray-600",children:[t.jsxs("span",{className:"flex items-center gap-1.5",title:"Execution date",children:[t.jsx(Te,{className:"w-4 h-4 text-blue-500"}),R]}),t.jsxs("span",{className:"flex items-center gap-1.5",title:"Duration",children:[t.jsx(K,{className:"w-4 h-4 text-green-500"}),le(Number((e==null?void 0:e.duration)||0))]}),t.jsxs("span",{className:"flex items-center gap-1.5",title:"Executed by",children:[t.jsx(Se,{className:"w-4 h-4 text-purple-500"}),e.executedBy||"—"]}),t.jsxs("span",{className:"flex items-center gap-1.5",title:"Environment",children:[t.jsx(Ce,{className:"w-4 h-4 text-orange-500"}),(e==null?void 0:e.environment)||"No Environment"]})]})]}),t.jsx("img",{src:$e,alt:"Optraflow logo",className:"max-h-[40px] w-auto object-contain flex-shrink-0"})]}),t.jsxs("div",{className:"flex flex-wrap items-center gap-2 mt-3",children:[t.jsxs(se,{children:[t.jsx(Bt,{reportData:e}),t.jsx(Dt,{reportData:e}),t.jsxs(P,{children:[t.jsx(U,{asChild:!0,children:t.jsx("button",{onClick:()=>Ie(i,o||""),className:"p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors",children:t.jsx(Re,{className:"w-5 h-5"})})}),t.jsx(O,{children:"Share Report"})]}),r?t.jsx("div",{className:"p-2",children:t.jsx("div",{className:"w-6 h-6 rounded bg-gray-200 animate-pulse"})}):t.jsxs(P,{children:[t.jsx(U,{asChild:!0,children:t.jsxs("button",{onClick:()=>{p?x(!0):h("/settings/account?tab=external-tools")},className:`p-2 rounded-lg transition-colors relative ${p?"hover:bg-blue-50 cursor-pointer":"opacity-40 cursor-not-allowed grayscale"}`,"aria-label":p?"Create Jira issue":"Connect Jira to enable",children:[t.jsx(Me,{}),p&&t.jsx("span",{className:"absolute top-1 right-1 w-2 h-2 bg-green-500 rounded-full ring-1 ring-white"})]})}),t.jsx(O,{side:"bottom",children:p?"Create Jira issue":t.jsxs("span",{className:"flex items-center gap-1.5",children:[t.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-gray-400"}),"Jira not connected — click to configure"]})})]})]}),t.jsx(Ue,{openJiraModal:m,setOpenJiraModal:()=>x(!1),testSuiteData:e})]})]}),t.jsx("div",{className:"border border-gray-200 bg-background rounded-lg px-4 py-3 md:px-6 mt-3 animate-fade-in",children:t.jsxs("div",{className:"flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-6",children:[t.jsxs("div",{className:"flex min-w-[220px] flex-col gap-1.5",children:[t.jsxs("span",{className:"flex items-baseline gap-2",children:[t.jsxs("span",{className:`text-2xl font-bold ${L}`,children:[k,"%"]}),t.jsxs("span",{className:"text-sm text-gray-500",children:["success · ",T," request",T===1?"":"s"]})]}),t.jsxs("span",{className:"flex h-2 w-full overflow-hidden rounded-full bg-gray-200",children:[t.jsx("span",{className:"bg-green-500",style:{width:`${y(g)}%`}}),t.jsx("span",{className:"bg-red-500",style:{width:`${y(b)}%`}}),t.jsx("span",{className:"bg-yellow-400",style:{width:`${y(S)}%`}})]})]}),t.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[t.jsxs("button",{type:"button",onClick:w,title:"Go to the execution flow",className:`${E} ${b>0?"border-red-200 bg-red-50 text-red-700 hover:bg-red-100":"border-gray-200 text-gray-500 hover:bg-gray-50"}`,children:[t.jsx(Ee,{className:"h-4 w-4"}),b," Failed"]}),t.jsxs("button",{type:"button",onClick:w,title:"Go to the execution flow",className:`${E} border-green-200 bg-green-50 text-green-700 hover:bg-green-100`,children:[t.jsx(Ae,{className:"h-4 w-4"}),g," Successful"]}),S>0&&t.jsxs("button",{type:"button",onClick:w,title:"Go to the execution flow",className:`${E} border-yellow-200 bg-yellow-50 text-yellow-700 hover:bg-yellow-100`,children:[t.jsx(ze,{className:"h-4 w-4"}),S," Skipped"]}),l.hasData&&t.jsxs("span",{className:"inline-flex items-center gap-1.5 px-1 text-sm text-gray-500",children:[t.jsx(K,{className:"h-4 w-4"}),le(l.avg)," avg",t.jsx("span",{className:"text-gray-300",children:"·"}),le(l.p95)," p95"]})]})]})}),t.jsx("div",{ref:u,className:"scroll-mt-3",children:t.jsxs(q.Suspense,{fallback:t.jsx(Oe,{}),children:[t.jsx(Wt,{steps:s}),t.jsx("div",{className:"bg-[#FAFAFA]",children:t.jsx(Kt,{globalVariables:a,extractedVariables:c,steps:e.requestExecutions})})]})})]})},ks=()=>{const{type:e,entityId:n}=ue(),r=Qt(),s=r.get("env")||"Unknown",a=r.get("started"),c=r.get("executionId"),{currentWorkspace:d}=ae(),l=$.useRef(null),p=d==null?void 0:d.id,m=!!(n&&e&&c),{data:x,isPending:h,isError:i,refetch:o}=Ge({queryKey:["execution-report",n,e,c,p],queryFn:()=>e==="test_suite"?ce.getTestSuiteReport(n,c,p):ce.getRequestChainReport(n,c,p),enabled:m&&!!p,retry:1}),u=m&&h,[w,R]=$.useState([]),[T,g]=$.useState(null),[b,S]=$.useState(!0);return $.useEffect(()=>{p&&(S(!0),Fe(p).then(k=>R(k)).catch(k=>g(k.message)).finally(()=>S(!1)))},[p]),$.useEffect(()=>{typeof window>"u"||e==="test_suite"&&(x!=null&&x.data)&&(window.__REPORT_DATA__=x.data)},[e,x]),t.jsxs("div",{className:"mx-auto p-1 sm:p-1",ref:l,children:[t.jsx("header",{className:"border border-gray-200 bg-background rounded-lg px-4 py-2.5 md:px-6 animate-fade-in",children:t.jsx("div",{className:"flex items-center justify-between",children:t.jsx("div",{children:t.jsx("h2",{className:"text-base md:text-lg font-semibold text-foreground",children:e==="test_suite"?"Test Suite Report":"Request Chain Report"})})})}),u?t.jsx(We,{message:"Loading report..."}):i?t.jsxs("div",{className:"text-center py-12",children:[t.jsx("p",{className:"text-gray-700 font-medium mb-2",children:"Couldn't load this report"}),t.jsx("button",{onClick:()=>o(),className:"px-4 py-2 border border-gray-300 rounded-lg",children:"Try again"})]}):x!=null&&x.data?e==="test_suite"?t.jsx(ns,{data:x.data,integrations:w,integrationsLoading:b}):t.jsx(is,{data:x.data,environment:s,startedQS:a,integrations:w,integrationsLoading:b}):t.jsx("div",{className:"text-center py-8",children:t.jsx("p",{className:"text-gray-500",children:"No report data available"})})]})};export{ks as default};

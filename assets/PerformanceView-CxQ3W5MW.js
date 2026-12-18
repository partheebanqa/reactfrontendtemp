const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/pdf-utils-B-ZZEIYu.js","assets/vendor-DUt92hyM.js","assets/vendor-Bm9pc7OI.css"])))=>i.map(i=>d[i]);
import{r as p,j as e,a as kt}from"./vendor-DUt92hyM.js";import{r as Qe,w as Nt,T as se,l as oe,m as ne,v as Ct}from"./index-BUxf7YiC.js";import{B as Ce}from"./button-DEu2jfc9.js";import{useCollectionStore as At,collectionActions as J}from"./collectionStore-BygBaqcB.js";import{A as Ye,b as Ze,c as Je,d as Xe,e as et,f as tt,g as rt,h as at}from"./alert-dialog-DaB5mYYD.js";import{b as St,d as st,a as Ae}from"./tanstack-BSUVGi02.js";import{d as $t,g as Pt,h as Rt,i as Dt,u as Ne}from"./executeRequest.service-BHWzsPIR.js";import{_ as pe}from"./pdf-utils-B-ZZEIYu.js";import{k as he,a_ as Tt,ag as Et,bh as Lt,aY as Wt,aZ as zt,Z as ue,T as ot,j as K,i as Q,b0 as Me,a0 as Ft,C as _t,bz as qe,ap as It,X as He,o as Mt,L as me,e as Oe,b3 as Be,q as Ue,bk as qt,aI as Ht,bA as Ot}from"./icons-DT8-bHmv.js";import{u as Bt,a as Ut}from"./useCollection-uG2KDZqO.js";import"./radix-ui-cH73mdy_.js";import"./router-CSMLMebU.js";import"./useWorkspace-C8j9Bx5t.js";import"./assertion-utils-D2srYfrv.js";import"./collection.service-CtfMXFB8.js";const ie={all:["performanceAnalyzer"],history:t=>[...ie.all,"history",t],report:t=>[...ie.all,"report",t]},Gt=(t,a=1,l=10,c=!0)=>St({queryKey:ie.history(t),queryFn:()=>Dt(t,a,l),enabled:c&&!!t,staleTime:3e4,refetchOnWindowFocus:!1}),Vt=()=>{const t=st();return Ae({mutationFn:Pt,onSuccess:(a,l)=>{t.invalidateQueries({queryKey:ie.history(l.requestId)})}})},Kt=()=>Ae({mutationFn:({analyserId:t,signal:a})=>Rt(t,a)}),Qt=()=>Ae({mutationFn:({analyserId:t,signal:a})=>$t(t,a)}),Yt=(t,a,l,c)=>{const m=st(),o=Vt(),i=Kt();return{executeAnalysis:async(g,A)=>{try{const x=A||["keep_alive","compression","caching","response_time","connection_pooling","batch_capability","pagination_support","request_lifecycle"],{analyserId:d}=await o.mutateAsync({requestId:t,workspaceId:a,environmentId:l,preRequestId:c,enabledChecks:x}),v=await i.mutateAsync({analyserId:d,signal:g});return m.invalidateQueries({queryKey:ie.history(t)}),v}catch(x){throw x}},isStarting:o.isPending,isPolling:i.isPending,isLoading:o.isPending||i.isPending,error:o.error||i.error}},M=t=>t.notApplicable?"na":t.passed?t.countedInScore===!1||t.notApplicable===void 0&&t.score===0?"na":"passed":"failed",le=t=>t.results.some(a=>typeof a.effectiveWeightPct=="number"),T=t=>t.countedInScore??M(t)!=="na",b=t=>String(Math.round((t??0)*100)/100),nt=(t,a)=>a||t<0?b(t).replace("-","−"):`+${b(t)}`,Se=t=>{const a={all:t.results.length,passed:0,failed:0,na:0};return t.results.forEach(l=>{a[M(l)]+=1}),a},$e=t=>{const a=t.results.filter(l=>M(l)!=="na");return{excellent:a.filter(l=>l.score>=90).length,good:a.filter(l=>l.score>=70&&l.score<90).length,needsWork:a.filter(l=>l.score>=50&&l.score<70).length,critical:a.filter(l=>l.score<50).length}},Pe=(t,a=5)=>{const l=le(t),c=t.results.filter(o=>M(o)!=="na");return(l?c.filter(o=>!o.passed||(o.pointsLost??0)>0).sort((o,i)=>(i.pointsLost??0)-(o.pointsLost??0)):c.filter(o=>!o.passed||o.score<70).sort((o,i)=>o.score-i.score)).slice(0,a).map((o,i)=>{var s;return{priority:i+1,check:o.name,text:((s=o.suggestions)==null?void 0:s[0])||o.scoreReason||o.details,pointsLost:l?o.pointsLost??0:void 0}})},Re=t=>[...t.results.filter(T).sort((a,l)=>(l.effectiveWeightPct??0)-(a.effectiveWeightPct??0)),...t.results.filter(a=>!T(a))],it=t=>{var a;return((a=t.scoreBreakdown)==null?void 0:a.exactScore)??t.results.filter(T).reduce((l,c)=>l+(c.contribution??0),0)},lt=t=>{const a=t.results.filter(c=>!T(c)&&(c.weight??0)>0);return!le(t)||a.length===0?null:`${a.map(c=>`${c.name} (${c.weight}%)`).join(" and ")} ${a.length===1?"was":"were"} not scored for this request, so the remaining weights are scaled up to total 100%.`},dt=t=>M(t)==="na"?"N/A":"Not scored",De=t=>new Date(t.completedAt).getTime()-new Date(t.startedAt).getTime(),y=t=>String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),Ge=900,ge=8,Zt=(t,a,l)=>{const c=[0];let m=0;for(;a-m>l;){const o=m+l,i=t.map(s=>s.top).filter(s=>s>m&&s<=o&&!t.some(g=>g.top<s&&g.bottom>s));m=i.length>0?Math.max(...i):o,c.push(m)}return c.push(a),c};async function Jt(t,a,l){const[{default:c},{default:m}]=await Promise.all([pe(()=>import("./pdf-utils-B-ZZEIYu.js").then(s=>s.h),__vite__mapDeps([0,1,2])),pe(()=>import("./pdf-utils-B-ZZEIYu.js").then(s=>s.j),__vite__mapDeps([0,1,2]))]),o=document.createElement("iframe");o.setAttribute("aria-hidden","true"),o.style.cssText=`position:fixed;left:-10000px;top:0;width:${Ge}px;height:1200px;border:0;`,document.body.appendChild(o);const i=document.createElement("style");i.textContent='body > div > img[width="1"][height="1"]{display:inline!important}',document.head.appendChild(i);try{const s=o.contentDocument;if(!s)throw new Error("Could not create the PDF document");s.open(),s.write(ct(t,a)),s.close(),s.body.classList.add("pdf");const g=s.querySelector(".container");if(!g)throw new Error("Report content not found");o.style.height=`${g.scrollHeight}px`;let A=[],x={width:0,height:0};const d=await c(g,{scale:2,useCORS:!0,logging:!1,backgroundColor:"#ffffff",windowWidth:Ge,onclone:(D,L)=>{const P=L.getBoundingClientRect();x={width:P.width,height:P.height},A=Array.from(L.querySelectorAll("[data-block]")).map(N=>{const R=N.getBoundingClientRect(),q="keepWithNext"in N.dataset?40:0;return{top:R.top-P.top,bottom:R.bottom-P.top+q}})}}),v=new m({orientation:"portrait",unit:"mm",format:"a4"}),z=v.internal.pageSize.getWidth()-ge*2,S=v.internal.pageSize.getHeight()-ge*2,$=z/x.width,k=d.width/x.width,E=Zt(A,x.height,Math.floor(S/$));for(let D=0;D<E.length-1;D+=1){const L=Math.round(E[D]*k),P=Math.min(Math.round(E[D+1]*k)-L,d.height-L),N=document.createElement("canvas");N.width=d.width,N.height=P;const R=N.getContext("2d");if(!R)throw new Error("Canvas is not supported");R.drawImage(d,0,L,d.width,P,0,0,d.width,P),D>0&&v.addPage(),v.addImage(N.toDataURL("image/jpeg",.95),"JPEG",ge,ge,z,P/k*$)}v.save(l)}catch(s){throw console.error("Error generating PDF:",s),new Error("Failed to generate PDF")}finally{document.body.removeChild(o),document.head.removeChild(i)}}const ct=(t,a)=>{const l=le(t),c=$e(t),m=Pe(t),o=Se(t),i=it(t),s=lt(t),g=d=>d>=80?"#22c55e":d>=60?"#eab308":"#ef4444",x=(d=>d.startsWith("A")?{bg:"#dcfce7",text:"#15803d"}:d.startsWith("B")?{bg:"#fef3c7",text:"#a16207"}:d.startsWith("C")?{bg:"#fed7aa",text:"#c2410c"}:{bg:"#fee2e2",text:"#dc2626"})(t.grade);return`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Performance Report - ${y(a.name)}</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      line-height: 1.6;
      color: #1f2937;
      background: #f9fafb;
      padding: 20px;
    }
    
    .container {
      max-width: 1000px;
      margin: 0 auto;
      background: white;
      border-radius: 12px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
      overflow: hidden;
    }
    
    .header {
      background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
      color: white;
      padding: 30px;
    }
    
    .header h1 {
      font-size: 28px;
      margin-bottom: 10px;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    
    .header-info {
      font-size: 14px;
      opacity: 0.95;
      margin-top: 8px;
    }
    
    .header-meta {
      display: flex;
      gap: 20px;
      margin-top: 15px;
      font-size: 13px;
      opacity: 0.9;
    }
    
    .content {
      padding: 30px;
    }
    
    .top-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
    }
    
    .section {
      margin-top: 30px;
    }
    
    .score-card {
      background: white;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
      padding: 20px;
      text-align: center;
    }
    
    .score-circle {
      width: 140px;
      height: 140px;
      margin: 0 auto 15px;
      position: relative;
    }
    
    .score-value {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      font-size: 36px;
      font-weight: bold;
      color: ${g(t.overallScore)};
    }
    
    .score-label {
      font-size: 12px;
      color: #6b7280;
    }
    
    .grade-badge {
      display: inline-block;
      background: ${x.bg};
      color: ${x.text};
      padding: 6px 16px;
      border-radius: 20px;
      font-weight: 600;
      font-size: 14px;
    }
    
    .overview-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;
      text-align: left;
    }
    
    .note {
      font-size: 12px;
      color: #6b7280;
      margin-top: 10px;
    }
    
    .breakdown-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 13px;
      font-variant-numeric: tabular-nums;
    }
    
    .breakdown-table th,
    .breakdown-table td {
      padding: 8px 10px;
      border-bottom: 1px solid #e5e7eb;
      text-align: right;
      white-space: nowrap;
    }
    
    .breakdown-table th:first-child,
    .breakdown-table td:first-child {
      text-align: left;
      white-space: normal;
      padding-left: 0;
    }
    
    .breakdown-table th {
      font-weight: 500;
      color: #6b7280;
    }
    
    .breakdown-table tr.excluded td {
      color: #6b7280;
    }
    
    .breakdown-table tfoot td {
      font-weight: 700;
      border-bottom: none;
    }
    
    .overview-item {
      padding: 15px;
      border-radius: 8px;
      border: 1px solid;
    }
    
    .overview-item.excellent {
      background: #dcfce7;
      border-color: #22c55e;
    }
    
    .overview-item.good {
      background: #fef3c7;
      border-color: #eab308;
    }
    
    .overview-item.needs-work {
      background: #fed7aa;
      border-color: #fb923c;
    }
    
    .overview-item.critical {
      background: #fee2e2;
      border-color: #ef4444;
    }
    
    .overview-value {
      font-size: 24px;
      font-weight: bold;
    }
    
    .overview-item.excellent .overview-value { color: #15803d; }
    .overview-item.good .overview-value { color: #a16207; }
    .overview-item.needs-work .overview-value { color: #c2410c; }
    .overview-item.critical .overview-value { color: #dc2626; }
    
    .overview-label {
      font-size: 12px;
      margin-top: 2px;
    }
    
    .overview-item.excellent .overview-label { color: #15803d; }
    .overview-item.good .overview-label { color: #a16207; }
    .overview-item.needs-work .overview-label { color: #c2410c; }
    .overview-item.critical .overview-label { color: #dc2626; }
    
    .priorities-card {
      background: #fef3c7;
      border: 1px solid #eab308;
      border-radius: 8px;
      padding: 20px;
      margin-top: 30px;
    }
    
    .priorities-header {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 15px;
      font-weight: 600;
      color: #1f2937;
    }
    
    .priority-item {
      display: flex;
      gap: 10px;
      margin-bottom: 12px;
      font-size: 13px;
      color: #374151;
    }
    
    .priority-body {
      flex: 1;
    }
    
    .priority-title {
      display: flex;
      justify-content: space-between;
      gap: 10px;
      font-weight: 600;
      color: #1f2937;
    }
    
    .priority-number {
      flex-shrink: 0;
      width: 20px;
      height: 20px;
      background: #eab308;
      color: white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      font-size: 11px;
    }
    
    .section-title {
      font-size: 18px;
      font-weight: 600;
      margin-bottom: 15px;
      color: #1f2937;
    }
    
    .checks-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    
    .check-item {
      border: 1px solid #e5e7eb;
      border-left-width: 4px;
      border-radius: 6px;
      padding: 15px;
      background: white;
    }
    
    .check-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 8px;
    }
    
    .check-name {
      font-weight: 600;
      font-size: 14px;
      color: #1f2937;
    }
    
    .check-score {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    
    .score-bar {
      width: 80px;
      height: 6px;
      background: #e5e7eb;
      border-radius: 3px;
      overflow: hidden;
    }
    
    .score-bar-fill {
      height: 100%;
      transition: width 0.3s ease;
    }
    
    .score-number {
      font-weight: bold;
      font-size: 12px;
    }
    
    .check-details {
      font-size: 13px;
      color: #6b7280;
    }
    
    .check-weight {
      font-size: 12px;
      font-weight: 600;
      color: #374151;
      margin-top: 6px;
    }
    
    .factors {
      margin-top: 10px;
      font-size: 12px;
      color: #6b7280;
      font-variant-numeric: tabular-nums;
    }
    
    .factor {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      padding: 2px 0;
    }
    
    .factor.total {
      border-top: 1px solid #e5e7eb;
      margin-top: 4px;
      padding-top: 5px;
      font-weight: 600;
      color: #1f2937;
    }
    
    .suggestions {
      background: #f9fafb;
      border-top: 1px solid #e5e7eb;
      margin: 10px -15px -15px;
      padding: 12px 15px;
    }
    
    .suggestions-title {
      font-weight: 600;
      font-size: 12px;
      color: #374151;
      margin-bottom: 8px;
    }
    
    .suggestion-item {
      font-size: 12px;
      color: #6b7280;
      margin-bottom: 6px;
      padding-left: 15px;
      position: relative;
    }
    
    .suggestion-item::before {
      content: '•';
      color: #3b82f6;
      position: absolute;
      left: 0;
    }
    
    .footer {
      background: #f9fafb;
      border-top: 1px solid #e5e7eb;
      padding: 20px 30px;
      font-size: 13px;
      color: #6b7280;
      text-align: center;
    }
    
    .metadata-table {
      width: 100%;
      margin-top: 20px;
    }
    
    .metadata-table td {
      padding: 8px;
      border-bottom: 1px solid #e5e7eb;
      font-size: 13px;
    }
    
    .metadata-table td:first-child {
      color: #6b7280;
      width: 120px;
    }
    
    .metadata-table td:last-child {
      font-family: monospace;
      color: #1f2937;
    }
    
    @media (max-width: 640px) {
      .top-row {
        grid-template-columns: 1fr;
      }
    }
    
    body.pdf {
      background: white;
      padding: 0;
    }
    
    body.pdf * {
      font-variant-numeric: normal !important;
    }
    
    body.pdf .container {
      box-shadow: none;
      border-radius: 0;
    }
    
    @media print {
      body {
        background: white;
        padding: 0;
      }
      
      .container {
        box-shadow: none;
      }
      
      [data-block] {
        break-inside: avoid;
      }
      
      [data-keep-with-next] {
        break-after: avoid;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header" data-block>
      <h1>
        ⚡ Performance Analysis Report
      </h1>
      <div class="header-info">
        <strong>${y(a.method)}</strong> ${y(a.url)}
      </div>
      <div class="header-meta">
        <span>📊 Request: ${y(a.name)}</span>
        <span>⏱️ Duration: ${De(t)}ms</span>
        <span>✅ Completed: ${new Date(t.completedAt).toLocaleString()}</span>
      </div>
    </div>
    
    <div class="content">
      <div class="top-row" data-block>
        <div class="score-card">
          <h3 class="section-title">Overall Score</h3>
          <div class="score-circle">
            <svg width="140" height="140" viewBox="0 0 140 140">
              <circle cx="70" cy="70" r="60" fill="none" stroke="#e5e7eb" stroke-width="12"/>
              <circle cx="70" cy="70" r="60" fill="none" 
                stroke="${g(t.overallScore)}" 
                stroke-width="12" 
                stroke-dasharray="${t.overallScore/100*377} 377"
                stroke-linecap="round"
                transform="rotate(-90 70 70)"
              />
            </svg>
            <div class="score-value">${t.overallScore}</div>
          </div>
          <div class="score-label">out of 100</div>
          <div style="margin-top: 15px;">
            <span class="grade-badge">${y(t.grade)}</span>
          </div>
        </div>
        
        <div class="score-card">
          <h3 class="section-title">Performance Overview</h3>
          <div class="overview-grid">
            <div class="overview-item excellent">
              <div class="overview-value">${c.excellent}</div>
              <div class="overview-label">Excellent</div>
            </div>
            <div class="overview-item good">
              <div class="overview-value">${c.good}</div>
              <div class="overview-label">Good</div>
            </div>
            <div class="overview-item needs-work">
              <div class="overview-value">${c.needsWork}</div>
              <div class="overview-label">Needs Work</div>
            </div>
            <div class="overview-item critical">
              <div class="overview-value">${c.critical}</div>
              <div class="overview-label">Critical</div>
            </div>
          </div>
          ${o.na>0?`<p class="note">${o.na} not applicable to this request, not scored</p>`:""}
        </div>
      </div>
      
      ${l?`
      <div class="section" data-block>
        <h3 class="section-title">Score breakdown</h3>
        <p class="note" style="margin: 0 0 10px;">Each metric is scored out of 100, then multiplied by its weight. The points add up to the overall score.</p>
        <table class="breakdown-table">
          <thead>
            <tr><th>Metric</th><th>Score</th><th>Weight</th><th>Points</th></tr>
          </thead>
          <tbody>
            ${Re(t).map(d=>T(d)?`
            <tr>
              <td>${y(d.name)}</td>
              <td>${d.score}</td>
              <td>${b(d.effectiveWeightPct)}%</td>
              <td>${b(d.contribution)}</td>
            </tr>`:`
            <tr class="excluded">
              <td>${y(d.name)}</td>
              <td>${dt(d)}</td>
              <td>–</td>
              <td>–</td>
            </tr>`).join("")}
          </tbody>
          <tfoot>
            <tr>
              <td>Overall score</td>
              <td></td>
              <td>100%</td>
              <td>${b(i)}${i!==t.overallScore?` ≈ ${t.overallScore}`:""}</td>
            </tr>
          </tfoot>
        </table>
        ${s?`<p class="note">${y(s)}</p>`:""}
      </div>
      `:""}
      
      ${m.length>0?`
      <div class="priorities-card" data-block>
        <div class="priorities-header">
          ⚠️ ${l?"Where points were lost":"Top Priorities"}
        </div>
        ${m.map(d=>`
        <div class="priority-item">
          <div class="priority-number">${d.priority}</div>
          <div class="priority-body">
            <div class="priority-title">
              <span>${y(d.check)}</span>
              ${d.pointsLost!==void 0?`<span>−${b(d.pointsLost)} pts</span>`:""}
            </div>
            <div>${y(d.text)}</div>
          </div>
        </div>
        `).join("")}
      </div>
      `:""}
      
      <div class="section">
        <h3 class="section-title" data-block data-keep-with-next>Detailed Results (${t.results.length})</h3>
        <div class="checks-list">
          ${t.results.map(d=>{const v=M(d)==="na",z=v?"#9ca3af":g(d.score),S=d.scoreFactors??[],$=d.suggestions??[];return`
          <div class="check-item" data-block style="border-left-color: ${z};">
            <div class="check-header">
              <div class="check-name">${y(d.name)}</div>
              <div class="check-score">
                ${v?'<span class="score-number" style="color: #6b7280;">N/A</span>':`
                <div class="score-bar">
                  <div class="score-bar-fill" style="width: ${d.score}%; background: ${z};"></div>
                </div>
                <span class="score-number" style="color: ${z};">${d.score}</span>`}
              </div>
            </div>
            <div class="check-details">${y(d.details)}</div>
            ${l?`<div class="check-weight">${T(d)?`Weight ${b(d.effectiveWeightPct)}% · ${b(d.contribution)} of ${b(d.effectiveWeightPct)} points`:"Not counted in the overall score"}</div>`:""}
            ${T(d)&&S.length>0?`
            <div class="factors">
              ${S.map((k,E)=>`
              <div class="factor">
                <span>${y(k.factor)}${k.observed?` (${y(k.observed)})`:""}</span>
                <span>${nt(k.points,E===0)}</span>
              </div>`).join("")}
              <div class="factor total">
                <span>Score ${d.score} × ${b(d.effectiveWeightPct)}% weight</span>
                <span>${b(d.contribution)} points</span>
              </div>
            </div>
            `:""}
            ${$.length>0?`
            <div class="suggestions">
              <div class="suggestions-title">Suggestions:</div>
              ${$.map(k=>`<div class="suggestion-item">${y(k)}</div>`).join("")}
            </div>
            `:""}
          </div>
          `}).join("")}
        </div>
      </div>
      
      <table class="metadata-table" data-block>
        <tr>
          <td>Analysis ID:</td>
          <td>${y(t.analyserId)}</td>
        </tr>
        <tr>
          <td>Request ID:</td>
          <td>${y(t.requestId)}</td>
        </tr>
        <tr>
          <td>Status:</td>
          <td style="color: #22c55e; font-weight: 600;">${y(t.status.charAt(0).toUpperCase()+t.status.slice(1))}</td>
        </tr>
        <tr>
          <td>Started At:</td>
          <td>${new Date(t.startedAt).toLocaleString()}</td>
        </tr>
        <tr>
          <td>Completed At:</td>
          <td>${new Date(t.completedAt).toLocaleString()}</td>
        </tr>
      </table>
    </div>
    
    <div class="footer" data-block>
      <p>Performance Analysis Report generated on ${new Date().toLocaleString()}</p>
      <p style="margin-top: 5px;">Analyzed ${t.results.length} performance checks • Overall Score: ${t.overallScore}/100 (${y(t.grade)})</p>
    </div>
  </div>
</body>
</html>
`};function Xt(t,a,l){const c=ct(t,a),m=new Blob([c],{type:"text/html"}),o=URL.createObjectURL(m),i=document.createElement("a");i.href=o,i.download=l,document.body.appendChild(i),i.click(),document.body.removeChild(i),URL.revokeObjectURL(o)}const er=()=>{pe(()=>import("./pdf-utils-B-ZZEIYu.js").then(t=>t.h),__vite__mapDeps([0,1,2])),pe(()=>import("./pdf-utils-B-ZZEIYu.js").then(t=>t.j),__vite__mapDeps([0,1,2]))};async function tr(t,a){const l=$e(t),c=Se(t),m=Pe(t,3).map(s=>`• ${s.check}${s.pointsLost!==void 0?` (−${b(s.pointsLost)} pts)`:""}: ${s.text}`).join(`
`),o=le(t)?Re(t).filter(T).map(s=>`• ${s.name}: ${s.score}/100 × ${b(s.effectiveWeightPct)}% = ${b(s.contribution)}`).join(`
`):"",i=`
🚀 Performance Analysis Report

📊 Endpoint: ${a.method} ${a.url}
⭐ Overall Score: ${t.overallScore}/100 (${t.grade})

📈 Performance Overview:
✅ Excellent: ${l.excellent}
👍 Good: ${l.good}
⚠️ Needs Work: ${l.needsWork}
🔴 Critical: ${l.critical}

${o?`⚖️ Score Breakdown (score × weight = points):
${o}

`:""}${m?`🔍 Where Points Were Lost:
${m}
`:""}
⏱️ Analysis Duration: ${De(t)}ms
📅 Completed: ${new Date(t.completedAt).toLocaleString()}

Total Checks: ${t.results.length}
Passed: ${c.passed}
Failed: ${c.failed}
Not applicable: ${c.na}
  `.trim();if(navigator.share)try{return await navigator.share({title:`Performance Report - ${a.name}`,text:i}),{method:"shared"}}catch(s){if(s.name==="AbortError")return{method:"cancelled"}}try{return await navigator.clipboard.writeText(i),{method:"clipboard"}}catch{const g=document.createElement("textarea");g.value=i,g.style.position="fixed",g.style.left="-999999px",document.body.appendChild(g),g.select();try{return document.execCommand("copy"),document.body.removeChild(g),{method:"execCommand"}}catch{throw document.body.removeChild(g),new Error("Failed to copy to clipboard")}}}function rr({result:t,request:a,onClose:l,onRescan:c}){const[m,o]=p.useState("detailed"),[i,s]=p.useState("all"),[g,A]=p.useState(new Set),[x,d]=p.useState(!1),v=p.useRef(null),z=p.useRef(!1),{toast:S}=Qe();p.useEffect(()=>{if(!x)return;const r=G=>{G.key==="Escape"&&(document.querySelector('[role="alertdialog"]')||d(!1))},F=document.body.style.overflow;return document.body.style.overflow="hidden",document.addEventListener("keydown",r,!0),()=>{document.body.style.overflow=F,document.removeEventListener("keydown",r,!0)}},[x]),p.useEffect(()=>{var r;z.current!==x&&((r=v.current)==null||r.focus({preventScroll:!0}),z.current=x)},[x]);const $=r=>{const F=new Set(g);F.has(r)?F.delete(r):F.add(r),A(F)},k=r=>r>=80?"text-green-600":r>=60?"text-yellow-600":"text-red-600",E=r=>r.startsWith("A")?"bg-green-100 text-green-700":r.startsWith("B")?"bg-yellow-100 text-yellow-700":r.startsWith("C")?"bg-orange-100 text-orange-700":"bg-red-100 text-red-700",D=r=>M(r)==="na"?e.jsx(qe,{className:"w-5 h-5 flex-shrink-0 text-gray-400"}):r.passed&&r.score>=80?e.jsx(K,{className:"w-5 h-5 flex-shrink-0 text-green-500"}):r.score>=60?e.jsx(Me,{className:"w-5 h-5 flex-shrink-0 text-yellow-500"}):e.jsx(Q,{className:"w-5 h-5 flex-shrink-0 text-red-500"}),L=r=>M(r)==="na"?"border-l-gray-300 dark:border-l-gray-600":r.passed&&r.score>=80?"border-l-green-500":r.score>=60?"border-l-yellow-500":"border-l-red-500",P=r=>r>=80?"bg-green-500":r>=60?"bg-yellow-500":"bg-red-500",N=le(t),R=$e(t),q=Pe(t),j=Se(t),de=Re(t),U=it(t),X=lt(t),ee=t.results.filter(r=>i==="all"||M(r)===i),be=async()=>{try{const r=await tr(t,a);if(r.method==="cancelled")return;r.method==="shared"?S({title:"Shared Successfully",description:"Performance report shared"}):(r.method==="clipboard"||r.method==="execCommand")&&S({title:"Copied to Clipboard",description:"Performance report copied - you can now paste it anywhere"})}catch(r){console.error("Share error:",r),S({title:"Share Failed",description:"Failed to share performance report",variant:"destructive"})}},Y=async()=>{try{await Jt(t,a,`${a.name}_performance_report.pdf`),S({title:"PDF Downloaded",description:"Performance report downloaded as PDF"})}catch(r){console.error("PDF download error:",r),S({title:"Download Failed",description:"Failed to download PDF",variant:"destructive"})}},te=()=>{try{Xt(t,a,`${a.name}_performance_report.html`),S({title:"HTML Downloaded",description:"Performance report downloaded as HTML"})}catch(r){console.error("HTML download error:",r),S({title:"Download Failed",description:"Failed to download HTML",variant:"destructive"})}},re=e.jsx("div",{ref:v,tabIndex:-1,className:x?"fixed inset-0 z-50 overflow-y-auto bg-white dark:bg-gray-900 outline-none":"w-full bg-white dark:bg-gray-900 outline-none",...x&&{role:"dialog","aria-modal":!0,"aria-label":`Performance report for ${a.name}`},children:e.jsxs("div",{id:"performance-report-content",children:[e.jsx("div",{className:`bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 p-4 ${x?"sticky top-0 z-10":""}`,children:e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[x&&e.jsxs("div",{className:"text-sm font-semibold text-gray-900 dark:text-white",children:[a.method," ",a.name]}),e.jsxs("div",{className:"flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400",children:[e.jsx(he,{className:"w-4 h-4 flex-shrink-0"}),e.jsxs("span",{children:["Duration: ",De(t),"ms"]})]}),e.jsxs("div",{className:"text-sm text-gray-600 dark:text-gray-400 hidden sm:block",children:[e.jsx("span",{className:"font-medium",children:"Completed:"})," ",new Date(t.completedAt).toLocaleString()]})]}),e.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[e.jsxs("div",{className:"flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-1",children:[e.jsx("button",{onClick:()=>o("summary"),className:`h-7 px-3 text-xs rounded-md font-medium transition-colors ${m==="summary"?"bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm":"text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"}`,children:"Score breakdown"}),e.jsx("button",{onClick:()=>o("detailed"),className:`h-7 px-3 text-xs rounded-md font-medium transition-colors ${m==="detailed"?"bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm":"text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"}`,children:"Detailed"})]}),e.jsx(Nt,{children:e.jsxs("div",{className:"flex items-center gap-1",children:[e.jsxs(se,{children:[e.jsx(oe,{asChild:!0,children:e.jsx("button",{onClick:te,"aria-label":"Download HTML",className:"p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors",children:e.jsx(Tt,{className:"w-4 h-4"})})}),e.jsx(ne,{children:"Download HTML"})]}),e.jsxs(se,{children:[e.jsx(oe,{asChild:!0,children:e.jsx("button",{onClick:Y,onMouseEnter:er,"aria-label":"Download PDF",className:"p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors",children:e.jsx(Et,{className:"w-4 h-4"})})}),e.jsx(ne,{children:"Download PDF"})]}),e.jsxs(se,{children:[e.jsx(oe,{asChild:!0,children:e.jsx("button",{onClick:be,"aria-label":"Share report",className:"p-2 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/30 rounded-lg transition-colors",children:e.jsx(Lt,{className:"w-4 h-4"})})}),e.jsx(ne,{children:"Share Report"})]}),e.jsxs(se,{children:[e.jsx(oe,{asChild:!0,children:e.jsx("button",{onClick:()=>d(r=>!r),"aria-label":x?"Exit full screen":"View full screen",className:"p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors",children:x?e.jsx(Wt,{className:"w-4 h-4"}):e.jsx(zt,{className:"w-4 h-4"})})}),e.jsx(ne,{children:x?"Exit full screen (Esc)":"Full screen"})]}),e.jsxs(se,{children:[e.jsx(oe,{asChild:!0,children:e.jsxs("button",{onClick:c,className:"h-7 px-3 text-xs rounded-md font-medium transition-colors flex items-center gap-1 bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-700 dark:hover:bg-gray-100",children:[e.jsx(ue,{className:"w-3 h-3"}),"Rescan"]})}),e.jsx(ne,{children:"Run performance analysis again"})]})]})})]})]})}),e.jsx("div",{className:x?"p-4 sm:p-6 max-w-7xl mx-auto":"p-4",children:e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-4",children:[e.jsx("h3",{className:"text-base font-semibold text-gray-900 dark:text-white mb-4",children:"Overall Score"}),e.jsxs("div",{className:"flex flex-col items-center",children:[e.jsxs("div",{className:"relative w-32 h-32",children:[e.jsxs("svg",{className:"w-full h-full transform -rotate-90",children:[e.jsx("circle",{cx:"64",cy:"64",r:"56",fill:"none",stroke:"#e5e7eb",strokeWidth:"12"}),e.jsx("circle",{cx:"64",cy:"64",r:"56",fill:"none",stroke:t.overallScore>=80?"#22c55e":t.overallScore>=60?"#eab308":"#ef4444",strokeWidth:"12",strokeDasharray:`${t.overallScore/100*352} 352`,strokeLinecap:"round"})]}),e.jsxs("div",{className:"absolute inset-0 flex flex-col items-center justify-center",children:[e.jsx("div",{className:`text-3xl font-bold ${k(t.overallScore)}`,children:t.overallScore}),e.jsx("div",{className:"text-xs text-gray-500",children:"out of 100"})]})]}),e.jsx("div",{className:`mt-3 px-3 py-1 rounded-full text-sm ${E(t.grade)}`,children:e.jsx("span",{className:"font-semibold",children:t.grade})}),N&&m!=="summary"&&e.jsx("button",{onClick:()=>o("summary"),className:"mt-3 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline",children:"How is this calculated?"})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-4",children:[e.jsx("h3",{className:"text-sm font-semibold text-gray-900 dark:text-white mb-3",children:"Performance Overview"}),e.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-2",children:[e.jsx("div",{className:"text-xl font-bold text-green-600",children:R.excellent}),e.jsx("div",{className:"text-xs text-green-700 dark:text-green-400",children:"Excellent"})]}),e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-2",children:[e.jsx("div",{className:"text-xl font-bold text-yellow-600",children:R.good}),e.jsx("div",{className:"text-xs text-yellow-700 dark:text-yellow-400",children:"Good"})]}),e.jsxs("div",{className:"bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg p-2",children:[e.jsx("div",{className:"text-xl font-bold text-orange-600",children:R.needsWork}),e.jsx("div",{className:"text-xs text-orange-700 dark:text-orange-400",children:"Needs Work"})]}),e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-2",children:[e.jsx("div",{className:"text-xl font-bold text-red-600",children:R.critical}),e.jsx("div",{className:"text-xs text-red-700 dark:text-red-400",children:"Critical"})]})]}),j.na>0&&e.jsxs("p",{className:"mt-2 text-xs text-gray-500 dark:text-gray-400",children:[j.na," not applicable to this request, not scored"]})]}),q.length>0&&e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[e.jsx(ot,{className:"w-4 h-4 text-yellow-600"}),e.jsx("h3",{className:"text-sm font-semibold text-gray-900 dark:text-white",children:N?"Where points were lost":"Top Priorities"})]}),e.jsx("div",{className:"space-y-3",children:q.map(r=>e.jsxs("div",{className:"flex gap-2",children:[e.jsx("div",{className:"flex-shrink-0 w-5 h-5 rounded-full bg-yellow-600 text-white flex items-center justify-center text-xs font-bold",children:r.priority}),e.jsxs("div",{className:"flex-1 min-w-0 text-xs",children:[e.jsxs("div",{className:"flex justify-between gap-2 font-semibold text-gray-900 dark:text-white",children:[e.jsx("span",{children:r.check}),r.pointsLost!==void 0&&e.jsxs("span",{className:"whitespace-nowrap text-yellow-700 dark:text-yellow-400",children:["−",b(r.pointsLost)," pts"]})]}),e.jsx("p",{className:"mt-0.5 text-gray-700 dark:text-gray-300",children:r.text})]})]},r.priority))})]})]}),e.jsx("div",{className:"col-span-1 sm:col-span-2",children:e.jsxs("div",{className:"bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg",children:[e.jsx("div",{className:"border-b border-gray-200 dark:border-gray-800 p-3",children:e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsx("h3",{className:"text-sm font-semibold text-gray-900 dark:text-white",children:m==="detailed"?`Detailed Results (${ee.length})`:"Score breakdown"}),m==="detailed"&&e.jsxs("div",{className:"flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-1",children:[e.jsxs("button",{onClick:()=>s("all"),className:`h-7 px-3 text-xs rounded-md font-medium transition-colors ${i==="all"?"bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm":"text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"}`,children:["All (",j.all,")"]}),e.jsxs("button",{onClick:()=>s("passed"),className:`h-7 px-3 text-xs rounded-md font-medium transition-colors flex items-center gap-1 ${i==="passed"?"bg-white dark:bg-gray-700 text-green-600 dark:text-green-400 shadow-sm":"text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"}`,children:[e.jsx(K,{className:"w-3 h-3"}),"Passed (",j.passed,")"]}),e.jsxs("button",{onClick:()=>s("failed"),className:`h-7 px-3 text-xs rounded-md font-medium transition-colors flex items-center gap-1 ${i==="failed"?"bg-white dark:bg-gray-700 text-red-600 dark:text-red-400 shadow-sm":"text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"}`,children:[e.jsx(Q,{className:"w-3 h-3"}),"Failed (",j.failed,")"]}),j.na>0&&e.jsxs("button",{onClick:()=>s("na"),className:`h-7 px-3 text-xs rounded-md font-medium transition-colors flex items-center gap-1 ${i==="na"?"bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm":"text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"}`,children:[e.jsx(qe,{className:"w-3 h-3"}),"N/A (",j.na,")"]})]})]})}),e.jsxs("div",{className:x?"p-4":"p-4 max-h-[400px] sm:max-h-[600px] overflow-y-auto scrollbar-thin",children:[m==="summary"&&e.jsxs("div",{className:"space-y-6",children:[N?e.jsxs("div",{children:[e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400 mb-3",children:"Each metric is scored out of 100, then multiplied by its weight. The points add up to the overall score."}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-xs tabular-nums",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400",children:[e.jsx("th",{className:"py-2 pr-3 text-left font-medium",children:"Metric"}),e.jsx("th",{className:"py-2 px-3 text-right font-medium",children:"Score"}),e.jsx("th",{className:"py-2 px-3 text-right font-medium",children:"Weight"}),e.jsx("th",{className:"py-2 pl-3 text-right font-medium",children:"Points"})]})}),e.jsx("tbody",{children:de.map(r=>T(r)?e.jsxs("tr",{className:"border-b border-gray-100 dark:border-gray-800 text-gray-900 dark:text-white",children:[e.jsx("td",{className:"py-2 pr-3",children:r.name}),e.jsx("td",{className:`py-2 px-3 text-right font-semibold ${k(r.score)}`,children:r.score}),e.jsxs("td",{className:"py-2 px-3 text-right whitespace-nowrap",children:[b(r.effectiveWeightPct),"%"]}),e.jsx("td",{className:"py-2 pl-3 text-right whitespace-nowrap",children:b(r.contribution)})]},r.name):e.jsxs("tr",{className:"border-b border-gray-100 dark:border-gray-800 text-gray-500 dark:text-gray-400",children:[e.jsx("td",{className:"py-2 pr-3",children:r.name}),e.jsx("td",{className:"py-2 px-3 text-right whitespace-nowrap",children:dt(r)}),e.jsx("td",{className:"py-2 px-3 text-right",children:"–"}),e.jsx("td",{className:"py-2 pl-3 text-right",children:"–"})]},r.name))}),e.jsx("tfoot",{children:e.jsxs("tr",{className:"font-semibold text-gray-900 dark:text-white",children:[e.jsx("td",{className:"py-2 pr-3",colSpan:2,children:"Overall score"}),e.jsx("td",{className:"py-2 px-3 text-right",children:"100%"}),e.jsxs("td",{className:"py-2 pl-3 text-right whitespace-nowrap",children:[b(U),U!==t.overallScore&&` ≈ ${t.overallScore}`]})]})})]})}),X&&e.jsx("p",{className:"mt-2 text-xs text-gray-500 dark:text-gray-400",children:X})]}):e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"This analysis was saved before weightage was available. Run the analysis again to see how the score is calculated."}),e.jsxs("div",{children:[e.jsx("h4",{className:"text-sm font-semibold text-gray-900 dark:text-white mb-2",children:"Metadata"}),e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex justify-between py-1 border-b border-gray-100 dark:border-gray-800",children:[e.jsx("span",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Analysis ID:"}),e.jsx("span",{className:"text-xs font-mono text-gray-900 dark:text-white",children:t.analyserId})]}),e.jsxs("div",{className:"flex justify-between py-1 border-b border-gray-100 dark:border-gray-800",children:[e.jsx("span",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Request ID:"}),e.jsx("span",{className:"text-xs font-mono text-gray-900 dark:text-white",children:t.requestId})]}),e.jsxs("div",{className:"flex justify-between py-1",children:[e.jsx("span",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Status:"}),e.jsx("span",{className:"text-xs font-semibold text-green-600",children:t.status.charAt(0).toUpperCase()+t.status.slice(1)})]})]})]})]}),m==="detailed"&&e.jsx(e.Fragment,{children:ee.length===0?e.jsxs("div",{className:"flex flex-col items-center justify-center py-12 text-center",children:[e.jsx(Me,{className:"w-12 h-12 text-gray-400 mb-3"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"No results match the selected filter"}),e.jsx(Ce,{onClick:()=>s("all"),variant:"outline",size:"sm",className:"mt-3",children:"Show All Results"})]}):e.jsx("div",{className:"space-y-2",children:ee.map(r=>{const F=M(r)==="na",G=g.has(r.name),w=r.scoreFactors??[],_=r.suggestions??[];return e.jsxs("div",{className:`bg-white dark:bg-gray-900 border border-l-4 border-gray-200 dark:border-y-gray-800 dark:border-r-gray-800 ${L(r)} rounded-lg overflow-hidden`,children:[e.jsxs("button",{onClick:()=>$(r.name),"aria-expanded":G,className:"w-full p-3 text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors",children:[e.jsxs("div",{className:"flex items-center justify-between gap-3 mb-1",children:[e.jsxs("div",{className:"flex items-center gap-2 min-w-0",children:[D(r),e.jsx("h4",{className:"text-sm font-semibold text-gray-900 dark:text-white",children:r.name})]}),e.jsxs("div",{className:"flex items-center gap-2 flex-shrink-0",children:[F?e.jsx("span",{className:"text-xs font-medium text-gray-500 dark:text-gray-400",children:"N/A"}):e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"hidden sm:block w-20 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden",children:e.jsx("div",{className:`h-full ${P(r.score)}`,style:{width:`${r.score}%`}})}),e.jsx("span",{className:`w-7 text-right text-xs font-bold tabular-nums ${k(r.score)}`,children:r.score})]}),G?e.jsx(Ft,{className:"w-4 h-4 text-gray-400"}):e.jsx(_t,{className:"w-4 h-4 text-gray-400"})]})]}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:r.details}),N&&e.jsx("p",{className:"mt-1.5 text-xs font-medium text-gray-700 dark:text-gray-300 tabular-nums",children:T(r)?`Weight ${b(r.effectiveWeightPct)}% · ${b(r.contribution)} of ${b(r.effectiveWeightPct)} points`:"Not counted in the overall score"})]}),G&&e.jsxs("div",{className:"px-3 py-3 space-y-3 bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700",children:[T(r)&&w.length>0&&e.jsxs("div",{children:[e.jsx("h5",{className:"text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1",children:"How this was scored"}),e.jsxs("dl",{className:"text-xs tabular-nums text-gray-600 dark:text-gray-400",children:[w.map((W,H)=>e.jsxs("div",{className:"flex justify-between gap-3 py-0.5",children:[e.jsxs("dt",{children:[W.factor,W.observed&&` (${W.observed})`]}),e.jsx("dd",{children:nt(W.points,H===0)})]},H)),e.jsxs("div",{className:"flex justify-between gap-3 mt-1 pt-1 border-t border-gray-200 dark:border-gray-700 font-semibold text-gray-900 dark:text-white",children:[e.jsxs("dt",{children:["Score ",r.score," ×"," ",b(r.effectiveWeightPct),"% weight"]}),e.jsxs("dd",{children:[b(r.contribution)," ","points"]})]})]}),w.length===1&&r.scoreReason&&e.jsx("p",{className:"mt-1 text-xs text-gray-600 dark:text-gray-400",children:r.scoreReason})]}),_.length>0&&e.jsxs("div",{children:[e.jsx("h5",{className:"text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1",children:"Suggestions"}),e.jsx("ul",{className:"space-y-1",children:_.map((W,H)=>e.jsxs("li",{className:"text-xs text-gray-600 dark:text-gray-400 flex items-start gap-2",children:[e.jsx("span",{className:"text-blue-500 mt-0.5",children:"•"}),e.jsx("span",{children:W})]},H))})]}),_.length===0&&(!T(r)||w.length===0)&&e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:r.scoreReason||"No suggestions for this metric."})]})]},r.name)})})})]})]})})]})})]})});return x?kt.createPortal(re,document.body):re}const Ve={request_lifecycle:1,keep_alive:4,response_time:10,connection_pooling:20},Ke={POST:"Each one may create a new record or trigger an action such as an email or a payment.",PUT:"Each one may overwrite saved data.",PATCH:"Each one may change saved data.",DELETE:"This may permanently delete data. Once the item is deleted, the remaining requests may fail and lower the score."},ar=t=>(t??Object.keys(Ve)).reduce((l,c)=>l+(Ve[c]??0),0);function sr(){const[t,a]=p.useState(null),[l,c]=p.useState(!1),m=p.useCallback((A,x)=>{if(!Ke[A.method.toUpperCase()]){x();return}a({target:A,run:x}),c(!0)},[]),o=t==null?void 0:t.target,i=(o==null?void 0:o.method.toUpperCase())??"",s=ar(o==null?void 0:o.enabledChecks),g=e.jsx(Ye,{open:l,onOpenChange:c,children:e.jsxs(Ze,{children:[e.jsxs(Je,{children:[e.jsxs(Xe,{className:"flex items-center gap-2",children:[e.jsx(ot,{className:"w-5 h-5 flex-shrink-0 text-yellow-600"}),s>1?`Send about ${s} real ${i} requests?`:`Send real ${i} requests?`]}),e.jsxs(et,{children:["The analysis calls your live endpoint repeatedly to measure it."," ",Ke[i]," Use a test environment if you can."]})]}),o&&e.jsxs("div",{className:"rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-3 text-xs text-gray-600 dark:text-gray-400 space-y-1",children:[e.jsxs("div",{className:"font-semibold text-gray-900 dark:text-white",children:[i," ",o.name]}),o.url&&e.jsx("div",{className:"font-mono break-all",children:o.url}),o.environmentName&&e.jsxs("div",{children:["Environment: ",o.environmentName]})]}),e.jsxs(tt,{children:[e.jsx(rt,{children:"Cancel"}),e.jsx(at,{onClick:()=>t==null?void 0:t.run(),children:"Run analysis"})]})]})});return{confirmRun:m,warningDialog:g}}const or=[{id:"keep_alive",name:"Keep-Alive Connection",description:"Checks if persistent connections are enabled",enabled:!0},{id:"compression",name:"Payload Compression",description:"Verifies response compression (gzip, deflate)",enabled:!0},{id:"caching",name:"HTTP Caching Headers",description:"Validates cache-control and ETag headers",enabled:!0},{id:"response_time",name:"Response Time Performance",description:"Measures average response time and latency",enabled:!0},{id:"connection_pooling",name:"Connection Pooling & Concurrency",description:"Tests concurrent request handling",enabled:!0},{id:"batch_capability",name:"Batch Processing Support",description:"Checks for batch operation capabilities",enabled:!0},{id:"pagination_support",name:"Pagination Support",description:"Validates pagination implementation",enabled:!0},{id:"request_lifecycle",name:"Request Lifecycle Performance",description:"Analyzes DNS, TCP, TLS, and TTFB metrics",enabled:!0}],nr=t=>{var l;const a=Number((l=t.match(/status code (\d{3})/i))==null?void 0:l[1]);return a===429?"The API is rate limiting requests. Wait for the limit to reset, or raise it for this environment, then retry.":a===401||a===403?"The API rejected the credentials. Check the authorization settings or Auto Auth for this request, then retry.":a===404?"The endpoint or the item it refers to was not found. Check the URL, the IDs and the selected environment, then retry.":a>=400&&a<500?"The API rejected the request. Check the body, parameters and headers, then retry.":a>=500?"The API returned a server error. Check its logs, then retry.":null};function jr({request:t,workspaceId:a,environmentId:l,preRequestId:c,onClose:m}){const{activeEnvironment:o}=Ct(),[i,s]=p.useState("idle"),[g,A]=p.useState(null),[x,d]=p.useState(""),[v,z]=p.useState("all"),[S,$]=p.useState(null),[k,E]=p.useState(""),[D,L]=p.useState(0),[P,N]=p.useState(0),[R,q]=p.useState(!0),[j,de]=p.useState(or),[U,X]=p.useState(!1),[ee,be]=p.useState(!1),[Y,te]=p.useState(!1),[re,r]=p.useState(""),{confirmRun:F,warningDialog:G}=sr(),{toast:w}=Qe(),_=p.useRef(null),W=p.useRef(null),H=p.useRef(null),{collections:Te,setActiveCollection:xt}=Bt(),{activeCollection:I}=At(),{setResponseData:mt}=Ut(),Ee=["Measuring response time...","Checking compression headers...","Testing connection pooling...","Validating caching headers...","Analyzing request lifecycle...","Running concurrent request tests...","Compiling results..."],{data:fe,isLoading:gt,refetch:ce}=Gt(t.id),{executeAnalysis:ht}=Yt(t.id,a,l,c),Le=Qt();p.useEffect(()=>{q(i==="idle")},[i]);const ye=()=>{W.current&&(clearInterval(W.current),W.current=null),H.current&&(clearInterval(H.current),H.current=null)};p.useEffect(()=>()=>{var n;(n=_.current)==null||n.abort(),ye()},[]);const ut=n=>{de(h=>h.map(u=>u.id===n?{...u,enabled:!u.enabled}:u))},We=n=>{de(h=>h.map(u=>({...u,enabled:n})))},xe=j.filter(n=>n.enabled).length,ve=()=>{if(j.filter(h=>h.enabled).map(h=>h.id).length===0){w({title:"No Checks Selected",description:"Please select at least one performance check",variant:"destructive"});return}s("authCheck")},ze=n=>{n?c?pt():s("setupAuth"):we()},Fe=n=>{F({method:t.method,name:t.name,url:t.url,environmentName:o==null?void 0:o.name,enabledChecks:j.filter(h=>h.enabled).map(h=>h.id)},()=>bt(n))},pt=()=>Fe(!0),we=()=>Fe(!1),bt=async n=>{var O,C;const h=j.filter(f=>f.enabled).map(f=>f.id),u=new AbortController;_.current=u;try{te(!1),r(""),$(null),X(!1),ye(),L(0),N(0),W.current=setInterval(()=>{N(B=>B<Ee.length-1?B+1:B)},8e3),H.current=setInterval(()=>{L(B=>B+1)},1e3),s("analyzing"),E(n?"Analyzing endpoint performance with authentication...":"Analyzing endpoint performance...");const f=await ht(u.signal,h);if(u.signal.aborted&&((O=u.signal.reason)==null?void 0:O.message)!==Ne().message)return;A(f),s("completed"),w({title:"Analysis Complete",description:`Performance score: ${f.overallScore}/100 (${f.grade})`}),ce()}catch(f){if(u.signal.aborted){if(!(((C=u.signal.reason)==null?void 0:C.message)===Ne().message))return;s("idle"),E(""),ce(),f.name==="CancelAnalysisError"?(console.error("Cancelling performance analysis failed:",f),w({title:"Could Not Confirm Cancellation",description:"The server did not confirm the stop, so requests may still be running. Check the history for its status.",variant:"destructive"})):w({title:"Analysis Cancelled",description:"Performance analysis has been cancelled"});return}if(f.message==="Analysis cancelled"){s("idle"),ce(),w({title:"Analysis Cancelled",description:"Performance analysis has been cancelled"});return}console.error("Performance analysis failed:",f),r(f.message||""),s("error"),ce(),w({title:"Analysis Failed",description:f.message||"Failed to complete performance analysis",variant:"destructive"})}finally{_.current===u&&(ye(),te(!1),_.current=null)}},_e=n=>{if(n==="setup"){const h=Te.find(u=>u.id===(I==null?void 0:I.id));if(h!=null&&h.preRequestId){const O=(C=>{const f=h.requests.find(ke=>ke.id===C);if(f)return f;const B=(ke=[])=>{for(const Z of ke){if(Z.requests&&Array.isArray(Z.requests)){const ae=Z.requests.find(jt=>jt.id===C);if(ae)return ae}if(Z.folders&&Array.isArray(Z.folders)){const ae=B(Z.folders);if(ae)return ae}}return null};return B(h.folders||[])})(h.preRequestId);O?(m(),setTimeout(()=>{try{mt(null)}catch{}xt(h),J.openRequest(O),J.setActiveRequest(O),J.closeSanitizeTestRunner(),J.closeSecurityScan(),w({title:"Auth Request Opened",description:"Configure your authentication request to enable Auto-Auth"})},100)):(w({title:"Auth Request Not Found",description:"Please set up an Auto-Auth request in your collection",variant:"destructive"}),m(),J.closeSanitizeTestRunner(),J.closeSecurityScan())}else w({title:"No Auto-Auth Request",description:"Please create an Auto-Auth request in your collection",variant:"destructive"}),m()}else we()},ft=()=>{if(!_.current){s("idle"),$(null);return}te(!0),_.current.abort(Ne())},yt=async n=>{var h;try{$(n),s("analyzing"),E("Loading historical analysis...");const u=await Le.mutateAsync({analyserId:n});if(u.status==="failed"){r(u.errorMessage||""),s("error");return}if(u.status!=="completed"||!((h=u.results)!=null&&h.length)){s("idle"),$(null),w({title:"No Report Available",description:`This analysis is ${u.status}, so it has no report.`});return}A(u),s("completed"),w({title:"Historical Analysis Loaded",description:"Previous analysis results loaded successfully"})}catch(u){console.error("Failed to load historical analysis:",u),r(u.message||""),w({title:"Failed to Load Analysis",description:u.message||"Could not load historical analysis",variant:"destructive"}),s("error"),$(null)}},vt=n=>n>=80?"text-green-600 dark:text-green-400":n>=60?"text-yellow-600 dark:text-yellow-400":"text-red-600 dark:text-red-400",wt=n=>n.startsWith("A")?"bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400":n.startsWith("B")?"bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400":"bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400";p.useMemo(()=>g!=null&&g.results?g.results.filter(n=>{const h=n.name.toLowerCase().includes(x.toLowerCase())||n.details.toLowerCase().includes(x.toLowerCase()),u=v==="all"||v==="passed"&&n.passed||v==="failed"&&!n.passed;return h&&u}):[],[g,x,v]);const je=()=>{var O;if(!c||!(I!=null&&I.id))return null;const n=Object.keys(localStorage).filter(C=>C.startsWith(`extracted_var_${I.id}_`));for(const C of n)try{const f=JSON.parse(localStorage.getItem(C)||"{}");if(f.requestName)return f.requestName}catch{}const h=Te.find(C=>C.id===(I==null?void 0:I.id));return((O=[...(h==null?void 0:h.requests)||[],...((h==null?void 0:h.folders)||[]).flatMap(C=>C.requests||[])].find(C=>C.id===c))==null?void 0:O.name)||null},V=(fe==null?void 0:fe.items)||[],Ie=nr(re);return e.jsxs("div",{className:"bg-white dark:bg-gray-900 w-full h-full flex flex-col overflow-hidden",children:[e.jsx("div",{className:"border-b border-gray-200 dark:border-gray-800 pt-3 pb-2 px-4 flex-shrink-0",children:e.jsxs("div",{className:"flex items-center justify-between mb-3",children:[e.jsxs("div",{className:"flex-1",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx(ue,{className:"w-5 h-5 text-blue-500"}),e.jsxs("h2",{className:"text-base font-medium text-gray-900 dark:text-white flex items-center gap-2",children:["Performance Analysis",e.jsx("span",{className:"text-xs font-normal text-gray-400 dark:text-gray-500",children:"powered by Reapi"})]})]}),e.jsxs("p",{className:"text-xs text-gray-500 dark:text-gray-400 mb-2 flex items-center gap-2",children:[e.jsx("span",{className:"px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded text-xs font-medium text-gray-700 dark:text-gray-300",children:t.method}),e.jsx("span",{className:"truncate",children:t.url})]}),e.jsxs("div",{className:"flex items-center gap-1.5 px-2.5 py-1 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full w-fit",children:[e.jsx(It,{className:"w-3 h-3 text-gray-400 dark:text-gray-500"}),e.jsx("span",{className:"text-xs text-gray-500 dark:text-gray-400",children:"Environment"}),e.jsx("span",{className:"text-gray-300 dark:text-gray-600",children:"·"}),e.jsx("span",{className:"text-xs font-medium text-blue-600 dark:text-blue-400",children:(o==null?void 0:o.name)||"No environment"})]})]}),e.jsx("button",{onClick:m,className:"w-7 h-7 flex items-center justify-center border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors self-start flex-shrink-0",children:e.jsx(He,{className:"w-4 h-4 text-gray-500"})})]})}),e.jsxs("div",{className:"flex-1 flex overflow-hidden relative",children:[e.jsxs("div",{className:`border-r border-gray-200 dark:border-gray-800 flex flex-col overflow-hidden transition-all duration-300 ${R?"w-80":"w-0"}`,children:[e.jsxs("div",{className:"px-3 py-2.5 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between flex-shrink-0",children:[e.jsxs("h3",{className:"text-sm font-medium text-gray-900 dark:text-white flex items-center gap-1.5",children:[e.jsx(he,{className:"w-3.5 h-3.5 text-gray-400"}),"Analysis History",V.length>0&&e.jsx("span",{className:"ml-1 px-1.5 py-0.5 text-xs bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full text-gray-500 dark:text-gray-400",children:V.length})]}),e.jsxs("button",{onClick:()=>q(!1),className:"flex items-center gap-1 px-2 py-1 text-xs text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md transition-colors",children:[e.jsx(Mt,{className:"w-3.5 h-3.5"}),"Hide"]})]}),e.jsx("div",{className:"flex-1 overflow-auto p-3 space-y-2 scrollbar-thin",children:gt?e.jsx("div",{className:"flex items-center justify-center py-8",children:e.jsx(me,{className:"w-6 h-6 animate-spin text-gray-400"})}):V.length===0?e.jsx("div",{className:"text-center py-8 text-sm text-gray-500",children:"No previous analyses"}):V.map(n=>e.jsxs("button",{onClick:()=>yt(n.analyserId),disabled:Le.isPending,className:`w-full text-left p-3 rounded-lg border transition-colors ${S===n.analyserId?"border-blue-500 bg-blue-50 dark:bg-blue-900/20":"border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800"} disabled:opacity-50 disabled:cursor-not-allowed`,children:[e.jsx("div",{className:"flex items-center justify-between mb-2",children:e.jsxs("div",{className:"flex items-center gap-2",children:[n.status==="completed"?e.jsx(K,{className:"w-4 h-4 text-green-500"}):n.status==="running"||n.status==="pending"?e.jsx(me,{className:"w-4 h-4 text-blue-500 animate-spin"}):e.jsx(Q,{className:"w-4 h-4 text-gray-400"}),e.jsxs("span",{className:"text-xs font-medium text-gray-600 dark:text-gray-400",children:[new Date(n.startedAt).toLocaleDateString()," ",new Date(n.startedAt).toLocaleTimeString()]})]})}),n.status==="failed"?e.jsx("div",{className:"text-xs text-red-600 dark:text-red-400 line-clamp-2",children:n.errorMessage||"Analysis failed"}):n.overallScore!==void 0&&e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("div",{className:`text-sm font-bold ${vt(n.overallScore)}`,children:["Score: ",n.overallScore,"/100"]}),n.grade&&e.jsx("span",{className:`text-xs px-2 py-1 rounded ${wt(n.grade)}`,children:n.grade})]})]},n.analyserId))})]}),!R&&e.jsx("div",{className:"flex-shrink-0 w-8 border-r border-gray-200 dark:border-gray-800 flex flex-col items-center justify-start py-3",children:e.jsxs("button",{onClick:()=>q(!0),className:"flex flex-col items-center gap-2 p-1.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors w-full",title:`Show history (${V.length})`,children:[e.jsx(Oe,{className:"w-3.5 h-3.5"}),e.jsxs("div",{className:"flex items-center gap-1.5",style:{writingMode:"vertical-rl",transform:"rotate(180deg)"},children:[e.jsx(he,{className:"w-3.5 h-3.5"}),e.jsxs("span",{className:"text-xs font-medium whitespace-nowrap",children:["History"," ",V.length>0?`(${V.length})`:""]})]})]})}),e.jsxs("div",{className:"flex-1 overflow-auto scrollbar-thin",children:[i==="idle"&&e.jsx("div",{className:"flex items-center justify-center min-h-full px-4 py-4",children:e.jsxs("div",{className:"text-center max-w-lg w-full",children:[e.jsx("div",{className:"relative mb-4",children:e.jsx("div",{className:"w-20 h-20 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center mx-auto",children:e.jsx(ue,{className:"w-10 h-10 text-blue-600"})})}),e.jsx("h3",{className:"text-xl font-semibold text-gray-900 dark:text-white mb-2",children:"Ready to Analyze"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 mb-4",children:"Analyze your API endpoint for performance metrics including response time, caching, compression, and connection handling."}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-800 rounded-lg p-4 mb-6 text-left",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(Be,{className:"w-5 h-5 text-gray-700 dark:text-gray-300"}),e.jsxs("h4",{className:"font-semibold text-gray-900 dark:text-white",children:["Performance Checks (",xe,"/",j.length,")"]})]}),e.jsx("button",{onClick:()=>X(!U),className:"text-sm text-blue-600 dark:text-blue-400 hover:underline",children:U?"Hide":"Configure"})]}),U&&e.jsxs("div",{className:"space-y-2 mb-4",children:[e.jsxs("div",{className:"flex gap-2 mb-3",children:[e.jsx("button",{onClick:()=>We(!0),className:"text-xs px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors",children:"Select All"}),e.jsx("button",{onClick:()=>We(!1),className:"text-xs px-3 py-1 bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-200 rounded hover:bg-gray-400 dark:hover:bg-gray-500 transition-colors",children:"Deselect All"})]}),j.map(n=>e.jsxs("label",{className:"flex items-start gap-3 p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-750 cursor-pointer transition-colors",children:[e.jsx("input",{type:"checkbox",checked:n.enabled,onChange:()=>ut(n.id),className:"mt-1 w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"}),e.jsxs("div",{className:"flex-1",children:[e.jsx("div",{className:"font-medium text-gray-900 dark:text-white text-sm",children:n.name}),e.jsx("div",{className:"text-xs text-gray-600 dark:text-gray-400 mt-1",children:n.description})]})]},n.id))]}),!U&&e.jsx("div",{className:"text-sm text-gray-600 dark:text-gray-400",children:xe===j.length?"All checks enabled":e.jsx(e.Fragment,{children:j.filter(n=>n.enabled).map(n=>n.name).join(", ")})})]}),e.jsxs(Ce,{onClick:ve,disabled:xe===0,size:"lg",children:[e.jsx(Ue,{className:"w-4 h-4"}),"Start Performance Analysis"]}),xe===0&&e.jsx("p",{className:"text-sm text-red-600 dark:text-red-400 mt-2",children:"Please select at least one performance check"}),c&&e.jsxs("div",{className:"mt-4 flex items-center gap-2 px-3 py-2 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-lg w-fit mx-auto whitespace-nowrap",children:[e.jsx(qt,{className:"w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0"}),e.jsx("span",{className:"text-xs font-semibold text-emerald-700 dark:text-emerald-400",children:"Auto Auth Enabled -"}),e.jsx("span",{className:"text-xs text-gray-500 dark:text-gray-400",children:je()||c})]})]})}),(i==="initializing"||i==="analyzing")&&e.jsx("div",{className:"flex items-center justify-center h-full p-8",children:e.jsxs("div",{className:"text-center max-w-md",children:[e.jsxs("div",{className:"relative w-20 h-20 mx-auto mb-6",children:[e.jsx(me,{className:"w-20 h-20 text-blue-500 animate-spin"}),e.jsx(ue,{className:"w-10 h-10 text-blue-600 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"})]}),e.jsx("h3",{className:"text-xl font-semibold text-gray-700 dark:text-white mb-2",children:i==="initializing"?"Initializing Analysis":"Analyzing API Performance"}),c&&e.jsx("div",{className:"flex items-center justify-center mb-3",children:e.jsxs("div",{className:"flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-full",children:[e.jsx(K,{className:"w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400"}),e.jsxs("span",{className:"text-xs text-emerald-700 dark:text-emerald-400 font-medium",children:["Auto Auth: ",je()||"Configured"]})]})}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 mb-2",children:Y?"Stopping the analysis on the server...":D>=56?"Still analyzing, this is taking longer than usual...":Ee[P]}),e.jsxs("p",{className:`text-sm mb-6 ${D>=56?"text-yellow-500 dark:text-yellow-400":"text-gray-400 dark:text-gray-500"}`,children:[D,"s elapsed"]}),e.jsxs("button",{onClick:ft,disabled:Y,className:"disabled:opacity-60 disabled:cursor-not-allowed px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors flex items-center gap-2 mx-auto",children:[Y?e.jsx(me,{size:16,className:"animate-spin"}):e.jsx(He,{size:16}),Y?"Cancelling...":"Cancel Analysis"]})]})}),i==="completed"&&g&&e.jsxs("div",{className:"h-full overflow-auto scrollbar-thin flex flex-col",children:[e.jsxs("div",{className:"flex items-center justify-between px-4 py-2 border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 flex-shrink-0",children:[e.jsxs("div",{className:"flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400",children:[e.jsx(he,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Viewing historical result"})]}),e.jsxs("button",{onClick:()=>{s("idle"),$(null)},className:"flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-md transition-colors",children:[e.jsx(Ue,{className:"w-3 h-3"}),"New Analysis"]})]}),e.jsx("div",{className:"flex-1 overflow-auto scrollbar-thin",children:e.jsx(rr,{result:g,request:t,onClose:()=>s("idle"),onRescan:ve})})]}),i==="error"&&e.jsx("div",{className:"flex items-center justify-center h-full p-8",children:e.jsxs("div",{className:"text-center max-w-md",children:[e.jsx(Q,{className:"w-16 h-16 text-red-500 mx-auto mb-4"}),e.jsx("h3",{className:"text-xl font-semibold text-gray-700 dark:text-white mb-2",children:"Analysis Failed"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-2 break-words",children:re||"Unable to complete the performance analysis. Please try again."}),Ie&&e.jsx("p",{className:"text-sm text-gray-500 dark:text-gray-400",children:Ie}),e.jsx(Ce,{onClick:ve,className:"mt-6",children:"Retry Analysis"})]})}),i==="authRequired"&&e.jsx("div",{className:"flex items-center justify-center h-full px-6",children:e.jsxs("div",{className:"text-center max-w-lg",children:[e.jsx("div",{className:"w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center mx-auto mb-6",children:e.jsx(K,{className:"w-10 h-10 text-emerald-600 dark:text-emerald-400"})}),e.jsxs("h3",{className:"text-2xl font-semibold text-gray-700 dark:text-white mb-3",children:["Using Configured Authentication from the API -"," ",je()||"Auto Auth Request"]}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 mb-8",children:"We'll use your Auto Auth configuration to authenticate requests during the performance analysis. This ensures authentication is used for protected endpoints."}),e.jsxs("div",{className:"p-4 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-lg flex items-center gap-3 max-w-md mx-auto",children:[e.jsx(K,{className:"w-6 h-6 text-emerald-600 dark:text-emerald-400 flex-shrink-0"}),e.jsx("span",{className:"text-gray-800 dark:text-gray-200 font-medium text-sm",children:"Auto Auth Enabled — Starting analysis..."})]})]})}),i==="authCheck"&&e.jsx("div",{className:"flex items-center justify-center h-full px-6",children:e.jsxs("div",{className:"text-center max-w-lg",children:[e.jsx("div",{className:"w-20 h-20 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mx-auto mb-6",children:e.jsx(Ht,{className:"w-10 h-10 text-blue-600 dark:text-blue-400"})}),e.jsx("h3",{className:"text-2xl font-semibold text-gray-700 dark:text-white mb-3",children:"Authentication Check"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 mb-8",children:"Does your API require authentication headers, tokens, or credentials to access this endpoint?"}),e.jsxs("div",{className:"space-y-3 max-w-md mx-auto",children:[e.jsxs("button",{onClick:()=>ze(!0),className:"w-full p-4 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 rounded-lg transition-colors flex items-start gap-3 text-left",children:[e.jsx("div",{className:"w-10 h-10 flex-shrink-0 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center",children:e.jsx(K,{className:"w-5 h-5 text-green-600 dark:text-green-400"})}),e.jsxs("div",{className:"flex-1",children:[e.jsx("div",{className:"text-gray-700 dark:text-white font-medium mb-1",children:"Yes, Authentication Required"}),e.jsx("div",{className:"text-gray-500 dark:text-gray-400 text-sm",children:"API needs auth headers or tokens"})]})]}),e.jsxs("button",{onClick:()=>ze(!1),className:"w-full p-4 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 rounded-lg transition-colors flex items-start gap-3 text-left",children:[e.jsx("div",{className:"w-10 h-10 flex-shrink-0 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center",children:e.jsx(Ot,{className:"w-5 h-5 text-blue-600 dark:text-blue-400"})}),e.jsxs("div",{className:"flex-1",children:[e.jsx("div",{className:"text-gray-700 dark:text-white font-medium mb-1",children:"No Authentication Needed"}),e.jsx("div",{className:"text-gray-500 dark:text-gray-400 text-sm",children:"Public API, no auth required"})]})]})]}),e.jsx("button",{onClick:()=>s("idle"),className:"mt-6 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 text-sm",children:"← Back"})]})}),i==="setupAuth"&&e.jsx("div",{className:"flex items-center justify-center h-full px-6",children:e.jsxs("div",{className:"text-center max-w-2xl",children:[e.jsx("div",{className:"w-20 h-20 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg flex items-center justify-center mx-auto mb-6",children:e.jsx(Q,{className:"w-10 h-10 text-yellow-600 dark:text-yellow-400"})}),e.jsx("h3",{className:"text-2xl font-semibold text-gray-700 dark:text-white mb-3",children:"Auto Auth Not Configured"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 mb-8",children:"Your API requires authentication, but Auto Auth isn't set up yet. Setting it up will ensure more accurate performance analysis results for protected endpoints."}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 max-w-xl mx-auto",children:[e.jsxs("button",{onClick:()=>_e("setup"),className:"p-5 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 rounded-lg transition-colors text-center",children:[e.jsx("div",{className:"w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mx-auto mb-3",children:e.jsx(Be,{className:"w-7 h-7 text-blue-600 dark:text-blue-400"})}),e.jsx("h4",{className:"text-gray-700 dark:text-white font-medium mb-2",children:"Setup Auto Auth"}),e.jsx("p",{className:"text-gray-500 dark:text-gray-400 text-sm mb-3",children:"Configure authentication for accurate analysis results"}),e.jsx("span",{className:"inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900/30 rounded text-blue-700 dark:text-blue-400 text-xs font-medium",children:"Recommended"})]}),e.jsxs("button",{onClick:()=>_e("skip"),className:"p-5 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 rounded-lg transition-colors text-center",children:[e.jsx("div",{className:"w-14 h-14 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center mx-auto mb-3",children:e.jsx(Oe,{className:"w-7 h-7 text-gray-600 dark:text-gray-400"})}),e.jsx("h4",{className:"text-gray-700 dark:text-white font-medium mb-2",children:"Continue Without Auth"}),e.jsx("p",{className:"text-gray-500 dark:text-gray-400 text-sm mb-3",children:"Analyze public endpoints only, may miss protected routes"}),e.jsx("span",{className:"inline-block px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded text-gray-600 dark:text-gray-400 text-xs font-medium",children:"Limited Results"})]})]}),e.jsxs("div",{className:"p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg flex gap-3 items-start max-w-xl mx-auto mb-6",children:[e.jsx(Q,{className:"w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 text-sm text-left",children:"To test protected endpoints, We’ll use your Auto Auth configuration to authenticate requests during the analysis."})]}),e.jsx("button",{onClick:()=>s("authCheck"),className:"text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 text-sm",children:"← Back"})]})}),e.jsx(Ye,{open:ee,onOpenChange:be,children:e.jsxs(Ze,{children:[e.jsxs(Je,{children:[e.jsxs(Xe,{className:"flex items-center gap-2",children:[e.jsx(Q,{className:"h-5 w-5 text-yellow-600"}),"No Auto-Auth Configured"]}),e.jsxs(et,{className:"space-y-2",children:[e.jsx("p",{children:"This collection does not have an Auto-Auth request configured."}),e.jsx("p",{children:"Without Auto-Auth, the performance analysis will run without authentication tokens, which may result in limited or inaccurate performance metrics for authenticated endpoints."}),e.jsx("p",{className:"font-medium text-gray-700 dark:text-gray-100",children:"Do you want to continue anyway?"})]})]}),e.jsxs(tt,{children:[e.jsx(rt,{children:"Cancel"}),e.jsx(at,{onClick:we,className:"bg-yellow-600 hover:bg-yellow-700",children:"Continue Without Auth"})]})]})}),G]})]})]})}export{jr as default};

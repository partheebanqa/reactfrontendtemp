const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/pdf-utils-DjhD7-Dw.js","assets/vendor-DgoMhN4s.js","assets/vendor-Bm9pc7OI.css"])))=>i.map(i=>d[i]);
import{r as u,j as e}from"./vendor-DgoMhN4s.js";import{q as ke,C as _e,T as G,l as V,m as K,B as Ee}from"./index-DnmPrNkL.js";import{B as ie}from"./button-B9oYq8fe.js";import{useCollectionStore as qe,collectionActions as E}from"./collectionStore-DjkoejRA.js";import{A as He,b as We,c as Me,d as Oe,e as Be,f as Ue,g as Ge,h as Ve}from"./alert-dialog-DsgVy6qM.js";import{b as Ke,d as Ne,a as ne}from"./tanstack-CbF2m6VW.js";import{d as Qe,g as Ye,h as Xe,i as Ze}from"./executeRequest.service-B7o9Szf1.js";import{_ as be}from"./pdf-utils-DjhD7-Dw.js";import{k as Q,F as Je,K as et,bq as tt,Z as Y,T as rt,j as F,i as I,Q as fe,ap as at,C as st,aN as lt,X as ye,o as it,L as le,e as ve,x as we,z as je,bt as nt,s as ot,bI as dt}from"./icons-Br1pKw4v.js";import{u as ct,a as xt}from"./useCollection-BG10wKWp.js";import"./radix-ui-ytHwa70T.js";import"./router-9KcPyapD.js";import"./useWorkspace-DPoL_csu.js";import"./assertion-utils-D2srYfrv.js";import"./collection.service-Bi8m1u_u.js";const W={all:["performanceAnalyzer"],history:t=>[...W.all,"history",t],report:t=>[...W.all,"report",t]},mt=(t,c=1,f=10,x=!0)=>Ke({queryKey:W.history(t),queryFn:()=>Ze(t,c,f),enabled:x&&!!t,staleTime:3e4,refetchOnWindowFocus:!1}),gt=()=>{const t=Ne();return ne({mutationFn:Ye,onSuccess:(c,f)=>{t.invalidateQueries({queryKey:W.history(f.requestId)})}})},ht=()=>ne({mutationFn:({analyserId:t,signal:c})=>Xe(t,c)}),ut=()=>ne({mutationFn:({analyserId:t,signal:c})=>Qe(t,c)}),pt=(t,c,f,x)=>{const g=Ne(),s=gt(),n=ht();return{executeAnalysis:async(p,N)=>{try{const h=N||["keep_alive","compression","caching","response_time","connection_pooling","batch_capability","pagination_support","request_lifecycle"],{analyserId:S}=await s.mutateAsync({requestId:t,workspaceId:c,environmentId:f,preRequestId:x,enabledChecks:h}),b=await n.mutateAsync({analyserId:S,signal:p});return g.invalidateQueries({queryKey:W.history(t)}),b}catch(h){throw h}},isStarting:s.isPending,isPolling:n.isPending,isLoading:s.isPending||n.isPending,error:s.error||n.error}};async function bt(t,c){const f=document.getElementById(t);if(!f)throw new Error("Element not found for PDF generation");const[{default:x},{default:g}]=await Promise.all([be(()=>import("./pdf-utils-DjhD7-Dw.js").then(s=>s.h),__vite__mapDeps([0,1,2])),be(()=>import("./pdf-utils-DjhD7-Dw.js").then(s=>s.j),__vite__mapDeps([0,1,2]))]);try{const s=await x(f,{scale:2,useCORS:!0,logging:!1,backgroundColor:"#ffffff"}),n=s.toDataURL("image/png"),d=new g({orientation:"portrait",unit:"mm",format:"a4"}),p=d.internal.pageSize.getWidth(),N=d.internal.pageSize.getHeight(),h=s.width,S=s.height,b=Math.min(p/h,N/S),l=(p-h*b)/2;d.addImage(n,"PNG",l,10,h*b,S*b),d.save(c)}catch(s){throw console.error("Error generating PDF:",s),new Error("Failed to generate PDF")}}function ft(t,c,f){const x={excellent:t.results.filter(l=>l.score>=90).length,good:t.results.filter(l=>l.score>=70&&l.score<90).length,needsWork:t.results.filter(l=>l.score>=50&&l.score<70).length,critical:t.results.filter(l=>l.score<50).length},g=t.results.filter(l=>!l.passed||l.score<70).slice(0,5).map((l,P)=>({priority:P+1,text:l.suggestions[0]||l.details,check:l.name})),s=l=>l>=80?"#22c55e":l>=60?"#eab308":"#ef4444",n=l=>l.startsWith("A")?{bg:"#dcfce7",text:"#15803d"}:l.startsWith("B")?{bg:"#fef3c7",text:"#a16207"}:l.startsWith("C")?{bg:"#fed7aa",text:"#c2410c"}:{bg:"#fee2e2",text:"#dc2626"},d=l=>l>=90?{bg:"#dcfce7",border:"#22c55e",text:"#15803d"}:l>=70?{bg:"#fef3c7",border:"#eab308",text:"#a16207"}:l>=50?{bg:"#fed7aa",border:"#fb923c",text:"#c2410c"}:{bg:"#fee2e2",border:"#ef4444",text:"#dc2626"},p=n(t.grade),N=`
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Performance Report - ${c.name}</title>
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
      max-width: 1200px;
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
    
    .grid {
      display: grid;
      grid-template-columns: 1fr 2fr;
      gap: 20px;
      margin-bottom: 30px;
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
      color: ${s(t.overallScore)};
    }
    
    .score-label {
      font-size: 12px;
      color: #6b7280;
      margin-top: -5px;
    }
    
    .grade-badge {
      display: inline-block;
      background: ${p.bg};
      color: ${p.text};
      padding: 6px 16px;
      border-radius: 20px;
      font-weight: 600;
      font-size: 14px;
    }
    
    .overview-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;
      margin-bottom: 20px;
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
      margin-top: 20px;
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
      margin-bottom: 10px;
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
    
    @media print {
      body {
        background: white;
        padding: 0;
      }
      
      .container {
        box-shadow: none;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>
        ⚡ Performance Analysis Report
      </h1>
      <div class="header-info">
        <strong>${c.method}</strong> ${c.url}
      </div>
      <div class="header-meta">
        <span>📊 Request: ${c.name}</span>
        <span>⏱️ Duration: ${new Date(t.completedAt).getTime()-new Date(t.startedAt).getTime()}ms</span>
        <span>✅ Completed: ${new Date(t.completedAt).toLocaleString()}</span>
      </div>
    </div>
    
    <div class="content">
      <div class="grid">
        <div>
          <div class="score-card">
            <h3 class="section-title">Overall Score</h3>
            <div class="score-circle">
              <svg width="140" height="140" viewBox="0 0 140 140">
                <circle cx="70" cy="70" r="60" fill="none" stroke="#e5e7eb" stroke-width="12"/>
                <circle cx="70" cy="70" r="60" fill="none" 
                  stroke="${s(t.overallScore)}" 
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
              <span class="grade-badge">${t.grade}</span>
            </div>
          </div>
          
          <div class="score-card" style="margin-top: 20px;">
            <h3 class="section-title">Performance Overview</h3>
            <div class="overview-grid">
              <div class="overview-item excellent">
                <div class="overview-value">${x.excellent}</div>
                <div class="overview-label">Excellent</div>
              </div>
              <div class="overview-item good">
                <div class="overview-value">${x.good}</div>
                <div class="overview-label">Good</div>
              </div>
              <div class="overview-item needs-work">
                <div class="overview-value">${x.needsWork}</div>
                <div class="overview-label">Needs Work</div>
              </div>
              <div class="overview-item critical">
                <div class="overview-value">${x.critical}</div>
                <div class="overview-label">Critical</div>
              </div>
            </div>
          </div>
          
          ${g.length>0?`
          <div class="priorities-card">
            <div class="priorities-header">
              ⚠️ Top Priorities
            </div>
            ${g.map(l=>`
              <div class="priority-item">
                <div class="priority-number">${l.priority}</div>
                <div>${l.text}</div>
              </div>
            `).join("")}
          </div>
          `:""}
        </div>
        
        <div>
          <h3 class="section-title">Detailed Results (${t.results.length})</h3>
          <div class="checks-list">
            ${t.results.map(l=>{const P=d(l.score);return`
              <div class="check-item" style="border-left-color: ${P.border};">
                <div class="check-header">
                  <div class="check-name">${l.name}</div>
                  <div class="check-score">
                    <div class="score-bar">
                      <div class="score-bar-fill" style="width: ${l.score}%; background: ${P.border};"></div>
                    </div>
                    <span class="score-number" style="color: ${P.border};">${l.score}</span>
                  </div>
                </div>
                <div class="check-details">${l.details}</div>
                ${l.suggestions.length>0?`
                <div class="suggestions">
                  <div class="suggestions-title">Suggestions:</div>
                  ${l.suggestions.map(R=>`<div class="suggestion-item">${R}</div>`).join("")}
                </div>
                `:""}
              </div>
            `}).join("")}
          </div>
        </div>
      </div>
      
      <table class="metadata-table">
        <tr>
          <td>Analysis ID:</td>
          <td>${t.analyserId}</td>
        </tr>
        <tr>
          <td>Request ID:</td>
          <td>${t.requestId}</td>
        </tr>
        <tr>
          <td>Status:</td>
          <td style="color: #22c55e; font-weight: 600;">${t.status.charAt(0).toUpperCase()+t.status.slice(1)}</td>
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
    
    <div class="footer">
      <p>Performance Analysis Report generated on ${new Date().toLocaleString()}</p>
      <p style="margin-top: 5px;">Analyzed ${t.results.length} performance checks • Overall Score: ${t.overallScore}/100 (${t.grade})</p>
    </div>
  </div>
</body>
</html>
  `,h=new Blob([N],{type:"text/html"}),S=URL.createObjectURL(h),b=document.createElement("a");b.href=S,b.download=f,document.body.appendChild(b),b.click(),document.body.removeChild(b),URL.revokeObjectURL(S)}async function yt(t,c){const f={excellent:t.results.filter(s=>s.score>=90).length,good:t.results.filter(s=>s.score>=70&&s.score<90).length,needsWork:t.results.filter(s=>s.score>=50&&s.score<70).length,critical:t.results.filter(s=>s.score<50).length},x=t.results.filter(s=>!s.passed||s.score<70).slice(0,3).map(s=>`• ${s.name}: ${s.details}`).join(`
`),g=`
🚀 Performance Analysis Report

📊 Endpoint: ${c.method} ${c.url}
⭐ Overall Score: ${t.overallScore}/100 (${t.grade})

📈 Performance Overview:
✅ Excellent: ${f.excellent}
👍 Good: ${f.good}
⚠️ Needs Work: ${f.needsWork}
🔴 Critical: ${f.critical}

${x?`🔍 Top Issues:
${x}
`:""}
⏱️ Analysis Duration: ${new Date(t.completedAt).getTime()-new Date(t.startedAt).getTime()}ms
📅 Completed: ${new Date(t.completedAt).toLocaleString()}

Total Checks: ${t.results.length}
Passed: ${t.results.filter(s=>s.passed).length}
Failed: ${t.results.filter(s=>!s.passed).length}
  `.trim();if(navigator.share)try{return await navigator.share({title:`Performance Report - ${c.name}`,text:g}),{method:"shared"}}catch(s){if(s.name==="AbortError")return{method:"cancelled"}}try{return await navigator.clipboard.writeText(g),{method:"clipboard"}}catch{const n=document.createElement("textarea");n.value=g,n.style.position="fixed",n.style.left="-999999px",document.body.appendChild(n),n.select();try{return document.execCommand("copy"),document.body.removeChild(n),{method:"execCommand"}}catch{throw document.body.removeChild(n),new Error("Failed to copy to clipboard")}}}function vt({result:t,request:c,onClose:f,onRescan:x}){const[g,s]=u.useState("detailed"),[n,d]=u.useState("all"),[p,N]=u.useState(new Set),{toast:h}=ke(),S=r=>{const m=new Set(p);m.has(r)?m.delete(r):m.add(r),N(m)},b=r=>r>=80?"text-green-600":r>=60?"text-yellow-600":"text-red-600",l=r=>r.startsWith("A")?"bg-green-100 text-green-700":r.startsWith("B")?"bg-yellow-100 text-yellow-700":r.startsWith("C")?"bg-orange-100 text-orange-700":"bg-red-100 text-red-700",P=(r,m)=>r&&m>=80?e.jsx(F,{className:"w-5 h-5 text-green-500"}):m>=60?e.jsx(fe,{className:"w-5 h-5 text-yellow-500"}):e.jsx(I,{className:"w-5 h-5 text-red-500"}),R=(r,m)=>r&&m>=80?"border-l-green-500":m>=60?"border-l-yellow-500":"border-l-red-500",oe=r=>r>=80?"bg-green-500":r>=60?"bg-yellow-500":"bg-red-500",A={excellent:t.results.filter(r=>r.score>=90).length,good:t.results.filter(r=>r.score>=70&&r.score<90).length,needsWork:t.results.filter(r=>r.score>=50&&r.score<70).length,critical:t.results.filter(r=>r.score<50).length},L=t.results.filter(r=>!r.passed||r.score<70).slice(0,5).map((r,m)=>({priority:m+1,text:r.suggestions[0]||r.details,check:r.name})),D=t.results.filter(r=>n==="all"?!0:n==="passed"?r.passed:n==="failed"?!r.passed:!0),X=async()=>{try{const r=await yt(t,c);if(r.method==="cancelled")return;r.method==="shared"?h({title:"Shared Successfully",description:"Performance report shared"}):(r.method==="clipboard"||r.method==="execCommand")&&h({title:"Copied to Clipboard",description:"Performance report copied - you can now paste it anywhere"})}catch(r){console.error("Share error:",r),h({title:"Share Failed",description:"Failed to share performance report",variant:"destructive"})}},T=async()=>{try{await bt("performance-report-content",`${c.name}_performance_report.pdf`),h({title:"PDF Downloaded",description:"Performance report downloaded as PDF"})}catch(r){console.error("PDF download error:",r),h({title:"Download Failed",description:"Failed to download PDF",variant:"destructive"})}},M=()=>{try{ft(t,c,`${c.name}_performance_report.html`),h({title:"HTML Downloaded",description:"Performance report downloaded as HTML"})}catch(r){console.error("HTML download error:",r),h({title:"Download Failed",description:"Failed to download HTML",variant:"destructive"})}};return e.jsx("div",{className:"w-full bg-white dark:bg-gray-900",children:e.jsxs("div",{id:"performance-report-content",children:[e.jsx("div",{className:"bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 p-4",children:e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400",children:[e.jsx(Q,{className:"w-4 h-4 flex-shrink-0"}),e.jsxs("span",{children:["Duration:"," ",new Date(t.completedAt).getTime()-new Date(t.startedAt).getTime(),"ms"]})]}),e.jsxs("div",{className:"text-sm text-gray-600 dark:text-gray-400 hidden sm:block",children:[e.jsx("span",{className:"font-medium",children:"Completed:"})," ",new Date(t.completedAt).toLocaleString()]})]}),e.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[e.jsxs("div",{className:"flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-1",children:[e.jsx("button",{onClick:()=>s("summary"),className:`h-7 px-3 text-xs rounded-md font-medium transition-colors ${g==="summary"?"bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm":"text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"}`,children:"Summary"}),e.jsx("button",{onClick:()=>s("detailed"),className:`h-7 px-3 text-xs rounded-md font-medium transition-colors ${g==="detailed"?"bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm":"text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"}`,children:"Detailed"})]}),e.jsx(_e,{children:e.jsxs("div",{className:"flex items-center gap-1",children:[e.jsxs(G,{children:[e.jsx(V,{asChild:!0,children:e.jsx("button",{onClick:M,className:"p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors",children:e.jsx(Je,{className:"w-4 h-4"})})}),e.jsx(K,{children:"Download HTML"})]}),e.jsxs(G,{children:[e.jsx(V,{asChild:!0,children:e.jsx("button",{onClick:T,className:"p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors",children:e.jsx(et,{className:"w-4 h-4"})})}),e.jsx(K,{children:"Download PDF"})]}),e.jsxs(G,{children:[e.jsx(V,{asChild:!0,children:e.jsx("button",{onClick:X,className:"p-2 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/30 rounded-lg transition-colors",children:e.jsx(tt,{className:"w-4 h-4"})})}),e.jsx(K,{children:"Share Report"})]}),e.jsxs(G,{children:[e.jsx(V,{asChild:!0,children:e.jsxs("button",{onClick:x,className:"h-7 px-3 text-xs rounded-md font-medium transition-colors flex items-center gap-1 bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-700 dark:hover:bg-gray-100",children:[e.jsx(Y,{className:"w-3 h-3"}),"Rescan"]})}),e.jsx(K,{children:"Run performance analysis again"})]})]})})]})]})}),e.jsx("div",{className:"p-4",children:e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-4",children:[e.jsx("h3",{className:"text-base font-semibold text-gray-900 dark:text-white mb-4",children:"Overall Score"}),e.jsxs("div",{className:"flex flex-col items-center",children:[e.jsxs("div",{className:"relative w-32 h-32",children:[e.jsxs("svg",{className:"w-full h-full transform -rotate-90",children:[e.jsx("circle",{cx:"64",cy:"64",r:"56",fill:"none",stroke:"#e5e7eb",strokeWidth:"12"}),e.jsx("circle",{cx:"64",cy:"64",r:"56",fill:"none",stroke:t.overallScore>=80?"#22c55e":t.overallScore>=60?"#eab308":"#ef4444",strokeWidth:"12",strokeDasharray:`${t.overallScore/100*352} 352`,strokeLinecap:"round"})]}),e.jsxs("div",{className:"absolute inset-0 flex flex-col items-center justify-center",children:[e.jsx("div",{className:`text-3xl font-bold ${b(t.overallScore)}`,children:t.overallScore}),e.jsx("div",{className:"text-xs text-gray-500",children:"out of 100"})]})]}),e.jsx("div",{className:`mt-3 px-3 py-1 rounded-full text-sm ${l(t.grade)}`,children:e.jsx("span",{className:"font-semibold",children:t.grade})})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-4",children:[e.jsx("h3",{className:"text-sm font-semibold text-gray-900 dark:text-white mb-3",children:"Performance Overview"}),e.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-2",children:[e.jsx("div",{className:"text-xl font-bold text-green-600",children:A.excellent}),e.jsx("div",{className:"text-xs text-green-700 dark:text-green-400",children:"Excellent"})]}),e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-2",children:[e.jsx("div",{className:"text-xl font-bold text-yellow-600",children:A.good}),e.jsx("div",{className:"text-xs text-yellow-700 dark:text-yellow-400",children:"Good"})]}),e.jsxs("div",{className:"bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg p-2",children:[e.jsx("div",{className:"text-xl font-bold text-orange-600",children:A.needsWork}),e.jsx("div",{className:"text-xs text-orange-700 dark:text-orange-400",children:"Needs Work"})]}),e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-2",children:[e.jsx("div",{className:"text-xl font-bold text-red-600",children:A.critical}),e.jsx("div",{className:"text-xs text-red-700 dark:text-red-400",children:"Critical"})]})]})]}),L.length>0&&e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[e.jsx(rt,{className:"w-4 h-4 text-yellow-600"}),e.jsx("h3",{className:"text-sm font-semibold text-gray-900 dark:text-white",children:"Top Priorities"})]}),e.jsx("div",{className:"space-y-2",children:L.map(r=>e.jsxs("div",{className:"flex gap-2",children:[e.jsx("div",{className:"flex-shrink-0 w-5 h-5 rounded-full bg-yellow-600 text-white flex items-center justify-center text-xs font-bold",children:r.priority}),e.jsx("p",{className:"text-xs text-gray-700 dark:text-gray-300 flex-1",children:r.text})]},r.priority))})]})]}),e.jsx("div",{className:"col-span-1 sm:col-span-2",children:e.jsxs("div",{className:"bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg",children:[e.jsx("div",{className:"border-b border-gray-200 dark:border-gray-800 p-3",children:e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsx("h3",{className:"text-sm font-semibold text-gray-900 dark:text-white",children:g==="detailed"?`Detailed Results (${D.length})`:"Summary"}),g==="detailed"&&e.jsxs("div",{className:"flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-1",children:[e.jsxs("button",{onClick:()=>d("all"),className:`h-7 px-3 text-xs rounded-md font-medium transition-colors ${n==="all"?"bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm":"text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"}`,children:["All (",t.results.length,")"]}),e.jsxs("button",{onClick:()=>d("passed"),className:`h-7 px-3 text-xs rounded-md font-medium transition-colors flex items-center gap-1 ${n==="passed"?"bg-white dark:bg-gray-700 text-green-600 dark:text-green-400 shadow-sm":"text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"}`,children:[e.jsx(F,{className:"w-3 h-3"}),"Passed (",t.results.filter(r=>r.passed).length,")"]}),e.jsxs("button",{onClick:()=>d("failed"),className:`h-7 px-3 text-xs rounded-md font-medium transition-colors flex items-center gap-1 ${n==="failed"?"bg-white dark:bg-gray-700 text-red-600 dark:text-red-400 shadow-sm":"text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"}`,children:[e.jsx(I,{className:"w-3 h-3"}),"Failed (",t.results.filter(r=>!r.passed).length,")"]})]})]})}),e.jsxs("div",{className:"p-4 max-h-[400px] sm:max-h-[600px] overflow-y-auto scrollbar-thin",children:[g==="summary"&&e.jsx("div",{className:"space-y-4",children:e.jsxs("div",{children:[e.jsx("h4",{className:"text-sm font-semibold text-gray-900 dark:text-white mb-2",children:"Metadata"}),e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex justify-between py-1 border-b border-gray-100 dark:border-gray-800",children:[e.jsx("span",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Analysis ID:"}),e.jsx("span",{className:"text-xs font-mono text-gray-900 dark:text-white",children:t.analyserId})]}),e.jsxs("div",{className:"flex justify-between py-1 border-b border-gray-100 dark:border-gray-800",children:[e.jsx("span",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Request ID:"}),e.jsx("span",{className:"text-xs font-mono text-gray-900 dark:text-white",children:t.requestId})]}),e.jsxs("div",{className:"flex justify-between py-1",children:[e.jsx("span",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Status:"}),e.jsx("span",{className:"text-xs font-semibold text-green-600",children:t.status.charAt(0).toUpperCase()+t.status.slice(1)})]})]})]})}),g==="detailed"&&e.jsx(e.Fragment,{children:D.length===0?e.jsxs("div",{className:"flex flex-col items-center justify-center py-12 text-center",children:[e.jsx(fe,{className:"w-12 h-12 text-gray-400 mb-3"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"No results match the selected filter"}),e.jsx(ie,{onClick:()=>d("all"),variant:"outline",size:"sm",className:"mt-3",children:"Show All Results"})]}):e.jsx("div",{className:"space-y-2",children:D.map(r=>e.jsxs("div",{className:`border-l-4 ${R(r.passed,r.score)} bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg overflow-hidden`,children:[e.jsxs("button",{onClick:()=>S(r.name),className:"w-full p-3 text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors",children:[e.jsxs("div",{className:"flex items-center justify-between mb-1",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[P(r.passed,r.score),e.jsx("h4",{className:"text-sm font-semibold text-gray-900 dark:text-white",children:r.name})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-20 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden",children:e.jsx("div",{className:`h-full ${oe(r.score)}`,style:{width:`${r.score}%`}})}),e.jsx("span",{className:`text-xs font-bold ${b(r.score)}`,children:r.score}),p.has(r.name)?e.jsx(at,{className:"w-4 h-4 text-gray-400"}):e.jsx(st,{className:"w-4 h-4 text-gray-400"})]})]}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:r.details})]}),p.has(r.name)&&r.suggestions.length>0&&e.jsxs("div",{className:"px-3 pb-3 bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700",children:[e.jsx("h5",{className:"text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1 mt-2",children:"Suggestions:"}),e.jsx("ul",{className:"space-y-1",children:r.suggestions.map((m,O)=>e.jsxs("li",{className:"text-xs text-gray-600 dark:text-gray-400 flex items-start gap-2",children:[e.jsx("span",{className:"text-blue-500 mt-0.5",children:"•"}),e.jsx("span",{children:m})]},O))})]})]},r.name))})})]})]})})]})})]})})}const wt=[{id:"keep_alive",name:"Keep-Alive Connection",description:"Checks if persistent connections are enabled",enabled:!0},{id:"compression",name:"Payload Compression",description:"Verifies response compression (gzip, deflate)",enabled:!0},{id:"caching",name:"HTTP Caching Headers",description:"Validates cache-control and ETag headers",enabled:!0},{id:"response_time",name:"Response Time Performance",description:"Measures average response time and latency",enabled:!0},{id:"connection_pooling",name:"Connection Pooling & Concurrency",description:"Tests concurrent request handling",enabled:!0},{id:"batch_capability",name:"Batch Processing Support",description:"Checks for batch operation capabilities",enabled:!0},{id:"pagination_support",name:"Pagination Support",description:"Validates pagination implementation",enabled:!0},{id:"request_lifecycle",name:"Request Lifecycle Performance",description:"Analyzes DNS, TCP, TLS, and TTFB metrics",enabled:!0}];function _t({request:t,workspaceId:c,environmentId:f,preRequestId:x,onClose:g}){const{activeEnvironment:s}=Ee(),[n,d]=u.useState("idle"),[p,N]=u.useState(null),[h,S]=u.useState(""),[b,l]=u.useState("all"),[P,R]=u.useState(null),[oe,A]=u.useState(""),[L,D]=u.useState(0),[X,T]=u.useState(0),[M,r]=u.useState(!0),[m,O]=u.useState(wt),[B,Z]=u.useState(!1),[Ae,Ce]=u.useState(!1),{toast:C}=ke(),j=u.useRef(null),y=u.useRef(null),w=u.useRef(null),{collections:de,setActiveCollection:Se}=ct(),{activeCollection:$}=qe(),{setResponseData:Pe}=xt(),J=["Measuring response time...","Checking compression headers...","Testing connection pooling...","Validating caching headers...","Analyzing request lifecycle...","Running concurrent request tests...","Compiling results..."],{data:ee,isLoading:$e,refetch:ce}=mt(t.id),{executeAnalysis:xe}=pt(t.id,c,f,x),me=ut();u.useEffect(()=>{r(n==="idle")},[n]),u.useEffect(()=>()=>{j.current&&j.current.abort(),y.current&&clearInterval(y.current)},[]);const Re=a=>{O(o=>o.map(i=>i.id===a?{...i,enabled:!i.enabled}:i))},ge=a=>{O(o=>o.map(i=>({...i,enabled:a})))},U=m.filter(a=>a.enabled).length,te=()=>{if(m.filter(o=>o.enabled).map(o=>o.id).length===0){C({title:"No Checks Selected",description:"Please select at least one performance check",variant:"destructive"});return}d("authCheck")},he=a=>{a?x?De():d("setupAuth"):re()},De=async()=>{var o;const a=m.filter(i=>i.enabled).map(i=>i.id);try{j.current=new AbortController,d("initializing"),A("Initializing performance analysis with authentication..."),R(null),Z(!1),D(0),T(0),y.current=setInterval(()=>{T(v=>v<J.length-1?v+1:v)},8e3),w.current=setInterval(()=>{D(v=>v+1)},1e3),d("analyzing"),A("Analyzing endpoint performance with authentication...");const i=await xe(j.current.signal,a);if((o=j.current)!=null&&o.signal.aborted)return;y.current&&(clearInterval(y.current),y.current=null),w.current&&(clearInterval(w.current),w.current=null),N(i),d("completed"),C({title:"Analysis Complete",description:`Performance score: ${i.overallScore}/100 (${i.grade})`}),ce()}catch(i){if(y.current&&(clearInterval(y.current),y.current=null),i.message==="Analysis cancelled")return;console.error("Performance analysis failed:",i),d("error"),C({title:"Analysis Failed",description:i.message||"Failed to complete performance analysis",variant:"destructive"})}finally{j.current=null}},re=async()=>{var o;const a=m.filter(i=>i.enabled).map(i=>i.id);try{j.current=new AbortController,d("initializing"),A("Initializing performance analysis without authentication..."),R(null),Z(!1),D(0),T(0),y.current=setInterval(()=>{T(v=>v<J.length-1?v+1:v)},8e3),w.current=setInterval(()=>{D(v=>v+1)},1e3),d("analyzing"),A("Analyzing endpoint performance...");const i=await xe(j.current.signal,a);if((o=j.current)!=null&&o.signal.aborted)return;y.current&&(clearInterval(y.current),y.current=null),w.current&&(clearInterval(w.current),w.current=null),N(i),d("completed"),C({title:"Analysis Complete",description:`Performance score: ${i.overallScore}/100 (${i.grade})`}),ce()}catch(i){if(y.current&&(clearInterval(y.current),y.current=null),i.message==="Analysis cancelled")return;console.error("Performance analysis failed:",i),d("error"),C({title:"Analysis Failed",description:i.message||"Failed to complete performance analysis",variant:"destructive"})}finally{j.current=null}},ue=a=>{if(a==="setup"){const o=de.find(i=>i.id===($==null?void 0:$.id));if(o!=null&&o.preRequestId){const v=(k=>{const q=o.requests.find(se=>se.id===k);if(q)return q;const pe=(se=[])=>{for(const _ of se){if(_.requests&&Array.isArray(_.requests)){const H=_.requests.find(Le=>Le.id===k);if(H)return H}if(_.folders&&Array.isArray(_.folders)){const H=pe(_.folders);if(H)return H}}return null};return pe(o.folders||[])})(o.preRequestId);v?(g(),setTimeout(()=>{try{Pe(null)}catch{}Se(o),E.openRequest(v),E.setActiveRequest(v),E.closeSanitizeTestRunner(),E.closeSecurityScan(),C({title:"Auth Request Opened",description:"Configure your authentication request to enable Auto-Auth"})},100)):(C({title:"Auth Request Not Found",description:"Please set up an Auto-Auth request in your collection",variant:"destructive"}),g(),E.closeSanitizeTestRunner(),E.closeSecurityScan())}else C({title:"No Auto-Auth Request",description:"Please create an Auto-Auth request in your collection",variant:"destructive"}),g()}else re()},Te=()=>{j.current&&j.current.abort(),y.current&&clearInterval(y.current),w.current&&clearInterval(w.current),D(0),T(0),w.current&&(clearInterval(w.current),w.current=null),d("idle"),A(""),C({title:"Analysis Cancelled",description:"Performance analysis has been cancelled"})},ze=async a=>{try{R(a),d("analyzing"),A("Loading historical analysis...");const o=await me.mutateAsync({analyserId:a});N(o),d("completed"),C({title:"Historical Analysis Loaded",description:"Previous analysis results loaded successfully"})}catch(o){console.error("Failed to load historical analysis:",o),C({title:"Failed to Load Analysis",description:o.message||"Could not load historical analysis",variant:"destructive"}),d("error"),R(null)}},Fe=a=>a>=80?"text-green-600 dark:text-green-400":a>=60?"text-yellow-600 dark:text-yellow-400":"text-red-600 dark:text-red-400",Ie=a=>a.startsWith("A")?"bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400":a.startsWith("B")?"bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400":"bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400";u.useMemo(()=>p!=null&&p.results?p.results.filter(a=>{const o=a.name.toLowerCase().includes(h.toLowerCase())||a.details.toLowerCase().includes(h.toLowerCase()),i=b==="all"||b==="passed"&&a.passed||b==="failed"&&!a.passed;return o&&i}):[],[p,h,b]);const ae=()=>{var v;if(!x||!($!=null&&$.id))return null;const a=Object.keys(localStorage).filter(k=>k.startsWith(`extracted_var_${$.id}_`));for(const k of a)try{const q=JSON.parse(localStorage.getItem(k)||"{}");if(q.requestName)return q.requestName}catch{}const o=de.find(k=>k.id===($==null?void 0:$.id));return((v=[...(o==null?void 0:o.requests)||[],...((o==null?void 0:o.folders)||[]).flatMap(k=>k.requests||[])].find(k=>k.id===x))==null?void 0:v.name)||null},z=(ee==null?void 0:ee.items)||[];return e.jsxs("div",{className:"bg-white dark:bg-gray-900 w-full h-full flex flex-col overflow-hidden",children:[e.jsx("div",{className:"border-b border-gray-200 dark:border-gray-800 pt-3 pb-2 px-4 flex-shrink-0",children:e.jsxs("div",{className:"flex items-center justify-between mb-3",children:[e.jsxs("div",{className:"flex-1",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx(Y,{className:"w-5 h-5 text-blue-500"}),e.jsxs("h2",{className:"text-base font-medium text-gray-900 dark:text-white flex items-center gap-2",children:["Performance Analysis",e.jsx("span",{className:"text-xs font-normal text-gray-400 dark:text-gray-500",children:"powered by Reapi"})]})]}),e.jsxs("p",{className:"text-xs text-gray-500 dark:text-gray-400 mb-2 flex items-center gap-2",children:[e.jsx("span",{className:"px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded text-xs font-medium text-gray-700 dark:text-gray-300",children:t.method}),e.jsx("span",{className:"truncate",children:t.url})]}),e.jsxs("div",{className:"flex items-center gap-1.5 px-2.5 py-1 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full w-fit",children:[e.jsx(lt,{className:"w-3 h-3 text-gray-400 dark:text-gray-500"}),e.jsx("span",{className:"text-xs text-gray-500 dark:text-gray-400",children:"Environment"}),e.jsx("span",{className:"text-gray-300 dark:text-gray-600",children:"·"}),e.jsx("span",{className:"text-xs font-medium text-blue-600 dark:text-blue-400",children:(s==null?void 0:s.name)||"No environment"})]})]}),e.jsx("button",{onClick:g,className:"w-7 h-7 flex items-center justify-center border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors self-start flex-shrink-0",children:e.jsx(ye,{className:"w-4 h-4 text-gray-500"})})]})}),e.jsxs("div",{className:"flex-1 flex overflow-hidden relative",children:[e.jsxs("div",{className:`border-r border-gray-200 dark:border-gray-800 flex flex-col overflow-hidden transition-all duration-300 ${M?"w-80":"w-0"}`,children:[e.jsxs("div",{className:"px-3 py-2.5 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between flex-shrink-0",children:[e.jsxs("h3",{className:"text-sm font-medium text-gray-900 dark:text-white flex items-center gap-1.5",children:[e.jsx(Q,{className:"w-3.5 h-3.5 text-gray-400"}),"Analysis History",z.length>0&&e.jsx("span",{className:"ml-1 px-1.5 py-0.5 text-xs bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full text-gray-500 dark:text-gray-400",children:z.length})]}),e.jsxs("button",{onClick:()=>r(!1),className:"flex items-center gap-1 px-2 py-1 text-xs text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md transition-colors",children:[e.jsx(it,{className:"w-3.5 h-3.5"}),"Hide"]})]}),e.jsx("div",{className:"flex-1 overflow-auto p-3 space-y-2 scrollbar-thin",children:$e?e.jsx("div",{className:"flex items-center justify-center py-8",children:e.jsx(le,{className:"w-6 h-6 animate-spin text-gray-400"})}):z.length===0?e.jsx("div",{className:"text-center py-8 text-sm text-gray-500",children:"No previous analyses"}):z.map(a=>e.jsxs("button",{onClick:()=>ze(a.analyserId),disabled:me.isPending,className:`w-full text-left p-3 rounded-lg border transition-colors ${P===a.analyserId?"border-blue-500 bg-blue-50 dark:bg-blue-900/20":"border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800"} disabled:opacity-50 disabled:cursor-not-allowed`,children:[e.jsx("div",{className:"flex items-center justify-between mb-2",children:e.jsxs("div",{className:"flex items-center gap-2",children:[a.status==="completed"?e.jsx(F,{className:"w-4 h-4 text-green-500"}):a.status==="running"||a.status==="pending"?e.jsx(le,{className:"w-4 h-4 text-blue-500 animate-spin"}):e.jsx(I,{className:"w-4 h-4 text-gray-400"}),e.jsxs("span",{className:"text-xs font-medium text-gray-600 dark:text-gray-400",children:[new Date(a.startedAt).toLocaleDateString()," ",new Date(a.startedAt).toLocaleTimeString()]})]})}),a.overallScore!==void 0&&e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("div",{className:`text-sm font-bold ${Fe(a.overallScore)}`,children:["Score: ",a.overallScore,"/100"]}),a.grade&&e.jsx("span",{className:`text-xs px-2 py-1 rounded ${Ie(a.grade)}`,children:a.grade})]})]},a.analyserId))})]}),!M&&e.jsx("div",{className:"flex-shrink-0 w-8 border-r border-gray-200 dark:border-gray-800 flex flex-col items-center justify-start py-3",children:e.jsxs("button",{onClick:()=>r(!0),className:"flex flex-col items-center gap-2 p-1.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors w-full",title:`Show history (${z.length})`,children:[e.jsx(ve,{className:"w-3.5 h-3.5"}),e.jsxs("div",{className:"flex items-center gap-1.5",style:{writingMode:"vertical-rl",transform:"rotate(180deg)"},children:[e.jsx(Q,{className:"w-3.5 h-3.5"}),e.jsxs("span",{className:"text-xs font-medium whitespace-nowrap",children:["History"," ",z.length>0?`(${z.length})`:""]})]})]})}),e.jsxs("div",{className:"flex-1 overflow-auto scrollbar-thin",children:[n==="idle"&&e.jsx("div",{className:"flex items-center justify-center min-h-full px-4 py-4",children:e.jsxs("div",{className:"text-center max-w-lg w-full",children:[e.jsx("div",{className:"relative mb-4",children:e.jsx("div",{className:"w-20 h-20 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center mx-auto",children:e.jsx(Y,{className:"w-10 h-10 text-blue-600"})})}),e.jsx("h3",{className:"text-xl font-semibold text-gray-900 dark:text-white mb-2",children:"Ready to Analyze"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 mb-4",children:"Analyze your API endpoint for performance metrics including response time, caching, compression, and connection handling."}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-800 rounded-lg p-4 mb-6 text-left",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(we,{className:"w-5 h-5 text-gray-700 dark:text-gray-300"}),e.jsxs("h4",{className:"font-semibold text-gray-900 dark:text-white",children:["Performance Checks (",U,"/",m.length,")"]})]}),e.jsx("button",{onClick:()=>Z(!B),className:"text-sm text-blue-600 dark:text-blue-400 hover:underline",children:B?"Hide":"Configure"})]}),B&&e.jsxs("div",{className:"space-y-2 mb-4",children:[e.jsxs("div",{className:"flex gap-2 mb-3",children:[e.jsx("button",{onClick:()=>ge(!0),className:"text-xs px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors",children:"Select All"}),e.jsx("button",{onClick:()=>ge(!1),className:"text-xs px-3 py-1 bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-200 rounded hover:bg-gray-400 dark:hover:bg-gray-500 transition-colors",children:"Deselect All"})]}),m.map(a=>e.jsxs("label",{className:"flex items-start gap-3 p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-750 cursor-pointer transition-colors",children:[e.jsx("input",{type:"checkbox",checked:a.enabled,onChange:()=>Re(a.id),className:"mt-1 w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"}),e.jsxs("div",{className:"flex-1",children:[e.jsx("div",{className:"font-medium text-gray-900 dark:text-white text-sm",children:a.name}),e.jsx("div",{className:"text-xs text-gray-600 dark:text-gray-400 mt-1",children:a.description})]})]},a.id))]}),!B&&e.jsx("div",{className:"text-sm text-gray-600 dark:text-gray-400",children:U===m.length?"All checks enabled":e.jsx(e.Fragment,{children:m.filter(a=>a.enabled).map(a=>a.name).join(", ")})})]}),e.jsxs(ie,{onClick:te,disabled:U===0,size:"lg",children:[e.jsx(je,{className:"w-4 h-4"}),"Start Performance Analysis"]}),U===0&&e.jsx("p",{className:"text-sm text-red-600 dark:text-red-400 mt-2",children:"Please select at least one performance check"}),x&&e.jsxs("div",{className:"mt-4 flex items-center gap-2 px-3 py-2 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-lg w-fit mx-auto whitespace-nowrap",children:[e.jsx(nt,{className:"w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0"}),e.jsx("span",{className:"text-xs font-semibold text-emerald-700 dark:text-emerald-400",children:"Auto Auth Enabled -"}),e.jsx("span",{className:"text-xs text-gray-500 dark:text-gray-400",children:ae()||x})]})]})}),(n==="initializing"||n==="analyzing")&&e.jsx("div",{className:"flex items-center justify-center h-full p-8",children:e.jsxs("div",{className:"text-center max-w-md",children:[e.jsxs("div",{className:"relative w-20 h-20 mx-auto mb-6",children:[e.jsx(le,{className:"w-20 h-20 text-blue-500 animate-spin"}),e.jsx(Y,{className:"w-10 h-10 text-blue-600 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"})]}),e.jsx("h3",{className:"text-xl font-semibold text-gray-700 dark:text-white mb-2",children:n==="initializing"?"Initializing Analysis":"Analyzing API Performance"}),x&&e.jsx("div",{className:"flex items-center justify-center mb-3",children:e.jsxs("div",{className:"flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-full",children:[e.jsx(F,{className:"w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400"}),e.jsxs("span",{className:"text-xs text-emerald-700 dark:text-emerald-400 font-medium",children:["Auto Auth: ",ae()||"Configured"]})]})}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 mb-2",children:L>=56?"Still analyzing, this is taking longer than usual...":J[X]}),e.jsxs("p",{className:`text-sm mb-6 ${L>=56?"text-yellow-500 dark:text-yellow-400":"text-gray-400 dark:text-gray-500"}`,children:[L,"s elapsed"]}),e.jsxs("button",{onClick:Te,className:"px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors flex items-center gap-2 mx-auto",children:[e.jsx(ye,{size:16}),"Cancel Analysis"]})]})}),n==="completed"&&p&&e.jsxs("div",{className:"h-full overflow-auto scrollbar-thin flex flex-col",children:[e.jsxs("div",{className:"flex items-center justify-between px-4 py-2 border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 flex-shrink-0",children:[e.jsxs("div",{className:"flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400",children:[e.jsx(Q,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Viewing historical result"})]}),e.jsxs("button",{onClick:()=>{d("idle"),R(null)},className:"flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-md transition-colors",children:[e.jsx(je,{className:"w-3 h-3"}),"New Analysis"]})]}),e.jsx("div",{className:"flex-1 overflow-auto scrollbar-thin",children:e.jsx(vt,{result:p,request:t,onClose:()=>d("idle"),onRescan:te})})]}),n==="error"&&e.jsx("div",{className:"flex items-center justify-center h-full p-8",children:e.jsxs("div",{className:"text-center max-w-md",children:[e.jsx(I,{className:"w-16 h-16 text-red-500 mx-auto mb-4"}),e.jsx("h3",{className:"text-xl font-semibold text-gray-700 dark:text-white mb-2",children:"Analysis Failed"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 mb-6",children:"Unable to complete the performance analysis. Please try again."}),e.jsx(ie,{onClick:te,children:"Retry Analysis"})]})}),n==="authRequired"&&e.jsx("div",{className:"flex items-center justify-center h-full px-6",children:e.jsxs("div",{className:"text-center max-w-lg",children:[e.jsx("div",{className:"w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center mx-auto mb-6",children:e.jsx(F,{className:"w-10 h-10 text-emerald-600 dark:text-emerald-400"})}),e.jsxs("h3",{className:"text-2xl font-semibold text-gray-700 dark:text-white mb-3",children:["Using Configured Authentication from the API -"," ",ae()||"Auto Auth Request"]}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 mb-8",children:"We'll use your Auto Auth configuration to authenticate requests during the performance analysis. This ensures authentication is used for protected endpoints."}),e.jsxs("div",{className:"p-4 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-lg flex items-center gap-3 max-w-md mx-auto",children:[e.jsx(F,{className:"w-6 h-6 text-emerald-600 dark:text-emerald-400 flex-shrink-0"}),e.jsx("span",{className:"text-gray-800 dark:text-gray-200 font-medium text-sm",children:"Auto Auth Enabled — Starting analysis..."})]})]})}),n==="authCheck"&&e.jsx("div",{className:"flex items-center justify-center h-full px-6",children:e.jsxs("div",{className:"text-center max-w-lg",children:[e.jsx("div",{className:"w-20 h-20 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mx-auto mb-6",children:e.jsx(ot,{className:"w-10 h-10 text-blue-600 dark:text-blue-400"})}),e.jsx("h3",{className:"text-2xl font-semibold text-gray-700 dark:text-white mb-3",children:"Authentication Check"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 mb-8",children:"Does your API require authentication headers, tokens, or credentials to access this endpoint?"}),e.jsxs("div",{className:"space-y-3 max-w-md mx-auto",children:[e.jsxs("button",{onClick:()=>he(!0),className:"w-full p-4 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 rounded-lg transition-colors flex items-start gap-3 text-left",children:[e.jsx("div",{className:"w-10 h-10 flex-shrink-0 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center",children:e.jsx(F,{className:"w-5 h-5 text-green-600 dark:text-green-400"})}),e.jsxs("div",{className:"flex-1",children:[e.jsx("div",{className:"text-gray-700 dark:text-white font-medium mb-1",children:"Yes, Authentication Required"}),e.jsx("div",{className:"text-gray-500 dark:text-gray-400 text-sm",children:"API needs auth headers or tokens"})]})]}),e.jsxs("button",{onClick:()=>he(!1),className:"w-full p-4 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 rounded-lg transition-colors flex items-start gap-3 text-left",children:[e.jsx("div",{className:"w-10 h-10 flex-shrink-0 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center",children:e.jsx(dt,{className:"w-5 h-5 text-blue-600 dark:text-blue-400"})}),e.jsxs("div",{className:"flex-1",children:[e.jsx("div",{className:"text-gray-700 dark:text-white font-medium mb-1",children:"No Authentication Needed"}),e.jsx("div",{className:"text-gray-500 dark:text-gray-400 text-sm",children:"Public API, no auth required"})]})]})]}),e.jsx("button",{onClick:()=>d("idle"),className:"mt-6 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 text-sm",children:"← Back"})]})}),n==="setupAuth"&&e.jsx("div",{className:"flex items-center justify-center h-full px-6",children:e.jsxs("div",{className:"text-center max-w-2xl",children:[e.jsx("div",{className:"w-20 h-20 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg flex items-center justify-center mx-auto mb-6",children:e.jsx(I,{className:"w-10 h-10 text-yellow-600 dark:text-yellow-400"})}),e.jsx("h3",{className:"text-2xl font-semibold text-gray-700 dark:text-white mb-3",children:"Auto Auth Not Configured"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 mb-8",children:"Your API requires authentication, but Auto Auth isn't set up yet. Setting it up will ensure more accurate performance analysis results for protected endpoints."}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 max-w-xl mx-auto",children:[e.jsxs("button",{onClick:()=>ue("setup"),className:"p-5 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 rounded-lg transition-colors text-center",children:[e.jsx("div",{className:"w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mx-auto mb-3",children:e.jsx(we,{className:"w-7 h-7 text-blue-600 dark:text-blue-400"})}),e.jsx("h4",{className:"text-gray-700 dark:text-white font-medium mb-2",children:"Setup Auto Auth"}),e.jsx("p",{className:"text-gray-500 dark:text-gray-400 text-sm mb-3",children:"Configure authentication for accurate analysis results"}),e.jsx("span",{className:"inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900/30 rounded text-blue-700 dark:text-blue-400 text-xs font-medium",children:"Recommended"})]}),e.jsxs("button",{onClick:()=>ue("skip"),className:"p-5 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 rounded-lg transition-colors text-center",children:[e.jsx("div",{className:"w-14 h-14 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center mx-auto mb-3",children:e.jsx(ve,{className:"w-7 h-7 text-gray-600 dark:text-gray-400"})}),e.jsx("h4",{className:"text-gray-700 dark:text-white font-medium mb-2",children:"Continue Without Auth"}),e.jsx("p",{className:"text-gray-500 dark:text-gray-400 text-sm mb-3",children:"Analyze public endpoints only, may miss protected routes"}),e.jsx("span",{className:"inline-block px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded text-gray-600 dark:text-gray-400 text-xs font-medium",children:"Limited Results"})]})]}),e.jsxs("div",{className:"p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg flex gap-3 items-start max-w-xl mx-auto mb-6",children:[e.jsx(I,{className:"w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 text-sm text-left",children:"To test protected endpoints, We’ll use your Auto Auth configuration to authenticate requests during the analysis."})]}),e.jsx("button",{onClick:()=>d("authCheck"),className:"text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 text-sm",children:"← Back"})]})}),e.jsx(He,{open:Ae,onOpenChange:Ce,children:e.jsxs(We,{children:[e.jsxs(Me,{children:[e.jsxs(Oe,{className:"flex items-center gap-2",children:[e.jsx(I,{className:"h-5 w-5 text-yellow-600"}),"No Auto-Auth Configured"]}),e.jsxs(Be,{className:"space-y-2",children:[e.jsx("p",{children:"This collection does not have an Auto-Auth request configured."}),e.jsx("p",{children:"Without Auto-Auth, the performance analysis will run without authentication tokens, which may result in limited or inaccurate performance metrics for authenticated endpoints."}),e.jsx("p",{className:"font-medium text-gray-700 dark:text-gray-100",children:"Do you want to continue anyway?"})]})]}),e.jsxs(Ue,{children:[e.jsx(Ge,{children:"Cancel"}),e.jsx(Ve,{onClick:re,className:"bg-yellow-600 hover:bg-yellow-700",children:"Continue Without Auth"})]})]})})]})]})]})}export{_t as default};

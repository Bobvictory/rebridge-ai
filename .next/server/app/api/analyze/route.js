"use strict";(()=>{var e={};e.id=652,e.ids=[652],e.modules={20399:e=>{e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},30517:e=>{e.exports=require("next/dist/compiled/next-server/app-route.runtime.prod.js")},89011:(e,t,n)=>{n.r(t),n.d(t,{originalPathname:()=>f,patchFetch:()=>y,requestAsyncStorage:()=>w,routeModule:()=>d,serverHooks:()=>v,staticGenerationAsyncStorage:()=>g});var r={};n.r(r),n.d(r,{POST:()=>m});var a=n(49303),o=n(88716),s=n(60670),i=n(87070);let l=process.env.SILICONFLOW_API_KEY||"sk-zddjlxrxananyhxhdwsthmetptjyyssvsrbpbhcehulytmkx";async function c(e,t="deepseek-ai/DeepSeek-V3"){let n=await fetch("https://api.siliconflow.cn/v1/chat/completions",{method:"POST",headers:{Authorization:`Bearer ${l}`,"Content-Type":"application/json"},body:JSON.stringify({model:t,messages:[{role:"system",content:"你是一个专业的HR助理，只输出有效的JSON格式，不要有任何额外文字。"},{role:"user",content:e}],temperature:.7,max_tokens:2e3})});if(!n.ok){let e=await n.text();throw Error(`SiliconFlow API error: ${n.status} - ${e}`)}return(await n.json()).choices[0].message.content}function u(e,t){return t.some(t=>e.includes(t))}function h(e,t,n){return Math.round(10*Math.min(n,Math.max(t,e)))/10}function p(e,t){return((e+t)%100-50)/100}async function m(e){try{let t,n;let r=await e.json(),a=`你是一个专业的招聘HR分析助手。根据以下面试信息，分析候选人在以下五个维度的能力评分（1-10分，保留1位小数）：
1. 沟通表达
2. 技术基础
3. 项目深度
4. 岗位匹配
5. 成长潜力

面试记录：${r.interview_record}
HR评价（优点）：${r.hr_evaluation.strengths}
HR评价（不足）：${r.hr_evaluation.weaknesses}
岗位：${r.position}

请以JSON格式输出，包含：communication, technical, project_depth, job_match, growth_potential
只输出JSON，不要有其他内容。`,o=`你是一个专业的HR沟通顾问。请分析以下HR评价中的措辞是否存在情绪风险。

评分标准（0-100）：
- 0-30：低风险
- 31-60：中风险
- 61-100：高风险

HR评价（优点）：${r.hr_evaluation.strengths}
HR评价（不足）：${r.hr_evaluation.weaknesses}

请以JSON格式输出：score, level(low/medium/high), warnings数组, suggestions数组。只输出JSON。`;try{let[e,r]=await Promise.all([c(a),c(o)]);t=JSON.parse(e),n=JSON.parse(r)}catch{t=function(e,t,n){let r=(e+t+n).toLowerCase(),a=function(e){let t=0;for(let n=0;n<e.length;n++)t=(t<<5)-t+e.charCodeAt(n),t&=t;return Math.abs(t)}(e.slice(0,20));return{communication:h(7+(u(r,["表达","沟通","清晰","逻辑"])?1:0)-(u(r,["结巴","紧张"])?.5:0)+p(a,0),1,10),technical:h(6+(u(r,["算法","系统","扎实","熟练"])?1:0)-(n.includes("薄弱")?1:0)+p(a,1),1,10),projectDepth:h(6+(u(r,["复杂","上线","交付"])?.8:0)+p(a,2),1,10),jobMatch:h(6.5+(u(r,["匹配","对口"])?.5:0)-(u(r,["差距","不足"])?.3:0)+p(a,3),1,10),growthPotential:h(7.5+(u(r,["学习","潜力","积极"])?1:0)+p(a,4),1,10)}}(r.interview_record,r.hr_evaluation.strengths,r.hr_evaluation.weaknesses),n=function(e,t){let n=(e+t).toLowerCase(),r=20,a=[],o=[];for(let[e,t]of[["不够",8],["较弱",10],["不足",6],["缺乏",12],["差",15],["失败",10],["不合适",8],["基础薄弱",10],["没有经验",10],["有问题",15],["不适合",10],["不行",15]])n.includes(e)&&(r+=t,a.push(`检测到"${e}"，可能引起候选人不安`));return a.length>0&&(o.push("建议使用更温和的表达方式"),o.push("补充具体案例会让反馈更有建设性")),{score:Math.min(100,Math.max(0,r)),level:r>60?"high":r>30?"medium":"low",warnings:a,suggestions:o}}(r.hr_evaluation.strengths,r.hr_evaluation.weaknesses)}let s=[];for(let{kw:e,dim:t,label:n}of[{kw:["表达","沟通"],dim:"communication",label:"沟通表达"},{kw:["算法","技术"],dim:"technical",label:"技术基础"},{kw:["项目","复杂"],dim:"projectDepth",label:"项目深度"},{kw:["匹配"],dim:"jobMatch",label:"岗位匹配"},{kw:["学习","潜力"],dim:"growthPotential",label:"成长潜力"}])e.some(e=>r.hr_evaluation.strengths.includes(e))&&s.push(`${n}良好`);let l=Object.entries(t).filter(([,e])=>e<7).map(([e,t])=>({dimension:e,score:t,description:"communication"===e?"沟通表达有待加强":"technical"===e?"技术基础需要加强":"projectDepth"===e?"项目复杂度偏低":"jobMatch"===e?"与岗位要求存在差距":"成长空间有待观察"}));return i.NextResponse.json({success:!0,candidate_id:r.name,ability_profile:t,emotion_risk:n,strengths:s.length>0?s:["综合能力良好"],gaps:l})}catch(e){return console.error("Analyze error:",e),i.NextResponse.json({success:!1,error:"分析失败，请重试"},{status:500})}}let d=new a.AppRouteRouteModule({definition:{kind:o.x.APP_ROUTE,page:"/api/analyze/route",pathname:"/api/analyze",filename:"route",bundlePath:"app/api/analyze/route"},resolvedPagePath:"/Users/liuenze/aibiancheng/项目实战/腾讯/app/api/analyze/route.ts",nextConfigOutput:"",userland:r}),{requestAsyncStorage:w,staticGenerationAsyncStorage:g,serverHooks:v}=d,f="/api/analyze/route";function y(){return(0,s.patchFetch)({serverHooks:v,staticGenerationAsyncStorage:g})}}};var t=require("../../../webpack-runtime.js");t.C(e);var n=e=>t(t.s=e),r=t.X(0,[276,972],()=>n(89011));module.exports=r})();
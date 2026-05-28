"use strict";(()=>{var e={};e.id=897,e.ids=[897],e.modules={20399:e=>{e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},30517:e=>{e.exports=require("next/dist/compiled/next-server/app-route.runtime.prod.js")},46535:(e,t,o)=>{o.r(t),o.d(t,{originalPathname:()=>g,patchFetch:()=>x,requestAsyncStorage:()=>h,routeModule:()=>l,serverHooks:()=>m,staticGenerationAsyncStorage:()=>d});var r={};o.r(r),o.d(r,{POST:()=>c});var s=o(49303),n=o(88716),i=o(60670),a=o(87070);let p=process.env.SILICONFLOW_API_KEY||"sk-zddjlxrxananyhxhdwsthmetptjyyssvsrbpbhcehulytmkx";async function u(e){let t=await fetch("https://api.siliconflow.cn/v1/chat/completions",{method:"POST",headers:{Authorization:`Bearer ${p}`,"Content-Type":"application/json"},body:JSON.stringify({model:"deepseek-ai/DeepSeek-V3",messages:[{role:"system",content:"你是一个HR Copilot助手，只输出有效的JSON格式。"},{role:"user",content:e}],temperature:.5,max_tokens:1e3})});if(!t.ok)throw Error(`SiliconFlow API error: ${t.status}`);return(await t.json()).choices[0].message.content}async function c(e){try{let t;let{text:o}=await e.json(),r=`你是一个HR Copilot助手。请分析以下HR正在撰写的措辞：

输入："${o}"

请分析：
1. 是否存在情绪风险（0-100），越高风险越大
2. 是否有不当措辞需要修改
3. 提供优化建议

请以JSON格式输出：
{
  "risk_score": 风险分数(0-100),
  "warnings": ["警告列表"],
  "suggestions": ["建议列表"]
}

只输出JSON，不要有其他内容。`;try{let e=await u(r);t=JSON.parse(e)}catch{t=function(e){let t=e.toLowerCase(),o=0,r=[],s=[];for(let[e,s]of[["不适合",'建议改为"与岗位要求存在差距"'],["能力差","直接批评可能伤害候选人感受，建议使用更建设性的语言"],["基础弱",'可改为"基础需要进一步提升"'],["不合格",'"不合格"过于绝对，建议具体说明哪些方面不符'],["表现不好","建议具体指出哪些方面可以改进"],["没经验",'可改为"经验有待积累"']])t.includes(e)&&(o+=20,r.push(`检测到"${e}"——${s}`));return o>60?s.push("建议使用更温和、更建设性的表达方式"):o>30?s.push("整体表达尚可，可以更具体一些"):0===r.length&&s.push("表达已经很好！继续保持。"),{risk_score:Math.min(100,Math.max(0,o)),warnings:r,suggestions:s}}(o)}return a.NextResponse.json(t)}catch(e){return console.error("Copilot error:",e),a.NextResponse.json({risk_score:0,warnings:[],suggestions:["分析失败，请重试"]},{status:500})}}let l=new s.AppRouteRouteModule({definition:{kind:n.x.APP_ROUTE,page:"/api/copilot/route",pathname:"/api/copilot",filename:"route",bundlePath:"app/api/copilot/route"},resolvedPagePath:"/Users/liuenze/aibiancheng/项目实战/腾讯/app/api/copilot/route.ts",nextConfigOutput:"",userland:r}),{requestAsyncStorage:h,staticGenerationAsyncStorage:d,serverHooks:m}=l,g="/api/copilot/route";function x(){return(0,i.patchFetch)({serverHooks:m,staticGenerationAsyncStorage:d})}}};var t=require("../../../webpack-runtime.js");t.C(e);var o=e=>t(t.s=e),r=t.X(0,[276,972],()=>o(46535));module.exports=r})();
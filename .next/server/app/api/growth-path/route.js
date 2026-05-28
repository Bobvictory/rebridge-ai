"use strict";(()=>{var e={};e.id=713,e.ids=[713],e.modules={20399:e=>{e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},30517:e=>{e.exports=require("next/dist/compiled/next-server/app-route.runtime.prod.js")},95141:(e,t,r)=>{r.r(t),r.d(t,{originalPathname:()=>g,patchFetch:()=>y,requestAsyncStorage:()=>u,routeModule:()=>d,serverHooks:()=>m,staticGenerationAsyncStorage:()=>h});var o={};r.r(o),r.d(o,{POST:()=>l});var s=r(49303),i=r(88716),a=r(60670),n=r(87070);let p=process.env.SILICONFLOW_API_KEY||"sk-zddjlxrxananyhxhdwsthmetptjyyssvsrbpbhcehulytmkx";async function c(e){let t=await fetch("https://api.siliconflow.cn/v1/chat/completions",{method:"POST",headers:{Authorization:`Bearer ${p}`,"Content-Type":"application/json"},body:JSON.stringify({model:"deepseek-ai/DeepSeek-V3",messages:[{role:"system",content:"你是一个职业发展顾问，只输出有效的JSON格式。"},{role:"user",content:e}],temperature:.7,max_tokens:2500})});if(!t.ok)throw Error(`SiliconFlow API error: ${t.status}`);return(await t.json()).choices[0].message.content}async function l(e){try{let s;let i=await e.json(),a=i.gaps.map(e=>`方向：${e.dimension}，描述：${e.description}，分数：${e.score}`).join("；"),p=`你是一个职业发展顾问。基于以下候选人的不足之处，为其制定成长路径。

候选人：${i.candidate_name}
应聘岗位：${i.position}
不足之处：${a}
能力画像：${JSON.stringify(i.ability_profile)}

请生成：
1. 针对每个不足的具体学习资源推荐
2. 一个30天成长计划，分4周，每周包含theme, goals数组, resources数组
3. 总体总结

请以JSON格式输出，结构如下：
{
  "candidate_id": "候选人ID",
  "recommendations": [{ "gap": "不足描述", "priority": "high/medium/low", "learning_paths": [{"title": "标题", "type": "course/book/project/article", "description": "描述"}], "suggested_project": "项目建议" }],
  "thirty_day_plan": [{"week": 1, "theme": "主题", "goals": ["目标1"], "resources": [{"title": "资源", "type": "类型", "description": "描述"}]}],
  "overall_summary": "总结"
}

只输出JSON，不要有其他内容。`;try{let e=await c(p);s=JSON.parse(e)}catch{var t,r,o;t=i.candidate_name,r=i.position,o=i.gaps,s={candidate_id:t,recommendations:o.map(e=>({gap:e.description,priority:e.score<6?"high":"medium",learning_paths:[{title:"系统课程学习",type:"course",description:"在线平台系统课程"},{title:"实战项目练习",type:"project",description:"动手完成真实项目"},{title:"相关书籍阅读",type:"book",description:"经典书籍深入学习"}],suggested_project:`完成一个${r}相关的完整项目`})),thirty_day_plan:[{week:1,theme:"基础夯实",goals:["制定学习计划","基础知识梳理","完成练习题"],resources:[{title:"官方文档",type:"article",description:"技术文档"}]},{week:2,theme:"专项提升",goals:["重点突破核心技能","完成专项练习","理解底层原理"],resources:[{title:"进阶课程",type:"course",description:"进阶内容"}]},{week:3,theme:"项目实战",goals:["完成一个小项目","总结项目经验","优化代码质量"],resources:[{title:"开源项目",type:"project",description:"参与贡献"}]},{week:4,theme:"综合提升",goals:["查漏补缺","模拟面试训练","准备下一轮面试"],resources:[{title:"面试题库",type:"article",description:"高频面试题"}]}],overall_summary:`根据${t}的能力画像，建议重点提升技术基础和项目经验。通过系统的学习和实践，预计3-6个月后可达到${r}岗位要求。`}}return n.NextResponse.json({success:!0,growth_path:s})}catch(e){return console.error("Growth path error:",e),n.NextResponse.json({success:!1,error:"生成失败，请重试"},{status:500})}}let d=new s.AppRouteRouteModule({definition:{kind:i.x.APP_ROUTE,page:"/api/growth-path/route",pathname:"/api/growth-path",filename:"route",bundlePath:"app/api/growth-path/route"},resolvedPagePath:"/Users/liuenze/aibiancheng/项目实战/腾讯/app/api/growth-path/route.ts",nextConfigOutput:"",userland:o}),{requestAsyncStorage:u,staticGenerationAsyncStorage:h,serverHooks:m}=d,g="/api/growth-path/route";function y(){return(0,a.patchFetch)({serverHooks:m,staticGenerationAsyncStorage:h})}}};var t=require("../../../webpack-runtime.js");t.C(e);var r=e=>t(t.s=e),o=t.X(0,[276,972],()=>r(95141));module.exports=o})();
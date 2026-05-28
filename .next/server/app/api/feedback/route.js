"use strict";(()=>{var e={};e.id=573,e.ids=[573],e.modules={20399:e=>{e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},30517:e=>{e.exports=require("next/dist/compiled/next-server/app-route.runtime.prod.js")},2040:(e,t,r)=>{r.r(t),r.d(t,{originalPathname:()=>$,patchFetch:()=>y,requestAsyncStorage:()=>l,routeModule:()=>u,serverHooks:()=>m,staticGenerationAsyncStorage:()=>h});var s={};r.r(s),r.d(s,{POST:()=>d});var a=r(49303),n=r(88716),o=r(60670),i=r(87070);let c=process.env.SILICONFLOW_API_KEY||"sk-zddjlxrxananyhxhdwsthmetptjyyssvsrbpbhcehulytmkx";async function p(e){let t=await fetch("https://api.siliconflow.cn/v1/chat/completions",{method:"POST",headers:{Authorization:`Bearer ${c}`,"Content-Type":"application/json"},body:JSON.stringify({model:"deepseek-ai/DeepSeek-V3",messages:[{role:"system",content:"你是一个高情商的HR沟通专家。"},{role:"user",content:e}],temperature:.8,max_tokens:1500})});if(!t.ok)throw Error(`SiliconFlow API error: ${t.status}`);return(await t.json()).choices[0].message.content}async function d(e){try{let t;let r=await e.json(),s="warm"===r.style?"温暖型":"professional"===r.style?"专业型":"成长型",a=`你是一个高情商的HR沟通专家。请为以下候选人生成一封求职反馈信。

风格：${s}
岗位：${r.position}
候选人姓名：${r.candidate_name}
核心优势：${r.strengths.join("、")}
核心不足：${r.gaps.join("、")}
岗位匹配度：${r.match_score}/10

风格说明：
- 温暖型：语气温和，强调人文关怀，用"同学"称呼，适合校招生
- 专业型：客观陈述，信息全面，用"您"称呼，适合社招
- 成长型：聚焦候选人成长，给出具体建议和资源，适合有潜力的候选人

要求：
1. 开头表达感谢，称呼候选人
2. 肯定候选人的1-2个具体优点
3. 客观说明未通过的原因（要具体，不要笼统）
4. 给出建设性的成长建议
5. 表达对候选人未来的期待
6. 结尾友好祝福
7. 不要使用任何消极、否定、绝对化的措辞

请生成一封完整、得体、有温度的反馈信。`;try{t=await p(a)}catch{t=function(e,t,r,s,a){let n=r.slice(0,3).join("、")||"综合能力",o=s[0]||"相关技能",i=s[1]||"实战经验",c={warm:`亲爱的${e}同学：

你好呀！非常感谢你认真参与了${t}岗位的面试，与你交流的过程非常愉快~

我们看到了你身上很多闪光的优点：${n}。这些都让我们印象深刻！

关于这次面试，我们综合评估后认为，你在${t}方面的经验还需要进一步积累，特别是在${o}方面。建议你继续深耕这个方向，多积累一些实战项目经验。

不过别灰心哦！每一次面试都是成长的机会。我们相信，随着经验的积累，你一定会越来越棒的！

如果未来有合适的机会，我们非常期待再次与你相遇~

加油！

—— HR 团队`,professional:`${e}，您好！

感谢您参加${t}岗位的面试。

【评估结果】
经过面试评估，您在本次面试中展现出良好的${n}，但在与岗位要求的匹配度方面仍有一定提升空间。

【主要差距】
• ${o}
• ${i}

【建议方向】
建议您在相关方面继续加强，同时保持对行业动态的关注。

【后续机会】
我们已将您纳入人才库，后续如有合适岗位会第一时间联系您。

感谢您的理解与支持！

—— HR 团队`,growth:`${e}，你好！

感谢你参加${t}岗位的面试。收到了很多关于你的正面反馈！

【你的优势】
✓ ${n}

【成长建议】
经过分析，我们建议你在以下几个方面重点提升：

📚 ${o}
推荐学习：系统课程 + 开源项目参与
建议项目：完成一个端到端的实践项目

📚 ${i}
推荐学习：专项训练营
建议项目：参加竞赛锻炼

【30天行动计划】
Week 1-2：打好基础，完成核心知识点梳理
Week 3-4：完成实战项目，积累项目经验

【关于机会】
我们非常看好你的潜力！建议3-6个月后再来挑战，届时你一定会更加出色。

期待未来再相遇！

—— HR 团队`};return c[a]||c.warm}(r.candidate_name,r.position,r.strengths,r.gaps,r.style)}return i.NextResponse.json({success:!0,feedback:t,style:r.style,candidate_id:r.candidate_id})}catch(e){return console.error("Feedback error:",e),i.NextResponse.json({success:!1,error:"生成失败，请重试"},{status:500})}}let u=new a.AppRouteRouteModule({definition:{kind:n.x.APP_ROUTE,page:"/api/feedback/route",pathname:"/api/feedback",filename:"route",bundlePath:"app/api/feedback/route"},resolvedPagePath:"/Users/liuenze/aibiancheng/项目实战/腾讯/app/api/feedback/route.ts",nextConfigOutput:"",userland:s}),{requestAsyncStorage:l,staticGenerationAsyncStorage:h,serverHooks:m}=u,$="/api/feedback/route";function y(){return(0,o.patchFetch)({serverHooks:m,staticGenerationAsyncStorage:h})}}};var t=require("../../../webpack-runtime.js");t.C(e);var r=e=>t(t.s=e),s=t.X(0,[276,972],()=>r(2040));module.exports=s})();
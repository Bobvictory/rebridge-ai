[技术方案报告.md](https://github.com/user-attachments/files/28395859/default.md)
# ReBridge AI 技术方案报告

**项目**：ReBridge AI（Rejected ≠ End）—— 候选人体验智能平台
**版本**：2.1
**日期**：2026-05-28
**仓库**：https://github.com/Bobvictory/rebridge-ai
**演示**：https://rebridge-ai.vercel.app
**技术栈**：Next.js 14 + React + Tailwind CSS + SiliconFlow API (DeepSeek V3)

---

## 一、项目概述

ReBridge AI 是一款专为 HR 场景设计的候选人体验优化平台。传统招聘流程中，超过67%的候选人在面试后从未收到任何反馈，82%的候选人对企业招聘体验感到不满。这种"沉默式拒绝"严重损害了雇主品牌，也导致企业失去了与优秀人才建立长期联系的机会。

ReBridge AI 聚焦于**未录取候选人**这一被忽视的群体，践行"Rejected ≠ End"核心理念——拒绝不等于终结。通过 AI 技术，平台为每一位参与面试的候选人自动生成：可量化的五维能力画像、有温度的情绪安全反馈、针对性的30天成长路径，以及可持续管理的人才池储备。平台同时充当 HR Copilot，在措辞层面实时检测情绪风险并提供优化建议，大幅降低沟通负担。

对于 HR 团队而言，ReBridge AI 将原本需要逐一撰写、耗时费力的个性化反馈工作压缩至分钟级完成，既提升了候选人体验，又保护了雇主品牌，还为未来岗位储备了人才资产。

---

## 二、问题诊断

### 核心问题

新候选人录入后持续停留在"待分析"阶段，无法进入已分析模块；刷新页面后录入数据全部丢失；人才池移除操作无效；新候选人缺少岗位推荐和匹配度信息。

### 根因分析

**① React 闭包陷阱**
`analyzeCandidate(id)` 内部通过 `candidates.find()` 从 state 数组查找候选人。`useCallback` 封装使闭包捕获旧数组，React 批量更新导致 `find` 返回 `undefined`，函数静默退出。

**② 数据无持久化**
所有候选人数据存储在 React state（内存），刷新页面即清空，Vercel 每次冷启动也丢失数据。

**③ LLM 返回格式不健壮**
DeepSeek V3 有时返回 markdown 包裹的 JSON（```json...```），`JSON.parse` 直接抛异常，成长路径失败时 `throw Error` 导致流程中断。

**④ 新候选人和 demo 候选人不一致**
分析完成后未写入 `recommendedPosition`、`matchScore`、`poolTags` 等字段，导致人才池卡片显示不完整。

**⑤ 移除操作实际生效但被持久化覆盖**
`updateCandidate` 通过闭包 `setCandidates` 更新，`localStorage` 持久化时序问题可能导致操作被旧数据覆盖。

---

## 三、方案设计

### 架构修复

| 策略 | 做法 |
|------|------|
| 消除闭包依赖 | `analyzeCandidate(id)` → `analyzeCandidate(candidate)`，调用方直接传入候选人对象 |
| localStorage 持久化 | 页面加载时从 localStorage 恢复数据；每次 candidates 变更自动同步写入 |
| 强化错误可观测性 | catch 中添加 `console.error`；所有 API 增加 `safeParseJSON` 自动剥离 markdown |
| 完善候选人字段 | 分析完成后自动计算 `matchScore`、`recommendedPosition`、`poolTags` |
| 修复移除人才池 | 配合持久化，`updateCandidate` 使用内部 `_setCandidates` 直接操作，绕过闭包闭锁 |

### 功能修复

- **成长路径英文** → API 提示词强制"所有内容必须是中文"
- **人才池无法加入** → 成长页按钮先更新状态再跳转；筛选条件取消 `poolTags` 强制要求
- **移除人才池无效** → `setCandidates` wrapper 绕过闭包闭锁，配合持久化生效
- **刷新数据丢失** → localStorage 自动读写，页面刷新和 Vercel 冷启动均保留数据

---

## 四、AI 工具选型

### 硅基流动 + DeepSeek V3

- **合规**：国内服务，数据无跨境风险
- **中文强**：DeepSeek V3 中文语义理解出色，HR 场景术语把握准确
- **成本低**：约为 GPT-4 的 1/10
- **集成简**：标准 RESTful API + Next.js API Routes 无缝对接

### Prompt 策略
- 要求直接输出 JSON（无 markdown 包裹）
- 温度参数 `temperature=0.3` 减少随机性
- 强制中文输出约束

---

## 五、关键配置

### 环境变量
```
SILICONFLOW_API_KEY=sk-zddjlxrxananyhxhdwsthmetptjyyssvsrbpbhcehulytmkx
```
获取：siliconflow.cn → 注册 → API Key 管理 → 创建密钥。
Vercel 部署需在 Settings → Environment Variables 中添加同名变量。

### 核心 API

| 端点 | 功能 | 降级策略 |
|------|------|----------|
| `/api/analyze` | 能力分析 + 情绪检测 | Mock 算法兜底 |
| `/api/feedback` | 三种风格反馈信 | 本地模板兜底 |
| `/api/growth-path` | 成长路径生成（中文） | 默认成长计划兜底 |
| `/api/copilot` | 措辞风险检测 | 关键词匹配兜底 |

---

## 六、迭代记录

| 版本 | 日期 | 变更内容 |
|------|------|----------|
| v1.0 | 2026-05-28 | 初始功能上线 |
| v2.0 | 2026-05-28 | 修复候选人分析卡住；成长路径中文输出；人才池加入逻辑 |
| v2.1 | 2026-05-28 | 新增 localStorage 持久化；修复移除人才池；补全候选人字段 |

**核心变更文件：**

- `lib/AppContext.tsx` — 重构 analyzeCandidate（传对象）；localStorage 持久化；补全 matchScore/recommendedPosition/poolTags
- `app/api/analyze/route.ts` — safeParseJSON + Mock 兜底
- `app/api/growth-path/route.ts` — 强制中文输出
- `app/growth/page.tsx` — 修复加入人才池按钮逻辑
- `app/pool/page.tsx` — 放宽候选人筛选条件

---

## 七、效果评估

| 测试场景 | 修复前 | 修复后 |
|----------|--------|--------|
| 新候选人自动分析 | 卡在待分析 | 正常完成 |
| 成长路径语言 | 英文混杂 | 全中文 |
| 加入人才池 | 跳转后无此人 | 正确显示 |
| 移除人才池 | 无效静默失败 | 正确移除 |
| 刷新页面 | 数据全部丢失 | 完整保留 |

**健壮性提升**：API 失败从"静默崩溃"→"优雅降级"；LLM 格式异常从"直接中断"→"自动修复 + 兜底"；数据持久化消除刷新丢失风险。

---

## 八、仓库与公网链接

- **GitHub 仓库**：https://github.com/Bobvictory/rebridge-ai
- **在线演示**：https://rebridge-ai.vercel.app

---


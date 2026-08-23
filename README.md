# Content Pulse - AI 内容增长双 Agent Demo

这是为增长运营场景设计的可运行 MVP，包含两个相互独立的 Agent 工作流：

1. **X 分发优化与账号健康 Agent**：结合待发布内容、目标受众和账号历史表现，输出发布决策、内容评分、风险提示与改写建议。
2. **爆款内容拆解与二次创作 Agent**：对比爆款与同账号普通内容，识别增长驱动因素，输出可复用结构、风险提示和三条差异化原创候选。

## 当前版本

当前支持双模式：配置模型 API 时优先使用真实 AI；没有 Key、余额不足、限流或接口异常时自动切回本地规则引擎。规则会根据内容长度、数字 Hook、疑问表达、强 CTA 和效果性承诺动态计算，确保离线时仍可使用。

项目内置 6 条 Rowan Cheung（@rowancheung）公开内容快照，包含原文、中文释义、原始 X 链接、浏览与互动指标、采集时间。数据来自公开页面快照，可能随时间变化，不代表 X 官方 API 实时结果。

两个 Agent 均包含：

- 内容输入与示例数据；
- 规则预检、语义分析、账号基线对比；
- 结构化评分、判断依据与风险解释；
- 人工批准/驳回节点；
- 明确标注不执行自动发布。

## 可选：接入模型 API

复制 `.env.example` 为 `.env`，填写自己的 Key。OpenRouter/Groq 等 Chat Completions 兼容接口使用 `AI_API_STYLE=chat`；融川 Responses API 使用 `AI_API_STYLE=responses`。真实 Key 不得提交到 GitHub。

## 本地运行

需要 Node.js 22.13 或更高版本。

```bash
pnpm install
pnpm dev
```

根据终端显示的本地地址在浏览器打开页面。

## 设计原则

- **业务判断优先**：规则计算与大模型分析共同参与决策，避免只生成泛泛文案。
- **可解释输出**：评分、判断依据、风险与建议版本分层呈现。
- **人工审核兜底**：Agent 只辅助决策，涉及发布、品牌表达和效果性数据时必须由运营人员确认。
- **渐进式接入**：Mock 与真实 API 使用相同输出结构，便于后续低成本联调。

## 已知局限

- 公开数据是带时间戳的人工快照，不是 X 官方 API 实时数据；
- 数据量较小且发布时间并非完全一致，结果用于方法验证，不能证明因果；
- 未接入真实 X 账号或自动发布权限；
- 效果性数据、事实陈述和平台合规仍需人工核验。

## 后续优化

1. 接入公司提供的模型 API，并要求模型输出固定 JSON；
2. 加入真实公开数据或脱敏账号数据；
3. 建立小型人工标注测试集，评估风险识别准确率和建议采纳率；
4. 记录批准、修改和驳回反馈，用于后续提示词与规则迭代。

## 开源参考与致谢

本项目为独立实现的轻量 Demo，业务规则与工作流设计参考了以下 MIT 开源资料：

- [x-post-generator-skill](https://github.com/jnkindi/x-post-generator-skill)：X 内容 Hook、反诱导、平台适配与发布前检查方法；
- [x-algorithm-playbook](https://github.com/tang-vu/x-algorithm-playbook)：X 推荐信号、内容优化、互动与账号风险规则；
- [LangChain Social Media Agent](https://github.com/langchain-ai/social-media-agent)：Human-in-the-loop 审核流程设计。

参考项目未被整体复制；本仓库的页面、数据结构和双 Agent 产品流程针对本次题目独立编写。各参考项目版权归原作者所有。

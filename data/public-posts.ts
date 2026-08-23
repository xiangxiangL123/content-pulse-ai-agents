export type PublicPost = {
  id: string; publishedLabel: string; text: string; translation: string; url: string;
  replies: number; reposts: number; likes: number; views: number; bookmarks: number;
  tag: "high" | "baseline";
};

export const DATASET_META = {
  creator: "Rowan Cheung", handle: "@rowancheung",
  profile: "https://x.com/rowancheung", capturedAt: "2026-08-23",
  snapshotSource: "https://mobile.twstalker.com/rowancheung",
  note: "公开页面快照；互动数据会随时间变化，不能视为 X 官方 API 实时结果。",
};

export const PUBLIC_POSTS: PublicPost[] = [
  {id:"2084309914122621110",publishedLabel:"约 3 周前",text:"Reminder to go touch grass. A scientist in Japan demonstrated that the air inside a forest strengthens your immune system for a full month. The study is incredibly fascinating...",translation:"提醒你出去亲近自然。一位日本科学家发现，森林中的空气可能让免疫系统增强整整一个月，并用实验过程和对照结果展开说明。",url:"https://x.com/rowancheung/status/2084309914122621110",replies:451,reposts:8000,likes:35000,views:1700000,bookmarks:15000,tag:"high"},
  {id:"2083971684558848500",publishedLabel:"约 3 周前",text:"We just launched the Reddit for AI use cases. A place for builders to learn from other builders on how they're using AI to get ahead in life, work, and business. The submissions have been INCREDIBLE so far.",translation:"我们刚刚上线了一个‘AI 用例版 Reddit’，让实践者互相学习如何在生活、工作和商业中使用 AI；目前收到的案例非常精彩。",url:"https://x.com/rowancheung/status/2083971684558848500",replies:38,reposts:26,likes:381,views:118000,bookmarks:796,tag:"high"},
  {id:"2086870148091449590",publishedLabel:"约 2 周前",text:"A missile engineer got tired of mosquitoes... so he built an autonomous drone that hunts them. Malaria kills over 600,000 people every year, most of them children under 5, so this could save millions of lives.",translation:"一位导弹工程师受够了蚊子，于是做出自动追踪蚊虫的无人机。内容用疟疾死亡数据建立重要性，再解释产品原理与尚未验证的局限。",url:"https://x.com/rowancheung/status/2086870148091449590",replies:60,reposts:40,likes:475,views:90000,bookmarks:170,tag:"baseline"},
  {id:"2087204267568615724",publishedLabel:"约 2 周前",text:"Open source is so back. Zuck just announced Meta is opening the weights for Muse Glimmer... But a year ago, everyone doubted Meta's position in the AI race.",translation:"开源模型强势回归。扎克伯格宣布开放 Muse Glimmer 权重，内容随后用一年前的质疑制造反差，并引用访谈解释 Meta 的重建过程。",url:"https://x.com/rowancheung/status/2087204267568615724",replies:45,reposts:19,likes:163,views:53000,bookmarks:44,tag:"baseline"},
  {id:"2084666021605212354",publishedLabel:"约 3 周前",text:"On AI taking jobs: A farmer from 50 years ago would say your job today isn't real work. When I interviewed Sam Altman, this was how he explained the future of work...",translation:"谈 AI 是否抢走工作：50 年前的农民可能认为今天的许多工作不算真正劳动。内容借 Sam Altman 的访谈，用历史视角讨论未来工作。",url:"https://x.com/rowancheung/status/2084666021605212354",replies:42,reposts:19,likes:98,views:42000,bookmarks:36,tag:"baseline"},
  {id:"2089377724372762697",publishedLabel:"约 5 天前",text:"Researchers just built a floating robot. It drifts through a room and communicates with movement. In demos, it worked as an alarm clock, a study buddy, and even a dance partner.",translation:"研究者造出了一种漂浮机器人，它通过动作交流；演示中可以充当闹钟、学习伙伴、活动提醒甚至舞伴。",url:"https://x.com/rowancheung/status/2089377724372762697",replies:25,reposts:6,likes:66,views:22000,bookmarks:10,tag:"baseline"},
];

export const engagementRate = (post: PublicPost) => ((post.likes + post.replies + post.reposts) / Math.max(post.views, 1)) * 100;

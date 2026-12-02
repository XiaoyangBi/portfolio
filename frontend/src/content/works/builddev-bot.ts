import type { WorkSource } from '../schema'

// 依据 BuildDev.Bot 的 README、实际运行详情和 2026-12-02 的 backend/evals/REPORT.zh-CN.md。
export const buildDevBot: WorkSource = {
  slug: 'builddev-bot',
  title: 'BuildDev.Bot',
  subtitle: '面向开发者的桌面 Personal Agent。它用分层长期记忆保存你的偏好和各个项目的约定。回到任务时，你能看清这次用到了哪些记忆和工具结果。',
  status: 'published',
  state: '开发中',
  featured: true,
  order: 0,
  category: 'agent',
  origin: 'personal',
  role: '产品设计与开发',
  start: '2026',
  summary: '我想要一个能陪我长期做项目的助手。回到搁置的任务时，它能接上上次的进度；切换仓库时，它能分清我的个人偏好和这个项目自己的约定。',
  problem: '同一句“继续昨天的任务”，可能涉及长期偏好、仓库约定和上一轮的工具结果。开发者需要知道助手这次带上了什么，才能纠正过期的记忆，放心地把任务交给它。',
  decisions: [
    { title: '让不同层的记忆各有归属', why: '核心记忆保留长期偏好，项目 Wiki 记录仓库约定，任务规格保存这次工作的目标和验收条件。候选记忆经过确认才会在之后的对话里使用。' },
    { title: '让当前任务的上下文看得见', why: '运行详情列出召回的记忆、上下文的 Token 估算和工具调用。助手沿用了错误约定时，可以追溯到来源并修订。' },
  ],
  contributions: ['把记忆确认、对话执行和运行回放串进桌面工作台。', '为代码交付和记忆检索设计回归用例，并用同一模型直接答题作对照。'],
  outcomes: [
    '在更新器修复任务中，助手经一次写入审批修正版本排序，落盘代码通过 7 项验收检查。',
    '抽取的 8 道 HumanEval 题中，工作台与直接调用模型均通过 8 道。工作台记录了执行过程，这一轮的总 token 用量约为直接调用的 4.27 倍。',
  ],
  metrics: [],
  stack: ['Electron', 'React', 'TypeScript', 'Python', 'SQLite'],
  tags: ['个人 Agent', '长期记忆', '开发者工具'],
  links: [],
  cover: {
    src: '/works/builddev-bot/run-context.jpg', width: 1326, height: 737,
    caption: '我在运行详情里回看一次九步任务。点到第 9 步时，可以看到模型收到了 21,591 个 token。',
  },
  gallery: [{
    src: '/works/builddev-bot/context-layers.jpg', width: 1326, height: 411,
    caption: '展开同一步的模型输入，可以看到已载入的系统指令、已审核的核心记忆和长期记忆索引。项目 Wiki 在这一步为空。',
  }],
}

import type { WorkSource } from '../schema'

// 依据 BuildDev.Bot 的 README、对话工作台截图和 2026-12-02 的 backend/evals/REPORT.zh-CN.md。
export const buildDevBot: WorkSource = {
  slug: 'builddev-bot',
  title: 'BuildDev.Bot',
  subtitle: '开发者的桌面 Agent，记住项目约定，也能解释每一步做了什么。',
  status: 'published',
  state: '开发中',
  featured: true,
  order: 0,
  category: 'agent',
  origin: 'personal',
  role: '产品设计与开发',
  start: '2026',
  summary: '换个会话继续写代码时，我希望助手还记得这个仓库怎么跑测试。万一它用错了约定，我也想知道它从哪里读到这条记忆，并能纠正它。',
  problem: '开发者常在多个仓库之间切换。同一句“帮我跑测试”，在不同仓库里可能对应不同命令。助手如果只给最后的答案，就很难判断它用的是哪条项目约定、读了哪份日志。',
  decisions: [
    { title: '让用户决定什么值得记', why: '新记忆先作为候选保存，确认后才按项目或会话范围使用。用户可以回到原话，核对并修订这条约定。' },
    { title: '把执行过程留给用户复查', why: '在运行详情里展示召回的记忆、工具调用与上下文用量。结果有偏差时，可以沿着记录找到出错的步骤。' },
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
  cover: { src: '/works/builddev-bot/workspace.jpg', width: 1440, height: 900, caption: '在对话工作台追问测试失败的原因，右侧保留这次运行的任务记录。' },
}

/**
 * [INPUT]: 依赖 @/types 的 SiteData 与 ./schema 的 WORK_CATEGORIES
 * [OUTPUT]: 导出 assetUrl（静态资源前缀）、CONTACTS、SITE 与 PROFILE
 * [POS]: content 模块的身份层。api/static.ts 用 SITE 响应 site()；首页与关于页直接读 PROFILE。
 *        assetUrl 是 public/ 资源路径的唯一出口：项目站点部署时加 vite base 前缀，根路径部署时原样返回。
 *        CONTACTS 是联系方式的唯一数据源：首页与联系区读全部五项，SITE.settings.contact_methods 由其中有链接的四项生成。
 *        PROFILE 是履历的唯一数据源：经历读 PROFILE.experience，首页与关于页共用同一份。
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */
import type { SiteData } from '@/types'
import { WORK_CATEGORIES } from './schema'

/* ────────────────────────── 静态资源前缀 ────────────────────────── */

/**
 * 给 public/ 下的绝对路径加 vite base 前缀。
 * 根路径部署时 BASE_URL 为 '/' 并返回原值；项目站点部署时为 '/<仓库名>/'。
 * 幂等：已带前缀的入参不重复拼接，供 api/static.ts 与视图共用同一份 PROFILE。
 */
export const assetUrl = (path: string): string => {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '')
  if (!base || path.startsWith(`${base}/`)) return path
  return `${base}${path}`
}

/* ────────────────────────── 联系方式 ────────────────────────── */

/** 首页结语的联系方式。href 为空串时，组件把 value 复制进剪贴板（微信）。 */
export interface ContactLink {
  type: 'email' | 'wechat' | 'github' | 'xiaohongshu' | 'watcha'
  label: string
  value: string
  href: string
  icon: 'mail' | 'phone' | 'github' | 'book-open' | 'eye'
}

/** 逐项核对自 https://bixiaoyang.pages.dev/ 的社交栏（2026-11-06）。微信与手机号相同。 */
export const CONTACTS: readonly ContactLink[] = [
  { type: 'email', label: '邮箱', value: '1531289886@qq.com', href: 'mailto:1531289886@qq.com', icon: 'mail' },
  { type: 'wechat', label: '微信', value: '13313866815', href: '', icon: 'phone' },
  { type: 'github', label: 'GitHub', value: 'XiaoyangBi', href: 'https://github.com/XiaoyangBi', icon: 'github' },
  { type: 'xiaohongshu', label: '小红书', value: '个人主页', href: 'https://www.xiaohongshu.com/user/profile/617529c70000000002027c89', icon: 'book-open' },
  { type: 'watcha', label: '观猹', value: '@10006084', href: 'https://watcha.cn/@10006084', icon: 'eye' },
]

/* ────────────────────────── 站点设置 ────────────────────────── */

export const SITE: SiteData = {
  base_url: '',
  settings: {
    site_name: '毕骁扬',
    person_name: '毕骁扬',
    headline: 'AI 产品，先证明它有用。',
    bio: '做 Agent 系统与 AI 评测，也做给自己用的 AI 工具。',
    current_identity: 'AI 产品经理 · 2027 届 · 厦门大学',
    research_directions: ['Personal agent', 'AI 评测', 'Human-in-the-Loop', '上下文与记忆', '主动性'],
    email: '1531289886@qq.com',
    github_url: 'https://github.com/XiaoyangBi',
    location: '厦门 · 深圳',
    footer_text: '本站基于开源项目 EvidentFolio 改造，作品数据全部来自本人仓库与文档。',
    default_seo_title: 'Bi Xiaoyang—AI，Product，Commerce',
    default_seo_description: '毕骁扬的个人主页：AI 产品经理，2027 届。做 Agent 系统、AI 评测与个人 AI 工具，在 Eazo.AI、腾讯与 MetaGPT 有产品实习经历。',
    primary_language: 'zh-CN',
    music_enabled: false,
    analytics_enabled: false,
    featured_project_count: 5,
    contact_methods: CONTACTS.filter((item) => item.href).map((item) => ({
      type: item.type, label: item.label, value: item.value, url: item.href,
      description: '', icon_asset_uuid: '', icon_name: item.icon, icon_svg: '',
    })),
  },
  categories: Object.entries(WORK_CATEGORIES).map(([slug, item], index) => ({
    uuid: slug,
    slug,
    name: item.name,
    description: item.description,
    sort_order: index,
  })),
  tags: [],
}

/* ────────────────────────── 履历 ────────────────────────── */

export const PROFILE = {
  resumeUrl: assetUrl('/resume-ai-pm.pdf'),
  education: [
    { school: '厦门大学', degree: '硕士 · 自动化（保研）', period: '2024.09 — 2027.06' },
    { school: '厦门大学', degree: '本科 · 人工智能', period: '2020.09 — 2024.06' },
  ],
  experience: [
    {
      org: 'Eazo.AI', role: '增长 & 产品经理', period: '2026.10 — 2026.12', logo: 'eazo',
      summary: '搭建并上线 Eazo.AI 3.0 的记忆系统，随后负责增长。累计托管任务数超过 5 万，关系数超过 10 万。',
    },
    {
      org: '腾讯 · WXG · 微信支付', role: '产品策划', period: '2026.02 — 2026.09', logo: 'wechat-pay',
      summary: '参与「提现笔笔省」的商业模式设计，让用户通过购物或参与银行活动减免零钱提现手续费。前期负责电商搜索功能，后期转向银行合作策略，优化免费提现权益的投放与核销。',
    },
    {
      org: 'MetaGPT', note: '（GitHub 70.1k Stars · 蚂蚁集团领投 A 轮）',
      role: 'AI 产品经理', period: '2025.01 — 2025.05', logo: 'metagpt',
      summary: '设计作品社区的模板功能，让用户从已有作品开始创作。上线首月模板被使用超过 2.8 万次，留存率提升 3.7%。',
    },
    {
      org: '腾讯 · CSIG · AI 工业质检', role: 'AI 产品经理', period: '2024.04 — 2024.08', logo: 'tencent-cloud',
      summary: '参与腾讯云工业质检产品迭代，设计无监督检测和小样本分割功能，让现场团队用更少的样本训练模型。数据标注工作耗时减少 70%。',
    },
  ],
  honors: [
    { name: '字节跳动 AI 全栈挑战赛 · 优秀项目奖', note: 'InsightFlow', year: '2026' },
    { name: '全国大学生「互联网+」大赛 · 福建省金奖 · 全国铜奖', note: '航空发动机智能视觉缺陷检测', year: '2025' },
    { name: '科大讯飞星火杯 · 优秀奖', note: 'LvBanGPT', year: '2024' },
    { name: '美国大学生数学建模竞赛 · F 奖（特等奖提名）', note: '', year: '2023' },
  ],
  skills: [
    '雅思 6.5，有海外交换经历',
    '小红书 AI 领域账号，粉丝 2000+',
    '能写 PRD，也能用 AI Coding 把 PRD 做成可用的 Demo',
  ],
}

/**
 * [INPUT]: 无运行时依赖
 * [OUTPUT]: 导出 HOME（首页文案：首屏、关键数字、关于、经历、写作、作品、联系）
 * [POS]: content 模块的文案层，只被 themes/cosmo/views/CosmoHome.vue 消费。
 *        它是「个人主页」的骨架：首屏一句话 → 关键数字 → 关于 → 经历 → 写作 → 作品 → 联系。
 *        经历与作品的具体条目不写在这里：经历读 PROFILE.experience，作品来自 publicApi。
 *        stats 只放可核对的数字；key='works' 的数值由组件按公开作品数实时填入。
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */

export const HOME = {
  /* ── 首屏 ── */
  hero: {
    eyebrow: 'AI 产品经理 · 2027 届 · 厦门大学',
    name: '毕骁扬',
    intro: '做 Agent 系统与 AI 评测，也做给自己用的 AI 工具。在 Eazo.AI、腾讯、MetaGPT 做过增长、支付与 AI 产品。',
    note: '厦门 · 深圳　|　正在找 2027 届 AI 产品经理的机会',
    primary: '下载简历',
    secondary: '看经历',
  },

  /* ── 关键数字：全部可核对 ── */
  stats: [
    { key: 'experience', value: '4', label: '段 AI 与产品实习' },
    { key: 'works', value: '', label: '个公开的 AI 项目' },
    { key: 'fans', value: '2,000+', label: '小红书 AI 内容粉丝' },
    { key: 'honors', value: '4', label: '项竞赛获奖' },
  ],

  /* ── 关于 ── */
  about: {
    title: '关于',
    body: [
      '本科读人工智能，硕士在厦门大学读自动化（保研），2027 届毕业。',
      '做产品的习惯是先把问题问清楚再动手：用户要什么、成功长什么样、怎么验证。',
      '我也会自己写代码、做评测、搭 Agent。提需求的时候，我知道它在技术上难在哪。',
    ],
  },

  /* ── 经历：条目读 PROFILE.experience ── */
  experience: {
    title: '经历',
    lead: '实习与工作，按时间倒序。',
    more: '完整经历与教育',
  },

  /* ── 写作：逐篇外链 + 常驻入口 ── */
  writing: {
    title: '写作',
    lead: '在小红书分享 AI 产品、Agent 与评测的笔记。',
    profile: '去小红书看我的主页',
  },

  /* ── 作品：首页只留精选 ── */
  works: {
    title: '作品',
    lead: '几件能讲清楚问题、决策与结果的 AI 产品。',
    all: '全部作品',
  },

  /* ── 联系 ── */
  contact: {
    title: '联系',
    lead: '想聊 AI 产品、评测，或者看看有没有合适的机会，都欢迎找我。',
  },
}

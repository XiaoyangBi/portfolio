/**
 * [INPUT]: 无运行时依赖
 * [OUTPUT]: 导出 WritingItem 类型、WRITING_PROFILE（写作主阵地）与 WRITING（逐篇外链卡片）
 * [POS]: content 模块的写作层。本站不存正文：每条都指向站外原文（小红书），只登记标题、摘要、日期与链接。
 *        只登记已公开发布的内容；标题、摘要、日期与原文一致，本站不复制正文。
 *        WRITING_PROFILE 是写作区常驻入口；WRITING 按发布日期倒序排列。
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */

/** 一条站外写作。url 必须指向真实已发布的原文。 */
export interface WritingItem {
  /** YYYY.MM，与原文发布月一致 */
  date: string
  title: string
  /** 一句话摘要，讲清这篇写给谁、解决什么 */
  summary: string
  /** 平台名 */
  source: string
  url: string
}

/** 写作主阵地。写作区顶部常驻入口。 */
export const WRITING_PROFILE = {
  label: '小红书',
  handle: '毕骁扬',
  url: 'https://www.xiaohongshu.com/user/profile/617529c70000000002027c89',
}

/**
 * 逐篇外链卡片，按发布日期倒序。
 * 日期从小红书笔记 ID 的时间戳反推（前 8 位十六进制 = Unix 秒）。
 */
export const WRITING: readonly WritingItem[] = [
  {
    date: '2026.11',
    title: '当前开源 Agent 长期记忆方案怎么选',
    summary: '对比 Mem0、Zep、Letta 等开源长期记忆方案，按场景给出选型建议。',
    source: '小红书',
    url: 'https://www.xiaohongshu.com/discovery/item/6af86345000000002a02fc54?source=webshare&xhsshare=pc_web&xsec_token=ABOctksXXVP-UkODhv1Q__c-EnyW6Hs_aTdDFg27KS9-Q=&xsec_source=pc_share',
  },
  {
    date: '2026.11',
    title: '关于Personal Agent 商业化/价值の一些思考',
    summary: '从付费意愿与使用频次出发，思考 Personal Agent 真正的商业化路径。',
    source: '小红书',
    url: 'https://www.xiaohongshu.com/discovery/item/6ae700eb0000000016019e17?source=webshare&xhsshare=pc_web&xsec_token=ABtSPt5A4QWmDsgMHKRNWYdSabRDvVSnTHufhQhiRPRQc=&xsec_source=pc_share',
  },
  {
    date: '2026.10',
    title: '当前各家个人Agent的记忆系统是如何构建的',
    summary: '拆解主流 Personal Agent 的记忆分层：短期上下文、长期向量库与工作记忆如何协作。',
    source: '小红书',
    url: 'https://www.xiaohongshu.com/discovery/item/6ac49125000000001a02bea6?source=webshare&xhsshare=pc_web&xsec_token=ABL4zul-WJcoXlXcBIFjDzCXTsyF_8TbwDBGcxN6FgPQI=&xsec_source=pc_share',
  },
  {
    date: '2026.10',
    title: '当前如何评测Personal Agent？我会怎么做？',
    summary: '从任务完成率到长程稳定性，给出一套可落地的 Personal Agent 评测框架。',
    source: '小红书',
    url: 'https://www.xiaohongshu.com/discovery/item/6add9da8000000002403abf8?source=webshare&xhsshare=pc_web&xsec_token=ABplRijJgx9P5z1_WJF6i8J-I9pD-pDhnO2BV3jVY1iE0=&xsec_source=pc_share',
  },
  {
    date: '2026.10',
    title: 'Personal Agent终局猜想(二):社交层context',
    summary: '推测 Personal Agent 的下一阶段：社交层上下文如何重塑个体记忆与协作。',
    source: '小红书',
    url: 'https://www.xiaohongshu.com/discovery/item/6ac796af000000001500ee45?source=webshare&xhsshare=pc_web&xsec_token=AB2rkzT1wU1QcLOfHjHDfUITOoC7y-fDIlyfTlZn-YELU=&xsec_source=pc_share',
  },
  {
    date: '2025.12',
    title: '体验几款视频创作agent 我发现一个核心矛盾',
    summary: '体验多款视频创作 Agent 后，发现自动化与创作者掌控感之间的根本矛盾。',
    source: '小红书',
    url: 'https://www.xiaohongshu.com/discovery/item/6943d562000000001e008ec0?source=webshare&xhsshare=pc_web&xsec_token=ABceVLSB6Yz9zY8NyEjJ2zp0qmPGSQOm9nKI1T0eP4m0g=&xsec_source=pc_share',
  },
]

import type { SiteData } from '@/types'
import { HOME } from './home'
import { CONTACTS, PROFILE, SITE, type ContactLink } from './site'
import { WRITING, type WritingItem } from './writing'

const name = 'Bi Xiaoyang'
const identity = 'AI product manager · Class of 2027 · Xiamen University'
const location = 'Xiamen · Shenzhen'

const statLabels: Record<string, string> = {
  experience: 'AI and product internships',
  works: 'public AI projects',
  fans: 'followers on Xiaohongshu',
  honors: 'competition awards',
}

export const EN_HOME: typeof HOME = {
  hero: {
    eyebrow: identity,
    name,
    intro: 'I build agents, evaluate AI systems and make tools for my own work. At Eazo.AI, Tencent and MetaGPT, I worked on growth, payments and AI products.',
    note: `${location} | Open to AI product roles starting in 2027`,
    primary: 'Download résumé (Chinese)',
    secondary: 'See experience',
  },
  stats: HOME.stats.map(item => ({ ...item, label: statLabels[item.key] })),
  about: {
    title: 'About',
    body: [
      'I studied artificial intelligence as an undergraduate. I’m now studying automation at Xiamen University, where I expect to finish my master’s degree in 2027.',
      'Before I design a product, I want to know what people need it to do, what a good result looks like and how we’ll tell if it worked.',
      'I write code, build agents and run evaluations myself. That helps me understand the engineering work behind a product decision.',
    ],
  },
  experience: {
    title: 'Experience',
    lead: 'Internships and product roles, most recent first.',
    more: 'Experience and education',
  },
  writing: {
    title: 'Writing',
    lead: 'I write about AI products, agents and evaluation on Xiaohongshu. The original articles are in Chinese.',
    profile: 'My Xiaohongshu profile',
  },
  works: {
    title: 'Selected projects',
    lead: 'What I set out to solve, the decisions I made and what happened next.',
    all: 'All projects',
  },
  contact: {
    title: 'Get in touch',
    lead: 'I’d love to hear from you about AI products, evaluation or a role where we could work together.',
  },
}

const experience: Record<string, { org: string; note?: string; role: string; summary: string }> = {
  eazo: {
    org: 'Eazo.AI', role: 'Product and growth manager',
    summary: 'Built and launched the memory system for Eazo.AI 3.0, then took on growth. The platform has managed over 50,000 tasks and recorded over 100,000 relationships.',
  },
  'wechat-pay': {
    org: 'Tencent · WXG · WeChat Pay', role: 'Product manager',
    summary: 'Helped design a business model that lets users offset cash withdrawal fees by shopping or taking part in bank promotions. I owned shopping search first, then worked on bank partnerships and how fee waivers were offered and redeemed.',
  },
  metagpt: {
    org: 'MetaGPT', note: '(70.1k GitHub stars · Series A led by Ant Group)', role: 'AI product manager',
    summary: 'Designed templates that let community members build on existing projects. Templates were used over 28,000 times in the first month, and retention rose 3.7%.',
  },
  'tencent-cloud': {
    org: 'Tencent · CSIG · AI quality inspection', role: 'AI product manager',
    summary: 'Designed unsupervised inspection and few-shot segmentation features for Tencent Cloud so factory teams could train models with fewer examples. Data labeling took 70% less time.',
  },
}

export const EN_PROFILE: typeof PROFILE = {
  resumeUrl: PROFILE.resumeUrl,
  education: [
    { school: 'Xiamen University', degree: 'Master’s in Automation · Admitted by recommendation', period: '2024.09 — 2027.06' },
    { school: 'Xiamen University', degree: 'Bachelor’s in Artificial Intelligence', period: '2020.09 — 2024.06' },
  ],
  experience: PROFILE.experience.map(item => ({ ...item, ...experience[item.logo] })),
  honors: [
    { name: 'ByteDance AI Full-Stack Challenge · Outstanding Project', note: 'InsightFlow', year: '2026' },
    { name: 'China College Students’ “Internet+” Competition · Fujian gold and national bronze', note: 'Visual defect detection for aircraft engines', year: '2025' },
    { name: 'iFLYTEK Spark Cup · Excellence Award', note: 'LvBanGPT', year: '2024' },
    { name: 'Mathematical Contest in Modeling · Finalist', note: '', year: '2023' },
  ],
  skills: [
    'IELTS 6.5, with experience studying abroad on exchange.',
    'I write about AI on Xiaohongshu for more than 2,000 followers.',
    'I write product requirements and use AI coding tools to turn them into working demos.',
  ],
}

const articles: Record<string, Pick<WritingItem, 'title' | 'summary'>> = {
  '当前开源 Agent 长期记忆方案怎么选': {
    title: 'Choosing an open-source long-term memory system for an agent',
    summary: 'I compare Mem0, Zep and Letta and look at which use cases each one fits.',
  },
  '关于Personal Agent 商业化/价值の一些思考': {
    title: 'What makes a personal agent worth paying for?',
    summary: 'I look at two questions behind a business model for personal agents. How often would people use one, and what would they pay for?',
  },
  '当前各家个人Agent的记忆系统是如何构建的': {
    title: 'How personal agents remember',
    summary: 'A look at how existing agents combine short-term context, long-term vector storage and working memory.',
  },
  '当前如何评测Personal Agent？我会怎么做？': {
    title: 'How I would evaluate a personal agent',
    summary: 'A practical evaluation framework covering task completion and reliability over extended use.',
  },
  'Personal Agent终局猜想(二):社交层context': {
    title: 'Where personal agents might go next, part II: Social context',
    summary: 'How the context of our relationships might change what personal agents remember and how we collaborate.',
  },
  '体验几款视频创作agent 我发现一个核心矛盾': {
    title: 'What I learned from trying video creation agents',
    summary: 'After trying several tools, I explore where automating video production starts to cost creators control over their work.',
  },
}

export const EN_WRITING: readonly WritingItem[] = WRITING.map(item => ({
  ...item, ...articles[item.title], source: 'Xiaohongshu',
}))

const contactLabels: Record<ContactLink['type'], string> = {
  email: 'Email', wechat: 'WeChat', github: 'GitHub', xiaohongshu: 'Xiaohongshu', watcha: 'Watcha',
}

export const EN_CONTACTS: readonly ContactLink[] = CONTACTS.map(item => ({
  ...item,
  label: contactLabels[item.type],
  value: item.type === 'xiaohongshu' ? 'Profile' : item.value,
}))

const categories: Record<string, { name: string; description: string }> = {
  eval: { name: 'AI evaluation', description: 'Reproducible evaluations for models and agents.' },
  agent: { name: 'Agent systems', description: 'Multi-agent coordination, human oversight and workflow automation.' },
  app: { name: 'AI applications', description: 'AI products for real users, from requirements to release.' },
  infra: { name: 'Personal AI infrastructure', description: 'The memory, knowledge and context systems behind my own AI tools.' },
  tool: { name: 'Productivity tools', description: 'Scripts and skills that automate repetitive work.' },
}

export const EN_SITE: SiteData = {
  ...SITE,
  settings: {
    ...SITE.settings,
    site_name: name,
    person_name: name,
    headline: 'Show what an AI product can do for the people using it.',
    bio: 'I build agent systems, evaluate AI and make tools for my own work.',
    current_identity: identity,
    research_directions: ['Personal agents', 'AI evaluation', 'Human-in-the-loop systems', 'Context and memory', 'Proactive agents'],
    location,
    footer_text: 'Adapted from the open-source EvidentFolio project. Project details come from my own repositories and documentation.',
    default_seo_description: 'Bi Xiaoyang builds AI products, agents and evaluation tools. Experience at Eazo.AI, Tencent and MetaGPT. Class of 2027, Xiamen University.',
    primary_language: 'en',
    contact_methods: EN_CONTACTS.filter(item => item.href).map(item => ({
      type: item.type, label: item.label, value: item.value, url: item.href,
      description: '', icon_asset_uuid: '', icon_name: item.icon, icon_svg: '',
    })),
  },
  categories: SITE.categories.map(item => ({ ...item, ...categories[item.slug] })),
}

# themes/cosmo/

L2 | 父级: /CLAUDE.md

公开端主题。视觉方向：白底、无衬线标题（权重 600）、等宽编号、单栏文档流。
主题只依赖 `publicApi` 与 `@/content` 的 HOME / PROFILE / WRITING；数据源切换不影响主题。

## 隔离约定

- 全部样式挂在 `:root[data-surface='cosmo']` 或 `.cz-` 前缀下。CosmoLayout 挂载时写入 data-surface，卸载时移除。
- 样式由 `index.ts` 引入、随 CosmoLayout 分块加载；静态模式不加载 evidentfolio 原样式（main.ts 控制）。
- 元素重置写在 `:where(.cz-shell)` 里，特异度为 0；组件类名设置外边距无需 `!important`。
- 图片与简历经 `api/static.ts` 的 `toAsset()` 输出，简历链接读 `PROFILE.resumeUrl`；两者都经 `assetUrl()` 加 base 前缀。主题里不写 public/ 绝对路径。

## 版式约定

- 首页是单栏文档流，无 sticky、无分章、无夜空画布。区块顺序：首屏 → 关键数字 → 关于 → 经历 → 写作 → 作品 → 联系。
- 标题用无衬线 600（`--cz-sans`），正文用同一字族；编号、日期、脚注用等宽（`--cz-mono`）。标题类 `cz-heading` 是唯一的标题字形类。
- 区块内容宽度由 `--cz-w` 决定，居中并留 `--cz-gutter` 边距。
- 首屏的「看经历」锚点用 `href="#experience"`，靠 `scroll-margin-top` 让开固定页眉。
- 作品列表与封面预览的类名（`.cz-worklist` / `.cz-work` / `.cz-badge` / `.cz-peek`）定义在 `styles/home.css`，被 `CosmoProjects` 复用；改动需两处核对。

## 成员清单

index.ts: 样式入口，按 base → home → doc 顺序引入
CosmoLayout.vue: 根布局，声明 data-surface，挂载页眉、主区、页脚
composables/workLinks.ts: 纯函数，按真实 links 派生「已部署可访问 / 已开源 / 源码包」三种状态。首页徽标、索引页置顶入口、案例页 CTA 共用这一份判定；无入口即空，不编造
components/CosmoHeader.vue: 固定页眉，滚动后加当前主题的底色。静态版支持在当前页面一键切换中英文和明暗配色，偏好会保存在本机。
components/CosmoFooter.vue: 页脚，导航 + 联系方式 + 来源声明
components/WorkList.vue: 编号作品行 + 指针跟随封面预览；首页精选与索引页共用；简历项目加上标
components/CompanyLogo.vue: 首页与关于页共用的经历图标，按品牌键读取 assets/ 中的微信支付、腾讯云、MetaGPT 和 Eazo.AI 图标。
components/CosmoContacts.vue: 结语联系方式栏，读 CONTACTS；细线图标横排，微信无链接、点击复制
views/CosmoHome.vue: 首页，首屏 + 关键数字 + 关于 + 经历 + 写作 + 作品 + 联系。经历读 PROFILE.experience，写作读 WRITING
views/CosmoProjects.vue: 作品索引，前端按分类筛选，状态写入 ?category=。页头下有置顶入口区，Personal Agent 主线的作品优先（SPOTLIGHT 列表），其余按入口类型排序
views/CosmoCase.vue: 案例页，四段式 01 问题 → 02 决策 → 03 我做了什么 → 04 证据 + 复盘 + 上下篇；空段落不占编号
views/CosmoAbout.vue: 关于页，关注、经历、教育、荣誉、其他、联系
views/CosmoNotFound.vue: 404
styles/base.css: token、排版原子、页眉页脚、按钮、减少动效
styles/home.css: 首页各区块版式、作品列表、封面预览。首屏奔马使用 assets/horse-stride.webp 的 12 帧步态；窄屏与姓名并排，减少动态效果时显示单帧。
styles/doc.css: 文档页双栏（钉住的编号标签 + 正文）、指标条、图集、Markdown 正文、上下篇、关于页

## 案例页与数据的映射

| 案例段落 | Project 字段 | 来源 |
|---|---|---|
| 指标条 | showcase.metrics | WorkSource.metrics（后端模式缺失时不渲染） |
| 01 问题 | problem（Markdown） | WorkSource.problem |
| 02 决策 | sections[section_type='decision'] | WorkSource.decisions |
| 03 我做了什么 | contributions | WorkSource.contributions |
| 04 证据 | outcomes + 非决策文本区块 + 图集 + links | outcomes、notes、gallery、links |
| 复盘 | showcase.reflection | WorkSource.reflection |

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md

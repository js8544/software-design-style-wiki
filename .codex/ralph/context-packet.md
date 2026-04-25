# Ralph Context Packet

Iteration: 1

## Objective
实现并部署一个完整的软件设计风格 Wiki 网站，包含不少于 18 个风格详情页、首页与索引页、清晰导航、风格化详情页表现、GitHub 落地、Railway 上线，以及指向 Consen 的 Agentation 集成。

## PRD Summary
# Objective

交付一个已上线的软件设计风格 Wiki 网站：不是单页，而是完整可浏览的 wiki 型站点。站点需要覆盖尽可能完整的软件/界面设计风格目录，每个风格都有独立详情页，并尽量让详情页本身体现该风格的视觉语言；同时完成真实 GitHub 仓库落地、Railway 部署与 Agentation 集成。

# User-Visible Behavior

- 首页展示项目介绍、分类入口、学习路径、代表风格卡片与完整站点导航。
- 风格索引页支持浏览、搜索与按分类/年代/视觉特征筛选。
- 至少收录 18 个以上设计风格，并形成足够像完整 wiki 的目录结构。
- 每个设计风格必须有独立详情页，至少包含：定义、背景、核心特征、常见元素、适用场景、风险/误区、代表案例、相关风格。
- 每个详情页应通过局部视觉系统（配色、字体、边框、阴影、背景、装饰、排版节奏等）体现该风格，但仍保持正文可读和基础可访问性。
- 统一外壳需包含面包屑/返回路径、站点导航与跨页面一致的信息结构。
- 站点应挂载 Agentation，真实指向 `https://api.consen.app/webhooks/agentation`，并在真实已知时将 `project_id`、`task_id`、`chat_id`、`workspace_id`、`url` 放到顶层 payload 中，不得伪造。

# Constraints And Non-Goals

- 这是“设计风格 wiki 站”，不是赛车游戏，也不是只有 3-5 个示例页的作品集。
- 优先保证可浏览、可学习、目录清晰、页面完整，而不是做过度复杂 CMS。
- 首版允许使用本地静态数据源，不强制接后端数据库。
- 允许使用 Vite + React + TypeScript 完成首版；只要页面结构、路由、搜索筛选、部署与 Agentation 均真实可用即可。
- 不做用户登录、评论系统、后台编辑器、国际化后台等超出任务范围的功能。

# Acceptance Checks

- `npm run build`
- `npm run lint`
- `npm run verify:styles`
- `npm run verify:agentation`

# Delivery Notes

- 需要真实 GitHub 仓库与可核验提交记录。
- 需要真实 Railway 部署与最终可访问 URL。
- Railway 部署完成后需校验线上页面至少可访问首页与一个风格详情页。

## Overall Acceptance Checks
- npm run build
- npm run lint
- npm run verify:styles
- npm run verify:agentation

## Current Task
- id: task-01
- title: 建立内容模型与信息架构
- status: in_progress
- goal: 把站点从默认模板改造成完整 wiki 结构，定义风格数据模型、分类、导航与详情页内容骨架，并准备不少于 18 个风格条目。

## Task Instructions
使用本地 TypeScript 数据源维护风格目录；至少覆盖多个时代/视觉流派/系统风格，例如 Material、Fluent、Human Interface、Metro、Skeuomorphism、Neumorphism、Glassmorphism、Claymorphism、Swiss、Bauhaus、Minimalism、Neo-Brutalism、Cyberpunk、Retro Futurism、Y2K、Terminal/CLI、Dashboard SaaS、Data Visualization 等。新增 `npm run verify:styles`，能检查条目数量、slug 唯一性与关键字段完整性。

## Current Task Acceptance Checks
- npm run verify:styles

## Outstanding Tasks
- [in_progress] task-01 建立内容模型与信息架构
- [pending] task-02 实现完整 Wiki 站点 UI 与路由
- [pending] task-03 接入 Agentation 与交付验证脚本

## Recent Progress
# Ralph Progress Log

- 2026-04-25T14:40:05Z 初始化任务：已确认 TASK-70 为 in_progress，创建独立工程 `/workspace/design-style-wiki`。
- 2026-04-25T14:40:05Z 已启用 complex-codex-delivery 与 agentation-site-feedback 技能。
- 2026-04-25T14:40:05Z 已完成 Vite React TypeScript 脚手架、`npm install`、本地 git 初始化与分支 `codex/design-style-wiki`。
- 2026-04-25T14:40:05Z 已写入 Ralph 工件：PRD.md / prd.json / progress.txt，准备进入 Codex 主循环。

## Working Tree
?? .codex/
?? .gitignore
?? README.md
?? eslint.config.js
?? index.html
?? package-lock.json
?? package.json
?? public/
?? src/
?? tsconfig.app.json
?? tsconfig.json
?? tsconfig.node.json
?? vite.config.ts

## Diff Stat
(none)

## Latest Verification Summary
No verification has run yet.

## Instructions For Codex
- Work only on the current task above.
- Edit files in place in the repository.
- Stop after making the highest-value bounded progress for this task.
- Do not claim completion without passing the current task acceptance checks.

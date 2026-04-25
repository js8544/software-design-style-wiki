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

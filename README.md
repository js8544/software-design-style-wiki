# Software Design Style Wiki

一个完整的软件设计风格 Wiki 站点首版，目标是把常见的软件 / 界面设计风格做成“可浏览、可比较、可学习”的网站，而不是只有几张示意图的作品集。

## 首版范围

- 首页：项目说明、目录概览、学习路径、代表风格入口
- 风格索引页：支持搜索与按类别 / 时代筛选
- 风格详情页：每个风格都有独立页面，并尽量用该风格本身的视觉语言呈现
- 已收录 19 种风格，覆盖系统设计语言、视觉隐喻、排版/构成、叙事风格、业务/工具界面等多个维度
- Agentation：真实接入 `https://api.consen.app/webhooks/agentation`

## 技术栈

- Vite
- React 19
- TypeScript
- React Router
- Agentation

## 本地运行

```bash
npm install
npm run dev
```

## 验证命令

```bash
npm run verify:styles
npm run verify:agentation
npm run lint
npm run build
```

## Agentation 路由上下文

浏览器侧会把以下真实已知字段注入到发送给 Consen 的顶层 payload：

- `project_id`
- `task_id`
- `chat_id`
- `workspace_id`
- `url`

实现位于：

- `src/lib/agentation.ts`
- `scripts/verify-agentation.mjs`

## 内容数据

设计风格目录维护在：

- `src/data/designStyles.ts`

该文件同时驱动首页、索引页与详情页。

# Ralph Context Packet

Iteration: 1

## Objective
Build and deploy a software design styles wiki site with 12+ themed detail pages, GitHub, Railway, and Agentation integration.

## PRD Summary
# PRD — Software Design Styles Wiki

## Goal
Build and deploy a standalone software design styles wiki website that helps the user study major software/UI design styles. The site must feel like a real wiki, not a single landing page, and each style detail page should visually echo that style while remaining readable.

## Required delivery
- Online website with home page, style index/grouping, style detail pages, and about/method page
- At least 12 real style detail pages with substantive content
- Shared content model plus theme/token system so the site stays maintainable
- Agentation integrated with Consen webhook `https://api.consen.app/webhooks/agentation`
- Real GitHub repository and real Railway deployment
- Evidence for build/runtime checks and key page reachability

## Known routing metadata
- project_id: prj_01kq2gmhvxfvz9hq58kd6vtya5
- workspace_id: ws_01kf0b8vzse7rb8tf8s2r1sgxj
- chat_id: chat_01kpx5kfy3f8mtfs99t4gxp6ja
- task_id: tsk_01kq2gq9frfj8r1qsqbbq4k47p (TASK-70 active execution task)

## Constraints
- Independent from the racing game project
- Use a single maintainable site rather than separate apps per style
- Do not fake GitHub, Railway, Agentation, or metadata evidence
- Must work well on desktop; mobile can be compatible but does not need deep optimization
- Need real deployment-ready runtime, not a mock-only local demo

## Non-goals
- User accounts, CMS, comments, multi-user editing
- Exhaustive academic encyclopedia coverage
- One-off hand-built unrelated page implementations without a shared system

## Acceptance checks
1. Home page clearly explains the project and presents learnable navigation.
2. Style index supports at least one structured navigation mode (search, category, tags, or filters).
3. At least 12 style entries have real content covering definition, history, traits, palette/type/components, examples, use cases, cautions, and related styles.
4. Detail pages visibly differ by style and still keep readable layout and navigation.
5. About/method page explains categorization and scope.
6. Agentation is mounted and configured for the Consen webhook with only real metadata fields.
7. `npm run build` succeeds.
8. Local runtime smoke checks confirm key routes load.
9. Git repo has committed checkpoint(s), then code is pushed to GitHub.
10. Railway deployment succeeds and a real reachable URL is recorded.

## Deploy intent
- Frontend: Vite + React + TypeScript SPA with React Router
- Runtime: build static assets and serve with a tiny Node/Express server honoring Railway PORT
- Deployment target: Railway

## Overall Acceptance Checks
- Site has home, style index, detail pages, and about page.
- At least 12 detail pages contain real structured content.
- Theme/token system makes each style page visually distinct but navigable.
- Agentation is mounted and points to the Consen webhook with real metadata only.
- Build passes and key routes are smoke-tested locally.
- Code is pushed to GitHub and deployed to Railway with a real URL.

## Current Task
- id: t1
- title: Bootstrap React/Vite project, routing, shared shell, and content model
- status: in_progress
- goal: 

## Current Task Acceptance Checks
- Project files exist with installable dependencies.
- Routes for home, styles, detail, and about exist.
- Style data model supports theme tokens and structured wiki content.

## Outstanding Tasks
- [in_progress] t1 Bootstrap React/Vite project, routing, shared shell, and content model
- [pending] t2 Implement wiki UI, search/filter navigation, and 12+ themed detail pages
- [pending] t3 Integrate Agentation and Railway-ready production server
- [pending] t4 Run local verification and document deployment instructions

## Recent Progress
[2026-04-25 22:49 CST] Initialized Ralph artifacts for the software design styles wiki task.

## Working Tree
?? .codex/

## Diff Stat
(none)

## Latest Verification Summary
No verification has run yet.

## Instructions For Codex
- Work only on the current task above.
- Edit files in place in the repository.
- Stop after making the highest-value bounded progress for this task.
- Do not claim completion without passing the current task acceptance checks.

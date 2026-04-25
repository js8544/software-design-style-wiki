# Style Atlas

A data-driven software design styles wiki built with React + Vite.

## What is included

- Home page with learning-oriented introduction
- Searchable style index with category filtering
- 12+ themed design-style detail pages driven by one shared content model
- About / method page explaining the site's scope
- Agentation mounted on style detail pages with a submit bridge to the Consen webhook
- Railway-ready Express production server (`server.mjs`)

## Scripts

- `npm run dev` — Vite dev server
- `npm run build` — type-check and production build
- `npm run preview` — Vite preview
- `npm run start` — serve `dist/` through the production Express server

## Agentation envs

- `VITE_AGENTATION_WEBHOOK_URL` defaults to `https://api.consen.app/webhooks/agentation`
- `VITE_AGENTATION_CHAT_ID`
- `VITE_AGENTATION_WORKSPACE_ID`
- `VITE_AGENTATION_PROJECT_ID`
- `VITE_AGENTATION_TASK_ID`
- `VITE_PUBLIC_SITE_URL`

## Deployment

Railway can run the built app through `npm run start`. The server honors Railway's injected `PORT`.

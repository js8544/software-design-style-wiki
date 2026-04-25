import fs from 'node:fs'

const source = fs.readFileSync(new URL('../src/lib/agentation.ts', import.meta.url), 'utf8')
const requiredSnippets = [
  'https://api.consen.app/webhooks/agentation',
  "project_id: 'prj_01kq2gmhvxfvz9hq58kd6vtya5'",
  "task_id: 'tsk_01kq2gq9frfj8r1qsqbbq4k47p'",
  "chat_id: 'chat_01kpx5kfy3f8mtfs99t4gxp6ja'",
  "workspace_id: 'ws_01kf0b8vzse7rb8tf8s2r1sgxj'",
  'url: window.location.href',
]

for (const snippet of requiredSnippets) {
  if (!source.includes(snippet)) {
    throw new Error(`Missing Agentation integration snippet: ${snippet}`)
  }
}

console.log('Verified Agentation webhook target and routing metadata bridge.')

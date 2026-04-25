import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const port = Number(process.env.PORT || 3000);
const distDir = path.join(__dirname, 'dist');

app.use(express.json({ limit: '1mb' }));
app.get('/health', (_req, res) => {
  res.json({ ok: true, app: 'style-atlas', webhook_url: process.env.VITE_AGENTATION_WEBHOOK_URL || 'https://api.consen.app/webhooks/agentation' });
});
app.use(express.static(distDir));
app.get(/.*/, (_req, res) => {
  res.sendFile(path.join(distDir, 'index.html'));
});
app.listen(port, () => {
  console.log(`style-atlas listening on ${port}`);
});

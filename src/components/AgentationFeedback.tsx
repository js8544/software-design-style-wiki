import { Agentation } from 'agentation';

const webhookUrl = import.meta.env.VITE_AGENTATION_WEBHOOK_URL ?? 'https://api.consen.app/webhooks/agentation';
const chatId = import.meta.env.VITE_AGENTATION_CHAT_ID ?? 'chat_01kpx5kfy3f8mtfs99t4gxp6ja';
const workspaceId = import.meta.env.VITE_AGENTATION_WORKSPACE_ID ?? 'ws_01kf0b8vzse7rb8tf8s2r1sgxj';
const projectId = import.meta.env.VITE_AGENTATION_PROJECT_ID ?? 'prj_01kq2gmhvxfvz9hq58kd6vtya5';
const taskId = import.meta.env.VITE_AGENTATION_TASK_ID ?? 'tsk_01kq2gq9frfj8r1qsqbbq4k47p';
const siteUrl = import.meta.env.VITE_PUBLIC_SITE_URL;

async function submitFeedback(output: string) {
  await fetch(webhookUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      event: 'submit',
      output,
      chat_id: chatId,
      workspace_id: workspaceId,
      project_id: projectId,
      task_id: taskId,
      url: typeof window !== 'undefined' ? window.location.href : siteUrl,
      metadata: {
        site_section: 'style-detail-page',
      },
    }),
  });
}

export function AgentationFeedback({ pageTitle }: { pageTitle: string }) {
  return (
    <div className="agentation-wrapper" data-page-title={pageTitle}>
      <Agentation copyToClipboard={false} onSubmit={submitFeedback} />
    </div>
  );
}

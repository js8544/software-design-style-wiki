import { useEffect } from 'react'

export const AGENTATION_WEBHOOK_URL =
  import.meta.env.VITE_AGENTATION_WEBHOOK_URL ?? 'https://api.consen.app/webhooks/agentation'

export const agentationRoutingContext = {
  project_id: 'prj_01kq2gmhvxfvz9hq58kd6vtya5',
  task_id: 'tsk_01kq2gq9frfj8r1qsqbbq4k47p',
  chat_id: 'chat_01kpx5kfy3f8mtfs99t4gxp6ja',
  workspace_id: 'ws_01kf0b8vzse7rb8tf8s2r1sgxj',
}

const isAgentationWebhook = (value: string) => value.startsWith(AGENTATION_WEBHOOK_URL)

export function useAgentationFetchBridge() {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined

    const originalFetch = window.fetch.bind(window)

    window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
      const targetUrl =
        typeof input === 'string'
          ? input
          : input instanceof URL
            ? input.toString()
            : input.url

      if (!isAgentationWebhook(targetUrl) || typeof init?.body !== 'string') {
        return originalFetch(input, init)
      }

      try {
        const parsed = JSON.parse(init.body)
        if (parsed && typeof parsed === 'object' && 'event' in parsed) {
          const nextInit: RequestInit = {
            ...init,
            keepalive: true,
            body: JSON.stringify({
              ...parsed,
              ...agentationRoutingContext,
              url: window.location.href,
            }),
          }

          return originalFetch(input, nextInit)
        }
      } catch {
        // keep original body when payload is not JSON
      }

      return originalFetch(input, init)
    }

    return () => {
      window.fetch = originalFetch
    }
  }, [])
}

import { env } from 'cloudflare:workers'

export default {
  async fetch() {
    const aiRunResponse = await env.AI.run('@cf/meta/llama-3.1-8b-instruct', {
      prompt: 'Why do developers love lockfiles not.'
    })
    return Response.json(aiRunResponse)
  }
} satisfies ExportedHandler<Env>

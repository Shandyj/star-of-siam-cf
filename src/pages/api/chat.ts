import type { APIRoute } from 'astro'
import Anthropic from '@anthropic-ai/sdk'
import { SYSTEM_PROMPT, TOOL_DEFINITIONS, executeTools } from '../../lib/agent-tools'

export const prerender = false

const MODEL = 'claude-sonnet-4-6'
const MAX_TURNS = 12

export const POST: APIRoute = async ({ request, locals }) => {
  const apiKey = import.meta.env.ANTHROPIC_API_KEY

  if (!apiKey || apiKey === 'sk-ant-PLACEHOLDER') {
    return Response.json(
      {
        error:
          'ANTHROPIC_API_KEY is not set. Add your real key to .env.local and restart the dev server.',
      },
      { status: 400 },
    )
  }

  let messages: Anthropic.MessageParam[]
  try {
    const body = (await request.json()) as { messages: Anthropic.MessageParam[] }
    messages = body.messages
  } catch {
    return Response.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  const kv = locals.runtime.env.CONTENT
  const client = new Anthropic({ apiKey })

  try {
    let currentMessages = messages

    for (let turn = 0; turn < MAX_TURNS; turn++) {
      const response = await client.messages.create({
        model: MODEL,
        max_tokens: 1024,
        system: SYSTEM_PROMPT,
        messages: currentMessages,
        tools: TOOL_DEFINITIONS as unknown as Anthropic.Tool[],
      })

      if (response.stop_reason !== 'tool_use') {
        return Response.json({ role: 'assistant', content: response.content })
      }

      const toolResults = await executeTools(response.content, kv)
      currentMessages = [
        ...currentMessages,
        { role: 'assistant', content: response.content },
        { role: 'user', content: toolResults as unknown as Anthropic.ContentBlockParam[] },
      ]
    }

    return Response.json(
      { error: 'The assistant did not finish within the allowed number of tool steps.' },
      { status: 500 },
    )
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return Response.json({ error: `Anthropic request failed: ${message}` }, { status: 500 })
  }
}

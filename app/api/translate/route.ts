import { generateResponse } from '@/lib/amharic-engine'

export const maxDuration = 10

// Stream a string as SSE chunks (word by word for a natural typing effect)
function streamText(text: string): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder()
  // Split into small chunks for streaming effect
  const words = text.split(/(?<=\s)|(?=\s)/)

  return new ReadableStream({
    async start(controller) {
      // SSE format that matches what useChat + DefaultChatTransport expects
      let i = 0
      for (const word of words) {
        await new Promise((r) => setTimeout(r, 12))
        const chunk = JSON.stringify({ type: 'text-delta', delta: word })
        controller.enqueue(encoder.encode(`0:${chunk}\n`))
        i++
      }
      // Send finish event
      const finish = JSON.stringify({
        type: 'finish',
        finishReason: 'stop',
        usage: { promptTokens: 0, completionTokens: i },
      })
      controller.enqueue(encoder.encode(`e:${finish}\n`))
      controller.close()
    },
  })
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    // Extract the last user message from the messages array
    const messages: { role: string; parts?: { type: string; text?: string }[]; content?: string }[] =
      body.messages ?? []

    const lastUser = [...messages].reverse().find((m) => m.role === 'user')
    let query = ''
    if (lastUser) {
      if (Array.isArray(lastUser.parts)) {
        query = lastUser.parts
          .filter((p): p is { type: 'text'; text: string } => p.type === 'text')
          .map((p) => p.text)
          .join('')
      } else if (typeof lastUser.content === 'string') {
        query = lastUser.content
      }
    }

    const responseText = generateResponse(query || '')

    return new Response(streamText(responseText), {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'X-Vercel-AI-Data-Stream': 'v1',
        'Cache-Control': 'no-cache',
      },
    })
  } catch {
    return new Response(
      streamText('Sorry, something went wrong. Please try again.'),
      {
        headers: {
          'Content-Type': 'text/event-stream',
          'Cache-Control': 'no-cache',
          Connection: 'keep-alive',
          'X-Vercel-AI-Data-Stream': 'v1',
        },
      }
    )
  }
}

'use client'

import { useRef, useEffect, useState } from 'react'
import { useChat } from '@ai-sdk/react'
import { DefaultChatTransport } from 'ai'
import { Send, Trash2, Bot, User, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/lib/language-context'
import { cn } from '@/lib/utils'

interface AIAssistantProps {
  pendingText?: string
  onPendingConsumed?: () => void
}

function getTextFromParts(parts: { type: string; text?: string }[]) {
  if (!parts || !Array.isArray(parts)) return ''
  return parts
    .filter((p): p is { type: 'text'; text: string } => p.type === 'text')
    .map((p) => p.text)
    .join('')
}

export function AIAssistant({ pendingText, onPendingConsumed }: AIAssistantProps) {
  const { t, lang } = useLanguage()
  const [input, setInput] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const hasSentPending = useRef(false)

  const { messages, sendMessage, status, setMessages } = useChat({
    transport: new DefaultChatTransport({ api: '/api/translate' }),
  })

  // Scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Send pending text (from typing area translate button)
  useEffect(() => {
    if (pendingText && !hasSentPending.current) {
      hasSentPending.current = true
      const prompt =
        lang === 'am'
          ? `ይህን ጽሑፍ ወደ እንግሊዝኛ ተርጉምልኝ: "${pendingText}"`
          : `Please translate this Amharic text to English: "${pendingText}"`
      sendMessage({ text: prompt })
      onPendingConsumed?.()
    }
    if (!pendingText) {
      hasSentPending.current = false
    }
  }, [pendingText, lang, sendMessage, onPendingConsumed])

  const handleSend = () => {
    const trimmed = input.trim()
    if (!trimmed || status === 'streaming' || status === 'submitted') return
    sendMessage({ text: trimmed })
    setInput('')
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleClear = () => {
    setMessages([])
  }

  const isLoading = status === 'streaming' || status === 'submitted'

  const displayMessages =
    messages.length === 0
      ? [{ id: 'welcome', role: 'assistant' as const, parts: [{ type: 'text' as const, text: t.aiWelcome }] }]
      : messages

  return (
    <div className="flex flex-col h-full min-h-0">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-lg bg-primary/10 flex items-center justify-center">
            <Bot className="h-4 w-4 text-primary" />
          </div>
          <span className="font-semibold text-sm text-foreground">{t.aiAssistant}</span>
        </div>
        {messages.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClear}
            className="text-muted-foreground hover:text-destructive h-7 px-2 text-xs gap-1"
          >
            <Trash2 className="h-3.5 w-3.5" />
            {t.clearChat}
          </Button>
        )}
      </div>

      {/* Messages */}
      <div
        className="flex-1 overflow-y-auto py-3 flex flex-col gap-3 min-h-0"
        aria-live="polite"
        aria-label="Chat messages"
      >
        {displayMessages.map((msg) => {
          const text = getTextFromParts(
            (msg.parts as { type: string; text?: string }[]) ?? []
          )
          const isAssistant = msg.role === 'assistant'
          return (
            <div
              key={msg.id}
              className={cn('flex gap-2 items-start', !isAssistant && 'flex-row-reverse')}
            >
              {/* Avatar */}
              <div
                className={cn(
                  'h-7 w-7 rounded-full flex items-center justify-center shrink-0 mt-0.5',
                  isAssistant
                    ? 'bg-primary/10 text-primary'
                    : 'bg-secondary text-secondary-foreground'
                )}
              >
                {isAssistant ? (
                  <Bot className="h-3.5 w-3.5" />
                ) : (
                  <User className="h-3.5 w-3.5" />
                )}
              </div>

              {/* Bubble */}
              <div
                className={cn(
                  'max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed',
                  isAssistant
                    ? 'bg-card border border-border text-foreground rounded-tl-sm'
                    : 'bg-primary text-primary-foreground rounded-tr-sm'
                )}
                dir="auto"
              >
                <span className="font-ethiopic">{text}</span>
              </div>
            </div>
          )
        })}

        {/* Typing indicator */}
        {isLoading && (
          <div className="flex gap-2 items-center">
            <div className="h-7 w-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <Bot className="h-3.5 w-3.5 text-primary" />
            </div>
            <div className="bg-card border border-border rounded-2xl rounded-tl-sm px-3.5 py-3 flex gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:0ms]" />
              <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:150ms]" />
              <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:300ms]" />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Quick action chips */}
      <div className="flex gap-1.5 flex-wrap py-2 border-t border-border">
        {[
          lang === 'am' ? 'ሰላምን ወደ እንግሊዝኛ ተርጉም' : 'Translate "ሰላም" to English',
          lang === 'am' ? '"Hello" ማለት ምን ማለት ነው?' : 'What does "ሰዓት" mean?',
          lang === 'am' ? 'አማርኛ ሰዋሰው ምን ይመስላል?' : 'Explain Amharic vowel orders',
        ].map((chip) => (
          <button
            key={chip}
            onClick={() => {
              setInput(chip)
              inputRef.current?.focus()
            }}
            className="text-[11px] px-2.5 py-1 rounded-full border border-border bg-muted hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="flex gap-2 items-end pt-1">
        <textarea
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={t.aiPlaceholder}
          rows={2}
          dir="auto"
          className={cn(
            'flex-1 rounded-xl border border-border bg-card px-3 py-2',
            'text-sm leading-relaxed font-ethiopic text-foreground',
            'placeholder:text-muted-foreground/60 placeholder:font-sans placeholder:text-sm',
            'resize-none focus:outline-none focus:ring-2 focus:ring-ring',
            'transition-all duration-150'
          )}
          aria-label={t.aiPlaceholder}
        />
        <Button
          size="icon"
          onClick={handleSend}
          disabled={!input.trim() || isLoading}
          className="h-10 w-10 rounded-xl shrink-0"
          aria-label={t.send}
        >
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Send className="h-4 w-4" />
          )}
        </Button>
      </div>
    </div>
  )
}

'use client'

import { useState, useCallback } from 'react'
import { SiteHeader } from '@/components/site-header'
import { TypingArea } from '@/components/typing-area'
import { AIAssistant } from '@/components/ai-assistant'
import { LanguageProvider, useLanguage } from '@/lib/language-context'
import { Keyboard, MessageSquare, Info, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

function AppContent() {
  const { t } = useLanguage()
  const [text, setText] = useState('')
  const [copied, setCopied] = useState(false)
  const [pendingAIText, setPendingAIText] = useState<string | undefined>()
  const [activePanel, setActivePanel] = useState<'keyboard' | 'ai'>('keyboard')
  const [infoOpen, setInfoOpen] = useState(false)

  const handleCopy = useCallback(async () => {
    if (!text) return
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const el = document.createElement('textarea')
      el.value = text
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }, [text])

  const handleSendToAI = useCallback((src: string) => {
    setPendingAIText(src)
    setActivePanel('ai')
  }, [])

  return (
    <div className="min-h-svh flex flex-col bg-background">
      <SiteHeader />

      <main className="flex-1 w-full max-w-6xl mx-auto px-3 sm:px-4 py-4 flex flex-col gap-4">

        {/* Info banner */}
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <button
            onClick={() => setInfoOpen((v) => !v)}
            className="w-full flex items-center justify-between px-4 py-3 hover:bg-muted/50 transition-colors text-left"
            aria-expanded={infoOpen}
          >
            <div className="flex items-center gap-2">
              <Info className="h-4 w-4 text-primary shrink-0" />
              <span className="text-sm font-medium">{t.howToUse}</span>
            </div>
            <ChevronDown
              className={cn(
                'h-4 w-4 text-muted-foreground transition-transform duration-200 shrink-0',
                infoOpen && 'rotate-180'
              )}
            />
          </button>
          {infoOpen && (
            <div className="px-4 pb-4 pt-1 text-sm text-muted-foreground leading-relaxed border-t border-border">
              <p>{t.howToUseDesc}</p>
              <ul className="mt-2 space-y-1 list-disc list-inside text-xs">
                <li>Tap any key to open a popup with all 7–8 vowel variants</li>
                <li>Select the variant you want to insert into the text area</li>
                <li>Use Space, Enter, and Del buttons to control the cursor</li>
                <li>Send your text to the AI assistant for translation or grammar help</li>
              </ul>
            </div>
          )}
        </div>

        {/* Mobile panel switcher (hidden on lg+) */}
        <div
          className="flex gap-1 p-1 bg-muted rounded-xl lg:hidden"
          role="tablist"
          aria-label="Panel switcher"
        >
          <button
            role="tab"
            aria-selected={activePanel === 'keyboard'}
            onClick={() => setActivePanel('keyboard')}
            className={cn(
              'flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-all',
              activePanel === 'keyboard'
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <Keyboard className="h-4 w-4" />
            {t.typingArea}
          </button>
          <button
            role="tab"
            aria-selected={activePanel === 'ai'}
            onClick={() => setActivePanel('ai')}
            className={cn(
              'flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-all',
              activePanel === 'ai'
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <MessageSquare className="h-4 w-4" />
            {t.aiAssistant}
          </button>
        </div>

        {/* Two-panel layout */}
        <div className="flex flex-col lg:flex-row gap-4 flex-1">

          {/* Left: Typing + Keyboard */}
          <div
            className={cn(
              'lg:flex-[3] min-w-0',
              activePanel !== 'keyboard' && 'hidden lg:block'
            )}
          >
            <div className="rounded-2xl border border-border bg-card shadow-sm">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-muted/30 rounded-t-2xl">
                <Keyboard className="h-4 w-4 text-primary shrink-0" />
                <span className="text-sm font-semibold text-foreground">{t.typingArea}</span>
              </div>
              <div className="p-3 sm:p-4">
                <TypingArea
                  text={text}
                  onChange={setText}
                  onCopy={handleCopy}
                  onSendToAI={handleSendToAI}
                  copied={copied}
                />
              </div>
            </div>
          </div>

          {/* Right: AI Assistant */}
          <div
            className={cn(
              'lg:flex-[2] min-w-0',
              activePanel !== 'ai' && 'hidden lg:block'
            )}
          >
            <div
              className="rounded-2xl border border-border bg-card shadow-sm flex flex-col lg:sticky lg:top-20"
              style={{ height: 'min(600px, calc(100svh - 8rem))' }}
            >
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-muted/30 rounded-t-2xl shrink-0">
                <MessageSquare className="h-4 w-4 text-primary shrink-0" />
                <span className="text-sm font-semibold text-foreground">{t.aiAssistant}</span>
              </div>
              <div className="flex-1 p-3 sm:p-4 flex flex-col min-h-0 overflow-hidden">
                <AIAssistant
                  pendingText={pendingAIText}
                  onPendingConsumed={() => setPendingAIText(undefined)}
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-border bg-card mt-4">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-1 text-xs text-muted-foreground">
          <span className="font-ethiopic">ፊደሎችን ያስቀምጡ — Amharic Keyboard</span>
          <span>Ge&apos;ez (Fidel) script · Built-in Amharic AI assistant</span>
        </div>
      </footer>
    </div>
  )
}

export default function Page() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  )
}

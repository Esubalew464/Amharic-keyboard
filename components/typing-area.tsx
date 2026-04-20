'use client'

import { useRef, useCallback } from 'react'
import { Copy, Trash2, Download, CornerDownLeft, Delete, Languages } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/lib/language-context'
import { AmharicKeyboard } from '@/components/amharic-keyboard'
import { useTransliteration } from '@/hooks/use-transliteration'
import { cn } from '@/lib/utils'

interface TypingAreaProps {
  text: string
  onChange: (text: string) => void
  onCopy: () => void
  onSendToAI: (text: string) => void
  copied: boolean
}

export function TypingArea({ text, onChange, onCopy, onSendToAI, copied }: TypingAreaProps) {
  const { t } = useLanguage()
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const { handleKeyDown, handleBlur } = useTransliteration({ value: text, onChange })

  const insertChar = useCallback(
    (char: string) => {
      const el = textareaRef.current
      if (!el) {
        onChange(text + char)
        return
      }
      const start = el.selectionStart ?? text.length
      const end = el.selectionEnd ?? text.length
      const newText = text.slice(0, start) + char + text.slice(end)
      onChange(newText)
      requestAnimationFrame(() => {
        el.focus()
        el.setSelectionRange(start + char.length, start + char.length)
      })
    },
    [text, onChange]
  )

  const handleDelete = useCallback(() => {
    const el = textareaRef.current
    if (!el) {
      onChange(text.slice(0, -1))
      return
    }
    const start = el.selectionStart ?? text.length
    const end = el.selectionEnd ?? text.length
    if (start !== end) {
      const newText = text.slice(0, start) + text.slice(end)
      onChange(newText)
      requestAnimationFrame(() => {
        el.focus()
        el.setSelectionRange(start, start)
      })
    } else if (start > 0) {
      const newText = text.slice(0, start - 1) + text.slice(start)
      onChange(newText)
      requestAnimationFrame(() => {
        el.focus()
        el.setSelectionRange(start - 1, start - 1)
      })
    }
  }, [text, onChange])

  const handleClear = useCallback(() => {
    onChange('')
    textareaRef.current?.focus()
  }, [onChange])

  const handleDownload = useCallback(() => {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'amharic-text.txt'
    a.click()
    URL.revokeObjectURL(url)
  }, [text])

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Text area */}
      <div className="relative">
        <textarea
          ref={textareaRef}
          value={text}
          onChange={() => {}}
          onKeyDown={handleKeyDown}
          onBlur={handleBlur}
          placeholder={t.placeholder}
          dir="auto"
          aria-label={t.typingArea}
          rows={4}
          inputMode="text"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          className={cn(
            'w-full rounded-xl border border-border bg-card px-4 py-3',
            'font-ethiopic text-xl leading-relaxed text-foreground',
            'placeholder:text-muted-foreground/60 placeholder:text-base placeholder:font-sans',
            'resize-none focus:outline-none focus:ring-2 focus:ring-ring',
            'transition-all duration-150 shadow-sm'
          )}
        />
        {text.length > 0 && (
          <span className="absolute bottom-2 right-3 text-[10px] text-muted-foreground/70 font-mono select-none">
            {text.length} {t.charCount}
          </span>
        )}
        {text.length === 0 && (
          <span className="absolute bottom-2 left-3 text-[10px] text-muted-foreground/50 select-none font-sans">
            Type: b→በ &nbsp; ba→ባ &nbsp; bu→ቡ &nbsp; sh→ሸ &nbsp; sha→ሻ
          </span>
        )}
      </div>

      {/* Row 1: Space · Enter · Del | Copy · Download · Clear */}
      <div className="flex items-center gap-1.5 w-full">
        {/* Left group */}
        <div className="flex gap-1">
          <Button
            variant="outline"
            size="sm"
            onClick={() => insertChar(' ')}
            className="gap-1 text-xs px-2.5"
            aria-label={t.spaceKey}
          >
            <span className="hidden xs:inline">{t.spaceKey}</span>
            <span className="xs:hidden text-base leading-none">⎵</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => insertChar('\n')}
            className="gap-1 text-xs px-2.5"
            aria-label={t.enterKey}
          >
            <CornerDownLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{t.enterKey}</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleDelete}
            className="gap-1 text-xs px-2.5"
            aria-label={t.deleteKey}
          >
            <Delete className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{t.deleteKey}</span>
          </Button>
        </div>

        <div className="flex-1" />

        {/* Right group */}
        <div className="flex gap-1">
          <Button
            variant="outline"
            size="sm"
            onClick={onCopy}
            className={cn('gap-1 text-xs px-2.5', copied && 'text-primary border-primary')}
            disabled={!text}
            aria-label={t.copy}
          >
            <Copy className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{copied ? t.copied : t.copy}</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleDownload}
            className="gap-1 text-xs px-2.5"
            disabled={!text}
            aria-label={t.download}
          >
            <Download className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{t.download}</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleClear}
            className="gap-1 text-xs px-2.5 text-destructive hover:text-destructive"
            disabled={!text}
            aria-label={t.clear}
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{t.clear}</span>
          </Button>
        </div>
      </div>

      {/* Translate button — only when there's text */}
      {text.trim() && (
        <Button
          variant="default"
          size="sm"
          onClick={() => onSendToAI(text.trim())}
          className="gap-2 text-xs self-start"
        >
          <Languages className="h-3.5 w-3.5" />
          {t.translateToEn}
        </Button>
      )}

      {/* Virtual Keyboard */}
      <AmharicKeyboard onInsert={insertChar} />
    </div>
  )
}

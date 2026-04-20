import { useCallback, useRef } from 'react'
import {
  resolveBuffer,
  isValidPrefix,
  PASS_THROUGH_KEYS,
  PUNCTUATION_KEYS,
  CONSONANT_MAP,
} from '@/lib/transliteration'

interface UseTransliterationOptions {
  value: string
  onChange: (value: string) => void
}

/**
 * Intercepts physical keyboard events on a textarea and
 * converts typed Latin sequences into Amharic Fidel characters.
 *
 * Strategy:
 *  - Accumulate letters in a buffer without showing them in the textarea.
 *  - After each keypress, attempt to resolve the buffer.
 *  - If resolved AND buffer is no longer a valid prefix of anything longer → insert Amharic char.
 *  - If still a valid prefix → wait for more input.
 *  - If not a valid prefix at all → flush whatever resolved from the buffer,
 *    start a new buffer with the current key.
 *  - Flush on Space, Enter, Backspace, blur.
 */
export function useTransliteration({ value, onChange }: UseTransliterationOptions) {
  // The accumulating Latin buffer (not shown in textarea)
  const bufferRef = useRef('')

  // Helpers ---------------------------------------------------------------

  /** Insert an Amharic char at a given caret position */
  const insertAt = useCallback(
    (
      currentValue: string,
      char: string,
      caret: number
    ): { newValue: string; newCaret: number } => {
      const newValue = currentValue.slice(0, caret) + char + currentValue.slice(caret)
      return { newValue, newCaret: caret + char.length }
    },
    []
  )

  /**
   * Flush the entire buffer: resolve it → insert the Amharic result.
   * Returns { newValue, newCaret }.
   */
  const flushBuffer = useCallback(
    (
      currentValue: string,
      caret: number,
      buf: string
    ): { newValue: string; newCaret: number } => {
      if (!buf) return { newValue: currentValue, newCaret: caret }
      const result = resolveBuffer(buf)
      if (result) {
        return insertAt(currentValue, result.char, caret)
      }
      // Could not resolve — just discard the buffer (don't insert garbage)
      return { newValue: currentValue, newCaret: caret }
    },
    [insertAt]
  )

  /**
   * Check whether the tentative buffer could still be extended by any
   * consonant key into a longer valid sequence.
   */
  const canExtend = useCallback((buf: string): boolean => {
    // Try appending each possible next char that could form a valid prefix
    const testChars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ\''
    for (const ch of testChars) {
      if (isValidPrefix(buf + ch)) return true
    }
    return false
  }, [])

  // Main keydown handler --------------------------------------------------

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      // Allow browser shortcuts unchanged
      if (e.ctrlKey || e.metaKey || e.altKey) return

      const el = e.currentTarget
      const caretPos = el.selectionStart ?? value.length

      // --- Pass-through control keys ---
      if (PASS_THROUGH_KEYS.has(e.key)) {
        if (e.key === 'Backspace') {
          if (bufferRef.current.length > 0) {
            // Drop one char from buffer, no textarea change needed
            e.preventDefault()
            bufferRef.current = bufferRef.current.slice(0, -1)
            return
          }
          // Normal backspace — let browser handle it
          return
        }

        // Space or Enter → flush buffer first, then let key through
        if ((e.key === ' ' || e.key === 'Enter') && bufferRef.current) {
          e.preventDefault()
          const { newValue, newCaret } = flushBuffer(value, caretPos, bufferRef.current)
          bufferRef.current = ''
          // Insert the actual space/enter after the flushed char
          const separator = e.key === 'Enter' ? '\n' : ' '
          const final = newValue.slice(0, newCaret) + separator + newValue.slice(newCaret)
          onChange(final)
          const finalCaret = newCaret + separator.length
          requestAnimationFrame(() => el.setSelectionRange(finalCaret, finalCaret))
          return
        }

        // All other pass-through keys (arrows, tab, etc.) — flush buffer silently
        if (bufferRef.current) {
          const { newValue, newCaret } = flushBuffer(value, caretPos, bufferRef.current)
          bufferRef.current = ''
          onChange(newValue)
          requestAnimationFrame(() => el.setSelectionRange(newCaret, newCaret))
        }
        return
      }

      // --- Punctuation keys → map to Ethiopic equivalents ---
      if (PUNCTUATION_KEYS[e.key] !== undefined) {
        e.preventDefault()
        let currentValue = value
        let caret = caretPos
        if (bufferRef.current) {
          const flushed = flushBuffer(currentValue, caret, bufferRef.current)
          currentValue = flushed.newValue
          caret = flushed.newCaret
          bufferRef.current = ''
        }
        const mapped = PUNCTUATION_KEYS[e.key]
        const { newValue, newCaret } = insertAt(currentValue, mapped, caret)
        onChange(newValue)
        requestAnimationFrame(() => el.setSelectionRange(newCaret, newCaret))
        return
      }

      // --- Number keys → pass through as Arabic numerals ---
      if (/^\d$/.test(e.key)) {
        e.preventDefault()
        let currentValue = value
        let caret = caretPos
        if (bufferRef.current) {
          const flushed = flushBuffer(currentValue, caret, bufferRef.current)
          currentValue = flushed.newValue
          caret = flushed.newCaret
          bufferRef.current = ''
        }
        const { newValue, newCaret } = insertAt(currentValue, e.key, caret)
        onChange(newValue)
        requestAnimationFrame(() => el.setSelectionRange(newCaret, newCaret))
        return
      }

      // --- Only handle single printable characters ---
      if (e.key.length !== 1) return
      e.preventDefault()

      const tentative = bufferRef.current + e.key

      // Is this a valid prefix of any known sequence?
      if (!isValidPrefix(tentative)) {
        // Current key breaks the sequence.
        // 1. Flush the existing buffer.
        let currentValue = value
        let caret = caretPos
        if (bufferRef.current) {
          const flushed = flushBuffer(currentValue, caret, bufferRef.current)
          currentValue = flushed.newValue
          caret = flushed.newCaret
          bufferRef.current = ''
        }
        // 2. Start a fresh buffer with this key
        const newTentative = e.key
        if (isValidPrefix(newTentative)) {
          bufferRef.current = newTentative
          // Will be resolved on next keypress or flush
          onChange(currentValue)
          requestAnimationFrame(() => el.setSelectionRange(caret, caret))
          // Try immediate resolve if it won't extend
          const resolved = resolveBuffer(newTentative)
          if (resolved && !canExtend(newTentative)) {
            const { newValue, newCaret } = insertAt(currentValue, resolved.char, caret)
            bufferRef.current = ''
            onChange(newValue)
            requestAnimationFrame(() => el.setSelectionRange(newCaret, newCaret))
          }
        } else {
          // Completely unknown key — skip it (don't insert English)
          onChange(currentValue)
          requestAnimationFrame(() => el.setSelectionRange(caret, caret))
        }
        return
      }

      // Tentative buffer is valid so far
      bufferRef.current = tentative

      // Try to resolve now
      const resolved = resolveBuffer(tentative)

      if (resolved && !canExtend(tentative)) {
        // Fully resolved and cannot grow further → insert immediately
        const { newValue, newCaret } = insertAt(value, resolved.char, caretPos)
        bufferRef.current = ''
        onChange(newValue)
        requestAnimationFrame(() => el.setSelectionRange(newCaret, newCaret))
        return
      }

      // Buffer resolved but COULD still extend (e.g. "s" could become "sh")
      // OR buffer is a valid prefix but not yet resolved → wait silently
      // Don't update the textarea — wait for the next key
      onChange(value) // keep value stable
      requestAnimationFrame(() => el.setSelectionRange(caretPos, caretPos))
    },
    [value, onChange, flushBuffer, insertAt, canExtend]
  )

  // Flush on blur (focus leaves textarea)
  const handleBlur = useCallback(
    (e: React.FocusEvent<HTMLTextAreaElement>) => {
      if (!bufferRef.current) return
      const el = e.currentTarget
      const caret = el.selectionStart ?? value.length
      const { newValue, newCaret } = flushBuffer(value, caret, bufferRef.current)
      bufferRef.current = ''
      onChange(newValue)
      requestAnimationFrame(() => {
        el.focus()
        el.setSelectionRange(newCaret, newCaret)
      })
    },
    [value, onChange, flushBuffer]
  )

  return { handleKeyDown, handleBlur }
}

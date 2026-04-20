'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import {
  MAIN_ROWS,
  LABIALIZED_ROWS,
  PUNCTUATION_MARKS,
  ETHIOPIC_ONES,
  ETHIOPIC_TENS,
  ETHIOPIC_HUNDREDS,
  ARABIC_NUMBERS,
  ETHIOPIC_NUMBER_LABELS,
  PUNCTUATION_LABELS,
  LABIALIZED_VOWEL_ORDERS,
  VOWEL_ORDERS_7,
  VOWEL_ORDERS_8,
  type KeyboardRow,
} from '@/lib/amharic-data'
import { useLanguage } from '@/lib/language-context'
import { cn } from '@/lib/utils'

type Tab = 'main' | 'labialized' | 'numbers' | 'punctuation'

interface AmharicKeyboardProps {
  onInsert: (char: string) => void
}

// ─── Popup state ────────────────────────────────────────────────────────────
interface PopupState {
  row: KeyboardRow
  anchorRect: DOMRect
}

// ─── Individual key that triggers the popup ──────────────────────────────────
function FamilyKey({
  row,
  onOpenPopup,
}: {
  row: KeyboardRow
  onOpenPopup: (row: KeyboardRow, rect: DOMRect) => void
}) {
  const btnRef = useRef<HTMLButtonElement>(null)

  const handleClick = () => {
    if (!btnRef.current) return
    const rect = btnRef.current.getBoundingClientRect()
    onOpenPopup(row, rect)
  }

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={handleClick}
      aria-label={`Open ${row.romanization} family`}
      className={cn(
        'relative flex flex-col items-center justify-center rounded-lg border border-border',
        'bg-key-surface text-key-text font-ethiopic select-none touch-manipulation',
        'transition-all duration-100 active:scale-95 shadow-sm',
        'hover:bg-primary hover:text-primary-foreground hover:border-primary',
        'w-full aspect-square text-lg sm:text-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
      )}
    >
      <span className="leading-none">{row.chars[0]}</span>
      <span className="text-[8px] font-mono font-normal leading-none mt-0.5 opacity-60 font-sans">
        {row.romanization}
      </span>
    </button>
  )
}

// ─── Popup overlay ────────────────────────────────────────────────────────────
function CharPopup({
  popup,
  onInsert,
  onClose,
}: {
  popup: PopupState
  onInsert: (char: string) => void
  onClose: () => void
}) {
  const { row, anchorRect } = popup
  const vowels = row.chars.length === 8 ? VOWEL_ORDERS_8 : VOWEL_ORDERS_7
  const popupRef = useRef<HTMLDivElement>(null)

  // Close on outside click / escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    const onPointer = (e: PointerEvent) => {
      if (popupRef.current && !popupRef.current.contains(e.target as Node)) {
        onClose()
      }
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [onClose])

  // Calculate position so popup stays on screen
  const vpW = typeof window !== 'undefined' ? window.innerWidth : 400
  const popupW = Math.min(row.chars.length * 52 + 16, vpW - 16)
  let left = anchorRect.left + anchorRect.width / 2 - popupW / 2
  left = Math.max(8, Math.min(left, vpW - popupW - 8))
  const spaceAbove = anchorRect.top
  const placeAbove = spaceAbove > 110
  const top = placeAbove
    ? anchorRect.top - 8 // will translate upward with CSS
    : anchorRect.bottom + 8

  return (
    <div
      className="fixed inset-0 z-50 pointer-events-none"
      aria-modal="true"
      role="dialog"
      aria-label={`${row.romanization} character family`}
    >
      {/* Semi-transparent overlay for touch */}
      <div className="absolute inset-0 pointer-events-auto" onClick={onClose} />

      {/* Popup card */}
      <div
        ref={popupRef}
        style={{
          position: 'fixed',
          left,
          top: placeAbove ? undefined : top,
          bottom: placeAbove ? window.innerHeight - anchorRect.top + 8 : undefined,
          width: popupW,
        }}
        className="pointer-events-auto bg-card border border-border rounded-2xl shadow-2xl p-2 animate-in fade-in zoom-in-95 duration-150"
      >
        {/* Header */}
        <div className="flex items-center gap-1.5 px-1 pb-2 border-b border-border mb-2">
          <span className="text-xs font-mono text-muted-foreground font-medium">
            {row.romanization}
          </span>
          <span className="text-xs text-muted-foreground/50">·</span>
          <span className="text-xs text-muted-foreground">tap to insert</span>
        </div>

        {/* Vowel labels */}
        <div className="flex gap-1 px-1 mb-1">
          {vowels.map((v) => (
            <div
              key={v}
              className="flex-1 text-center text-[9px] font-mono text-muted-foreground/70"
            >
              {v}
            </div>
          ))}
        </div>

        {/* Character buttons */}
        <div className="flex gap-1">
          {row.chars.map((char, idx) => (
            <button
              key={`${row.id}-popup-${idx}`}
              type="button"
              onClick={() => {
                onInsert(char)
                onClose()
              }}
              aria-label={`Insert ${row.romanization}${vowels[idx] ?? ''} (${char})`}
              className={cn(
                'flex-1 h-12 flex items-center justify-center rounded-xl',
                'font-ethiopic text-xl border border-border',
                'bg-key-surface text-key-text',
                'hover:bg-primary hover:text-primary-foreground hover:border-primary',
                'active:scale-95 transition-all duration-100 shadow-sm touch-manipulation',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
              )}
            >
              {char}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Main keyboard component ──────────────────────────────────────────────────
export function AmharicKeyboard({ onInsert }: AmharicKeyboardProps) {
  const { t } = useLanguage()
  const [activeTab, setActiveTab] = useState<Tab>('main')
  const [popup, setPopup] = useState<PopupState | null>(null)

  const openPopup = useCallback((row: KeyboardRow, rect: DOMRect) => {
    setPopup({ row, anchorRect: rect })
  }, [])

  const closePopup = useCallback(() => setPopup(null), [])

  // Handle direct insert (for numbers/punctuation)
  const handleInsert = useCallback(
    (char: string) => {
      onInsert(char)
    },
    [onInsert]
  )

  const tabs: { id: Tab; label: string }[] = [
    { id: 'main', label: t.mainLetters },
    { id: 'labialized', label: t.labialized },
    { id: 'numbers', label: t.numbers },
    { id: 'punctuation', label: t.punctuation },
  ]

  return (
    <div className="flex flex-col gap-3">
      {/* Tab bar */}
      <div
        className="flex gap-0.5 p-1 bg-muted rounded-lg"
        role="tablist"
        aria-label="Keyboard sections"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => {
              setActiveTab(tab.id)
              setPopup(null)
            }}
            className={cn(
              'flex-1 py-1.5 px-1 text-[11px] sm:text-xs font-medium rounded-md transition-all duration-150 leading-tight text-center',
              activeTab === tab.id
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground hover:bg-card'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── MAIN LETTERS: grid of first-chars, popup on tap ── */}
      {activeTab === 'main' && (
        <div>
          <p className="text-[11px] text-muted-foreground mb-2 text-center">
            Tap a key to see all {7}–{8} variants
          </p>
          <div className="grid grid-cols-7 sm:grid-cols-9 md:grid-cols-10 lg:grid-cols-12 gap-1.5">
            {MAIN_ROWS.map((row) => (
              <FamilyKey key={row.id} row={row} onOpenPopup={openPopup} />
            ))}
          </div>
        </div>
      )}

      {/* ── LABIALIZED: same popup pattern, fewer columns ── */}
      {activeTab === 'labialized' && (
        <div>
          <p className="text-[11px] text-muted-foreground mb-2 text-center">
            Labialized consonants — tap to choose variant
          </p>
          <div className="grid grid-cols-5 gap-2">
            {LABIALIZED_ROWS.map((row) => (
              <FamilyKey key={row.id} row={row} onOpenPopup={openPopup} />
            ))}
          </div>
          <p className="text-[10px] text-muted-foreground mt-3 text-center">
            qʷ, ḥʷ, kʷ, xʷ, gʷ — labialized consonants with {LABIALIZED_VOWEL_ORDERS.join(', ')} vowel orders
          </p>
        </div>
      )}

      {/* ── NUMBERS ── */}
      {activeTab === 'numbers' && (
        <div className="flex flex-col gap-4">
          {/* Arabic digits */}
          <div>
            <p className="text-[10px] font-medium text-muted-foreground mb-2 uppercase tracking-wider">
              {t.arabicNumbers}
            </p>
            <div className="grid grid-cols-10 gap-1">
              {ARABIC_NUMBERS.map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => handleInsert(n)}
                  aria-label={`Insert ${n}`}
                  className={cn(
                    'h-10 flex items-center justify-center rounded-lg border border-border',
                    'bg-card text-foreground text-base font-mono font-medium',
                    'hover:bg-primary hover:text-primary-foreground hover:border-primary',
                    'active:scale-95 transition-all duration-100 shadow-sm touch-manipulation'
                  )}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          {/* Ethiopic 1–9 */}
          <div>
            <p className="text-[10px] font-medium text-muted-foreground mb-2 uppercase tracking-wider">
              {t.ethiopicNumbers} (1–9)
            </p>
            <div className="grid grid-cols-9 gap-1">
              {ETHIOPIC_ONES.map((n) => (
                <div key={n} className="flex flex-col items-center gap-0.5">
                  <button
                    type="button"
                    onClick={() => handleInsert(n)}
                    aria-label={`Insert Ethiopic ${ETHIOPIC_NUMBER_LABELS[n]}`}
                    className={cn(
                      'w-full h-11 flex items-center justify-center rounded-lg border border-border',
                      'font-ethiopic text-xl bg-key-surface text-key-text',
                      'hover:bg-primary hover:text-primary-foreground hover:border-primary',
                      'active:scale-95 transition-all duration-100 shadow-sm touch-manipulation'
                    )}
                  >
                    {n}
                  </button>
                  <span className="text-[9px] text-muted-foreground font-mono">
                    {ETHIOPIC_NUMBER_LABELS[n]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Ethiopic 10–90 */}
          <div>
            <p className="text-[10px] font-medium text-muted-foreground mb-2 uppercase tracking-wider">
              {t.ethiopicNumbers} (10–90)
            </p>
            <div className="grid grid-cols-9 gap-1">
              {ETHIOPIC_TENS.map((n) => (
                <div key={n} className="flex flex-col items-center gap-0.5">
                  <button
                    type="button"
                    onClick={() => handleInsert(n)}
                    aria-label={`Insert Ethiopic ${ETHIOPIC_NUMBER_LABELS[n]}`}
                    className={cn(
                      'w-full h-11 flex items-center justify-center rounded-lg border border-border',
                      'font-ethiopic text-xl bg-key-surface text-key-text',
                      'hover:bg-primary hover:text-primary-foreground hover:border-primary',
                      'active:scale-95 transition-all duration-100 shadow-sm touch-manipulation'
                    )}
                  >
                    {n}
                  </button>
                  <span className="text-[9px] text-muted-foreground font-mono">
                    {ETHIOPIC_NUMBER_LABELS[n]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 100 / 10,000 */}
          <div>
            <p className="text-[10px] font-medium text-muted-foreground mb-2 uppercase tracking-wider">
              100 / 10,000
            </p>
            <div className="flex gap-2">
              {ETHIOPIC_HUNDREDS.map((n) => (
                <div key={n} className="flex flex-col items-center gap-0.5">
                  <button
                    type="button"
                    onClick={() => handleInsert(n)}
                    aria-label={`Insert Ethiopic ${ETHIOPIC_NUMBER_LABELS[n]}`}
                    className={cn(
                      'h-12 w-16 flex items-center justify-center rounded-lg border border-border',
                      'font-ethiopic text-2xl bg-key-surface text-key-text',
                      'hover:bg-primary hover:text-primary-foreground hover:border-primary',
                      'active:scale-95 transition-all duration-100 shadow-sm touch-manipulation'
                    )}
                  >
                    {n}
                  </button>
                  <span className="text-[9px] text-muted-foreground font-mono">
                    {ETHIOPIC_NUMBER_LABELS[n]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── PUNCTUATION ── */}
      {activeTab === 'punctuation' && (
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
            {PUNCTUATION_MARKS.map((p) => (
              <div key={p} className="flex flex-col items-center gap-1">
                <button
                  type="button"
                  onClick={() => handleInsert(p)}
                  aria-label={`Insert ${PUNCTUATION_LABELS[p] ?? p}`}
                  className={cn(
                    'w-full h-12 flex items-center justify-center rounded-lg border border-border',
                    'font-ethiopic text-2xl bg-accent/20 text-foreground',
                    'hover:bg-primary hover:text-primary-foreground hover:border-primary',
                    'active:scale-95 transition-all duration-100 shadow-sm touch-manipulation'
                  )}
                >
                  {p}
                </button>
                <span className="text-[9px] text-muted-foreground text-center leading-tight max-w-full px-0.5 truncate">
                  {PUNCTUATION_LABELS[p] ?? p}
                </span>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            Ethiopic punctuation marks used in Amharic writing
          </p>
        </div>
      )}

      {/* Popup overlay */}
      {popup && (
        <CharPopup popup={popup} onInsert={onInsert} onClose={closePopup} />
      )}
    </div>
  )
}

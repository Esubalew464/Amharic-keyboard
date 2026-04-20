'use client'

import { cn } from '@/lib/utils'

interface AmharicKeyProps {
  char: string
  onInsert: (char: string) => void
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'utility' | 'number' | 'punctuation'
  label?: string
  className?: string
}

export function AmharicKey({
  char,
  onInsert,
  size = 'md',
  variant = 'default',
  label,
  className,
}: AmharicKeyProps) {
  return (
    <button
      type="button"
      onClick={() => onInsert(char)}
      aria-label={label ? `Insert ${label} (${char})` : `Insert ${char}`}
      className={cn(
        'relative inline-flex items-center justify-center rounded-md',
        'font-ethiopic select-none touch-manipulation',
        'transition-all duration-100 active:scale-95 active:shadow-inner',
        'border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        {
          // sizes
          'h-9 min-w-9 text-lg px-1': size === 'sm',
          'h-11 min-w-11 text-xl px-1.5': size === 'md',
          'h-12 min-w-12 text-2xl px-2': size === 'lg',
          // variants
          'bg-key-surface text-key-text hover:bg-primary hover:text-primary-foreground hover:border-primary shadow-sm':
            variant === 'default',
          'bg-secondary text-secondary-foreground hover:bg-muted-foreground hover:text-background border-border':
            variant === 'utility',
          'bg-card text-foreground hover:bg-primary hover:text-primary-foreground border-border shadow-sm':
            variant === 'number',
          'bg-accent/30 text-foreground hover:bg-primary hover:text-primary-foreground border-border shadow-sm':
            variant === 'punctuation',
        },
        className
      )}
    >
      {char}
    </button>
  )
}

'use client'

import { Languages } from 'lucide-react'
import { useLanguage, type Language } from '@/lib/language-context'
import { Button } from '@/components/ui/button'

export function SiteHeader() {
  const { lang, setLang, t } = useLanguage()

  const toggleLang = () => setLang(lang === 'en' ? 'am' : 'en')

  return (
    <header className="sticky top-0 z-20 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
        {/* Logo / Title */}
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
            <span className="font-ethiopic text-primary-foreground text-base leading-none font-bold">
              አ
            </span>
          </div>
          <div className="leading-tight">
            <h1 className="text-sm font-bold text-foreground leading-none">
              {lang === 'am' ? 'የአማርኛ ፊደል' : 'Amharic Keyboard'}
            </h1>
            <p className="text-[10px] text-muted-foreground leading-none mt-0.5 hidden sm:block">
              {t.subtitle}
            </p>
          </div>
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={toggleLang}
            className="gap-2 text-xs h-8"
            aria-label={`Switch to ${lang === 'en' ? 'Amharic' : 'English'}`}
          >
            <Languages className="h-3.5 w-3.5" />
            <span className="hidden xs:inline">{lang === 'en' ? 'አማርኛ' : 'English'}</span>
            <span className="xs:hidden font-ethiopic">{lang === 'en' ? 'አማ' : 'EN'}</span>
          </Button>
        </div>
      </div>
    </header>
  )
}

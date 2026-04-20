'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

export type Language = 'en' | 'am'

interface Translations {
  title: string
  subtitle: string
  typingArea: string
  placeholder: string
  copy: string
  clear: string
  download: string
  mainLetters: string
  labialized: string
  numbers: string
  punctuation: string
  aiAssistant: string
  aiPlaceholder: string
  send: string
  vowelOrders: string
  deleteKey: string
  spaceKey: string
  enterKey: string
  copied: string
  charCount: string
  language: string
  howToUse: string
  howToUseDesc: string
  translationPanel: string
  translateToEn: string
  translateToAm: string
  explainChar: string
  clearChat: string
  aiWelcome: string
  arabicNumbers: string
  ethiopicNumbers: string
  tapToInsert: string
  wordSeparator: string
  section: string
}

const translations: Record<Language, Translations> = {
  en: {
    title: 'Amharic Keyboard',
    subtitle: 'Type Amharic Fidel with ease',
    typingArea: 'Typing Area',
    placeholder: 'Tap the letters below to compose Amharic text...',
    copy: 'Copy',
    clear: 'Clear',
    download: 'Download',
    mainLetters: 'Main Letters',
    labialized: 'Labialized',
    numbers: 'Numbers',
    punctuation: 'Punctuation',
    aiAssistant: 'AI Translation Assistant',
    aiPlaceholder: 'Ask for translation, pronunciation, or grammar help...',
    send: 'Send',
    vowelOrders: 'Vowel Orders',
    deleteKey: 'Del',
    spaceKey: 'Space',
    enterKey: 'Enter',
    copied: 'Copied!',
    charCount: 'characters',
    language: 'Language',
    howToUse: 'How to Use',
    howToUseDesc: 'Tap any Amharic character to insert it into the text area. Use Space, Del, and Enter for editing.',
    translationPanel: 'Translation',
    translateToEn: 'Translate to English',
    translateToAm: 'Translate to Amharic',
    explainChar: 'Explain selected text',
    clearChat: 'Clear chat',
    aiWelcome: 'Selam! (ሰላም!) I am your built-in Amharic assistant — no API key needed. Ask me to translate words, explain any Fidel character, or help with Amharic grammar. What would you like to know?',
    arabicNumbers: 'Arabic Numerals',
    ethiopicNumbers: 'Ethiopic Numerals',
    tapToInsert: 'Tap a character to insert',
    wordSeparator: 'Word Sep.',
    section: 'Section',
  },
  am: {
    title: 'የአማርኛ ፊደል',
    subtitle: 'አማርኛ ፊደሎችን በቀላሉ ይጻፉ',
    typingArea: 'የጽሑፍ አካባቢ',
    placeholder: 'ከታቹ ያሉትን ፊደሎች ጠቅ ያድርጉ...',
    copy: 'ቅዳ',
    clear: 'ሰርዝ',
    download: 'አውርድ',
    mainLetters: 'ዋና ፊደሎች',
    labialized: 'ተጣቃሚ',
    numbers: 'ቁጥሮች',
    punctuation: 'ሥርዓተ ነጥብ',
    aiAssistant: 'AI ትርጉም ረዳት',
    aiPlaceholder: 'ትርጉም፣ አጠራር ወይም ሰዋሰው ጠይቁ...',
    send: 'ላክ',
    vowelOrders: 'የአናቅጽ ቅደም ተከተል',
    deleteKey: 'ሰርዝ',
    spaceKey: 'ክፍተት',
    enterKey: 'አስገባ',
    copied: 'ተቀዳ!',
    charCount: 'ፊደሎች',
    language: 'ቋንቋ',
    howToUse: 'እንዴት ይጠቀሙ',
    howToUseDesc: 'ማንኛውም የአማርኛ ፊደልን ጠቅ ያድርጉ። Space፣ Del እና Enter ለአርትዖት ይጠቀሙ።',
    translationPanel: 'ትርጉም',
    translateToEn: 'ወደ እንግሊዝኛ ትርጉም',
    translateToAm: 'ወደ አማርኛ ትርጉም',
    explainChar: 'ሰሌዳ ያብራሩ',
    clearChat: 'ውይይት ሰርዝ',
    aiWelcome: 'ሰላም! እኔ የአማርኛ ረዳትዎ ነኝ — ምንም API key አያስፈልግም። ቃሎችን ለመተርጎም፣ ፊደሎችን ለማብራራት ወይም ሰዋሰው ለመረዳት ይጠይቁኝ። ምን ማወቅ ይፈልጋሉ?',
    arabicNumbers: 'የአረብኛ ቁጥሮች',
    ethiopicNumbers: 'የኢትዮጵያ ቁጥሮች',
    tapToInsert: 'ፊደልን ጠቅ ያድርጉ',
    wordSeparator: 'የቃላት መለያ',
    section: 'ክፍል',
  },
}

interface LanguageContextValue {
  lang: Language
  setLang: (lang: Language) => void
  t: Translations
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>('en')

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}

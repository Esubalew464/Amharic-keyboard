// Self-contained Amharic knowledge engine
// No external API required.

export type Lang = 'am' | 'en'

const DICTIONARY: Record<string, { en: string; am: string; romanized: string }> = {
  'ሰላም':    { en: 'Hello / Peace', am: 'ሰላም - ሰላምታ ቃል ነው።', romanized: 'selam' },
  'አመሰግናለሁ': { en: 'Thank you', am: 'አመሰግናለሁ - ምስጋና ለመግለጽ ይጠቅማል።', romanized: 'ameseginalehu' },
  'አዎ':    { en: 'Yes', am: 'አዎ - አዎ ማለት ነው።', romanized: 'awo' },
  'አይ':    { en: 'No', am: 'አይ - አይደለም ማለት ነው።', romanized: 'ay' },
  'ውሃ':    { en: 'Water', am: 'ውሃ - ፈሳሽ ነው።', romanized: 'wiha' },
  'ምግብ':   { en: 'Food', am: 'ምግብ - ለመብላት ይጠቅማል።', romanized: 'migib' },
  'ቤት':    { en: 'House / Home', am: 'ቤት - ሰዎች የሚኖሩበት ቦታ ነው።', romanized: 'bet' },
  'ስም':    { en: 'Name', am: 'ስም - ሰውን ወይም ነገርን ለይቶ የሚጠራ ቃል ነው።', romanized: 'sim' },
  'ፍቅር':   { en: 'Love', am: 'ፍቅር - ጥልቅ ስሜት ነው።', romanized: "fik'ir" },
  'ልጅ':    { en: 'Child', am: 'ልጅ - ወጣት ሰው ነው።', romanized: 'lij' },
  'ሰው':    { en: 'Person / Human', am: 'ሰው - ሰብዓዊ ፍጡር ነው።', romanized: 'sew' },
  'ጊዜ':    { en: 'Time', am: 'ጊዜ - ወቅት ወይም ሰዓት ነው።', romanized: 'gize' },
  'ቀን':    { en: 'Day', am: 'ቀን - ፀሀይ ብርሃን ወቅት ነው።', romanized: "k'en" },
  'ሌሊት':   { en: 'Night', am: 'ሌሊት - ጨለማ ወቅት ነው።', romanized: 'lelit' },
  'ጠዋት':   { en: 'Morning', am: 'ጠዋት - ቀን መጀመሪያ ነው።', romanized: 'tewat' },
  'ምሽት':   { en: 'Evening', am: 'ምሽት - ቀን መጨረሻ ነው።', romanized: 'mishit' },
  'ትምህርት': { en: 'Education / School', am: 'ትምህርት - ዕውቀት ለማዳበር ይጠቅማል።', romanized: 'timhirt' },
  'ሀገር':   { en: 'Country / Nation', am: 'ሀገር - ህዝብ አንድ ሆኖ የሚኖርበት ቦታ ነው።', romanized: 'hager' },
  'ቤተሰብ':  { en: 'Family', am: 'ቤተሰብ - አንድ ቤት ውስጥ የሚኖሩ ሰዎች ናቸው።', romanized: 'beteseb' },
  'አባት':   { en: 'Father', am: 'አባት - ወንድ ወላጅ ነው።', romanized: 'abat' },
  'እናት':   { en: 'Mother', am: 'እናት - ሴት ወላጅ ነው።', romanized: 'inat' },
  'ወንድም':  { en: 'Brother', am: 'ወንድም - ወንድ ወንድም ነው።', romanized: 'wendim' },
  'እህት':   { en: 'Sister', am: 'እህት - ሴት እህት ነው።', romanized: 'ihit' },
  'ሐኪም':   { en: 'Doctor', am: 'ሐኪም - ሰዎችን የሚፈውስ ባለሙያ ነው።', romanized: 'hakim' },
  'መጽሐፍ':  { en: 'Book', am: 'መጽሐፍ - ለማንበብ ይጠቅማል።', romanized: 'metshaf' },
  'ቋንቋ':   { en: 'Language', am: 'ቋንቋ - ሰዎች ለመግባባት የሚጠቀሙበት ስርዓት ነው።', romanized: "k'wank'wa" },
  'አማርኛ':  { en: 'Amharic (the language)', am: 'አማርኛ - የኢትዮጵያ ኦፊሴላዊ ቋንቋ ነው።', romanized: 'amarigna' },
  'ኢትዮጵያ': { en: 'Ethiopia', am: 'ኢትዮጵያ - በምስራቅ አፍሪካ የምትገኝ ሀገር ነው።', romanized: "ityop'iya" },
  'ቡና':    { en: 'Coffee', am: 'ቡና - ኢትዮጵያ የቡና መገኛ ሀገር ናት።', romanized: 'buna' },
  'እንጀራ':  { en: 'Injera (Ethiopian flatbread)', am: 'እንጀራ - ዋና የኢትዮጵያ ምግብ ነው።', romanized: 'injera' },
}

const EN_TO_AM: Record<string, string> = {
  'hello': 'ሰላም', 'peace': 'ሰላም', 'thank you': 'አመሰግናለሁ', 'thanks': 'አመሰግናለሁ',
  'yes': 'አዎ', 'no': 'አይ', 'water': 'ውሃ', 'food': 'ምግብ', 'house': 'ቤት', 'home': 'ቤት',
  'name': 'ስም', 'love': 'ፍቅር', 'child': 'ልጅ', 'person': 'ሰው', 'human': 'ሰው',
  'time': 'ጊዜ', 'day': 'ቀን', 'night': 'ሌሊት', 'morning': 'ጠዋት', 'evening': 'ምሽት',
  'school': 'ትምህርት', 'education': 'ትምህርት', 'country': 'ሀገር', 'nation': 'ሀገር',
  'family': 'ቤተሰብ', 'father': 'አባት', 'mother': 'እናት', 'brother': 'ወንድም',
  'sister': 'እህት', 'doctor': 'ሐኪም', 'book': 'መጽሐፍ', 'language': 'ቋንቋ',
  'amharic': 'አማርኛ', 'ethiopia': 'ኢትዮጵያ', 'coffee': 'ቡና', 'injera': 'እንጀራ',
}

const FIDEL_ROWS: Record<string, { label: string; chars: string[]; romanized: string }> = {
  'ሀ': { label: 'h', chars: ['ሀ','ሁ','ሂ','ሃ','ሄ','ህ','ሆ'], romanized: 'ha hu hi ha he hə ho' },
  'ለ': { label: 'l', chars: ['ለ','ሉ','ሊ','ላ','ሌ','ል','ሎ'], romanized: 'la lu li la le lə lo' },
  'ሐ': { label: 'H', chars: ['ሐ','ሑ','ሒ','ሓ','ሔ','ሕ','ሖ'], romanized: 'Ha Hu Hi Ha He Hə Ho' },
  'መ': { label: 'm', chars: ['መ','ሙ','ሚ','ማ','ሜ','ም','ሞ'], romanized: 'ma mu mi ma me mə mo' },
  'ሠ': { label: 'ś', chars: ['ሠ','ሡ','ሢ','ሣ','ሤ','ሥ','ሦ'], romanized: 'śa śu śi śa śe śə śo' },
  'ረ': { label: 'r', chars: ['ረ','ሩ','ሪ','ራ','ሬ','ር','ሮ'], romanized: 'ra ru ri ra re rə ro' },
  'ሰ': { label: 's', chars: ['ሰ','ሱ','ሲ','ሳ','ሴ','ስ','ሶ'], romanized: 'sa su si sa se sə so' },
  'ሸ': { label: 'sh', chars: ['ሸ','ሹ','ሺ','ሻ','ሼ','ሽ','ሾ'], romanized: 'sha shu shi sha she shə sho' },
  'ቀ': { label: 'q', chars: ['ቀ','ቁ','ቂ','ቃ','ቄ','ቅ','ቆ'], romanized: 'qa qu qi qa qe qə qo' },
  'በ': { label: 'b', chars: ['በ','ቡ','ቢ','ባ','ቤ','ብ','ቦ'], romanized: 'ba bu bi ba be bə bo' },
  'ተ': { label: 't', chars: ['ተ','ቱ','ቲ','ታ','ቴ','ት','ቶ'], romanized: 'ta tu ti ta te tə to' },
  'ቸ': { label: 'ch', chars: ['ቸ','ቹ','ቺ','ቻ','ቼ','ች','ቾ'], romanized: 'cha chu chi cha che chə cho' },
  'ነ': { label: 'n', chars: ['ነ','ኑ','ኒ','ና','ኔ','ን','ኖ'], romanized: 'na nu ni na ne nə no' },
  'አ': { label: "' (glottal)", chars: ['አ','ኡ','ኢ','ኣ','ኤ','እ','ኦ'], romanized: 'a u i a e ə o' },
  'ከ': { label: 'k', chars: ['ከ','ኩ','ኪ','ካ','ኬ','ክ','ኮ'], romanized: 'ka ku ki ka ke kə ko' },
  'ወ': { label: 'w', chars: ['ወ','ዉ','ዊ','ዋ','ዌ','ው','ዎ'], romanized: 'wa wu wi wa we wə wo' },
  'ዘ': { label: 'z', chars: ['ዘ','ዙ','ዚ','ዛ','ዜ','ዝ','ዞ'], romanized: 'za zu zi za ze zə zo' },
  'የ': { label: 'y', chars: ['የ','ዩ','ዪ','ያ','ዬ','ይ','ዮ'], romanized: 'ya yu yi ya ye yə yo' },
  'ደ': { label: 'd', chars: ['ደ','ዱ','ዲ','ዳ','ዴ','ድ','ዶ'], romanized: 'da du di da de də do' },
  'ጀ': { label: 'j', chars: ['ጀ','ጁ','ጂ','ጃ','ጄ','ጅ','ጆ'], romanized: 'ja ju ji ja je jə jo' },
  'ገ': { label: 'g', chars: ['ገ','ጉ','ጊ','ጋ','ጌ','ግ','ጎ'], romanized: 'ga gu gi ga ge gə go' },
  'ጠ': { label: 'T (emphatic t)', chars: ['ጠ','ጡ','ጢ','ጣ','ጤ','ጥ','ጦ'], romanized: 'Ta Tu Ti Ta Te Tə To' },
  'ጨ': { label: 'C (emphatic ch)', chars: ['ጨ','ጩ','ጪ','ጫ','ጬ','ጭ','ጮ'], romanized: 'Ca Cu Ci Ca Ce Cə Co' },
  'ፀ': { label: 'S (emphatic s)', chars: ['ፀ','ፁ','ፂ','ፃ','ፄ','ፅ','ፆ'], romanized: 'Sa Su Si Sa Se Sə So' },
  'ፈ': { label: 'f', chars: ['ፈ','ፉ','ፊ','ፋ','ፌ','ፍ','ፎ'], romanized: 'fa fu fi fa fe fə fo' },
  'ፐ': { label: 'p', chars: ['ፐ','ፑ','ፒ','ፓ','ፔ','ፕ','ፖ'], romanized: 'pa pu pi pa pe pə po' },
}

const VOWEL_ORDER = ['1st (a)', '2nd (u)', '3rd (i)', '4th (a)', '5th (e)', '6th (ə)', '7th (o)']

const ETHIOPIC_NUMBERS: Record<string, string> = {
  '1': 'አንድ (and)',   '2': 'ሁለት (hulet)',  '3': 'ሶስት (sost)',
  '4': 'አራት (arat)',  '5': 'አምስት (amist)', '6': 'ስድስት (sidist)',
  '7': 'ሰባት (sebat)', '8': 'ስምንት (simint)', '9': 'ዘጠኝ (zetegn)',
  '10': 'አስር (asir)', '20': 'ሃያ (haya)',    '30': 'ሠላሳ (selasa)',
  '40': 'አርባ (arba)', '50': 'ሃምሳ (hamsa)',  '60': 'ስልሳ (silsa)',
  '70': 'ሰባ (seba)',  '80': 'ሰማኒያ (semaniya)', '90': 'ዘጠና (zetena)',
  '100': 'መቶ (meto)',
}

export function generateResponse(query: string): string {
  const q = query.trim()
  const ql = q.toLowerCase()

  const hasEthiopic = /[\u1200-\u137F]/.test(q)

  // 1. Single Ethiopic character info
  if (hasEthiopic && q.trim().length <= 3) {
    const char = [...q].find(c => c.charCodeAt(0) >= 0x1200 && c.charCodeAt(0) <= 0x137F)
    if (char) {
      for (const [base, row] of Object.entries(FIDEL_ROWS)) {
        const idx = row.chars.indexOf(char)
        if (idx !== -1) {
          return `**Character: ${char}**

- Family: **${row.label}** (base: ${base})
- Vowel order: **${VOWEL_ORDER[idx] ?? idx + 1}**
- Romanization: **${row.romanized.split(' ')[idx] ?? ''}**

All 7 forms: ${row.chars.map((c, i) => `${c}(${i + 1})`).join(' · ')}

*Tip: tap any key on the keyboard to see all 7 vowel variants.*`
        }
      }
      return `**Character: ${char}** (U+${char.charCodeAt(0).toString(16).toUpperCase()})\nThis is an Ethiopic Ge'ez script character. Ask me to explain a specific consonant family like ሀ, ለ, or ሰ.`
    }
  }

  // 2. Amharic dictionary lookup
  for (const [word, info] of Object.entries(DICTIONARY)) {
    if (q.includes(word)) {
      return `**${word}** (${info.romanized})\n\n**English:** ${info.en}\n\n**In Amharic:** ${info.am}\n\n*Pronunciation: ${info.romanized}*`
    }
  }

  // 3. English → Amharic
  const transMatch = ql.match(/(?:translate|how do you say|what is)\s+["']?([a-z\s]+?)["']?\s*(?:in amharic|to amharic)?$/i)
  if (transMatch) {
    const word = transMatch[1].trim()
    const am = EN_TO_AM[word]
    if (am && DICTIONARY[am]) {
      const info = DICTIONARY[am]
      return `**"${word}" in Amharic:**\n\n**${am}** — ${info.romanized}\n\n${info.am}`
    }
    return `I don't have "${word}" in my dictionary yet.\n\nWords I know: ሰላም (hello), ቤት (house), ፍቅር (love), ቡና (coffee), እናት (mother), አባት (father), ትምህርት (education)...`
  }

  // 4. Number queries
  const numMatch = ql.match(/\b(\d+)\b/)
  if (numMatch && ETHIOPIC_NUMBERS[numMatch[1]]) {
    return `**Number ${numMatch[1]} in Amharic:**\n\n${ETHIOPIC_NUMBERS[numMatch[1]]}\n\n*The Ge'ez script also has its own numeral symbols: ፩ ፪ ፫ ፬ ፭ ፮ ፯ ፰ ፱ (1-9)*`
  }

  // 5. Greetings
  if (/how are you|dehna/i.test(ql)) {
    return `**Greetings in Amharic:**\n\n- ደህና ነህ? (dehna neh?) — How are you? (to male)\n- ደህና ነሽ? (dehna nesh?) — How are you? (to female)\n- ደህና ነኝ፣ አመሰግናለሁ (dehna negn, ameseginalehu) — I am fine, thank you\n- እንዴት ነህ? (indet neh?) — How are you? (informal)`
  }

  if (/good morning|good afternoon|good evening|good night/i.test(ql)) {
    return `**Time-based greetings:**\n\n- እንደምን አደሩ? (indemn aderu?) — Good morning\n- እንደምን ዋሉ? (indemn walu?) — Good afternoon\n- እንደምን አመሹ? (indemn ameshu?) — Good evening\n- ሌሊቱን ደህና አድሩ (lelitun dehna adru) — Good night`
  }

  if (/my name|introduce|ስሜ/i.test(ql)) {
    return `**Introducing yourself:**\n\n- ስሜ ______ ነው (sime ___ new) — My name is ___\n- ስምህ ማን ነው? (simih man new?) — What is your name? (to male)\n- ስምሽ ማን ነው? (simish man new?) — What is your name? (to female)`
  }

  if (/where is|where are|yet new|የት ነው/i.test(ql)) {
    return `**Asking "Where":**\n\n- የት ነው? (yet new?) — Where is it?\n- ሆቴሉ የት ነው? (hotelu yet new?) — Where is the hotel?\n- ምግብ ቤቱ የት ነው? (migib betu yet new?) — Where is the restaurant?`
  }

  if (/how much|price|cost|ዋጋ|ስንት/i.test(ql)) {
    return `**Asking prices:**\n\n- ዋጋው ስንት ነው? (wagaw sint new?) — How much does it cost?\n- ዋጋ (waga) — Price\n- ብር (birr) — Ethiopian Birr (currency)`
  }

  // 6. Topic knowledge
  if (/vowel|fidel|order/i.test(ql)) {
    return `**The 7 Fidel Vowel Orders**

Each consonant has 7 forms, one per vowel:

| Order | Vowel sound | ሰ family |
|-------|-------------|---------|
| 1st | a (about) | ሰ |
| 2nd | u (moon)  | ሱ |
| 3rd | i (see)   | ሲ |
| 4th | a (car)   | ሳ |
| 5th | e (say)   | ሴ |
| 6th | e (bit)   | ስ |
| 7th | o (go)    | ሶ |

*Tap any key on the keyboard to see all 7 variants in a popup.*`
  }

  if (/labialized|kw|gw|qw/i.test(ql)) {
    return `**Labialized Consonants**

Pronounced with rounded lips (w-sound added). 5 families with 5 forms each:

- qw: ቈ ቊ ቋ ቌ ቍ
- hw: ኈ ኊ ኋ ኌ ኍ
- kw: ኰ ኲ ኳ ኴ ኵ
- xw: ዀ ዂ ዃ ዄ ዅ
- gw: ጐ ጒ ጓ ጔ ጕ`
  }

  if (/punctuation/i.test(ql)) {
    return `**Ethiopic Punctuation**

| Symbol | Name | Use |
|--------|------|-----|
| ፡ | Word separator | Between words |
| ። | Full stop | End of sentence |
| ፣ | Comma | Short pause |
| ፤ | Semicolon | Medium pause |
| ፥ | Colon | Before a list |
| ፧ | Question mark | Questions |
| ፨ | Section mark | Paragraph break |`
  }

  if (/grammar|verb|noun|tense|sentence structure|sov/i.test(ql)) {
    return `**Basic Amharic Grammar**

**Word order:** Subject - Object - Verb (SOV)
- English: "I drink coffee"
- Amharic: "እኔ ቡና እጠጣለሁ" (I coffee drink)

**Verbs always go at the end.**

**Gender:**
- Masculine: -ው (e.g., ልጁ = the boy)
- Feminine: -ዋ (e.g., ልጅቷ = the girl)

**Negation:** Add አይ- or -ም
- ቡና ነው (it is coffee) → ቡና አይደለም (it is not coffee)

**Plural:** Add -ዎች
- ልጅ (child) → ልጆች (children)
- ቤት (house) → ቤቶች (houses)

**Verb endings (present):**
- -አለሁ: I do
- -አለህ: You do (male)
- -አለሽ: You do (female)
- -አሉ: They do`
  }

  if (/alphabet|script|ge.?ez|ethiopic|fidel|writing/i.test(ql)) {
    return `**The Amharic Fidel Script**

Amharic uses the **Ge'ez script** (Ethiopic/Fidel), one of the world's oldest scripts still in active use.

- 33 main consonant families x 7 vowel forms = 231 characters
- 5 labialized families x 5 forms = 25 more
- Plus Ethiopic numerals and punctuation
- Written left to right
- No uppercase or lowercase

**The 7 vowel orders:** a · u · i · a · e · ə · o

**History:** Dates to at least the 4th century AD. Used for Amharic, Tigrinya, Ge'ez (liturgical), and other Ethiopian/Eritrean languages.

*Tap any letter on the keyboard to see all 7 variants.*`
  }

  if (/hi|hello|hey|selam|ሰላም/i.test(ql)) {
    return `ሰላም! (Selam!) — Hello!

I am your built-in Amharic language assistant. Ask me about:

- **Translate words** — "translate ሰላም" or "how do you say love in Amharic"
- **Letter info** — type any Ethiopic character like ሰ or ለ
- **Grammar** — "explain Amharic grammar"
- **The Fidel system** — "explain vowel orders"
- **Numbers** — "how do you say 50 in Amharic"
- **Phrases** — "how do you say good morning"

What would you like to know?`
  }

  // Default
  return `I can help with Amharic! Try asking:

- "Translate ሰላም" — get the English meaning
- "How do you say thank you in Amharic?"
- "What is the letter ሀ?"
- "Explain Amharic vowel orders"
- "How does Amharic grammar work?"
- "How do you say good morning?"
- "How much is this in Amharic?"

You asked: *"${q}"*
I do not have a specific answer for that, but ask about letters, words, grammar, or numbers and I will help!`
}

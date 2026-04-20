/**
 * Amharic transliteration map.
 *
 * Rules (longest match wins):
 *  - Multi-character sequences like "sh", "ch", "ng" must be checked BEFORE
 *    their single-character prefixes.
 *  - Each consonant alone maps to its 6th-order (ə) form — the "neutral" vowel.
 *  - consonant + vowel suffix maps to the appropriate order.
 *
 * Vowel suffixes:
 *   (none / e / E) → order 1 (ä)   e.g. "he" → ሀ (already mapped alone since 'h' = ሀ)
 *   u / U          → order 2 (u)
 *   i / I          → order 3 (i)
 *   a / A          → order 4 (a)
 *   ee / E         → order 5 (ē)
 *   (bare)         → order 6 (ə)  — consonant alone
 *   o / O          → order 7 (o)
 *   wa / W         → order 8 (ʷa) where available
 */

type TranslitEntry = {
  chars: string[]  // vowel orders 1-8 (index 0 = ä, 5 = ə, etc.)
}

// Vowel suffixes in priority order (longest first within a consonant family)
// order: array index (0=ä, 1=u, 2=i, 3=a, 4=ē, 5=ə, 6=o, 7=ʷa)
export const VOWEL_SUFFIXES: Array<{ suffix: string; order: number }> = [
  { suffix: 'ee', order: 4 }, // ē (index 4)
  { suffix: 'oo', order: 6 }, // o  (index 6)
  { suffix: 'wa', order: 7 }, // ʷa (index 7, only for 8-vowel consonants)
  { suffix: 'u',  order: 1 }, // u  (index 1)
  { suffix: 'i',  order: 2 }, // i  (index 2)
  { suffix: 'a',  order: 3 }, // a  (index 3)
  { suffix: 'e',  order: 0 }, // ä  (index 0)
  { suffix: 'o',  order: 6 }, // o  (index 6)
]

// Consonant stem → array of chars indexed by vowel order (0=ä, 1=u, 2=i, 3=a, 4=ē, 5=ə, 6=o, 7=ʷa)
// index 5 (ə) is the "bare consonant" default
export const CONSONANT_MAP: Record<string, string[]> = {
  // h family
  'h':   ['ሀ','ሁ','ሂ','ሃ','ሄ','ህ','ሆ'],
  // l family
  'l':   ['ለ','ሉ','ሊ','ላ','ሌ','ል','ሎ','ሏ'],
  // H (ሐ) pharyngeal h
  'H':   ['ሐ','ሑ','ሒ','ሓ','ሔ','ሕ','ሖ','ሗ'],
  // m family
  'm':   ['መ','ሙ','ሚ','ማ','ሜ','ም','ሞ','ሟ'],
  // r family
  'r':   ['ረ','ሩ','ሪ','ራ','ሬ','ር','ሮ','ሯ'],
  // s family
  's':   ['ሰ','ሱ','ሲ','ሳ','ሴ','ስ','ሶ','ሷ'],
  // sh family (must come before 's')
  'sh':  ['ሸ','ሹ','ሺ','ሻ','ሼ','ሽ','ሾ','ሿ'],
  // q family
  'q':   ['ቀ','ቁ','ቂ','ቃ','ቄ','ቅ','ቆ'],
  // b family
  'b':   ['በ','ቡ','ቢ','ባ','ቤ','ብ','ቦ','ቧ'],
  // v family
  'v':   ['ቨ','ቩ','ቪ','ቫ','ቬ','ቭ','ቮ','ቯ'],
  // t family
  't':   ['ተ','ቱ','ቲ','ታ','ቴ','ት','ቶ','ቷ'],
  // ch family (must come before 'c')
  'ch':  ['ቸ','ቹ','ቺ','ቻ','ቼ','ች','ቾ','ቿ'],
  // c → ቸ family (alias for ch)
  'c':   ['ቸ','ቹ','ቺ','ቻ','ቼ','ች','ቾ','ቿ'],
  // n family
  'n':   ['ነ','ኑ','ኒ','ና','ኔ','ን','ኖ','ኗ'],
  // ny / gn family (ñ)
  'ny':  ['ኘ','ኙ','ኚ','ኛ','ኜ','ኝ','ኞ','ኟ'],
  'gn':  ['ኘ','ኙ','ኚ','ኛ','ኜ','ኝ','ኞ','ኟ'],
  // glottal stop / vowels alone (አ family)
  "'":   ['አ','ኡ','ኢ','ኣ','ኤ','እ','ኦ','ኧ'],
  // k family
  'k':   ['ከ','ኩ','ኪ','ካ','ኬ','ክ','ኮ','ኯ'],
  // kw labialized
  'kw':  ['ኰ','_','ኲ','ኳ','ኴ','ኵ'],
  // w family
  'w':   ['ወ','ዉ','ዊ','ዋ','ዌ','ው','ዎ'],
  // z family
  'z':   ['ዘ','ዙ','ዚ','ዛ','ዜ','ዝ','ዞ','ዟ'],
  // zh family (must come before 'z')
  'zh':  ['ዠ','ዡ','ዢ','ዣ','ዤ','ዥ','ዦ','ዧ'],
  // y family
  'y':   ['የ','ዩ','ዪ','ያ','ዬ','ይ','ዮ'],
  // d family
  'd':   ['ደ','ዱ','ዲ','ዳ','ዴ','ድ','ዶ','ዷ'],
  // j family
  'j':   ['ጀ','ጁ','ጂ','ጃ','ጄ','ጅ','ጆ','ጇ'],
  // g family
  'g':   ['ገ','ጉ','ጊ','ጋ','ጌ','ግ','ጎ'],
  // gw labialized (5 vowel orders: ä, i, a, ē, ə)
  'gw':  ['ጐ','_','ጒ','ጓ','ጔ','ጕ'],
  // T (ṭ) emphatic t
  'T':   ['ጠ','ጡ','ጢ','ጣ','ጤ','ጥ','ጦ','ጧ'],
  // CH emphatic ch
  'CH':  ['ጨ','ጩ','ጪ','ጫ','ጬ','ጭ','ጮ','ጯ'],
  // ts (ṣ) emphatic
  'ts':  ['ጸ','ጹ','ጺ','ጻ','ጼ','ጽ','ጾ','ጿ'],
  // f family
  'f':   ['ፈ','ፉ','ፊ','ፋ','ፌ','ፍ','ፎ','ፏ'],
  // p family
  'p':   ['ፐ','ፑ','ፒ','ፓ','ፔ','ፕ','ፖ','ፗ'],
  // x family
  'x':   ['ኸ','ኹ','ኺ','ኻ','ኼ','ኽ','ኾ'],
  // Q (emphatic q)
  'Q':   ['ቐ','ቑ','ቒ','ቓ','ቔ','ቕ','ቖ'],
  // hh (h with underscore - pharyngeal h)
  'hh':  ['ኀ','ኁ','ኂ','ኃ','ኄ','ኅ','ኆ','ኇ'],
  // ph (pharyngeal)
  'ph':  ['ዐ','ዑ','ዒ','ዓ','ዔ','ዕ','ዖ'],
  // ge (voiced gh)
  'ge':  ['ዸ','ዹ','ዺ','ዻ','ዼ','ዽ','ዾ','ዿ'],
  // pp (emphatic p)
  'pp':  ['ጰ','ጱ','ጲ','ጳ','ጴ','ጵ','ጶ','ጷ'],
  // ss (emphatic s)
  'ss':  ['ፀ','ፁ','ፂ','ፃ','ፄ','ፅ','ፆ'],
  // Labialized consonants (qw, hw, kw, xw, gw)
  'qw':  ['ቈ','_','ቊ','ቋ','ቌ','ቍ'],
  'hw':  ['ኈ','_','ኊ','ኋ','ኌ','ኍ'],
  'xw':  ['ዀ','_','ዂ','ዃ','ዄ','ዅ'],
}

// Standalone vowels (typed alone — no consonant prefix)
export const STANDALONE_VOWELS: Record<string, string> = {
  'a': 'አ',   // አ
  'e': 'እ',   // እ
  'i': 'ኢ',   // ኢ
  'u': 'ኡ',   // ኡ
  'o': 'ኦ',   // ኦ
  'A': 'ኣ',
  'E': 'ኤ',
}

// Numbers and punctuation pass-through
export const PASS_THROUGH_KEYS = new Set([
  ' ', 'Enter', 'Backspace', 'Delete', 'ArrowLeft', 'ArrowRight',
  'ArrowUp', 'ArrowDown', 'Home', 'End', 'Tab',
])

// Amharic punctuation triggered by specific keys
export const PUNCTUATION_KEYS: Record<string, string> = {
  '.':  '።',  // Ethiopic full stop
  ',':  '፣',  // Ethiopic comma
  ';':  '፤',  // Ethiopic semicolon
  ':':  '፥',  // Ethiopic colon
  '?':  '፧',  // Ethiopic question mark
  '!':  '!',
  '-':  '-',
  '(':  '(',
  ')':  ')',
  '"':  '"',
}

/**
 * Attempt to resolve a buffer string into an Amharic character.
 * Returns { char, consumed } or null if no match.
 *
 * Strategy:
 *  1. Try all consonant stems longest first.
 *  2. For each matching stem, check if a vowel suffix follows.
 *  3. If the full (stem + suffix) equals the entire buffer → resolve it.
 *  4. Also handle standalone vowels when buffer is a single vowel key.
 */
export function resolveBuffer(buffer: string): { char: string; consumed: number } | null {
  if (!buffer) return null

  // Sort consonant keys longest first to get maximal munch
  const stems = Object.keys(CONSONANT_MAP).sort((a, b) => b.length - a.length)

  for (const stem of stems) {
    if (!buffer.startsWith(stem)) continue
    const rest = buffer.slice(stem.length)
    const chars = CONSONANT_MAP[stem]
    const isLabialized = chars.length === 5 // Labialized consonants have only 5 vowel orders

    // Try vowel suffixes (longest first)
    for (const { suffix, order } of VOWEL_SUFFIXES) {
      if (rest === suffix) {
        // For labialized, only orders 0-4 are valid
        if (isLabialized && order > 4) continue
        const ch = chars[order]
        if (ch && ch !== '_') {
          return { char: ch, consumed: stem.length + suffix.length }
        }
      }
    }

    // No vowel suffix — bare consonant (order 5 = ə)
    // For labialized, the bare form is at index 4
    if (rest === '') {
      const index = isLabialized ? 4 : 5
      const ch = chars[index] ?? chars[0]
      if (ch && ch !== '_') {
        return { char: ch, consumed: stem.length }
      }
    }
  }

  // Standalone vowel
  if (buffer.length === 1 && STANDALONE_VOWELS[buffer]) {
    return { char: STANDALONE_VOWELS[buffer], consumed: 1 }
  }

  return null
}

/**
 * Check whether the current buffer is a valid prefix of any known stem+vowel combo.
 * Used to decide whether to wait for more input or flush.
 *
 * Returns true if the buffer could still be extended into a complete mapping.
 */
export function isValidPrefix(buffer: string): boolean {
  if (!buffer) return false

  const stems = Object.keys(CONSONANT_MAP)

  for (const stem of stems) {
    const chars = CONSONANT_MAP[stem]
    const isLabialized = chars.length === 5 // Labialized consonants have only 5 vowel orders

    // Buffer is a prefix of a stem (e.g. buffer="s", stem="sh")
    if (stem.startsWith(buffer)) return true

    // Stem is a prefix of the buffer → check if rest matches/extends a vowel suffix
    if (buffer.startsWith(stem)) {
      const rest = buffer.slice(stem.length)
      if (rest === '') return true // bare consonant is valid
      for (const { suffix, order } of VOWEL_SUFFIXES) {
        // Skip orders beyond what labialized consonants support
        if (isLabialized && order > 4) continue
        if (suffix.startsWith(rest)) return true
      }
    }
  }

  // Standalone vowels (single char)
  if (buffer.length === 1 && STANDALONE_VOWELS[buffer] !== undefined) return true

  return false
}

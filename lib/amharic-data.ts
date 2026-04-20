export interface KeyboardRow {
  id: string
  label: string
  romanization: string
  chars: string[]
}

export const VOWEL_ORDERS_7 = ['ä', 'u', 'i', 'a', 'ē', 'ə', 'o']
export const VOWEL_ORDERS_8 = ['ä', 'u', 'i', 'a', 'ē', 'ə', 'o', 'ʷa']
export const LABIALIZED_VOWEL_ORDERS = ['ä', 'i', 'a', 'ē', 'ə']

export const MAIN_ROWS: KeyboardRow[] = [
  { id: 'h',  label: 'h',   romanization: 'h',   chars: ['ሀ','ሁ','ሂ','ሃ','ሄ','ህ','ሆ'] },
  { id: 'l',  label: 'l',   romanization: 'l',   chars: ['ለ','ሉ','ሊ','ላ','ሌ','ል','ሎ','ሏ'] },
  { id: 'H',  label: 'H',   romanization: 'H',   chars: ['ሐ','ሑ','ሒ','ሓ','ሔ','ሕ','ሖ','ሗ'] },
  { id: 'm',  label: 'm',   romanization: 'm',   chars: ['መ','ሙ','ሚ','ማ','ሜ','ም','ሞ','ሟ'] },
  { id: 'S',  label: 'ś',   romanization: 'ś',   chars: ['ሠ','ሡ','ሢ','ሣ','ሤ','ሥ','ሦ','ሧ'] },
  { id: 'r',  label: 'r',   romanization: 'r',   chars: ['ረ','ሩ','ሪ','ራ','ሬ','ር','ሮ','ሯ'] },
  { id: 's',  label: 's',   romanization: 's',   chars: ['ሰ','ሱ','ሲ','ሳ','ሴ','ስ','ሶ','ሷ'] },
  { id: 'sh', label: 'š',   romanization: 'š',   chars: ['ሸ','ሹ','ሺ','ሻ','ሼ','ሽ','ሾ','ሿ'] },
  { id: 'q',  label: 'q',   romanization: 'q',   chars: ['ቀ','ቁ','ቂ','ቃ','ቄ','ቅ','ቆ'] },
  { id: 'Q',  label: 'Q',   romanization: 'Q',   chars: ['ቐ','ቑ','ቒ','ቓ','ቔ','ቕ','ቖ'] },
  { id: 'b',  label: 'b',   romanization: 'b',   chars: ['በ','ቡ','ቢ','ባ','ቤ','ብ','ቦ','ቧ'] },
  { id: 'v',  label: 'v',   romanization: 'v',   chars: ['ቨ','ቩ','ቪ','ቫ','ቬ','ቭ','ቮ','ቯ'] },
  { id: 't',  label: 't',   romanization: 't',   chars: ['ተ','ቱ','ቲ','ታ','ቴ','ት','ቶ','ቷ'] },
  { id: 'c',  label: 'č',   romanization: 'č',   chars: ['ቸ','ቹ','ቺ','ቻ','ቼ','ች','ቾ','ቿ'] },
  { id: 'hh', label: 'ḥ',   romanization: 'ḥ',   chars: ['ኀ','ኁ','ኂ','ኃ','ኄ','ኅ','ኆ','ኇ'] },
  { id: 'n',  label: 'n',   romanization: 'n',   chars: ['ነ','ኑ','ኒ','ና','ኔ','ን','ኖ','ኗ'] },
  { id: 'nn', label: 'ñ',   romanization: 'ñ',   chars: ['ኘ','ኙ','ኚ','ኛ','ኜ','ኝ','ኞ','ኟ'] },
  { id: 'gl', label: "'",   romanization: "'",   chars: ['አ','ኡ','ኢ','ኣ','ኤ','እ','ኦ','ኧ'] },
  { id: 'k',  label: 'k',   romanization: 'k',   chars: ['ከ','ኩ','ኪ','ካ','ኬ','ክ','ኮ','ኯ'] },
  { id: 'x',  label: 'x',   romanization: 'x',   chars: ['ኸ','ኹ','ኺ','ኻ','ኼ','ኽ','ኾ'] },
  { id: 'w',  label: 'w',   romanization: 'w',   chars: ['ወ','ዉ','ዊ','ዋ','ዌ','ው','ዎ','ዏ'] },
  { id: 'ph', label: 'ʿ',   romanization: 'ʿ',   chars: ['ዐ','ዑ','ዒ','ዓ','ዔ','ዕ','ዖ'] },
  { id: 'z',  label: 'z',   romanization: 'z',   chars: ['ዘ','ዙ','ዚ','ዛ','ዜ','ዝ','ዞ','ዟ'] },
  { id: 'zh', label: 'ž',   romanization: 'ž',   chars: ['ዠ','ዡ','ዢ','ዣ','ዤ','ዥ','ዦ','ዧ'] },
  { id: 'y',  label: 'y',   romanization: 'y',   chars: ['የ','ዩ','ዪ','ያ','ዬ','ይ','ዮ'] },
  { id: 'd',  label: 'd',   romanization: 'd',   chars: ['ደ','ዱ','ዲ','ዳ','ዴ','ድ','ዶ','ዷ'] },
  { id: 'ge', label: 'ğ',   romanization: 'ğ',   chars: ['ዸ','ዹ','ዺ','ዻ','ዼ','ዽ','ዾ','ዿ'] },
  { id: 'j',  label: 'j',   romanization: 'j',   chars: ['ጀ','ጁ','ጂ','ጃ','ጄ','ጅ','ጆ','ጇ'] },
  { id: 'g',  label: 'g',   romanization: 'g',   chars: ['ገ','ጉ','ጊ','ጋ','ጌ','ግ','ጎ'] },
  { id: 'T',  label: 'ṭ',   romanization: 'ṭ',   chars: ['ጠ','ጡ','ጢ','ጣ','ጤ','ጥ','ጦ','ጧ'] },
  { id: 'C',  label: 'č̣',  romanization: 'č̣',  chars: ['ጨ','ጩ','ጪ','ጫ','ጬ','ጭ','ጮ','ጯ'] },
  { id: 'pp', label: "p'",  romanization: "p'",  chars: ['ጰ','ጱ','ጲ','ጳ','ጴ','ጵ','ጶ','ጷ'] },
  { id: 'ts', label: 'ṣ',   romanization: 'ṣ',   chars: ['ጸ','ጹ','ጺ','ጻ','ጼ','ጽ','ጾ','ጿ'] },
  { id: 'ss', label: 'ṡ',   romanization: 'ṡ',   chars: ['ፀ','ፁ','ፂ','ፃ','ፄ','ፅ','ፆ'] },
  { id: 'f',  label: 'f',   romanization: 'f',   chars: ['ፈ','ፉ','ፊ','ፋ','ፌ','ፍ','ፎ','ፏ'] },
  { id: 'p',  label: 'p',   romanization: 'p',   chars: ['ፐ','ፑ','ፒ','ፓ','ፔ','ፕ','ፖ','ፗ'] },
]

export const LABIALIZED_ROWS: KeyboardRow[] = [
  { id: 'qw', label: 'qʷ', romanization: 'qʷ', chars: ['ቈ','ቊ','ቋ','ቌ','ቍ'] },
  { id: 'hw', label: 'ḥʷ', romanization: 'ḥʷ', chars: ['ኈ','ኊ','ኋ','ኌ','ኍ'] },
  { id: 'kw', label: 'kʷ', romanization: 'kʷ', chars: ['ኰ','ኲ','ኳ','ኴ','ኵ'] },
  { id: 'xw', label: 'xʷ', romanization: 'xʷ', chars: ['ዀ','ዂ','ዃ','ዄ','ዅ'] },
  { id: 'gw', label: 'gʷ', romanization: 'gʷ', chars: ['ጐ','ጒ','ጓ','ጔ','ጕ'] },
]

export const PUNCTUATION_MARKS = ['፡', '።', '፣', '፤', '፥', '፦', '፧', '፨', '×']

export const ETHIOPIC_ONES = ['፩', '፪', '፫', '፬', '፭', '፮', '፯', '፰', '፱']
export const ETHIOPIC_TENS = ['፲', '፳', '፴', '፵', '፶', '፷', '፸', '፹', '፺']
export const ETHIOPIC_HUNDREDS = ['፻', '፼']
export const ARABIC_NUMBERS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0']

export const PUNCTUATION_LABELS: Record<string, string> = {
  '፡': 'word separator',
  '።': 'full stop',
  '፣': 'comma',
  '፤': 'semicolon',
  '፥': 'colon',
  '፦': 'preface colon',
  '፧': 'question mark',
  '፨': 'paragraph separator',
  '×': 'section sign',
}

export const ETHIOPIC_NUMBER_LABELS: Record<string, string> = {
  '፩': '1', '፪': '2', '፫': '3', '፬': '4', '፭': '5',
  '፮': '6', '፯': '7', '፰': '8', '፱': '9',
  '፲': '10', '፳': '20', '፴': '30', '፵': '40', '፶': '50',
  '፷': '60', '፸': '70', '፹': '80', '፺': '90',
  '፻': '100', '፼': '10,000',
}

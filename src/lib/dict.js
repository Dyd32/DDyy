// Tra từ điển tiếng Anh (Free Dictionary API): phiên âm IPA, file phát âm giọng thật, ví dụ.
import { translate } from './translate'
import { toPinyin } from './text'

export async function lookupEnglish(word) {
  try {
    const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word.toLowerCase())}`)
    if (!res.ok) return {}
    const [entry] = await res.json()
    const phon = entry.phonetics || []
    const withAudio = phon.find((p) => p.audio && /-us\.mp3$/.test(p.audio)) || phon.find((p) => p.audio)
    const ipa = entry.phonetic || phon.find((p) => p.text)?.text || ''
    let example = ''
    for (const m of entry.meanings || []) {
      const d = m.definitions?.find((x) => x.example)
      if (d) { example = d.example; break }
    }
    return { reading: ipa, audio: withAudio?.audio || '', example }
  } catch {
    return {}
  }
}

/** Tự điền phiên âm / pinyin, nghĩa tiếng Việt cho một từ */
export async function enrich(word, lang) {
  if (lang === 'zh') {
    const meaning = await translate(word, 'zh', 'vi').catch(() => '')
    return { reading: toPinyin(word), meaning }
  }
  const [info, meaning] = await Promise.all([
    lookupEnglish(word),
    translate(word, 'en', 'vi').catch(() => ''),
  ])
  return { ...info, meaning }
}

// Tự thêm thẻ: tự tra phiên âm/pinyin + nghĩa, người dùng không cần điền gì.
import { enrich } from './dict'
import { addCard } from './srs'
import { getState } from './store'
import { hasHan } from './text'

export function isSaved(word, lang) {
  return getState().cards.some((c) => c.lang === lang && c.word.toLowerCase() === word.toLowerCase())
}

export async function autoAdd(word, lang, context = '') {
  const w = word.trim()
  if (!w) return { status: 'skip' }
  if (isSaved(w, lang)) return { status: 'exists' }
  const info = await enrich(w, lang)
  if (!info.meaning) return { status: 'fail', error: 'Không tra được nghĩa' }
  const example = info.example || (context && context.length <= 160 ? context.trim() : '')
  addCard({ word: w, lang, ...info, example })
  return { status: 'added' }
}

/** Thêm nhiều từ lần lượt (tránh gọi API dồn dập). onProgress(done, total) */
export async function autoAddMany(words, lang, context = '', onProgress) {
  const res = { added: 0, exists: 0, fail: 0 }
  for (let i = 0; i < words.length; i++) {
    const l = lang || (hasHan(words[i]) ? 'zh' : 'en')
    try {
      const r = await autoAdd(words[i], l, context)
      if (r.status in res) res[r.status]++
    } catch {
      res.fail++
    }
    onProgress?.(i + 1, words.length)
  }
  return res
}

/** Tách chuỗi người dùng dán vào thành danh sách từ */
export function splitWords(text) {
  return [...new Set(text.split(/[\n,;，；、|]+/).map((s) => s.trim()).filter(Boolean))]
}

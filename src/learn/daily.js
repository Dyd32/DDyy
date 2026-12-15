// Từ mới mỗi ngày: tự chọn N từ tiếng Anh + N từ tiếng Trung chưa có trong bộ thẻ, giữ cố định trong ngày
import { getState, setState, today } from '../lib/store'
import { TOEIC_TOPICS, HSK_LEVELS } from './vocabBank'
import { inDeck } from './bankActions'

// Ưu tiên các chủ đề mở rộng (lộ trình đã lo 12 chủ đề đầu), rồi đến phần còn lại
const EN_ORDER = [...TOEIC_TOPICS.slice(12), ...TOEIC_TOPICS.slice(0, 12)].flatMap((t) => t.words.map((w) => ({ ...w, topic: t.name })))
const ZH_ORDER = HSK_LEVELS.flatMap((l) => l.words.map((w) => ({ ...w, topic: l.name })))

function pick(list, lang, n, s) {
  const out = []
  for (const w of list) {
    if (out.length >= n) break
    if (!inDeck(w.w, lang, s.cards)) out.push(w)
  }
  return out
}

/** Lấy (hoặc tạo) danh sách từ mới của hôm nay */
export function todaysWords() {
  const s = getState()
  const d = today()
  const nEn = s.settings.dailyEn ?? 5
  const nZh = s.settings.dailyZh ?? 5
  const saved = s.daily?.[d]
  if (saved && saved.nEn === nEn && saved.nZh === nZh) return saved
  const fresh = { nEn, nZh, en: pick(EN_ORDER, 'en', nEn, s), zh: pick(ZH_ORDER, 'zh', nZh, s) }
  // chỉ giữ 7 ngày gần nhất
  const keep = Object.fromEntries(Object.entries(s.daily || {}).sort().slice(-6))
  setTimeout(() => setState({ daily: { ...keep, [d]: fresh } }), 0)
  return fresh
}

export const bankSize = { en: EN_ORDER.length, zh: ZH_ORDER.length }

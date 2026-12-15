// Dịch văn bản.
// Mặc định: MyMemory (miễn phí, không cần key).
// Nếu có DEEPL_API_KEY trong .env thì dùng DeepL trước, lỗi thì quay về MyMemory.
import { getState } from './store'

/* global __HAS_DEEPL__ */
const HAS_DEEPL = typeof __HAS_DEEPL__ !== 'undefined' && __HAS_DEEPL__

const MM_CODE = { vi: 'vi', en: 'en', zh: 'zh-CN' }
const DL_SOURCE = { vi: 'VI', en: 'EN', zh: 'ZH' }
const DL_TARGET = { vi: 'VI', en: 'EN-US', zh: 'ZH-HANS' }

const cache = new Map()

export async function translate(text, from, to) {
  const t = text.trim()
  if (!t || from === to) return t
  const ck = `${from}|${to}|${t}`
  if (cache.has(ck)) return cache.get(ck)
  let out
  if (HAS_DEEPL) {
    try { out = await deepl(t, from, to) } catch (e) { console.warn('DeepL lỗi, chuyển sang MyMemory', e) }
  }
  if (!out) out = await myMemory(t, from, to)
  cache.set(ck, out)
  return out
}

async function deepl(text, from, to) {
  const res = await fetch('/api/deepl', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: [text], source_lang: DL_SOURCE[from], target_lang: DL_TARGET[to] }),
  })
  if (!res.ok) throw new Error(`DeepL ${res.status}`)
  const data = await res.json()
  return data.translations.map((x) => x.text).join(' ')
}

// MyMemory giới hạn ~500 byte mỗi lần, nên chia câu dài thành nhiều đoạn.
function chunks(text, max = 450) {
  const parts = text.match(/[^.!?。！？\n]+[.!?。！？\n]*/g) || [text]
  const out = []
  let cur = ''
  for (const p of parts) {
    if (new Blob([cur + p]).size > max && cur) { out.push(cur); cur = '' }
    cur += p
  }
  if (cur) out.push(cur)
  return out.flatMap((c) => (new Blob([c]).size > max ? c.match(/.{1,150}/gs) : [c]))
}

async function myMemory(text, from, to) {
  const email = getState().settings.email?.trim()
  const results = []
  for (const part of chunks(text)) {
    const url = new URL('https://api.mymemory.translated.net/get')
    url.searchParams.set('q', part)
    url.searchParams.set('langpair', `${MM_CODE[from]}|${MM_CODE[to]}`)
    if (email) url.searchParams.set('de', email)
    const res = await fetch(url)
    if (!res.ok) throw new Error('Không kết nối được dịch vụ dịch. Kiểm tra mạng nhé.')
    const data = await res.json()
    const out = data?.responseData?.translatedText || ''
    if (/MYMEMORY WARNING|QUERY LENGTH LIMIT/i.test(out) || data.responseStatus === 429) {
      throw new Error('Hết lượt dịch miễn phí hôm nay. Thêm email trong Cài đặt (tăng hạn mức) hoặc dùng DeepL.')
    }
    results.push(decode(out))
  }
  return results.join(to === 'zh' ? '' : ' ').trim()
}

function decode(s) {
  const el = document.createElement('textarea')
  el.innerHTML = s
  return el.value
}

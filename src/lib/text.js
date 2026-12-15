import { pinyin, convert } from 'pinyin-pro'

export const LANGS = {
  vi: { label: 'Tiếng Việt', short: 'VI', speech: 'vi-VN' },
  en: { label: 'Tiếng Anh',  short: 'EN', speech: 'en-US' },
  zh: { label: 'Tiếng Trung', short: '中', speech: 'zh-CN' },
}

const HAN = /[㐀-鿿豈-﫿]/
export const hasHan = (s) => HAN.test(s)
export const isHanOnly = (s) => /^[㐀-鿿豈-﫿]+$/.test(s.trim())

export function toPinyin(text) {
  return pinyin(text, { toneType: 'symbol', nonZh: 'consecutive' })
}

/** Tách từ: tiếng Trung không có khoảng trắng nên dùng Intl.Segmenter */
export function segment(text, lang) {
  const loc = lang === 'zh' ? 'zh' : 'en'
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    const seg = new Intl.Segmenter(loc, { granularity: 'word' })
    return [...new Set([...seg.segment(text)]
      .filter((s) => s.isWordLike)
      .map((s) => s.segment.trim())
      .filter((w) => (lang === 'zh' ? hasHan(w) : /[a-z]/i.test(w))))]
  }
  return [...new Set(text.split(/[^\p{L}']+/u).filter(Boolean))]
}

export function normalizeEn(s) {
  return s.toLowerCase().replace(/[^a-z' -]/g, '').replace(/\s+/g, ' ').trim()
}

/** Khoảng cách Levenshtein + danh sách thao tác để tô màu chữ sai */
export function diff(answer, target) {
  const a = [...answer], b = [...target]
  const dp = Array.from({ length: a.length + 1 }, (_, i) =>
    Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)))
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (a[i - 1].toLowerCase() === b[j - 1].toLowerCase() ? 0 : 1),
      )
  // truy vết: mỗi ký tự của đáp án đúng được đánh dấu ok / sai / thiếu
  const ops = []
  let i = a.length, j = b.length
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + (a[i - 1].toLowerCase() === b[j - 1].toLowerCase() ? 0 : 1)) {
      ops.unshift({ ch: b[j - 1], type: a[i - 1].toLowerCase() === b[j - 1].toLowerCase() ? 'ok' : 'wrong', typed: a[i - 1] })
      i--; j--
    } else if (j > 0 && dp[i][j] === dp[i][j - 1] + 1) {
      ops.unshift({ ch: b[j - 1], type: 'missing' }); j--
    } else {
      ops.unshift({ ch: a[i - 1], type: 'extra' }); i--
    }
  }
  return { distance: dp[a.length][b.length], ops }
}

/** Tạo 3 phương án pinyin sai thanh để luyện thanh điệu */
export function toneOptions(word) {
  const base = pinyin(word, { toneType: 'none', type: 'array' })
  const tones = pinyin(word, { toneType: 'num', type: 'array' }).map((s) => +(s.match(/\d/)?.[0] || 0))
  const fmt = (ts) => base.map((s, i) => convert(`${s}${ts[i] || ''}`, { format: 'numToSymbol' })).join(' ')
  const correct = fmt(tones)
  const opts = new Set([correct])
  let guard = 0
  while (opts.size < 4 && guard++ < 60) {
    const ts = tones.map((t) => t)
    const k = Math.floor(Math.random() * ts.length)
    let nt
    do { nt = 1 + Math.floor(Math.random() * 4) } while (nt === ts[k])
    ts[k] = nt
    if (ts.length > 1 && Math.random() < 0.3) {
      const k2 = Math.floor(Math.random() * ts.length)
      ts[k2] = 1 + Math.floor(Math.random() * 4)
    }
    opts.add(fmt(ts))
  }
  return { correct, options: [...opts].sort(() => Math.random() - 0.5) }
}

export function pinyinPlain(text) {
  return pinyin(text, { toneType: 'none', nonZh: 'removed' }).replace(/\s+/g, '')
}

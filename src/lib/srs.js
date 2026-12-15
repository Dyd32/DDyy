// Ôn tập ngắt quãng theo thuật toán SM-2, tách riêng cho từng kỹ năng.
import { getState, setState, today, uid } from './store'
import { isHanOnly } from './text'

export const SKILLS = {
  meaning:  { label: 'Nghĩa',      icon: '💭', tone: 'lav' },
  writing:  { label: 'Viết chữ',   icon: '✍️', tone: 'peach' },
  spelling: { label: 'Nghe – gõ',  icon: '🎧', tone: 'mint' },
  tone:     { label: 'Thanh điệu', icon: '🎵', tone: 'mint' },
  speaking: { label: 'Nói',        icon: '🎙️', tone: 'lav' },
}

export function skillsFor(card) {
  if (card.lang === 'en') return ['meaning', 'spelling', 'speaking']
  return ['meaning', ...(isHanOnly(card.word) ? ['writing'] : []), 'tone', 'speaking']
}

const rkey = (cardId, skill) => `${cardId}:${skill}`

export function getReview(cardId, skill) {
  return getState().reviews[rkey(cardId, skill)] ||
    { ease: 2.5, interval: 0, reps: 0, lapses: 0, due: today(), last: null }
}

/**
 * q: 0 = Quên, 3 = Khó, 4 = Được, 5 = Dễ
 */
export function sm2(r, q) {
  let { ease, interval, reps, lapses } = r
  if (q < 3) {
    reps = 0
    interval = 1
    lapses += 1
  } else {
    reps += 1
    if (reps === 1) interval = 1
    else if (reps === 2) interval = 6
    else interval = Math.round(interval * ease)
  }
  ease = Math.max(1.3, ease + 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
  return { ease: +ease.toFixed(2), interval, reps, lapses, due: today(interval), last: today() }
}

export function grade(cardId, skill, q) {
  const next = sm2(getReview(cardId, skill), q)
  const d = today()
  setState((s) => ({
    reviews: { ...s.reviews, [rkey(cardId, skill)]: next },
    activity: { ...s.activity, [d]: (s.activity[d] || 0) + 1 },
  }))
  return next
}

/** Danh sách thẻ đến hạn cho một kỹ năng */
export function dueList(skill, cards = getState().cards) {
  const t = today()
  return cards
    .filter((c) => skillsFor(c).includes(skill))
    .map((c) => ({ card: c, review: getReview(c.id, skill) }))
    .filter((x) => x.review.due <= t)
    .sort((a, b) => (a.review.due < b.review.due ? -1 : 1))
}

export function addCard(data) {
  const s = getState()
  const exists = s.cards.find((c) => c.lang === data.lang && c.word.toLowerCase() === data.word.toLowerCase())
  if (exists) return { card: exists, created: false }
  const card = { id: uid(), reading: '', meaning: '', example: '', audio: '', ...data, createdAt: Date.now() }
  setState({ cards: [card, ...s.cards] })
  return { card, created: true }
}

export function updateCard(id, patch) {
  setState((s) => ({ cards: s.cards.map((c) => (c.id === id ? { ...c, ...patch } : c)) }))
}

export function deleteCard(id) {
  setState((s) => {
    const reviews = { ...s.reviews }
    Object.keys(reviews).forEach((k) => { if (k.startsWith(id + ':')) delete reviews[k] })
    return { cards: s.cards.filter((c) => c.id !== id), reviews }
  })
}

/** Số ngày học liên tiếp */
export function streak(activity) {
  let n = 0
  let offset = activity[today()] ? 0 : -1
  while (activity[today(offset)]) { n++; offset-- }
  return n
}

// Thêm từ trong kho có sẵn vào bộ thẻ (nghĩa có sẵn, tự tra thêm phiên âm/âm thanh)
import { addCard, updateCard } from '../lib/srs'
import { getState } from '../lib/store'
import { lookupEnglish } from '../lib/dict'
import { toPinyin } from '../lib/text'

export const inDeck = (w, lang, cards = getState().cards) =>
  cards.some((c) => c.lang === lang && c.word.toLowerCase() === w.toLowerCase())

export function addBankWord({ w, m, pos }, lang) {
  if (inDeck(w, lang)) return false
  const meaning = pos ? `(${pos}) ${m}` : m
  const { card, created } = addCard({ word: w, lang, meaning, reading: lang === 'zh' ? toPinyin(w) : '' })
  if (created && lang === 'en' && !w.includes(' ')) {
    lookupEnglish(w).then((info) => { if (info.reading || info.audio) updateCard(card.id, { reading: info.reading || '', audio: info.audio || '', example: info.example || '' }) })
  }
  return created
}

export function addBankWords(list, lang) {
  let n = 0
  for (const x of list) if (addBankWord(x, lang)) n++
  return n
}

// Đọc to (Text-to-Speech) và nhận dạng giọng nói, dùng API có sẵn của trình duyệt.
import { LANGS } from './text'

let voices = []
function loadVoices() { voices = window.speechSynthesis?.getVoices() || [] }
if (typeof window !== 'undefined' && window.speechSynthesis) {
  loadVoices()
  window.speechSynthesis.onvoiceschanged = loadVoices
}

export function speak(text, lang, rate = 0.9) {
  if (!text || !window.speechSynthesis) return
  const code = LANGS[lang]?.speech || lang
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = code
  u.rate = rate
  const prefix = code.slice(0, 2)
  const v = voices.find((v) => v.lang === code && /natural|online|google/i.test(v.name)) ||
    voices.find((v) => v.lang === code) ||
    voices.find((v) => v.lang?.startsWith(prefix))
  if (v) u.voice = v
  window.speechSynthesis.speak(u)
}

/** Ưu tiên file mp3 giọng thật (từ điển), không có thì dùng giọng máy */
export function playWord(card, rate) {
  if (card.audio) {
    const a = new Audio(card.audio)
    a.play().catch(() => speak(card.word, card.lang, rate))
  } else {
    speak(card.word, card.lang, rate)
  }
}

export const canListen = () =>
  typeof window !== 'undefined' && !!(window.SpeechRecognition || window.webkitSpeechRecognition)

/** Nghe người dùng nói, trả về tối đa 5 cách máy hiểu */
export function listen(lang) {
  return new Promise((resolve, reject) => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SR) return reject(new Error('Trình duyệt chưa hỗ trợ nhận dạng giọng nói. Hãy dùng Chrome hoặc Edge.'))
    const rec = new SR()
    rec.lang = LANGS[lang]?.speech || lang
    rec.maxAlternatives = 5
    rec.interimResults = false
    let done = false
    rec.onresult = (e) => {
      done = true
      resolve([...e.results[0]].map((r) => r.transcript.trim()))
    }
    rec.onerror = (e) => {
      done = true
      const msg = {
        'not-allowed': 'Bạn chưa cho phép dùng micro.',
        'no-speech': 'Mình chưa nghe thấy gì, thử nói to hơn nhé.',
        network: 'Cần có mạng để nhận dạng giọng nói.',
      }[e.error] || `Lỗi nhận dạng: ${e.error}`
      reject(new Error(msg))
    }
    rec.onend = () => { if (!done) reject(new Error('Mình chưa nghe thấy gì, thử lại nhé.')) }
    rec.start()
  })
}

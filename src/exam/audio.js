// Phát bài nghe bằng giọng máy của trình duyệt, nhiều giọng (nam/nữ, Mỹ/Anh/Úc/Canada).
// Mẹo: trên Windows, mở bằng Microsoft Edge sẽ có giọng "Natural" rất giống người thật.

const LOCALE = { us: 'en-US', gb: 'en-GB', au: 'en-AU', ca: 'en-CA', zh: 'zh-CN' }
const FEMALE = /female|zira|aria|jenny|libby|sonia|natasha|hazel|susan|catherine|samantha|karen|moira|tessa|serena|\bava\b|emma|michelle|clara|xiaoxiao|xiaoyi|huihui|yaoyao|xiaohan|xiaomo|tingting|ting-ting|meijia|google us english|google 普通话|jane|nancy|sara|maisie|annette|elsa|ellie|freya|hollie|olivia|abbie|bella|nova|ana\b/i
const MALE = /\bmale|david|guy|ryan|william|mark|george|james|daniel|thomas|alex|fred|kangkang|yunxi|yunyang|yunjian|christopher|eric|roger|brian|andrew|liam|duncan|elliot|noah|oliver|steffan|tony|jason|davis|ken|darren|neil|luke/i

let voices = []
function load() { voices = window.speechSynthesis?.getVoices() || [] }
if (typeof window !== 'undefined' && window.speechSynthesis) {
  load()
  window.speechSynthesis.addEventListener?.('voiceschanged', load)
}

const isFemale = (v) => FEMALE.test(v.name) && !/\bmale\b/i.test(v.name.replace(/female/i, ''))
const isMale = (v) => MALE.test(v.name) && !/female/i.test(v.name)

/** Chọn giọng: ưu tiên đúng giọng địa phương + đúng giới tính + giọng "Natural/Online" */
export function pickVoice(accent = 'us', gender = 'W', seed = 0) {
  if (!voices.length) load()
  const loc = LOCALE[accent] || accent
  const lang2 = loc.slice(0, 2)
  const byLoc = voices.filter((v) => v.lang?.replace('_', '-') === loc)
  const byLang = voices.filter((v) => v.lang?.startsWith(lang2))
  const match = gender === 'M' ? isMale : isFemale
  const rank = (list) => {
    const g = list.filter(match)
    const good = g.filter((v) => /natural|online|neural|google/i.test(v.name))
    return good.length ? good : g
  }
  const pool = rank(byLoc).length ? rank(byLoc) : rank(byLang).length ? rank(byLang) : byLoc.length ? byLoc : byLang
  return { voice: pool.length ? pool[seed % pool.length] : null, lang: loc }
}

/** Liệt kê giọng hiện có (để hiển thị trong cài đặt) */
export function voiceSummary() {
  if (!voices.length) load()
  const en = voices.filter((v) => v.lang?.startsWith('en'))
  const zh = voices.filter((v) => v.lang?.startsWith('zh'))
  return { en: en.length, zh: zh.length, natural: voices.some((v) => /natural|online|neural/i.test(v.name)) }
}

// Chrome hay tự ngắt câu đọc dài hơn ~15 giây, nên chia nhỏ theo câu.
function split(text) {
  const parts = text.match(/[^.!?。！？]+[.!?。！？]*["'”’)]*\s*/g) || [text]
  const out = []
  for (const p of parts) {
    if (p.length < 220) { out.push(p); continue }
    out.push(...p.split(/(?<=,)\s/))
  }
  return out.map((s) => s.trim()).filter(Boolean)
}

function utter(text, { accent, gender, rate = 1, seed = 0 }) {
  return new Promise((resolve) => {
    const u = new SpeechSynthesisUtterance(text)
    const { voice, lang } = pickVoice(accent, gender, seed)
    u.lang = lang
    if (voice) u.voice = voice
    u.rate = rate
    // giả lập khác giọng khi máy chỉ có 1 giọng: đổi cao độ theo giới tính
    if (!voice || !(gender === 'M' ? isMale(voice) : isFemale(voice))) u.pitch = gender === 'M' ? 0.8 : 1.15
    let done = false
    const finish = () => { if (!done) { done = true; clearTimeout(guard); resolve() } }
    u.onend = finish
    u.onerror = finish
    // phòng khi trình duyệt không gọi onend
    const guard = setTimeout(finish, Math.max(4000, text.length * 160 / rate))
    window.speechSynthesis.speak(u)
  })
}

/**
 * Trình phát theo hàng đợi. items: [{ say, accent, gender, seed } | { pause: giây } | { mark: any }]
 * onMark(mark) được gọi khi tới mốc (dùng để chuyển câu hỏi theo bài nghe).
 */
export function createPlayer() {
  let token = 0
  let paused = false
  let resumeFn = null
  let interrupted = false
  const state = { rate: 1 }

  const waitWhilePaused = () => new Promise((r) => { if (!paused) r(); else resumeFn = r })
  const sleep = async (ms, my) => {
    const end = Date.now() + ms
    while (Date.now() < end) {
      if (my !== token) return
      if (paused) {
        const left = end - Date.now()
        await waitWhilePaused()
        return sleep(left, my)
      }
      await new Promise((r) => setTimeout(r, 100))
    }
  }

  return {
    state,
    get paused() { return paused },
    async play(items, { onMark } = {}) {
      const my = ++token
      window.speechSynthesis?.cancel()
      for (const it of items) {
        if (my !== token) return false
        await waitWhilePaused()
        if (my !== token) return false
        if (it.mark !== undefined) { onMark?.(it.mark); continue }
        if (it.pause) { await sleep(it.pause * 1000, my); continue }
        for (const chunk of split(it.say)) {
          let again = true
          while (again) {
            if (my !== token) return false
            await waitWhilePaused()
            if (my !== token) return false
            interrupted = false
            await utter(chunk, { ...it, rate: (it.rate || 1) * state.rate })
            again = interrupted // bị tạm dừng giữa câu thì đọc lại câu đó
          }
        }
      }
      return my === token
    },
    pause() { paused = true; interrupted = true; window.speechSynthesis?.cancel() },
    resume() { paused = false; resumeFn?.(); resumeFn = null },
    stop() { token++; paused = false; resumeFn?.(); window.speechSynthesis?.cancel() },
  }
}

export const supported = () => typeof window !== 'undefined' && 'speechSynthesis' in window

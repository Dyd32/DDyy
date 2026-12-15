// Hàm dựng đề: viết đề ngắn gọn trong file data, hàm ở đây tự tạo kịch bản đọc + đánh số câu.

const NARR = { accent: 'us', gender: 'M', seed: 1 }
const NARR_ZH = { accent: 'zh', gender: 'W', seed: 0 }
const L = 'ABCD'

// ---------------- TOEIC Listening ----------------
// Part 1: tranh + 4 câu mô tả (không in ra)
export const P1 = (scene, options, answer, explain, vocab = [], sp = { accent: 'gb', gender: 'W' }) => ({
  scene,
  audio: [
    { say: 'Number {n}.', ...NARR }, { pause: 0.6 },
    { say: 'Look at the picture marked number {n} in your test book.', ...NARR }, { pause: 0.8 },
    ...options.flatMap((o, i) => [{ say: `(${L[i]}) ${o}`, ...sp }, { pause: 0.9 }]),
    { pause: 5 },
  ],
  transcript: options.map((o, i) => `(${L[i]}) ${o}`),
  questions: [{ options, hideOptions: true, answer, explain, vocab }],
})

// Part 2: câu hỏi + 3 lời đáp (không in ra)
export const P2 = (q, options, answer, explain, vocab = [], voices = [{ accent: 'us', gender: 'W' }, { accent: 'au', gender: 'M' }]) => ({
  audio: [
    { say: 'Number {n}.', ...NARR }, { pause: 0.6 },
    { say: q, ...voices[0] }, { pause: 0.8 },
    ...options.flatMap((o, i) => [{ say: `(${L[i]}) ${o}`, ...voices[1] }, { pause: 0.9 }]),
    { pause: 5 },
  ],
  transcript: [q, ...options.map((o, i) => `(${L[i]}) ${o}`)],
  questions: [{ options, hideOptions: true, answer, explain, vocab }],
})

// Part 3 / Part 4: hội thoại hoặc bài nói + 3 câu hỏi in sẵn
// v: { M: {accent}, W: {accent}, M2, W2 }  lines: [['M', '...'], ...]
export const CONV = ({ v, lines, questions, graphic, three = false }) => ({
  graphic,
  audio: [
    { say: `Questions {first} through {last} refer to the following conversation${three ? ' with three speakers' : ''}${graphic ? ' and ' + graphic.kind : ''}.`, ...NARR },
    { pause: 1 },
    ...lines.flatMap(([s, t]) => [{ say: t, ...speaker(v, s) }, { pause: 0.35 }]),
    { pause: 1 },
    ...questions.flatMap((q, i) => [{ say: `Number {n${i}}. ${q.q}`, ...NARR }, { pause: graphic && q.g ? 12 : 8 }]),
  ],
  transcript: lines.map(([s, t]) => `${label(s)}: ${t}`),
  questions,
})

export const TALK = ({ intro, sp, text, questions, graphic }) => ({
  graphic,
  audio: [
    { say: `Questions {first} through {last} refer to the following ${intro}${graphic ? ' and ' + graphic.kind : ''}.`, ...NARR },
    { pause: 1 },
    { say: text, ...sp },
    { pause: 1 },
    ...questions.flatMap((q, i) => [{ say: `Number {n${i}}. ${q.q}`, ...NARR }, { pause: graphic && q.g ? 12 : 8 }]),
  ],
  transcript: [text],
  questions,
})

function speaker(v, s) {
  const base = s.replace(/\d/, '')
  const cfg = v[s] || v[base] || {}
  return { accent: cfg.accent || 'us', gender: base === 'M' ? 'M' : 'W', seed: s.endsWith('2') ? 1 : 0 }
}
const label = (s) => ({ M: 'Man', W: 'Woman', M2: 'Man 2', W2: 'Woman 2' }[s] || s)

// ---------------- TOEIC Reading ----------------
export const P5 = (q, options, answer, explain, vocab = []) => ({ questions: [{ q, options, answer, explain, vocab }] })
// Part 6: body có các chỗ trống {{1}}..{{4}}
export const P6 = ({ type, title, body, questions }) => ({ passages: [{ type, title, body }], questions })
export const P7 = ({ passages, questions }) => ({ passages, questions })

// ---------------- HSK ----------------
// lines: [['M'|'W', '中文']]; ask: câu hỏi đọc sau "问："; nghe 2 lần
export const ZH = ({ lines = [], ask, cards, questions, plays = 2 }) => {
  const once = [
    ...lines.flatMap(([s, t]) => [{ say: t, accent: 'zh', gender: s === 'M' ? 'M' : 'W', seed: 0 }, { pause: 0.4 }]),
    ...(ask ? [{ say: '问：' + ask, ...NARR_ZH }, { pause: 0.3 }] : []),
  ]
  const audio = [{ say: '{zhn}', ...NARR_ZH }, { pause: 0.6 }]
  for (let i = 0; i < plays; i++) audio.push(...once, { pause: i < plays - 1 ? 1.5 : 7 })
  return {
    cards,
    audio,
    transcript: [...lines.map(([s, t]) => `${s === 'M' ? '男' : s === 'W' ? '女' : ''}${s === 'M' || s === 'W' ? '：' : ''}${t}`), ...(ask ? ['问：' + ask] : [])],
    questions,
  }
}

// Xáo vị trí đáp án đúng cho đều A/B/C/D (giữ nguyên thứ tự nếu phương án có thứ tự tự nhiên)
const ORDERED = /^(\[\d\]|\$?[\d,.:]+\s*(A\.M\.|P\.M\.)?|On \w+ \d+.*|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)$/
function balance(q, n) {
  if (!q.options || q.options.length !== 4 || q.fixed || q.hideOptions) return
  if (q.options.every((o) => typeof o === 'string' && ORDERED.test(o.trim()))) return
  const target = [2, 0, 3, 1, 3, 0, 2, 1, 0, 3, 1, 2][n % 12]
  const correct = q.options[q.answer]
  const rest = q.options.filter((_, i) => i !== q.answer)
  rest.splice(target, 0, correct)
  q.options = rest
  q.answer = target
}

// ---------------- Đánh số + thay chỗ đánh dấu ----------------
export function prepare(raw) {
  // làm trên bản sao để dữ liệu gốc dùng lại được (ví dụ để tạo đề trộn)
  const exam = structuredClone(raw)
  let n = 0
  const zhNum = (a, b) => (a === b ? `第${a}题` : `第${a}到${b}题`)
  exam.sections.forEach((sec) => {
    sec.parts.forEach((part) => {
      part.groups.forEach((g, gi) => {
        g.part = part.id
        g.section = sec.id
        g.key = `${part.id}-${gi}`
        const first = n + 1
        g.questions.forEach((q) => { q.n = ++n; q.type = q.type || (q.options ? 'mc' : 'write'); if (exam.balance !== false) balance(q, q.n) })
        const last = n
        g.first = first; g.last = last
        const fill = (s) => s
          .replace(/\{n\}/g, first).replace(/\{first\}/g, first).replace(/\{last\}/g, last)
          .replace(/\{n(\d)\}/g, (_, i) => first + +i)
          .replace(/\{zhn\}/g, zhNum(first, last))
        if (g.audio) g.audio = g.audio.map((it) => (it.say ? { ...it, say: fill(it.say) } : it))
        if (g.passages) g.passages = g.passages.map((p) => ({ ...p, body: p.body.replace(/\{\{(\d)\}\}/g, (_, k) => `[[${first + +k - 1}]]`) }))
      })
    })
  })
  exam.total = n
  return exam
}

export const allGroups = (exam) => exam.sections.flatMap((s) => s.parts.flatMap((p) => p.groups))
export const allQuestions = (exam) => allGroups(exam).flatMap((g) => g.questions)

/** Chấm 1 câu. Trả về true/false (câu tự luận trả về null nếu chưa tự chấm) */
export function isCorrect(q, ans) {
  if (ans === undefined || ans === null || ans === '') return false
  if (q.type === 'mc') return ans === q.answer
  if (q.type === 'write') {
    const a = String(ans).replace(/\s/g, '')
    return [].concat(q.answer).some((x) => x === a)
  }
  if (q.type === 'sentence') {
    if (typeof ans === 'object') return !!ans.ok
    return null
  }
  return false
}

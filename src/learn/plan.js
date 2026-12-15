// Lộ trình TOEIC 650+ trong 20 tuần, 45–60 phút/ngày (6 ngày học + 1 ngày ôn/thi thử).
import { TOEIC_TOPICS } from './vocabBank'
import { lessonById } from './lessons'
import { today } from '../lib/store'

export const PHASES = [
  { id: 1, name: 'Nền tảng', weeks: [1, 6], color: 'lav', desc: 'Ngữ pháp trọng tâm Part 5–6, từ vựng 6 chủ đề đầu, làm quen Part 1–2.' },
  { id: 2, name: 'Kỹ năng từng Part', weeks: [7, 12], color: 'mint', desc: 'Chiến thuật 7 Part, từ vựng 6 chủ đề còn lại, luyện từng Part có giải thích.' },
  { id: 3, name: 'Tăng tốc', weeks: [13, 16], color: 'peach', desc: 'Luyện hỗn hợp, xử lý câu sai, thi thử lần đầu, bắt đầu bấm giờ.' },
  { id: 4, name: 'Về đích 650+', weeks: [17, 20], color: 'lav', desc: 'Thi thử định kỳ, ôn lỗi sai, giữ nhịp và tốc độ làm bài.' },
]

// Mỗi tuần: [bài học 1, bài học 2, chủ đề từ vựng, Part luyện chính, Part luyện phụ, việc Chủ nhật]
const WEEKS = [
  ['g1', 'g2', 'office', 'P5', 'P1', 'review'],
  ['g3', 'g4', 'hr', 'P5', 'P2', 'review'],
  ['g5', 'g6', 'meeting', 'P5', 'P1', 'review'],
  ['g7', 'g8', 'marketing', 'P5', 'P2', 'review'],
  ['g9', 'g10', 'finance', 'P6', 'P2', 'review'],
  ['g11', 'g12', 'shipping', 'P6', 'P3', 'review'],
  ['s1', 's2', 'travel', 'P1', 'P2', 'review'],
  ['s3', 'g1', 'dining', 'P3', 'P5', 'review'],
  ['s4', 'g2', 'tech', 'P4', 'P5', 'review'],
  ['s5', 's6', 'manufacturing', 'P5', 'P6', 'review'],
  ['s7', 'g7', 'housing', 'P7', 'P3', 'review'],
  ['s7', 'g12', 'health', 'P7', 'P4', 'mistakes'],
  ['s3', 's5', null, 'P3', 'P7', 'mistakes'],
  ['s4', 's6', null, 'P4', 'P7', 'mock'],
  ['s2', 'g10', null, 'P2', 'P7', 'mistakes'],
  ['s1', 'g8', null, 'P6', 'P7', 'sw'],
  ['s7', 'g3', null, 'P7', 'P3', 'mock'],
  ['s5', 'g11', null, 'P5', 'P4', 'mistakes'],
  ['s3', 's7', null, 'P3', 'P7', 'mock'],
  ['s2', 's6', null, 'P2', 'P6', 'mock'],
]

export const TOTAL_WEEKS = WEEKS.length
export const TOTAL_DAYS = TOTAL_WEEKS * 7
const PART_NAME = { P1: 'Part 1 · Mô tả tranh', P2: 'Part 2 · Hỏi – đáp', P3: 'Part 3 · Hội thoại', P4: 'Part 4 · Bài nói', P5: 'Part 5 · Điền câu', P6: 'Part 6 · Điền đoạn', P7: 'Part 7 · Đọc hiểu' }

export function phaseOf(week) {
  return PHASES.find((p) => week >= p.weeks[0] && week <= p.weeks[1])
}

/** Số ngày từ ngày bắt đầu (0 = ngày đầu tiên) */
export function dayIndex(start, date = today()) {
  const a = new Date(start + 'T00:00'), b = new Date(date + 'T00:00')
  return Math.round((b - a) / 86400000)
}

export function dateOf(start, d) {
  const x = new Date(start + 'T00:00')
  x.setDate(x.getDate() + d)
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`
}

/** Nhiệm vụ của ngày thứ d (0-based) trong lộ trình */
export function planDay(d) {
  const week = Math.floor(d / 7) + 1
  const dow = d % 7 // 0..5 ngày học, 6 = ngày ôn tập / thi thử
  if (week > TOTAL_WEEKS) return null
  const [l1, l2, topic, partA, partB, sunday] = WEEKS[week - 1]
  const topicObj = TOEIC_TOPICS.find((t) => t.id === topic)
  const tasks = []
  const id = (k) => `${d}:${k}`

  if (dow === 6) {
    if (sunday === 'mock') tasks.push({ id: id('mock'), kind: 'mock', label: 'Thi thử TOEIC L&R đầy đủ', detail: week === 14 ? 'Đề 1 · 200 câu · khoảng 2 giờ' : week === 17 ? 'Đề 2 · 200 câu · khoảng 2 giờ' : 'Đề trộn ngẫu nhiên · 200 câu · khoảng 2 giờ', minutes: 120, link: '#exam' })
    else if (sunday === 'sw') tasks.push({ id: id('sw'), kind: 'sw', label: 'Thử sức TOEIC Speaking & Writing', detail: 'Biết thêm 2 kỹ năng đầu ra hay yêu cầu', minutes: 60, link: '#exam' })
    else tasks.push({ id: id('review-week'), kind: 'week', label: 'Ôn tập tuần', detail: 'Xem lại 2 bài học của tuần và làm lại phần bài tập', minutes: 20, link: `#lesson/${l1}` })
    tasks.push({ id: id('mistakes'), kind: 'mistakes', label: 'Luyện lại câu sai', detail: 'Mục Sổ lỗi trong Luyện thi', minutes: 20, link: '#exam' })
    tasks.push({ id: id('review'), kind: 'review', label: 'Ôn thẻ từ vựng đến hạn', detail: 'Giữ chuỗi ngày học', minutes: 10, link: '#review' })
    return { d, week, dow, phase: phaseOf(week), title: sunday === 'mock' ? 'Ngày thi thử' : sunday === 'sw' ? 'Ngày Speaking & Writing' : 'Ngày ôn tập', tasks }
  }

  // Ngày học thường (~50–60 phút)
  tasks.push({ id: id('review'), kind: 'review', label: 'Ôn thẻ từ vựng đến hạn', detail: 'Lặp lại ngắt quãng, khoảng 10 phút', minutes: 10, link: '#review' })

  if (topicObj && dow < 5) {
    const words = topicObj.words.slice(dow * 5, dow * 5 + 5)
    tasks.push({ id: id('vocab'), kind: 'vocab', label: `Học 5 từ mới · ${topicObj.icon} ${topicObj.name}`, detail: words.map((w) => w.w).join(', '), words, topic, minutes: 10, link: `#vocab/${topic}` })
  } else if (!topicObj && dow < 5) {
    tasks.push({ id: id('vocab'), kind: 'vocab-own', label: 'Thêm 5 từ mới từ đề thi', detail: 'Mở phần giải thích câu sai, bấm vào từ vựng để đưa vào bộ thẻ', minutes: 10, link: '#exam' })
  }

  const lessonId = dow === 0 ? l1 : dow === 3 ? l2 : null
  if (lessonId) {
    const L = lessonById(lessonId)
    tasks.push({ id: id('lesson'), kind: 'lesson', lessonId, label: `Bài học: ${L.title}`, detail: `${L.minutes} phút + bài tập cuối bài`, minutes: L.minutes + 5, link: `#lesson/${lessonId}` })
  } else if (dow === 1 || dow === 4) {
    const L = lessonById(dow === 1 ? l1 : l2)
    tasks.push({ id: id('quiz'), kind: 'quiz', lessonId: L.id, label: `Củng cố: làm lại bài tập "${L.title}"`, detail: 'Đọc lại phần tóm tắt rồi làm bài tập', minutes: 10, link: `#lesson/${L.id}` })
  }

  const part = dow % 2 === 0 ? partA : partB
  const mins = week >= 13 ? 25 : 20
  tasks.push({ id: id('practice'), kind: 'practice', part, label: `Luyện ${PART_NAME[part]}`, detail: week >= 13 ? 'Bấm giờ, xem kỹ giải thích các câu sai' : 'Nghe lại thoải mái, đọc kỹ giải thích', minutes: mins, link: `#exam/practice/toeic-lr-${week % 2 ? 1 : 2}/${part}` })

  if (dow === 2 || dow === 5) {
    tasks.push({ id: id('dictation'), kind: 'dictation', label: 'Nghe chép chính tả 5 câu', detail: 'Mục Nghe chép, mức Vừa trở lên. Hoặc thay bằng 1 bài Nghe nhạc điền từ', minutes: 10, link: '#dictation' })
  }

  return { d, week, dow, phase: phaseOf(week), title: `Tuần ${week} · Ngày ${dow + 1}`, tasks }
}

export const planMinutes = (day) => day.tasks.reduce((s, t) => s + t.minutes, 0)

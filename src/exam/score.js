import { allGroups, isCorrect } from './build'

// Bảng quy đổi ƯỚC LƯỢNG số câu đúng -> điểm TOEIC (mỗi đề thật có bảng riêng do ETS cân chỉnh).
const L_TABLE = [[0, 5], [10, 20], [20, 65], [30, 125], [40, 185], [50, 245], [60, 300], [70, 355], [80, 410], [90, 465], [95, 490], [100, 495]]
const R_TABLE = [[0, 5], [10, 10], [20, 45], [30, 100], [40, 155], [50, 210], [60, 265], [70, 320], [80, 380], [90, 440], [95, 470], [100, 495]]

function interp(table, raw, total) {
  const x = (raw / total) * 100
  for (let i = 1; i < table.length; i++) {
    const [x0, y0] = table[i - 1], [x1, y1] = table[i]
    if (x <= x1) return Math.round((y0 + ((x - x0) / (x1 - x0)) * (y1 - y0)) / 5) * 5
  }
  return 495
}

export function scoreExam(exam, answers) {
  const bySection = {}
  const byPart = {}
  const wrong = []
  for (const g of allGroups(exam)) {
    for (const q of g.questions) {
      const ok = isCorrect(q, answers[q.n])
      const s = (bySection[g.section] ||= { correct: 0, total: 0 })
      const p = (byPart[g.part] ||= { correct: 0, total: 0, section: g.section })
      s.total++; p.total++
      if (ok) { s.correct++; p.correct++ } else wrong.push(q.n)
    }
  }
  let scaled
  if (exam.kind === 'toeic-lr') {
    const l = bySection.L || { correct: 0, total: 100 }
    const r = bySection.R || { correct: 0, total: 100 }
    const ls = interp(L_TABLE, l.correct, l.total)
    const rs = interp(R_TABLE, r.correct, r.total)
    scaled = { parts: [['Listening', ls, 495], ['Reading', rs, 495]], total: ls + rs, max: 990 }
  } else {
    const parts = exam.sections.map((s) => {
      const x = bySection[s.id] || { correct: 0, total: 1 }
      return [s.name, Math.round((x.correct / x.total) * 100), 100]
    })
    const total = parts.reduce((a, p) => a + p[1], 0)
    scaled = { parts, total, max: parts.length * 100, pass: exam.pass, passed: total >= exam.pass }
  }
  return { bySection, byPart, wrong, scaled }
}

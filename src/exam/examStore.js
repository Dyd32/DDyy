// Lưu lịch sử thi và sổ lỗi vào store chung
import { setState, getState, uid } from '../lib/store'

export function saveAttempt(attempt) {
  setState((s) => ({ exam: { ...s.exam, attempts: [{ id: uid(), date: Date.now(), ...attempt }, ...s.exam.attempts].slice(0, 50) } }))
}

export function recordResult(examId, n, ok) {
  setState((s) => {
    const m = { ...(s.exam.mistakes[examId] || {}) }
    if (ok) delete m[n]
    else m[n] = (m[n] || 0) + 1
    return { exam: { ...s.exam, mistakes: { ...s.exam.mistakes, [examId]: m } } }
  })
}

export function saveSw(entry) {
  setState((s) => ({ exam: { ...s.exam, sw: [{ id: uid(), date: Date.now(), ...entry }, ...(s.exam.sw || [])].slice(0, 20) } }))
}

export const mistakesOf = (examId) => Object.keys(getState().exam.mistakes[examId] || {}).map(Number)

/** Ghi nhiều kết quả 1 lần: results = [[n, ok], ...] */
export function recordMany(examId, results) {
  setState((s) => {
    const m = { ...(s.exam.mistakes[examId] || {}) }
    for (const [n, ok] of results) {
      if (ok) delete m[n]
      else m[n] = (m[n] || 0) + 1
    }
    return { exam: { ...s.exam, mistakes: { ...s.exam.mistakes, [examId]: m } } }
  })
}

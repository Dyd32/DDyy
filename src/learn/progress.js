import { getState, setState, today } from '../lib/store'
import { planDay, dayIndex, dateOf, TOTAL_DAYS } from './plan'
import { SKILLS, dueList } from '../lib/srs'

const dayKey = (ts) => { const d = new Date(ts); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` }

/** Nhiệm vụ đã xong chưa: đánh dấu tay, hoặc tự nhận biết từ hoạt động trong ngày */
export function isTaskDone(task, date, s = getState()) {
  if (s.planDone[task.id]) return true
  if ((task.kind === 'lesson' || task.kind === 'quiz') && s.lessons[task.lessonId]?.date === date) return true
  if (task.kind === 'review' && (s.activity[date] || 0) >= 10) return true
  if (task.kind === 'dictation' && (s.dictation?.byDay?.[date] || 0) >= 5) return true
  if (task.kind === 'mock' && s.exam.attempts.some((a) => a.mode === 'mock' && dayKey(a.date) === date)) return true
  if (task.kind === 'sw' && (s.exam.sw || []).some((a) => dayKey(a.date) === date)) return true
  return false
}

export function toggleTask(id, value) {
  setState((s) => {
    const planDone = { ...s.planDone }
    if (value) planDone[id] = true
    else delete planDone[id]
    return { planDone }
  })
}

export function startPlan(profile) {
  setState((s) => ({ profile: { ...s.profile, ...profile } }))
}

/** Tổng quan lộ trình: ngày hiện tại, % hoàn thành */
export function planStatus(s = getState()) {
  const start = s.profile.start
  if (!start) return null
  const cur = Math.max(0, dayIndex(start))
  let doneDays = 0, doneTasks = 0, totalTasks = 0
  for (let d = 0; d <= Math.min(cur, TOTAL_DAYS - 1); d++) {
    const day = planDay(d)
    const date = dateOf(start, d)
    const n = day.tasks.filter((t) => isTaskDone(t, date, s)).length
    doneTasks += n; totalTasks += day.tasks.length
    if (n === day.tasks.length) doneDays++
  }
  return {
    start, cur, week: Math.min(20, Math.floor(cur / 7) + 1), doneDays, doneTasks, totalTasks,
    pct: Math.round((Math.min(cur + 1, TOTAL_DAYS) / TOTAL_DAYS) * 100),
    endDate: dateOf(start, TOTAL_DAYS - 1), finished: cur >= TOTAL_DAYS,
  }
}

export function dueTotal(cards = getState().cards) {
  return Object.keys(SKILLS).reduce((n, k) => n + dueList(k, cards).length, 0)
}

export { today }

// Lưu toàn bộ dữ liệu trong localStorage của trình duyệt.
import { useSyncExternalStore } from 'react'

const KEY = 'lingomix-v1'

const empty = () => ({
  cards: [],        // { id, lang: 'en'|'zh', word, reading, meaning, example, audio, createdAt }
  reviews: {},      // { [cardId:skill]: { ease, interval, reps, lapses, due, last } }
  history: [],      // các câu đã dịch gần đây
  activity: {},     // { 'YYYY-MM-DD': số lượt ôn }
  settings: { theme: 'dark', email: '', autoSave: true },
  exam: { attempts: [], mistakes: {}, sw: [] }, // lịch sử thi thử, sổ lỗi
  profile: { name: '', goal: 'toeic650', start: '' }, // mục tiêu & ngày bắt đầu lộ trình
  planDone: {}, // { 'ngày:nhiệm vụ': true }
  lessons: {}, // { lessonId: { score, total, date } }
})

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return empty()
    const data = JSON.parse(raw)
    return { ...empty(), ...data, settings: { ...empty().settings, ...(data.settings || {}) }, exam: { ...empty().exam, ...(data.exam || {}) }, profile: { ...empty().profile, ...(data.profile || {}) } }
  } catch {
    return empty()
  }
}

let state = load()
const listeners = new Set()

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* bộ nhớ đầy */ }
}

export function getState() { return state }

export function setState(updater) {
  const next = typeof updater === 'function' ? updater(state) : updater
  // ghi lại thời điểm sửa cuối để biết bản nào mới hơn khi đồng bộ
  state = { ...state, ...next, meta: { ...(state.meta || {}), updatedAt: Date.now() } }
  save()
  listeners.forEach((l) => l())
}

/** Thay toàn bộ dữ liệu bằng bản tải từ đám mây (không đổi mốc thời gian) */
export function replaceState(data) {
  state = { ...empty(), ...data, settings: { ...empty().settings, ...(data.settings || {}) }, exam: { ...empty().exam, ...(data.exam || {}) }, profile: { ...empty().profile, ...(data.profile || {}) } }
  save()
  listeners.forEach((l) => l())
}

export function subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn) }

export function useStore(selector = (s) => s) {
  return useSyncExternalStore(
    (cb) => { listeners.add(cb); return () => listeners.delete(cb) },
    () => selector(state),
  )
}

export function exportData() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = `lingomix-backup-${today()}.json`
  a.click()
  URL.revokeObjectURL(a.href)
}

export async function importData(file) {
  const data = JSON.parse(await file.text())
  if (!Array.isArray(data.cards)) throw new Error('File không đúng định dạng LingoMix')
  setState({ ...empty(), ...data })
}

// ---------- Ngày tháng (theo giờ máy) ----------
export function today(offsetDays = 0) {
  const d = new Date()
  d.setDate(d.getDate() + offsetDays)
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

export function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}

// Đồng bộ đám mây bằng Supabase (miễn phí). Chỉ bật khi có VITE_SUPABASE_URL và VITE_SUPABASE_ANON_KEY.
import { createClient } from '@supabase/supabase-js'
import { useSyncExternalStore } from 'react'
import { getState, replaceState, subscribe } from './store'

const URL_ = import.meta.env.VITE_SUPABASE_URL
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY
export const cloudEnabled = !!(URL_ && KEY)
const sb = cloudEnabled ? createClient(URL_, KEY) : null
const TABLE = 'lingomix_state'

// ---------- trạng thái đồng bộ (cho giao diện) ----------
let status = { user: null, state: cloudEnabled ? 'idle' : 'off', lastSync: null, error: '' }
const subs = new Set()
const set = (patch) => { status = { ...status, ...patch }; subs.forEach((f) => f()) }
export const useCloud = () => useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f) }, () => status)

let applying = false
let timer = null

async function push() {
  if (!status.user) return
  set({ state: 'syncing', error: '' })
  const s = getState()
  const { error } = await sb.from(TABLE).upsert({ user_id: status.user.id, data: s, updated_at: s.meta?.updatedAt || Date.now() })
  if (error) set({ state: 'error', error: error.message })
  else set({ state: 'ok', lastSync: Date.now() })
}

/** Lấy bản trên mây: bản nào mới hơn thì dùng bản đó */
export async function pull() {
  if (!status.user) return
  set({ state: 'syncing', error: '' })
  const { data, error } = await sb.from(TABLE).select('data, updated_at').eq('user_id', status.user.id).maybeSingle()
  if (error) return set({ state: 'error', error: error.message })
  const local = getState()
  const localAt = local.meta?.updatedAt || 0
  const MARK = 'lingomix-synced-user'
  if (!data) { localStorage.setItem(MARK, status.user.id); return push() } // tài khoản mới: đưa dữ liệu máy này lên
  // Lần đầu đăng nhập trên máy này: hỏi giữ bản nào, tránh máy mới (ít dữ liệu) ghi đè bản đầy đủ trên mây
  if (localStorage.getItem(MARK) !== status.user.id) {
    localStorage.setItem(MARK, status.user.id)
    const r = data.data
    const useCloudCopy = !local.cards?.length || window.confirm(
      `Tài khoản này đã có dữ liệu trên mây: ${r.cards?.length || 0} thẻ, cập nhật ${new Date(data.updated_at).toLocaleString('vi-VN')}.\n` +
      `Máy này đang có ${local.cards?.length || 0} thẻ.\n\nBấm OK để dùng dữ liệu trên mây (khuyên dùng), Cancel để ghi dữ liệu máy này lên mây.`)
    if (!useCloudCopy) return push()
    try { localStorage.setItem('lingomix-backup-before-sync', JSON.stringify(local)) } catch { /* */ }
    applying = true; replaceState(r); applying = false
    return set({ state: 'ok', lastSync: Date.now() })
  }
  if (data.updated_at > localAt) {
    try { localStorage.setItem('lingomix-backup-before-sync', JSON.stringify(local)) } catch { /* */ }
    applying = true
    replaceState(data.data)
    applying = false
    set({ state: 'ok', lastSync: Date.now() })
  } else if (data.updated_at < localAt) {
    await push()
  } else set({ state: 'ok', lastSync: Date.now() })
}

export async function syncNow() { await pull() }

export async function sendLoginEmail(email) {
  const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: window.location.origin } })
  if (error) throw new Error(error.message)
}

export async function verifyCode(email, token) {
  const { error } = await sb.auth.verifyOtp({ email, token, type: 'email' })
  if (error) throw new Error('Mã không đúng hoặc đã hết hạn.')
}

export async function signOut() {
  await sb.auth.signOut()
  set({ user: null, state: 'idle', lastSync: null })
}

export function initCloud() {
  if (!cloudEnabled) return
  sb.auth.getSession().then(({ data }) => {
    if (data.session) { set({ user: data.session.user }); pull() }
  })
  sb.auth.onAuthStateChange((event, session) => {
    if (event === 'SIGNED_IN' && session && session.user.id !== status.user?.id) { set({ user: session.user }); pull() }
    if (event === 'SIGNED_OUT') set({ user: null, state: 'idle' })
  })
  // Có thay đổi trên máy → 3 giây sau tự đẩy lên mây
  subscribe(() => {
    if (applying || !status.user) return
    clearTimeout(timer)
    timer = setTimeout(push, 3000)
  })
  // Quay lại tab/app → kiểm tra bản mới từ thiết bị khác
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && status.user) pull() })
}

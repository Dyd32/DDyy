import { useEffect, useState } from 'react'
import Icon from '../components/Icon'
import { PageHeader } from '../components/Layout'
import { useCloud, cloudEnabled, sendLoginEmail, verifyCode, signOut, syncNow } from '../lib/cloud'
import { exportData } from '../lib/store'

// Bắt sự kiện "có thể cài app" của trình duyệt (Chrome/Edge)
let deferredPrompt = null
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredPrompt = e })
}
const isStandalone = () => window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent)

export default function AccountPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader eyebrow="Cài đặt" title="Tài khoản & ứng dụng" subtitle="Đăng nhập để đồng bộ tiến độ giữa máy tính và điện thoại, và cài LingoMix như một app." />
      <div className="space-y-5">
        <SyncCard />
        <InstallCard />
        <BackupCard />
      </div>
    </div>
  )
}

function SyncCard() {
  const c = useCloud()
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [sent, setSent] = useState(false)
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState('')

  if (!cloudEnabled) {
    return (
      <section className="card p-6">
        <Head icon="☁️" title="Đồng bộ đám mây" sub="Chưa được cấu hình" />
        <p className="mt-3 text-sm text-mute">Bản web này chưa kết nối Supabase, nên dữ liệu chỉ lưu trong trình duyệt hiện tại. Làm theo mục "Bật đồng bộ" trong README.md, rồi điền 2 biến <code className="rounded bg-soft px-1">VITE_SUPABASE_URL</code> và <code className="rounded bg-soft px-1">VITE_SUPABASE_ANON_KEY</code>.</p>
      </section>
    )
  }

  if (c.user) {
    const label = { syncing: 'Đang đồng bộ…', ok: 'Đã đồng bộ', error: 'Lỗi đồng bộ', idle: 'Chờ đồng bộ' }[c.state]
    return (
      <section className="card p-6">
        <Head icon="☁️" title="Đồng bộ đám mây" sub={c.user.email} />
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <span className={`rounded-full px-3 py-1 text-sm ${c.state === 'error' ? 'bg-peach-soft text-peach-ink' : c.state === 'ok' ? 'bg-mint-soft text-mint-ink' : 'bg-soft'}`}>
            {c.state === 'syncing' && <span className="mr-1 inline-block animate-spin">⟳</span>}{label}
          </span>
          {c.lastSync && <span className="text-sm text-mute">Lần cuối: {new Date(c.lastSync).toLocaleTimeString('vi-VN')}</span>}
          <button className="btn ml-auto text-sm" onClick={syncNow}><Icon name="refresh" size={14} /> Đồng bộ ngay</button>
          <button className="btn btn-ghost text-sm" onClick={signOut}>Đăng xuất</button>
        </div>
        {c.error && <p className="mt-2 text-sm text-peach-ink">{c.error}</p>}
        <p className="mt-3 text-xs text-mute">Mọi thay đổi tự lưu lên mây sau vài giây. Mở app trên thiết bị khác và đăng nhập cùng email là thấy tiến độ mới nhất.</p>
      </section>
    )
  }

  const send = async (e) => {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) return setMsg('Email chưa đúng định dạng.')
    setBusy(true); setMsg('')
    try { await sendLoginEmail(email.trim()); setSent(true) } catch (err) { setMsg(err.message) }
    setBusy(false)
  }
  const verify = async (e) => {
    e.preventDefault()
    if (!/^\d{6,8}$/.test(code.trim())) return setMsg('Nhập mã gồm 6 chữ số trong email.')
    setBusy(true); setMsg('')
    try { await verifyCode(email.trim(), code.trim()) } catch (err) { setMsg(err.message) }
    setBusy(false)
  }

  return (
    <section className="card p-6">
      <Head icon="☁️" title="Đồng bộ đám mây" sub="Đăng nhập bằng email, không cần mật khẩu" />
      {!sent ? (
        <form onSubmit={send} className="mt-4 flex flex-wrap gap-2">
          <input className="field flex-1" type="email" value={email} onChange={(e) => { setEmail(e.target.value); setMsg('') }} placeholder="ban@gmail.com" />
          <button className="btn btn-primary" disabled={busy}>{busy ? 'Đang gửi…' : 'Gửi email đăng nhập'}</button>
        </form>
      ) : (
        <form onSubmit={verify} className="mt-4 space-y-3">
          <p className="rounded-xl bg-mint-soft px-3 py-2 text-sm text-mint-ink">Đã gửi email tới <b>{email}</b>. Bấm vào link trong email (mở trên thiết bị này), hoặc nhập mã 6 số nếu email có mã.</p>
          <div className="flex flex-wrap gap-2">
            <input className="field w-40 text-center font-mono text-lg tracking-widest" inputMode="numeric" value={code} onChange={(e) => { setCode(e.target.value); setMsg('') }} placeholder="123456" />
            <button className="btn btn-primary" disabled={busy}>Xác nhận mã</button>
            <button type="button" className="btn btn-ghost" onClick={() => { setSent(false); setCode('') }}>Đổi email</button>
          </div>
        </form>
      )}
      {msg && <p className="mt-2 text-sm text-peach-ink">{msg}</p>}
      <p className="mt-3 text-xs text-mute">Lần đầu đăng nhập, dữ liệu đang có trên máy này sẽ được đưa lên mây. Trên máy khác, bản mới hơn sẽ được dùng (bản cũ được sao lưu tự động).</p>
    </section>
  )
}

function InstallCard() {
  const [installed, setInstalled] = useState(isStandalone())
  const [can, setCan] = useState(!!deferredPrompt)
  useEffect(() => {
    const on = () => setCan(true)
    const done = () => setInstalled(true)
    window.addEventListener('beforeinstallprompt', on)
    window.addEventListener('appinstalled', done)
    return () => { window.removeEventListener('beforeinstallprompt', on); window.removeEventListener('appinstalled', done) }
  }, [])
  const install = async () => { if (!deferredPrompt) return; deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; setCan(false) }

  return (
    <section className="card p-6">
      <Head icon="📲" title="Cài LingoMix như một app" sub={installed ? 'Bạn đang dùng bản đã cài ✓' : 'Mở nhanh từ màn hình chính, toàn màn hình'} />
      {!installed && (
        <div className="mt-4 space-y-3 text-sm">
          {can && <button className="btn btn-primary" onClick={install}><Icon name="download" size={16} /> Cài đặt ngay</button>}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-soft p-4"><p className="font-medium">📱 Android (Chrome)</p><p className="mt-1 text-mute">Menu ⋮ → <b>Thêm vào màn hình chính</b> / <b>Cài đặt ứng dụng</b>.</p></div>
            <div className="rounded-2xl bg-soft p-4"><p className="font-medium">🍎 iPhone (Safari)</p><p className="mt-1 text-mute">Nút Chia sẻ <b>⬆︎</b> → <b>Thêm vào MH chính</b>.{isIOS() ? '' : ' (Phải mở bằng Safari.)'}</p></div>
            <div className="rounded-2xl bg-soft p-4 sm:col-span-2"><p className="font-medium">💻 Máy tính (Chrome/Edge)</p><p className="mt-1 text-mute">Bấm biểu tượng cài đặt ở cuối thanh địa chỉ, hoặc nút "Cài đặt ngay" ở trên.</p></div>
          </div>
          <p className="text-xs text-mute">Lưu ý: chỉ cài được khi web chạy bằng link https (sau khi đưa lên Vercel), không cài được bản localhost trên điện thoại.</p>
        </div>
      )}
    </section>
  )
}

function BackupCard() {
  return (
    <section className="card p-6">
      <Head icon="💾" title="Sao lưu thủ công" sub="Tải toàn bộ dữ liệu về máy dưới dạng file" />
      <div className="mt-4 flex flex-wrap gap-2">
        <button className="btn" onClick={exportData}><Icon name="download" size={16} /> Xuất file sao lưu</button>
        <a className="btn btn-ghost" href="#vocab/mine">Nhập từ file (trong Từ vựng → Cài đặt)</a>
      </div>
    </section>
  )
}

function Head({ icon, title, sub }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-soft text-xl">{icon}</span>
      <div><p className="font-medium">{title}</p><p className="text-sm text-mute">{sub}</p></div>
    </div>
  )
}

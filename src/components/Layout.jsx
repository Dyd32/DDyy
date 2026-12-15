import { useState } from 'react'
import Icon from './Icon'
import { useCloud, cloudEnabled } from '../lib/cloud'

export const NAV = [
  { group: 'Học', items: [
    { id: 'home', label: 'Hôm nay', icon: 'home' },
    { id: 'plan', label: 'Lộ trình', icon: 'route' },
    { id: 'lessons', label: 'Bài học', icon: 'book' },
  ] },
  { group: 'Luyện', items: [
    { id: 'review', label: 'Ôn tập', icon: 'brain', badge: 'due' },
    { id: 'dictation', label: 'Nghe chép', icon: 'headphones' },
    { id: 'music', label: 'Nghe nhạc', icon: 'music' },
    { id: 'exam', label: 'Luyện thi', icon: 'exam' },
  ] },
  { group: 'Công cụ', items: [
    { id: 'vocab', label: 'Từ vựng', icon: 'library' },
    { id: 'translate', label: 'Dịch', icon: 'translate' },
    { id: 'stats', label: 'Tiến độ', icon: 'chart' },
    { id: 'account', label: 'Tài khoản & app', icon: 'cloud' },
  ] },
]
const MOBILE = ['home', 'lessons', 'review', 'exam']

export function Sidebar({ page, go, due, streak, theme, toggleTheme, profile }) {
  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-line bg-card/70 px-3 py-5 backdrop-blur lg:flex">
      <button onClick={() => go('home')} className="mb-6 flex items-center gap-2.5 px-2">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-lav font-display text-lg font-semibold text-lav-deep">L</span>
        <span className="text-left leading-tight">
          <span className="block font-display text-lg font-semibold tracking-tight">LingoMix</span>
          <span className="block text-[11px] text-mute">Mục tiêu: TOEIC 650+</span>
        </span>
      </button>
      <nav className="flex-1 space-y-5 overflow-y-auto">
        {NAV.map((g) => (
          <div key={g.group}>
            <p className="mb-1 px-3 text-[11px] font-medium uppercase tracking-wider text-mute">{g.group}</p>
            {g.items.map((it) => {
              const active = page === it.id || (it.id === 'lessons' && page === 'lesson')
              return (
                <button key={it.id} onClick={() => go(it.id)}
                  className={`relative mb-0.5 flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm transition ${active ? 'bg-lav-soft font-medium text-lav-ink before:absolute before:-left-3 before:top-2 before:h-5 before:w-1 before:rounded-r-full before:bg-lav' : 'text-mute hover:bg-soft hover:text-ink'}`}>
                  <Icon name={it.icon} size={18} />
                  <span className="flex-1 text-left">{it.label}</span>
                  {it.badge === 'due' && due > 0 && <span className="rounded-full bg-peach-soft px-2 text-xs text-peach-ink">{due}</span>}
                </button>
              )
            })}
          </div>
        ))}
      </nav>
      <div className="mt-4 space-y-2 border-t border-line pt-4">
        <div className="flex items-center gap-2 px-2">
          <span className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-sm ${streak ? 'bg-peach-soft text-peach-ink' : 'bg-soft text-mute'}`}>
            <Icon name="flame" size={15} /> {streak} ngày
          </span>
          <button className="icon-btn ml-auto" onClick={toggleTheme} aria-label="Đổi giao diện sáng/tối">
            <Icon name={theme === 'light' ? 'moon' : 'sun'} />
          </button>
        </div>
        {profile.name && <p className="px-2 text-xs text-mute">Xin chào, <b className="text-ink">{profile.name}</b></p>}
        <SyncBadge go={go} />
      </div>
    </aside>
  )
}

export function MobileBar({ page, go, due, streak, theme, toggleTheme }) {
  const [open, setOpen] = useState(false)
  const all = NAV.flatMap((g) => g.items)
  const pick = (id) => { setOpen(false); go(id) }
  return (
    <>
      <header className="sticky top-0 z-20 flex items-center gap-2 border-b border-line bg-bg/90 px-4 py-3 backdrop-blur lg:hidden">
        <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-lav font-display font-semibold text-lav-deep">L</span>
        <span className="font-display text-lg font-semibold">LingoMix</span>
        <span className={`ml-auto flex items-center gap-1 rounded-full px-2.5 py-1 text-sm ${streak ? 'bg-peach-soft text-peach-ink' : 'text-mute'}`}><Icon name="flame" size={15} />{streak}</span>
        <button className="icon-btn" onClick={toggleTheme} aria-label="Đổi giao diện"><Icon name={theme === 'light' ? 'moon' : 'sun'} /></button>
      </header>
      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-card/95 backdrop-blur lg:hidden">
        <div className="mx-auto grid max-w-md grid-cols-5">
          {MOBILE.map((id) => {
            const it = all.find((x) => x.id === id)
            const active = page === id || (id === 'lessons' && page === 'lesson')
            return (
              <button key={id} onClick={() => pick(id)} className={`relative flex flex-col items-center gap-0.5 py-2.5 text-[11px] ${active ? 'text-lav-ink' : 'text-mute'}`}>
                <Icon name={it.icon} size={20} />{it.label}
                {it.badge === 'due' && due > 0 && <span className="absolute right-4 top-1.5 h-2 w-2 rounded-full bg-peach" />}
              </button>
            )
          })}
          <button onClick={() => setOpen(true)} className="flex flex-col items-center gap-0.5 py-2.5 text-[11px] text-mute"><Icon name="menu" size={20} />Thêm</button>
        </div>
      </nav>
      {open && (
        <div className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={() => setOpen(false)}>
          <div className="pop absolute inset-x-3 bottom-20 rounded-3xl bg-card p-3" onClick={(e) => e.stopPropagation()}>
            <div className="grid grid-cols-3 gap-2">
              {all.map((it) => (
                <button key={it.id} onClick={() => pick(it.id)} className={`flex flex-col items-center gap-1 rounded-2xl p-3 text-sm ${page === it.id ? 'bg-lav-soft text-lav-ink' : 'bg-soft'}`}>
                  <Icon name={it.icon} size={22} />{it.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export function PageHeader({ title, subtitle, actions, eyebrow }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        {eyebrow && <p className="mb-1 text-xs font-medium uppercase tracking-wider text-lav-ink">{eyebrow}</p>}
        <h1 className="font-display text-[26px] font-semibold leading-tight tracking-tight">{title}</h1>
        {subtitle && <p className="mt-1 max-w-2xl text-sm text-mute">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  )
}

export function Stat({ label, value, sub, tone = 'soft', icon }) {
  const t = { soft: 'bg-soft', lav: 'bg-lav-soft text-lav-ink', mint: 'bg-mint-soft text-mint-ink', peach: 'bg-peach-soft text-peach-ink' }[tone]
  return (
    <div className={`rounded-2xl p-4 ${t}`}>
      <p className="flex items-center gap-1.5 text-xs opacity-80">{icon && <Icon name={icon} size={14} />}{label}</p>
      <p className="mt-1 font-display text-2xl font-semibold">{value}</p>
      {sub && <p className="text-xs opacity-70">{sub}</p>}
    </div>
  )
}

export function Progress({ value, tone = 'lav', className = '' }) {
  return (
    <div className={`h-2 overflow-hidden rounded-full bg-soft ${className}`}>
      <div className={`h-full rounded-full transition-all ${tone === 'mint' ? 'bg-mint' : tone === 'peach' ? 'bg-peach' : 'bg-lav'}`} style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  )
}

export function Ring({ value, size = 96, stroke = 9, children, track = 'rgba(255,255,255,.35)', color = '#7ce0b5' }) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * (1 - Math.min(1, value / 100))} style={{ transition: 'stroke-dashoffset .6s ease' }} />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">{children}</div>
    </div>
  )
}

function SyncBadge({ go }) {
  const c = useCloud()
  if (!cloudEnabled) return null
  const t = c.user ? (c.state === 'error' ? ['⚠️', 'Lỗi đồng bộ'] : c.state === 'syncing' ? ['⟳', 'Đang đồng bộ…'] : ['☁️', 'Đã đồng bộ']) : ['☁️', 'Chưa đăng nhập đồng bộ']
  return <button onClick={() => go('account')} className="flex w-full items-center gap-1.5 px-2 text-left text-xs text-mute hover:text-ink">{t[0]} {t[1]}</button>
}

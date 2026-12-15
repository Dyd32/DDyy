import { useState } from 'react'
import Icon from '../components/Icon'
import { PageHeader, Progress } from '../components/Layout'
import { useStore, setState, today } from '../lib/store'
import { planDay, dateOf, PHASES, TOTAL_WEEKS, planMinutes } from '../learn/plan'
import { isTaskDone, toggleTask, planStatus } from '../learn/progress'

export default function PlanPage() {
  const s = useStore()
  const status = planStatus(s)
  const [openWeek, setOpenWeek] = useState(status ? status.week : 1)
  const [editing, setEditing] = useState(false)
  if (!status) return <p className="text-mute">Hãy vào trang <a className="text-lav-ink underline" href="#home">Hôm nay</a> để bắt đầu lộ trình.</p>

  const weekDone = (w) => {
    let done = 0, total = 0
    for (let k = 0; k < 7; k++) {
      const d = (w - 1) * 7 + k
      const day = planDay(d)
      const date = dateOf(s.profile.start, d)
      total += day.tasks.length
      done += day.tasks.filter((t) => isTaskDone(t, date, s)).length
    }
    return Math.round((done / total) * 100)
  }

  return (
    <div>
      <PageHeader eyebrow="Mục tiêu TOEIC 650+" title="Lộ trình 20 tuần"
        subtitle={`Bắt đầu ${new Date(s.profile.start).toLocaleDateString('vi-VN')} · dự kiến hoàn thành ${new Date(status.endDate).toLocaleDateString('vi-VN')} · 6 ngày học, 45–60 phút/ngày + 1 ngày ôn tập/thi thử.`}
        actions={<button className="btn text-sm" onClick={() => setEditing(!editing)}><Icon name="settings" size={16} /> Điều chỉnh</button>} />

      {editing && (
        <div className="card mb-5 flex flex-wrap items-end gap-3 p-4">
          <label className="text-sm"><span className="text-mute">Ngày bắt đầu</span>
            <input type="date" className="field mt-1" defaultValue={s.profile.start}
              onChange={(e) => e.target.value && setState((x) => ({ profile: { ...x.profile, start: e.target.value } }))} />
          </label>
          <button className="btn text-sm" onClick={() => setState((x) => ({ profile: { ...x.profile, start: today() } }))}>Bắt đầu lại từ hôm nay</button>
          <p className="w-full text-xs text-mute">Lùi ngày bắt đầu nếu bạn nghỉ vài ngày, lộ trình sẽ dời theo. Các mục đã đánh dấu được giữ theo từng ngày của lộ trình.</p>
        </div>
      )}

      <div className="mb-6 grid gap-3 md:grid-cols-4">
        {PHASES.map((p) => {
          const active = status.week >= p.weeks[0] && status.week <= p.weeks[1]
          const passed = status.week > p.weeks[1]
          return (
            <div key={p.id} className={`card p-4 ${active ? '!border-lav' : ''}`}>
              <div className="flex items-center gap-2">
                <span className={`grid h-7 w-7 place-items-center rounded-full text-sm font-medium ${passed ? 'bg-mint-soft text-mint-ink' : active ? 'bg-lav text-lav-deep' : 'bg-soft text-mute'}`}>{passed ? '✓' : p.id}</span>
                <p className="font-medium">{p.name}</p>
              </div>
              <p className="mt-1 text-xs text-mute">Tuần {p.weeks[0]}–{p.weeks[1]}</p>
              <p className="mt-2 text-sm text-mute">{p.desc}</p>
            </div>
          )
        })}
      </div>

      <div className="space-y-2">
        {Array.from({ length: TOTAL_WEEKS }, (_, i) => i + 1).map((w) => {
          const pct = w <= status.week ? weekDone(w) : 0
          const open = openWeek === w
          const isCur = w === status.week
          const first = planDay((w - 1) * 7)
          return (
            <div key={w} className={`card overflow-hidden ${isCur ? '!border-lav' : ''}`}>
              <button onClick={() => setOpenWeek(open ? 0 : w)} className="flex w-full items-center gap-3 px-4 py-3 text-left">
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl font-display font-semibold ${isCur ? 'bg-lav text-lav-deep' : w < status.week ? 'bg-mint-soft text-mint-ink' : 'bg-soft text-mute'}`}>{w}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">Tuần {w} {isCur && <span className="ml-1 rounded-full bg-lav-soft px-2 text-xs text-lav-ink">Tuần này</span>}</span>
                  <span className="block truncate text-xs text-mute">{first.phase.name} · {first.tasks.filter((t) => t.kind === 'lesson').map((t) => t.label.replace('Bài học: ', '')).join(' · ') || 'Luyện tập'}</span>
                </span>
                {w <= status.week && <span className="hidden w-28 sm:block"><Progress value={pct} tone={pct === 100 ? 'mint' : 'lav'} /></span>}
                <span className="w-10 text-right text-xs text-mute">{w <= status.week ? `${pct}%` : ''}</span>
                <Icon name="arrow" size={16} className={`text-mute transition ${open ? 'rotate-90' : ''}`} />
              </button>
              {open && (
                <div className="grid gap-2 border-t border-line p-3 md:grid-cols-2 xl:grid-cols-3">
                  {Array.from({ length: 7 }, (_, k) => {
                    const d = (w - 1) * 7 + k
                    const day = planDay(d)
                    const date = dateOf(s.profile.start, d)
                    const isToday = d === status.cur
                    const future = d > status.cur
                    return (
                      <div key={k} className={`rounded-2xl border p-3 ${isToday ? 'border-lav bg-lav-soft/40' : 'border-line'} ${future ? 'opacity-70' : ''}`}>
                        <p className="mb-2 flex items-center justify-between text-sm font-medium">
                          <span>{k === 6 ? day.title : `Ngày ${k + 1}`} <span className="font-normal text-mute">· {new Date(date).toLocaleDateString('vi-VN', { weekday: 'short', day: 'numeric', month: 'numeric' })}</span></span>
                          <span className="text-xs text-mute">{planMinutes(day)}′</span>
                        </p>
                        <ul className="space-y-1">
                          {day.tasks.map((t) => {
                            const done = isTaskDone(t, date, s)
                            return (
                              <li key={t.id} className="flex items-start gap-2 text-sm">
                                <button disabled={future} onClick={() => toggleTask(t.id, !done)} className={`mt-0.5 shrink-0 ${done ? 'text-mint-ink' : 'text-mute'}`}>
                                  <Icon name={done ? 'checkCircle' : 'circle'} size={16} />
                                </button>
                                <a href={t.link} className={`hover:text-lav-ink ${done ? 'text-mute line-through' : ''}`}>{t.label}</a>
                              </li>
                            )
                          })}
                        </ul>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </div>
      <p className="mt-4 text-xs text-mute">Mẹo: các buổi thi thử nên xen kẽ Đề 1, Đề 2 và Đề trộn ngẫu nhiên (trong Luyện thi) để không bị quen đề. Luyện từng Part xen kẽ Đề 1 và Đề 2 theo tuần.</p>
    </div>
  )
}

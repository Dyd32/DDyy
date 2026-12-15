import { useStore, today } from '../lib/store'
import { SKILLS, skillsFor, getReview, streak } from '../lib/srs'

const DOW = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7']

export default function StatsPage() {
  const cards = useStore((s) => s.cards)
  const activity = useStore((s) => s.activity)
  useStore((s) => s.reviews)

  const days = Array.from({ length: 14 }, (_, i) => {
    const d = today(i - 13)
    return { d, n: activity[d] || 0, dow: DOW[new Date(d + 'T00:00').getDay()] }
  })
  const max = Math.max(5, ...days.map((x) => x.n))
  const week = days.slice(7).reduce((s, x) => s + x.n, 0)

  const perSkill = Object.keys(SKILLS).map((k) => {
    const list = cards.filter((c) => skillsFor(c).includes(k)).map((c) => getReview(c.id, k))
    return {
      k,
      total: list.length,
      mastered: list.filter((r) => r.interval >= 21).length,
      learning: list.filter((r) => r.reps > 0 && r.interval < 21).length,
    }
  }).filter((x) => x.total)

  const stats = [
    { label: 'Chuỗi ngày học', value: `${streak(activity)} 🔥` },
    { label: 'Lượt ôn 7 ngày', value: week },
    { label: 'Thẻ tiếng Anh', value: cards.filter((c) => c.lang === 'en').length },
    { label: 'Thẻ tiếng Trung', value: cards.filter((c) => c.lang === 'zh').length },
  ]

  return (
    <div className="space-y-5">
      <div>
        <p className="mb-1 text-xs font-medium uppercase tracking-wider text-lav-ink">Thống kê</p>
        <h1 className="font-display text-[26px] font-semibold leading-tight tracking-tight">Tiến độ</h1>
        <p className="text-sm text-mute">Một thẻ được tính là “đã thuộc” khi lần ôn kế tiếp cách từ 21 ngày trở lên.</p>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl bg-soft p-4">
            <p className="text-xs text-mute">{s.label}</p>
            <p className="font-display text-3xl font-semibold">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="card p-5">
        <p className="mb-4 text-sm font-medium">Lượt ôn 14 ngày gần đây</p>
        <div className="flex h-40 items-end gap-1.5">
          {days.map((x) => (
            <div key={x.d} className="flex flex-1 flex-col items-center gap-1" title={`${x.d}: ${x.n} lượt`}>
              <span className="text-[11px] text-mute">{x.n || ''}</span>
              <div className={`w-full rounded-md ${x.d === today() ? 'bg-mint' : x.n ? 'bg-lav' : 'bg-soft'}`}
                style={{ height: `${Math.max(4, (x.n / max) * 110)}px` }} />
              <span className="text-[11px] text-mute">{x.dow}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card p-5">
        <p className="mb-4 text-sm font-medium">Theo kỹ năng</p>
        {perSkill.length === 0 && <p className="text-sm text-mute">Chưa có thẻ nào.</p>}
        <div className="space-y-4">
          {perSkill.map((x) => (
            <div key={x.k}>
              <div className="mb-1 flex justify-between text-sm">
                <span>{SKILLS[x.k].icon} {SKILLS[x.k].label}</span>
                <span className="text-mute">{x.mastered} thuộc · {x.learning} đang học · {x.total - x.mastered - x.learning} mới</span>
              </div>
              <div className="flex h-2.5 overflow-hidden rounded-full bg-soft">
                <div className="bg-mint" style={{ width: `${(x.mastered / x.total) * 100}%` }} />
                <div className="bg-lav" style={{ width: `${(x.learning / x.total) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex gap-4 text-xs text-mute">
          <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-mint" /> Đã thuộc</span>
          <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-lav" /> Đang học</span>
          <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-soft" /> Mới</span>
        </div>
      </div>
    </div>
  )
}

import { useMemo, useState } from 'react'
import { useStore } from '../lib/store'
import { SKILLS, dueList, grade, getReview } from '../lib/srs'
import { MeaningMode, WritingMode, SpellingMode, ToneMode, SpeakingMode } from '../components/ReviewModes'

const MODES = { meaning: MeaningMode, writing: WritingMode, spelling: SpellingMode, tone: ToneMode, speaking: SpeakingMode }
const TONE = {
  lav: 'bg-lav-soft text-lav-ink',
  mint: 'bg-mint-soft text-mint-ink',
  peach: 'bg-peach-soft text-peach-ink',
}

export default function ReviewPage() {
  const cards = useStore((s) => s.cards)
  useStore((s) => s.reviews) // cập nhật số đếm khi chấm điểm
  const [skill, setSkill] = useState(null)
  const [langFilter, setLangFilter] = useState('all')
  const filtered = useMemo(() => cards.filter((c) => langFilter === 'all' || c.lang === langFilter), [cards, langFilter])

  if (skill) return <Session key={skill} skill={skill} cards={filtered} onExit={() => setSkill(null)} />

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="mb-1 text-xs font-medium uppercase tracking-wider text-lav-ink">Lặp lại ngắt quãng</p>
          <h1 className="font-display text-[26px] font-semibold leading-tight tracking-tight">Ôn tập</h1>
          <p className="mt-1 text-sm text-mute">Mỗi kỹ năng có lịch ôn riêng theo SM-2: thẻ nhớ tốt sẽ giãn ra, thẻ hay quên sẽ gặp lại sớm. Chọn một chế độ để bắt đầu.</p>
        </div>
        <div className="inline-flex rounded-full bg-soft p-1 text-sm">
          {[['all', 'Tất cả'], ['en', 'Anh'], ['zh', 'Trung']].map(([k, l]) => (
            <button key={k} onClick={() => setLangFilter(k)}
              className={`rounded-full px-4 py-1.5 ${langFilter === k ? 'bg-card font-medium shadow-sm' : 'text-mute'}`}>{l}</button>
          ))}
        </div>
      </div>

      {cards.length === 0 ? (
        <div className="card p-10 text-center">
          <p className="text-4xl">🌱</p>
          <p className="mt-3 font-medium">Bộ thẻ đang trống</p>
          <p className="text-sm text-mute">Vào trang Dịch, bấm vào từ để lưu, hoặc thêm từ ở trang Từ vựng.</p>
          <a href="#vocab" className="btn btn-primary mt-5">Thêm từ từ kho từ vựng</a>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(SKILLS).map(([k, s]) => {
            const n = dueList(k, filtered).length
            return (
              <button key={k} onClick={() => n && setSkill(k)} disabled={!n}
                className={`card group flex items-center gap-4 p-5 text-left transition ${n ? 'hover:-translate-y-0.5 hover:border-lav' : 'opacity-60'}`}>
                <span className={`grid h-12 w-12 place-items-center rounded-2xl text-2xl ${TONE[s.tone]}`}>{s.icon}</span>
                <span className="flex-1">
                  <span className="block font-medium">{s.label}</span>
                  <span className="text-sm text-mute">{n ? `${n} thẻ đến hạn` : 'Xong hết rồi ✨'}</span>
                </span>
                {n > 0 && <span className={`rounded-full px-3 py-1 text-sm font-medium ${TONE[s.tone]}`}>{n}</span>}
              </button>
            )
          })}
        </div>
      )}

      <div className="card p-4 text-sm text-mute">
        <p><b className="text-ink">Mẹo:</b> phím <kbd className="rounded bg-soft px-1.5">Space</kbd> để lật thẻ, phím <kbd className="rounded bg-soft px-1.5">1</kbd>–<kbd className="rounded bg-soft px-1.5">4</kbd> để chấm Quên / Khó / Được / Dễ.
          Chế độ Viết chữ và Thanh điệu chỉ có cho thẻ tiếng Trung, Nghe – gõ chỉ có cho tiếng Anh.</p>
      </div>
    </div>
  )
}

function Session({ skill, cards, onExit }) {
  const [queue, setQueue] = useState(() => dueList(skill, cards).map((x) => x.card))
  const [pos, setPos] = useState(0)
  const [stats, setStats] = useState({ done: 0, again: 0 })
  const [requeued] = useState(() => new Set())
  const Mode = MODES[skill]
  const card = queue[pos]

  const onGrade = (q) => {
    grade(card.id, skill, q)
    setStats((s) => ({ done: s.done + 1, again: s.again + (q < 3 ? 1 : 0) }))
    // Quên thì cho gặp lại 1 lần nữa cuối buổi
    if (q < 3 && !requeued.has(card.id)) {
      requeued.add(card.id)
      setQueue((qu) => [...qu, card])
    }
    setPos((p) => p + 1)
  }

  const s = SKILLS[skill]
  if (!card) {
    return (
      <div className="card relative mx-auto max-w-lg overflow-hidden p-10 text-center">
        <Confetti />
        <p className="text-5xl">🎉</p>
        <p className="mt-3 font-display text-2xl font-semibold">Xong buổi {s.label.toLowerCase()}!</p>
        <p className="mt-1 text-mute">Đã ôn {stats.done} lượt · {stats.again} lần quên</p>
        <button className="btn btn-primary mt-6" onClick={onExit}>Về trang ôn tập</button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-4 flex items-center gap-3">
        <button className="btn btn-ghost" onClick={onExit}>← Thoát</button>
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-soft">
          <div className="h-full rounded-full bg-mint transition-all" style={{ width: `${(pos / queue.length) * 100}%` }} />
        </div>
        <span className="text-sm text-mute">{pos + 1}/{queue.length}</span>
      </div>
      <div key={pos} className="card pop px-5 py-8 sm:px-10">
        <p className="mb-6 text-center text-xs uppercase tracking-widest text-mute">{s.icon} {s.label}</p>
        <Mode card={card} review={getReview(card.id, skill)} onGrade={onGrade} />
      </div>
    </div>
  )
}

function Confetti() {
  const colors = ['#B9A6FF', '#7CE0B5', '#FFB38A']
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-0" aria-hidden="true">
      {Array.from({ length: 28 }).map((_, i) => (
        <span key={i} className="confetti" style={{
          left: `${(i * 37) % 100}%`, bottom: `${(i * 13) % 40}px`, background: colors[i % 3],
          animationDelay: `${(i % 7) * 60}ms`,
        }} />
      ))}
    </div>
  )
}

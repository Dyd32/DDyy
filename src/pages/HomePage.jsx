import { useState } from 'react'
import Icon from '../components/Icon'
import { Stat, Progress, Ring } from '../components/Layout'
import DailyWords from '../components/DailyWords'
import { useStore, today } from '../lib/store'
import { streak } from '../lib/srs'
import { planDay, dateOf, phaseOf, PHASES, TOTAL_DAYS, planMinutes } from '../learn/plan'
import { isTaskDone, toggleTask, startPlan, planStatus, dueTotal } from '../learn/progress'
import { LESSONS } from '../learn/lessons'
import { addBankWords, inDeck } from '../learn/bankActions'

const KIND_ICON = { review: 'brain', vocab: 'library', 'vocab-own': 'library', lesson: 'book', quiz: 'book', practice: 'exam', dictation: 'volume', mock: 'clock', sw: 'mic', week: 'refresh', mistakes: 'exam' }

function greet() {
  const h = new Date().getHours()
  return h < 11 ? 'Chào buổi sáng' : h < 14 ? 'Chào buổi trưa' : h < 18 ? 'Chào buổi chiều' : 'Chào buổi tối'
}

export default function HomePage() {
  const s = useStore()
  const status = planStatus(s)
  if (!status) return <Onboarding />

  const d = Math.min(status.cur, TOTAL_DAYS - 1)
  const day = planDay(d)
  const date = today()
  const done = day.tasks.filter((t) => isTaskDone(t, date, s)).length
  const due = dueTotal(s.cards)
  const lessonsDone = Object.keys(s.lessons).length
  const lastMock = s.exam.attempts.find((a) => a.mode === 'mock' && a.examId?.startsWith('toeic'))
  const nextLesson = LESSONS.find((l) => !s.lessons[l.id])
  const phase = phaseOf(day.week)
  const nextTask = day.tasks.find((t) => !isTaskDone(t, date, s))
  const week7 = Array.from({ length: 7 }, (_, i) => { const x = new Date(); x.setDate(x.getDate() - 6 + i); const k = `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; return { k, n: s.activity[k] || 0, l: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][x.getDay()] } })
  const maxW = Math.max(5, ...week7.map((x) => x.n))

  return (
    <div>
      <section className="hero mb-6 px-6 py-7 sm:px-8">
        <div className="relative z-10 flex flex-wrap items-center gap-6">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium uppercase tracking-wider opacity-70">{phase.name} · Tuần {day.week}/20 · {new Date().toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'numeric' })}</p>
            <h1 className="mt-1 font-display text-3xl font-semibold leading-tight sm:text-4xl">{greet()}{s.profile.name ? `, ${s.profile.name}` : ''}!</h1>
            <p className="mt-2 max-w-xl text-sm opacity-80">
              {status.finished ? 'Bạn đã đi hết lộ trình 20 tuần. Tiếp tục thi thử và ôn lỗi sai để giữ phong độ.'
                : done === day.tasks.length ? 'Tuyệt vời, bạn đã xong kế hoạch hôm nay. Ôn thêm vài thẻ hoặc nghe một bài nhạc nhé!'
                : `Còn ${day.tasks.length - done} nhiệm vụ, khoảng ${day.tasks.filter((t) => !isTaskDone(t, date, s)).reduce((n, t) => n + t.minutes, 0)} phút nữa là xong hôm nay.`}
            </p>
            {nextTask && <a href={nextTask.link} className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#26215c] px-5 py-2.5 text-sm font-medium text-white transition hover:brightness-125 dark:bg-white dark:text-[#26215c]">Tiếp tục: {nextTask.label.replace(/^Bài học: /, '')} <Icon name="arrow" size={16} /></a>}
          </div>
          <Ring value={(done / day.tasks.length) * 100} size={120} stroke={11}>
            <div><p className="font-display text-3xl font-semibold leading-none">{done}/{day.tasks.length}</p><p className="mt-1 text-[11px] opacity-70">nhiệm vụ</p></div>
          </Ring>
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-5">
          {/* Nhiệm vụ hôm nay */}
          <section className="card overflow-hidden">
            <div className="flex items-center gap-3 border-b border-line px-5 py-4">
              <div className="flex-1">
                <p className="font-medium">Kế hoạch hôm nay · {day.title}</p>
                <p className="text-xs text-mute">{new Date().toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'numeric' })}</p>
              </div>
              <span className={`rounded-full px-3 py-1 text-sm font-medium ${done === day.tasks.length ? 'bg-mint-soft text-mint-ink' : 'bg-soft'}`}>{done}/{day.tasks.length}</span>
            </div>
            <ul>
              {day.tasks.map((t) => <TaskRow key={t.id} t={t} date={date} done={isTaskDone(t, date, s)} cards={s.cards} />)}
            </ul>
            {done === day.tasks.length && <div className="pop bg-mint-soft px-5 py-3 text-sm text-mint-ink">🎉 Xong kế hoạch hôm nay! Nghỉ ngơi hoặc ôn thêm thẻ nếu còn sức.</div>}
          </section>

          <section className="grid gap-3 sm:grid-cols-2">
            <a href="#dictation" className="card group flex items-center gap-4 p-4 transition hover:-translate-y-0.5 hover:border-lav">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-lav-soft text-lav-ink"><Icon name="headphones" size={22} /></span>
              <span className="flex-1"><span className="block font-medium">Nghe chép chính tả</span><span className="text-xs text-mute">Nghe câu Anh/Trung, gõ lại, sửa lỗi</span></span>
              <Icon name="arrow" size={16} className="text-mute transition group-hover:translate-x-1" />
            </a>
            <a href="#music" className="card group flex items-center gap-4 p-4 transition hover:-translate-y-0.5 hover:border-lav">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-peach-soft text-peach-ink"><Icon name="music" size={22} /></span>
              <span className="flex-1"><span className="block font-medium">Nghe nhạc điền từ</span><span className="text-xs text-mute">Học qua bài hát bạn thích</span></span>
              <Icon name="arrow" size={16} className="text-mute transition group-hover:translate-x-1" />
            </a>
          </section>

          <DailyWords />

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <Stat label="Thẻ cần ôn" value={due} icon="brain" tone={due ? 'peach' : 'soft'} sub={due ? 'Ôn ngay để không quên' : 'Đã ôn hết'} />
            <Stat label="Từ trong bộ thẻ" value={s.cards.length} icon="library" />
            <Stat label="Bài học xong" value={`${lessonsDone}/${LESSONS.length}`} icon="book" />
            <Stat label="Thi thử gần nhất" value={lastMock ? lastMock.scaled.total : '—'} icon="target" tone="lav" sub={lastMock ? 'Mục tiêu 650+' : 'Chưa thi thử'} />
          </div>

          {nextLesson && (
            <a href={`#lesson/${nextLesson.id}`} className="card flex items-center gap-4 p-5 transition hover:border-lav">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-lav-soft text-2xl">{nextLesson.track === 'grammar' ? '🧩' : '🎯'}</span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs text-mute">Bài học tiếp theo · {nextLesson.minutes} phút</span>
                <span className="block truncate font-medium">{nextLesson.title}</span>
              </span>
              <Icon name="arrow" className="text-mute" />
            </a>
          )}
        </div>

        <aside className="space-y-5">
          <section className="card p-5">
            <p className="text-sm font-medium">Tiến độ lộ trình</p>
            <p className="mt-1 font-display text-3xl font-semibold">{status.pct}%</p>
            <Progress value={status.pct} className="mt-2" />
            <p className="mt-2 text-xs text-mute">Ngày {Math.min(status.cur + 1, TOTAL_DAYS)}/{TOTAL_DAYS} · dự kiến xong {new Date(status.endDate).toLocaleDateString('vi-VN')}</p>
            <div className="mt-4 space-y-1.5">
              {PHASES.map((p) => (
                <div key={p.id} className={`flex items-center gap-2 text-sm ${p.id === phase.id ? 'font-medium' : 'text-mute'}`}>
                  <span className={`h-2 w-2 rounded-full ${p.id < phase.id ? 'bg-mint' : p.id === phase.id ? 'bg-lav' : 'bg-line'}`} />
                  {p.name} <span className="ml-auto text-xs text-mute">Tuần {p.weeks[0]}–{p.weeks[1]}</span>
                </div>
              ))}
            </div>
            <a href="#plan" className="btn mt-4 w-full text-sm">Xem toàn bộ lộ trình</a>
          </section>

          <section className="card p-5">
            <div className="flex items-baseline justify-between"><p className="text-sm font-medium">7 ngày qua</p><span className="text-xs text-mute">🔥 {streak(s.activity)} ngày liên tiếp</span></div>
            <div className="mt-3 flex h-24 items-end gap-1.5">
              {week7.map((x) => (
                <div key={x.k} className="flex flex-1 flex-col items-center gap-1">
                  <div className={`w-full rounded-md ${x.k === date ? 'bg-mint' : x.n ? 'bg-lav' : 'bg-soft'}`} style={{ height: `${Math.max(4, (x.n / maxW) * 72)}px` }} title={`${x.n} lượt ôn`} />
                  <span className="text-[10px] text-mute">{x.l}</span>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </div>
  )
}

function TaskRow({ t, date, done, cards }) {
  const [added, setAdded] = useState(false)
  const addWords = () => { addBankWords(t.words, 'en'); setAdded(true); toggleTask(t.id, true) }
  const allIn = t.words?.every((w) => inDeck(w.w, 'en', cards))
  return (
    <li className={`flex items-start gap-3 border-b border-line px-5 py-4 last:border-0 ${done ? 'bg-soft/40' : ''}`}>
      <button onClick={() => toggleTask(t.id, !done)} aria-label={done ? 'Bỏ đánh dấu' : 'Đánh dấu đã xong'}
        className={`mt-0.5 shrink-0 transition ${done ? 'text-mint-ink' : 'text-mute hover:text-ink'}`}>
        <Icon name={done ? 'checkCircle' : 'circle'} size={22} />
      </button>
      <div className="min-w-0 flex-1">
        <p className={`flex items-center gap-2 font-medium ${done ? 'text-mute line-through decoration-1' : ''}`}>
          <Icon name={KIND_ICON[t.kind] || 'dots'} size={16} className="shrink-0 text-lav-ink" />{t.label}
        </p>
        {t.words ? (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {t.words.map((w) => <span key={w.w} className="chip bg-soft !cursor-default text-xs"><b>{w.w}</b> · {w.m}</span>)}
          </div>
        ) : <p className="mt-0.5 text-sm text-mute">{t.detail}</p>}
      </div>
      <div className="flex shrink-0 flex-col items-end gap-1">
        <span className="text-xs text-mute">{t.minutes}′</span>
        {t.words && !allIn && !added
          ? <button className="btn btn-primary !px-3 !py-1 text-xs" onClick={addWords}>+ Thêm vào thẻ</button>
          : <a href={t.link} className="btn !px-3 !py-1 text-xs">{done ? 'Mở' : 'Bắt đầu'}</a>}
      </div>
    </li>
  )
}

function Onboarding() {
  const [name, setName] = useState('')
  const [start, setStart] = useState(today())
  return (
    <div className="mx-auto max-w-2xl py-6">
      <div className="card overflow-hidden">
        <div className="bg-lav px-6 py-8 text-lav-deep sm:px-8">
          <p className="text-sm font-medium">Chào mừng đến LingoMix 👋</p>
          <h1 className="mt-1 font-display text-3xl font-semibold leading-tight">Lộ trình TOEIC 650+ trong 20 tuần</h1>
          <p className="mt-2 text-sm opacity-80">Mỗi ngày 45–60 phút. Web tự lên kế hoạch hôm nay học gì, bạn chỉ cần làm theo và đánh dấu.</p>
        </div>
        <div className="space-y-5 p-6 sm:p-8">
          <div className="grid gap-3 sm:grid-cols-4">
            {PHASES.map((p) => (
              <div key={p.id} className="rounded-2xl bg-soft p-3">
                <p className="text-xs text-mute">Tuần {p.weeks[0]}–{p.weeks[1]}</p>
                <p className="font-medium">{p.name}</p>
              </div>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="text-mute">Bạn muốn được gọi là</span>
              <input className="field mt-1" value={name} onChange={(e) => setName(e.target.value)} placeholder="Tên của bạn" />
            </label>
            <label className="block text-sm">
              <span className="text-mute">Ngày bắt đầu lộ trình</span>
              <input type="date" className="field mt-1" value={start} onChange={(e) => setStart(e.target.value || today())} />
            </label>
          </div>
          <ul className="space-y-1.5 text-sm text-mute">
            <li>✓ 19 bài học ngữ pháp và chiến thuật 7 Part, có bài tập và giải thích</li>
            <li>✓ 500 từ TOEIC theo 20 chủ đề + 230 từ HSK 1–3, ôn bằng thẻ lặp lại ngắt quãng</li>
            <li>✓ 2 đề TOEIC 200 câu + đề trộn ngẫu nhiên, 3 đề HSK, luyện từng Part, sổ lỗi sai</li>
          </ul>
          <button className="btn btn-primary w-full !py-3 text-base" onClick={() => startPlan({ name: name.trim(), start, goal: 'toeic650' })}>
            Bắt đầu lộ trình <Icon name="arrow" size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}

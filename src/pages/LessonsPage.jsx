import { useState } from 'react'
import Icon from '../components/Icon'
import { PageHeader, Progress } from '../components/Layout'
import { useStore, setState, today } from '../lib/store'
import { LESSONS, TRACKS, lessonById } from '../learn/lessons'

export function LessonsPage() {
  const done = useStore((s) => s.lessons)
  return (
    <div>
      <PageHeader eyebrow="Khoá học" title="Bài học TOEIC"
        subtitle="Mỗi bài 10–18 phút: lý thuyết ngắn gọn, ví dụ, mẹo làm bài và bài tập có giải thích. Lộ trình sẽ nhắc bạn học bài nào vào ngày nào." />
      {Object.entries(TRACKS).map(([k, t]) => {
        const list = LESSONS.filter((l) => l.track === k)
        const n = list.filter((l) => done[l.id]).length
        return (
          <section key={k} className="mb-8">
            <div className="mb-3 flex flex-wrap items-center gap-3">
              <span className="text-2xl">{t.icon}</span>
              <div className="flex-1">
                <h2 className="font-display text-lg font-semibold">{t.name}</h2>
                <p className="text-sm text-mute">{t.desc}</p>
              </div>
              <div className="w-40"><p className="mb-1 text-right text-xs text-mute">{n}/{list.length} bài</p><Progress value={(n / list.length) * 100} tone="mint" /></div>
            </div>
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {list.map((l, i) => {
                const r = done[l.id]
                return (
                  <a key={l.id} href={`#lesson/${l.id}`} className="card group flex flex-col p-4 transition hover:-translate-y-0.5 hover:border-lav">
                    <div className="flex items-center gap-2 text-xs text-mute">
                      <span className="rounded-md bg-soft px-1.5 py-0.5 font-medium">Bài {i + 1}</span>
                      <span className="flex items-center gap-1"><Icon name="clock" size={12} /> {l.minutes} phút</span>
                      {r && <span className="ml-auto flex items-center gap-1 text-mint-ink"><Icon name="checkCircle" size={14} /> {r.score}/{r.total}</span>}
                    </div>
                    <p className="mt-2 font-medium leading-snug">{l.title}</p>
                    <p className="mt-1 line-clamp-2 text-sm text-mute">{l.summary}</p>
                  </a>
                )
              })}
            </div>
          </section>
        )
      })}
    </div>
  )
}

/** Hiển thị văn bản đơn giản: dòng "- " thành gạch đầu dòng, **đậm** */
function Rich({ text }) {
  const fmt = (line) => line.split(/(\*\*[^*]+\*\*)/).map((p, i) => p.startsWith('**') ? <b key={i} className="text-ink">{p.slice(2, -2)}</b> : <span key={i}>{p}</span>)
  const lines = text.split('\n')
  const bullets = lines.every((l) => l.startsWith('- '))
  if (bullets) return <ul className="space-y-1.5">{lines.map((l, i) => <li key={i} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lav" /><span>{fmt(l.slice(2))}</span></li>)}</ul>
  return <div className="space-y-2">{lines.map((l, i) => <p key={i}>{fmt(l.replace(/^- /, '• '))}</p>)}</div>
}

export function LessonView({ id }) {
  const lesson = lessonById(id)
  const record = useStore((s) => s.lessons[id])
  const [answers, setAnswers] = useState({})
  const [checked, setChecked] = useState(false)
  if (!lesson) return <p>Không tìm thấy bài học. <a href="#lessons" className="text-lav-ink underline">Về danh sách</a></p>

  const track = LESSONS.filter((l) => l.track === lesson.track)
  const idx = track.findIndex((l) => l.id === id)
  const next = track[idx + 1] || LESSONS.find((l) => l.track !== lesson.track && !l.done)
  const score = lesson.quiz.filter((q, i) => answers[i] === q.answer).length
  const allAnswered = lesson.quiz.every((_, i) => answers[i] !== undefined)

  const check = () => {
    setChecked(true)
    setState((s) => ({ lessons: { ...s.lessons, [id]: { score, total: lesson.quiz.length, date: today() } } }))
  }
  const retry = () => { setAnswers({}); setChecked(false) }

  return (
    <div className="mx-auto max-w-3xl">
      <a href="#lessons" className="mb-4 inline-flex items-center gap-1 text-sm text-mute hover:text-ink">← {TRACKS[lesson.track].name}</a>
      <PageHeader eyebrow={`Bài ${idx + 1} · ${lesson.minutes} phút`} title={lesson.title} />
      <div className="mb-6 rounded-2xl border-l-4 border-lav bg-lav-soft/60 px-4 py-3 text-[15px]">
        <b className="text-lav-ink">Tóm tắt: </b>{lesson.summary}
      </div>

      <div className="space-y-5">
        {lesson.sections.map((sec, i) => (
          <section key={i} className="card p-5 sm:p-6">
            <h2 className="mb-3 font-display text-lg font-semibold">{i + 1}. {sec.h}</h2>
            {sec.body && <div className="text-[15px] leading-relaxed text-ink/90"><Rich text={sec.body} /></div>}
            {sec.table && (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr>{sec.table[0].map((c, j) => <th key={j} className="border-b-2 border-line px-3 py-2 text-left font-medium text-mute">{c}</th>)}</tr></thead>
                  <tbody>{sec.table.slice(1).map((r, j) => <tr key={j} className="border-b border-line last:border-0">{r.map((c, k) => <td key={k} className={`px-3 py-2 ${k === 0 ? 'font-medium' : ''}`}>{c}</td>)}</tr>)}</tbody>
                </table>
              </div>
            )}
            {sec.ex && (
              <div className="mt-4 space-y-2">
                <p className="text-xs font-medium uppercase tracking-wider text-mute">Ví dụ</p>
                {sec.ex.map(([en, vi], j) => (
                  <div key={j} className="rounded-xl bg-soft/70 px-3 py-2 text-sm"><p className="font-medium">{en}</p><p className="text-mint-ink">{vi}</p></div>
                ))}
              </div>
            )}
          </section>
        ))}

        <section className="card p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold">✍️ Bài tập</h2>
            {record && !checked && <span className="text-sm text-mute">Lần trước: {record.score}/{record.total}</span>}
          </div>
          <div className="space-y-5">
            {lesson.quiz.map((q, i) => (
              <div key={i}>
                <p className="mb-2"><b className="text-lav-ink">{i + 1}.</b> {q.q}</p>
                <div className="grid gap-1.5">
                  {q.options.map((o, j) => {
                    const st = checked ? (j === q.answer ? 'border-mint bg-mint-soft' : j === answers[i] ? 'border-peach bg-peach-soft' : 'border-line opacity-70') : answers[i] === j ? 'border-lav bg-lav-soft' : 'border-line hover:border-lav'
                    return (
                      <button key={j} disabled={checked} onClick={() => setAnswers((a) => ({ ...a, [i]: j }))}
                        className={`flex gap-3 rounded-xl border-2 px-3 py-2 text-left text-sm transition ${st}`}>
                        <span className="text-mute">({'ABCD'[j]})</span>{o}
                      </button>
                    )
                  })}
                </div>
                {checked && <p className="mt-2 rounded-xl bg-soft/70 px-3 py-2 text-sm"><b className={answers[i] === q.answer ? 'text-mint-ink' : 'text-peach-ink'}>{answers[i] === q.answer ? 'Đúng.' : 'Chưa đúng.'}</b> {q.explain}</p>}
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {!checked
              ? <button className="btn btn-primary" disabled={!allAnswered} onClick={check}>Nộp bài {!allAnswered && `(${Object.keys(answers).length}/${lesson.quiz.length})`}</button>
              : <>
                  <span className={`rounded-full px-4 py-1.5 font-medium ${score === lesson.quiz.length ? 'bg-mint-soft text-mint-ink' : 'bg-soft'}`}>Kết quả: {score}/{lesson.quiz.length}</span>
                  <button className="btn" onClick={retry}><Icon name="refresh" size={16} /> Làm lại</button>
                  {next && <a href={`#lesson/${next.id}`} className="btn btn-primary">Bài tiếp theo <Icon name="arrow" size={16} /></a>}
                </>}
            {lesson.examPart && <a href={`#exam/practice/toeic-lr-1/${lesson.examPart}`} className="btn btn-ghost ml-auto">Luyện {lesson.examPart} trong đề thi →</a>}
          </div>
        </section>
      </div>
    </div>
  )
}

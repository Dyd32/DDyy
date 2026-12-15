import { useEffect, useMemo, useRef, useState } from 'react'
import Icon from '../components/Icon'
import GroupView from './GroupView'
import Result from './Result'
import { createPlayer, supported } from './audio'
import { allGroups, isCorrect } from './build'
import { scoreExam } from './score'
import { saveAttempt, recordMany } from './examStore'

const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.max(0, s % 60)).padStart(2, '0')}`

/* =================== THI THỬ (giống phòng thi) =================== */
export function MockRunner({ exam, onExit }) {
  const [sec, setSec] = useState(0)
  const [phase, setPhase] = useState('intro') // intro | run | result
  const [answers, setAnswers] = useState({})
  const [result, setResult] = useState(null)
  const section = exam.sections[sec]
  const onAnswer = (n, v) => setAnswers((a) => ({ ...a, [n]: v }))
  // các phần con gọi onDone từ hàm tạo lúc bắt đầu, nên đọc dữ liệu mới nhất qua ref
  const answersRef = useRef(answers)
  answersRef.current = answers
  const secRef = useRef(sec)
  secRef.current = sec

  const finishSection = () => {
    const cur = secRef.current
    if (cur + 1 < exam.sections.length) { setSec(cur + 1); setPhase('intro') }
    else finish()
  }
  const finish = () => {
    const answers = answersRef.current
    const score = scoreExam(exam, answers)
    const qs = allGroups(exam).flatMap((g) => g.questions)
    if (!exam.mix) recordMany(exam.id, qs.map((q) => [q.n, !!isCorrect(q, answers[q.n])]))
    saveAttempt({ examId: exam.id, mode: 'mock', scaled: score.scaled, byPart: score.byPart, answers })
    setResult(score)
    setPhase('result')
  }

  if (phase === 'result') return <Result exam={exam} answers={answers} score={result} onExit={onExit} setAnswers={setAnswers} />

  if (phase === 'intro') {
    const count = section.parts.reduce((n, p) => n + p.groups.reduce((m, g) => m + g.questions.length, 0), 0)
    return (
      <div className="card mx-auto max-w-2xl p-6 sm:p-8">
        <p className="text-xs uppercase tracking-widest text-mute">{exam.title}</p>
        <h2 className="mt-1 font-display text-2xl font-semibold">{section.name}</h2>
        <p className="mt-1 text-mute">{count} câu · {section.type === 'listening' ? 'thời gian chạy theo bài nghe' : `${section.minutes} phút`}</p>
        <ul className="mt-4 space-y-2 text-sm">
          {section.parts.map((p) => (
            <li key={p.id} className="rounded-xl bg-soft/60 px-3 py-2"><b>{p.name}</b> · {p.short}<br /><span className="text-mute">{p.vi}</span></li>
          ))}
        </ul>
        {section.type === 'listening' && (
          <p className="mt-4 rounded-xl bg-lav-soft px-3 py-2 text-sm text-lav-ink">
            🎧 Bài nghe chỉ phát 1 lần {exam.lang === 'zh' ? '(mỗi câu HSK phát 2 lần)' : ''} và tự chuyển câu như phòng thi. Đeo tai nghe, mở to âm lượng.
            {!supported() && ' Trình duyệt này không hỗ trợ đọc to, hãy dùng Chrome hoặc Edge.'}
          </p>
        )}
        <div className="mt-6 flex gap-2">
          <button className="btn btn-primary" onClick={() => setPhase('run')}>Bắt đầu {section.name}</button>
          <button className="btn btn-ghost" onClick={onExit}>Thoát</button>
        </div>
      </div>
    )
  }

  return section.type === 'listening'
    ? <ListeningSection key={sec} exam={exam} section={section} answers={answers} onAnswer={onAnswer} onDone={finishSection} onExit={onExit} />
    : <TimedSection key={sec} exam={exam} section={section} answers={answers} onAnswer={onAnswer} onDone={finishSection} onExit={onExit} />
}

function Palette({ groups, answers, current, onPick }) {
  return (
    <div className="flex flex-wrap gap-1">
      {groups.flatMap((g) => g.questions.map((q) => {
        const done = answers[q.n] !== undefined && answers[q.n] !== ''
        return (
          <button key={q.n} onClick={() => onPick(g.key)}
            className={`h-7 min-w-[1.75rem] rounded-md px-1 text-xs transition ${g.key === current ? 'bg-lav text-lav-deep' : done ? 'bg-mint-soft text-mint-ink' : 'bg-soft text-mute hover:text-ink'}`}>{q.n}</button>
        )
      }))}
    </div>
  )
}

function ListeningSection({ exam, section, answers, onAnswer, onDone, onExit }) {
  const groups = useMemo(() => section.parts.flatMap((p) => p.groups), [section])
  const player = useRef(createPlayer())
  const [audioKey, setAudioKey] = useState(groups[0].key)
  const [viewKey, setViewKey] = useState(null)
  const [paused, setPaused] = useState(false)
  const [elapsed, setElapsed] = useState(0)

  const startFrom = (gi) => {
    const items = []
    let lastPart = null
    groups.slice(gi).forEach((g) => {
      if (g.part !== lastPart) { items.push({ mark: { part: g.part } }); lastPart = g.part }
      items.push({ mark: { key: g.key } }, ...g.audio)
    })
    player.current.play(items, { onMark: (m) => { if (m.key) { setAudioKey(m.key); setViewKey(null) } } })
      .then((finished) => { if (finished) onDone() })
  }

  useEffect(() => {
    startFrom(0)
    const t = setInterval(() => setElapsed((e) => e + 1), 1000)
    const p = player.current
    return () => { clearInterval(t); p.stop() }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const gi = groups.findIndex((g) => g.key === audioKey)
  const shown = groups.find((g) => g.key === (viewKey || audioKey))
  const part = section.parts.find((p) => p.id === shown.part)

  const togglePause = () => {
    if (paused) { player.current.resume(); setPaused(false) } else { player.current.pause(); setPaused(true) }
  }
  const skip = () => { player.current.stop(); if (gi + 1 < groups.length) { setAudioKey(groups[gi + 1].key); startFrom(gi + 1) } else onDone() }

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_260px]">
      <div className="space-y-4">
        <div className="card flex flex-wrap items-center gap-3 p-3">
          <span className={`grid h-9 w-9 place-items-center rounded-full ${paused ? 'bg-soft' : 'animate-pulse bg-mint-soft text-mint-ink'}`}><Icon name="volume" size={18} /></span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium">{part.name}</p>
            <p className="truncate text-xs text-mute">{part.directions || part.vi}</p>
          </div>
          <span className="font-mono text-sm text-mute">{fmt(elapsed)}</span>
          <button className="btn !py-1.5" onClick={togglePause}>{paused ? '▶ Tiếp tục' : '⏸ Tạm dừng'}</button>
          <button className="btn btn-ghost !py-1.5 text-xs" onClick={skip} title="Dùng khi giọng đọc bị lỗi">Bỏ qua đoạn này →</button>
        </div>
        {viewKey && viewKey !== audioKey && (
          <button className="w-full rounded-xl bg-peach-soft px-3 py-2 text-sm text-peach-ink" onClick={() => setViewKey(null)}>
            Bạn đang xem câu khác. Bài nghe đang ở câu {groups[gi].first}. Bấm để quay lại.
          </button>
        )}
        <div className="card p-4 sm:p-6">
          <GroupView exam={exam} group={shown} answers={answers} onAnswer={onAnswer} />
        </div>
      </div>
      <aside className="space-y-3">
        <div className="card p-3">
          <p className="mb-2 text-xs text-mute">Bảng câu hỏi · {section.name}</p>
          <Palette groups={groups} answers={answers} current={shown.key} onPick={setViewKey} />
        </div>
        <button className="btn btn-ghost w-full text-sm" onClick={() => { if (confirm('Thoát bài thi? Kết quả sẽ không được lưu.')) onExit() }}>Thoát bài thi</button>
      </aside>
    </div>
  )
}

function TimedSection({ exam, section, answers, onAnswer, onDone, onExit }) {
  const groups = useMemo(() => section.parts.flatMap((p) => p.groups), [section])
  const [idx, setIdx] = useState(0)
  const [left, setLeft] = useState(section.minutes * 60)
  const done = useRef(false)

  useEffect(() => {
    const end = Date.now() + section.minutes * 60000
    const t = setInterval(() => {
      const s = Math.round((end - Date.now()) / 1000)
      setLeft(s)
      if (s <= 0 && !done.current) { done.current = true; clearInterval(t); alert('Hết giờ! Bài làm được nộp tự động.'); onDone() }
    }, 1000)
    return () => clearInterval(t)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const g = groups[idx]
  const part = section.parts.find((p) => p.id === g.part)
  const unanswered = groups.flatMap((x) => x.questions).filter((q) => answers[q.n] === undefined || answers[q.n] === '').length
  const submit = () => {
    if (unanswered && !confirm(`Còn ${unanswered} câu chưa làm. Nộp phần ${section.name}?`)) return
    done.current = true
    onDone()
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_260px]">
      <div className="space-y-4">
        <div className="card flex flex-wrap items-center gap-3 p-3">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium">{part.name}</p>
            <p className="truncate text-xs text-mute">{part.vi}</p>
          </div>
          <span className={`rounded-full px-3 py-1 font-mono text-sm ${left < 300 ? 'bg-peach-soft text-peach-ink' : 'bg-soft'}`}>⏱ {fmt(left)}</span>
        </div>
        <div className="card p-4 sm:p-6">
          <GroupView exam={exam} group={g} answers={answers} onAnswer={onAnswer} />
        </div>
        <div className="flex justify-between">
          <button className="btn" disabled={idx === 0} onClick={() => setIdx(idx - 1)}>← Trước</button>
          {idx < groups.length - 1
            ? <button className="btn btn-primary" onClick={() => setIdx(idx + 1)}>Tiếp →</button>
            : <button className="btn btn-primary" onClick={submit}>Nộp phần {section.name}</button>}
        </div>
      </div>
      <aside className="space-y-3">
        <div className="card p-3">
          <p className="mb-2 text-xs text-mute">Bảng câu hỏi · còn {unanswered} câu chưa làm</p>
          <Palette groups={groups} answers={answers} current={g.key} onPick={(k) => setIdx(groups.findIndex((x) => x.key === k))} />
        </div>
        <button className="btn w-full" onClick={submit}>Nộp phần này</button>
        <button className="btn btn-ghost w-full text-sm" onClick={() => { if (confirm('Thoát bài thi? Kết quả sẽ không được lưu.')) onExit() }}>Thoát bài thi</button>
      </aside>
    </div>
  )
}

/* =================== LUYỆN TỪNG PHẦN / CÂU SAI =================== */
export function PracticeRunner({ exam, partId, onlyNs, onExit }) {
  const groups = useMemo(() => {
    const all = allGroups(exam)
    if (onlyNs) return all.filter((g) => g.questions.some((q) => onlyNs.includes(q.n)))
    return all.filter((g) => g.part === partId)
  }, [exam, partId, onlyNs])
  const part = exam.sections.flatMap((s) => s.parts).find((p) => p.id === (groups[0]?.part))
  const [idx, setIdx] = useState(0)
  const [answers, setAnswers] = useState({})
  const [revealed, setRevealed] = useState({})
  const [stats, setStats] = useState({ ok: 0, total: 0 })
  const player = useRef(createPlayer())
  const [playing, setPlaying] = useState(false)
  const [rate, setRate] = useState(1)
  const interacted = useRef(false)

  const g = groups[idx]
  const play = () => {
    if (!g?.audio) return
    interacted.current = true
    player.current.state.rate = rate
    setPlaying(true)
    player.current.play(g.audio).then(() => setPlaying(false))
  }
  useEffect(() => {
    if (g?.audio && interacted.current) play()
    const p = player.current
    return () => p.stop()
  }, [idx]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!groups.length) return <div className="card p-8 text-center"><p>Không có câu nào để luyện.</p><button className="btn mt-4" onClick={onExit}>Quay lại</button></div>

  if (idx >= groups.length) {
    return (
      <div className="card mx-auto max-w-lg p-8 text-center">
        <p className="text-5xl">{stats.ok / Math.max(1, stats.total) >= 0.8 ? '🎉' : '💪'}</p>
        <p className="mt-3 font-display text-2xl font-semibold">Xong {onlyNs ? 'phần luyện câu sai' : part?.name}</p>
        <p className="mt-1 text-mute">Đúng {stats.ok}/{stats.total} câu ({Math.round((stats.ok / Math.max(1, stats.total)) * 100)}%)</p>
        <div className="mt-6 flex justify-center gap-2">
          <button className="btn" onClick={() => { setIdx(0); setAnswers({}); setRevealed({}); setStats({ ok: 0, total: 0 }) }}>Làm lại</button>
          <button className="btn btn-primary" onClick={onExit}>Về trang luyện thi</button>
        </div>
      </div>
    )
  }

  const isRev = revealed[g.key]
  const check = () => {
    const res = g.questions.map((q) => [q.n, !!isCorrect(q, answers[q.n])])
    if (!exam.mix) recordMany(exam.id, res)
    setStats((s) => ({ ok: s.ok + res.filter((r) => r[1]).length, total: s.total + res.length }))
    setRevealed((r) => ({ ...r, [g.key]: true }))
  }
  const gPart = exam.sections.flatMap((s) => s.parts).find((p) => p.id === g.part)

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="flex items-center gap-3">
        <button className="btn btn-ghost" onClick={onExit}>← Thoát</button>
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-soft">
          <div className="h-full rounded-full bg-mint transition-all" style={{ width: `${(idx / groups.length) * 100}%` }} />
        </div>
        <span className="text-sm text-mute">{idx + 1}/{groups.length}</span>
      </div>
      <div className="card p-3">
        <p className="text-sm font-medium">{gPart.name} · {gPart.short}</p>
        <p className="text-xs text-mute">{gPart.vi}</p>
      </div>

      {g.audio && (
        <div className="card flex flex-wrap items-center gap-2 p-3">
          <button className="btn btn-primary" onClick={play}><Icon name="play" size={16} /> {playing ? 'Phát lại' : 'Nghe'}</button>
          {playing && <button className="btn" onClick={() => { player.current.stop(); setPlaying(false) }}>⏹ Dừng</button>}
          <label className="ml-auto flex items-center gap-2 text-sm text-mute">Tốc độ
            <select className="field !w-auto !py-1" value={rate} onChange={(e) => { setRate(+e.target.value); player.current.state.rate = +e.target.value }}>
              <option value={0.75}>0.75×</option><option value={0.9}>0.9×</option><option value={1}>1×</option><option value={1.15}>1.15×</option>
            </select>
          </label>
        </div>
      )}

      <div className="card p-4 sm:p-6">
        <GroupView exam={exam} group={g} answers={answers} reveal={isRev}
          onAnswer={(n, v) => setAnswers((a) => ({ ...a, [n]: v }))}
          onSelfGrade={(n, v) => setAnswers((a) => ({ ...a, [n]: v }))} />
      </div>

      <div className="flex justify-between">
        <button className="btn" disabled={idx === 0} onClick={() => setIdx(idx - 1)}>← Trước</button>
        {!isRev
          ? <button className="btn btn-primary" onClick={check}>Kiểm tra</button>
          : <button className="btn btn-primary" onClick={() => setIdx(idx + 1)}>{idx === groups.length - 1 ? 'Hoàn thành' : 'Tiếp →'}</button>}
      </div>
    </div>
  )
}

import { useEffect, useMemo, useRef, useState } from 'react'
import Icon from '../components/Icon'
import Scene from './Scene'
import { createPlayer } from './audio'
import { saveSw } from './examStore'

const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.max(0, s % 60)).padStart(2, '0')}`

function beep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    const o = ctx.createOscillator(), g = ctx.createGain()
    o.frequency.value = 880; o.connect(g); g.connect(ctx.destination)
    g.gain.setValueAtTime(0.15, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4)
    o.start(); o.stop(ctx.currentTime + 0.4)
  } catch { /* */ }
}

function Countdown({ seconds, onEnd, label, tone = 'lav' }) {
  const [left, setLeft] = useState(seconds)
  const ended = useRef(false)
  useEffect(() => {
    const end = Date.now() + seconds * 1000
    const t = setInterval(() => {
      const s = Math.ceil((end - Date.now()) / 1000)
      setLeft(s)
      if (s <= 0 && !ended.current) { ended.current = true; clearInterval(t); onEnd?.() }
    }, 200)
    return () => clearInterval(t)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="flex items-center gap-3">
      <span className={`rounded-full px-3 py-1 text-sm ${tone === 'peach' ? 'bg-peach-soft text-peach-ink' : 'bg-lav-soft text-lav-ink'}`}>{label}</span>
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-soft">
        <div className={`h-full rounded-full transition-all ${tone === 'peach' ? 'bg-peach' : 'bg-lav'}`} style={{ width: `${(Math.max(0, left) / seconds) * 100}%` }} />
      </div>
      <span className="font-mono text-lg">{fmt(Math.max(0, left))}</span>
    </div>
  )
}

/* ---------------- Ghi âm + nhận dạng giọng nói ---------------- */
function useRecorder() {
  const stream = useRef(null)
  const rec = useRef(null)
  const sr = useRef(null)
  const chunks = useRef([])
  const text = useRef('')
  const active = useRef(false)

  const init = async () => {
    if (!stream.current) stream.current = await navigator.mediaDevices.getUserMedia({ audio: true })
  }
  const start = () => {
    chunks.current = []; text.current = ''; active.current = true
    if (stream.current && window.MediaRecorder) {
      rec.current = new MediaRecorder(stream.current)
      rec.current.ondataavailable = (e) => e.data.size && chunks.current.push(e.data)
      rec.current.start()
    }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (SR) {
      const r = new SR()
      r.lang = 'en-US'; r.continuous = true; r.interimResults = false
      r.onresult = (e) => {
        for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) text.current += e.results[i][0].transcript + ' '
      }
      r.onend = () => { if (active.current) { try { r.start() } catch { /* */ } } }
      r.onerror = () => {}
      try { r.start() } catch { /* */ }
      sr.current = r
    }
  }
  const stop = () => new Promise((resolve) => {
    active.current = false
    try { sr.current?.stop() } catch { /* */ }
    const finish = () => setTimeout(() => resolve({
      url: chunks.current.length ? URL.createObjectURL(new Blob(chunks.current, { type: rec.current?.mimeType || 'audio/webm' })) : '',
      transcript: text.current.trim(),
    }), 600)
    if (rec.current && rec.current.state !== 'inactive') { rec.current.onstop = finish; rec.current.stop() } else finish()
  })
  const release = () => stream.current?.getTracks().forEach((t) => t.stop())
  return { init, start, stop, release }
}

function readAccuracy(target, said) {
  const norm = (s) => s.toLowerCase().replace(/[^a-z0-9' ]/g, ' ').split(/\s+/).filter(Boolean)
  const t = norm(target), s = new Set(norm(said))
  if (!t.length) return 0
  return Math.round((t.filter((w) => s.has(w)).length / t.length) * 100)
}

/* =================== SPEAKING =================== */
export function SpeakingRunner({ exam, onExit }) {
  const items = useMemo(() => exam.speaking.flatMap((t) => t.items.map((it, k) => ({ ...it, task: t, first: k === 0 }))), [exam])
  const [i, setI] = useState(-1)
  const [phase, setPhase] = useState('idle') // idle | read | listen | prep | speak | saving | review
  const [results, setResults] = useState({})
  const [err, setErr] = useState('')
  const player = useRef(createPlayer())
  const recorder = useRecorder()
  const it = items[i]

  const begin = async () => {
    try { await recorder.init() } catch { setErr('Không mở được micro. Bạn vẫn có thể luyện nhưng sẽ không ghi âm được.') }
    go(0)
  }
  const go = (k) => {
    if (k >= items.length) { recorder.release(); setPhase('review'); return }
    setI(k)
    const x = items[k]
    if (x.first && x.task.info) setPhase('read')
    else setPhase('listen')
  }

  // Phát phần nghe (ngữ cảnh / câu hỏi) rồi chuyển sang chuẩn bị
  useEffect(() => {
    if (phase !== 'listen' || !it) return
    const say = []
    const NARR = { accent: 'us', gender: 'W' }
    if (it.first && it.task.context) say.push({ say: it.task.context, ...NARR }, { pause: 1 })
    if (it.first && it.task.caller) say.push({ say: it.task.caller, accent: 'gb', gender: 'M' }, { pause: 1 })
    if (it.ask) {
      const voice = it.task.caller ? { accent: 'gb', gender: 'M' } : { accent: 'us', gender: 'M' }
      say.push({ say: it.ask, ...voice })
      if (it.repeat) say.push({ pause: 1 }, { say: it.ask, ...voice })
    }
    if (!say.length) { setPhase('prep'); return }
    player.current.play(say).then((ok) => { if (ok) setPhase('prep') })
    const p = player.current
    return () => p.stop()
  }, [phase, i]) // eslint-disable-line react-hooks/exhaustive-deps

  const startSpeak = () => { beep(); recorder.start(); setPhase('speak') }
  const endSpeak = async () => {
    setPhase('saving')
    const r = await recorder.stop()
    setResults((x) => ({ ...x, [it.n]: { ...r, score: x[it.n]?.score } }))
    go(i + 1)
  }

  if (phase === 'review') return <SpeakingReview exam={exam} items={items} results={results} setResults={setResults} onExit={onExit} />

  if (phase === 'idle') {
    return (
      <div className="card mx-auto max-w-2xl p-6 sm:p-8">
        <p className="text-xs uppercase tracking-widest text-mute">{exam.title}</p>
        <h2 className="mt-1 font-display text-2xl font-semibold">Speaking · 11 câu · khoảng 20 phút</h2>
        <ul className="mt-4 space-y-2 text-sm">
          {exam.speaking.map((t) => <li key={t.id} className="rounded-xl bg-soft/60 px-3 py-2"><b>{t.name}</b><br /><span className="text-mute">{t.vi}</span></li>)}
        </ul>
        <p className="mt-4 rounded-xl bg-lav-soft px-3 py-2 text-sm text-lav-ink">🎙️ Web sẽ xin quyền dùng micro để ghi âm câu trả lời. Sau khi thi xong, bạn nghe lại bài nói, xem bài mẫu và tự chấm theo tiêu chí.</p>
        {err && <p className="mt-2 text-sm text-peach-ink">{err}</p>}
        <div className="mt-6 flex gap-2"><button className="btn btn-primary" onClick={begin}>Bắt đầu</button><button className="btn btn-ghost" onClick={onExit}>Thoát</button></div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="card p-3">
        <p className="text-sm font-medium">{it.task.name}</p>
        <p className="text-xs text-mute">{it.task.vi}</p>
      </div>
      <div className="card space-y-4 p-5 sm:p-7">
        <p className="font-display text-lg font-semibold text-lav-ink">Question {it.n}</p>
        {it.task.context && <p className="rounded-xl bg-soft/70 px-3 py-2 text-sm">{it.task.context}</p>}
        {it.task.info && (
          <div className="rounded-xl border border-line p-4">
            <p className="mb-2 text-center font-medium">{it.task.info.title}</p>
            {it.task.info.lines.map((l, k) => <p key={k} className="font-mono text-sm">{l}</p>)}
          </div>
        )}
        {it.text && <p className="text-lg leading-relaxed">{it.text}</p>}
        {it.scene && <div className="mx-auto max-w-lg"><Scene name={it.scene} /></div>}
        {it.ask && it.task.id === 'S5' && <p className="text-lg">{it.ask}</p>}
        {it.ask && it.task.id !== 'S5' && phase !== 'listen' && <p className="text-sm text-mute">Câu hỏi (chỉ nghe trong đề thật): {it.ask}</p>}

        {phase === 'read' && <Countdown key={'r' + i} seconds={45} label="Đọc thông tin" onEnd={() => setPhase('listen')} />}
        {phase === 'listen' && <p className="flex items-center gap-2 text-sm text-mint-ink"><Icon name="volume" /> Đang đọc câu hỏi… hãy nghe kỹ</p>}
        {phase === 'prep' && <Countdown key={'p' + i} seconds={it.prep} label="Chuẩn bị" onEnd={startSpeak} />}
        {phase === 'speak' && (
          <>
            <Countdown key={'s' + i} seconds={it.time} label="● Đang ghi âm – nói đi!" tone="peach" onEnd={endSpeak} />
            <button className="btn btn-ghost text-sm" onClick={endSpeak}>Nói xong sớm →</button>
          </>
        )}
        {phase === 'saving' && <p className="text-sm text-mute">Đang lưu bài nói…</p>}
      </div>
      <p className="text-center text-xs text-mute">Câu {i + 1}/{items.length}</p>
    </div>
  )
}

function SpeakingReview({ exam, items, results, setResults, onExit }) {
  const [saved, setSaved] = useState(false)
  const raw = items.reduce((s, it) => s + (results[it.n]?.score || 0), 0)
  const max = items.reduce((s, it) => s + it.task.max, 0)
  const scaled = Math.round((raw / max) * 200 / 10) * 10
  const graded = items.every((it) => results[it.n]?.score !== undefined)
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="card p-6 text-center">
        <p className="text-xs uppercase tracking-widest text-mute">Speaking · tự chấm</p>
        <p className="mt-2 font-display text-5xl font-semibold">{scaled}<span className="text-2xl text-mute">/200</span></p>
        <p className="mt-1 text-sm text-mute">Ước lượng từ điểm tự chấm ({raw}/{max}). Chấm từng câu bên dưới theo bài mẫu và tiêu chí.</p>
        {graded && !saved && <button className="btn btn-primary mt-4" onClick={() => { saveSw({ skill: 'speaking', examId: exam.id, score: scaled }); setSaved(true) }}>Lưu kết quả</button>}
        {saved && <p className="mt-3 text-sm text-mint-ink">Đã lưu ✓</p>}
      </div>
      {items.map((it) => {
        const r = results[it.n] || {}
        return (
          <div key={it.n} className="card space-y-3 p-5">
            <p className="font-medium">Question {it.n} <span className="text-sm font-normal text-mute">· {it.task.name}</span></p>
            {(it.ask || it.text) && <p className="text-sm text-mute">{it.ask || it.text}</p>}
            {r.url ? <audio controls src={r.url} className="w-full" /> : <p className="text-sm text-mute">(Không có bản ghi âm)</p>}
            <p className="text-sm"><b>Máy nghe được:</b> {r.transcript || <span className="text-mute">không nhận dạng được (cần Chrome/Edge và mạng)</span>}</p>
            {it.text && r.transcript && <p className="text-sm"><b>Độ khớp khi đọc:</b> {readAccuracy(it.text, r.transcript)}% số từ được máy nhận ra</p>}
            {(it.sample || it.tips) && (
              <div className="rounded-xl bg-soft/70 px-3 py-2 text-sm">
                {it.tips && <p><b className="text-lav-ink">Mẹo:</b> {it.tips}</p>}
                {it.sample && <p className="mt-1"><b className="text-mint-ink">Bài mẫu:</b> {it.sample}</p>}
              </div>
            )}
            <div className="flex flex-wrap items-center gap-1.5 text-sm">
              <span className="mr-1 text-mute">Tự chấm (0–{it.task.max}):</span>
              {Array.from({ length: it.task.max + 1 }).map((_, k) => (
                <button key={k} onClick={() => setResults((x) => ({ ...x, [it.n]: { ...x[it.n], score: k } }))}
                  className={`h-8 w-8 rounded-full ${r.score === k ? 'bg-lav text-lav-deep' : 'bg-soft'}`}>{k}</button>
              ))}
            </div>
          </div>
        )
      })}
      <RubricSpeaking />
      <div className="flex justify-center pb-6"><button className="btn btn-primary" onClick={onExit}>Về trang luyện thi</button></div>
    </div>
  )
}

function RubricSpeaking() {
  return (
    <details className="card p-4 text-sm">
      <summary className="cursor-pointer font-medium">Tiêu chí tự chấm (tóm tắt)</summary>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-mute">
        <li><b>3 điểm</b> (câu 1–10): trả lời đủ ý, rõ ràng, phát âm dễ hiểu, ít lỗi ngữ pháp, nói tự nhiên.</li>
        <li><b>2 điểm</b>: trả lời được nhưng còn ngập ngừng, lỗi phát âm/ngữ pháp làm người nghe phải cố gắng.</li>
        <li><b>1 điểm</b>: chỉ trả lời được một phần, khó hiểu.</li>
        <li><b>0 điểm</b>: không trả lời hoặc không liên quan.</li>
        <li><b>Câu 11 (0–5)</b>: 5 = quan điểm rõ, 2 lý do + ví dụ, mạch lạc; 3 = có quan điểm nhưng lý do mỏng; 1 = rời rạc.</li>
      </ul>
    </details>
  )
}

/* =================== WRITING =================== */
export function WritingRunner({ exam, onExit }) {
  const [step, setStep] = useState(-1) // -1 intro, 0..n-1 pages, n review
  const [ans, setAns] = useState({})
  const [scores, setScores] = useState({})
  const [checks, setChecks] = useState({})
  const [saved, setSaved] = useState(false)
  // trang: W1 (5 câu 1 trang), 6, 7, 8
  const pages = useMemo(() => [
    { task: exam.writing[0], items: exam.writing[0].items, minutes: exam.writing[0].minutes },
    ...exam.writing.slice(1).flatMap((t) => t.items.map((it) => ({ task: t, items: [it], minutes: t.minutes }))),
  ], [exam])
  const allItems = exam.writing.flatMap((t) => t.items.map((it) => ({ ...it, task: t })))

  if (step === -1) {
    return (
      <div className="card mx-auto max-w-2xl p-6 sm:p-8">
        <p className="text-xs uppercase tracking-widest text-mute">{exam.title}</p>
        <h2 className="mt-1 font-display text-2xl font-semibold">Writing · 8 câu · khoảng 60 phút</h2>
        <ul className="mt-4 space-y-2 text-sm">
          {exam.writing.map((t) => <li key={t.id} className="rounded-xl bg-soft/60 px-3 py-2"><b>{t.name}</b><br /><span className="text-mute">{t.vi}</span></li>)}
        </ul>
        <div className="mt-6 flex gap-2"><button className="btn btn-primary" onClick={() => setStep(0)}>Bắt đầu</button><button className="btn btn-ghost" onClick={onExit}>Thoát</button></div>
      </div>
    )
  }

  if (step >= pages.length) {
    const raw = allItems.reduce((s, it) => s + (scores[it.n] || 0), 0)
    const max = allItems.reduce((s, it) => s + it.task.max, 0)
    const scaled = Math.round((raw / max) * 200 / 10) * 10
    return (
      <div className="mx-auto max-w-3xl space-y-4">
        <div className="card p-6 text-center">
          <p className="text-xs uppercase tracking-widest text-mute">Writing · tự chấm</p>
          <p className="mt-2 font-display text-5xl font-semibold">{scaled}<span className="text-2xl text-mute">/200</span></p>
          <p className="mt-1 text-sm text-mute">Ước lượng từ điểm tự chấm ({raw}/{max}).</p>
          {!saved && <button className="btn btn-primary mt-4" onClick={() => { saveSw({ skill: 'writing', examId: exam.id, score: scaled }); setSaved(true) }}>Lưu kết quả</button>}
          {saved && <p className="mt-3 text-sm text-mint-ink">Đã lưu ✓</p>}
        </div>
        {allItems.map((it) => {
          const text = ans[it.n] || ''
          const words = text.trim() ? text.trim().split(/\s+/).length : 0
          const auto = it.words ? it.words.map((w) => ({ w, ok: new RegExp(`\\b${w.slice(0, Math.max(3, w.length - 2))}`, 'i').test(text) })) : null
          const suggested = auto ? (auto.every((x) => x.ok) && /[.!?]$/.test(text.trim()) ? 3 : auto.some((x) => x.ok) ? 1 : 0) : undefined
          return (
            <div key={it.n} className="card space-y-3 p-5">
              <p className="font-medium">Question {it.n} <span className="text-sm font-normal text-mute">· {it.task.name}</span></p>
              {it.scene && <div className="max-w-xs"><Scene name={it.scene} /></div>}
              <div className="whitespace-pre-wrap rounded-xl border border-line p-3 text-sm">{text || <span className="text-mute">(bỏ trống)</span>}</div>
              <p className="text-xs text-mute">{words} từ</p>
              {auto && <p className="text-sm">Từ bắt buộc: {auto.map((x) => <span key={x.w} className={`chip mr-1 ${x.ok ? 'bg-mint-soft text-mint-ink' : 'bg-peach-soft text-peach-ink'}`}>{x.ok ? '✓' : '✗'} {x.w}</span>)}</p>}
              {it.checklist && (
                <div className="space-y-1 text-sm">
                  {it.checklist.map((c, k) => (
                    <label key={k} className="flex items-center gap-2">
                      <input type="checkbox" checked={!!checks[`${it.n}-${k}`]} onChange={(e) => setChecks((x) => ({ ...x, [`${it.n}-${k}`]: e.target.checked }))} /> {c}
                    </label>
                  ))}
                </div>
              )}
              <div className="whitespace-pre-wrap rounded-xl bg-soft/70 px-3 py-2 text-sm"><b className="text-mint-ink">Bài mẫu:</b>{'\n'}{it.sample}</div>
              <div className="flex flex-wrap items-center gap-1.5 text-sm">
                <span className="mr-1 text-mute">Tự chấm (0–{it.task.max}){suggested !== undefined ? ` · máy gợi ý ${suggested}` : ''}:</span>
                {Array.from({ length: it.task.max + 1 }).map((_, k) => (
                  <button key={k} onClick={() => setScores((x) => ({ ...x, [it.n]: k }))}
                    className={`h-8 w-8 rounded-full ${scores[it.n] === k ? 'bg-lav text-lav-deep' : 'bg-soft'}`}>{k}</button>
                ))}
              </div>
            </div>
          )
        })}
        <div className="flex justify-center pb-6"><button className="btn btn-primary" onClick={onExit}>Về trang luyện thi</button></div>
      </div>
    )
  }

  const pg = pages[step]
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="card space-y-2 p-3">
        <p className="text-sm font-medium">{pg.task.name}</p>
        <p className="text-xs text-mute">{pg.task.vi}</p>
        <Countdown key={step} seconds={pg.minutes * 60} label="Thời gian" onEnd={() => { alert('Hết giờ phần này!'); setStep(step + 1) }} />
      </div>
      {pg.items.map((it) => {
        const text = ans[it.n] || ''
        const words = text.trim() ? text.trim().split(/\s+/).length : 0
        return (
          <div key={it.n} className="card space-y-3 p-5">
            <p className="font-display font-semibold text-lav-ink">Question {it.n}</p>
            {it.scene && (
              <div className="grid gap-3 sm:grid-cols-[220px_1fr]">
                <Scene name={it.scene} />
                <div>
                  <p className="text-sm text-mute">Dùng 2 từ:</p>
                  <p className="font-display text-xl font-semibold">{it.words.join(' / ')}</p>
                  <input className="field mt-2" value={text} onChange={(e) => setAns((a) => ({ ...a, [it.n]: e.target.value }))} placeholder="Viết 1 câu…" spellCheck={false} />
                </div>
              </div>
            )}
            {it.email && (
              <>
                <div className="rounded-xl border border-line p-3 text-sm">
                  <p><b>From:</b> {it.email.from}</p><p><b>To:</b> {it.email.to}</p><p><b>Subject:</b> {it.email.subject}</p>
                  <p className="mt-2 whitespace-pre-wrap">{it.email.body}</p>
                </div>
                <p className="rounded-xl bg-lav-soft px-3 py-2 text-sm text-lav-ink"><b>Directions:</b> {it.directions}</p>
              </>
            )}
            {it.ask && <p className="rounded-xl bg-lav-soft px-3 py-2 text-sm text-lav-ink">{it.ask}</p>}
            {!it.scene && (
              <>
                <textarea className="field min-h-[220px] leading-relaxed" value={text} spellCheck={false}
                  onChange={(e) => setAns((a) => ({ ...a, [it.n]: e.target.value }))} placeholder="Viết câu trả lời của bạn…" />
                <p className="text-right text-xs text-mute">{words} từ{it.n === 8 ? ' · nên ≥ 300 từ' : ''}</p>
              </>
            )}
          </div>
        )
      })}
      <div className="flex justify-end"><button className="btn btn-primary" onClick={() => setStep(step + 1)}>{step === pages.length - 1 ? 'Nộp bài' : 'Tiếp →'}</button></div>
    </div>
  )
}

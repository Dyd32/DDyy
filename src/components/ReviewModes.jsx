import { useEffect, useRef, useState } from 'react'
import Icon from './Icon'
import HanziPad from './HanziPad'
import { playWord, listen, canListen } from '../lib/speech'
import { diff, normalizeEn, pinyinPlain, toneOptions, toPinyin } from '../lib/text'

export const GRADES = [
  { q: 0, label: 'Quên', cls: 'bg-peach-soft text-peach-ink' },
  { q: 3, label: 'Khó', cls: 'bg-soft text-ink' },
  { q: 4, label: 'Được', cls: 'bg-mint-soft text-mint-ink' },
  { q: 5, label: 'Dễ', cls: 'bg-lav-soft text-lav-ink' },
]

export function GradeBar({ suggested, onGrade }) {
  useEffect(() => {
    const on = (e) => {
      if (e.target.tagName === 'INPUT') return
      const g = GRADES[+e.key - 1]
      if (g) onGrade(g.q)
    }
    addEventListener('keydown', on)
    return () => removeEventListener('keydown', on)
  }, [onGrade])
  return (
    <div className="mt-6 grid grid-cols-4 gap-2">
      {GRADES.map((g, i) => (
        <button key={g.q} onClick={() => onGrade(g.q)}
          className={`rounded-2xl px-2 py-3 text-sm font-medium transition hover:-translate-y-0.5 ${g.cls} ${suggested === g.q ? 'ring-2 ring-lav' : ''}`}>
          {g.label}<span className="ml-1 hidden text-xs opacity-60 sm:inline">{i + 1}</span>
        </button>
      ))}
    </div>
  )
}

const Word = ({ card, big }) => (
  <span className={card.lang === 'zh' ? `han ${big ? 'text-6xl' : 'text-4xl'}` : `font-display font-semibold ${big ? 'text-5xl' : 'text-3xl'}`}>
    {card.word}
  </span>
)

function SpeakBtn({ card, slow }) {
  return (
    <button className="btn" onClick={() => playWord(card, slow ? 0.6 : 0.9)}>
      <Icon name="volume" size={16} /> {slow ? 'Chậm' : 'Nghe'}
    </button>
  )
}

/* ---------- 1. Nghĩa: lật thẻ ---------- */
export function MeaningMode({ card, onGrade }) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = (e) => { if (e.code === 'Space' && !show) { e.preventDefault(); setShow(true) } }
    addEventListener('keydown', on)
    return () => removeEventListener('keydown', on)
  }, [show])
  return (
    <div className="text-center">
      <Word card={card} big />
      <div className="mt-3 flex justify-center"><SpeakBtn card={card} /></div>
      {!show ? (
        <button className="btn btn-primary mt-8" onClick={() => setShow(true)}>Lật thẻ <span className="text-xs opacity-60">Space</span></button>
      ) : (
        <div className="pop mt-6">
          <p className="text-mint-ink">{card.reading}</p>
          <p className="mt-1 text-2xl">{card.meaning || '—'}</p>
          {card.example && <p className={`mt-3 text-sm italic text-mute ${card.lang === 'zh' ? 'han' : ''}`}>“{card.example}”</p>}
          <GradeBar onGrade={onGrade} />
        </div>
      )}
    </div>
  )
}

/* ---------- 2. Viết chữ Hán ---------- */
export function WritingMode({ card, review, onGrade }) {
  const chars = [...card.word]
  const [stage, setStage] = useState(review.reps === 0 ? 'trace' : 'recall')
  const [idx, setIdx] = useState(0)
  const [results, setResults] = useState([])
  const done = results.length === chars.length

  const onDone = (r) => {
    setResults((prev) => [...prev, r])
    setTimeout(() => setIdx((i) => Math.min(i + 1, chars.length - 1)), 700)
  }
  const reset = (s) => { setStage(s); setIdx(0); setResults([]) }

  const totalMistakes = results.reduce((n, r) => n + r.mistakes, 0)
  const avg = totalMistakes / chars.length
  let suggested = avg === 0 ? 5 : avg <= 2 ? 4 : avg <= 4 ? 3 : 0
  if (results.some((r) => r.hinted) && stage === 'recall') suggested = Math.min(suggested, 3)
  if (stage === 'trace') suggested = Math.min(suggested, 4)

  return (
    <div className="text-center">
      <p className="text-2xl">{card.meaning}</p>
      <p className="mt-1 text-mint-ink">{card.reading}</p>
      <div className="mt-2 flex justify-center"><SpeakBtn card={card} /></div>

      <div className="mx-auto mt-4 inline-flex rounded-full bg-soft p-1 text-sm">
        {[['watch', 'Xem'], ['trace', 'Tô theo'], ['recall', 'Viết nhớ']].map(([k, l]) => (
          <button key={k} onClick={() => reset(k)}
            className={`rounded-full px-4 py-1.5 transition ${stage === k ? 'bg-card font-medium shadow-sm' : 'text-mute'}`}>{l}</button>
        ))}
      </div>

      {chars.length > 1 && (
        <div className="mt-3 flex justify-center gap-2">
          {chars.map((c, i) => (
            <span key={i} className={`han grid h-10 w-10 place-items-center rounded-xl text-xl ${i === idx ? 'bg-lav-soft text-lav-ink' : results[i] ? 'bg-mint-soft text-mint-ink' : 'bg-soft text-mute'}`}>
              {results[i] || stage !== 'recall' ? c : '?'}
            </span>
          ))}
        </div>
      )}

      <div className="mt-4">
        <HanziPad key={stage + idx} char={chars[idx]} mode={stage} size={Math.min(300, window.innerWidth - 80)}
          onDone={stage === 'watch' ? undefined : onDone} />
      </div>

      {stage === 'watch' && (
        <button className="btn btn-primary mt-4" onClick={() => reset('trace')}>Đã xem, tập tô →</button>
      )}
      {done && stage !== 'watch' && (
        <div className="pop">
          <p className="mt-4 text-sm text-mute">
            Sai {totalMistakes} nét{results.some((r) => r.hinted) ? ' · có dùng gợi ý' : ''}
          </p>
          <GradeBar suggested={suggested} onGrade={onGrade} />
        </div>
      )}
    </div>
  )
}

/* ---------- 3. Nghe – gõ chính tả (tiếng Anh) ---------- */
export function SpellingMode({ card, onGrade }) {
  const [value, setValue] = useState('')
  const [result, setResult] = useState(null)
  const [shake, setShake] = useState(false)
  const [error, setError] = useState('')
  const input = useRef()

  useEffect(() => { playWord(card); input.current?.focus() }, [card])

  const check = (e) => {
    e.preventDefault()
    if (!value.trim()) { setError('Gõ từ bạn nghe được trước đã'); return }
    const r = diff(normalizeEn(value), normalizeEn(card.word))
    setResult(r)
    if (r.distance > 0) { setShake(true); setTimeout(() => setShake(false), 350) }
  }
  const suggested = !result ? undefined : result.distance === 0 ? 5 : result.distance === 1 ? 3 : 0

  return (
    <div className="text-center">
      <p className="text-sm text-mute">Nghe và gõ lại từ</p>
      <div className="mt-3 flex justify-center gap-2"><SpeakBtn card={card} /><SpeakBtn card={card} slow /></div>
      <p className="mt-3 text-mute">Gợi ý: {card.meaning} {card.reading && <span className="text-mint-ink">· {card.reading}</span>}</p>

      <form onSubmit={check} className={`mx-auto mt-5 flex max-w-sm gap-2 ${shake ? 'shake' : ''}`}>
        <input ref={input} className="field text-center text-lg" value={value} disabled={!!result}
          onChange={(e) => { setValue(e.target.value); setError('') }} placeholder="gõ ở đây…" autoComplete="off" spellCheck="false" />
        {!result && <button className="btn btn-primary">Kiểm tra</button>}
      </form>
      {error && <p className="mt-2 text-sm text-peach-ink">{error}</p>}

      {result && (
        <div className="pop mt-5">
          <p className="font-display text-4xl font-semibold tracking-wide">
            {result.ops.map((o, i) => (
              <span key={i} className={
                o.type === 'ok' ? 'text-mint-ink'
                  : o.type === 'extra' ? 'text-peach-ink line-through opacity-70'
                    : 'rounded bg-peach-soft text-peach-ink underline decoration-2'}>{o.ch}</span>
            ))}
          </p>
          <p className="mt-2 text-sm text-mute">
            {result.distance === 0 ? 'Chuẩn luôn! 🎉' : `Bạn gõ: “${value}” · sai ${result.distance} ký tự (chữ tô cam là chỗ cần nhớ)`}
          </p>
          {card.example && <p className="mt-2 text-sm italic text-mute">“{card.example}”</p>}
          <GradeBar suggested={suggested} onGrade={onGrade} />
        </div>
      )}
    </div>
  )
}

/* ---------- 4. Thanh điệu (tiếng Trung) ---------- */
export function ToneMode({ card, onGrade }) {
  const [quiz] = useState(() => toneOptions(card.word))
  const [picked, setPicked] = useState(null)
  useEffect(() => { playWord(card) }, [card])
  const ok = picked === quiz.correct
  return (
    <div className="text-center">
      <Word card={card} big />
      <p className="mt-2 text-sm text-mute">{card.meaning}</p>
      <div className="mt-3 flex justify-center gap-2"><SpeakBtn card={card} /><SpeakBtn card={card} slow /></div>
      <p className="mt-5 text-sm text-mute">Chọn pinyin có thanh điệu đúng</p>
      <div className="mx-auto mt-3 grid max-w-md grid-cols-2 gap-2">
        {quiz.options.map((o) => {
          const state = !picked ? '' : o === quiz.correct ? 'bg-mint-soft text-mint-ink' : o === picked ? 'bg-peach-soft text-peach-ink' : 'opacity-50'
          return (
            <button key={o} disabled={!!picked} onClick={() => setPicked(o)}
              className={`rounded-2xl border border-line bg-card px-3 py-3 text-lg transition hover:border-lav ${state}`}>{o}</button>
          )
        })}
      </div>
      {picked && (
        <div className="pop">
          <p className="mt-4 text-sm text-mute">{ok ? 'Đúng rồi!' : `Đáp án: ${quiz.correct}`}</p>
          <GradeBar suggested={ok ? 4 : 0} onGrade={onGrade} />
        </div>
      )}
    </div>
  )
}

/* ---------- 5. Nói: máy nghe và kiểm tra ---------- */
export function SpeakingMode({ card, onGrade }) {
  const [state, setState] = useState('idle') // idle | listening | done
  const [heard, setHeard] = useState([])
  const [verdict, setVerdict] = useState(null)
  const [error, setError] = useState('')
  const supported = canListen()

  const start = async () => {
    setError(''); setState('listening')
    try {
      const alts = await listen(card.lang)
      setHeard(alts)
      setVerdict(judge(card, alts))
      setState('done')
    } catch (e) {
      setError(e.message); setState('idle')
    }
  }

  return (
    <div className="text-center">
      <Word card={card} big />
      <p className="mt-1 text-mint-ink">{card.reading}</p>
      <p className="text-sm text-mute">{card.meaning}</p>
      <div className="mt-3 flex justify-center"><SpeakBtn card={card} /></div>

      {!supported ? (
        <div className="mt-6">
          <p className="text-sm text-peach-ink">Trình duyệt này chưa hỗ trợ nhận dạng giọng nói. Hãy mở bằng Chrome hoặc Edge. Tạm thời bạn tự chấm nhé:</p>
          <GradeBar onGrade={onGrade} />
        </div>
      ) : (
        <>
          <button onClick={start} disabled={state === 'listening'}
            className={`mx-auto mt-6 grid h-20 w-20 place-items-center rounded-full transition ${state === 'listening' ? 'animate-pulse bg-peach text-[#4a1b0c]' : 'bg-lav text-lav-deep hover:scale-105'}`}
            aria-label="Bấm rồi nói">
            <Icon name="mic" size={30} />
          </button>
          <p className="mt-2 text-sm text-mute">{state === 'listening' ? 'Đang nghe… nói đi!' : 'Bấm micro rồi đọc to từ này'}</p>
          {error && <p className="mt-2 text-sm text-peach-ink">{error}</p>}
          {state === 'done' && verdict && (
            <div className="pop mt-4">
              <p className={`text-lg font-medium ${verdict.q >= 4 ? 'text-mint-ink' : verdict.q === 3 ? 'text-lav-ink' : 'text-peach-ink'}`}>{verdict.text}</p>
              <p className="mt-1 text-sm text-mute">Máy nghe được: <span className={card.lang === 'zh' ? 'han' : ''}>“{heard[0]}”</span>
                {card.lang === 'zh' && heard[0] && <span> ({toPinyin(heard[0])})</span>}</p>
              <GradeBar suggested={verdict.q} onGrade={onGrade} />
            </div>
          )}
        </>
      )}
    </div>
  )
}

function judge(card, alts) {
  if (card.lang === 'en') {
    const target = normalizeEn(card.word)
    const norm = alts.map(normalizeEn)
    if (norm[0] === target || norm[0]?.split(' ').includes(target)) return { q: 5, text: 'Phát âm chuẩn! 🎉' }
    if (norm.some((a) => a === target || a.split(' ').includes(target))) return { q: 4, text: 'Khá ổn, máy vẫn nhận ra từ của bạn.' }
    const close = norm.some((a) => diff(a, target).distance <= 1)
    return close ? { q: 3, text: 'Gần đúng rồi, nghe mẫu và thử lại nhé.' } : { q: 0, text: 'Máy chưa nhận ra, nghe mẫu rồi thử lại.' }
  }
  const clean = (s) => s.replace(/[^㐀-鿿]/g, '')
  const hz = alts.map(clean)
  if (hz[0]?.includes(card.word)) return { q: 5, text: 'Chuẩn cả âm lẫn thanh! 🎉' }
  if (hz.some((a) => a.includes(card.word))) return { q: 4, text: 'Khá ổn, máy vẫn nhận ra từ của bạn.' }
  const target = pinyinPlain(card.word)
  if (hz.some((a) => pinyinPlain(a).includes(target))) return { q: 3, text: 'Đúng âm nhưng có thể sai thanh điệu.' }
  return { q: 0, text: 'Máy chưa nhận ra, nghe mẫu rồi thử lại.' }
}

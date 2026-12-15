import { useState } from 'react'
import Icon from '../components/Icon'
import Scene from './Scene'
import { isCorrect } from './build'
import { hasHan, toPinyin } from '../lib/text'
import { addCard } from '../lib/srs'

const LET = 'ABCDEF'

function Zh({ text, pinyin, className = '' }) {
  if (!pinyin || !hasHan(text)) return <span className={className}>{text}</span>
  return (
    <span className={`inline-flex flex-col ${className}`}>
      <span className="text-[0.7em] leading-tight text-mint-ink">{toPinyin(text)}</span>
      <span>{text}</span>
    </span>
  )
}

/** Hiển thị đoạn văn, thay [[131]] bằng ô trống có số câu */
function Passage({ p, pinyin, activeN }) {
  const parts = p.body.split(/(\[\[\d+\]\])/)
  return (
    <div className="card p-4 sm:p-5">
      {p.type && <p className="mb-1 text-xs font-medium uppercase tracking-wider text-mute">{p.type}</p>}
      {p.title && <p className="mb-2 font-medium">{p.title}</p>}
      <div className={`whitespace-pre-wrap leading-relaxed ${hasHan(p.body) ? 'han text-lg' : 'text-[15px]'}`}>
        {parts.map((s, i) => {
          const m = s.match(/^\[\[(\d+)\]\]$/)
          if (m) return <span key={i} className={`mx-1 inline-block rounded-md px-2 font-medium ${+m[1] === activeN ? 'bg-lav text-lav-deep' : 'bg-lav-soft text-lav-ink'}`}>({m[1]}) ______</span>
          return pinyin ? <Zh key={i} text={s} pinyin /> : <span key={i}>{s}</span>
        })}
      </div>
    </div>
  )
}

function Graphic({ g }) {
  return (
    <div className="card overflow-x-auto p-4">
      <p className="mb-2 text-center text-sm font-medium">{g.title}</p>
      <table className="mx-auto text-sm">
        <tbody>
          {g.rows.map((r, i) => (
            <tr key={i} className={i === 0 && g.kind !== 'floor map' ? 'font-medium' : ''}>
              {r.map((c, j) => <td key={j} className="border border-line px-3 py-1.5 text-center">{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function OptionCard({ o, letter, pinyin, state, onClick, disabled }) {
  const cls = state === 'correct' ? 'border-mint bg-mint-soft' : state === 'wrong' ? 'border-peach bg-peach-soft' : state === 'chosen' ? 'border-lav bg-lav-soft' : 'border-line bg-card hover:border-lav'
  return (
    <button disabled={disabled} onClick={onClick}
      className={`relative flex min-h-[84px] flex-col items-center justify-center gap-1 rounded-2xl border-2 p-2 transition ${cls}`}>
      <span className="absolute left-2 top-1.5 text-xs font-medium text-mute">{letter}</span>
      {o.emoji && <span className="text-4xl leading-none">{o.emoji}</span>}
      {o.text && <Zh text={o.text} pinyin={pinyin} className={hasHan(o.text) ? 'han text-lg' : ''} />}
    </button>
  )
}

export default function GroupView({ exam, group, answers, onAnswer, reveal = false, onSelfGrade, activeN }) {
  const pinyin = !!exam.pinyin
  const [showT, setShowT] = useState(false)
  const [added, setAdded] = useState({})

  const addVocab = (w, m) => {
    addCard({ word: w.replace(/\s*\(.*\)$/, ''), lang: exam.lang, meaning: m, reading: exam.lang === 'zh' ? toPinyin(w) : '' })
    setAdded((a) => ({ ...a, [w]: true }))
  }

  return (
    <div className="space-y-4">
      {group.scene && <div className="mx-auto max-w-xl"><Scene name={group.scene} /></div>}
      {group.graphic && <Graphic g={group.graphic} />}
      {group.passages?.map((p, i) => <Passage key={i} p={p} pinyin={pinyin} activeN={activeN} />)}

      {group.questions.map((q) => {
        const ans = answers[q.n]
        const ok = reveal ? isCorrect(q, ans) : null
        const objOpts = q.options && typeof q.options[0] === 'object'
        return (
          <div key={q.n} className={`rounded-2xl p-1 ${activeN === q.n ? 'ring-2 ring-lav/50' : ''}`}>
            <div className="mb-2 flex gap-2">
              <span className="shrink-0 font-display font-semibold text-lav-ink">{q.n}.</span>
              {q.emoji && <span className="text-3xl">{q.emoji}</span>}
              {q.q && <div className={`whitespace-pre-wrap ${hasHan(q.q) ? 'han text-lg' : ''}`}><Zh text={q.q} pinyin={pinyin && q.type !== 'sentence'} /></div>}
              {!q.q && q.hideOptions && <span className="text-sm text-mute">Nghe và chọn đáp án đúng</span>}
              {reveal && ok !== null && <span className={`ml-auto shrink-0 rounded-full px-2 py-0.5 text-xs ${ok ? 'bg-mint-soft text-mint-ink' : 'bg-peach-soft text-peach-ink'}`}>{ok ? 'Đúng' : ans === undefined ? 'Bỏ trống' : 'Sai'}</span>}
            </div>

            {q.type === 'mc' && objOpts && (
              <div className={`grid gap-2 ${q.options.length > 3 ? 'grid-cols-3 sm:grid-cols-6' : 'grid-cols-3'}`}>
                {q.options.map((o, i) => (
                  <OptionCard key={i} o={o} letter={LET[i]} pinyin={pinyin} disabled={reveal}
                    state={reveal ? (i === q.answer ? 'correct' : i === ans ? 'wrong' : '') : i === ans ? 'chosen' : ''}
                    onClick={() => onAnswer?.(q.n, i)} />
                ))}
              </div>
            )}

            {q.type === 'mc' && !objOpts && (
              <div className={q.hideOptions && !reveal ? 'flex gap-2' : 'grid gap-1.5'}>
                {q.options.map((o, i) => {
                  const st = reveal ? (i === q.answer ? 'bg-mint-soft border-mint' : i === ans ? 'bg-peach-soft border-peach' : 'border-line opacity-70') : i === ans ? 'bg-lav-soft border-lav' : 'border-line hover:border-lav'
                  if (q.hideOptions && !reveal) {
                    return <button key={i} onClick={() => onAnswer?.(q.n, i)} className={`grid h-12 w-12 place-items-center rounded-full border-2 font-display text-lg font-semibold transition ${st}`}>{LET[i]}</button>
                  }
                  return (
                    <button key={i} disabled={reveal} onClick={() => onAnswer?.(q.n, i)}
                      className={`flex items-start gap-3 rounded-xl border-2 px-3 py-2 text-left transition ${st}`}>
                      <span className="font-medium text-mute">({LET[i]})</span>
                      <Zh text={o} pinyin={pinyin} className={hasHan(o) ? 'han text-lg' : ''} />
                    </button>
                  )
                })}
              </div>
            )}

            {q.type === 'write' && (
              <div className="flex items-center gap-2">
                <input className="field han max-w-[10rem] text-center text-2xl" maxLength={4} value={ans || ''} disabled={reveal}
                  onChange={(e) => onAnswer?.(q.n, e.target.value.trim())} placeholder="汉字" lang="zh-CN" />
                {reveal && !ok && <span className="text-sm">Đáp án: <b className="han text-xl text-mint-ink">{[].concat(q.answer)[0]}</b></span>}
              </div>
            )}

            {q.type === 'sentence' && (
              <SentenceBox q={q} ans={ans} reveal={reveal} onAnswer={onAnswer} onSelfGrade={onSelfGrade} />
            )}

            {reveal && (q.explain || q.vocab?.length) ? (
              <div className="mt-2 rounded-xl bg-soft/70 px-3 py-2 text-sm">
                {q.explain && <p><b className="text-lav-ink">Giải thích:</b> {q.explain}</p>}
                {q.vocab?.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {q.vocab.map(([w, m]) => (
                      <button key={w} onClick={() => addVocab(w, m)} disabled={added[w]} title="Thêm vào bộ thẻ ôn tập"
                        className="chip bg-card text-xs">
                        <b>{w}</b> · {m} {added[w] ? <Icon name="check" size={12} /> : <Icon name="plus" size={12} />}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : null}
          </div>
        )
      })}

      {reveal && group.transcript && (
        <div>
          <button className="btn btn-ghost !px-2 text-sm" onClick={() => setShowT(!showT)}>
            <Icon name="eye" size={16} /> {showT ? 'Ẩn' : 'Xem'} lời thoại
          </button>
          {showT && (
            <div className={`mt-2 space-y-1 rounded-xl border border-line p-3 text-sm ${exam.lang === 'zh' ? 'han text-base' : ''}`}>
              {group.transcript.map((t, i) => <p key={i}>{pinyin ? <Zh text={t} pinyin /> : t}</p>)}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function SentenceBox({ q, ans, reveal, onAnswer, onSelfGrade }) {
  const text = typeof ans === 'object' ? ans?.text || '' : ''
  const auto = checkSentence(text, q.keyword)
  return (
    <div>
      <p className="mb-1 text-sm text-mute">Dùng từ: <b className="han text-lg text-ink">{q.keyword}</b></p>
      <textarea className="field han text-lg" rows={2} value={text} disabled={reveal} lang="zh-CN"
        onChange={(e) => { const t = e.target.value; onAnswer?.(q.n, { text: t, ok: checkSentence(t, q.keyword).ok }) }}
        placeholder="Viết 1 câu tiếng Trung hoàn chỉnh…" />
      {reveal && (
        <div className="mt-2 space-y-1 text-sm">
          <p className="text-mute">Máy kiểm tra: {auto.notes.join(' · ') || 'chưa viết'}</p>
          <p>Câu mẫu: <span className="han text-base text-mint-ink">{q.sample}</span></p>
          {onSelfGrade && text && (
            <div className="flex items-center gap-2">
              <span className="text-mute">Bạn tự chấm:</span>
              <button className={`chip ${ans?.ok ? 'bg-mint-soft text-mint-ink' : 'bg-soft'}`} onClick={() => onSelfGrade(q.n, { text, ok: true })}>Đạt</button>
              <button className={`chip ${!ans?.ok ? 'bg-peach-soft text-peach-ink' : 'bg-soft'}`} onClick={() => onSelfGrade(q.n, { text, ok: false })}>Chưa đạt</button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export function checkSentence(t, kw) {
  const notes = []
  const han = (t.match(/[㐀-鿿]/g) || []).length
  const hasKw = t.includes(kw)
  const end = /[。！？!?]$/.test(t.trim())
  if (!t.trim()) return { ok: false, notes }
  notes.push(hasKw ? '✓ có từ cho sẵn' : '✗ thiếu từ cho sẵn')
  notes.push(han >= 5 ? '✓ đủ độ dài' : '✗ câu quá ngắn')
  notes.push(end ? '✓ có dấu kết câu' : '✗ thiếu dấu 。')
  return { ok: hasKw && han >= 5 && end, notes }
}

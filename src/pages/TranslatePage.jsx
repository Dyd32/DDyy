import { useEffect, useMemo, useRef, useState } from 'react'
import Icon from '../components/Icon'
import WordSaver from '../components/WordSaver'
import { LANGS, hasHan, segment, toPinyin } from '../lib/text'
import { translate } from '../lib/translate'
import { speak } from '../lib/speech'
import { setState, useStore } from '../lib/store'
import { dueList, SKILLS } from '../lib/srs'
import { autoAddMany } from '../lib/autoadd'

const PAIRS_TO = { en: ['vi', 'zh'], zh: ['vi', 'en'], vi: ['en', 'zh'] }

export default function TranslatePage() {
  const [from, setFrom] = useState('en')
  const [to, setTo] = useState('vi')
  const [text, setText] = useState('')
  const [out, setOut] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [picked, setPicked] = useState(null)
  const [copied, setCopied] = useState(false)
  const history = useStore((s) => s.history)
  const cards = useStore((s) => s.cards)
  const autoSave = useStore((s) => s.settings.autoSave !== false)
  const [bulk, setBulk] = useState(null) // { done, total } | { result }
  const timer = useRef()

  // Dịch tự động sau khi ngừng gõ 600ms
  useEffect(() => {
    clearTimeout(timer.current)
    setError('')
    if (!text.trim()) { setOut(''); return }
    timer.current = setTimeout(async () => {
      setLoading(true)
      try {
        const r = await translate(text, from, to)
        setOut(r)
        setState((s) => ({
          history: [{ src: text.trim(), out: r, from, to, at: Date.now() },
            ...s.history.filter((h) => h.src !== text.trim())].slice(0, 12),
        }))
      } catch (e) {
        setError(e.message)
      } finally {
        setLoading(false)
      }
    }, 600)
    return () => clearTimeout(timer.current)
  }, [text, from, to])

  const changeFrom = (l) => {
    setFrom(l)
    if (l === to) setTo(PAIRS_TO[l][0])
  }
  const swap = () => {
    setFrom(to); setTo(from); setText(out); setOut(text)
  }

  // Bên nào không phải tiếng Việt thì tách từ để lưu thẻ
  const learnSide = from !== 'vi' ? { lang: from, text } : { lang: to, text: out }
  const words = useMemo(
    () => (learnSide.lang === 'vi' || !learnSide.text ? [] : segment(learnSide.text, learnSide.lang).slice(0, 40)),
    [learnSide.lang, learnSide.text],
  )
  const saved = new Set(cards.map((c) => `${c.lang}:${c.word.toLowerCase()}`))

  const unsaved = words.filter((w) => !saved.has(`${learnSide.lang}:${w.toLowerCase()}`))
  const saveAll = async () => {
    setBulk({ done: 0, total: unsaved.length })
    const result = await autoAddMany(unsaved, learnSide.lang, learnSide.text, (done, total) => setBulk({ done, total }))
    setBulk({ result })
    setTimeout(() => setBulk(null), 4000)
  }
  const toggleAuto = () => setState((s) => ({ settings: { ...s.settings, autoSave: !(s.settings.autoSave !== false) } }))

  const copy = async () => {
    await navigator.clipboard.writeText(out)
    setCopied(true)
    setTimeout(() => setCopied(false), 1200)
  }

  const dueToday = Object.keys(SKILLS).reduce((n, k) => n + dueList(k, cards).length, 0)

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <section className="space-y-4">
        <div>
          <p className="mb-1 text-xs font-medium uppercase tracking-wider text-lav-ink">Công cụ</p>
          <h1 className="font-display text-[26px] font-semibold leading-tight tracking-tight">Dịch & học từ</h1>
          <p className="text-sm text-mute">Gõ câu, bấm vào từng từ để lưu thành thẻ ôn tập.</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select className="field !w-auto !py-1.5" value={from} onChange={(e) => changeFrom(e.target.value)}>
            {Object.entries(LANGS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
          <button className="icon-btn" onClick={swap} aria-label="Đổi chiều dịch"><Icon name="swap" /></button>
          <select className="field !w-auto !py-1.5" value={to} onChange={(e) => setTo(e.target.value)}>
            {PAIRS_TO[from].map((k) => <option key={k} value={k}>{LANGS[k].label}</option>)}
          </select>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <div className="card flex min-h-[220px] flex-col p-4">
            <div className="mb-2 flex items-center justify-between text-xs text-mute">
              <span>{LANGS[from].label}</span>
              <div className="flex">
                {text && <button className="icon-btn" onClick={() => setText('')} aria-label="Xoá"><Icon name="x" size={16} /></button>}
                <button className="icon-btn" onClick={() => speak(text, from)} aria-label="Nghe"><Icon name="volume" size={16} /></button>
              </div>
            </div>
            <textarea
              value={text} onChange={(e) => setText(e.target.value)}
              placeholder={from === 'zh' ? '我想学中文' : from === 'en' ? 'I want to learn Chinese' : 'Tôi muốn học tiếng Trung'}
              className={`w-full flex-1 resize-none bg-transparent outline-none placeholder:text-mute/60 ${from === 'zh' ? 'han text-2xl' : 'text-lg'}`}
            />
            {from === 'zh' && hasHan(text) && <p className="mt-2 text-sm text-mint-ink">{toPinyin(text)}</p>}
          </div>

          <div className="card flex min-h-[220px] flex-col bg-soft/40 p-4">
            <div className="mb-2 flex items-center justify-between text-xs text-mute">
              <span>{LANGS[to].label} {loading && <span className="ml-1 animate-pulse">· đang dịch…</span>}</span>
              <div className="flex">
                <button className="icon-btn" onClick={copy} aria-label="Sao chép" disabled={!out}>
                  <Icon name={copied ? 'check' : 'copy'} size={16} />
                </button>
                <button className="icon-btn" onClick={() => speak(out, to)} aria-label="Nghe"><Icon name="volume" size={16} /></button>
              </div>
            </div>
            {error
              ? <p className="text-sm text-peach-ink">{error}</p>
              : <p className={`flex-1 whitespace-pre-wrap ${to === 'zh' ? 'han text-2xl' : 'text-lg'} ${out ? '' : 'text-mute/60'}`}>{out || 'Bản dịch sẽ hiện ở đây'}</p>}
            {to === 'zh' && hasHan(out) && <p className="mt-2 text-sm text-mint-ink">{toPinyin(out)}</p>}
          </div>
        </div>

        {words.length > 0 && (
          <div className="card p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-mute">
                Từ trong câu · {autoSave ? 'bấm vào từ là tự lưu thẻ' : 'bấm để xem nghĩa rồi lưu'}
              </p>
              <div className="flex items-center gap-2">
                <button onClick={toggleAuto} className="flex items-center gap-2 text-xs text-mute" aria-pressed={autoSave}>
                  <span className={`relative h-5 w-9 rounded-full transition ${autoSave ? 'bg-mint' : 'bg-line'}`}>
                    <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${autoSave ? 'left-[18px]' : 'left-0.5'}`} />
                  </span>
                  Tự lưu
                </button>
                {bulk?.total !== undefined ? (
                  <span className="chip bg-lav-soft text-lav-ink">Đang lưu {bulk.done}/{bulk.total}…</span>
                ) : bulk?.result ? (
                  <span className="chip pop bg-mint-soft text-mint-ink">
                    <Icon name="check" size={14} /> Đã thêm {bulk.result.added} thẻ{bulk.result.fail ? ` · ${bulk.result.fail} lỗi` : ''}
                  </span>
                ) : unsaved.length > 0 && (
                  <button className="btn !px-3 !py-1 text-xs" onClick={saveAll}>
                    <Icon name="plus" size={14} /> Lưu tất cả ({unsaved.length})
                  </button>
                )}
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {words.map((w, i) => {
                const isSaved = saved.has(`${learnSide.lang}:${w.toLowerCase()}`)
                const tone = ['bg-lav-soft text-lav-ink', 'bg-mint-soft text-mint-ink', 'bg-peach-soft text-peach-ink'][i % 3]
                return (
                  <button key={w} onClick={() => setPicked({ word: w, lang: learnSide.lang })}
                    className={`chip ${tone} ${picked?.word === w ? '!border-current' : ''}`}>
                    <span className={learnSide.lang === 'zh' ? 'han text-base' : ''}>{w}</span>
                    {learnSide.lang === 'zh' && <span className="text-xs opacity-75">{toPinyin(w)}</span>}
                    {isSaved && <Icon name="check" size={14} />}
                  </button>
                )
              })}
            </div>
            {picked && (
              <WordSaver key={picked.lang + picked.word} word={picked.word} lang={picked.lang}
                context={learnSide.text} auto={autoSave} onClose={() => setPicked(null)} />
            )}
          </div>
        )}
      </section>

      <aside className="space-y-4">
        <a href="#review" className="block rounded-[18px] bg-lav p-5 text-lav-deep transition hover:brightness-105">
          <p className="text-sm">Hôm nay cần ôn</p>
          <p className="font-display text-4xl font-semibold">{dueToday} <span className="text-xl">lượt</span></p>
          <span className="mt-3 inline-flex rounded-full bg-lav-deep px-4 py-1.5 text-sm text-lav">Ôn ngay →</span>
        </a>

        <div className="card p-4">
          <p className="mb-2 text-xs text-mute">Dịch gần đây</p>
          {history.length === 0 && <p className="text-sm text-mute">Chưa có gì. Thử dịch một câu nhé!</p>}
          <ul className="space-y-1">
            {history.slice(0, 8).map((h) => (
              <li key={h.at}>
                <button onClick={() => { setFrom(h.from); setTo(h.to); setText(h.src) }}
                  className="w-full rounded-xl px-2 py-1.5 text-left transition hover:bg-soft">
                  <span className={`block truncate text-sm ${h.from === 'zh' ? 'han' : ''}`}>{h.src}</span>
                  <span className={`block truncate text-xs text-mute ${h.to === 'zh' ? 'han' : ''}`}>{h.out}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  )
}

import { useEffect, useMemo, useRef, useState } from 'react'
import Icon from '../components/Icon'
import { PageHeader } from '../components/Layout'
import { EN_SENTENCES, ZH_SENTENCES } from '../learn/sentences'
import { speak } from '../lib/speech'
import { useStore, setState, today } from '../lib/store'
import { segment, toPinyin } from '../lib/text'
import { autoAddMany } from '../lib/autoadd'

// Tách thành đơn vị để so sánh: tiếng Anh theo từ, tiếng Trung theo chữ
const tokens = (s, lang) => lang === 'zh'
  ? [...s.replace(/[^㐀-鿿0-9a-zA-Z]/g, '')]
  : s.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]/g, ' ').split(/\s+/).filter(Boolean)

// So khớp theo LCS: đánh dấu từ đúng / sai / thiếu trên câu gốc
function compare(answer, target, lang) {
  const a = tokens(answer, lang), b = tokens(target, lang)
  const dp = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0))
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--)
    dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1])
  const ok = new Set()
  let i = 0, j = 0
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { ok.add(j); i++; j++ } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++
  }
  return { units: b.map((t, k) => ({ t, ok: ok.has(k) })), score: b.length ? Math.round((ok.size / b.length) * 100) : 0 }
}

export default function DictationPage() {
  const [lang, setLang] = useState('en')
  const [level, setLevel] = useState(1)
  const [source, setSource] = useState('bank') // bank | cards
  const cards = useStore((s) => s.cards)
  const stats = useStore((s) => s.dictation) || { done: 0, perfect: 0 }

  const pool = useMemo(() => {
    if (source === 'cards') return cards.filter((c) => c.lang === lang && c.example && c.example.length < 160).map((c) => [c.example, c.meaning ? `Có từ: ${c.word} – ${c.meaning}` : ''])
    return (lang === 'en' ? EN_SENTENCES : ZH_SENTENCES)[level]
  }, [lang, level, source, cards])

  const [idx, setIdx] = useState(() => Math.floor(Math.random() * 1000))
  const item = pool.length ? pool[idx % pool.length] : null
  const [value, setValue] = useState('')
  const [result, setResult] = useState(null)
  const [plays, setPlays] = useState(0)
  const [error, setError] = useState('')
  const [added, setAdded] = useState('')
  const input = useRef()

  const play = (rate = 0.95) => { if (!item) return; speak(item[0], lang, rate); setPlays((p) => p + 1); input.current?.focus() }
  const next = () => { setIdx((i) => i + 1 + Math.floor(Math.random() * 3)); setValue(''); setResult(null); setPlays(0); setError(''); setAdded('') }
  useEffect(() => { setValue(''); setResult(null); setPlays(0); setAdded('') }, [lang, level, source])

  const check = (e) => {
    e?.preventDefault()
    if (!value.trim()) { setError('Gõ lại câu bạn nghe được trước đã'); return }
    const r = compare(value, item[0], lang)
    setResult(r)
    const d = today()
    setState((s) => ({
      dictation: { done: (s.dictation?.done || 0) + 1, perfect: (s.dictation?.perfect || 0) + (r.score === 100 ? 1 : 0), byDay: { ...(s.dictation?.byDay || {}), [d]: (s.dictation?.byDay?.[d] || 0) + 1 } },
      activity: { ...s.activity, [d]: (s.activity[d] || 0) + 1 },
    }))
  }

  // Từ nghe sai → thêm vào thẻ
  const missed = useMemo(() => {
    if (!result || !item) return []
    if (lang === 'en') return [...new Set(result.units.filter((u) => !u.ok && u.t.length > 2).map((u) => u.t))]
    const wrongChars = new Set(result.units.filter((u) => !u.ok).map((u) => u.t))
    return segment(item[0], 'zh').filter((w) => [...w].some((c) => wrongChars.has(c)))
  }, [result, item, lang])
  const addMissed = async () => { setAdded('Đang thêm…'); const r = await autoAddMany(missed, lang, item[0]); setAdded(`Đã thêm ${r.added} từ vào thẻ ✓`) }

  return (
    <div>
      <PageHeader eyebrow="Luyện nghe" title="Nghe chép chính tả"
        subtitle="Máy đọc một câu, bạn gõ lại đúng những gì nghe được. Cách luyện tai và chính tả hiệu quả nhất: nghe từng câu, chép, rồi so với câu gốc."
        actions={<span className="rounded-full bg-soft px-4 py-1.5 text-sm">Đã chép <b>{stats.done}</b> câu · <b className="text-mint-ink">{stats.perfect}</b> câu đúng 100%</span>} />

      <div className="mb-5 flex flex-wrap items-center gap-2">
        <Seg value={lang} onChange={setLang} items={[['en', '🇬🇧 Tiếng Anh'], ['zh', '🇨🇳 Tiếng Trung']]} />
        <Seg value={source} onChange={setSource} items={[['bank', 'Câu mẫu'], ['cards', 'Câu ví dụ trong thẻ của tôi']]} />
        {source === 'bank' && <Seg value={level} onChange={setLevel} items={[[1, 'Dễ'], [2, 'Vừa'], [3, 'Khó']]} />}
      </div>

      {!item ? (
        <div className="card p-10 text-center text-mute">Chưa có câu ví dụ nào trong thẻ {lang === 'en' ? 'tiếng Anh' : 'tiếng Trung'}. Hãy chọn "Câu mẫu", hoặc thêm từ từ kho từ vựng.</div>
      ) : (
        <div className="card mx-auto max-w-3xl overflow-hidden">
          <div className="flex flex-col items-center gap-4 bg-soft/50 px-6 py-8">
            <button onClick={() => play()} className="grid h-20 w-20 place-items-center rounded-full bg-lav text-lav-deep transition hover:scale-105" aria-label="Nghe câu">
              <Icon name="volume" size={34} />
            </button>
            <div className="flex gap-2">
              <button className="btn text-sm" onClick={() => play()}><Icon name="refresh" size={14} /> Nghe lại</button>
              <button className="btn text-sm" onClick={() => play(0.65)}>🐢 Nghe chậm</button>
            </div>
            <p className="text-xs text-mute">{plays ? `Đã nghe ${plays} lần` : 'Bấm loa để nghe câu'}</p>
          </div>
          <form onSubmit={check} className="space-y-3 p-6">
            <textarea ref={input} rows={2} value={value} disabled={!!result} lang={lang === 'zh' ? 'zh-CN' : 'en'}
              onChange={(e) => { setValue(e.target.value); setError('') }}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) check(e) }}
              className={`field text-lg ${lang === 'zh' ? 'han' : ''}`} placeholder={lang === 'zh' ? '用中文写下你听到的句子…' : 'Type what you hear…'} spellCheck={false} />
            {error && <p className="text-sm text-peach-ink">{error}</p>}
            {!result && <div className="flex justify-end gap-2"><button type="button" className="btn btn-ghost" onClick={next}>Bỏ qua</button><button className="btn btn-primary">Kiểm tra</button></div>}
          </form>
          {result && (
            <div className="pop space-y-3 border-t border-line p-6">
              <div className="flex items-center gap-3">
                <span className={`rounded-full px-4 py-1 font-display text-lg font-semibold ${result.score === 100 ? 'bg-mint-soft text-mint-ink' : result.score >= 70 ? 'bg-lav-soft text-lav-ink' : 'bg-peach-soft text-peach-ink'}`}>{result.score}%</span>
                <span className="text-sm text-mute">{result.score === 100 ? 'Hoàn hảo! 🎉' : 'Chữ màu cam là phần bạn nghe sai hoặc bỏ sót.'}</span>
              </div>
              <p className={`text-xl leading-relaxed ${lang === 'zh' ? 'han' : ''}`}>
                {result.units.map((u, i) => (
                  <span key={i} className={u.ok ? 'text-mint-ink' : 'rounded bg-peach-soft px-0.5 text-peach-ink underline decoration-2'}>{u.t}{lang === 'en' ? ' ' : ''}</span>
                ))}
              </p>
              <p className={`text-sm ${lang === 'zh' ? 'han' : ''}`}>Câu gốc: <b>{item[0]}</b></p>
              {lang === 'zh' && <p className="text-sm text-mint-ink">{toPinyin(item[0])}</p>}
              {item[1] && <p className="text-sm text-mute">Nghĩa: {item[1]}</p>}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                {missed.length > 0 && !added && <button className="btn text-sm" onClick={addMissed}><Icon name="plus" size={14} /> Thêm {missed.length} từ nghe sai vào thẻ</button>}
                {added && <span className="text-sm text-mint-ink">{added}</span>}
                <button className="btn" onClick={() => { setResult(null); setValue(''); play() }}>Chép lại câu này</button>
                <button className="btn btn-primary ml-auto" onClick={next}>Câu tiếp theo <Icon name="arrow" size={16} /></button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export function Seg({ value, onChange, items }) {
  return (
    <div className="inline-flex rounded-full bg-soft p-1 text-sm">
      {items.map(([k, l]) => (
        <button key={k} type="button" onClick={() => onChange(k)} className={`rounded-full px-4 py-1.5 transition ${value === k ? 'bg-card font-medium shadow-sm' : 'text-mute hover:text-ink'}`}>{l}</button>
      ))}
    </div>
  )
}

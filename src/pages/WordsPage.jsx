import { useMemo, useRef, useState } from 'react'
import Icon from '../components/Icon'
import { PageHeader } from '../components/Layout'
import { useStore, setState, exportData, importData, today } from '../lib/store'
import { deleteCard, updateCard, skillsFor, getReview, SKILLS } from '../lib/srs'
import { autoAddMany, splitWords } from '../lib/autoadd'
import { playWord } from '../lib/speech'

export default function WordsPage({ embedded = false }) {
  const cards = useStore((s) => s.cards)
  useStore((s) => s.reviews)
  const settings = useStore((s) => s.settings)
  const [q, setQ] = useState('')
  const [lang, setLang] = useState('all')
  const [editing, setEditing] = useState(null)

  const list = useMemo(() => cards.filter((c) =>
    (lang === 'all' || c.lang === lang) &&
    (!q || `${c.word} ${c.meaning} ${c.reading}`.toLowerCase().includes(q.toLowerCase()))), [cards, q, lang])

  return (
    <div className="space-y-5">
      {embedded
        ? <p className="text-sm text-mute">{cards.length} thẻ · {cards.filter((c) => c.lang === 'en').length} tiếng Anh · {cards.filter((c) => c.lang === 'zh').length} tiếng Trung</p>
        : <PageHeader title="Từ vựng" subtitle={`${cards.length} thẻ`} />}

      <AddForm />

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1">
          <Icon name="search" size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-mute" />
          <input className="field !pl-9" placeholder="Tìm từ, nghĩa, pinyin…" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <div className="inline-flex rounded-full bg-soft p-1 text-sm">
          {[['all', 'Tất cả'], ['en', 'Anh'], ['zh', 'Trung']].map(([k, l]) => (
            <button key={k} onClick={() => setLang(k)}
              className={`rounded-full px-4 py-1.5 ${lang === k ? 'bg-card font-medium shadow-sm' : 'text-mute'}`}>{l}</button>
          ))}
        </div>
      </div>

      <ul className="card divide-y divide-line overflow-hidden">
        {list.length === 0 && <li className="p-6 text-center text-sm text-mute">Chưa có thẻ nào khớp.</li>}
        {list.map((c) => (
          <li key={c.id} className="flex items-center gap-3 px-4 py-3">
            <button className="icon-btn shrink-0" onClick={() => playWord(c)} aria-label="Nghe"><Icon name="volume" size={16} /></button>
            {editing === c.id ? (
              <EditRow card={c} onDone={() => setEditing(null)} />
            ) : (
              <>
                <button className="min-w-0 flex-1 text-left" onClick={() => setEditing(c.id)} title="Bấm để sửa">
                  <span className="flex flex-wrap items-baseline gap-x-2">
                    <span className={c.lang === 'zh' ? 'han text-xl' : 'font-medium'}>{c.word}</span>
                    <span className="text-sm text-mint-ink">{c.reading}</span>
                  </span>
                  <span className="block truncate text-sm text-mute">{c.meaning}</span>
                </button>
                <div className="hidden gap-1 sm:flex">
                  {skillsFor(c).map((k) => {
                    const r = getReview(c.id, k)
                    const ok = r.interval >= 21
                    return (
                      <span key={k} title={`${SKILLS[k].label}: ôn lại ${r.due <= today() ? 'hôm nay' : r.due}`}
                        className={`grid h-7 w-7 place-items-center rounded-lg text-xs ${ok ? 'bg-mint-soft' : r.reps ? 'bg-lav-soft' : 'bg-soft'}`}>
                        {SKILLS[k].icon}
                      </span>
                    )
                  })}
                </div>
                <button className="icon-btn shrink-0" onClick={() => { if (confirm(`Xoá thẻ “${c.word}”?`)) deleteCard(c.id) }} aria-label="Xoá">
                  <Icon name="trash" size={16} />
                </button>
              </>
            )}
          </li>
        ))}
      </ul>

      <Settings settings={settings} />
    </div>
  )
}

function AddForm() {
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(null)
  const [msg, setMsg] = useState('')
  const words = splitWords(text)

  const submit = async (e) => {
    e?.preventDefault()
    if (!words.length) { setMsg('Nhập ít nhất một từ trước đã'); return }
    setMsg('')
    setBusy({ done: 0, total: words.length })
    const r = await autoAddMany(words, null, '', (done, total) => setBusy({ done, total }))
    setBusy(null)
    setText('')
    const parts = [`Đã thêm ${r.added} thẻ ✓`]
    if (r.exists) parts.push(`${r.exists} từ đã có sẵn`)
    if (r.fail) parts.push(`${r.fail} từ không tra được nghĩa (thử lại sau)`)
    setMsg(parts.join(' · '))
  }

  return (
    <form onSubmit={submit} className="card p-3">
      <div className="flex flex-wrap items-start gap-2">
        <textarea className="field min-h-[46px] flex-1 resize-y" rows={1} value={text}
          onChange={(e) => { setText(e.target.value); setMsg('') }}
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submit() } }}
          placeholder="Dán một hoặc nhiều từ, cách nhau bằng dấu phẩy hoặc xuống dòng: apple, take off, 学习, 朋友" />
        <button className="btn btn-primary" disabled={!!busy}>
          <Icon name="plus" size={16} /> {busy ? `Đang tra ${busy.done}/${busy.total}…` : words.length > 1 ? `Thêm ${words.length} từ` : 'Thêm'}
        </button>
      </div>
      <p className="mt-2 px-1 text-xs text-mute">
        {msg || 'Tự nhận tiếng Anh hay tiếng Trung, tự tra phiên âm/pinyin và nghĩa. Shift + Enter để xuống dòng.'}
      </p>
    </form>
  )
}

function EditRow({ card, onDone }) {
  const [f, setF] = useState({ reading: card.reading, meaning: card.meaning, example: card.example })
  const save = (e) => { e.preventDefault(); updateCard(card.id, f); onDone() }
  return (
    <form onSubmit={save} className="grid flex-1 gap-2 sm:grid-cols-3">
      <input className="field" value={f.reading} onChange={(e) => setF({ ...f, reading: e.target.value })} placeholder="Phiên âm / pinyin" />
      <input className="field" value={f.meaning} onChange={(e) => setF({ ...f, meaning: e.target.value })} placeholder="Nghĩa" autoFocus />
      <input className="field" value={f.example} onChange={(e) => setF({ ...f, example: e.target.value })} placeholder="Ví dụ" />
      <div className="flex gap-2 sm:col-span-3">
        <button className="btn btn-primary">Lưu</button>
        <button type="button" className="btn btn-ghost" onClick={onDone}>Huỷ</button>
      </div>
    </form>
  )
}

function Settings({ settings }) {
  const file = useRef()
  const [msg, setMsg] = useState('')
  return (
    <details className="card p-4">
      <summary className="flex cursor-pointer items-center gap-2 font-medium"><Icon name="settings" size={16} /> Cài đặt & sao lưu</summary>
      <div className="mt-4 space-y-4 text-sm">
        <div>
          <label className="text-mute">Email cho dịch vụ dịch MyMemory (không bắt buộc, giúp tăng lượt dịch miễn phí mỗi ngày)</label>
          <input className="field mt-1" type="email" value={settings.email} placeholder="ban@gmail.com"
            onChange={(e) => setState((s) => ({ settings: { ...s.settings, email: e.target.value } }))} />
        </div>
        <div>
          <p className="text-mute">Dữ liệu chỉ lưu trong trình duyệt này. Nhớ xuất file sao lưu định kỳ.</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <button className="btn" onClick={exportData}><Icon name="download" size={16} /> Xuất file sao lưu</button>
            <button className="btn" onClick={() => file.current.click()}><Icon name="upload" size={16} /> Nhập từ file</button>
            <input ref={file} type="file" accept=".json" hidden onChange={async (e) => {
              const fl = e.target.files[0]
              if (!fl) return
              if (!confirm('Nhập file sẽ thay toàn bộ dữ liệu hiện tại. Tiếp tục?')) return
              try { await importData(fl); setMsg('Đã nhập dữ liệu ✓') } catch (err) { setMsg(err.message) }
              e.target.value = ''
            }} />
          </div>
          {msg && <p className="mt-2 text-mute">{msg}</p>}
        </div>
      </div>
    </details>
  )
}

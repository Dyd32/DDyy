import { useEffect, useState } from 'react'
import Icon from './Icon'
import { enrich } from '../lib/dict'
import { addCard, updateCard } from '../lib/srs'
import { playWord } from '../lib/speech'
import { useStore } from '../lib/store'

/**
 * Khung nhỏ hiện nghĩa + phiên âm của 1 từ.
 * auto = true: tra xong là tự lưu thành thẻ, không cần bấm gì.
 */
export default function WordSaver({ word, lang, context = '', auto = false, onClose }) {
  const existing = useStore((s) => s.cards.find((c) => c.lang === lang && c.word.toLowerCase() === word.toLowerCase()))
  const [info, setInfo] = useState(existing || null)
  const [meaning, setMeaning] = useState(existing?.meaning || '')
  const [justSaved, setJustSaved] = useState(false)
  const [error, setError] = useState('')

  const save = (data = info, m = meaning) => {
    const example = data?.example || (context.length <= 160 ? context.trim() : '')
    addCard({ word, lang, reading: data?.reading || '', meaning: m.trim(), audio: data?.audio || '', example })
    setJustSaved(true)
  }

  useEffect(() => {
    if (existing) return
    let alive = true
    enrich(word, lang).then((r) => {
      if (!alive) return
      setInfo(r)
      setMeaning(r.meaning || '')
      if (!r.meaning) setError('Chưa tra được nghĩa, bạn gõ nghĩa rồi bấm Lưu nhé.')
      else if (auto) save(r, r.meaning)
    })
    return () => { alive = false }
  }, [word, lang]) // eslint-disable-line react-hooks/exhaustive-deps

  // Sửa nghĩa của thẻ đã lưu: tự cập nhật khi rời ô nhập
  const commitEdit = () => {
    if (existing && meaning.trim() && meaning.trim() !== existing.meaning) updateCard(existing.id, { meaning: meaning.trim() })
  }

  return (
    <div className="pop mt-4 rounded-2xl border border-line bg-soft/60 p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className={lang === 'zh' ? 'han text-3xl' : 'font-display text-2xl font-semibold'}>{word}</span>
            <button className="icon-btn" onClick={() => playWord({ word, lang, audio: info?.audio })} aria-label="Nghe">
              <Icon name="volume" />
            </button>
          </div>
          <p className="text-sm text-mint-ink">{info ? info.reading || '—' : 'đang tra…'}</p>
        </div>
        <button className="icon-btn" onClick={onClose} aria-label="Đóng"><Icon name="x" size={16} /></button>
      </div>

      <label className="mt-3 block text-xs text-mute">
        Nghĩa tiếng Việt {existing ? '(sửa thẳng ở đây nếu máy dịch chưa chuẩn)' : ''}
      </label>
      <input className="field mt-1" value={meaning} onChange={(e) => { setMeaning(e.target.value); setError('') }}
        onBlur={commitEdit} onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
        placeholder={info ? 'Nhập nghĩa' : 'đang dịch…'} />
      {error && <p className="mt-1 text-sm text-peach-ink">{error}</p>}
      {info?.example && <p className="mt-2 text-sm italic text-mute">“{info.example}”</p>}

      <div className="mt-3 flex justify-end">
        {existing
          ? <span className="chip pop bg-mint-soft text-mint-ink"><Icon name="check" size={14} /> {justSaved ? 'Đã tự lưu thẻ' : 'Đã có trong bộ thẻ'}</span>
          : <button className="btn btn-primary" onClick={() => save()} disabled={!info || !meaning.trim()}>
              <Icon name="plus" size={16} /> {info ? 'Lưu thẻ' : 'Đang tra…'}
            </button>}
      </div>
    </div>
  )
}

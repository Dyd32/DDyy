import Icon from './Icon'
import { useStore, setState } from '../lib/store'
import { todaysWords, bankSize } from '../learn/daily'
import { addBankWord, addBankWords, inDeck } from '../learn/bankActions'
import { speak } from '../lib/speech'
import { toPinyin } from '../lib/text'

export default function DailyWords() {
  const s = useStore()
  const day = todaysWords()
  const learned = { en: s.cards.filter((c) => c.lang === 'en').length, zh: s.cards.filter((c) => c.lang === 'zh').length }
  const setN = (k, v) => setState((x) => ({ settings: { ...x.settings, [k]: v } }))
  const pending = [...day.en.map((w) => [w, 'en']), ...day.zh.map((w) => [w, 'zh'])].filter(([w, l]) => !inDeck(w.w, l, s.cards))
  const addAll = () => { addBankWords(day.en.filter((w) => !inDeck(w.w, 'en', s.cards)), 'en'); addBankWords(day.zh.filter((w) => !inDeck(w.w, 'zh', s.cards)), 'zh') }

  return (
    <section className="card overflow-hidden">
      <div className="flex flex-wrap items-center gap-3 border-b border-line px-5 py-4">
        <span className="grid h-10 w-10 place-items-center rounded-2xl bg-mint-soft text-xl">🌟</span>
        <div className="min-w-0 flex-1">
          <p className="font-medium">Từ mới hôm nay</p>
          <p className="text-xs text-mute">Tự làm mới mỗi ngày · kho {bankSize.en} từ Anh + {bankSize.zh} từ Trung</p>
        </div>
        <label className="flex items-center gap-1.5 text-xs text-mute">Anh
          <select className="field !w-auto !px-2 !py-1 text-xs" value={day.nEn} onChange={(e) => setN('dailyEn', +e.target.value)}>{[0, 3, 5, 8, 10, 15].map((n) => <option key={n}>{n}</option>)}</select>
        </label>
        <label className="flex items-center gap-1.5 text-xs text-mute">Trung
          <select className="field !w-auto !px-2 !py-1 text-xs" value={day.nZh} onChange={(e) => setN('dailyZh', +e.target.value)}>{[0, 3, 5, 8, 10, 15].map((n) => <option key={n}>{n}</option>)}</select>
        </label>
      </div>
      <div className="grid divide-line md:grid-cols-2 md:divide-x">
        {[['en', '🇬🇧 Tiếng Anh', day.en], ['zh', '🇨🇳 Tiếng Trung', day.zh]].map(([lang, title, list]) => (
          <div key={lang} className="p-4">
            <p className="mb-2 flex items-center justify-between text-xs font-medium uppercase tracking-wider text-mute"><span>{title}</span><span className="normal-case tracking-normal">{learned[lang]} từ trong thẻ</span></p>
            {list.length === 0 && <p className="py-3 text-sm text-mute">{(lang === 'en' ? day.nEn : day.nZh) === 0 ? 'Đã tắt.' : 'Bạn đã thêm hết kho từ này 🎉'}</p>}
            <ul className="space-y-1">
              {list.map((w) => {
                const has = inDeck(w.w, lang, s.cards)
                return (
                  <li key={w.w} className={`flex items-center gap-2 rounded-xl px-2 py-1.5 transition ${has ? 'opacity-60' : 'hover:bg-soft'}`}>
                    <button className="icon-btn !h-8 !w-8 shrink-0" onClick={() => speak(w.w, lang)} aria-label="Nghe"><Icon name="volume" size={15} /></button>
                    <div className="min-w-0 flex-1 leading-tight">
                      <span className={lang === 'zh' ? 'han text-lg' : 'font-medium'}>{w.w}</span>
                      {lang === 'zh' && <span className="ml-1.5 text-xs text-mint-ink">{toPinyin(w.w)}</span>}
                      <span className="block truncate text-xs text-mute">{w.pos ? `(${w.pos}) ` : ''}{w.m}</span>
                    </div>
                    {has ? <Icon name="check" size={16} className="text-mint-ink" /> : <button className="icon-btn !h-8 !w-8" onClick={() => addBankWord(w, lang)} aria-label="Thêm vào thẻ"><Icon name="plus" size={16} /></button>}
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
      {pending.length > 0 && (
        <div className="flex items-center justify-between border-t border-line bg-soft/40 px-5 py-3">
          <p className="text-sm text-mute">Thêm vào thẻ để hệ thống nhắc ôn đúng lúc sắp quên</p>
          <button className="btn btn-primary text-sm" onClick={addAll}><Icon name="plus" size={14} /> Thêm cả {pending.length} từ</button>
        </div>
      )}
    </section>
  )
}

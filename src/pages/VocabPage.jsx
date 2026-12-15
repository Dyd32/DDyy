import { useState } from 'react'
import Icon from '../components/Icon'
import { PageHeader, Progress } from '../components/Layout'
import { useStore } from '../lib/store'
import { TOEIC_TOPICS, HSK_LEVELS } from '../learn/vocabBank'
import { addBankWord, addBankWords, inDeck } from '../learn/bankActions'
import { speak } from '../lib/speech'
import { toPinyin } from '../lib/text'
import WordsPage from './WordsPage'

export default function VocabPage({ args = [] }) {
  const initialTopic = args[0]
  const [tab, setTab] = useState(initialTopic?.startsWith('hsk') ? 'hsk' : initialTopic === 'mine' ? 'mine' : 'toeic')
  const [topic, setTopic] = useState(initialTopic && initialTopic !== 'mine' ? initialTopic : null)
  const cards = useStore((s) => s.cards)

  const tabs = [['toeic', 'Kho TOEIC'], ['hsk', 'Kho HSK'], ['mine', `Bộ thẻ của tôi (${cards.length})`]]
  const groups = tab === 'hsk' ? HSK_LEVELS : TOEIC_TOPICS
  const lang = tab === 'hsk' ? 'zh' : 'en'
  const cur = groups.find((g) => g.id === topic)

  return (
    <div>
      <PageHeader eyebrow="Từ vựng" title={cur ? `${cur.icon} ${cur.name}` : 'Kho từ vựng'}
        subtitle={tab === 'mine' ? 'Tất cả từ bạn đã lưu: tìm kiếm, sửa nghĩa, xem tiến độ từng kỹ năng, sao lưu.' : 'Từ vựng chọn lọc theo chủ đề hay ra thi. Bấm "+" để đưa vào bộ thẻ, hệ thống sẽ nhắc ôn đúng lúc sắp quên.'}
        actions={<div className="inline-flex rounded-full bg-soft p-1 text-sm">
          {tabs.map(([k, l]) => <button key={k} onClick={() => { setTab(k); setTopic(null) }} className={`rounded-full px-4 py-1.5 ${tab === k ? 'bg-card font-medium shadow-sm' : 'text-mute'}`}>{l}</button>)}
        </div>} />

      {tab === 'mine' && <WordsPage embedded />}

      {tab !== 'mine' && !cur && (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {groups.map((g) => {
            const n = g.words.filter((w) => inDeck(w.w, lang, cards)).length
            return (
              <button key={g.id} onClick={() => setTopic(g.id)} className="card flex items-center gap-4 p-4 text-left transition hover:-translate-y-0.5 hover:border-lav">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-soft text-2xl">{g.icon}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{g.name}</span>
                  <span className="mb-1.5 block text-xs text-mute">{n}/{g.words.length} từ đã thêm</span>
                  <Progress value={(n / g.words.length) * 100} tone={n === g.words.length ? 'mint' : 'lav'} />
                </span>
              </button>
            )
          })}
        </div>
      )}

      {tab !== 'mine' && cur && <TopicView g={cur} lang={lang} cards={cards} onBack={() => setTopic(null)} />}
    </div>
  )
}

function TopicView({ g, lang, cards, onBack }) {
  const [msg, setMsg] = useState('')
  const missing = g.words.filter((w) => !inDeck(w.w, lang, cards))
  const addAll = () => { const n = addBankWords(missing, lang); setMsg(`Đã thêm ${n} từ vào bộ thẻ ✓`) }
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <button className="btn btn-ghost" onClick={onBack}>← Tất cả chủ đề</button>
        <span className="text-sm text-mute">{g.words.length - missing.length}/{g.words.length} từ đã có trong bộ thẻ</span>
        <span className="ml-auto text-sm text-mint-ink">{msg}</span>
        {missing.length > 0 && <button className="btn btn-primary" onClick={addAll}><Icon name="plus" size={16} /> Thêm tất cả ({missing.length})</button>}
      </div>
      <div className="card divide-y divide-line overflow-hidden">
        {g.words.map((w) => {
          const has = inDeck(w.w, lang, cards)
          return (
            <div key={w.w} className="flex items-center gap-3 px-4 py-2.5">
              <button className="icon-btn shrink-0" onClick={() => speak(w.w, lang)} aria-label="Nghe"><Icon name="volume" size={16} /></button>
              <div className="min-w-0 flex-1">
                <span className={lang === 'zh' ? 'han text-xl' : 'font-medium'}>{w.w}</span>
                {lang === 'zh' && <span className="ml-2 text-sm text-mint-ink">{toPinyin(w.w)}</span>}
                {w.pos && <span className="ml-2 rounded bg-soft px-1.5 text-xs text-mute">{w.pos}</span>}
                <span className="ml-2 text-sm text-mute">{w.m}</span>
              </div>
              {has
                ? <span className="flex items-center gap-1 text-xs text-mint-ink"><Icon name="check" size={14} /> Đã thêm</span>
                : <button className="btn !px-3 !py-1 text-xs" onClick={() => addBankWord(w, lang)}><Icon name="plus" size={14} /> Thêm</button>}
            </div>
          )
        })}
      </div>
    </div>
  )
}

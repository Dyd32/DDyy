import { useMemo, useState } from 'react'
import GroupView from './GroupView'
import { allGroups, isCorrect } from './build'
import { scoreExam } from './score'

export default function Result({ exam, answers, setAnswers, onExit }) {
  const score = useMemo(() => scoreExam(exam, answers), [exam, answers])
  const [filter, setFilter] = useState('wrong')
  const [partF, setPartF] = useState('all')
  const [limit, setLimit] = useState(10)
  const parts = exam.sections.flatMap((s) => s.parts)
  const groups = allGroups(exam).filter((g) =>
    (partF === 'all' || g.part === partF) &&
    (filter === 'all' || g.questions.some((q) => !isCorrect(q, answers[q.n]))))
  const s = score.scaled
  const totalQ = allGroups(exam).reduce((n, g) => n + g.questions.length, 0)
  const correct = totalQ - score.wrong.length

  return (
    <div className="space-y-5">
      <div className="card p-6 text-center">
        <p className="text-xs uppercase tracking-widest text-mute">{exam.title} · Kết quả</p>
        <p className="mt-2 font-display text-5xl font-semibold">{s.total}<span className="text-2xl text-mute">/{s.max}</span></p>
        {exam.kind === 'hsk' && (
          <p className={`mt-2 inline-block rounded-full px-4 py-1 text-sm font-medium ${s.passed ? 'bg-mint-soft text-mint-ink' : 'bg-peach-soft text-peach-ink'}`}>
            {s.passed ? `Đạt ✓ (cần ${s.pass})` : `Chưa đạt (cần ${s.pass})`}
          </p>
        )}
        <p className="mt-2 text-sm text-mute">Đúng {correct}/{totalQ} câu{exam.kind === 'toeic-lr' ? ' · điểm quy đổi là ƯỚC LƯỢNG, đề thật có bảng quy đổi riêng' : ''}</p>
        <div className="mx-auto mt-5 grid max-w-xl gap-3 sm:grid-cols-3">
          {s.parts.map(([name, v, max]) => (
            <div key={name} className="rounded-2xl bg-soft p-3">
              <p className="text-xs text-mute">{name}</p>
              <p className="font-display text-2xl font-semibold">{v}<span className="text-sm text-mute">/{max}</span></p>
            </div>
          ))}
        </div>
      </div>

      <div className="card p-5">
        <p className="mb-3 text-sm font-medium">Tỉ lệ đúng theo từng phần</p>
        <div className="space-y-2.5">
          {parts.map((p) => {
            const x = score.byPart[p.id] || { correct: 0, total: 1 }
            const pct = Math.round((x.correct / x.total) * 100)
            return (
              <div key={p.id}>
                <div className="flex justify-between text-sm"><span>{p.name} <span className="text-mute">· {p.short}</span></span><span className="text-mute">{x.correct}/{x.total}</span></div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-soft">
                  <div className={`h-full rounded-full ${pct >= 75 ? 'bg-mint' : pct >= 50 ? 'bg-lav' : 'bg-peach'}`} style={{ width: `${pct}%` }} />
                </div>
              </div>
            )
          })}
        </div>
        <p className="mt-3 text-xs text-mute">Câu sai đã được lưu vào Sổ lỗi để luyện lại. Phần màu cam là phần cần ưu tiên ôn.</p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <h3 className="mr-auto font-display text-lg font-semibold">Xem lại bài làm</h3>
        <select className="field !w-auto !py-1.5 text-sm" value={partF} onChange={(e) => { setPartF(e.target.value); setLimit(10) }}>
          <option value="all">Tất cả các phần</option>
          {parts.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
        <div className="inline-flex rounded-full bg-soft p-1 text-sm">
          {[['wrong', 'Câu sai'], ['all', 'Tất cả']].map(([k, l]) => (
            <button key={k} onClick={() => setFilter(k)} className={`rounded-full px-4 py-1 ${filter === k ? 'bg-card font-medium shadow-sm' : 'text-mute'}`}>{l}</button>
          ))}
        </div>
      </div>

      {groups.length === 0 && <div className="card p-6 text-center text-mute">Không có câu sai nào ở phần này 🎉</div>}
      {groups.slice(0, limit).map((g) => (
        <div key={g.key} className="card p-4 sm:p-6">
          <GroupView exam={exam} group={g} answers={answers} reveal onSelfGrade={(n, v) => setAnswers((a) => ({ ...a, [n]: v }))} />
        </div>
      ))}

      {groups.length > limit && <div className="flex justify-center"><button className="btn" onClick={() => setLimit(limit + 10)}>Xem thêm ({groups.length - limit} nhóm câu)</button></div>}
      <div className="flex justify-center pb-6"><button className="btn btn-primary" onClick={onExit}>Về trang luyện thi</button></div>
    </div>
  )
}

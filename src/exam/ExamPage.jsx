import { useState } from 'react'
import { useStore } from '../lib/store'
import { MC_EXAMS, SW_EXAMS, getExam, newToeicMix } from './registry'
import { MockRunner, PracticeRunner } from './McRunner'
import { SpeakingRunner, WritingRunner } from './SwRunner'
import { voiceSummary } from './audio'

const TONE = { 'toeic-lr': 'bg-lav-soft text-lav-ink', hsk: 'bg-peach-soft text-peach-ink', 'toeic-sw': 'bg-mint-soft text-mint-ink' }

export default function ExamPage({ args = [] }) {
  // Hỗ trợ đường dẫn #exam/practice/<examId>/<partId> từ lộ trình và bài học
  const [run, setRun] = useState(() => {
    if (args[0] === 'practice' && getExam(args[1])) return { type: 'practice', exam: getExam(args[1]), partId: args[2] }
    return null
  })
  const attempts = useStore((s) => s.exam.attempts)
  const mistakes = useStore((s) => s.exam.mistakes)
  const sw = useStore((s) => s.exam.sw) || []
  const [tab, setTab] = useState('toeic')
  const exit = () => { setRun(null); if (location.hash !== '#exam') history.replaceState(null, '', '#exam'); window.scrollTo(0, 0) }

  if (run?.type === 'mock') return <MockRunner exam={run.exam} onExit={exit} />
  if (run?.type === 'practice') return <PracticeRunner exam={run.exam} partId={run.partId} onlyNs={run.onlyNs} onExit={exit} />
  if (run?.type === 'speaking') return <SpeakingRunner exam={run.exam} onExit={exit} />
  if (run?.type === 'writing') return <WritingRunner exam={run.exam} onExit={exit} />

  const start = (r) => { setRun(r); window.scrollTo(0, 0) }
  const voices = voiceSummary()
  const shown = MC_EXAMS.filter((e) => (tab === 'toeic' ? e.kind === 'toeic-lr' : e.kind === 'hsk'))

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="mb-1 text-xs font-medium uppercase tracking-wider text-lav-ink">TOEIC · HSK</p>
          <h1 className="font-display text-[26px] font-semibold leading-tight tracking-tight">Luyện thi</h1>
          <p className="text-sm text-mute">Đề do LingoMix tự soạn, bám đúng cấu trúc đề TOEIC (IIG/ETS) và HSK 3.0. Có thi thử bấm giờ và luyện từng phần kèm giải thích.</p>
        </div>
        <div className="inline-flex rounded-full bg-soft p-1 text-sm">
          {[['toeic', 'TOEIC'], ['hsk', 'HSK']].map(([k, l]) => (
            <button key={k} onClick={() => setTab(k)} className={`rounded-full px-5 py-1.5 ${tab === k ? 'bg-card font-medium shadow-sm' : 'text-mute'}`}>{l}</button>
          ))}
        </div>
      </div>

      {!voices.natural && (
        <p className="rounded-2xl bg-lav-soft px-4 py-3 text-sm text-lav-ink">
          💡 Mẹo: mở web bằng <b>Microsoft Edge</b> để có giọng đọc "Natural" (Anh–Mỹ–Úc–Trung) nghe giống người thật hơn rất nhiều so với giọng máy mặc định.
          {tab === 'hsk' && voices.zh === 0 && ' Máy bạn chưa có giọng tiếng Trung: vào Settings → Time & language → Speech → Add voices → Chinese (Simplified).'}
        </p>
      )}

      {tab === 'toeic' && (
        <div className="relative overflow-hidden rounded-3xl bg-lav p-6 text-lav-deep">
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/20" />
          <div className="pointer-events-none absolute -bottom-12 right-24 h-32 w-32 rounded-full bg-white/10" />
          <p className="text-xs font-medium uppercase tracking-wider opacity-70">Mới · mỗi lần một tổ hợp khác</p>
          <p className="mt-1 font-display text-2xl font-semibold">🎲 Đề trộn ngẫu nhiên</p>
          <p className="mt-1 max-w-xl text-sm opacity-80">Mỗi lần bấm, web bốc ngẫu nhiên từng nhóm câu từ {MC_EXAMS.filter((e) => e.kind === 'toeic-lr').length} đề hiện có để ghép thành một đề 200 câu mới, giữ nguyên cấu trúc thi thật.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button className="btn !border-0 !bg-lav-deep !text-lav" onClick={() => start({ type: 'mock', exam: newToeicMix() })}>Tạo đề & thi thử</button>
            {['P2', 'P5', 'P7'].map((pid) => (
              <button key={pid} className="btn !border-lav-deep/20 !bg-white/30 !text-lav-deep" onClick={() => start({ type: 'practice', exam: newToeicMix(), partId: pid })}>Luyện {pid} trộn</button>
            ))}
          </div>
        </div>
      )}

      {shown.map((exam) => {
        const last = attempts.find((a) => a.examId === exam.id)
        const wrongNs = Object.keys(mistakes[exam.id] || {}).map(Number)
        return (
          <div key={exam.id} className="card p-5">
            <div className="flex flex-wrap items-start gap-3">
              <span className={`rounded-xl px-3 py-1 text-sm font-medium ${TONE[exam.kind]}`}>{exam.kind === 'hsk' ? `HSK ${exam.level}` : 'L&R'}</span>
              <div className="min-w-0 flex-1">
                <p className="font-medium">{exam.title}</p>
                <p className="text-sm text-mute">{exam.desc}</p>
              </div>
              {last && <span className="rounded-full bg-soft px-3 py-1 text-sm">Lần gần nhất: <b>{last.scaled.total}</b>/{last.scaled.max}</span>}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button className="btn btn-primary" onClick={() => start({ type: 'mock', exam })}>🕒 Thi thử cả đề</button>
              {wrongNs.length > 0 && <button className="btn" onClick={() => start({ type: 'practice', exam, onlyNs: wrongNs })}>📕 Luyện lại {wrongNs.length} câu sai</button>}
            </div>
            <p className="mt-4 mb-2 text-xs text-mute">Hoặc luyện từng phần (nghe lại thoải mái, xem đáp án ngay):</p>
            <div className="flex flex-wrap gap-1.5">
              {exam.sections.flatMap((s) => s.parts.map((p) => (
                <button key={p.id} onClick={() => start({ type: 'practice', exam, partId: p.id })}
                  className="chip border-line bg-soft text-sm hover:border-lav">
                  <b>{exam.kind === 'hsk' ? `${s.name.split(' ')[0]} ${p.name}` : p.name.split(' · ')[0]}</b>
                  <span className="text-mute">{p.short}</span>
                </button>
              )))}
            </div>
          </div>
        )
      })}

      {tab === 'toeic' && SW_EXAMS.map((exam) => {
        const lastS = sw.find((x) => x.examId === exam.id && x.skill === 'speaking')
        const lastW = sw.find((x) => x.examId === exam.id && x.skill === 'writing')
        return (
          <div key={exam.id} className="card p-5">
            <div className="flex flex-wrap items-start gap-3">
              <span className={`rounded-xl px-3 py-1 text-sm font-medium ${TONE[exam.kind]}`}>S&W</span>
              <div className="min-w-0 flex-1">
                <p className="font-medium">{exam.title}</p>
                <p className="text-sm text-mute">{exam.desc}</p>
              </div>
            </div>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              <button className="card flex items-center gap-3 p-4 text-left transition hover:border-lav" onClick={() => start({ type: 'speaking', exam })}>
                <span className="text-3xl">🎙️</span>
                <span><b>Speaking</b> · 11 câu<br /><span className="text-sm text-mute">Ghi âm, hẹn giờ như thi thật{lastS ? ` · lần trước ${lastS.score}/200` : ''}</span></span>
              </button>
              <button className="card flex items-center gap-3 p-4 text-left transition hover:border-lav" onClick={() => start({ type: 'writing', exam })}>
                <span className="text-3xl">✍️</span>
                <span><b>Writing</b> · 8 câu<br /><span className="text-sm text-mute">Viết câu, e-mail, bài luận{lastW ? ` · lần trước ${lastW.score}/200` : ''}</span></span>
              </button>
            </div>
          </div>
        )
      })}

      {attempts.length > 0 && (
        <div className="card p-5">
          <p className="mb-3 text-sm font-medium">Lịch sử thi thử</p>
          <ul className="divide-y divide-line text-sm">
            {attempts.slice(0, 10).map((a) => {
              const e = MC_EXAMS.find((x) => x.id === a.examId)
              return (
                <li key={a.id} className="flex items-center justify-between py-2">
                  <span>{e?.title || a.examId}<span className="ml-2 text-mute">{new Date(a.date).toLocaleString('vi-VN')}</span></span>
                  <b>{a.scaled.total}/{a.scaled.max}</b>
                </li>
              )
            })}
          </ul>
        </div>
      )}

      <div className="card p-4 text-sm text-mute">
        <p><b className="text-ink">Lưu ý bản quyền:</b> đề thi thật của ETS/IIG và Hanban/CTI có bản quyền nên không được sao chép. Đề ở đây được soạn mới hoàn toàn theo đúng cấu trúc, dạng câu hỏi và độ khó tương đương.
          {tab === 'toeic' ? ' Điểm quy đổi TOEIC chỉ là ước lượng.' : ' Đề HSK theo cấu trúc HSK 3.0 (thi chính thức từ 13/12/2026).'}</p>
      </div>
    </div>
  )
}

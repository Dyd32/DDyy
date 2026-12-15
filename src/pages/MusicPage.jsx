import { useEffect, useMemo, useRef, useState } from 'react'
import Icon from '../components/Icon'
import { PageHeader } from '../components/Layout'
import { useStore, setState, uid, today } from '../lib/store'
import { hasHan, segment, toPinyin } from '../lib/text'
import { autoAddMany } from '../lib/autoadd'
import { Seg } from './DictationPage'

const STOP = new Set('a an the and or but of to in on at for with is are was were be been am i you he she it we they me my your his her our their this that these those do does did not no so if as by from up out just oh yeah la na ooh'.split(' '))
const LEVEL = { easy: 0.12, medium: 0.25, hard: 0.4 }

// Lấy mã video từ link YouTube
export function youtubeId(url) {
  const m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/)
  return m ? m[1] : null
}

// Số ngẫu nhiên có hạt giống (để cùng bài + cùng độ khó thì đục lỗ giống nhau)
function rng(seed) {
  let h = 2166136261
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296 }
}

/** Tách lời thành dòng → token; đánh dấu token nào thành ô trống */
function buildGaps(lyrics, lang, level, seed) {
  const rand = rng(seed + level)
  let gapId = 0
  return lyrics.split('\n').map((line) => {
    if (!line.trim()) return []
    const parts = lang === 'zh'
      ? (() => { const seg = new Intl.Segmenter('zh', { granularity: 'word' }); return [...seg.segment(line)].map((s) => ({ t: s.segment, word: s.isWordLike && hasHan(s.segment) })) })()
      : line.split(/(\s+|[,.!?;:"()—-]+)/).filter((x) => x !== '').map((t) => ({ t, word: /^[A-Za-z']+$/.test(t) }))
    return parts.map((p) => {
      const eligible = p.word && (lang === 'zh' ? true : p.t.length >= 3 && !STOP.has(p.t.toLowerCase()))
      if (eligible && rand() < LEVEL[level]) return { ...p, gap: gapId++ }
      return p
    })
  })
}

const norm = (s) => s.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9'㐀-鿿]/g, '')

function useYouTube(videoId, el) {
  const player = useRef(null)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    if (!videoId || !el.current) return
    let cancelled = false
    // YouTube thay thế phần tử được đưa vào bằng iframe, nên tạo một div con riêng (React không quản lý)
    const host = document.createElement('div')
    el.current.appendChild(host)
    const wrap = el.current
    const create = () => {
      if (cancelled) return
      player.current = new window.YT.Player(host, {
        videoId, width: '100%', height: '100%',
        playerVars: { rel: 0, modestbranding: 1, playsinline: 1 },
        events: { onReady: () => !cancelled && setReady(true) },
      })
    }
    if (window.YT?.Player) create()
    else {
      const prev = window.onYouTubeIframeAPIReady
      window.onYouTubeIframeAPIReady = () => { prev?.(); create() }
      if (!document.getElementById('yt-api')) {
        const s = document.createElement('script')
        s.id = 'yt-api'; s.src = 'https://www.youtube.com/iframe_api'
        document.body.appendChild(s)
      }
    }
    return () => { cancelled = true; try { player.current?.destroy() } catch { /* */ } wrap.innerHTML = ''; setReady(false) }
  }, [videoId]) // eslint-disable-line react-hooks/exhaustive-deps
  return { player, ready }
}

export default function MusicPage() {
  const songs = useStore((s) => s.songs) || []
  const [current, setCurrent] = useState(null)
  const [adding, setAdding] = useState(false)
  const song = songs.find((s) => s.id === current)

  return (
    <div>
      <PageHeader eyebrow="Luyện nghe" title="Nghe nhạc điền từ"
        subtitle="Dán link YouTube và lời bài hát bạn thích, web sẽ đục lỗ một số từ để bạn nghe và điền. Nhạc Anh hay nhạc Hoa đều được."
        actions={!song && <button className="btn btn-primary" onClick={() => setAdding(true)}><Icon name="plus" size={16} /> Thêm bài hát</button>} />

      {adding && <AddSong onDone={(id) => { setAdding(false); if (id) setCurrent(id) }} />}

      {song ? <Player key={song.id} song={song} onBack={() => setCurrent(null)} /> : !adding && (
        songs.length === 0 ? (
          <div className="card mx-auto max-w-2xl p-8 text-center">
            <p className="text-5xl">🎧</p>
            <p className="mt-3 font-display text-xl font-semibold">Chưa có bài hát nào</p>
            <p className="mx-auto mt-1 max-w-md text-sm text-mute">Chọn một bài bạn thích trên YouTube, copy link, rồi dán kèm lời bài hát (lấy từ trang lời bài hát có bản quyền hoặc phần mô tả video). Lời chỉ lưu trong trình duyệt của bạn.</p>
            <button className="btn btn-primary mt-5" onClick={() => setAdding(true)}>Thêm bài hát đầu tiên</button>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {songs.map((s) => {
              const id = youtubeId(s.url)
              return (
                <button key={s.id} onClick={() => setCurrent(s.id)} className="card group overflow-hidden text-left transition hover:-translate-y-0.5 hover:border-lav">
                  <div className="relative aspect-video bg-soft">
                    {id && <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" className="h-full w-full object-cover" />}
                    <span className="absolute inset-0 grid place-items-center bg-black/0 transition group-hover:bg-black/25"><span className="grid h-12 w-12 place-items-center rounded-full bg-white/90 text-lav-deep opacity-0 transition group-hover:opacity-100"><Icon name="play" /></span></span>
                    <span className="absolute left-2 top-2 rounded-full bg-black/60 px-2 py-0.5 text-xs text-white">{s.lang === 'zh' ? '🇨🇳 Tiếng Trung' : '🇬🇧 Tiếng Anh'}</span>
                  </div>
                  <div className="p-4">
                    <p className="truncate font-medium">{s.title}</p>
                    <p className="text-xs text-mute">{s.best ? `Điểm cao nhất ${s.best}%` : 'Chưa luyện'} · {s.lyrics.split('\n').filter(Boolean).length} dòng</p>
                  </div>
                </button>
              )
            })}
          </div>
        )
      )}
    </div>
  )
}

function AddSong({ onDone }) {
  const [f, setF] = useState({ title: '', url: '', lyrics: '' })
  const [err, setErr] = useState('')
  const save = (e) => {
    e.preventDefault()
    if (!youtubeId(f.url)) return setErr('Link YouTube chưa đúng. Ví dụ: https://www.youtube.com/watch?v=xxxxxxxxxxx')
    if (f.lyrics.trim().split(/\s+/).length < 10) return setErr('Hãy dán lời bài hát (ít nhất vài câu).')
    const id = uid()
    const lang = hasHan(f.lyrics) ? 'zh' : 'en'
    setState((s) => ({ songs: [{ id, title: f.title.trim() || 'Bài hát không tên', url: f.url.trim(), lyrics: f.lyrics.trim(), lang, added: today() }, ...(s.songs || [])] }))
    onDone(id)
  }
  return (
    <form onSubmit={save} className="card pop mb-6 space-y-3 p-5">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm"><span className="text-mute">Tên bài hát</span><input className="field mt-1" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} placeholder="Tên bài – Ca sĩ" /></label>
        <label className="text-sm"><span className="text-mute">Link YouTube</span><input className="field mt-1" value={f.url} onChange={(e) => { setF({ ...f, url: e.target.value }); setErr('') }} placeholder="https://www.youtube.com/watch?v=…" /></label>
      </div>
      <label className="block text-sm"><span className="text-mute">Lời bài hát (mỗi câu một dòng)</span>
        <textarea className="field mt-1 min-h-[200px] font-mono text-sm" value={f.lyrics} onChange={(e) => { setF({ ...f, lyrics: e.target.value }); setErr('') }} placeholder="Dán lời bài hát vào đây…" /></label>
      {err && <p className="text-sm text-peach-ink">{err}</p>}
      <div className="flex justify-end gap-2"><button type="button" className="btn btn-ghost" onClick={() => onDone(null)}>Huỷ</button><button className="btn btn-primary">Lưu bài hát</button></div>
    </form>
  )
}

function Player({ song, onBack }) {
  const box = useRef(null)
  const { player, ready } = useYouTube(youtubeId(song.url), box)
  const [level, setLevel] = useState('medium')
  const [seed, setSeed] = useState(song.id)
  const lines = useMemo(() => buildGaps(song.lyrics, song.lang, level, seed), [song, level, seed])
  const gaps = lines.flat().filter((p) => p.gap !== undefined)
  const [ans, setAns] = useState({})
  const [revealed, setRevealed] = useState(false)
  const [added, setAdded] = useState('')
  useEffect(() => { setAns({}); setRevealed(false); setAdded('') }, [level, seed])

  const correct = gaps.filter((g) => norm(ans[g.gap] || '') === norm(g.t)).length
  const pct = gaps.length ? Math.round((correct / gaps.length) * 100) : 0
  const ctl = (fn) => { try { fn(player.current) } catch { /* */ } }

  const finish = () => {
    setRevealed(true)
    setState((s) => ({
      songs: (s.songs || []).map((x) => (x.id === song.id ? { ...x, best: Math.max(x.best || 0, pct) } : x)),
      activity: { ...s.activity, [today()]: (s.activity[today()] || 0) + 1 },
    }))
  }
  const missed = [...new Set(gaps.filter((g) => norm(ans[g.gap] || '') !== norm(g.t)).map((g) => g.t))]
  const addMissed = async () => { setAdded('Đang thêm…'); const r = await autoAddMany(missed, song.lang); setAdded(`Đã thêm ${r.added} từ ✓`) }
  const remove = () => { if (confirm(`Xoá bài "${song.title}"?`)) { setState((s) => ({ songs: (s.songs || []).filter((x) => x.id !== song.id) })); onBack() } }

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div className="space-y-4 lg:sticky lg:top-6 lg:self-start">
        <button className="btn btn-ghost" onClick={onBack}>← Tất cả bài hát</button>
        <div ref={box} className="aspect-video overflow-hidden rounded-2xl bg-black [&_iframe]:h-full [&_iframe]:w-full" />
        <div className="card flex flex-wrap items-center gap-2 p-3">
          <button className="btn text-sm" disabled={!ready} onClick={() => ctl((p) => p.seekTo(Math.max(0, p.getCurrentTime() - 5), true))}>⏪ 5 giây</button>
          <button className="btn btn-primary text-sm" disabled={!ready} onClick={() => ctl((p) => (p.getPlayerState() === 1 ? p.pauseVideo() : p.playVideo()))}>⏯ Phát / Dừng</button>
          <select className="field !w-auto !py-1.5 text-sm" disabled={!ready} defaultValue="1" onChange={(e) => ctl((p) => p.setPlaybackRate(+e.target.value))}>
            <option value="0.75">0.75×</option><option value="1">1×</option>
          </select>
          {!ready && <span className="text-xs text-mute">Đang tải video…</span>}
        </div>
        <div className="card space-y-3 p-4">
          <p className="font-medium">{song.title}</p>
          <Seg value={level} onChange={setLevel} items={[['easy', 'Dễ'], ['medium', 'Vừa'], ['hard', 'Khó']]} />
          <div className="flex items-center gap-3">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-soft"><div className="h-full rounded-full bg-mint transition-all" style={{ width: `${pct}%` }} /></div>
            <span className="text-sm"><b>{correct}</b>/{gaps.length}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {!revealed ? <button className="btn btn-primary text-sm" onClick={finish}>Nộp & xem đáp án</button>
              : <span className="rounded-full bg-mint-soft px-3 py-1 text-sm font-medium text-mint-ink">Điểm: {pct}%</span>}
            <button className="btn text-sm" onClick={() => setSeed(Math.random().toString(36))}><Icon name="refresh" size={14} /> Đục lỗ khác</button>
            {revealed && missed.length > 0 && !added && <button className="btn text-sm" onClick={addMissed}><Icon name="plus" size={14} /> Thêm {missed.length} từ sai vào thẻ</button>}
            {added && <span className="text-sm text-mint-ink">{added}</span>}
            <button className="btn btn-ghost ml-auto text-sm" onClick={remove}><Icon name="trash" size={14} /></button>
          </div>
          <p className="text-xs text-mute">Mẹo: gõ xong một ô, bấm Tab để sang ô tiếp theo. Ô chuyển xanh là đúng.</p>
        </div>
      </div>

      <div className={`card p-5 sm:p-7 ${song.lang === 'zh' ? 'han text-xl' : 'text-[17px]'} leading-[2.4]`}>
        {lines.map((line, i) => (
          <div key={i} className={line.length ? '' : 'h-4'}>
            {line.map((p, j) => {
              if (p.gap === undefined) return <span key={j}>{p.t}</span>
              const v = ans[p.gap] || ''
              const ok = norm(v) === norm(p.t)
              const w = Math.max(3, p.t.length) * (song.lang === 'zh' ? 1.3 : 0.62)
              if (revealed && !ok) return <span key={j} className="mx-0.5 rounded bg-peach-soft px-1 text-peach-ink" title={`Bạn điền: ${v || '(trống)'}`}>{p.t}</span>
              return (
                <input key={j} value={v} disabled={revealed} spellCheck={false} lang={song.lang === 'zh' ? 'zh-CN' : 'en'}
                  onChange={(e) => setAns((a) => ({ ...a, [p.gap]: e.target.value }))}
                  style={{ width: `${w + 1}em` }}
                  className={`mx-0.5 rounded-md border-b-2 bg-soft px-1 text-center outline-none transition ${ok ? 'border-mint bg-mint-soft text-mint-ink' : 'border-lav focus:bg-lav-soft'}`} />
              )
            })}
            {song.lang === 'zh' && revealed && line.length > 0 && <div className="-mt-2 text-xs leading-normal text-mute">{toPinyin(line.map((p) => p.t).join(''))}</div>}
          </div>
        ))}
      </div>
    </div>
  )
}

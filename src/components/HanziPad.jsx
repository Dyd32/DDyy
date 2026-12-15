import { useEffect, useRef, useState } from 'react'
import HanziWriter from 'hanzi-writer'
import Icon from './Icon'

const COLORS = () => {
  const dark = document.documentElement.classList.contains('dark')
  return {
    strokeColor: dark ? '#E8E6E3' : '#2A2733',
    outlineColor: dark ? '#2F3440' : '#E6DFD3',
    highlightColor: '#7CE0B5',
    drawingColor: '#B9A6FF',
    radicalColor: '#FFB38A',
  }
}

/**
 * Khung viết 1 chữ Hán với ô ly 田字格.
 * mode: 'watch' (xem mẫu) | 'trace' (tô theo) | 'recall' (viết nhớ)
 * onDone({ mistakes, hinted })
 */
export default function HanziPad({ char, mode, size = 280, onDone }) {
  const box = useRef(null)
  const writer = useRef(null)
  const hinted = useRef(false)
  const [err, setErr] = useState('')
  const [msg, setMsg] = useState('')

  useEffect(() => {
    if (!box.current) return
    box.current.innerHTML = ''
    hinted.current = false
    setErr(''); setMsg('')
    const w = HanziWriter.create(box.current, char, {
      width: size, height: size, padding: 18,
      ...COLORS(),
      showOutline: mode !== 'recall',
      showCharacter: mode === 'watch',
      strokeAnimationSpeed: 1.1,
      delayBetweenStrokes: 220,
      showHintAfterMisses: mode === 'recall' ? 3 : 2,
      highlightOnComplete: true,
      onLoadCharDataError: () => setErr('Không tải được dữ liệu nét chữ (cần mạng).'),
    })
    writer.current = w
    if (mode === 'watch') w.loopCharacterAnimation()
    else startQuiz(w)
    return () => { try { w.cancelQuiz?.(); w.pauseAnimation?.() } catch { /* */ } }
  }, [char, mode, size]) // eslint-disable-line react-hooks/exhaustive-deps

  function startQuiz(w = writer.current) {
    w?.quiz({
      onMistake: (s) => { if (s.mistakesOnStroke >= 2) setMsg(`Nét ${s.strokeNum + 1} chưa đúng, thử lại nhé`) },
      onCorrectStroke: () => setMsg(''),
      onComplete: (s) => onDone?.({ mistakes: s.totalMistakes, hinted: hinted.current }),
    })
  }

  const watch = () => {
    if (mode === 'watch') return writer.current?.animateCharacter()
    if (mode === 'recall') hinted.current = true
    writer.current?.cancelQuiz()
    writer.current?.showCharacter()
    writer.current?.animateCharacter({
      onComplete: () => {
        writer.current?.hideCharacter()
        if (mode === 'recall') writer.current?.hideOutline()
        startQuiz()
      },
    })
  }

  const hint = () => {
    hinted.current = true
    writer.current?.showOutline()
    setTimeout(() => mode === 'recall' && writer.current?.hideOutline(), 1500)
  }
  const restart = () => {
    hinted.current = false
    setMsg('')
    if (mode === 'watch') writer.current?.animateCharacter()
    else startQuiz()
  }

  return (
    <div className="flex flex-col items-center">
      <div className="relative rounded-2xl border border-line bg-card" style={{ width: size, height: size }}>
        <svg className="pointer-events-none absolute inset-0" width={size} height={size} aria-hidden="true">
          <g stroke="var(--c-line)" strokeWidth="1" strokeDasharray="5 6">
            <line x1="0" y1="0" x2={size} y2={size} />
            <line x1={size} y1="0" x2="0" y2={size} />
            <line x1={size / 2} y1="0" x2={size / 2} y2={size} />
            <line x1="0" y1={size / 2} x2={size} y2={size / 2} />
          </g>
        </svg>
        <div ref={box} className="relative touch-none" />
      </div>
      <p className="mt-2 h-5 text-sm text-peach-ink">{err || msg}</p>
      <div className="mt-1 flex gap-2">
        <button className="btn btn-ghost" onClick={watch}><Icon name="play" size={16} /> Xem mẫu</button>
        {mode !== 'watch' && <button className="btn btn-ghost" onClick={hint}><Icon name="bulb" size={16} /> Gợi ý</button>}
        <button className="btn btn-ghost" onClick={restart}><Icon name="refresh" size={16} /> Viết lại</button>
      </div>
    </div>
  )
}

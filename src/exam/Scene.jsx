import { useState } from 'react'
// Tranh minh hoạ tự vẽ cho TOEIC Part 1 / Speaking / Writing (thay cho ảnh chụp có bản quyền).
const SKIN = ['#e9c4a4', '#c99a74', '#f1d3b8', '#a87452']
const HAIR = ['#2b2522', '#5a3b28', '#1d1d1f', '#8a6a4a']

function Person({ x, y, s = 1, skin = 0, hair = 0, shirt = '#5b6b8c', pants = '#3a3f4b', sit = false, armUp = false, long = false, children }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {sit ? (
        <>
          <rect x="-14" y="44" width="34" height="12" rx="5" fill={pants} />
          <rect x="12" y="50" width="10" height="34" rx="4" fill={pants} />
          <rect x="10" y="82" width="18" height="6" rx="3" fill="#222" />
        </>
      ) : (
        <>
          <rect x="-11" y="50" width="10" height="46" rx="4" fill={pants} />
          <rect x="1" y="50" width="10" height="46" rx="4" fill={pants} />
          <rect x="-13" y="94" width="13" height="6" rx="3" fill="#222" />
          <rect x="1" y="94" width="13" height="6" rx="3" fill="#222" />
        </>
      )}
      <rect x="-15" y="4" width="30" height="50" rx="10" fill={shirt} />
      {long && <path d="M-13 -22 q13 -14 26 0 v22 h-26z" fill={HAIR[hair]} />}
      <circle cx="0" cy="-10" r="12" fill={SKIN[skin]} />
      <path d={long ? 'M-12 -12 q12 -18 24 0 q-6 -8 -12 -6 q-6 -2 -12 6z' : 'M-12 -12 q12 -16 24 0 q-12 -6 -24 0z'} fill={HAIR[hair]} />
      {armUp
        ? <rect x="10" y="-30" width="8" height="42" rx="4" fill={shirt} transform="rotate(10 14 10)" />
        : <rect x="11" y="8" width="8" height="34" rx="4" fill={shirt} transform="rotate(-35 15 10)" />}
      <rect x="-19" y="8" width="8" height="34" rx="4" fill={shirt} transform="rotate(20 -15 10)" />
      {children}
    </g>
  )
}

const Plant = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-10 0 h20 l-3 18 h-14z" fill="#b07a55" />
    <ellipse cx="-6" cy="-8" rx="6" ry="12" fill="#5d8f5e" transform="rotate(-25 -6 -8)" />
    <ellipse cx="6" cy="-10" rx="6" ry="13" fill="#6fa16c" transform="rotate(20 6 -10)" />
    <ellipse cx="0" cy="-14" rx="5" ry="12" fill="#4f7f52" />
  </g>
)

const Box = ({ x, y, w = 40, h = 30, c = '#c9a77c' }) => (
  <g><rect x={x} y={y} width={w} height={h} fill={c} stroke="#8d6f4b" strokeWidth="1.2" /><line x1={x} y1={y + 6} x2={x + w} y2={y + 6} stroke="#8d6f4b" strokeWidth="1" /><rect x={x + w / 2 - 4} y={y} width="8" height={h} fill="#e3cfa9" opacity=".7" /></g>
)

const Bike = ({ x, y, c = '#5b6b8c' }) => (
  <g transform={`translate(${x} ${y})`} fill="none" stroke={c} strokeWidth="3" strokeLinecap="round">
    <circle cx="0" cy="0" r="18" stroke="#333" />
    <circle cx="52" cy="0" r="18" stroke="#333" />
    <path d="M0 0 L20 -26 L44 -26 L52 0 M20 -26 L26 0 L44 -26 M26 0 L0 0" />
    <path d="M44 -26 L42 -36 h8 M18 -30 h10" stroke="#333" />
  </g>
)

const SCENES = {
  typing: (
    <>
      <rect width="480" height="300" fill="#eceff3" />
      <rect x="300" y="30" width="140" height="110" fill="#d7e3ee" stroke="#b9c3cf" strokeWidth="6" />
      <line x1="370" y1="30" x2="370" y2="140" stroke="#b9c3cf" strokeWidth="4" />
      <rect y="230" width="480" height="70" fill="#d9d4cc" />
      <rect x="150" y="98" width="12" height="70" rx="4" fill="#4a4f5a" />
      <rect x="150" y="162" width="62" height="9" rx="3" fill="#4a4f5a" />
      <rect x="176" y="171" width="8" height="70" fill="#4a4f5a" /><rect x="156" y="238" width="48" height="6" rx="3" fill="#4a4f5a" />
      <Person x={185} y={110} sit skin={2} hair={1} shirt="#7d93b5" long />
      <rect x="200" y="170" width="250" height="12" fill="#8a6f55" />
      <rect x="210" y="182" width="10" height="80" fill="#6f5843" /><rect x="430" y="182" width="10" height="80" fill="#6f5843" />
      <path d="M250 168 l6 -38 h56 l-6 38z" fill="#3c4250" /><rect x="222" y="166" width="90" height="5" rx="2" fill="#555c6a" />
      <rect x="340" y="150" width="16" height="20" rx="3" fill="#f4f4f4" stroke="#999" />
      <Plant x={405} y={152} s={0.9} />
    </>
  ),
  watering: (
    <>
      <rect width="480" height="300" fill="#eef1ec" />
      <rect x="60" y="30" width="230" height="120" fill="#dbe8e2" stroke="#bcc8c0" strokeWidth="6" />
      <line x1="175" y1="30" x2="175" y2="150" stroke="#bcc8c0" strokeWidth="4" />
      <rect x="50" y="150" width="260" height="12" fill="#a8a29a" />
      <Plant x={95} y={132} /><Plant x={150} y={132} s={1.1} /><Plant x={210} y={132} s={0.9} /><Plant x={262} y={132} />
      <rect y="250" width="480" height="50" fill="#cfc8bd" />
      <Person x={350} y={150} skin={0} hair={0} shirt="#6c8f6e" pants="#4a4a52" />
      <g transform="translate(300 120)">
        <path d="M0 10 h30 v24 h-30z" fill="#6f8fa8" /><path d="M0 16 l-28 -12 l2 -4 l28 10z" fill="#6f8fa8" />
        <path d="M30 14 q14 0 12 14" fill="none" stroke="#6f8fa8" strokeWidth="4" />
        <path d="M-26 2 q-4 10 -8 16 M-24 4 q-2 12 -4 18" stroke="#8fb7d6" strokeWidth="2" fill="none" />
      </g>
    </>
  ),
  meeting: (
    <>
      <rect width="480" height="300" fill="#eef0f4" />
      <rect x="320" y="40" width="130" height="90" fill="#fff" stroke="#9aa3b0" strokeWidth="3" />
      <rect x="336" y="96" width="14" height="22" fill="#7f93b8" /><rect x="358" y="80" width="14" height="38" fill="#7f93b8" /><rect x="380" y="66" width="14" height="52" fill="#b9a6ff" /><rect x="402" y="56" width="14" height="62" fill="#7f93b8" />
      <line x1="385" y1="130" x2="385" y2="200" stroke="#777" strokeWidth="4" />
      <Person x={300} y={120} skin={1} hair={2} shirt="#4f5d75" armUp />
      <ellipse cx="170" cy="210" rx="140" ry="30" fill="#9c7f63" />
      <rect x="160" y="236" width="20" height="50" fill="#6f5843" />
      <Person x={70} y={140} sit s={0.85} skin={0} hair={3} shirt="#a86a5a" long />
      <Person x={150} y={128} sit s={0.8} skin={3} hair={2} shirt="#5e7f8f" />
      <Person x={230} y={136} sit s={0.85} skin={2} hair={1} shirt="#8f7fb0" long />
      <rect x="110" y="196" width="24" height="14" fill="#fff" stroke="#999" /><rect x="200" y="200" width="26" height="12" fill="#fff" stroke="#999" />
      <rect x="150" y="190" width="10" height="14" rx="2" fill="#f2f2f2" stroke="#999" />
    </>
  ),
  warehouse: (
    <>
      <rect width="480" height="300" fill="#ebe9e5" />
      <rect y="250" width="480" height="50" fill="#bdb6aa" />
      {[30, 250].map((sx) => (
        <g key={sx}>
          <rect x={sx} y="40" width="8" height="210" fill="#5b6470" /><rect x={sx + 192} y="40" width="8" height="210" fill="#5b6470" />
          {[110, 180, 248].map((yy) => <rect key={yy} x={sx} y={yy} width="200" height="7" fill="#7b8590" />)}
          <Box x={sx + 14} y={70} /><Box x={sx + 58} y={70} w={50} /><Box x={sx + 112} y={80} w={36} h={30} c="#d6b98f" />
          <Box x={sx + 14} y={140} w={56} h={40} /><Box x={sx + 76} y={150} /><Box x={sx + 122} y={140} w={56} h={40} c="#d6b98f" />
          <Box x={sx + 20} y={208} w={60} h={40} c="#d6b98f" /><Box x={sx + 90} y={213} w={44} h={35} />
        </g>
      ))}
      <g transform="translate(232 170)">
        <rect x="0" y="0" width="6" height="80" fill="#444" /><rect x="0" y="74" width="34" height="6" fill="#444" />
        <circle cx="10" cy="82" r="8" fill="#333" />
        <Box x={8} y={44} w={28} h={30} /><Box x={8} y={16} w={26} h={28} c="#d6b98f" />
      </g>
    </>
  ),
  ladder: (
    <>
      <rect width="480" height="300" fill="#f0eee9" />
      <rect x="60" y="20" width="360" height="12" fill="#ddd" />
      <path d="M210 32 l-14 18 h48 l-14 -18z" fill="#cfcfcf" /><ellipse cx="220" cy="54" rx="18" ry="6" fill="#fff6c9" />
      <rect y="255" width="480" height="45" fill="#c7bfb2" />
      <g stroke="#8a8f98" strokeWidth="6"><line x1="170" y1="255" x2="205" y2="110" /><line x1="250" y1="255" x2="225" y2="110" /></g>
      {[230, 200, 170, 140].map((yy, i) => <line key={yy} x1={176 + i * 7} y1={yy} x2={244 - i * 6} y2={yy} stroke="#8a8f98" strokeWidth="5" />)}
      <Person x={216} y={60} s={0.95} skin={1} hair={0} shirt="#c47a4a" pants="#45506a" armUp />
      <rect x="300" y="226" width="34" height="30" rx="4" fill="#7a8fa6" /><ellipse cx="317" cy="226" rx="17" ry="5" fill="#9fb4c9" />
      <rect x="345" y="248" width="60" height="6" fill="#999" />
    </>
  ),
  bicycles: (
    <>
      <rect width="480" height="300" fill="#e8eef2" />
      <rect x="20" y="30" width="440" height="150" fill="#d5cfc6" />
      {[50, 140, 230, 320, 400].map((x) => <rect key={x} x={x} y="60" width="50" height="70" fill="#a9bccb" stroke="#8a8f98" strokeWidth="3" />)}
      <rect y="180" width="480" height="120" fill="#bfc3c7" />
      <line x1="0" y1="215" x2="480" y2="215" stroke="#7b8590" strokeWidth="4" />
      {Array.from({ length: 13 }).map((_, i) => <line key={i} x1={20 + i * 36} y1="215" x2={20 + i * 36} y2="262" stroke="#7b8590" strokeWidth="3" />)}
      <Bike x={60} y={258} c="#b05a4a" /><Bike x={150} y={258} c="#4a6fb0" /><Bike x={240} y={258} c="#4f8f5e" /><Bike x={330} y={258} c="#8a6fb0" />
      <circle cx="440" cy="120" r="34" fill="#7fa07a" /><rect x="436" y="150" width="8" height="40" fill="#6f5843" />
    </>
  ),
}

// Ảnh thật từ Pexels (giấy phép Pexels: dùng miễn phí). Mất mạng thì hiện tranh vẽ thay thế.
const px = (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1000`
export const PHOTOS = {
  typing: { src: px(806835), by: 'Pexels' },
  spraying: { src: px(9507280), by: 'ROCKETMANN TEAM / Pexels', fallback: 'watering' },
  meeting: { src: px(7433847), by: 'Vlada Karpovich / Pexels' },
  warehouse: { src: px(4487363), by: 'Tiger Lily / Pexels' },
  waiter: { src: px(3769740), by: 'Andrea Piacquadio / Pexels' },
  bicycles: { src: px(2002051), by: 'lucas souza / Pexels' },
  chef: { src: px(4253133), by: 'Pexels' },
  library: { src: px(7092523), by: 'Pexels' },
  airport: { src: px(6726195), by: 'Pexels' },
  construction: { src: px(18111488), by: 'Pexels' },
  cashier: { src: px(4173320), by: 'Pexels' },
  boats: { src: px(15964419), by: 'Pexels' },
}

function Drawing({ name, className }) {
  return (
    <svg viewBox="0 0 480 300" className={`w-full rounded-xl border border-line ${className}`} role="img" aria-label="Tranh cho câu hỏi">
      {SCENES[name] || <><rect width="480" height="300" fill="#e5e5e5" /><text x="240" y="155" textAnchor="middle" fill="#777" fontSize="16">Không tải được ảnh (cần mạng)</text></>}
    </svg>
  )
}

export default function Scene({ name, className = '' }) {
  const [failed, setFailed] = useState(false)
  const photo = PHOTOS[name]
  if (!photo || failed) return <Drawing name={photo?.fallback || name} className={className} />
  return (
    <figure className={`relative ${className}`}>
      <img src={photo.src} alt="Ảnh cho câu hỏi" onError={() => setFailed(true)} loading="lazy"
        className="aspect-[3/2] w-full rounded-xl border border-line bg-soft object-cover" />
      <figcaption className="absolute bottom-1 right-2 rounded bg-black/40 px-1.5 text-[10px] text-white/80">Ảnh: {photo.by}</figcaption>
    </figure>
  )
}

export const SCENE_NAMES = Object.keys(SCENES)

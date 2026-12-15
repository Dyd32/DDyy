import { useEffect, useState } from 'react'
import { useStore, setState } from './lib/store'
import { streak } from './lib/srs'
import { dueTotal } from './learn/progress'
import { Sidebar, MobileBar, NAV } from './components/Layout'
import HomePage from './pages/HomePage'
import PlanPage from './pages/PlanPage'
import { LessonsPage, LessonView } from './pages/LessonsPage'
import TranslatePage from './pages/TranslatePage'
import ReviewPage from './pages/ReviewPage'
import VocabPage from './pages/VocabPage'
import StatsPage from './pages/StatsPage'
import ExamPage from './exam/ExamPage'
import DictationPage from './pages/DictationPage'
import MusicPage from './pages/MusicPage'
import AccountPage from './pages/AccountPage'

const PAGES = new Set([...NAV.flatMap((g) => g.items.map((i) => i.id)), 'lesson', 'words'])

// Đường dẫn dạng #trang/tham-số-1/tham-số-2
function useRoute() {
  const read = () => {
    const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean)
    const page = PAGES.has(parts[0]) ? parts[0] : 'home'
    return { page: page === 'words' ? 'vocab' : page, args: page === 'words' ? ['mine'] : parts.slice(1), hash: location.hash }
  }
  const [route, setRoute] = useState(read)
  useEffect(() => {
    const on = () => { setRoute(read()); window.scrollTo(0, 0) }
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])
  return route
}

export default function App() {
  const { page, args, hash } = useRoute()
  const theme = useStore((s) => s.settings.theme)
  const activity = useStore((s) => s.activity)
  const cards = useStore((s) => s.cards)
  useStore((s) => s.reviews)
  const profile = useStore((s) => s.profile)
  const days = streak(activity)
  const due = dueTotal(cards)

  useEffect(() => { document.documentElement.classList.toggle('dark', theme !== 'light') }, [theme])
  const toggleTheme = () => setState((s) => ({ settings: { ...s.settings, theme: s.settings.theme === 'light' ? 'dark' : 'light' } }))
  const go = (id) => { location.hash = id }
  const common = { page, go, due, streak: days, theme, toggleTheme, profile }

  return (
    <div className="flex min-h-screen">
      <Sidebar {...common} />
      <div className="min-w-0 flex-1">
        <MobileBar {...common} />
        <main key={page + (args[0] || '')} className="page-in mx-auto max-w-6xl px-4 pb-28 pt-6 sm:px-6 lg:px-10 lg:pb-12 lg:pt-10">
          {page === 'home' && <HomePage />}
          {page === 'plan' && <PlanPage />}
          {page === 'lessons' && <LessonsPage />}
          {page === 'lesson' && <LessonView key={args[0]} id={args[0]} />}
          {page === 'review' && <ReviewPage />}
          {page === 'exam' && <ExamPage key={hash} args={args} />}
          {page === 'vocab' && <VocabPage key={hash} args={args} />}
          {page === 'translate' && <TranslatePage />}
          {page === 'stats' && <StatsPage />}
          {page === 'dictation' && <DictationPage />}
          {page === 'music' && <MusicPage />}
          {page === 'account' && <AccountPage />}
        </main>
      </div>
    </div>
  )
}

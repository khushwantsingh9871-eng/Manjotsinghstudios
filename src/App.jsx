import { Suspense, lazy, useContext } from 'react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import Intero from './component/Intero.jsx'
import './App.css'
import UserContext from './context/userContext.jsx'
import { usePortfolio } from './context/PortfolioContext.jsx'
import Loading from './component/loading.jsx'
import ErrorView, { getPortfolioDataErrors } from './component/error.jsx'

const Manjot = lazy(() => import('./component/Manjot.jsx'))
const Parts = lazy(() => import('./component/Parts.jsx'))
const Film = lazy(() => import('./component/Film.jsx'))
const Music = lazy(() => import('./component/Music.jsx'))
const Mixing = lazy(() => import('./component/Mixing.jsx'))
const Background = lazy(() => import('./component/Background.jsx'))
const Audio = lazy(() => import('./component/Audio.jsx'))
const Project = lazy(() => import('./component/Project.jsx'))
const Coaching = lazy(() => import('./component/Coaching.jsx'))
const End = lazy(() => import('./component/Last.jsx'))

const LAZY_SECTIONS = [
  Manjot,
  Parts,
  Film,
  Music,
  Mixing,
  Background,
  Audio,
  Project,
  Coaching,
  End,
]

function SectionFallback() {
  return <div className="min-h-screen w-full bg-black" aria-hidden="true" />
}

function App() {
  const { openContact } = useContext(UserContext)
  const { data, loading, error } = usePortfolio()

  if (loading) {
    return <Loading />
  }

  const dataErrors = getPortfolioDataErrors(data, error)
  if (error || dataErrors.length > 0) {
    return <ErrorView />
  }

  return (
    <div className={`  overflow-x-clip max-w-full w-full ${openContact ? '' : ''}`}>
      <Intero />
      {LAZY_SECTIONS.map((Section, index) => (
        <Suspense key={index} fallback={<SectionFallback />}>
          <Section />
        </Suspense>
      ))}
      <SpeedInsights />
    </div>
  )
}

export default App

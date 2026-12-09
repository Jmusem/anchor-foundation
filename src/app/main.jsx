import { StrictMode, useCallback, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/plus-jakarta-sans'
import '../base.css'
import './app.css'
import Lightbox from '../components/Lightbox'
import { House, LayoutGrid, Calendar, Images, Menu } from '../components/Icons'
import Home from './screens/Home'
import Programs from './screens/Programs'
import Events from './screens/Events'
import Matches from './screens/Matches'
import Merch from './screens/Merch'
import Articles from './screens/Articles'
import Gallery from './screens/Gallery'
import Give from './screens/Give'
import More, { About, Departments } from './screens/More'

const TABS = [
  { id: 'home', label: 'Home', icon: House },
  { id: 'programs', label: 'Programs', icon: LayoutGrid },
  { id: 'events', label: 'Events', icon: Calendar },
  { id: 'gallery', label: 'Gallery', icon: Images },
  { id: 'more', label: 'More', icon: Menu },
]
const PARENT = { give: 'home', departments: 'more', about: 'more', merch: 'more', articles: 'more', matches: 'events' }
const read = () => window.location.hash.replace('#', '') || 'home'

// Screens are addressed by the URL hash, so Android's back button walks the history naturally.
function App() {
  const [path, setPath] = useState(read)
  const [box, setBox] = useState(null)

  useEffect(() => {
    const onHash = () => { setPath(read()); window.scrollTo(0, 0) }
    const onPop = () => setBox(null)
    window.addEventListener('hashchange', onHash)
    window.addEventListener('popstate', onPop)
    return () => { window.removeEventListener('hashchange', onHash); window.removeEventListener('popstate', onPop) }
  }, [])

  const onPhoto = useCallback((title, photos, index) => {
    window.history.pushState({ photo: true }, '')
    setBox({ title, photos, index })
  }, [])
  const close = useCallback(() => window.history.back(), [])
  const setIndex = useCallback((i) => setBox((b) => (b ? { ...b, index: i } : b)), [])

  const [screen, sub] = path.split('/')
  const view = {
    home: <Home />,
    programs: <Programs id={sub} onPhoto={onPhoto} />,
    events: <Events />,
    matches: <Matches />,
    merch: <Merch />,
    articles: <Articles />,
    gallery: <Gallery onPhoto={onPhoto} />,
    give: <Give />,
    more: <More />,
    departments: <Departments />,
    about: <About />,
  }[screen] || <Home />
  const tab = PARENT[screen] || screen

  return (
    <>
      <main key={path}>{view}</main>
      <nav className="tabs" aria-label="Main">
        {TABS.map(({ id, label, icon: Icon }) => (
          <a key={id} href={`#${id}`} className={tab === id ? 'is-active' : ''} aria-current={tab === id ? 'page' : undefined}>
            <span><Icon size={21} aria-hidden /></span>{label}
          </a>
        ))}
      </nav>
      {box && <Lightbox title={box.title} photos={box.photos} index={box.index} onClose={close} onIndex={setIndex} />}
    </>
  )
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)

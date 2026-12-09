import { useCallback, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Leadership from './components/Leadership'
import Programs from './components/Programs'
import Departments from './components/Departments'
import Events from './components/Events'
import Matches from './components/Matches'
import Merch from './components/Merch'
import Articles from './components/Articles'
import Gallery from './components/Gallery'
import GetApp from './components/GetApp'
import AppBanner from './components/AppBanner'
import Donate from './components/Donate'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Lightbox from './components/Lightbox'
import Schema from './components/Schema'
import { Share, X } from './components/Icons'

export default function App() {
  const [iosHint, setIosHint] = useState(false)
  const [box, setBox] = useState(null)
  const open = useCallback((title, photos, index) => setBox({ title, photos, index }), [])
  const close = useCallback(() => setBox(null), [])
  const setIndex = useCallback((i) => setBox((b) => (b ? { ...b, index: i } : b)), [])
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header onIosHint={() => setIosHint(true)} />
      <main id="main">
        <Hero />
        <About />
        <Leadership />
        <Programs onOpen={open} />
        <Departments />
        <Events />
        <Matches />
        <Articles />
        <Merch />
        <Gallery onOpen={open} />
        <GetApp />
        <Donate />
        <Contact />
      </main>
      <Footer />
      <AppBanner />
      <Schema />
      {box && <Lightbox title={box.title} photos={box.photos} index={box.index} onClose={close} onIndex={setIndex} />}
      {iosHint && (
        <div className="sheet" role="dialog" aria-label="Install the app" onClick={() => setIosHint(false)}>
          <div className="card sheet__card" onClick={(e) => e.stopPropagation()}>
            <button className="icon-btn sheet__x" aria-label="Close" onClick={() => setIosHint(false)}><X size={18} /></button>
            <h3>Install Anchor Foundation</h3>
            <p>Tap <Share size={16} aria-label="Share" style={{ verticalAlign: '-3px' }} /> in Safari, then <strong>Add to Home Screen</strong>.</p>
          </div>
        </div>
      )}
    </>
  )
}

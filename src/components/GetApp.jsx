import { APP } from '../data'
import { logo } from '../assets'
import { Download } from './Icons'
import Reveal from './Reveal'

export default function GetApp() {
  return (
    <section className="section" id="app">
      <div className="container">
        <Reveal className="card getapp">
          <span className="getapp__logo"><img src={logo} alt="" width="600" height="342" loading="lazy" /></span>
          <div>
            <span className="eyebrow">Android app</span>
            <h2>Carry Anchor in your pocket</h2>
            <p>Join the Thursday gathering, set reminders, give, see events and photos, all one tap away.</p>
            <a className="btn btn--blue btn--lg apk-only" href={APP.url} download="Anchor-Foundation.apk"><Download size={18} aria-hidden /> Download the app</a>
            <small className="apk-only">Version {APP.version} · {APP.size} · Android 7 and newer. When your phone asks, allow your browser to install apps.</small>
            <small>On iPhone, use Share, then “Add to Home Screen”.</small>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

import { useState } from 'react'
import { SITE } from '../../data'
import { photo } from '../../assets'
import { Check, Copy, MessageCircle, Mail } from '../../components/Icons'
import { copy, open, whatsapp } from '../native'
import { TopBar } from '../ui'

const img = photo('programs/homevisit/homevisit_3')
const STEPS = ['Open M-Pesa', 'Choose Lipa na M-Pesa', 'Choose Buy Goods and Services', `Enter till number ${SITE.till}`, 'Enter the amount and your PIN']

export default function Give() {
  const [done, setDone] = useState(false)
  const run = async () => { await copy(SITE.till); setDone(true); setTimeout(() => setDone(false), 2500) }
  const subject = encodeURIComponent('Donation confirmation')
  return (
    <div className="screen">
      <TopBar title="Give" back="home" />
      <div className="cover"><img src={img.full} alt="Anchor volunteers serving a meal" /></div>
      <section className="card till">
        <small>M-Pesa Till Number</small>
        <div>{SITE.till}</div>
        <button className="btn btn--blue btn--lg" onClick={run}>{done ? <><Check size={18} aria-hidden /> Copied</> : <><Copy size={18} aria-hidden /> Copy till number</>}</button>
      </section>
      <ol className="steps">{STEPS.map((s, i) => <li key={s}><b>{i + 1}</b>{s}</li>)}</ol>
      <h3 className="title">Already given? Tell us</h3>
      <div className="stack">
        <button className="btn btn--wa btn--lg" onClick={() => whatsapp(`Hello Anchor Foundation, I have sent a donation to till ${SITE.till}. Please confirm receipt.`)}><MessageCircle size={18} aria-hidden /> Confirm on WhatsApp</button>
        <button className="btn btn--ghost btn--lg" onClick={() => open(`mailto:${SITE.email}?subject=${subject}`)}><Mail size={18} aria-hidden /> Confirm by email</button>
      </div>
    </div>
  )
}

import { useState } from 'react'
import './App.css'
import { Clip, Phone } from './Clip.jsx'
import { WatchPair, LockScreenTimer } from './Watch.jsx'
import logo from './assets/logo.png'
import mark from './assets/mark.png'

const media = import.meta.glob('./assets/media/*', { eager: true, import: 'default' })
const clip = (name) => ({ src: media[`./assets/media/${name}.mp4`], poster: media[`./assets/media/${name}.webp`] })

const APP_STORE = 'https://apps.apple.com/app/ironmap-your-gym-your-tribe/id6760124588'
const PLAY_STORE = 'https://play.google.com/store/apps/details?id=com.ironmap.app'
const base = import.meta.env.BASE_URL

const NAV = [
  ['#swap', 'Swaps'],
  ['#coach', 'Coach'],
  ['#watch', 'Apple Watch'],
  ['#crew', 'Crew'],
  ['#pricing', 'Pricing'],
]

const FREE = [
  '150+ exercises and 6 ready-made programs',
  'Swaps that match your equipment',
  'Muscle map and animated form guides',
  'AI Coach (beta), with a weekly limit',
  'Paste any program',
  'Personal records, estimated 1RM and plate calculator',
  'Apple Watch app and Dynamic Island rest timer',
  'Up to 3 communities',
]

const PRO = [
  'AI program builder: describe it, get a program',
  'More Coach questions every week',
  'Several gym profiles: main, home, travel',
  'Volume trends',
  'Rest times per exercise',
  'Warm-Up Mode',
  'Saved programs and data export',
  'Up to 8 communities',
]

function Stores() {
  return (
    <div className="stores">
      <a href={APP_STORE} target="_blank" rel="noopener noreferrer">
        <img src={`${base}app-store-badge.svg`} alt="Download on the App Store" height="50" />
      </a>
      <a href={PLAY_STORE} target="_blank" rel="noopener noreferrer">
        <img src={`${base}google-play-badge.svg`} alt="Get it on Google Play" height="50" />
      </a>
    </div>
  )
}

function Points({ items }) {
  return (
    <dl className="points">
      {items.map(([title, text]) => (
        <div key={title}>
          <dt>{title}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function App() {
  const [menu, setMenu] = useState(false)

  return (
    <>
      <header className="nav">
        <a className="brand" href="#top">
          <img src={logo} alt="" width="34" height="34" />
          IronMap
        </a>
        <nav id="menu" className={menu ? 'open' : ''} aria-label="Main">
          {NAV.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setMenu(false)}>{label}</a>
          ))}
        </nav>
        <a className="btn" href="#download">Get the app</a>
        <button type="button" className="burger" aria-label="Menu" aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={menu ? 'M6 6l12 12M18 6L6 18' : 'M4 8h16M4 16h16'} stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" />
          </svg>
        </button>
      </header>

      <main id="top">
        <section className="hero wrap">
          <div>
            <h1>The program isn’t the <em>hard part.</em></h1>
            <p className="lead">
              Showing up is. IronMap is built for the days the plan falls apart: wrong gym, bad sleep, busy bench.
              A couple of taps and you’re still training.
            </p>
            <Stores />
            <p className="fine">Free. No ads. No account.</p>
          </div>
          <div className="film">
            <Clip {...clip('meet')} width={720} height={1280} sound eager label="Meet IronMap, a 20 second tour" />
          </div>
        </section>

        <section id="swap" className="band red-band">
          <div className="wrap split">
            <div>
              <h2>Bench taken? Swap it.</h2>
              <p className="lead">
                Tap Swap and IronMap ranks the lifts that work the same muscles, using only equipment your gym has.
                Pick one and keep moving.
              </p>
              <Points
                items={[
                  ['Ranked by match', 'The closest movement comes first.'],
                  ['Only your equipment', 'Set up your gym once. Everything you see fits it.'],
                  ['Your numbers come too', 'Done it before? It starts from your last weight.'],
                ]}
              />
            </div>
            <Phone {...clip('swap')} label="Swapping barbell bench press for a machine chest press" />
          </div>
        </section>

        <section id="log" className="band">
          <div className="wrap split flip">
            <Phone {...clip('set')} label="Logging two sets of bench press while the rest timer runs" />
            <div>
              <h2>Your next set, ready to log.</h2>
              <p className="lead">
                Big numbers, one button. IronMap remembers what you lifted last time and suggests what to beat today.
              </p>
              <Points
                items={[
                  ['A target every set', 'The next weight or rep, based on your own history.'],
                  ['Rest starts by itself', 'Log the set and the countdown is already running.'],
                  ['Light, right or hard', 'One tap on how it felt, and next session adjusts.'],
                ]}
              />
            </div>
          </div>
        </section>

        <section id="learn" className="band raised">
          <div className="wrap">
            <h2>Know the muscle. Know the move.</h2>
            <div className="duo">
              <figure>
                <Phone {...clip('muscle')} label="Tapping chest and back on the muscle map to list exercises" />
                <figcaption>
                  <h3>Tap a muscle, find a lift</h3>
                  <p>See what today’s session works, then tap any muscle for every exercise you can do at your gym.</p>
                </figcaption>
              </figure>
              <figure>
                <Phone {...clip('form')} label="Animated form guide for the barbell bench press" />
                <figcaption>
                  <h3>100+ animated form guides</h3>
                  <p>Follow the bar path, breathe on cue, and check three coaching points before you lift.</p>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section id="coach" className="band bone-band">
          <div className="wrap split">
            <div>
              <h2>Only got 30 minutes? Ask the Coach.</h2>
              <p className="lead">
                It answers from your own training log: your records, your last sessions, the muscles you’ve been skipping.
                Say yes and it changes today’s session for you.
              </p>
              <Points
                items={[
                  ['You confirm first', 'It proposes the change. Nothing moves until you tap Confirm.'],
                  ['You choose what’s shared', 'It asks permission before sending your training data to our AI provider.'],
                  ['Free to try', 'The Coach is in beta. Free includes a weekly limit, and Pro gives you more.'],
                ]}
              />
              <p className="fine"><a href="/privacy">How the Coach uses your data</a></p>
            </div>
            <Phone {...clip('coach')} label="Asking the Coach to cut a workout down to 30 minutes" />
          </div>
        </section>

        <section id="watch" className="band">
          <div className="wrap center">
            <h2>Log it from your wrist.</h2>
            <p className="lead">
              Start a session and your Apple Watch follows along. Turn the crown for weight, tap Done, and rest begins.
            </p>
            <WatchPair />
            <div className="live-wrap">
              <div>
                <h3>Rest you can see from anywhere</h3>
                <p>The countdown stays on your lock screen and Dynamic Island while you change the song.</p>
              </div>
              <LockScreenTimer />
            </div>
          </div>
        </section>

        <section id="programs" className="band raised">
          <div className="wrap">
            <h2>Take a program, or bring your own.</h2>
            <div className="duo">
              <figure>
                <Phone {...clip('start')} label="Choosing gym equipment and browsing programs that fit it" />
                <figcaption>
                  <h3>Six programs, fitted to your gym</h3>
                  <p>Beginner, Strength, Hypertrophy, Bro Split, Sculpt and Hyrox Prep. Lifts you can’t do there are swapped in advance.</p>
                </figcaption>
              </figure>
              <figure>
                <Phone {...clip('paste')} label="Importing a push, pull, legs program from the clipboard" />
                <figcaption>
                  <h3>Copy. Paste. Train.</h3>
                  <p>Got one from a coach or Reddit? Copy the text and IronMap turns it into sessions. <a href="/import">Try it in your browser</a></p>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section id="crew" className="band">
          <div className="wrap split">
            <div>
              <h2>Skipping is easy when nobody notices.</h2>
              <p className="lead">
                Drop a code in the group chat and your crew is in. Check in daily, keep the streak, see who showed up.
              </p>
              <Points
                items={[
                  ['Every day counts', 'Water, protein, sleep, stretching. Track what matters on rest days too.'],
                  ['Not another feed', 'No followers to chase. Just your people and their streaks.'],
                  ['Optional', 'Everything else works without joining a community.'],
                ]}
              />
            </div>
            <Phone {...clip('crew')} label="Finishing a daily check-in and seeing the crew's streaks" />
          </div>
          <blockquote className="wrap">
            <p>“Great app. Exactly what I have been looking for to keep track of my gym routine.”</p>
            <cite>depineural.skr, Solana dApp Store review</cite>
          </blockquote>
        </section>

        <section id="pricing" className="band raised">
          <div className="wrap">
            <h2>Free is the full workout.</h2>
            <div className="plans">
              <div>
                <h3>Free</h3>
                <p className="price">$0</p>
                <ul>{FREE.map((f) => <li key={f}>{f}</li>)}</ul>
              </div>
              <div className="pro">
                <h3>Pro</h3>
                <p className="price">$3.99<small> a month</small></p>
                <ul>
                  <li>Everything in Free</li>
                  {PRO.map((f) => <li key={f}>{f}</li>)}
                </ul>
                <p className="fine">
                  Subscribe in the iPhone app, cancel anytime. On a Solana Seeker, Pro is a <a href="/seeker">one-time unlock</a>.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="download" className="band red-band end">
          <div className="wrap center">
            <img src={mark} alt="" width="180" height="160" loading="lazy" />
            <h2>Map your program to your gym.</h2>
            <Stores />
            <p className="fine">New features reach iPhone first.</p>
          </div>
        </section>
      </main>

      <footer className="wrap">
        <a className="brand" href="#top">
          <img src={logo} alt="" width="28" height="28" />
          IronMap
        </a>
        <nav aria-label="Footer">
          <a href="/privacy">Privacy</a>
          <a href="/eula">Terms</a>
          <a href="/import">Program import</a>
          <a href="/seeker">Solana Seeker</a>
          <a href="mailto:ironmap@shamwise.com">Contact</a>
        </nav>
        <span>© 2026 IronMap. Built in Bangkok.</span>
      </footer>
    </>
  )
}

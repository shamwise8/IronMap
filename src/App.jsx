import { useState } from 'react'
import './App.css'
import { Phone } from './Device.jsx'
import { Together, WatchSet } from './Scenes.jsx'
import { SHOTS } from './shots.js'
import logo from './assets/logo.png'

const media = import.meta.glob('./assets/media/*', { eager: true, import: 'default' })
const clip = (name) => ({ src: media[`./assets/media/${name}.mp4`], poster: media[`./assets/media/${name}.webp`] })

const APP_STORE = 'https://apps.apple.com/app/ironmap-your-gym-your-tribe/id6760124588'
const PLAY_STORE = 'https://play.google.com/store/apps/details?id=com.ironmap.app'
const base = import.meta.env.BASE_URL

const NAV = [
  ['#programs', 'Programs'],
  ['#log', 'Logging'],
  ['#watch', 'Apple Watch'],
  ['#coach', 'Coach'],
  ['#pricing', 'Pricing'],
]

const FREE = [
  '150+ exercises and 6 ready-made programs',
  'Swaps that match your equipment',
  'Muscle map and form guides',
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
        <section className="hero">
          <div className="wrap">
            <div className="hero-copy">
              <h1>Your Gym, Your&nbsp;Program.</h1>
              <p className="lead">
                IronMap builds your training around the equipment you have, swaps a lift when it’s taken, and logs every
                set from your iPhone or Apple Watch.
              </p>
              <Stores />
              <p className="fine">Free. No ads. No account.</p>
            </div>
          </div>
          <Together shot={SHOTS.hero} clip={clip('set')} className="hero-wide" />
          <Together shot={SHOTS.heroTall} clip={clip('set')} className="hero-tall" />
        </section>

        <section id="programs" className="wrap center">
          <h2>Start with a program that fits.</h2>
          <p className="lead">
            Tick off what your gym has. IronMap adapts every program to it, so you never open a workout and find a
            machine you don’t have.
          </p>
          <div className="pair">
            <figure>
              <Phone shot={SHOTS.right} clip={clip('start')} label="Choosing gym equipment, then browsing programs adapted to it" />
              <figcaption>
                <h3>Six programs, ready to go</h3>
                <p>Beginner, Strength, Hypertrophy, Bro Split, Sculpt and Hyrox Prep.</p>
              </figcaption>
            </figure>
            <figure>
              <Phone shot={SHOTS.left} clip={clip('paste')} label="A pasted push, pull, legs program turned into sessions" />
              <figcaption>
                <h3>Or paste your own</h3>
                <p>
                  Copy a program from your coach or Reddit and IronMap turns it into sessions.{' '}
                  <a href="/import">Try it in your browser</a>
                </p>
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="log" className="wrap split">
          <div>
            <h2>Know what to lift next.</h2>
            <p className="lead">
              Every exercise opens with a weight and reps to try, worked out from your own history. Lift, tap once, and
              your rest timer is running.
            </p>
            <p className="aside">
              Afterwards, tell it how the set felt. Light, right or hard is all it needs to adjust your next session.
            </p>
          </div>
          <Phone shot={SHOTS.left} clip={clip('set')} label="Logging two sets of bench press while the rest timer runs" />
        </section>

        <section id="swap" className="wrap split flip">
          <div>
            <h2>Bench taken? Swap it.</h2>
            <p className="lead">
              One tap lists the lifts that work the same muscles, closest match first, using only what your gym has.
            </p>
            <p className="aside">Done that lift before? It opens with the weight you used last time.</p>
          </div>
          <Phone shot={SHOTS.right} clip={clip('swap')} label="Swapping barbell bench press for a machine chest press" />
        </section>

        <section id="muscles" className="wrap trio">
          <h2>Tap a muscle. Find a lift.</h2>
          <Phone shot={SHOTS.front} clip={clip('muscle')} label="Tapping chest and back on the muscle map to list exercises" />
          <div>
            <p className="lead">
              Pick a muscle on the map and see every exercise for it that you can do at your gym.
            </p>
            <p className="aside">
              Add one to any session in two taps. New to the movement? Most lifts have a short form guide.
            </p>
          </div>
        </section>

        <section id="watch" className="watch-section">
          <div className="wrap">
            <div className="watch-copy">
              <h2>Leave your phone on the floor.</h2>
              <p className="lead">
                Your workout is on your Apple Watch too. Turn the crown to change the weight, tap Done, and rest starts on
                both.
              </p>
              <p className="aside">The countdown also shows on your lock screen and in the Dynamic Island.</p>
            </div>
          </div>
          <WatchSet shot={SHOTS.watch} />
        </section>

        <section className="wrap two">
          <article id="coach">
            <h2>Short on time? Ask the Coach.</h2>
            <p className="lead">
              It answers from your own log and can change today’s session. Nothing moves until you tap Confirm.
            </p>
            <Phone shot={SHOTS.front} clip={clip('coach')} label="Asking the Coach to cut a workout down to 30 minutes" />
            <p className="fine">
              The Coach is in beta and asks before it sends your training data to our AI provider.{' '}
              <a href="/privacy">How your data is used</a>
            </p>
          </article>
          <article id="crew">
            <h2>Keep the streak with your crew.</h2>
            <p className="lead">
              Share a code with friends, check in every day, and see who showed up. Water, protein and sleep count too.
            </p>
            <Phone shot={SHOTS.front} clip={clip('crew')} label="Finishing a daily check-in and seeing the crew's streaks" />
            <p className="fine">Optional. Everything else works without joining a crew.</p>
          </article>
        </section>

        <blockquote className="wrap">
          <p>“Great app. Exactly what I have been looking for to keep track of my gym routine.”</p>
          <cite>depineural.skr, Solana dApp Store review</cite>
        </blockquote>

        <section id="pricing" className="light">
          <div className="wrap">
            <h2>Free is the full workout.</h2>
            <div className="plans">
              <div>
                <h3>Free</h3>
                <p className="price">$0</p>
                <ul>{FREE.map((f) => <li key={f}>{f}</li>)}</ul>
              </div>
              <div>
                <h3>Pro</h3>
                <p className="price">$3.99<small> a month</small></p>
                <ul>
                  <li><b>Everything in Free</b></li>
                  {PRO.map((f) => <li key={f}>{f}</li>)}
                </ul>
                <p className="fine">
                  Subscribe in the iPhone app, cancel anytime. On a Solana Seeker, Pro is a <a href="/seeker">one-time unlock</a>.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="download" className="wrap center end">
          <img src={logo} alt="" width="112" height="112" loading="lazy" />
          <h2>Your Gym, Your Program.</h2>
          <Stores />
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

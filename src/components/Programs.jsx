import React from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import './Programs.css'

const PROGRAM_1_FEATURES = [
  'Subject wise computer based test followed by live discussion',
  'Grand Tests (every 15 days) followed by live discussion',
  'Weekly doubt solving sessions',
  'Daily Mini Tests on CBT Desktop',
  'Personal Desktop access for self study',
]

const PROGRAM_2_FEATURES = [
  'Subject wise computer based test on Desktop followed by discussion through relay',
  'GT (every 15 days) followed by discussion through relay',
  'Weekly doubt solving sessions through relay',
  'Daily Mini Tests on own device',
  'Personal cubicle space for self study (No desktop)',
]

function CheckIcon() {
  return (
    <svg
      className="prog__check-icon"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="10" fill="#1a56db" />
      <path
        d="M6 10.5l3 3 5-5"
        stroke="#fff"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ProgramCard({ number, subtitle, features, fee, accentColor }) {
  const ref = useScrollReveal({ threshold: 0.08 })
  return (
    <article
      className={`prog-card prog-card--${accentColor} reveal`}
      ref={ref}
      aria-label={`Program ${number}`}
    >
      <div className="prog-card__header">
        <h3 className="prog-card__title">Program {number}</h3>
        <div className="prog-card__divider"></div>
        <p className="prog-card__subtitle">{subtitle}</p>
      </div>

      <ul className="prog-card__features">
        {features.map((f, i) => (
          <li key={i} className="prog-card__feature">
            <CheckIcon />
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <div className="prog-card__footer">
        <p className="prog-card__fee">
          Fees: <strong>Rs {fee}</strong>
        </p>
        <button
          className={`btn btn-full prog-card__cta prog-card__cta--${accentColor}`}
          disabled
          aria-disabled="true"
        >
          REGISTRATION CLOSED
        </button>
      </div>
    </article>
  )
}

export default function Programs() {
  const headRef = useScrollReveal()
  const bannerRef = useScrollReveal()
  const noticeRef = useScrollReveal({ threshold: 0.05 })

  return (
    <section className="programs section" id="programs" aria-labelledby="programs-title">
      <div className="container">
        {/* Header */}
        <div className="text-center reveal" ref={headRef} style={{ marginBottom: '48px' }}>
          <h2 className="section-title" id="programs-title">
            Core<span>BTR</span> NEET PG T&amp;D Bootcamp at Vidya Jeevan
          </h2>
          <p className="programs__meta">
            Starts From 28th May till 30th Aug 2026
            <br />
            3 Months offline Test &amp; Discussion Program
          </p>
          <p className="programs__desc">
            An intensive, high-impact offline program for serious{' '}
            <strong>NEET PG Aspirants.</strong>
            <br />
            <strong>Designed for focused learning,</strong> disciplined preparation,
            and a completely distraction-free environment.
          </p>
        </div>

        {/* Cards */}
        <div className="programs__grid">
          <ProgramCard
            number={1}
            subtitle="Live Classes + Personal Cubicle with Desktop for CBT / self study"
            features={PROGRAM_1_FEATURES}
            fee="37,000"
            accentColor="gold"
          />
          <ProgramCard
            number={2}
            subtitle="Relay Classes + Personal Cubicle for self study (No desktop)"
            features={PROGRAM_2_FEATURES}
            fee="32,000"
            accentColor="blue"
          />
        </div>

        {/* Notice banner */}
        <div className="programs__banner reveal" ref={bannerRef}>
          <p className="programs__banner-title">
            Registrations will be on First come-first serve basis
          </p>
          <p className="programs__banner-sub">
            Registration may close anytime without prior notice
            <br />
            No refund / No transfer after registration
          </p>
        </div>

        {/* Important notice */}
        <div className="programs__notice reveal" ref={noticeRef} role="alert">
          <h4 className="programs__notice-title">Important Notice</h4>
          <ul className="programs__notice-list">
            <li>
              Seats cannot be cancelled or transferred to anyone,{' '}
              <em>including friends.</em>
            </li>
            <li>Seats cannot be shifted to any online plans.</li>
            <li>
              Registrations made using someone else's account will not be accepted.
            </li>
            <li>
              Registration will be accepted only{' '}
              <a href="#" style={{ color: '#1a56db', textDecoration: 'underline' }}>
                your own account and name
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

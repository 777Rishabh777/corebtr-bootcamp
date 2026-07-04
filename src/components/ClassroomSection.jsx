import React from 'react'
import './ClassroomSection.css'

const FEATURES = [
  'High-yield focus for NEET PG, INI-CET & FMGE',
  'System-wise structured preparation',
  'Built for retention, recall & real exam pressure',
]

export default function ClassroomSection() {
  return (
    <section
      className="classroom-sec"
      id="classroom"
      aria-labelledby="classroom-title"
    >
      {/* Image banner */}
      <div className="classroom-sec__img-wrap">
        <img
          src="/classroom.png"
          alt="CoreBTR Bootcamp class – Sabr Auditorium"
          className="classroom-sec__img"
          loading="lazy"
        />
        <div className="classroom-sec__img-overlay">
          <p className="classroom-sec__overlay-label">
            LEARN THE BTR WAY :{' '}
            <span>19 SUBJECTS | SYSTEM-WISE | HIGH-YIELD</span>
          </p>
        </div>
      </div>

      {/* Top content */}
      <div className="classroom-sec__top section">
        <div className="container">
          <div className="section-label text-center">coreBTR BootCamp Class 2026 - Top</div>
          <h2
            className="section-title text-center"
            id="classroom-title"
            style={{ marginBottom: '16px' }}
          >
            Concepts. Clarity. Confidence.
          </h2>
          <p className="section-sub text-center">
            With <strong>Dr. Zainab Vora</strong>, learning is not about memorizing
            more—it's about understanding better. Complex topics are simplified with
            integrated, system-wise learning across all 19 subjects.
          </p>

          <ul className="classroom-sec__features">
            {FEATURES.map((f, i) => (
              <li key={i} className="classroom-sec__feature">
                <span className="classroom-sec__feature-check" aria-hidden="true">✔</span>
                {f}
              </li>
            ))}
          </ul>

          <p className="classroom-sec__btr-note text-center">
            This is not just teaching. This is the <strong>BTR approach.</strong>
          </p>
        </div>
      </div>

      {/* Bottom content */}
      <div className="classroom-sec__bottom section">
        <div className="container">
          <div className="section-label text-center">coreBTR BootCamp Class 2026 - Bottom</div>
          <h2 className="section-title text-center" style={{ marginBottom: '14px' }}>
            Real Exam Environment. Real Preparation.
          </h2>
          <h3 className="classroom-sec__sub-h text-center">
            Consistent Testing. Real Progress.
          </h3>
          <p className="section-sub text-center">
            After completing each subject, you'll take structured tests to assess your
            understanding and identify gaps. On non-class days, daily mini tests ensure
            you stay in the habit of solving MCQs
          </p>
          <p className="classroom-sec__practice text-center">
            So practice becomes <strong>consistent,</strong> not occasional.
          </p>
        </div>
      </div>
    </section>
  )
}

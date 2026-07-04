import React from 'react'
import './Differences.css'

const DIFFS = [
  {
    id: 'diff-1',
    num: '01',
    label: 'Not Just Lectures',
    title: 'A Complete System',
    desc: 'Bootcamp Ensures Daily Testing + Analysis + Revision',
  },
  {
    id: 'diff-2',
    num: '02',
    label: 'Specific Focus',
    title: 'Exam-Specific Focus',
    desc: 'Designed Exclusively for NEET PG, INI-CET and FMGE, Not a Generic Crash Course',
  },
  {
    id: 'diff-3',
    num: '03',
    label: 'Structured Day-by-Day Schedule',
    title: 'Accountability & Discipline',
    desc: 'Keeps Procrastination away & Ensures Course Completion',
  },
  {
    id: 'diff-4',
    num: '04',
    label: 'Unlike Traditional Classes',
    title: 'Mentorship-Driven Learning',
    desc: 'This Program Emphasizes Strategy, Consistency & Mental Conditioning along with Academics',
  },
  {
    id: 'diff-5',
    num: '05',
    label: 'From Concepts to Practice',
    title: 'End-to-End Prep',
    desc: 'From Concepts → Practice → PYQs → GTs → Rapid Revision, Everything is Covered under One Roof',
  },
]

export default function Differences() {
  return (
    <section className="diffs section" id="differences" aria-labelledby="diffs-title">
      <div className="container">
        <div className="section-label text-center">WHAT'S INSIDE</div>
        <h2
          className="section-title text-center"
          id="diffs-title"
          style={{ marginBottom: '48px' }}
        >
          What Makes It Different
          <br />
          From Other Offline Classes
        </h2>

        <div className="diffs__grid">
          {DIFFS.map((d) => (
            <article key={d.id} id={d.id} className="diff-card" aria-label={d.title}>
              <span className="diff-card__num">{d.num}</span>
              <div className="diff-card__content">
                <p className="diff-card__label">{d.label}</p>
                <h3 className="diff-card__title">{d.title}</h3>
                <p className="diff-card__desc">{d.desc}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="diffs__footer text-center">
          At CoreBTR Bootcamp - We guide you all the way until you achieve your goal
        </p>
      </div>
    </section>
  )
}

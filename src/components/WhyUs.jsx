import React from 'react'
import './WhyUs.css'

const REASONS = [
  {
    num: '01',
    title: 'A System That Keeps You on Track',
    desc: 'Even the best teaching needs the right structure to deliver results. That\'s where the bootcamp system supports you.',
  },
  {
    num: '02',
    title: 'An Environment Built for Focus',
    desc: 'At the Vidya Jeevan Experience Centre, everything is designed to help you stay distraction-free, consistent, and fully focused on your goal.',
  },
  {
    num: '03',
    title: 'Structured, Disciplined Preparation',
    desc: 'A clear plan, regular testing, and continuous feedback—so you always know where you stand and what to improve.',
  },
]

export default function WhyUs() {
  return (
    <section className="whyus section" id="whyus" aria-labelledby="whyus-title">
      <div className="container">
        <div className="section-label text-center">WHAT'S INSIDE</div>
        <h2
          className="section-title text-center"
          id="whyus-title"
          style={{ marginBottom: '10px' }}
        >
          Why Students Prefer CoreBTR Bootcamp
        </h2>
        <p className="section-sub text-center">
          Great preparation is built on both the right learning and the right
          environment. At coreBTR Bootcamp, structured teaching goes hand in hand
          with discipline, guidance, and a system designed to keep you consistent.
          That's what makes the experience at Vidya Jeevan Experience Centre
          different—it's not just a venue but a thoughtfully built ecosystem shaped
          by the journeys of thousands of students.
        </p>

        <div className="whyus__grid">
          {REASONS.map((r) => (
            <article key={r.num} className="whyus-card" aria-label={r.title}>
              <div className="whyus-card__num">{r.num}</div>
              <h3 className="whyus-card__title">{r.title}</h3>
              <p className="whyus-card__desc">{r.desc}</p>
            </article>
          ))}
        </div>

        {/* Featured card */}
        <div className="whyus__featured">
          <div className="whyus__featured-num">02</div>
          <div className="whyus__featured-content">
            <h3 className="whyus__featured-title">An Environment Built for Focus</h3>
          </div>
        </div>
      </div>
    </section>
  )
}

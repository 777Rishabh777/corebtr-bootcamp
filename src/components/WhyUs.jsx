import React from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import './WhyUs.css'

const REASONS = [
  {
    num: '01',
    title: 'A System That Keeps You on Track',
    desc: "Even the best teaching needs the right structure to deliver results. That's where the bootcamp system supports you.",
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

function WhyCard({ num, title, desc, delay }) {
  const ref = useScrollReveal({ threshold: 0.08 })
  return (
    <article
      ref={ref}
      className="whyus-card reveal"
      style={{ transitionDelay: delay }}
      aria-label={title}
    >
      <div className="whyus-card__num">{num}</div>
      <h3 className="whyus-card__title">{title}</h3>
      <p className="whyus-card__desc">{desc}</p>
    </article>
  )
}

export default function WhyUs() {
  const headRef = useScrollReveal()
  const featRef = useScrollReveal({ threshold: 0.05 })

  return (
    <section className="whyus section" id="whyus" aria-labelledby="whyus-title">
      <div className="container">
        <div className="reveal" ref={headRef}>
          <div className="section-label text-center">WHAT'S INSIDE</div>
          <h2 className="section-title text-center" id="whyus-title" style={{ marginBottom: '10px' }}>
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
        </div>

        <div className="whyus__grid">
          {REASONS.map((r, i) => (
            <WhyCard key={r.num} {...r} delay={`${i * 0.12}s`} />
          ))}
        </div>

        {/* Featured card */}
        <div className="whyus__featured reveal" ref={featRef}>
          <div className="whyus__featured-num">02</div>
          <div className="whyus__featured-content">
            <h3 className="whyus__featured-title">An Environment Built for Focus</h3>
          </div>
        </div>
      </div>
    </section>
  )
}

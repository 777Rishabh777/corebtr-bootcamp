import React from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import './Mentors.css'

const MENTORS = [
  {
    id: 'dr-zainab',
    name: 'Dr. Zainab Vora',
    img: '/dr-zainab.png',
    role: 'Lead Mentor',
    bio: 'Mentor who guides students with clear concepts, smart strategy, and constant support to help them stay focused and succeed.',
  },
  {
    id: 'dr-ravi',
    name: 'Dr. Ravi Sharma',
    img: '/dr-ravi.png',
    role: 'Mentor',
    bio: 'Bringing calm, discipline, and mental strength to keep you grounded under pressure.',
  },
  {
    id: 'dr-apurv',
    name: 'Dr. Apurv Mehra',
    img: '/dr-apurv.png',
    role: 'Mentor',
    bio: "Guiding you with resilience, focus, and real-world perspective. Because preparation isn't just academic—it's mental.",
  },
]

function MentorCard({ id, name, img, role, bio, delay }) {
  const ref = useScrollReveal({ threshold: 0.08 })
  return (
    <article
      ref={ref}
      key={id}
      className="mentor-card reveal"
      id={id}
      style={{ transitionDelay: delay }}
      aria-label={name}
    >
      <div className="mentor-card__img-wrap">
        <img src={img} alt={name} className="mentor-card__img" loading="lazy" />
      </div>
      <div className="mentor-card__body">
        <p className="mentor-card__role">{role}</p>
        <h3 className="mentor-card__name">{name}</h3>
        <p className="mentor-card__bio">{bio}</p>
      </div>
    </article>
  )
}

export default function Mentors() {
  const headRef = useScrollReveal()
  const chooseRef = useScrollReveal({ threshold: 0.08 })

  return (
    <section className="mentors section" id="mentors" aria-labelledby="mentors-title">
      <div className="container">
        <div className="reveal" ref={headRef}>
          <div className="section-label text-center">MEET YOUR MENTORS</div>
          <h2
            className="section-title text-center"
            id="mentors-title"
            style={{ marginBottom: '10px' }}
          >
            Mentorship That Keeps
            <br />
            You Steady
          </h2>
          <p className="section-sub text-center" style={{ marginBottom: '48px' }}>
            Guided by Dr. Zainab Vora along with Dr. Ravi Sharma &amp; Dr. Apurv Mehra,
            you stay consistent, focused, and steady through every phase.
          </p>
        </div>

        <div className="mentors__grid">
          {MENTORS.map((m, i) => (
            <MentorCard key={m.id} {...m} delay={`${i * 0.13}s`} />
          ))}
        </div>

        <div className="mentors__choose reveal" ref={chooseRef}>
          <h3 className="mentors__choose-title">
            Why Students Choose coreBTR Bootcamp
          </h3>
          <p className="mentors__choose-sub">Because they get what they need:</p>
          <ul className="mentors__choose-list">
            <li>The right teacher</li>
            <li>The right system</li>
            <li>The right environment</li>
          </ul>
          <p className="mentors__choose-cta">
            And at CoreBTR Bootcamp, they get all three.
          </p>
        </div>
      </div>
    </section>
  )
}

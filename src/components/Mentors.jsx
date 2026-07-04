import React from 'react'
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
    bio: 'Guiding you with resilience, focus, and real-world perspective. Because preparation isn\'t just academic—it\'s mental.',
  },
]

export default function Mentors() {
  return (
    <section className="mentors section" id="mentors" aria-labelledby="mentors-title">
      <div className="container">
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

        {/* Mentor cards */}
        <div className="mentors__grid">
          {MENTORS.map((m) => (
            <article key={m.id} className="mentor-card" id={m.id} aria-label={m.name}>
              <div className="mentor-card__img-wrap">
                <img
                  src={m.img}
                  alt={m.name}
                  className="mentor-card__img"
                  loading="lazy"
                />
              </div>
              <div className="mentor-card__body">
                <p className="mentor-card__role">{m.role}</p>
                <h3 className="mentor-card__name">{m.name}</h3>
                <p className="mentor-card__bio">{m.bio}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Why choose */}
        <div className="mentors__choose">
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

import React from 'react'
import './JoinCTA.css'

export default function JoinCTA() {
  return (
    <section className="join-cta" id="join" aria-labelledby="join-title">
      <div className="container text-center">
        <h2 className="join-cta__title" id="join-title">
          Join the Bootcamp
        </h2>
        <p className="join-cta__sub">
          If you're ready to stop feeling lost and start seeing progress — this is
          where it begins.
        </p>
        <p className="join-cta__tagline">
          Start Your Transformation with CoreBTR Bootcamp
        </p>
        <a href="#" className="btn btn-accent btn-lg join-cta__btn" id="join-bootcamp-btn">
          Join the Bootcamp
        </a>
      </div>
    </section>
  )
}

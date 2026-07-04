import React from 'react'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" id="hero" aria-label="CoreBTR Bootcamp Hero">
      {/* Floating badge */}
      <div className="hero__badge">
        <span>Interested in CoreBTR ?</span>
      </div>

      {/* Closed banner */}
      <div className="hero__closed-banner">
        <span className="hero__closed-label">REGISTRATION CLOSED FOR</span>
        <span className="hero__closed-exam">NEET PG BOOTCAMP</span>
      </div>

      {/* Main content layout */}
      <div className="hero__body">
        {/* Left: Title */}
        <div className="hero__left">
          <h1 className="hero__title">
            CoreBTR
            <br />
            <span className="hero__title-bootcamp">BOOTCAMP</span>
          </h1>
          <p className="hero__subtitle">AT VIDYA JEEVAN, GREATER NOIDA</p>
          <p className="hero__tagline-sub">Crack the exam. Own the rank.</p>
        </div>

        {/* Center: Dr. Zainab image */}
        <div className="hero__center">
          <img
            src="/dr-zainab.png"
            alt="Dr. Zainab Vora – CoreBTR Bootcamp Mentor"
            className="hero__doctor-img"
            loading="eager"
          />
        </div>

        {/* Right: By Dr. ZV + tagline */}
        <div className="hero__right">
          <p className="hero__by">by</p>
          <h2 className="hero__doctor-name">Dr. Zainab Vora</h2>
          <div className="hero__tagline-box">
            <p className="hero__tagline-text">
              WHEN CONCEPTS CLICK<br />EVERYTHING CHANGES
            </p>
          </div>
        </div>
      </div>

      {/* Ask me anything */}
      <div className="hero__ask-btn">
        <span className="hero__ask-icon" aria-hidden="true">💬</span>
        Ask Me Anything
      </div>

      {/* Get the app tab */}
      <div className="hero__app-tab" aria-label="Get the app">
        <span>GET THE APP</span>
      </div>
    </section>
  )
}

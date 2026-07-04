import React, { useState, useEffect, useRef } from 'react'
import './Hero.css'

export default function Hero() {
  const [imgHeight, setImgHeight] = useState('95%')
  const heroRef = useRef(null)

  // Parallax: image shrinks as user scrolls down
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const heroH = heroRef.current?.offsetHeight || window.innerHeight
      // progress: 0 at top → 1 when scrolled one full screen
      const progress = Math.min(scrollY / (heroH * 0.65), 1)
      // image height goes from 95% → 48%
      const h = 95 - 47 * progress
      setImgHeight(`${Math.max(h, 48)}%`)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section
      className="hero"
      id="hero"
      ref={heroRef}
      aria-label="CoreBTR Bootcamp Hero"
    >
      {/* Background glow */}
      <div className="hero__glow" aria-hidden="true" />

      {/* Floating badge */}
      <div className="hero__badge">Interested in CoreBTR ?</div>

      {/* Registration closed banner */}
      <div className="hero__closed-banner">
        <span className="hero__closed-label">REGISTRATION CLOSED FOR</span>
        <span className="hero__closed-exam">NEET PG BOOTCAMP</span>
      </div>

      {/* 3-column layout */}
      <div className="hero__body">

        {/* Left: Title */}
        <div className="hero__left">
          <h1 className="hero__title">
            CoreBTR
            <span className="hero__title-bootcamp">BOOTCAMP</span>
          </h1>
          <p className="hero__subtitle">AT VIDYA JEEVAN, GREATER NOIDA</p>
          <p className="hero__tagline-sub">Crack the exam. Own the rank.</p>
        </div>

        {/* Center: Doctor — grows/shrinks on scroll, no bg */}
        <div className="hero__center">
          <img
            src="/dr-zainab.png"
            alt="Dr. Zainab Vora – CoreBTR Bootcamp Mentor"
            className="hero__doctor-img"
            style={{ height: imgHeight }}
            loading="eager"
            draggable="false"
          />
        </div>

        {/* Right: By Dr. ZV + tagline */}
        <div className="hero__right">
          <p className="hero__by">by</p>
          <h2 className="hero__doctor-name">Dr. Zainab Vora</h2>
          <div className="hero__tagline-box">
            <p className="hero__tagline-text">
              WHEN CONCEPTS CLICK
              <br />
              EVERYTHING CHANGES
            </p>
          </div>
        </div>
      </div>

      {/* Ask me anything */}
      <div className="hero__ask-btn" role="button" tabIndex={0}>
        <span className="hero__ask-icon" aria-hidden="true">💬</span>
        Ask Me Anything
      </div>

      {/* Get the app tab */}
      <div className="hero__app-tab" aria-label="Get the app">
        GET THE APP
      </div>
    </section>
  )
}

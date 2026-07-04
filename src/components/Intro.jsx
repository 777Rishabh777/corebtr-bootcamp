import React from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import './Intro.css'

export default function Intro() {
  const ref = useScrollReveal()

  return (
    <section className="intro section" id="bootcamp" aria-labelledby="intro-title">
      <div className="container text-center reveal" ref={ref}>
        <h2 className="section-title" id="intro-title">
          Core<span>BTR</span> Bootcamp
        </h2>
        <p className="intro__lead">
          Learn with Dr. Zainab Vora. Transform with the System.
        </p>
        <p className="intro__body">
          This is where concepts finally make sense. Where revision becomes structured
          and where your preparation starts moving in the right direction.{' '}
          <strong>At coreBTR Bootcamp,</strong>{' '}
          <span className="intro__highlight">
            you're not just attending classes, you're learning directly under{' '}
            <strong>Dr. Zainab Vora</strong>
          </span>
          , with a system designed to help you{' '}
          <strong>stay consistent, focused, and exam-ready.</strong> You don't just
          study more, you study better.{' '}
          <strong>Start Learning Smarter.</strong>
        </p>
      </div>
    </section>
  )
}

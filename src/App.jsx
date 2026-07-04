import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Intro from './components/Intro'
import Programs from './components/Programs'
import Schedule from './components/Schedule'
import ClassroomSection from './components/ClassroomSection'
import WhyUs from './components/WhyUs'
import Mentors from './components/Mentors'
import Differences from './components/Differences'
import Parking from './components/Parking'
import JoinCTA from './components/JoinCTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Intro />
        <Programs />
        <Schedule />
        <ClassroomSection />
        <WhyUs />
        <Mentors />
        <Differences />
        <Parking />
        <JoinCTA />
      </main>
      <Footer />
    </>
  )
}

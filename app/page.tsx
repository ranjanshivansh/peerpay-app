import Hero from '@/components/landing-page/Hero'
import Navbar from '@/components/landing-page/Navbar'
import Features from '@/components/landing-page/Features'
import React from 'react'
import HowItWorks from '@/components/landing-page/HowItWorks'
import CTA from '@/components/landing-page/CTA'
import Footer from '@/components/common/Footer'

export default function Home() {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Features/>
      <HowItWorks/>
      <CTA/>
      <Footer/>
    </div>
  )
}

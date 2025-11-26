// src/pages/WhyChoseUs.jsx
import React from 'react'
import WhyUsHero from '../components/WhyChose/WhyUsHero'
import TrustedPartnerSection from '../components/WhyChose/TrustedPartnerSection'
import LegalProcess from '../components/WhyChose/LegalProcess'
import TrustedProofStrip from '../components/WhyChose/TrustedProofStrip'
import Footer from '../components/Footer' // <-- add this import

const WhyChoseUs = () => {
  return (
    <>
      <WhyUsHero />
      <TrustedPartnerSection />
      <LegalProcess />
      <TrustedProofStrip />
      <Footer /> {/* <-- render footer at the end */}
    </>
  )
}

export default WhyChoseUs

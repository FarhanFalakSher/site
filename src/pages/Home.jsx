// src/pages/Home.jsx
import React from 'react'
import HomeHero from '../components/HomeHero'
import ServicesSection from '../components/ServicesSection'
import MissionWhySection from './components/MissionWhySection'
import StrategicObjectives from './components/StrategicObjectives'
import ClientTestimonials from './components/ClientTestimonials'
import ChoseSection from " ./components/ChoseSection"
import Footer from " ./components/Footer"




const Home = () => {
  return (
    <>
      <HomeHero />
      <ServicesSection />
      <MissionWhySection />
       <StrategicObjectives />
       <ClientTestimonials />
       <ChoseSection />
       <Footer />
    </>
  )
}

export default Home

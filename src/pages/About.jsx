// src/pages/About.jsx
import React from "react";
import AboutDetails from "./components/about/AboutDetails";
import AboutHero from "../components/about/AboutHero";
import AboutSection from "../components/about/AboutSection";
import WhyChooseUs from "../components/about/WhyChooseUs";
import CommitmentStrip from "../components/about/CommitmentStrip";
import Footer from " ./components/Footer"





const About = () => {
  return (
    <>
      <AboutHero />
      <AboutDetails />
      <AboutSection />
      <WhyChooseUs />
      <CommitmentStrip />
      <Footer />

     
    </>
  );
};

export default About;

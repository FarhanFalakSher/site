// src/App.jsx
import "./App.css";

// 👇 IMPORTANT: load i18n before anything renders
import "./i18n";

import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Suspense, useEffect } from "react";
import { useTranslation } from "react-i18next";

import Navbar from "./pages/Navbar";

// Home sections
import HomeHero from "./components/HomeHero";
import ServicesSection from "./components/ServicesSection";
import MissionWhySection from "./components/MissionWhySection";
import StrategicObjectives from "./components/StrategicObjectives";
import ClientTestimonials from "./components/ClientTestimonials";
import ChoseSection from "./components/ChoseSection";
import Footer from "./components/Footer";

// About sections
import AboutHero from "./components/about/AboutHero";
import AboutDetails from "./components/about/AboutDetails";
import AboutSection from "./components/about/AboutSection";
import WhyChooseUs from "./components/about/WhyChooseUs";
import CommitmentStrip from "./components/about/CommitmentStrip";

// Services detail sections
import CorporateHero from "./components/services/CorporateHero";
import CorporateOverview from "./components/services/CorporateOverview";
import GetStartedCTA from "./components/services/GetStartedCTA";

// Government hero
import GovernmentHero from "./components/services/GovernmentHero";

// Individuals hero
import IndividualsHero from "./components/services/IndividualsHero";

// Services landing
import ServicesLandingHero from "./components/services/ServicesLandingHero";
import ServicesCategoriesGrid from "./components/services/ServicesCategoriesGrid";
import CorporateDetails from "./components/services/CorporateDetails";

// NEW pages
import WhyChoseUs from "./pages/WhyChoseUs";
import Blogs from "./pages/Blogs";
import Contacts from "./pages/Contacts"; // <-- your Contacts page (uses ContactHero)

// Simple placeholder
const Services = () => <main className="pt-28 px-4 text-white">Services</main>;
const NotFound = () => <main className="pt-28 px-4 text-white">404</main>;

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

/**
 * Optional: keep <html dir> & lang in sync with current language.
 * (If you already do this inside src/i18n.js, you can remove this.)
 */
function DirWatcher() {
  const { i18n } = useTranslation();
  useEffect(() => {
    const lng = i18n.resolvedLanguage || i18n.language || "en";
    const html = document.documentElement;
    if (lng === "ar") {
      html.setAttribute("dir", "rtl");
      html.setAttribute("lang", "ar");
    } else {
      html.setAttribute("dir", "ltr");
      html.setAttribute("lang", lng);
    }
  }, [i18n.resolvedLanguage]);
  return null;
}

// Home route
const Home = () => (
  <>
    <HomeHero />
    <ServicesSection />
    <MissionWhySection />
    <StrategicObjectives />
    <ClientTestimonials />
    <ChoseSection />
    <Footer />
  </>
);

// About route
const About = () => (
  <>
    <AboutHero />
    <AboutDetails />
    <AboutSection />
    <WhyChooseUs />
    <CommitmentStrip />
    <Footer />
  </>
);

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      {/* keep HTML dir/lan synchronized with current language */}
      <DirWatcher />

      <Navbar />

      {/* Suspense lets react-i18next show content once translations are ready */}
      <Suspense fallback={null}>
        <Routes>
          {/* Home */}
          <Route path="/" element={<Home />} />

          {/* Optional: direct route to just the services section */}
          <Route path="/section" element={<ServicesSection />} />

          {/* About */}
          <Route path="/about" element={<About />} />

          {/* Services landing page */}
          <Route
            path="/services"
            element={
              <>
                <ServicesLandingHero />
                <ServicesCategoriesGrid />
                <CorporateDetails />
                <Footer />
              </>
            }
          />

          {/* Corporates */}
          <Route
            path="/services/corporates"
            element={
              <>
                <CorporateHero />
                <CorporateOverview />
                <GetStartedCTA />
                <Footer />
              </>
            }
          />

          {/* Government */}
          <Route
            path="/services/government"
            element={
              <>
                <GovernmentHero />
                <CorporateOverview />
                <GetStartedCTA />
                <Footer />
              </>
            }
          />

          {/* Individuals */}
          <Route
            path="/services/individuals"
            element={
              <>
                <IndividualsHero />
                <CorporateOverview />
                <GetStartedCTA />
                <Footer />
              </>
            }
          />

          {/* Why Us */}
          <Route path="/why-us" element={<WhyChoseUs />} />

          {/* Blog */}
          <Route path="/blog" element={<Blogs />} />

          {/* Contact (Contacts page + Footer) */}
          <Route
            path="/contact"
            element={
              <>
                <Contacts />
                <Footer />
              </>
            }
          />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

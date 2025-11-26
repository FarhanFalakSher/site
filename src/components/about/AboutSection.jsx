// src/components/about/AboutUsSection.jsx
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useTranslation } from 'react-i18next'


const AboutUsSection = ({
  imageSrc = "https://lawyer-pi-three.vercel.app/about/about.jpg",
}) => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true, offset: 80, easing: "ease-out" });
  }, []);
 const { t, i18n } = useTranslation()
  return (
    <section className="relative overflow-hidden">
      {/* background (dark slate -> warm gold) */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#2f3944_0%,#2f3944_45%,#7a6550_130%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(900px_500px_at_80%_85%,#b49357_0%,transparent_60%)]" />

      <div className="relative mx-auto max-w-[1200px] px-6 py-16 md:py-24">
        {/* Heading */}
        <div className="text-center mb-12" data-aos="fade-up">
          <h2 className="font-serif text-[38px] sm:text-[44px] lg:text-[56px] leading-tight font-semibold text-[#E3D3A8]">
            About Us
          </h2>
          <p className="mt-2 text-[12px] sm:text-[13px] tracking-[0.32em] text-[#E3D3A8]/85">
            EXCELLENCE • INTEGRITY • TRUST
          </p>
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 md:items-start">
          {/* Left: image card */}
          <div className="md:col-span-6" data-aos="zoom-in">
            <div className="rounded-[22px] md:rounded-[26px] overflow-hidden ring-1 ring-white/10 bg-black/10 backdrop-blur-[1px] shadow-[0_40px_110px_-35px_rgba(0,0,0,0.6)]">
              <img
                src={imageSrc}
                alt="Office"
                className="w-full h-[340px] sm:h-[440px] md:h-[540px] object-cover"
              />
              {/* soft base vignette like SS */}
              <div className="h-8 bg-gradient-to-b from-transparent to-black/10" />
            </div>
          </div>

          {/* Right: content */}
          <div
            className="md:col-span-6 md:pl-6 space-y-5 md:space-y-6"
            data-aos="fade-left"
          >
            {/* Lead paragraph */}
            <p className="text-slate-200/90 text-[16px] sm:text-[17px] lg:text-[18px] leading-7 sm:leading-8">
              Our company is dedicated to providing high-quality legal services,
              building long-term trust with clients and the community. We value
              excellence, integrity, and partnership in everything we do.
            </p>

            {/* Mission */}
            <div className="rounded-2xl bg-white/10 backdrop-blur-md ring-1 ring-white/15 p-5 sm:p-6 text-slate-200/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_18px_50px_-20px_rgba(0,0,0,0.55)]"
                 data-aos="fade-up">
              <p className="text-[#E3D3A8] font-semibold">Mission</p>
              <p className="mt-2 text-sm sm:text-base leading-7">
                Deliver professional legal services while protecting client
                rights and fostering trust.
              </p>
            </div>

            {/* Vision */}
            <div className="rounded-2xl bg-white/10 backdrop-blur-md ring-1 ring-white/15 p-5 sm:p-6 text-slate-200/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_18px_50px_-20px_rgba(0,0,0,0.55)]"
                 data-aos="fade-up" data-aos-delay="80">
              <p className="text-[#E3D3A8] font-semibold">Vision</p>
              <p className="mt-2 text-sm sm:text-base leading-7">
                To become a leading legal institution locally and internationally
                through innovation and excellence.
              </p>
            </div>

            {/* Values */}
            <div className="flex flex-wrap gap-4 pt-1" data-aos="fade-up" data-aos-delay="140">
              {["Excellence", "Trust", "Partnership"].map((t) => (
                <span
                  key={t}
                  className="px-6 py-3 rounded-xl bg-white/10 backdrop-blur-md ring-1 ring-white/15 text-[#E3D3A8] font-medium shadow-[0_14px_36px_-18px_rgba(0,0,0,0.6)] hover:bg-white/12 hover:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.65)] transition"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;

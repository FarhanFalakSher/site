// src/components/services/CorporateHero.jsx
import React, { useEffect } from "react";

import AOS from "aos";
import "aos/dist/aos.css";
import { useTranslation } from 'react-i18next'


export default function CorporateHero({
  imageSrc = "https://lawyer-pi-three.vercel.app/corporates.jpg",
}) {
  useEffect(() => {
    AOS.init({ duration: 800, once: true, offset: 80, easing: "ease-out" });
  }, []);
 const { t, i18n } = useTranslation()
  return (
    <section className="relative overflow-hidden">
      {/* background gradient */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#3b4149_0%,#3b4149_35%,#7a6550_125%)]" />

      <div className="relative mx-auto w-full max-w-[1220px] px-6 pt-28 pb-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center">
          {/* Left: copy */}
          <div className="md:col-span-6" data-aos="fade-right">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 ring-1 ring-white/15 text-[#D9C796] px-4 py-2 mb-5">
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[#D9C796]">
                <path d="M10 4h4a2 2 0 0 1 2 2v1h3a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3V10a3 3 0 0 1 3-3h3V6a2 2 0 0 1 2-2Zm4 3V6h-4v1h4Z" />
              </svg>
              <span className="text-sm font-medium">Business</span>
            </div>

            <h1 className="text-white font-extrabold leading-tight text-[42px] sm:text-[56px]">
              Corporate Services
            </h1>

            <p className="mt-3 text-[20px] font-semibold text-[#D9C796]">
              Business Legal Solutions
            </p>

            <p className="mt-5 max-w-xl text-slate-200/90 leading-8">
              Comprehensive legal services for corporations including company
              incorporation, intellectual property protection, foreign
              investments, governance consultations, tax law advice, and
              commercial dispute resolution.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl px-6 py-4 font-semibold text-white
                           bg-[linear-gradient(145deg,#CBB686,#937E59)] shadow-[0_18px_40px_-20px_rgba(0,0,0,0.5)]"
              >
                <span>📞</span> Schedule Consultation
              </a>
              <a
                href="#quote"
                className="inline-flex items-center gap-2 rounded-xl px-6 py-4 font-semibold text-white/90
                           bg-transparent ring-2 ring-white/40 hover:bg-white/5 transition"
              >
                <span>✉️</span> Get Quote
              </a>
            </div>
          </div>

          {/* Right: image + stats overlay */}
          <div className="md:col-span-6" data-aos="zoom-in">
            <div className="relative rounded-[26px] overflow-hidden ring-1 ring-white/10 shadow-[0_40px_110px_-35px_rgba(0,0,0,0.6)]">
              <img
                src={imageSrc}
                alt="Corporate meeting"
                className="w-full h-[360px] sm:h-[420px] md:h-[460px] object-cover"
              />

              {/* stats overlay */}
              <div className="absolute left-6 right-6 bottom-6">
                <div className="grid grid-cols-3 rounded-2xl bg-black/30 backdrop-blur-md ring-1 ring-white/15 text-white/95">
                  {[
                    { value: "25+", label: "Years" },
                    { value: "500+", label: "Cases" },
                    { value: "98%", label: "Success" },
                  ].map((s, i) => (
                    <div
                      key={s.label}
                      className={`px-6 py-5 text-center ${
                        i !== 2 ? "border-r border-white/10" : ""
                      }`}
                    >
                      <div className="text-2xl font-extrabold">{s.value}</div>
                      <div className="text-sm opacity-90">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs bar - no white card */}
        
      </div>
    </section>
  );
}

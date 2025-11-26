import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useTranslation } from 'react-i18next'


/**
 * Government & Quasi-Government Services – Hero
 * Matches the look from your screenshot (pill, big heading, stats overlay, etc.)
 */
export default function GovernmentHero({
  imageSrc = "https://lawyer-pi-three.vercel.app/semi-gov.jpg",
}) {
  useEffect(() => {
    AOS.init({ duration: 800, once: true, offset: 80, easing: "ease-out" });
  }, []);
 const { t, i18n } = useTranslation()
  return (
    <section className="relative overflow-hidden">
      {/* page background: charcoal -> warm gold */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#3b4149_0%,#3b4149_35%,#7a6550_125%)]" />

      <div className="relative mx-auto w-full max-w-[1220px] px-6 pt-28 pb-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center">
          {/* LEFT COPY */}
          <div className="md:col-span-6" data-aos="fade-right">
            {/* small pill */}
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 ring-1 ring-white/15 text-[#D9C796] px-4 py-2 mb-5">
              <ShieldIcon className="h-4 w-4 text-[#D9C796]" />
              <span className="text-sm font-medium">Public Sector</span>
            </div>

            {/* Heading */}
            <h1 className="text-white font-extrabold leading-[1.1] text-[42px] sm:text-[56px]">
              Government & Quasi-
              <br className="hidden sm:block" />
              Government Services
            </h1>

            {/* Subheading */}
            <p className="mt-4 text-[20px] font-semibold text-[#D9C796]">
              Public Sector Legal Excellence
            </p>

            {/* Blurb */}
            <p className="mt-5 max-w-xl text-slate-200/90 leading-8">
              Specialized legal counsel for government institutions including
              legislative consultations, governance practices, regulatory
              compliance, tendering procedures, and institutional dispute
              resolution.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl px-6 py-4 font-semibold text-white
                           bg-[linear-gradient(145deg,#CBB686,#937E59)] shadow-[0_18px_40px_-20px_rgba(0,0,0,0.5)]"
              >
                <PhoneIcon className="h-5 w-5" />
                Schedule Consultation
              </a>

              <a
                href="#quote"
                className="inline-flex items-center gap-2 rounded-xl px-6 py-4 font-semibold text-white/90
                           bg-transparent ring-2 ring-white/40 hover:bg-white/5 transition"
              >
                <MailIcon className="h-5 w-5" />
                Get Quote
              </a>
            </div>
          </div>

          {/* RIGHT: image + stats */}
          <div className="md:col-span-6" data-aos="zoom-in">
            <div className="relative rounded-[26px] overflow-hidden ring-1 ring-white/10 shadow-[0_40px_110px_-35px_rgba(0,0,0,0.6)]">
              <img
                src={imageSrc}
                alt="Government handshake"
                className="w-full h-[360px] sm:h-[420px] md:h-[460px] object-cover"
              />

              {/* glass stats bar */}
              <div className="absolute left-6 right-6 bottom-6">
                <div className="grid grid-cols-3 rounded-2xl bg-black/30 backdrop-blur-md ring-1 ring-white/15 text-white/95">
                  {[
                    { value: "25+", label: "Years" },
                    { value: "500+", label: "Cases" },
                    { value: "98%", label: "Success" },
                  ].map((s, i) => (
                    <div
                      key={s.label}
                      className={`px-6 py-5 text-center ${i !== 2 ? "border-r border-white/10" : ""}`}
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
      </div>
    </section>
  );
}

/* ------------ tiny inline icons ------------ */
function ShieldIcon({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2 3 6v6c0 5 3.8 9.4 9 10 5.2-.6 9-5 9-10V6l-9-4Zm0 2.2 7 3.1v4.7c0 4-2.9 7.6-7 8.1-4.1-.5-7-4.1-7-8.1V7.3l7-3.1Zm-1 4.8h2v6h-2v-6Z" />
    </svg>
  );
}
function PhoneIcon({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M21.7 16.8v2.9a2.1 2.1 0 0 1-2.3 2.1 19.9 19.9 0 0 1-8.7-3.1 19.7 19.7 0 0 1-6-6A19.9 19.9 0 0 1 1.2 4.6 2.1 2.1 0 0 1 3.4 2.3h2.9a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6.2.6 0 1.3-.5 1.8L7.6 9.2a16 16 0 0 0 6.2 6.2l1.8-1.3c.5-.4 1.2-.5 1.8-.3.9.2 1.7.4 2.6.6a2 2 0 0 1 1.7 2Z" />
    </svg>
  );
}
function MailIcon({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M3 5h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm9 7 9-6H3l9 6Z" />
    </svg>
  );
}

// src/components/HomeHero.jsx
import React, { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'

const HomeHero = () => {
  useEffect(() => {
    AOS.init({ duration: 800, easing: 'ease-out-cubic', once: true, offset: 80 })
  }, [])

  return (
    <section className="relative isolate min-h-[92vh] w-full pt-[118px] md:pt-[138px] overflow-hidden">
      {/* Background */}
      <picture aria-hidden="true" className="absolute inset-0">
        <source media="(min-width:768px)" srcSet="https://lawyer-pi-three.vercel.app/about/legalsprt.jpeg" />
        <img src="https://lawyer-pi-three.vercel.app/about/legalsprt.jpeg" alt="" className="h-full w-full object-cover" />
      </picture>
      {/* veil + left→right fade */}
      <div className="absolute inset-0 bg-black/35" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/30 to-transparent" />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 md:px-6 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* LEFT SIDE */}
          <div className="text-white">
            {/* Arabic headline — EXACT TEXT + tone */}
            <h1
              dir="rtl"
              data-aos="fade-up"
              className="text-[#D6CB95] font-extrabold leading-[0.95]
                         text-[44px] sm:text-[56px] md:text-[66px]"
            >
              الخالد للمحاماة
              <br />
              والاستشارات القانونية
            </h1>

            {/* English line — EXACT TEXT */}
            <p
              data-aos="fade-up"
              data-aos-delay="80"
              className="mt-4 text-[22px] md:text-[26px] font-semibold text-white/95"
            >
              Alkhaldi Law Firm &amp; Legal Consultations
            </p>

            {/* label row */}
            <div
              data-aos="fade-up"
              data-aos-delay="120"
              className="mt-6 flex items-center gap-3 text-[#C6BC8A] tracking-[0.25em] uppercase text-[12px] font-semibold"
            >
              <span className="w-12 md:w-14 h-[2px] bg-[#C6BC8A]" />
              LAW FIRM
            </div>

            {/* section title — EXACT TEXT */}
            <h2
              data-aos="fade-up"
              data-aos-delay="160"
              className="mt-3 text-2xl md:text-[26px] font-extrabold"
            >
              Excellence in Legal Services
            </h2>

            {/* paragraph — EXACT TEXT */}
            <p
              data-aos="fade-up"
              data-aos-delay="200"
              className="mt-4 max-w-[640px] text-white/85 leading-7"
            >
              Providing comprehensive legal solutions with integrity,
              professionalism, and unwavering commitment to our clients'
              success.
            </p>

            {/* CTAs — EXACT TEXT */}
            <div
              data-aos="fade-up"
              data-aos-delay="240"
              className="mt-7 flex flex-wrap items-center gap-4"
            >
              <button className="rounded-xl px-6 py-3 font-semibold text-[15px] bg-gradient-to-r from-[#D3C684] via-[#C1B271] to-[#A99155] text-white hover:bg-[#9F8660] shadow-lg border border-white/10">
                Get Consultation
              </button>
              <button className="rounded-xl px-6 py-3 font-semibold text-[15px] text-white border border-[#C6BC8A]/60 hover:bg-[#C0B688] hover:text-white">
                Our Services
              </button>
            </div>

            {/* stats — EXACT TEXT */}
            <div
              data-aos="fade-up"
              data-aos-delay="300"
              className="mt-9 grid grid-cols-3 gap-8 max-w-[420px] text-white"
            >
              <div>
                <div className="text-2xl font-bold text-[#D6CB95]">15+</div>
                <div className="text-sm text-white/80">Years Experience</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#D6CB95]">500+</div>
                <div className="text-sm text-white/80">Cases Won</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#D6CB95]">24/7</div>
                <div className="text-sm text-white/80">Support</div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Logo card + trust badge */}
          <div className="relative" data-aos="zoom-in" data-aos-delay="140">
            <div
              className="ml-auto w-[520px] max-w-full rounded-[28px]
                         bg-gradient-to-b from-white to-white/95
                         border border-black/5
                         shadow-[0_40px_120px_-16px_rgba(0,0,0,0.45)]
                         p-6"
            >
              <img
                src="https://lawyer-pi-three.vercel.app/logo.png"
                alt="AL KHALDI"
                className="mx-auto w-[520px] max-w-full h-auto object-contain"
              />
            </div>

            {/* Trust badge aligned like screenshot */}
            <div className="absolute -bottom-10 left-[12%]" data-aos="fade-up" data-aos-delay="300">
              <div className="bg-white text-[#2b2f32] rounded-2xl px-5 py-4 shadow-[0_28px_80px_-12px_rgba(0,0,0,0.4)] border border-black/5 flex items-center gap-4 w-[420px] max-w-[86vw]">
                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[#C6BC8A] text-white text-lg">
                  ✓
                </span>
                <div>
                  <div className="font-semibold">Trusted by 1000+ Clients</div>
                  <div className="text-sm text-[#8b8f92]">Professional Legal Services</div>
                </div>
              </div>
            </div>
          </div>
          {/* /RIGHT */}
        </div>
      </div>
    </section>
  )
}

export default HomeHero

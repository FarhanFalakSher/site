// src/components/MissionWhySection.jsx
import React, { useEffect, useState, useRef } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { useTranslation } from 'react-i18next'

const missionStats = [
  { value: '19+',  label: 'Years Experience' },
  { value: '22',   label: 'Legislative Committees' },
  { value: 'All',  label: 'Court Levels' },
]

const trustIcons = [
  { icon: '🏛️', title: 'Legal Excellence',   text: 'Uncompromising quality' },
  { icon: '🌍',  title: 'GCC Expertise',      text: 'Regional knowledge' },
  { icon: '🤝',  title: 'Strategic Partners', text: 'Business-focused approach' },
  { icon: '🏆',  title: 'Proven Results',     text: '500+ success stories' },
]

const reasons = [
  { num: '01', title: 'Client-Centric Approach',
    blurb: 'Tailored counsel focused on measurable outcomes and long-term value.',
    bullets: ['Dedicated case strategy', 'Transparent communication', 'Outcome tracking'] },
  { num: '02', title: 'Professional Associations',
    blurb: 'Regional & international recognition with active professional memberships.',
    bullets: ['Accredited specialists', 'Ethics & governance', 'Ongoing development'] },
  { num: '03', title: 'Regulatory Mastery',
    blurb: 'Deep command of legislation and regulatory frameworks across sectors.',
    bullets: ['Policy advisory', 'Compliance programs', 'Licensing & filings'] },
  { num: '04', title: 'Dispute Resolution',
    blurb: 'Efficient arbitration and litigation with data-driven preparation.',
    bullets: ['Arbitration & mediation', 'Court representation', 'Negotiation'] },
]

const bottomStats = [
  { value: '25+',   label: 'Years Experience' },
  { value: '500+',  label: 'Cases Won' },
  { value: '1000+', label: 'Clients Served' },
  { value: '6',     label: 'GCC Countries' },
]

export default function MissionWhySection() {
  const [idx, setIdx] = useState(1) // start on "02"
  const touchX = useRef(null)
  const { t } = useTranslation()

  useEffect(() => {
    const reduce = typeof window !== 'undefined'
      && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    AOS.init({ duration: reduce ? 0 : 700, easing: 'ease-out-cubic', once: true, offset: 80 })
  }, [])

  // autoplay (pause on tab blur automatically by JS timers)
  useEffect(() => {
    const id = setInterval(() => setIdx(i => (i + 1) % reasons.length), 6000)
    return () => clearInterval(id)
  }, [])

  const prev = () => setIdx(i => (i - 1 + reasons.length) % reasons.length)
  const next = () => setIdx(i => (i + 1) % reasons.length)

  const onKey = (e) => {
    if (e.key === 'ArrowLeft') prev()
    if (e.key === 'ArrowRight') next()
  }
  const onTouchStart = (e) => (touchX.current = e.changedTouches[0].clientX)
  const onTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - (touchX.current ?? 0)
    if (dx > 50) prev()
    if (dx < -50) next()
  }

  const isRTL =
    (typeof document !== 'undefined' && document?.documentElement?.dir === 'rtl') || false

  return (
    <section className="w-full">
      {/* ================= OUR MISSION ================= */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-[#4b5459] via-[#6c6a63] to-[#b39a67]/70" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-5 md:px-6 py-12 sm:py-16 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 items-center">

            {/* LEFT */}
            <div data-aos="fade-up" className="text-white">
              <span className="inline-flex items-center gap-2 text-[10.5px] sm:text-[11px] font-semibold tracking-widest uppercase
                               px-3 py-1 rounded-full bg-white/10 text-[#D6CB95] border border-white/10">
                ● Our Mission
              </span>

              <h2 className="mt-3 sm:mt-4 text-[#F0EEDC] font-extrabold leading-[1.08]
                             text-[28px] sm:text-4xl md:text-[44px]">
                Legal Excellence
                <br className="hidden md:block" />
                &amp; Professional Commitment
              </h2>

              {/* gold line + dot */}
              <div className="mt-3 flex items-center gap-3">
                <span className="h-[3px] w-16 bg-[#D6CB95] rounded-full" />
                <span className="h-2 w-2 bg-[#D6CB95] rounded-full" />
              </div>

              <p className="mt-5 text-white/90 max-w-xl text-[15.5px] sm:text-[17px] leading-7">
                Our office is committed to providing legal services based on professional expertise
                and high academic competence. We ensure a team of legal scholars specializing in civil,
                commercial, criminal, family matters, and international cases.
              </p>

              <p className="mt-3 text-white/85 max-w-xl text-[15.5px] sm:text-[17px] leading-7">
                Our goal is to offer legal consultations and solutions grounded in scientific knowledge,
                fulfilling clients’ objectives while embracing methods best suited to each matter.
              </p>

              {/* divider */}
              <div className="mt-6 h-px w-full max-w-2xl bg-white/20" />

              {/* mini stats */}
              <div className="mt-5 grid grid-cols-3 max-w-md">
                {missionStats.map((s, i) => (
                  <div key={i} className="text-center">
                    <div className="text-[#D6CB95] text-lg sm:text-xl font-bold leading-none">{s.value}</div>
                    <div className="text-[11px] sm:text-xs text-white/75 mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT - image card */}
            <div data-aos="zoom-in" className="relative">
              <div
                className={`w-full max-w-[560px] ${isRTL ? 'mr-auto' : 'ml-auto'}
                           overflow-hidden rounded-3xl border border-black/10 bg-white
                           shadow-[0_40px_120px_-20px_rgba(0,0,0,0.6)]
                           transition-transform duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_50px_140px_-20px_rgba(0,0,0,0.65)]`}
              >
                <div className="relative">
                  {/* maintain aspect to avoid CLS */}
                  <div className="w-full aspect-[16/9] md:aspect-[16/8] overflow-hidden">
                    <img
                      src="https://lawyer-pi-three.vercel.app/home/new-law-firm.jpg"
                      alt="Legal Framework"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>

                  {/* glass caption */}
                  <div
                    className="absolute left-4 right-4 bottom-4 sm:left-5 sm:right-5 sm:bottom-5
                               rounded-2xl border border-white/20
                               bg-gradient-to-b from-white/10 to-black/40 backdrop-blur-md
                               text-white p-3 sm:p-4 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.7)]
                               transition-colors duration-300 hover:bg-black/45"
                  >
                    <div className="font-semibold text-[14px] sm:text-[15px]">الخـاط Legal Framework</div>
                    <p className="text-[12.5px] sm:text-sm text-white/85 mt-1">
                      Comprehensive legal solutions across corporate, government, and individual sectors.
                    </p>
                  </div>
                </div>
              </div>

              {/* corner star badge */}
              <span className="absolute -top-4 -right-4 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center
                               rounded-full bg-[#C6BC8A] text-white shadow-lg select-none">
                ★
              </span>
            </div>
          </div>

          {/* icons row */}
          <div
            className="mt-8 sm:mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4"
            data-aos="fade-up"
            data-aos-delay="120"
          >
            {trustIcons.map((t, i) => (
              <div
                key={i}
                className="rounded-2xl bg-white/5 border border-white/15 text-white/90
                           px-3.5 py-3.5 sm:px-4 sm:py-4 flex items-start gap-3
                           transition-all duration-300 hover:bg-white/10 hover:border-white/25 hover:-translate-y-0.5"
              >
                <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-white/10 select-none">
                  {t.icon}
                </div>
                <div>
                  <div className="text-[13.5px] sm:text-sm font-semibold">{t.title}</div>
                  <div className="text-[12px] text-white/70">{t.text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================= WHY CHOOSE US ================= */}
      <div className="bg-[#F8F7F3]">
        <div
          className="max-w-6xl mx-auto px-4 sm:px-5 md:px-6 py-12 sm:py-16 md:py-20"
          onKeyDown={onKey} tabIndex={0} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}
          aria-roledescription="carousel" aria-label="Why Choose Us"
        >
          <div className="text-center" data-aos="fade-up">
            <span className="inline-flex items-center gap-2 text-[10.5px] sm:text-[11px] font-semibold tracking-widest uppercase
                             px-3 py-1 rounded-full bg-white text-[#A08E54] border border-black/5">
              ● Why Choose Us
            </span>
            <h3 className="mt-3 text-[22px] sm:text-2xl md:text-3xl font-semibold text-[#2b2f32]">
              Four Reasons to <span className="text-[#A08E54]">Trust Al-Khaldi</span>
            </h3>
            <p className="mt-2 text-[#6d7275] text-[14.5px] sm:text-[15px] max-w-2xl mx-auto">
              Our expertise covers all aspects of legal matters with professional association memberships
              and specialized dispute resolution capabilities.
            </p>
          </div>

          {/* active reason card */}
          <div className="relative mt-7 sm:mt-8" data-aos="fade-up" data-aos-delay="100">
            <div
              className="rounded-2xl bg-white border border-black/5 shadow-[0_18px_60px_-20px_rgba(0,0,0,0.25)]
                         p-4 sm:p-5 md:p-6 flex flex-col md:flex-row md:items-center gap-4 sm:gap-5
                         transition-transform duration-300 hover:-translate-y-0.5"
            >
              <div className="md:w-1/2">
                <div className="inline-flex items-center gap-2 text-[#A08E54] font-semibold">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#F3F2EC]">⚖️</span>
                  <span>{reasons[idx].num}</span>
                </div>
                <h4 className="mt-2 text-lg sm:text-xl font-semibold text-[#2b2f32]">{reasons[idx].title}</h4>
                <p className="mt-1 text-[#6d7275] text-[14.5px] sm:text-[15px]">{reasons[idx].blurb}</p>
              </div>

              <div className="md:w-1/2">
                <div className="text-[13.5px] sm:text-sm font-semibold text-[#2b2f32] mb-2">Key Services</div>
                <ul className="space-y-1 text-[13.5px] sm:text-[14px] text-[#6d7275]">
                  {reasons[idx].bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-[6px] text-[#A08E54]" aria-hidden>›</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className="mt-3 inline-flex items-center rounded-lg bg-[#C6BC8A] text-white
                             px-4 py-2 text-[13px] sm:text-sm font-semibold hover:opacity-95 transition-opacity"
                >
                  Learn More
                </button>
              </div>
            </div>

            {/* arrows (desktop) */}
            <button
              onClick={prev}
              className="absolute -left-3 top-1/2 -translate-y-1/2 hidden md:flex h-9 w-9 items-center justify-center
                         rounded-full bg-white border border-black/10 shadow hover:bg-[#F7F6F1] transition-colors"
              aria-label="Previous"
            >‹</button>
            <button
              onClick={next}
              className="absolute -right-3 top-1/2 -translate-y-1/2 hidden md:flex h-9 w-9 items-center justify-center
                         rounded-full bg-white border border-black/10 shadow hover:bg-[#F7F6F1] transition-colors"
              aria-label="Next"
            >›</button>

            {/* dots */}
            <div className="mt-3 flex justify-center gap-2" role="tablist" aria-label="Slides">
              {reasons.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  role="tab"
                  aria-selected={i === idx}
                  className={`h-1.5 rounded-full transition-all ${i === idx ? 'w-6 bg-[#A08E54]' : 'w-3 bg-black/10'}`}
                />
              ))}
            </div>
          </div>

          {/* bottom stats */}
          <div className="mt-9 sm:mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {bottomStats.map((s, i) => (
              <div
                key={i}
                className="rounded-xl bg-white border border-black/5 shadow-sm px-4 py-4 text-center
                           transition-transform duration-300 hover:-translate-y-0.5"
              >
                <div className="text-lg sm:text-xl font-semibold text-[#2b2f32]">{s.value}</div>
                <div className="text-[12px] text-[#8b8f92]">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

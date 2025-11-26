import React, { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { useTranslation } from 'react-i18next'


const stats = [
  { icon: '🕰️', value: '19+', label: 'Years Experience' },
  { icon: '⚖️', value: '22',  label: 'Legislation Consultants' },
  { icon: '👥', value: '1000+', label: 'Clients Served' },
  { icon: '📂', value: '4',   label: 'Service Categories' },
]

const cards = [
  {
    title: 'Corporate Services',
    img: 'https://lawyer-pi-three.vercel.app/about/corporate.jpeg',
    desc:
      'Legal consultations for company incorporation, intellectual property protection, foreign investments, and commercial contracts.',
    bullets: ['Company Incorporation', 'IP/Trademarks', 'Commercial Contracts'],
  },
  {
    title: 'Government & Semi Government',
    img: 'https://lawyer-pi-three.vercel.app/home/government.jpg',
    desc:
      'Specialized legal counsel for government institutions including legislative consultations, governance practices, and regulatory compliance.',
    bullets: ['Legislative Consultations', 'Governance & Transparency', 'Regulatory Compliance'],
  },
  {
    title: 'Individual Services',
    img: 'https://lawyer-pi-three.vercel.app/about/individual.jpeg',
    desc:
      'Personalized legal advice covering civil, criminal, family cases, debt processing management, and labor disputes.',
    bullets: ['Civil & Criminal Law', 'Family & Personal Law', 'Labor Disputes'],
  },
  {
    title: 'Specialized Services',
    img: 'https://lawyer-pi-three.vercel.app/about/legalsprt.jpeg',
    desc:
      'Banking legal services, arbitration, high-level management consultations, and strategic compliance services.',
    bullets: ['Arbitration & Mediation', 'Banking & Finance', 'Risk Management'],
  },
]

export default function ServicesSection() {
  useEffect(() => {
    AOS.init({ duration: 700, easing: 'ease-out-cubic', once: true, offset: 80 })
  }, [])
 const { t, i18n } = useTranslation()
  return (
    <section id="services" className="bg-white">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-16 md:py-24">
        {/* Header */}
        <div className="text-center" data-aos="fade-up">
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-widest uppercase
                           px-3 py-1 rounded-full bg-[#F3F2EC] text-[#A08E54]">
            ● Legal Expertise
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-semibold text-[#2b2f32]">Our Legal Services</h2>
          <p className="mt-2 text-[#6d7275] max-w-2xl mx-auto">
            Al-Khaldi provides comprehensive legal services with expertise across multiple sectors.
          </p>
        </div>

        {/* Stats row */}
        <div
          className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {stats.map((s, i) => (
            <div
              key={i}
              className="rounded-2xl border border-black/5 bg-white shadow-sm px-4 py-4
                         flex items-center gap-3"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F3F2EC] text-lg">
                {s.icon}
              </div>
              <div>
                <div className="text-xl font-semibold text-[#2b2f32]">{s.value}</div>
                <div className="text-[13px] text-[#8b8f92]">{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Cards */}
        <div
          className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6"
          data-aos="fade-up"
          data-aos-delay="150"
        >
          {cards.map((c, i) => (
            <article
              key={i}
              className="rounded-2xl border border-black/5 bg-white shadow-[0_12px_40px_-12px_rgba(0,0,0,0.15)] overflow-hidden"
            >
              <div className="relative">
                <img
                  src={c.img}
                  alt={c.title}
                  className="w-full h-56 sm:h-64 object-cover"
                  loading="lazy"
                />
                <span className="absolute bottom-3 left-3 text-[12px] px-3 py-1 rounded-full
                                 bg-white/90 border border-black/5 text-[#6d7275]">
                  Practice
                </span>
              </div>

              <div className="p-4 sm:p-5">
                <h3 className="text-[18px] font-semibold text-[#2b2f32]">{c.title}</h3>
                <p className="mt-1 text-[14px] text-[#6d7275]">{c.desc}</p>

                <ul className="mt-3 space-y-1 text-[14px] text-[#6d7275]">
                  {c.bullets.map((b, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-[6px] text-[#A08E54]">›</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <button className="mt-4 inline-flex items-center bg-[#C0B688] text-white rounded-lg border border-[#D6CB95]
                                   px-4 py-2 text-[13px] font-semibold 
                                   hover:bg-[#9F8660]">
                  Learn More
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* CTA Bar */}
        <div
          className="mt-10 rounded-2xl bg-gradient-to-r from-[#C6BC8A] to-[#A99155]
                     text-white p-6 text-center shadow-[0_16px_60px_-12px_rgba(0,0,0,0.25)]"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <h4 className="text-lg font-semibold">Need Legal Assistance?</h4>
          <p className="mt-1 text-sm text-white/90">
            Get professional legal consultation tailored to your specific needs.
          </p>
          <button className="mt-3 inline-flex items-center rounded-lg bg-white/10 hover:bg-white/20
                             px-4 py-2 text-sm font-semibold border border-white/20">
            Contact Us Today
          </button>
        </div>
      </div>
    </section>
  )
}

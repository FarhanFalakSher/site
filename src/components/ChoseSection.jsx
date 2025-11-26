import React, { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { useTranslation } from 'react-i18next'

/* -------- KPI tiles -------- */
const KPIS = [
  { icon: '🏛️', value: '25+', label: 'Years Experience' },
  { icon: '👥', value: '500+', label: 'Satisfied Clients' },
  { icon: '✅', value: '98%', label: 'Success Rate' },
  { icon: '🌍', value: '6',   label: 'GCC Countries' },
]

/* -------- Optional feature cards (kept, matches your previous layout) -------- */
const FEATURES = [
  {
    icon: '⚖️',
    title: 'Comprehensive Legal Coverage',
    body:
      'Our expertise covers all aspects of legal matters including commercial, criminal, civil, corporate, investment, and family law across all court levels.',
  },
  {
    icon: '📑',
    title: 'Professional Ethics & Standards',
    body:
      'We maintain the highest professional ethics standards and confidentiality of information when dealing with our clients, ensuring complete trust.',
  },
  {
    icon: '🔐',
    title: 'Client Information Protection',
    body:
      'Our commitment to maintaining professional standards and confidentiality guarantees the security and protection of all client information.',
  },
  {
    icon: '⏺️',
    title: 'Professional Associations Network',
    body:
      'Our lawyers are members of relevant professional associations locally, regionally, and internationally, ensuring global standards.',
  },
]

export default function WhyChooseSection() {
  const { t } = useTranslation()
  useEffect(() => {
    AOS.init({ duration: 650, easing: 'ease-out-cubic', once: true, offset: 80 })
  }, [])

  return (
    <section className="relative py-14 md:py-18">
      <style>{`
        .gold-chip{
          background:linear-gradient(180deg,#EADDAF 0%,#BBA468 100%);
          box-shadow:0 12px 26px -18px rgba(0,0,0,.25), inset 0 1px 0 rgba(255,255,255,.5);
        }
        .img-card{
          box-shadow:0 30px 100px -40px rgba(0,0,0,.35);
        }
        .kpi-card{
          transition:transform .25s ease,box-shadow .25s ease,border-color .25s ease;
          box-shadow:0 22px 50px -28px rgba(0,0,0,.18);
        }
        .kpi-card:hover{
          transform:translateY(-6px);
          box-shadow:0 34px 90px -34px rgba(0,0,0,.22);
          border-color:#E6DDB6;
        }
        .feature-card{
          transition:transform .25s ease, box-shadow .25s ease, border-color .25s ease;
          box-shadow:0 28px 60px -30px rgba(0,0,0,.18);
        }
        .feature-card:hover{
          transform:translateY(-6px);
          box-shadow:0 36px 90px -34px rgba(0,0,0,.22);
          border-color:#E8DEB4;
        }
        .feature-title{ transition:color .2s ease }
        .feature-card:hover .feature-title{ color:#9B835F }
      `}</style>

      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        {/* Top chip + heading + tagline */}
        <div className="text-center" data-aos="fade-up">
          <span className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-widest uppercase px-4 py-2 rounded-full bg-white shadow-sm border border-black/5 text-[#7c7450]">
            <span className="text-[14px]">🏅</span>
            {t('WHY CHOOSE US') || 'WHY CHOOSE US'}
          </span>

          <h2 className="mt-5 text-[36px] md:text-[44px] font-extrabold text-[#2B2F32] leading-tight">
            {t('Why Choose') || 'Why Choose'}{' '}
            <span className="text-[#BBA468]">
              {t('Al Khaldi Law Firm') || 'Al Khaldi Law Firm'}
            </span>
          </h2>

          <p className="mt-3 max-w-3xl mx-auto text-[15px] md:text-[16px] text-[#697076]">
            {t(
              'Selecting the right legal partner is crucial. We combine legal expertise, client-first approach, and proven results to deliver excellence.'
            ) ||
              'Selecting the right legal partner is crucial. We combine legal expertise, client-first approach, and proven results to deliver excellence.'}
          </p>
        </div>

        {/* Left copy (+ KPIs) & Right image */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1.05fr)] gap-10 items-start">
          {/* LEFT */}
          <div data-aos="fade-right" className="max-w-[680px]">
            <h3 className="text-[28px] md:text-[32px] font-extrabold text-[#2B2F32]">
              {t('Our Commitment to') || 'Our Commitment to'}{' '}
              <span className="text-[#C7B681]">{t('Excellence') || 'Excellence'}</span>
            </h3>

            <p className="mt-3 text-[15px] leading-7 text-[#5D6469]">
              {t(
                'We understand that legal issues can be stressful and complex. Our team works tirelessly to ensure your rights are protected and your case is handled with utmost professionalism.'
              ) ||
                'We understand that legal issues can be stressful and complex. Our team works tirelessly to ensure your rights are protected and your case is handled with utmost professionalism.'}
            </p>
            <p className="mt-3 text-[15px] leading-7 text-[#5D6469]">
              {t(
                'Our dedication goes beyond legal representation — we aim to be a trusted advisor, strong advocate, and reliable partner in every step of your legal journey.'
              ) ||
                'Our dedication goes beyond legal representation — we aim to be a trusted advisor, strong advocate, and reliable partner in every step of your legal journey.'}
            </p>

            {/* KPI Grid (2x2) */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {KPIS.map((k, i) => (
                <div key={i} className="kpi-card rounded-2xl border border-[#E8EBEE] bg-white p-7 text-center">
                  <div className="mx-auto inline-grid h-12 w-12 place-items-center rounded-xl gold-chip text-[#2B2F32] text-[18px]">
                    {k.icon}
                  </div>
                  <div className="mt-4 text-[28px] font-extrabold text-[#2B2F32]">{k.value}</div>
                  <div className="mt-1 text-[13px] font-medium text-[#80878D]">{k.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT */}
          <div data-aos="zoom-in">
            <div className="relative overflow-hidden rounded-2xl border border-[#E6EAEE] bg-white img-card">
              <img
                src="https://lawyer-pi-three.vercel.app/home/whychoseus.jpg"
                alt="Legal Partner"
                className="w-full h-[330px] md:h-[440px] object-cover"
              />
              <span className="absolute top-3 left-3 inline-flex items-center gap-2 rounded-full bg-white/95 backdrop-blur px-3 py-1 text-[12.5px] font-semibold text-[#4F555B] border border-black/10 shadow">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                {t('Trusted Partner') || 'Trusted Partner'}
              </span>
            </div>
          </div>
        </div>

        {/* ---- keep your existing “features row” & CTA (optional) ---- */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" data-aos="fade-up">
          {FEATURES.map((f, i) => (
            <article key={i} className="feature-card rounded-2xl border border-[#ECEFF2] bg-white p-6 h-full">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl gold-chip text-white">
                <span className="text-[16px]">{f.icon}</span>
              </div>
              <h4 className="feature-title text-[16px] font-semibold text-[#2B2F32] leading-snug">{f.title}</h4>
              <p className="mt-3 text-[13.5px] leading-6 text-[#6d7275]">{f.body}</p>
            </article>
          ))}
        </div>

        <div className="mt-12" data-aos="fade-up">
          <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-[#6b645b] to-[#a99155] text-white px-6 md:px-8 py-8 shadow-[0_30px_100px_-30px_rgba(0,0,0,0.35)]">
            <div className="flex flex-col items-center text-center">
              <span className="inline-grid h-8 w-8 place-items-center rounded-full bg-white/15 mb-2">⚙️</span>
              <h4 className="text-[16px] md:text-[18px] font-semibold">
                {t('Your Trusted Legal Partner in the GCC') || 'Your Trusted Legal Partner in the GCC'}
              </h4>
              <p className="mt-2 max-w-2xl text-[13.5px] text-white/95">
                {t(
                  'Choosing Al Khaldi Law Firm means choosing trust, transparency, and results. Whether you are an individual, a corporate client, or a government entity, our mission is to deliver unmatched legal solutions tailored to your needs.'
                ) ||
                  'Choosing Al Khaldi Law Firm means choosing trust, transparency, and results. Whether you are an individual, a corporate client, or a government entity, our mission is to deliver unmatched legal solutions tailored to your needs.'}
              </p>

              <div className="mt-5 flex flex-col sm:flex-row gap-3">
                <button className="rounded-lg px-5 py-2.5 text-[13px] font-semibold bg-white/90 text-[#2B2F32] border border-white/40 shadow hover:bg-white transition-colors">
                  {t('Get Consultation') || 'Get Consultation'}
                </button>
                <button className="rounded-lg px-5 py-2.5 text-[13px] font-semibold bg-white/10 text-white border border-white/30 hover:bg-white hover:text-black transition-colors">
                  {t('Learn More') || 'Learn More'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

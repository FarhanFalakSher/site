import React, { useEffect, useMemo, useState, Fragment } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'

/* -------------------- DATA -------------------- */
const steps = [
  {
    n: 1,
    title: 'Establish Sound Legal Practice',
    body:
      'We strive to establish an entity rooted in sound legal practice, respecting laws and institutions.',
    icon: '⚖️',
  },
  {
    n: 2,
    title: 'Complete Professional Competence',
    body:
      'Our professionalism is achieved through complete competence, experience, and unwavering credibility in all legal matters.',
    icon: '🎯',
  },
  {
    n: 3,
    title: 'Engage with Local Community',
    body:
      'We engage with our local environment by understanding community needs and providing legal assistance to those in need.',
    icon: '🫱🏻‍🫲🏽',
  },
  {
    n: 4,
    title: 'Expand International Practice',
    body:
      'We broaden our client base and expand our practice to a wider geographic scope within the international community.',
    icon: '🌍',
  },
  {
    n: 5,
    title: 'Innovation in Legal Services',
    body:
      'We embrace new methods that align with technological advancements and current scientific progress.',
    icon: '💡',
  },
]

/* split into rows of 2 for desktop layout */
const toRows = (arr) => {
  const out = []
  for (let i = 0; i < arr.length; i += 2) out.push(arr.slice(i, i + 2))
  return out
}

/* tiny helper for conditional classes (avoids dynamic Tailwind templates) */
const cx = (...a) => a.filter(Boolean).join(' ')

/* -------------------- CARD -------------------- */
/* `side` here is PHYSICAL relative to the center rail: "left" or "right".
   It should NOT depend on RTL/LTR. */
function StepCard({ step, side, delay }) {
  const isLeft = side === 'left'
  const edge = isLeft ? 'right' : 'left'
  const cornerClass = isLeft ? 'right-[-14px]' : 'left-[-14px]'

  return (
    <article
      data-aos={isLeft ? 'fade-right' : 'fade-left'}
      data-aos-delay={delay}
      className="relative w-full max-w-[720px] rounded-[14px] px-5 py-6 sm:px-6 sm:py-7 text-white transition-transform hover:-translate-y-[3px]"
      style={{
        background:
          'linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(32,36,40,0.70) 100%)',
        border: '1px solid rgba(255,255,255,.20)',
        boxShadow:
          '0 24px 60px -26px rgba(0,0,0,.65), inset 0 1px 0 rgba(255,255,255,.08)',
      }}
    >
      {/* numbered gold corner pin */}
      <span
        className={cx(
          'hidden sm:grid absolute -top-[10px] place-items-center h-7 w-7 rounded-full text-[12px] font-extrabold text-[#2b2f32] shadow-md border border-white/60',
          cornerClass
        )}
        style={{
          background: 'linear-gradient(180deg,#F5E7B5 0%,#C9B070 100%)',
        }}
        aria-hidden
      >
        {step.n}
      </span>

      {/* connector to the center rail (desktop only) */}
      <span
        aria-hidden
        className="hidden lg:block absolute top-1/2 -translate-y-1/2 h-[2px] bg-[#D6CB95]"
        style={{
          [edge]: '100%',
          width: 'calc(var(--railW)/2 - var(--node)/2 - 8px)',
        }}
      />
      <span
        aria-hidden
        className="hidden lg:block absolute top-1/2 -translate-y-1/2 rounded-full border border-white/60"
        style={{
          [edge]: 'calc(100% + var(--railW)/2 - var(--node)/2)',
          width: 'var(--node)',
          height: 'var(--node)',
          background: '#D6CB95',
        }}
      />

      {/* header */}
      <div className="flex items-center gap-3 sm:gap-4">
        <span
          className="inline-grid place-items-center h-10 w-10 sm:h-12 sm:w-12 rounded-[12px] text-[#2b2f32] text-[18px] sm:text-[20px] shadow border border-white/40"
          style={{
            background: 'linear-gradient(180deg,#F5E7B5 0%, #C9B070 100%)',
          }}
          aria-hidden
        >
          {step.icon}
        </span>
        <h3 className="font-serif text-[20px] sm:text-[22px] md:text-[24px] font-extrabold tracking-tight">
          {step.title}
        </h3>
      </div>

      <p className="mt-3 sm:mt-4 text-[14px] sm:text-[15px] leading-7 text-white/92">
        {step.body}
      </p>

      <button className="mt-3 sm:mt-4 inline-flex items-center gap-2 text-[12.5px] sm:text-[13px] font-semibold text-[#EDE6C8] hover:text-white">
        Learn More <span className="translate-y-[1px]">›</span>
      </button>
    </article>
  )
}

/* -------------------- MODAL -------------------- */
function ConsultationModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return
    const h = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="relative z-[201] w-[min(940px,92vw)] max-h[88vh] max-h-[88vh] overflow-auto rounded-2xl bg-gradient-to-b from-white/85 to-white/80 text-[#1e2329] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] border border-black/10">
        {/* header */}
        <div className="sticky top-0 flex items-center gap-3 px-4 sm:px-6 py-3 sm:py-4 border-b bg-white/70 backdrop-blur z-10">
          <span className="inline-grid h-9 w-9 place-items-center rounded-lg bg-[#2b2f32] text-white">
            ⚖️
          </span>
          <div className="flex-1">
            <h3 className="font-serif text-[18px] sm:text-[20px] font-extrabold leading-tight">
              Book Legal Consultation
            </h3>
            <p className="text-[12px] sm:text-[12.5px] text-[#7a7f86]">
              AL KHALDI Law Firm &amp; Legal Consultations
            </p>
          </div>
          <button
            onClick={onClose}
            className="ml-2 h-9 w-9 rounded-full bg-[#e9e6db] hover:bg-[#e3dac0] text-[#4b463a] font-bold"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        {/* body */}
        <div className="px-4 sm:px-6 py-5 sm:py-6 space-y-5 sm:space-y-6">
          {/* Personal */}
          <section className="rounded-xl border border-black/10 bg-white/60 p-3 sm:p-4">
            <h4 className="mb-3 flex items-center gap-2 font-semibold text-[#524a3a]">
              <span>🗂️</span> Personal Information
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              <label className="block">
                <span className="text-[12.5px] sm:text-[13px] font-medium text-[#5a5e65]">
                  Full Name *
                </span>
                <input
                  className="mt-1 w-full rounded-lg border border-black/10 bg-white/70 px-3 py-2 outline-none focus:ring-2 focus:ring-[#C9B070]"
                  placeholder="Enter your full name"
                />
              </label>
              <label className="block">
                <span className="text-[12.5px] sm:text-[13px] font-medium text-[#5a5e65]">
                  Phone Number (WhatsApp) *
                </span>
                <input
                  className="mt-1 w-full rounded-lg border border-black/10 bg-white/70 px-3 py-2 outline-none focus:ring-2 focus:ring-[#C9B070]"
                  placeholder="+974 XXXX XXXX"
                />
              </label>
              <label className="block md:col-span-2">
                <span className="text-[12.5px] sm:text-[13px] font-medium text-[#5a5e65]">
                  Email Address *
                </span>
                <input
                  type="email"
                  className="mt-1 w-full rounded-lg border border-black/10 bg-white/70 px-3 py-2 outline-none focus:ring-2 focus:ring-[#C9B070]"
                  placeholder="Enter your email address"
                />
              </label>
            </div>
          </section>

          {/* Preferences */}
          <section className="rounded-xl border border-black/10 bg-white/60 p-3 sm:p-4">
            <h4 className="mb-3 flex items-center gap-2 font-semibold text-[#524a3a]">
              <span>💬</span> Consultation Preferences
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              <label className="block">
                <span className="text-[12.5px] sm:text-[13px] font-medium text-[#5a5e65]">
                  Preferred Consultation Language *
                </span>
                <select className="mt-1 w-full rounded-lg border border-black/10 bg-white/70 px-3 py-2 outline-none focus:ring-2 focus:ring-[#C9B070]">
                  <option>Select language</option>
                  <option>Arabic</option>
                  <option>English</option>
                  <option>French</option>
                </select>
              </label>
              <label className="block">
                <span className="text-[12.5px] sm:text-[13px] font-medium text-[#5a5e65]">
                  Preferred Consultation Method *
                </span>
                <select className="mt-1 w-full rounded-lg border border-black/10 bg-white/70 px-3 py-2 outline-none focus:ring-2 focus:ring-[#C9B070]">
                  <option>Select method</option>
                  <option>In Office</option>
                  <option>Phone</option>
                  <option>Video Call</option>
                </select>
              </label>
              <label className="block">
                <span className="text-[12.5px] sm:text-[13px] font-medium text-[#5a5e65]">
                  Preferred Date &amp; Time *
                </span>
                <input
                  type="datetime-local"
                  className="mt-1 w-full rounded-lg border border-black/10 bg-white/70 px-3 py-2 outline-none focus:ring-2 focus:ring-[#C9B070]"
                />
              </label>
              <label className="block">
                <span className="text-[12.5px] sm:text-[13px] font-medium text-[#5a5e65]">
                  Urgency Level *
                </span>
                <select className="mt-1 w-full rounded-lg border border-black/10 bg-white/70 px-3 py-2 outline-none focus:ring-2 focus:ring-[#C9B070]">
                  <option>Select urgency</option>
                  <option>Normal</option>
                  <option>High</option>
                  <option>Critical</option>
                </select>
              </label>
            </div>
          </section>

          {/* Case */}
          <section className="rounded-xl border border-black/10 bg-white/60 p-3 sm:p-4">
            <h4 className="mb-3 flex items-center gap-2 font-semibold text-[#524a3a]">
              <span>📄</span> Case Information
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              <label className="block">
                <span className="text-[12.5px] sm:text-[13px] font-medium text-[#5a5e65]">
                  Case Category *
                </span>
                <select className="mt-1 w-full rounded-lg border border-black/10 bg-white/70 px-3 py-2 outline-none focus:ring-2 focus:ring-[#C9B070]">
                  <option>Select case category</option>
                  <option>Corporate</option>
                  <option>Civil</option>
                  <option>Criminal</option>
                  <option>Family</option>
                </select>
              </label>
              <label className="block">
                <span className="text-[12.5px] sm:text-[13px] font-medium text-[#5a5e65]">
                  Location
                </span>
                <input
                  className="mt-1 w-full rounded-lg border border-black/10 bg-white/70 px-3 py-2 outline-none focus:ring-2 focus:ring-[#C9B070]"
                  placeholder="City / Country"
                />
              </label>
              <label className="block md:col-span-2">
                <span className="text-[12.5px] sm:text-[13px] font-medium text-[#5a5e65]">
                  Brief Description *
                </span>
                <textarea
                  rows={4}
                  className="mt-1 w-full rounded-lg border border-black/10 bg-white/70 px-3 py-2 outline-none focus:ring-2 focus:ring-[#C9B070]"
                  placeholder="Tell us briefly about your case..."
                />
              </label>
            </div>
          </section>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3 pt-1 sm:pt-2">
            <button className="px-4 py-2 rounded-md border border-black/10 bg-white/70 hover:bg-white" onClick={onClose}>
              Cancel
            </button>
            <button className="px-5 py-2.5 rounded-md font-semibold text-white bg-gradient-to-r from-[#C6BC8A] to-[#A99155]">
              Submit Request
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* -------------------- SECTION -------------------- */
export default function StrategicObjectives() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    AOS.init({
      duration: prefersReduced ? 0 : 600,
      easing: 'ease-out',
      once: true,
      offset: 80,
    })
  }, [])

  /* RTL only swaps which grid column the card sits in.
     It does NOT change StepCard's `side` (that stays physical). */
  const isRTL =
    (typeof document !== 'undefined' &&
      document?.documentElement?.dir === 'rtl') ||
    false

  const rows = useMemo(() => toRows(steps), [])

  return (
    <section className="relative isolate overflow-hidden">
      {/* background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#3F474E] via-[#5E5B55] to-[#B98A55]" />
      {/* top vignette */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-20 sm:h-28 bg-gradient-to-b from-black/30 to-transparent" />

      <div className="relative max-w-[1200px] mx-auto px-4 md:px-6 pt-12 sm:pt-16 pb-16 sm:pb-24 text-white">
        {/* header */}
        <div className="text-center" data-aos="fade-up">
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-widest uppercase px-3 py-1 rounded-full bg-white/10 text-[#D6CB95] border border-white/10">
            ● Our Mission
          </span>
          <h2 className="mt-4 font text-[25px] sm:text-[38px] md:text-[55px] leading-[1.05] font-bold">
            Strategic <span className="text-[#D6CB95]">Objectives</span>
            <br className="hidden md:block" />
            <span> for Legal Excellence</span>
          </h2>
          <p className="mt-3 sm:mt-4 text-[15px] sm:text-[16px] text-white/90 max-w-[900px] mx-auto">
            At <span className="text-[#D6CB95]">Al-Khaldi</span>, our mission is
            guided by five core objectives that ensure exceptional legal
            services.
          </p>
        </div>

        {/* TIMELINE */}
        <div className="relative mt-8 sm:mt-10">
          {/* center rail */}
          <span
            aria-hidden
            className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-0 bottom-28 w-[2px] bg-gradient-to-b from-white/30 via-white/45 to-[#D6CB95]/65 rounded"
          />

          <div className="space-y-8 sm:space-y-12 lg:space-y-16">
            {rows.map((pair, rowIdx) => {
              const [left, right] = pair
              const railW = 160 // visual width of the rail "zone"
              const node = 16   // node size

              return (
                <Fragment key={rowIdx}>
                  {/* 3-column grid on lg; fixed classes (no dynamic templates) */}
                  <div
                    className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_160px_minmax(0,1fr)] gap-x-8 lg:gap-x-10 items-start"
                    style={{ '--railW': `${railW}px`, '--node': `${node}px` }}
                  >
                    {/* LEFT column (physical left of rail) */}
                    <div className={cx('lg:col-start-1', isRTL && 'lg:col-start-3')}>
                      {left && (
                        <StepCard
                          step={left}
                          side="left"             // <-- physical left
                          delay={60 + rowIdx * 140}
                        />
                      )}
                    </div>

                    {/* CENTER ornaments */}
                    <div className="relative hidden lg:flex lg:col-start-2 items-center justify-center">
                      <span className="absolute h-[160px] w-[160px] rounded-full border border-white/14" />
                      <span className="absolute h-[112px] w-[112px] rounded-full border border-white/12" />
                      <span className="absolute h-[68px] w-[68px] rounded-full border border-white/10" />
                      <span className="h-[10px] w-[10px] rounded-full bg-white/35" />
                      <span className="absolute h-[2px] w-8 bg-white/30 -translate-x-[24px]" />
                      <span className="absolute h-[2px] w-8 bg-white/30 translate-x-[24px]" />
                    </div>

                    {/* RIGHT column (physical right of rail) */}
                    <div className={cx('mt-4 lg:mt-0 lg:col-start-3', isRTL && 'lg:col-start-1')}>
                      {right && (
                        <StepCard
                          step={right}
                          side="right"            // <-- physical right
                          delay={120 + rowIdx * 140}
                        />
                      )}
                    </div>
                  </div>

                  {/* faint background justice icon */}
                  <div className="hidden lg:block relative h-0">
                    <span
                      className={cx(
                        'absolute top-[-92px] h-[140px] w-[140px] rounded-full border border-white/12 text-white/12 grid place-items-center text-5xl',
                        rowIdx % 2 === 0 ? 'right-[9%]' : 'left-[9%]'
                      )}
                    >
                      ⚖️
                    </span>
                  </div>
                </Fragment>
              )
            })}
          </div>

          {/* dotted tail */}
          <div className="hidden lg:block text-center mt-6">
            <span className="inline-block text-[#E9DFC1] text-[10px] tracking-[0.4em] select-none">
              • • • •
            </span>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10 sm:mt-12">
          <div
            data-aos="fade-up"
            className="mx-auto w-full max-w-[860px] rounded-[14px] border px-5 sm:px-8 py-6 sm:py-8 text-center"
            style={{
              borderColor: 'rgba(255,255,255,.22)',
              background:
                'linear-gradient(180deg, rgba(241,234,206,0.12) 0%, rgba(240,227,190,0.10) 100%)',
              boxShadow:
                '0 22px 80px -24px rgba(0,0,0,.55), inset 0 1px 0 rgba(255,255,255,.06)',
            }}
          >
            <h4 className="font-serif font-semibold text-[15px] sm:text-[16px]">
              Experience Our Commitment to Excellence
            </h4>
            <p className="mt-2 text-[13px] sm:text-[13.5px] text-white/90">
              Let Al-Khaldi guide you through your legal journey with our
              proven objectives and unwavering dedication.
            </p>
            <button
              onClick={() => setOpen(true)}
              className="mt-4 sm:mt-5 inline-flex items-center rounded-md px-4 sm:px-5 py-2.5 text-[12.5px] font-semibold text-white bg-gradient-to-r from-[#C6BC8A] to-[#A99155] shadow hover:opacity-95"
            >
              Get Started Today
            </button>
          </div>
        </div>
      </div>

      {/* modal */}
      <ConsultationModal open={open} onClose={() => setOpen(false)} />
    </section>
  )
}

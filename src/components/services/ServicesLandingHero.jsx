import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useTranslation } from 'react-i18next'

/**
 * Services Landing Hero
 * Large copy, CTA buttons, left metrics, and a right glass panel.
 * Now responsive across all screens (xs → xl) with only class tweaks.
 */
export default function ServicesLandingHero() {
  useEffect(() => {
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    AOS.init({ duration: reduce ? 0 : 800, once: true, offset: 80, easing: "ease-out" });
  }, []);
  const { t } = useTranslation()

  const categories = [
    {
      title: "Corporate Services",
      desc: "Company incorporation, IP protection, mergers & acquisitions",
      icon: <BriefcaseIcon className="h-5 w-5 sm:h-6 sm:w-6" />,
      href: "/services/corporates",
    },
    {
      title: "Government Relations",
      desc: "Legislative consultations, regulatory compliance, governance",
      icon: <ShieldIcon className="h-5 w-5 sm:h-6 sm:w-6" />,
      href: "/services/government",
    },
    {
      title: "Individual Services",
      desc: "Family law, criminal defense, personal legal matters",
      icon: <UserIcon className="h-5 w-5 sm:h-6 sm:w-6" />,
      href: "/services/individuals",
    },
    {
      title: "Legal Support",
      desc: "Banking services, arbitration, risk management",
      icon: <GavelIcon className="h-5 w-5 sm:h-6 sm:w-6" />,
      href: "/services",
    },
  ];

  return (
    <section className="relative overflow-hidden">
      {/* Background: charcoal -> warm gold  */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#3b4149_0%,#3b4149_35%,#7a6550_125%)]" />

      <div className="relative mx-auto w-full max-w-[1220px] px-4 sm:px-5 md:px-6 pt-24 sm:pt-28 md:pt-28 lg:pt-28 pb-14 sm:pb-16 md:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 md:gap-12 items-start">
          {/* LEFT SIDE */}
          <div className="md:col-span-6" data-aos="fade-right">
            {/* tiny pill */}
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 ring-1 ring-white/15 text-[#D9C796] px-3 sm:px-4 py-1.5 sm:py-2 mb-4 sm:mb-6">
              <SparkIcon className="h-4 w-4" />
              <span className="text-[11.5px] sm:text-[12px] tracking-wide font-semibold">
                COMPREHENSIVE LEGAL SERVICES
              </span>
            </div>

            <h1 className="text-white font-extrabold leading-[1.12] sm:leading-[1.1] text-[32px] sm:text-[40px] md:text-[48px] lg:text-[56px]">
              Expert Legal
              <br />
              <span className="text-[#D9C796]">Services</span>
              <br />
              Across the GCC
            </h1>

            {/* gold underline dots */}
            <div className="mt-4 sm:mt-6 flex items-center gap-3">
              <span className="inline-block h-[3px] w-14 sm:w-16 bg-[#D9C796] rounded-full" />
              <span className="inline-block h-[6px] w-[6px] bg-[#D9C796] rounded-full opacity-80" />
            </div>

            <p className="mt-4 sm:mt-6 text-slate-200/90 text-[14.5px] sm:text-[15.5px] leading-7">
              From corporate law to individual representation, from government
              institutions to specialized banking services, Al-Khaldi Law Firm
              provides comprehensive legal solutions backed by over 25 years of
              professional excellence and deep expertise across all legal
              domains.
            </p>

            <div className="mt-5 sm:mt-6 flex flex-wrap gap-3 sm:gap-4">
              <a
                href="/services"
                className="inline-flex items-center gap-2 rounded-xl px-5 sm:px-6 py-2.5 sm:py-3 font-semibold
                           text-white shadow-[0_18px_40px_-20px_rgba(0,0,0,0.5)]
                           bg-[linear-gradient(145deg,#CBB686,#937E59)]"
              >
                <ArrowRightIcon className="h-5 w-5 text-white/90" />
                <span className="text-[13.5px] sm:text-[14px]">Explore Our Services</span>
              </a>

              <a
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl px-5 sm:px-6 py-2.5 sm:py-3 font-semibold text-white/90
                           ring-2 ring-white/40 hover:bg-white/5 transition"
              >
                <ChatIcon className="h-5 w-5" />
                <span className="text-[13.5px] sm:text-[14px]">Contact Us Today</span>
              </a>
            </div>

            {/* Mini cards (Cases / Years) */}
            <div className="mt-5 sm:mt-6 grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 gap-3.5 sm:gap-4">
              <MetricCard
                icon={<ScaleIcon className="h-5 w-5" />}
                value="500+"
                label="Cases Handled"
              />
              <MetricCard
                icon={<StarIcon className="h-5 w-5" />}
                value="25+"
                label="Years Experience"
              />
            </div>
          </div>

          {/* RIGHT GLASS PANEL */}
          <div className="md:col-span-6" data-aos="fade-left">
            <div className="relative rounded-3xl bg-white/10 backdrop-blur-[2px] ring-1 ring-white/15
                            shadow-[0_40px_110px_-35px_rgba(0,0,0,0.6)] p-4 sm:p-5 md:p-6">
              {/* 25+ Years badge */}
              <div className="absolute -top-4 sm:-top-5 right-4 sm:right-6">
                <div className="rounded-xl px-3.5 sm:px-4 py-1.5 sm:py-2 bg-[linear-gradient(145deg,#CBB686,#937E59)] text-white font-bold text-[12.5px] sm:text-[13.5px] shadow-lg">
                  25+ Years
                </div>
              </div>

              <h3 className="text-white/95 font-semibold text-base sm:text-lg md:text-xl px-0.5 sm:px-1 mb-2.5 sm:mb-3">
                Our Service Categories
              </h3>

              <div className="space-y-3.5 sm:space-y-4">
                {categories.map((c) => (
                  <a
                    key={c.title}
                    href={c.href}
                    className="group flex items-start gap-3.5 sm:gap-4 rounded-2xl bg-white/8 ring-1 ring-white/10
                               px-3.5 sm:px-4 py-3.5 sm:py-4 hover:bg-white/12 transition"
                  >
                    <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl
                                    bg-[linear-gradient(145deg,#CBB686,#937E59)] text-white/95 shrink-0">
                      {c.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-white font-semibold text-[14.5px] sm:text-[15px] truncate">
                          {c.title}
                        </p>
                        <ChevronRightIcon className="h-4 w-4 sm:h-5 sm:w-5 text-white/60 group-hover:text-white/90 shrink-0" />
                      </div>
                      <p className="text-[12.5px] sm:text-[13px] text-white/70 mt-1">
                        {c.desc}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* bottom summary metrics */}
        <div className="mt-8 sm:mt-10 md:mt-12 border-t border-white/10 pt-6 sm:pt-7 md:pt-8" data-aos="fade-up">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 text-center">
            <BottomMetric icon={<ScaleIcon className="h-5 w-5 sm:h-6 sm:w-6" />} value="500+" label="Cases Handled" />
            <BottomMetric icon={<StarIcon className="h-5 w-5 sm:h-6 sm:w-6" />} value="25+" label="Years Experience" />
            <BottomMetric icon={<GridIcon className="h-5 w-5 sm:h-6 sm:w-6" />} value="4" label="Service Categories" />
            <BottomMetric icon={<NetworkIcon className="h-5 w-5 sm:h-6 sm:w-6" />} value="6" label="GCC Countries" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- building blocks ---------- */
function MetricCard({ icon, value, label }) {
  return (
    <div className="rounded-2xl bg-white/8 ring-1 ring-white/10 p-3.5 sm:p-4">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl
                        bg-[linear-gradient(145deg,#CBB686,#937E59)] text-white/95">
          {icon}
        </div>
        <div>
          <div className="text-white font-bold text-[16px] sm:text-lg leading-tight">{value}</div>
          <div className="text-white/70 text-[11.5px] sm:text-[12px]">{label}</div>
        </div>
      </div>
    </div>
  );
}

function BottomMetric({ icon, value, label }) {
  return (
    <div className="flex flex-col items-center gap-1.5 sm:gap-2">
      <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl
                      bg-white/10 ring-1 ring-white/15 text-white/90">
        {icon}
      </div>
      <div className="text-white font-bold text-[16px] sm:text-xl leading-tight">{value}</div>
      <div className="text-white/70 text-[11.5px] sm:text-[12px]">{label}</div>
    </div>
  );
}

/* ---------- tiny inline icons ---------- */
function SparkIcon({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="m12 2 2.3 5 5 2.3-5 2.4-2.3 5-2.3-5-5-2.4 5-2.3L12 2Z" />
    </svg>
  );
}
function ArrowRightIcon({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M13 5l7 7-7 7v-4H4v-6h9V5Z" />
    </svg>
  );
}
function ChatIcon({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M4 3h16a2 2 0 0 1 2 2v12l-4-3H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
    </svg>
  );
}
function BriefcaseIcon({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M10 4h4a2 2 0 0 1 2 2v1h3a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3V10a3 3 0 0 1 3-3h3V6a2 2 0 0 1 2-2Zm4 3V6h-4v1h4Z" />
    </svg>
  );
}
function ShieldIcon({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2 3 6v6c0 5 3.8 9.4 9 10 5.2-.6 9-5 9-10V6l-9-4Zm0 2.2 7 3.1v4.7c0 4-2.9 7.6-7 8.1-4.1-.5-7-4.1-7-8.1V7.3l7-3.1Z" />
    </svg>
  );
}
function UserIcon({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 12c4.4 0 8 2.4 8 5.4V22H4v-2.6c0-3 3.6-5.4 8-5.4Z" />
    </svg>
  );
}
function GavelIcon({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="m7 2 5 5-2 2-5-5L7 2Zm6 6 3 3-9 9H4v-3l9-9Zm6.3 2.9L21 9.6 14.4 3 13 4.4l6.6 6.5Z" />
    </svg>
  );
}
function ScaleIcon({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M11 3h2v3h4v2h-4v10a4 4 0 1 1-2 0V8H7V6h4V3Zm-7.5 7L1 6h9l-2.5 4H3.5Zm11 0L12 6h9l-2.5 4h-4Z" />
    </svg>
  );
}
function StarIcon({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="m12 2 3.1 6.2 6.9 1-5 4.8 1.2 6.8L12 18l-6.2 3.8 1.2-6.8-5-4.8 6.9-1L12 2Z" />
    </svg>
  );
}
function GridIcon({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M3 3h8v8H3V3Zm10 0h8v8h-8V3ZM3 13h8v8H3v-8Zm10 0h8v8h-8v-8Z" />
    </svg>
  );
}
function NetworkIcon({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm0 7a5 5 0 0 1 5 5h3l-4 5-4-5h3a3 3 0 1 0-6 0h3l-4 5-4-5h3a5 5 0 0 1 5-5Z" />
    </svg>
  );
}
function ChevronRightIcon({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="m9 6 6 6-6 6V6Z" />
    </svg>
  );
}

// src/components/ServicesCategoriesGrid.jsx
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useTranslation } from "react-i18next";

export default function ServicesCategoriesGrid() {
  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    AOS.init({
      duration: reduce ? 0 : 800,
      once: true,
      offset: 80,
      easing: "ease-out",
    });
  }, []);
  const { t } = useTranslation();

  const cards = [
    {
      number: "01",
      icon: <BriefcaseIcon className="h-5 w-5 sm:h-6 sm:w-6 text-white" />,
      tag: "BUSINESS LEGAL SOLUTIONS",
      title: "Corporate Services",
      desc: "Complete legal framework for corporations including incorporation, IP protection, and commercial transactions.",
      left: ["Company Incorporation", "Foreign Investments"],
      right: ["IP Protection", "Commercial Contracts"],
      cta: "Explore Services",
      href: "/services/corporates",
      banner: "https://lawyer-pi-three.vercel.app/about/corporate.jpeg",
    },
    {
      number: "02",
      icon: <ShieldIcon className="h-5 w-5 sm:h-6 sm:w-6 text-white" />,
      tag: "PUBLIC SECTOR EXCELLENCE",
      title: "Government Relations",
      desc: "Specialized counsel for government institutions including legislative consultations and compliance.",
      left: ["Legislative Consultations", "Regulatory Compliance"],
      right: ["Governance Practices", "Government Tendering"],
      cta: "View Services",
      href: "/services/government",
      banner: "https://lawyer-pi-three.vercel.app/about/govt.jpeg",
    },
    {
      number: "03",
      icon: <UserIcon className="h-5 w-5 sm:h-6 sm:w-6 text-white" />,
      tag: "PERSONAL LEGAL PROTECTION",
      title: "Individual Services",
      desc: "Comprehensive personal legal services covering family law, immigration, and personal matters.",
      left: ["Family & Criminal Law", "Estate Planning"],
      right: ["Immigration Services", "Personal Contracts"],
      cta: "Learn More",
      href: "/services/individuals",
      banner: "https://lawyer-pi-three.vercel.app/about/individual.jpeg",
    },
    {
      number: "04",
      icon: <ScaleIcon className="h-5 w-5 sm:h-6 sm:w-6 text-white" />,
      tag: "SPECIALIZED FRAMEWORK",
      title: "Legal Support",
      desc: "Advanced legal support including banking services, arbitration, and compliance consulting.",
      left: ["Banking Legal Services", "Risk Management"],
      right: ["Arbitration & Mediation", "AML Compliance"],
      cta: "Discover More",
      href: "/services",
      banner: "https://lawyer-pi-three.vercel.app/about/legalsprt.jpeg",
    },
  ];

  return (
    <section className="relative overflow-hidden">
      <div className="relative mx-auto w-full max-w-[1180px] px-4 sm:px-5 md:px-6 py-12 sm:py-14 md:py-18">
        {/* Small pill */}
        <div className="flex items-center justify-center mb-4" data-aos="fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-black/10 px-2.5 sm:px-3 py-1 text-[11.5px] sm:text-[12px] text-[#6B7280] bg-white/80">
            <SparkIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#BFA66B]" />
            OUR SERVICES
          </span>
        </div>

        {/* Heading */}
        <div className="text-center mb-8 sm:mb-10" data-aos="fade-up">
          <h2 className="text-[26px] sm:text-[32px] md:text-4xl font-extrabold text-[#363A40]">
            Expert Legal <span className="text-[#BFA66B]">Solutions</span>
          </h2>
          <p className="mt-2 sm:mt-3 text-[13.5px] sm:text-[14.5px] text-[#6B7280] max-w-3xl mx-auto leading-6">
            Comprehensive legal expertise across four core service areas,
            ensuring complete coverage for all your legal needs.
          </p>
        </div>

        {/* Cards */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 md:gap-7"
          data-aos="fade-up"
        >
          {cards.map((card, idx) => (
            <article
              key={card.number}
              style={{ transitionDelay: `${idx * 60}ms` }}
              className="
                group relative rounded-[18px] sm:rounded-[22px] bg-white ring-1 ring-black/5
                shadow-[0_28px_60px_-32px_rgba(0,0,0,0.28)]
                p-4 sm:p-5 md:p-6
                transition-all duration-300 ease-[cubic-bezier(.2,.8,.2,1)]
                hover:-translate-y-1 hover:scale-[1.005]
                hover:shadow-[0_42px_90px_-34px_rgba(0,0,0,0.45)]
                hover:ring-black/10
                will-change-transform
              "
            >
              {/* top-right number */}
              <div
                className="
                  absolute top-4 sm:top-5 md:top-6 right-5 sm:right-6 md:right-7 text-[#C9CCD4] font-semibold
                  text-xl sm:text-2xl
                  transition-transform duration-300
                  group-hover:-translate-y-0.5 group-hover:translate-x-0.5
                "
              >
                {card.number}
              </div>

              {/* icon + tag */}
              <div className="flex items-center gap-3">
                <div
                  className="
                    flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl
                    bg-[linear-gradient(145deg,#CBB686,#937E59)]
                    shadow-[0_10px_20px_-8px_rgba(0,0,0,0.35)]
                    transition-transform duration-300
                    group-hover:scale-105 group-hover:rotate-[0.5deg]
                    shrink-0
                  "
                >
                  {card.icon}
                </div>
                <div className="text-[10.5px] sm:text-[11px] font-semibold tracking-widest text-[#BFA66B]">
                  {card.tag}
                </div>
              </div>

              {/* title + desc */}
              <h3 className="mt-3 sm:mt-4 text-[18px] sm:text-[20px] font-bold text-[#1F2937]">
                {card.title}
              </h3>
              <p className="mt-1.5 sm:mt-2 text-[13px] sm:text-[13.5px] leading-6 text-[#4B5563]">
                {card.desc}
              </p>

              {/* bullets */}
              <div className="mt-3.5 sm:mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                <ul className="space-y-2 text-[12.5px] text-[#374151]">
                  {card.left.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span className="mt-1 h-[5px] w-[5px] rounded-full bg-[#BFA66B]" />
                      <span className="font-medium">{b}</span>
                    </li>
                  ))}
                </ul>
                <ul className="space-y-2 text-[12.5px] text-[#374151]">
                  {card.right.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span className="mt-1 h-[5px] w-[5px] rounded-full bg-[#BFA66B]" />
                      <span className="font-medium">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* ✨ Banner with custom #AD9A73 overlay opacity */}
              <div className="mt-3.5 sm:mt-4 overflow-hidden rounded-lg">
                <div className="relative w-full overflow-hidden rounded-lg ring-1 ring-black/5">
                  <div className="w-full aspect-[16/4] sm:aspect-[16/3] relative">
                    <img
                      src={card.banner}
                      alt="professional expertise"
                      className="
                        h-full w-full object-cover
                        transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)]
                        group-hover:scale-[1.05] group-hover:-translate-y-[1px]
                      "
                      loading="lazy"
                    />
                    {/* 👇 Custom overlay with #AD9A73 and opacity */}
                    <div className="absolute inset-0 bg-[#AD9A73]/60" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-white text-[12px] sm:text-[13px] font-semibold tracking-wide">
                        PROFESSIONAL EXPERTISE
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="mt-3.5 sm:mt-4">
                <a
                  href={card.href}
                  className="
                    group/cta inline-flex w-full items-center justify-between
                    rounded-lg
                    bg-[linear-gradient(180deg,#BFA66B_0%,#A89263_100%)]
                    hover:brightness-[1.03]
                    text-white text-[12.5px] sm:text-[13px] font-semibold
                    px-3.5 sm:px-4 py-2.5 sm:py-3
                    shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_10px_24px_-12px_rgba(0,0,0,0.35)]
                    transition-all duration-300 ease-[cubic-bezier(.2,.8,.2,1)]
                    focus:outline-none focus:ring-2 focus:ring-[#BFA66B]/50
                  "
                >
                  <span>{card.cta}</span>
                  <ArrowRightMini className="h-4 w-4 opacity-90 transition-transform duration-300 group-hover/cta:translate-x-1" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Tiny inline SVG icons ---------- */
function BriefcaseIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M10 4h4a2 2 0 0 1 2 2v1h3a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3V10a3 3 0 0 1 3-3h3V6a2 2 0 0 1 2-2Zm4 3V6h-4v1h4Z" />
    </svg>
  );
}
function ShieldIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 2 3 6v6c0 5 3.8 9.4 9 10 5.2-.6 9-5 9-10V6l-9-4Zm0 2.2 7 3.1v4.7c0 4-2.9 7.6-7 8.1-4.1-.5-7-4.1-7-8.1V7.3l7-3.1Z" />
    </svg>
  );
}
function UserIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 12c4.4 0 8 2.4 8 5.4V22H4v-2.6c0-3 3.6-5.4 8-5.4Z" />
    </svg>
  );
}
function ScaleIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M11 3h2v3h4v2h-4v10a4 4 0 1 1-2 0V8H7V6h4V3Zm-7.5 7L1 6h9l-2.5 4H3.5Zm11 0L12 6h9l-2.5 4h-4Z" />
    </svg>
  );
}
function SparkIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="currentColor">
      <path d="m10 0 2.1 5.3L17 7l-4.9 1.7L10 14 7.9 8.7 3 7l4.9-1.7L10 0Z" />
    </svg>
  );
}
function ArrowRightMini({ className = "" }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="currentColor">
      <path d="M10.293 3.293 16 9l-5.707 5.707-1.414-1.414L12.172 10H4v-2h8.172L8.879 4.707l1.414-1.414Z" />
    </svg>
  );
}

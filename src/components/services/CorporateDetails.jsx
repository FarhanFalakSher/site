// src/components/services/ServicesBreakdown.jsx
import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useTranslation } from 'react-i18next'

export default function ServicesBreakdown() {
  // Default: Corporate (matches the content visible in your screenshot)
  const [active, setActive] = useState("Corporate");

  useEffect(() => {
    AOS.init({ duration: 800, once: true, offset: 80, easing: "ease-out" });
  }, []);
  const { t, i18n } = useTranslation()

  /* ----------------------------- DATA ----------------------------- */
  const corporateItems = [
    { title: "Company Incorporation", desc: "Legal consultations for company formation and business setup across the GCC region." },
    { title: "Intellectual Property Protection", desc: "Comprehensive protection of patents, trademarks, copyrights, and IP rights." },
    { title: "Foreign Investments & Subsidiaries", desc: "Legal guidance for international investments and establishing overseas subsidiaries." },
    { title: "Governance & Transparency", desc: "Best practices consultations for corporate governance and transparency standards." },
    { title: "Tax Law Consultations", desc: "Expert advice on tax regulations and compliance for corporate entities." },
    { title: "Commercial Litigation", desc: "Court representation for commercial disputes with defense memoranda and lawsuit pleadings." },
  ];

  // (Optional) use as placeholders until you wire real content
  const individualItems = [
    { title: "Family & Criminal Law", desc: "Legal consultations for civil, criminal, and family cases with expert representation." },
    { title: "Business Incorporation", desc: "Sole proprietorship assistance." },
    { title: "Bankruptcy & Financial Settlements", desc: "Support for individuals facing financial difficulties." },
    { title: "Intellectual Property", desc: "IP advice and patent application guidance." },
    { title: "Immigration & Visa Services", desc: "Visa and residency consultations." },
    { title: "Estate Planning", desc: "Wills, inheritance cases and resolution services." },
  ];

  /* --------------------------- RENDERERS -------------------------- */

  const Tabs = () => (
    <div
      className="
        mx-auto mt-6 md:mt-7
        w-full max-w-[1080px]
        rounded-2xl bg-white/90 ring-1 ring-black/5
        shadow-[0_16px_48px_-28px_rgba(0,0,0,0.18)]
        px-2 py-2
        flex items-center justify-between gap-2
      "
      data-aos="fade-up"
      data-aos-delay="60"
    >
      {["Corporate", "Government", "Individual", "Legal"].map((tab) => {
        const isActive = active === tab;
        return (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={[
              "flex-1 rounded-xl px-6 py-3 text-[14px] font-medium transition",
              isActive
                ? "bg-white border border-[#222] text-[#222] shadow-[0_8px_24px_-14px_rgba(0,0,0,0.18)]"
                : "text-[#6b7280] hover:bg-black/[0.04]",
            ].join(" ")}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );

  const Grid = ({ items }) => (
    <div
      className="
        mt-6 md:mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-5
      "
      data-aos="fade-up"
      data-aos-delay="80"
    >
      {items.map((it) => (
        <div
          key={it.title}
          className="
            rounded-2xl bg-white ring-1 ring-black/5
            shadow-[0_22px_50px_-28px_rgba(0,0,0,0.18)]
            px-5 py-4
            transition transform
            hover:shadow-[0_28px_68px_-32px_rgba(0,0,0,0.22)]
            hover:-translate-y-[1px]
          "
        >
          <h4 className="text-[15.5px] font-semibold text-[#273041]">{it.title}</h4>
          <p className="mt-2 text-[13.25px] leading-6 text-[#5a6372]">{it.desc}</p>
        </div>
      ))}
    </div>
  );

  const CorporateSection = () => (
    <div
      className="
        mt-6 md:mt-8
        w-full max-w-[1080px] mx-auto
        rounded-3xl bg-white ring-1 ring-black/5
        shadow-[0_24px_80px_-40px_rgba(0,0,0,0.22)]
        p-5 md:p-6
      "
    >
      <div className="text-center" data-aos="fade-up">
        <h3 className="text-[18px] md:text-[18px] font-semibold text-[#273041] font-serif">Corporate Services</h3>
        <p className="mt-1 text-[#BFA66B] text-[12.5px] font-semibold">Business Legal Solutions</p>
        <p className="mt-3 text-[13px] text-[#5a6372] max-w-3xl mx-auto leading-6">
          Complete legal framework for businesses from incorporation to complex commercial transactions.
        </p>
      </div>

      <div className="mt-5">
        <Grid items={corporateItems} />
      </div>
    </div>
  );

  const IndividualSection = () => (
    <div
      className="
        mt-6 md:mt-8
        w-full max-w-[1080px] mx-auto
        rounded-3xl bg-white ring-1 ring-black/5
        shadow-[0_24px_80px_-40px_rgba(0,0,0,0.22)]
        p-5 md:p-6
      "
    >
      <div className="text-center" data-aos="fade-up">
        <h3 className="text-[18px] md:text-[18px] font-semibold text-[#273041] font-serif">Individual Customer Services</h3>
        <p className="mt-1 text-[#BFA66B] text-[12.5px] font-semibold">Personal Legal Protection</p>
        <p className="mt-3 text-[13px] text-[#5a6372] max-w-3xl mx-auto leading-6">
          Comprehensive personal legal services for all individual legal matters.
        </p>
      </div>

      <div className="mt-5">
        <Grid items={individualItems} />
      </div>
    </div>
  );

  const CTA = () => (
    <div className="mt-8 md:mt-10">
      <div
        className="
          relative overflow-visible
          rounded-3xl
          bg-[linear-gradient(140deg,#3f444a_0%,#8f7856_100%)]
          text-white px-6 py-8 md:px-10 md:py-10
          shadow-[0_30px_90px_-40px_rgba(0,0,0,0.45)]
          w-full max-w-[1080px] mx-auto
        "
        data-aos="fade-up"
        data-aos-delay="80"
      >
        {/* top little badge — centered and fully visible */}
        <div className="absolute inset-x-0 top-0 -translate-y-1/2 z-10 flex justify-center">
          <div className="h-11 w-11 rounded-xl bg-white/18 backdrop-blur-sm flex items-center justify-center ring-1 ring-white/30">
            <MedalIcon className="h-5 w-5 text-white" />
          </div>
        </div>

        <h3 className="text-center text-[16.5px] md:text-[18px] font-serif font-semibold">
          Ready for Expert Legal Consultation?
        </h3>
        <p className="mt-3 text-center text-white/90 text-[12.75px] max-w-3xl mx-auto">
          Contact Al-Khaldi Law Firm today for comprehensive legal solutions tailored to your specific needs.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#contact"
            className="
              inline-flex items-center gap-2 rounded-md
              bg-white text-[#2a3340] px-4 py-2.5 text-[12.5px] font-semibold
              shadow-[0_18px_40px_-20px_rgba(0,0,0,0.35)]
              hover:translate-y-[-1px] transition
            "
          >
            <PhoneIcon className="h-[16px] w-[16px]" />
            Schedule Consultation
          </a>

          <a
            href="#insights"
            className="
              inline-flex items-center gap-2 rounded-md
              border border-white/50 text-white px-4 py-2.5 text-[12.5px] font-semibold
              hover:bg-white transition hover:text-black
            "
          >
            Explore Insights
          </a>
        </div>
      </div>
    </div>
  );

  /* ------------------------------ VIEW ----------------------------- */

  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto w-full max-w-[1150px] px-6 pt-8 md:pt-12 pb-6">
        {/* Eyebrow + Heading */}
        <div className="text-center" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/90 px-3 py-1 text-[11.75px] text-[#6B7280] shadow-sm">
            <SparkIcon className="h-3.5 w-3.5 text-[#BFA66B]" />
            SERVICE PORTFOLIO
          </div>

          <h2 className="mt-4 font-serif font-semibold text-[26px] md:text-[30px] text-[#263244]">
            Detailed <span className="text-[#BFA66B]">Service</span> Breakdown
          </h2>

          <p className="mt-2 text-[12.75px] text-[#5c6470] max-w-3xl mx-auto leading-6">
            Explore our comprehensive range of specialized legal services designed for your specific needs.
          </p>
        </div>

        {/* Tabs */}
        <Tabs />

        {/* Content */}
        {active === "Corporate" && (
          <>
            <CorporateSection />
            <CTA />
          </>
        )}

        {active === "Individual" && (
          <>
            <IndividualSection />
            <CTA />
          </>
        )}

        {/* Government */}
        {active === "Government" && (
          <>
            <div
              className="
                mt-6 md:mt-8
                w-full max-w-[1080px] mx-auto
                rounded-3xl bg-white ring-1 ring-black/5
                shadow-[0_24px_80px_-40px_rgba(0,0,0,0.22)]
                p-5 md:p-6 text-center
              "
              data-aos="fade-up"
            >
              <h3 className="text-[18px] md:text-[18px] font-semibold text-[#273041] font-serif">
                Government & Quasi-Government Services
              </h3>
              <p className="mt-1 text-[#BFA66B] text-[12.5px] font-semibold">
                Public Sector Legal Solutions
              </p>
              <p className="mt-3 text-[13px] text-[#5a6372] max-w-3xl mx-auto leading-6">
                Public sector legal excellence: consultations, governance, regulatory inquiries and international agreements.
              </p>
            </div>
            <CTA />
          </>
        )}

        {/* Legal */}
        {active === "Legal" && (
          <>
            <div
              className="
                mt-6 md:mt-8
                w-full max-w-[1080px] mx-auto
                rounded-3xl bg-white ring-1 ring-black/5
                shadow-[0_24px_80px_-40px_rgba(0,0,0,0.22)]
                p-5 md:p-6 text-center
              "
              data-aos="fade-up"
            >
              <h3 className="text-[18px] md:text-[18px] font-semibold text-[#273041] font-serif">
                Legal Support
              </h3>
              <p className="mt-1 text-[#BFA66B] text-[12.5px] font-semibold">
                Specialized Legal Support
              </p>
              <p className="mt-3 text-[13px] text-[#5a6372] max-w-3xl mx-auto leading-6">
                Banking services, arbitration, risk management and compliance consulting.
              </p>
            </div>
            <CTA />
          </>
        )}
      </div>
    </section>
  );
}

/* ---------------------- Tiny inline SVG icons --------------------- */
function SparkIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="currentColor">
      <path d="m10 0 2.1 5.3L17 7l-4.9 1.7L10 14 7.9 8.7 3 7l4.9-1.7L10 0Z" />
    </svg>
  );
}
function MedalIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 2 7 7h10L12 2Zm0 7a6 6 0 1 0 .001 12.001A6 6 0 0 0 12 9Zm0 3 1.763 3.573 3.944.574-2.853 2.78.674 3.93L12 20.25l-3.528 1.607.674-3.93-2.853-2.78 3.944-.574L12 12Z" />
    </svg>
  );
}
function PhoneIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C11.4 21 3 12.6 3 2a1 1 0 0 1 1-1h3.49a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.24 1.02l-2.2 2.2Z" />
    </svg>
  );
}

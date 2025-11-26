// src/components/about/WhyChooseUs.jsx
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useTranslation } from 'react-i18next'


const features = [
  {
    title: "Elite Legal Consultants",
    desc:
      "Our office includes elite legal consultants and lawyers with expertise and comprehensive knowledge covering all aspects of legal matters.",
    icon: (
      // star
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-[#8C784E]">
        <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.62L12 2 9.19 8.62 2 9.24l5.46 4.73L5.82 21z"/>
      </svg>
    ),
  },
  {
    title: "Professional Expertise",
    desc:
      "Comprehensive knowledge in commercial, criminal, civil, corporate, investment, and family law with professional association memberships.",
    icon: (
      // check badge
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-[#8C784E]">
        <path d="M12 2 2 7v6c0 5 3.8 9.7 10 11 6.2-1.3 10-6 10-11V7L12 2zm-1.1 14.1-3.5-3.5 1.4-1.4 2.1 2.1 4.9-4.9 1.4 1.4-6.3 6.3z"/>
      </svg>
    ),
  },
  {
    title: "Litigation Specialists",
    desc:
      "Specialized in litigation before all court levels, from First Instance to Supreme Court, including dispute resolution committees.",
    icon: (
      // flag
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-[#8C784E]">
        <path d="M4 4h2v16H4V4zm4 0h10l-2 3 2 3H8V4z"/>
      </svg>
    ),
  },
  {
    title: "Professional Ethics",
    desc:
      "Unwavering commitment to maintaining professional ethics standards and confidentiality in all client dealings.",
    icon: (
      // shield
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-[#8C784E]">
        <path d="M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5l-8-3zm0 17.3c-2.9-1-5-3.8-5-6.9V7.3l5-1.9 5 1.9v5.1c0 3.1-2.1 5.9-5 6.9z"/>
      </svg>
    ),
  },
];

const WhyChooseUs = () => {
  useEffect(() => {
    AOS.init({ duration: 700, once: true, offset: 80, easing: "ease-out" });
  }, []);
 const { t, i18n } = useTranslation()
  return (
    <section className="relative bg-gradient-to-b from-white to-[#F5F7FA]">
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto" data-aos="fade-up">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#AF996B]">
            Why Choose Us?
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg leading-7">
            Discover what sets us apart in the legal industry and why clients trust us
            with their most important matters.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="
                rounded-2xl border border-[#E9E2D4]
                bg-white shadow-[0_8px_24px_-12px_rgba(0,0,0,0.08)]
                p-6 text-center transition hover:shadow-[0_14px_34px_-14px_rgba(0,0,0,0.12)]
              "
              data-aos="fade-up"
              data-aos-delay={i * 80}
            >
              {/* Icon tile */}
              <div className="mx-auto mb-5 h-14 w-14 rounded-xl bg-[#EFE9DE] flex items-center justify-center">
                {f.icon}
              </div>

              <h3 className="text-[20px] font-semibold text-[#1F2F47]">
                {f.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-[#4B5665]">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

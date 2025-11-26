// src/components/about/FounderSection.jsx
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useTranslation } from "react-i18next";

const FounderSection = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true, offset: 80, easing: "ease-out" });
  }, []);

  const { t, i18n } = useTranslation();

  // Fallback strings so it renders exactly like the screenshot even without i18n keys
  const TXT = {
    meetOur: t("founder.meetOur", "Meet Our"),
    title: t("founder.title", "Founder"),
    role: t("founder.role", "Founder & Managing Partner"),
    firm: t(
      "founder.firm",
      "Alkhaldi Law Firm & Legal Consultations"
    ),
    blurb: t(
      "founder.blurb",
      "Leading with integrity, expertise, and vision in legal services for over 18 years."
    ),
    imageAlt: t("founder.imageAlt", "Founder portrait"),
  };

  return (
    <section
      className="relative bg-gradient-to-b from-white via-[#FBFCFD] to-[#F2F4F7]"
      lang={i18n.language}
      dir={i18n.dir()}
    >
      <div className="mx-auto max-w-[1220px] px-6 py-16 md:py-24">
        {/* layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 md:items-center gap-10 md:gap-14">
          {/* Photo */}
          <div
            className="md:col-span-5 flex justify-center md:justify-start"
            data-aos="zoom-in"
          >
            <div className="relative">
              {/* soft glow */}
              <span className="absolute inset-0 -z-10 rounded-full bg-black/5 blur-2xl" />
              {/* gold ring */}
              <span
                aria-hidden
                className="absolute -inset-[6px] rounded-full"
                style={{
                  background:
                    "conic-gradient(from 180deg, #EBDDAF, #C7B277, #EBDDAF)",
                  filter: "blur(0.5px)",
                }}
              />
              <img
                src="https://lawyer-pi-three.vercel.app/home/founder.jpg"
                alt={TXT.imageAlt}
                className="relative h-[260px] w-[260px] md:h-[320px] md:w-[320px] rounded-full object-cover bg-white shadow-[0_26px_65px_-22px_rgba(0,0,0,0.26)]"
                style={{ padding: 6, backgroundClip: "padding-box" }}
              />
            </div>
          </div>

          {/* Copy */}
          <div
            className="md:col-span-7 md:pl-2 self-center md:-translate-y-1"
            data-aos="fade-left"
          >
            {/* H1 */}
            <h1 className="font-serif tracking-tight text-[34px] sm:text-[40px] lg:text-[52px] leading-[1.1] font-semibold text-[#273447]">
              <span>{TXT.meetOur} </span>
              <span className="text-[#BFA97A]">{TXT.title}</span>
            </h1>

            {/* Subheading */}
            <p className="mt-3 text-[22px] lg:text-[24px] font-extrabold text-[#1F2F47]">
              {TXT.role}
            </p>

            {/* Firm line */}
            <p className="mt-2 text-[18px] lg:text-[19px] font-medium text-[#C2B38C]">
              {TXT.firm}
            </p>

            {/* Paragraph */}
            <p className="mt-5 max-w-[640px] text-[16px] lg:text-[18px] leading-8 text-[#5A6472]">
              {TXT.blurb}
            </p>

            {/* Underlines */}
            <div className="mt-7 flex items-center gap-6" aria-hidden="true">
              <span className="inline-block h-[3px] w-16 rounded-full bg-[#C2B38C]" />
              <span className="inline-block h-[3px] w-10 rounded-full bg-[#C2B38C]/80" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderSection;

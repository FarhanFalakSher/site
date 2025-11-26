import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useTranslation } from 'react-i18next'


export default function GetStartedCTA() {
  useEffect(() => {
    AOS.init({ duration: 700, once: true, offset: 80, easing: "ease-out" });
  }, []);
 const { t, i18n } = useTranslation()
  return (
    <section className="relative overflow-hidden">
      {/* Background gradient: dark -> warm gold */}
      <div className="absolute inset-0 bg-[linear-gradient(120deg,#4A4F55_0%,#7C6E5B_52%,#A4875E_100%)]" />

      <div className="relative mx-auto w-full max-w-[1220px] px-6 py-16 md:py-24">
        {/* Centered stack */}
        <div className="mx-auto text-center">
          {/* Raised phone tile */}
          <div
            className="mx-auto mb-5 flex h-[56px] w-[56px] items-center justify-center
                       rounded-2xl bg-[linear-gradient(180deg,#B1A99A_0%,#7E776D_100%)]
                       ring-1 ring-white/25
                       shadow-[0_24px_60px_-28px_rgba(0,0,0,0.55)]"
            data-aos="zoom-in"
          >
            <PhoneSolid className="h-7 w-7 text-white" />
          </div>

          {/* Heading */}
          <h2
            className="text-white font-extrabold leading-tight
                       text-[28px] sm:text-[34px] md:text-[40px]"
            data-aos="fade-up"
          >
            Ready to Get Started?
          </h2>

          {/* Paragraph (exact width + line-height for balance) */}
          <p
            className="mx-auto mt-4 max-w-[980px] text-white/90 text-[17px] leading-7"
            data-aos="fade-up"
            data-aos-delay="70"
          >
            Contact Al-Khaldi Law Firm today to discuss your corporate services
            needs. Our expert team is ready to provide you with comprehensive
            legal solutions.
          </p>

          {/* Buttons (same height, perfectly aligned) */}
          <div
            className="mt-7 md:mt-8 flex flex-wrap items-center justify-center gap-4 md:gap-5"
            data-aos="fade-up"
            data-aos-delay="120"
          >
            {/* Primary */}
            <a
              href="#contact"
              className="inline-flex h-14 items-center justify-center gap-2
                         rounded-xl bg-white px-6 md:px-8
                         text-[#2B2F32] font-semibold
                         shadow-[0_22px_60px_-28px_rgba(0,0,0,0.55)]"
            >
              <PhoneOutline className="h-5 w-5" />
              <span>Schedule Consultation</span>
            </a>

            {/* Secondary */}
            <a
              href="tel:+97466164000"
              className="inline-flex h-14 items-center justify-center gap-3
                         rounded-xl border border-white/60 px-6 md:px-8
                         text-white font-semibold hover:bg-white/10 transition"
            >
              <MailIcon className="h-5 w-5 text-white" />
              <span>+974 6616 4000</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------ inline icons ------ */
function PhoneSolid({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M21.7 16.8v2.9a2.1 2.1 0 0 1-2.3 2.1 19.9 19.9 0 0 1-8.7-3.1 19.7 19.7 0 0 1-6-6A19.9 19.9 0 0 1 1.2 4.6 2.1 2.1 0 0 1 3.4 2.3h2.9a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6.2.6 0 1.3-.5 1.8L7.6 9.2a16 16 0 0 0 6.2 6.2l1.8-1.3c.5-.4 1.2-.5 1.8-.3.9.2 1.7.4 2.6.6a2 2 0 0 1 1.7 2z" />
    </svg>
  );
}
function PhoneOutline({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 2.1 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.12.9.31 1.78.57 2.63a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.45-1.09a2 2 0 0 1 2.11-.45c.85.26 1.73.45 2.63.57A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}
function MailIcon({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

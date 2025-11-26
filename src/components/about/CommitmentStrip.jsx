// src/components/about/CommitmentAndCta.jsx
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useTranslation } from 'react-i18next'


const items = [
  {
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-[#8C784E]">
        <path d="M12 2 2 7v6c0 5 3.8 9.7 10 11 6.2-1.3 10-6 10-11V7L12 2zm-1.1 14.1-3.5-3.5 1.4-1.4 2.1 2.1 4.9-4.9 1.4 1.4-6.3 6.3z" />
      </svg>
    ),
    title: "Professional Standards",
    desc: "Expertise across all levels of courts and specialized dispute resolution committees",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-[#8C784E]">
        <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.62L12 2 9.19 8.62 2 9.24l5.46 4.73L5.82 21z" />
      </svg>
    ),
    title: "Comprehensive Coverage",
    desc: "Expertise across all levels of courts and specialized dispute resolution committees",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-[#2A3950]">
        <path d="M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5l-8-3zm-1.2 13.7L8 12.9l1.4-1.4 1.4 1.4 3.9-3.9 1.4 1.4-5.3 5.3z" />
      </svg>
    ),
    title: "Client Trust",
    desc: "Unwavering commitment to professional ethics and confidentiality standards",
  },
];

export default function CommitmentAndCta({
  firm = "AL KHALDI Law Firm",
  phoneHref = "tel:+966500000000",
  emailHref = "mailto:info@alkhaldi.com",
}) {
  useEffect(() => {
    AOS.init({ duration: 700, once: true, offset: 80, easing: "ease-out" });
  }, []);
 const { t, i18n } = useTranslation()
  return (
    <section className="bg-[#F7F9FB]">
      <div className="mx-auto max-w-[1180px] px-6 py-12 md:py-16 space-y-20">
        {/* Commitment Strip */}
        <div
          className="rounded-2xl border border-[#E9E2D4] bg-white shadow-[0_10px_30px_-15px_rgba(0,0,0,0.12)] px-4 sm:px-6 py-10"
          data-aos="fade-up"
        >
          <h3 className="text-center text-xl md:text-2xl font-semibold text-[#1F2F47]">
            Our Commitment to Excellence
          </h3>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4">
            {items.map((it, i) => (
              <div
                key={it.title}
                className="text-center px-4"
                data-aos="fade-up"
                data-aos-delay={i * 80}
              >
                <div className="mx-auto mb-5 h-12 w-12 rounded-lg bg-[#EFE9DE] flex items-center justify-center">
                  {it.icon}
                </div>
                <p className="text-[18px] font-semibold text-[#1F2F47]">
                  {it.title}
                </p>
                <p className="mt-2 text-sm text-[#4B5665] leading-6">{it.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2
            className="font-extrabold leading-tight text-[28px] sm:text-[38px] lg:text-[48px] text-[#3D3D3D]"
            data-aos="fade-up"
          >
            Ready to Partner with{" "}
            <span className="bg-clip-text text-transparent bg-[linear-gradient(90deg,#CBB686,#9E875E)]">
              {firm}
            </span>
            ?
          </h2>

          <p
            className="mt-4 text-base sm:text-lg text-[#6A7787]"
            data-aos="fade-up"
            data-aos-delay="80"
          >
            Contact us today to discuss your legal needs and discover how our
            expertise can serve you.
          </p>

          <div
            className="mt-10 flex flex-wrap justify-center gap-5"
            data-aos="fade-up"
            data-aos-delay="140"
          >
            {/* Primary button */}
            <a
              href={phoneHref}
              className="relative px-8 sm:px-10 py-4 sm:py-5 rounded-full text-white font-semibold
                         bg-[linear-gradient(145deg,#CBB686,#937E59)]
                         shadow-[0_22px_40px_-18px_rgba(0,0,0,0.35)]
                         transition hover:translate-y-[-1px] hover:shadow-[0_26px_50px_-18px_rgba(0,0,0,0.40) ] hover:bg-[#7F705C]"
            >
              Call Us Now
              <span className="pointer-events-none absolute -z-10 left-1/2 top-full -translate-x-1/2 mt-2 h-8 w-44 rounded-full blur-xl opacity-50 bg-[#CBB686]"></span>
            </a>

            {/* Secondary button */}
            <a
              href={emailHref}
              className="px-8 sm:px-10 py-4 sm:py-5 rounded-full font-semibold text-[#2E2E2E] bg-white
                         ring-2 ring-[#D8CCA9] hover:bg-[#A58F67] hover:text-[white] transition"
            >
              Send Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

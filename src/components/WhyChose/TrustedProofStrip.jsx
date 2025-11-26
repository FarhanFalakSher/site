// File: TrustedProofStrip.jsx
import { useEffect } from "react";
import "aos/dist/aos.css";
import { useTranslation } from 'react-i18next'


// Icons
import { TbMedal, TbShieldCheck } from "react-icons/tb";
import { FaGavel, FaBalanceScale, FaWhatsapp } from "react-icons/fa";
import { FiUsers, FiGlobe, FiPhone } from "react-icons/fi";
import { HiOutlineClipboardDocumentList } from "react-icons/hi2";

export default function TrustedProofStrip() {
  useEffect(() => {
    import("aos").then(({ default: AOS }) => {
      AOS.init({ duration: 800, once: true, offset: 80, easing: "ease-out-cubic" });
      AOS.refresh();
    });
  }, []);
 const { t, i18n } = useTranslation()
  const stats = [
    { icon: <TbMedal />, value: "19+", label: "Years of Legal Excellence" },
    { icon: <HiOutlineClipboardDocumentList />, value: "22", label: "Legislative Committees" },
    { icon: <FiUsers />, value: "1000+", label: "Satisfied Clients" },
    { icon: <FaBalanceScale />, value: "All", label: "Court Levels Covered" },
  ];

  const tileGradients = [
    "linear-gradient(180deg,#c6a15b 0%,#b59657 100%)",
    "linear-gradient(180deg,#c6a15b 0%,#b59657 100%)",
    "linear-gradient(180deg,#6f655a 0%,#3f3c37 100%)",
    "linear-gradient(180deg,#6e6459 0%,#3c3c3c 100%)",
  ];

  return (
    <section className="relative bg-[#f7f8fa]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:py-14">

        {/* Pill */}
        <div className="flex justify-center" data-aos="fade-down">
          <span
            className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-white px-4 py-1.5 text-[11px] font-semibold text-[#6d6d6d]"
            style={{ boxShadow: "0 8px 18px rgba(0,0,0,.07)" }}
          >
            <span className="inline-block h-2 w-2 rounded-full" style={{ backgroundColor: "#c6a15b" }} />
            PROVEN EXCELLENCE
          </span>
        </div>

        {/* Headline */}
        <div className="mt-6 text-center" data-aos="fade-up">
          <h2
            className="font-bold tracking-tight leading-[1.1]"
            style={{ fontSize: "clamp(22px, 4vw, 44px)" }}
          >
            Trusted by{" "}
            <span className="bg-gradient-to-b from-[#c6a15b] to-[#a8833e] bg-clip-text text-transparent">
              Clients
            </span>
            <br />
            Across Qatar
          </h2>
          <p className="mt-3 text-[#5f6773]" style={{ fontSize: "clamp(12px, 2vw, 15px)" }}>
            Our track record speaks for itself…
          </p>
        </div>

        {/* Stats Grid */}
        <div
          className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          data-aos="fade-up"
          data-aos-delay="80"
        >
          {stats.map((s, i) => (
            <div
              key={i}
              className="group rounded-2xl bg-white ring-1 ring-black/5 shadow-[0_16px_50px_rgba(0,0,0,.08)] transition hover:-translate-y-0.5 hover:shadow-[0_24px_70px_rgba(0,0,0,.1)]"
              style={{ padding: "clamp(14px, 2.5vw, 32px)" }}
            >
              <div className="flex flex-col items-center text-center">
                <div
                  className="mb-5 inline-flex items-center justify-center rounded-xl text-white"
                  style={{
                    height: "clamp(40px, 5vw, 54px)",
                    width: "clamp(40px, 5vw, 54px)",
                    fontSize: "clamp(18px, 3vw, 22px)",
                    background: tileGradients[i],
                    boxShadow: "0 12px 22px rgba(0,0,0,.15)",
                  }}
                >
                  {s.icon}
                </div>
                <div
                  className="text-[#2b3340] font-extrabold leading-none"
                  style={{ fontSize: "clamp(20px, 3.8vw, 34px)" }}
                >
                  {s.value}
                </div>
                <div className="mt-2 text-[#5b6472]" style={{ fontSize: "clamp(11px, 1.6vw, 15px)" }}>
                  {s.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Our Key Achievements */}
        <h3
          className="mt-12 text-center  font-bold text-[#1f2937]"
          style={{ fontSize: "clamp(20px,3.4vw,34px)" }}
          data-aos="fade-up"
          data-aos-delay="110"
        >
          Our Key Achievements
        </h3>

        <div
          className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6"
          data-aos="fade-up"
          data-aos-delay="140"
        >
          {[
            {
              icon: <FiGlobe />,
              title: "International Representation",
              text: "Represented the State of Qatar in regional and international forums",
            },
            {
              icon: <FaGavel />,
              title: "Legislative Leadership",
              text: "Member of 22 legislative committees that amended and created most laws",
            },
            {
              icon: <TbMedal />,
              title: "Professional Excellence",
              text: "Elite legal consultants with comprehensive knowledge across all legal areas",
            },
            {
              icon: <TbShieldCheck />,
              title: "Ethical Standards",
              text: "Unwavering commitment to professional ethics and client confidentiality",
            },
          ].map((a, i) => (
            <div
              key={i}
              className="flex items-start gap-5 rounded-[22px] bg-white px-6 py-6 md:px-7 md:py-7 ring-1 ring-black/5 shadow-[0_14px_34px_rgba(0,0,0,.06)]"
            >
              <div
                className="inline-flex flex-none items-center justify-center rounded-[16px] text-white"
                style={{
                  width: "56px",
                  height: "56px",
                  fontSize: "26px",
                  background: "linear-gradient(180deg,#c6a15b 0%, #a8833e 100%)",
                  boxShadow: "0 12px 24px rgba(0,0,0,.12)",
                }}
              >
                {a.icon}
              </div>
              <div className="flex-1">
                <div className="text-[#1f2937] font-semibold" style={{ fontSize: "clamp(16px,2.2vw,22px)" }}>
                  {a.title}
                </div>
                <p className="mt-2 text-[#4b5563]" style={{ fontSize: "clamp(13px,1.8vw,18px)" }}>
                  {a.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner (updated to match your screenshot) */}
        <div
          className="mt-10 rounded-[28px] px-6 py-14 md:py-16 text-white ring-1 ring-black/5 shadow-[0_22px_48px_rgba(0,0,0,.18)]"
          style={{
            background:
              "linear-gradient(90deg,#4b5056 0%, #6a655f 40%, #8a7862 70%, #9b825c 100%)",
          }}
          data-aos="zoom-in"
          data-aos-delay="170"
        >
          <div className="mx-auto max-w-5xl text-center">
            <h4
              className="font-bold leading-tight"
              style={{ fontSize: "clamp(20px,4vw,40px)" }}
            >
              Ready to Start Your Legal Journey?
            </h4>
            <p
              className="mt-3 text-white/90"
              style={{ fontSize: "clamp(12px,2vw,20px)" }}
            >
              Ready to Start Your Legal Journey?
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex items-center gap-3 rounded-xl bg-white px-6 md:px-8 py-3 md:py-4 text-[clamp(14px,1.6vw,18px)] font-semibold text-gray-900 shadow-[0_12px_24px_rgba(0,0,0,.18)] transition hover:translate-y-[-1px] hover:shadow-[0_16px_30px_rgba(0,0,0,.22)]"
              >
                <FiPhone className="text-[1em]" />
                Book Free Consultation
              </a>

              <a
                href="https://wa.me/0000000000"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 rounded-xl bg-[#25D366] px-6 md:px-8 py-3 md:py-4 text-[clamp(14px,1.6vw,18px)] font-semibold text-white shadow-[0_12px_24px_rgba(0,0,0,.18)] transition hover:translate-y-[-1px] hover:brightness-105 hover:shadow-[0_16px_30px_rgba(0,0,0,.22)]"
              >
                <FaWhatsapp className="text-[1.2em]" />
                WhatsApp Our Team
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Note (updated to match the clean card) */}
        <div
          className="mt-8 rounded-[22px] bg-white px-6 md:px-10 py-10 md:py-12 text-center ring-1 ring-black/5 shadow-[0_16px_34px_rgba(0,0,0,.08)]"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <div
            className="font-semibold text-[#2f3743]"
            style={{ fontSize: "clamp(18px,2.4vw,28px)" }}
          >
            <span className="font-semibold text-[#1f2a36]">الخـالـدي</span>{" "}
            AL KHALDI - Your Trusted Legal Partner
          </div>
          <p
            className="mx-auto mt-4 max-w-5xl text-[#4b5563] leading-relaxed"
            style={{ fontSize: "clamp(14px,1.6vw,20px)" }}
          >
            Combining 19+ years of experience with unwavering commitment to professional ethics,
            we provide comprehensive legal solutions across all areas of law in Qatar and the region.
          </p>
        </div>
      </div>
    </section>
  );
}

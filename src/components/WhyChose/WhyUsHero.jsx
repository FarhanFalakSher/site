// src/components/whyus/WhyUsHero.jsx
import { useMemo, useEffect, useState } from "react";
import { FaBalanceScale, FaUniversity, FaRegClock } from "react-icons/fa";
import { MdGavel } from "react-icons/md";
import { LuShieldCheck } from "react-icons/lu";
import "aos/dist/aos.css";
import { useTranslation } from "react-i18next";

export default function WhyUsHero() {
  const { t } = useTranslation();

  // AOS (reduced motion aware)
  useEffect(() => {
    (async () => {
      const { default: AOS } = await import("aos");
      const reduce =
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
      AOS.init({
        duration: reduce ? 0 : 900,
        once: true,
        offset: 72,
        easing: "ease-out-cubic",
      });
      AOS.refresh();
    })();
  }, []);

  // Real viewport height + short-screen compression
  const [isShort, setIsShort] = useState(false);
  useEffect(() => {
    const setVH = () => {
      const vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty("--vh", `${vh}px`);
      setIsShort(window.innerHeight <= 720);
    };
    setVH();
    window.addEventListener("resize", setVH);
    return () => window.removeEventListener("resize", setVH);
  }, []);

  const stats = useMemo(
    () => [
      { icon: <FaRegClock />, label: "Experience", value: "19+ Years" },
      { icon: <MdGavel />, label: "Legislative Committees", value: "22" },
      { icon: <FaUniversity />, label: "Court Levels", value: "All" },
    ],
    []
  );

  const bgUrl = "https://lawyer-pi-three.vercel.app/whyus/why.jpeg";
  const overlay =
    "linear-gradient(to bottom, rgba(15,23,42,.65) 0%, rgba(15,23,42,.55) 40%, rgba(15,23,42,.55) 60%, rgba(15,23,42,.7) 100%)";

  // your fixed navbar height
  const NAV_H = 88;

  return (
    <section
      className="
        relative w-full text-white overflow-x-hidden overflow-y-hidden isolation-isolate
        flex flex-col
      "
      style={{ minHeight: `calc(var(--vh, 1vh) * 100)` }}
    >
      {/* Full-viewport background */}
      <div
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          backgroundImage: `${overlay}, url('${bgUrl}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          WebkitBackgroundSize: "cover",
        }}
        aria-hidden
      />

      {/* Content area fits exactly: viewport - navbar */}
      <div
        className="flex-1 flex"
        style={{ minHeight: `calc(var(--vh, 1vh) * 100 - ${NAV_H}px)` }}
      >
        <div className="relative z-10 mx-auto w-full max-w-6xl px-3 sm:px-5 md:px-6 flex flex-col">
          {/* Spacer for fixed navbar */}
          <div style={{ height: NAV_H }} />

          {/* HEADINGS */}
          <div className="text-center" data-aos="fade-down">
            <p
              className={`text-[#c6a15b] font-medium ${
                isShort ? "text-sm" : "text-base sm:text-lg"
              }`}
            >
              لماذا تختارنا
            </p>
            <h2
              className={`mt-1 uppercase tracking-[0.14em] sm:tracking-[0.22em] ${
                isShort ? "text-[10px]" : "text-[11px] sm:text-xs"
              }`}
            >
              WHY CHOOSE US
            </h2>
            <div className="mt-2 flex items-center justify-center gap-2 text-[#c6a15b]/90">
              <span className={`h-px ${isShort ? "w-8" : "w-10 sm:w-12"} bg-[#c6a15b]/60`} />
              <span className={`${isShort ? "text-[10px]" : "text-[11px] sm:text-xs"} tracking-wider`}>
                LEGAL EXCELLENCE
              </span>
              <span className={`h-px ${isShort ? "w-8" : "w-10 sm:w-12"} bg-[#c6a15b]/60`} />
            </div>
          </div>

          {/* TITLE */}
          <div className={`${isShort ? "mt-2" : "mt-4 sm:mt-6"} text-center`} data-aos="fade-up" data-aos-delay="100">
            <h1
              className="font-serif leading-tight break-words"
              style={{
                fontSize: isShort ? "clamp(20px, 5vw, 40px)" : "clamp(24px, 5.6vw, 56px)",
                lineHeight: 1.1,
                hyphens: "auto",
                wordBreak: "break-word",
              }}
            >
              Experience <span className="text-[#c6a15b]">Legal Excellence</span>
              <br className="hidden sm:block" /> &amp; Professional Ethics
            </h1>
          </div>

          {/* DESCRIPTION (tight on short screens) */}
          <p
            className={`mx-auto ${isShort ? "mt-2" : "mt-3 sm:mt-4"} max-w-[700px] text-center text-white/85 px-1 sm:px-0`}
            style={{
              fontSize: isShort ? "clamp(12px, 2.5vw, 14px)" : "clamp(13px, 2.6vw, 16px)",
              lineHeight: isShort ? 1.45 : 1.6,
            }}
            data-aos="fade-up"
            data-aos-delay="150"
          >
            Our office includes elite legal consultants and lawyers with expertise and
            comprehensive knowledge of all legalities. We maintain professional ethics
            standards and confidentiality while delivering exceptional legal services.
          </p>

          {/* STATS */}
          <div
            className={`mx-auto ${isShort ? "mt-4" : "mt-5 sm:mt-7"} grid w-full max-w-4xl grid-cols-1 sm:grid-cols-3 ${
              isShort ? "gap-2.5" : "gap-3 sm:gap-5"
            }`}
            data-aos="zoom-in"
            data-aos-delay="200"
          >
            {stats.map((s, i) => (
              <div
                key={i}
                className={`
                  w-full flex flex-col items-center justify-center text-center
                  rounded-xl border border-white/15 bg-white/10 shadow-lg backdrop-blur-md
                  ${isShort ? "gap-2 p-3 min-h-[88px]" : "gap-2 p-4 sm:p-5 min-h-[100px] sm:min-h-[118px]"}
                `}
              >
                <div className={`${isShort ? "text-[20px]" : "text-[22px] sm:text-[32px]"} text-[#c6a15b]`}>
                  {s.icon}
                </div>
                <p className={`${isShort ? "text-[10px]" : "text-[11px] sm:text-[12px]"} uppercase tracking-wider text-white/70`}>
                  {s.label}
                </p>
                <p className={`${isShort ? "text-[16px]" : "text-[17px] sm:text-[20px] md:text-[22px]"} font-semibold`}>
                  {s.value}
                </p>
              </div>
            ))}
          </div>

          {/* BUTTONS */}
          <div
            className={`${isShort ? "mt-4" : "mt-6 sm:mt-8"} flex flex-col sm:flex-row items-center justify-center ${
              isShort ? "gap-2" : "gap-2.5 sm:gap-3"
            } w-full`}
            data-aos="fade-up"
            data-aos-delay="250"
          >
            <a
              href="#services"
              className={`inline-flex w-full sm:w-auto items-center justify-center rounded-full ${
                isShort ? "px-4 py-2 text-[12px]" : "px-5 sm:px-6 py-2.5 sm:py-3 text-[13px] sm:text-sm"
              } font-semibold text-slate-900 shadow-md transition hover:brightness-105`}
              style={{ backgroundColor: "#c6a15b" }}
            >
              Our Services
            </a>
            <a
              href="#contact"
              className={`inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-white/25 bg-white/10 ${
                isShort ? "px-4 py-2 text-[12px]" : "px-5 sm:px-6 py-2.5 sm:py-3 text-[13px] sm:text-sm"
              } font-semibold text-white transition hover:bg-white/15`}
            >
              Consult with Us
            </a>
          </div>

          {/* TRUST STRIP (hidden on short screens to avoid any scroll) */}
          {!isShort && (
            <div
              className="mt-6 sm:mt-7 flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-4 text-[11.5px] sm:text-xs text-white/80 text-center"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <span className="inline-flex items-center gap-2">
                <LuShieldCheck className="text-[#c6a15b]" />
                <span className="whitespace-nowrap">Confidential • Ethical • Client-First</span>
              </span>
              <span className="hidden sm:inline">|</span>
              <span className="inline-flex items-center gap-2">
                <FaBalanceScale className="text-[#c6a15b]" />
                <span className="whitespace-nowrap">Across All Court Levels</span>
              </span>
            </div>
          )}

          {/* Minimal safe-area pad (prevents iOS bar overlap; never forces scroll) */}
          <div style={{ paddingBottom: isShort ? "max(4px, env(safe-area-inset-bottom, 0px))" : "max(8px, env(safe-area-inset-bottom, 0px))" }} />
        </div>
      </div>
    </section>
  );
}

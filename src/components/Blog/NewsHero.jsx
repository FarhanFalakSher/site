// src/components/Blog/NewsHero.jsx
import { FaBalanceScale } from "react-icons/fa";
import { useTranslation } from 'react-i18next'


export default function NewsHero({
  bgUrl = "https://lawyer-pi-three.vercel.app/home/hero.jpg",
  arabicTitle = "أخبار الخالدي",
  englishTitle = "LEGAL NEWS & UPDATES",
  tag = "LEGAL VICTORY",
  subline = "AL KHALDI LAW FIRM",
}) {
  // Gold palette tuned to the screenshot
  const gold = "#d9bd7a";
  const goldDeep = "#8f7957";
  const goldLine = "#cbb176";
  const arabicCream = "#efe3c3";
 const { t, i18n } = useTranslation()
  return (
    <section
      className="relative w-full min-h-[95vh] overflow-hidden text-white"
      style={{
        backgroundImage: `url("${bgUrl}")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* overlays for depth/legibility */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,.18),rgba(0,0,0,.72))]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/35 to-black/70" />
      </div>

      {/* content */}
      <div className="relative z-10 mx-auto max-w-6xl px-4">
        {/* spacer for fixed navbar */}
        <div className="pt-24 sm:pt-32" />

        {/* tag pill */}
        <div className="flex justify-center">
          <span
            className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-[13px] font-semibold tracking-wide"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,.12), rgba(255,255,255,.07))",
              border: "1px solid rgba(255,255,255,.20)",
              boxShadow: "0 10px 30px rgba(0,0,0,.28)",
              backdropFilter: "blur(2px)",
            }}
          >
            <FaBalanceScale style={{ color: gold }} />
            <span style={{ color: gold }}>{tag}</span>
          </span>
        </div>

        {/* Arabic title */}
        <h1
          className="mt-7 text-center font-semibold leading-[1.12]"
          style={{
            color: arabicCream,
            fontSize: "clamp(44px, 6.4vw, 98px)",
            textShadow: "0 3px 24px rgba(0,0,0,.45)",
          }}
        >
          {arabicTitle}
        </h1>

        {/* English serif, uppercase, wide tracking */}
        <h2
          className="mt-6 text-center font-serif uppercase leading-tight"
          style={{
            fontSize: "clamp(28px, 4.3vw, 58px)",
            letterSpacing: ".23em",
            textShadow: "0 3px 18px rgba(0,0,0,.45)",
          }}
        >
          {englishTitle}
        </h2>

        {/* divider with gold line • subline • gold line */}
        <div className="mt-9 flex items-center justify-center gap-4 sm:gap-6">
          <span
            className="h-[2px] w-20 sm:w-24"
            style={{ backgroundColor: goldLine }}
          />
          <span
            className="text-2xl leading-none"
            style={{ color: goldLine }}
          >
            •
          </span>
          <span
            className="text-center font-medium"
            style={{
              color: goldLine,
              letterSpacing: ".35em",
              fontSize: "clamp(11px, 2vw, 14px)",
              textTransform: "uppercase",
              whiteSpace: "nowrap",
            }}
          >
            {subline}
          </span>
          <span
            className="text-2xl leading-none"
            style={{ color: goldLine }}
          >
            •
          </span>
          <span
            className="h-[2px] w-20 sm:w-24"
            style={{ backgroundColor: goldLine }}
          />
        </div>

        {/* small curved flourish */}
        <div className="mt-8 flex justify-center">
          <svg
            width="110"
            height="14"
            viewBox="0 0 110 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ filter: "drop-shadow(0 1px 3px rgba(0,0,0,.35))" }}
          >
            <path
              d="M5 9 Q 55 2 105 9"
              stroke={gold}
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M55 9 Q 55 9 55 9"
              stroke={gold}
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="pb-20 sm:pb-28" />
      </div>
    </section>
  );
}

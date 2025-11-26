// src/components/about/AboutHero.jsx
import React from "react";
import { useTranslation } from 'react-i18next'

export default function AboutHero({ bgUrl }) {
  // default to /public/image/header.jpeg
  const image = bgUrl || "/image/header.jpeg";
  const { t } = useTranslation()

  return (
    <section
      className="
        relative flex items-center
        min-h-[100vh] sm:min-h-[105vh] md:min-h-[115vh] lg:min-h-[120vh]
        pt-28 sm:pt-32 md:pt-40 lg:pt-44
        pb-16 sm:pb-20 md:pb-24
      "
    >
      {/* Background (behind everything) */}
      <div
        className="
          absolute inset-0 -z-20 bg-cover bg-center
          sm:bg-[length:cover] md:bg-[length:cover] lg:bg-[length:cover]
          bg-no-repeat lg:bg-fixed
        "
        style={{ backgroundImage: `url(${image})` }}
        aria-hidden="true"
      />

      {/* Overlays (still behind content) */}
      <div className="absolute inset-0 -z-10 bg-black/55 pointer-events-none" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-black/25 to-black/85 pointer-events-none" />
      <div className="absolute inset-0 -z-10 ring-1 ring-inset ring-black/40 pointer-events-none" />

      {/* CONTENT */}
      <div className="relative z-0 mx-auto w-full max-w-6xl px-4 sm:px-5 md:px-6 text-center">
        {/* Arabic title */}
        <h1
          dir="rtl"
          className="
            text-[#C2A46A] drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)]
            text-[34px] xs:text-[40px] sm:text-[46px] md:text-[80px] lg:text-[96px]
            font-extrabold leading-[1.08] md:leading-[1.05] tracking-tight
            break-words
          "
        >
          عن الخــالدي
        </h1>

        {/* English title */}
        <p
          className="
            mt-2 sm:mt-3 text-white/95 uppercase
            text-[18px] sm:text-[22px] md:text-[26px] lg:text-[34px]
            tracking-[0.3em] sm:tracking-[0.38em] md:tracking-[0.42em]
            font-semibold
          "
        >
          ABOUT&nbsp;AL&nbsp;KHALDI
        </p>

        {/* Description */}
        <p
          className="
            mx-auto mt-4 md:mt-5 mb-8 md:mb-12
            max-w-[680px] sm:max-w-2xl md:max-w-3xl
            text-white/85
            text-[14px] sm:text-[15px] md:text-[17px]
            leading-relaxed
          "
        >
          Discover the story behind AL KHALDI Law Firm, our distinguished
          founder&apos;s journey, and our unwavering commitment to excellence in
          legal services across Qatar and beyond.
        </p>

        {/* Cards — equal height, perfectly centered row */}
        <div
          className="
            mx-auto grid max-w-[1050px]
            grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
            gap-4 sm:gap-5 md:gap-6
          "
        >
          <InfoCard
            title="Our Location"
            lines={[
              "Street 150, Al Rayyan Building No. 143,",
              "Area 22 Fereej Bin Mahmoud 3rd Floor",
            ]}
          />
          <InfoCard title="Visit Online" lines={["www.alkhaldi.com"]} />
          <InfoCard title="Contact Us" lines={["+974 6616 4000", "+974 4009 8889"]} />
        </div>
      </div>

      {/* Decorative bottom fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 sm:h-20 md:h-24 -z-10 bg-gradient-to-t from-black/90 to-transparent" />
    </section>
  );
}

function InfoCard({ title, lines }) {
  return (
    <div
      className="
        rounded-3xl border border-white/15 bg-[rgba(34,30,23,0.55)]
        p-5 sm:p-6 text-white/90 backdrop-blur-xl
        shadow-[0_10px_30px_rgba(0,0,0,0.35)]
        ring-1 ring-black/30
        min-h-[140px] sm:min-h-[150px] md:min-h-[160px]
        flex flex-col justify-start
        transition will-change-transform
        hover:-translate-y-0.5 hover:shadow-[0_16px_42px_rgba(0,0,0,0.45)]
        text-left sm:text-left
      "
    >
      <div className="text-[#C2A46A] text-xs sm:text-sm font-semibold uppercase tracking-wide">
        {title}
      </div>
      <div className="mt-2 space-y-1 text-[13px] sm:text-sm leading-relaxed text-white/85">
        {lines.map((l, i) => (
          <p key={i} className="break-words">{l}</p>
        ))}
      </div>
    </div>
  );
}

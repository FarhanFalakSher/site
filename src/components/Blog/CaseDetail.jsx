// src/components/Blog/CaseDetail.jsx
import React from "react";
import {
  TbScale,
  TbCalendar,
  TbUser,
  TbNews,
  TbClock,
  TbFeather,
  TbRibbonHealth, // valid replacement for TbRibbon
} from "react-icons/tb";
import { useTranslation } from "react-i18next";

export default function CaseDetail({
  // Header
  title = "Legal Victory: Acquittal in Major Bribery Case",
  subtitle =
    "Court of Appeal acquits 11 defendants including public employee in complex bribery and money laundering case",
  date = "February 16, 2025",
  author = "Lawyer Saleh Ali Al-Khaldi",
  source = "Al Shara News",
  duration = "11 months proceedings",

  // Lawyer card
  lawyerName = "Lawyer Saleh Ali Al-Khaldi",
  lawyerTitle = "Founder & CEO - AL KHALDI Law Firm",
  lawyerSummary =
    "Successfully defended the innocence of 11 defendants in a complex bribery and money laundering case, showing exceptional legal expertise and commitment to justice.",

  // Stats
  stats = [
    { label: "Defendants", value: "11" },
    { label: "Acquittal", value: "100%" },
    { label: "Months", value: "11" },
  ],

  // Sections
  overview = `The Court of Appeal acquitted 11 defendants, including a public employee, of charges related to bribery and money laundering, as well as intentionally acquiring and possessing funds derived from those crimes.`,

  defenseStrategy = `Lawyer Saleh Al Al-Khaldi appealed the initial ruling before the Court of Appeal, arguing that the first judgement should be overturned and the defendants acquitted, citing errors in the application of law and lack of sufficient evidence.`,

  rulingPoints = [
    "The Appeal Court accepted the defense arguments, acquitting the defendants and upholding their innocence.",
    "The proceedings lasted 11 months before the final judgment was issued.",
  ],

  reasoningQuote = `"The case was surrounded by doubts, assumptions, and lack of clear evidence. The documents and testimonies failed to establish conclusive proof of the defendants' involvement in bribery or money laundering."`,

  photoUrl = "https://lawyer-pi-three.vercel.app/home/founder.jpg",
}) {
  const darkLeft = "#2f3439";
  const goldStart = "#c6a15b";
  const goldEnd = "#a8833e";
  const { t, i18n } = useTranslation();

  return (
    <section className="relative bg-[#f6f7f9] py-10 sm:py-12">
      <div className="mx-auto w-full max-w-5xl px-4">
        {/* Header card */}
        <div className="rounded-2xl bg-white shadow-[0_14px_38px_rgba(10,10,10,.08)] ring-1 ring-black/5 overflow-hidden">
          {/* Gradient top area with title inside */}
          <div
            className="relative h-40 sm:h-44"
            style={{
              background: `linear-gradient(115deg, ${darkLeft} 0%, ${goldStart} 55%, ${goldEnd} 100%)`,
            }}
          >
            {/* centered badge in gradient */}
            <div className="absolute inset-x-0 top-3 flex justify-center">
              <div className="h-11 w-11 rounded-xl bg-white/14 backdrop-blur-sm ring-1 ring-white/30 shadow-[0_8px_20px_rgba(0,0,0,.18)] flex items-center justify-center">
                <TbScale
                  className="text-[22px] leading-none"
                  style={{ color: "#e9d7a7" }}
                />
              </div>
            </div>

            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
              <h1 className="text-white text-[22px] sm:text-[28px] md:text-[34px] font-extrabold leading-tight">
                {title}
              </h1>
              <p className="mt-2 max-w-3xl text-[13px] sm:text-[13.5px] text-white/85">
                {subtitle}
              </p>
            </div>
          </div>

          {/* bottom of header: meta row on white background */}
          <div className="border-t border-black/5 px-6 pb-6 pt-3 text-center">
            <div className="mt-1 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12px] text-[#566070]">
              <MetaPillSimple icon={<TbCalendar />} label={date} />
              <MetaPillSimple icon={<TbUser />} label={author} />
              <MetaPillSimple icon={<TbNews />} label={source} />
              <MetaPillSimple icon={<TbClock />} label={duration} />
            </div>
          </div>
        </div>

        {/* Beige hero card with photo + badge + stats */}
        <div className="mt-6 rounded-2xl bg-[#fbf6f1] p-5 sm:p-6 shadow-[0_18px_44px_rgba(10,10,10,.07)] ring-1 ring-black/5">
          <div className="flex flex-col gap-4 sm:flex-row">
            {/* Photo column */}
            <div className="sm:w-[260px]">
              <div className="relative">
                {/* White framed image card */}
                <div className="rounded-xl bg-white p-3 ring-1 ring-black/10 shadow-[0_12px_28px_rgba(0,0,0,.12)] overflow-hidden">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-[10px]">
                    <img
                      src={photoUrl}
                      alt={lawyerName}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                {/* soft circular badge overlapping image corner */}
                <div className="absolute -bottom-4 -left-4">
                  <div
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full shadow-[0_10px_20px_rgba(0,0,0,.12)] ring-1 ring-black/10"
                    style={{ background: "#e9e1cf", color: goldEnd }}
                  >
                    {/* small medal/ribbon glyph */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="inline-block"
                    >
                      <circle cx="12" cy="9" r="3.5" />
                      <path d="M8 14l-1.5 6L12 18l5.5 2L16 14" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Content column */}
            <div className="flex-1">
              <h3 className="text-[18px] sm:text-[19px] md:text-[20px] font-semibold text-[#2c3442]">
                {lawyerName}
              </h3>
              <p className="text-[12.5px] mt-1 font-semibold" style={{ color: goldEnd }}>
                {lawyerTitle}
              </p>

              <p className="mt-3 text-[13px] leading-6 text-[#4b5563] max-w-xl">
                {lawyerSummary}
              </p>

              {/* Stats pills */}
              <div className="mt-5 grid grid-cols-3 gap-3 max-w-md">
                {stats.map((s, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-white px-4 py-3 text-center ring-1 ring-black/5 shadow-[0_8px_20px_rgba(0,0,0,.06)]"
                  >
                    <div className="text-[20px] font-extrabold" style={{ color: goldEnd }}>
                      {s.value}
                    </div>
                    <div className="mt-1 text-[11px] text-[#6b7280]">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Case Overview */}
        <Box title="Case Overview" icon={<TbFeather className="text-[22px]" />}>
          <p className="text-[13px] leading-6 text-[#4b5563] whitespace-pre-line">
            {overview}
          </p>
        </Box>

        {/* Defense Strategy */}
        <Box title="Defense Strategy">
          <div className="rounded-xl border border-[#eadfcf] bg-[#f7f2ea] p-4 text-[13px] leading-6 text-[#4b5563]">
            {defenseStrategy}
          </div>
        </Box>

        {/* Court of Appeal Ruling */}
        <Box title="Court of Appeal Ruling">
          <ul className="space-y-3">
            {rulingPoints.map((pt, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-[13px] text-[#4b5563]"
              >
                <span className="mt-[1px] inline-flex h-5 w-5 items-center justify-center text-[#b08a4e]">
                  {/* choose icon per item without inline comment inside the ternary */}
                  {idx === 0 ? (
                    <TbRibbonHealth className="text-[18px]" />
                  ) : (
                    <TbClock className="text-[18px]" />
                  )}
                </span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </Box>

        {/* Court's Reasoning */}
        <Box title="Court's Reasoning" icon={<TbFeather className="text-[22px]" />}>
          <div className="rounded-xl border border-[#eadfcf] bg-[#f7f2ea] p-4">
            <p className="text-[13px] leading-6 text-[#4b5563] italic">
              {reasoningQuote}
            </p>
          </div>
        </Box>
      </div>
    </section>
  );
}

/* meta pill with perfectly centered icon */
function MetaPillSimple({ icon, label }) {
  return (
    <span className="inline-flex items-center gap-2 leading-none">
      <span className="inline-flex h-5 w-5 items-center justify-center text-[16px] leading-none text-[#b08a4e]">
        <span className="flex items-center justify-center leading-none">{icon}</span>
      </span>
      <span className="text-[12px] text-[#566070]">{label}</span>
    </span>
  );
}

function Box({ title, icon, children }) {
  return (
    <div className="mt-6 rounded-2xl bg-white p-5 shadow-[0_14px_34px_rgba(10,10,10,.07)] ring-1 ring-black/5">
      <div className="mb-3 flex items-center gap-3">
        {icon && <span className="text-[#b08a4e] leading-none">{icon}</span>}
        <h4 className="text-[20px] font-semibold text-[#2c3442]">{title}</h4>
      </div>
      {children}
    </div>
  );
}

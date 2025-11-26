// src/components/Blog/AppealSection.jsx
import {
  TbShieldCheck,
  TbScale,
  TbListDetails,
  TbCheck,
  TbUsers,
  TbHourglassHigh,
  TbTargetArrow,
  TbPhoneCall,
  TbMail,
  TbMessageChatbot,
  TbClockHour3,
  TbBriefcase,
  TbMoodSmile,
} from "react-icons/tb";
import { useTranslation } from 'react-i18next'


export default function AppealSection() {
  const C = {
    // Background gradient behind the whole section
    bgTop: "#2f3439",
    bgBottom: "#7b6d58",

    // Accent palette
    goldA: "#c6a15b",
    goldB: "#a8833e",
    goldText: "#d8cba1",

    // CTA
    darkBtn: "#2c3239",
  };
 const { t, i18n } = useTranslation()
  return (
    <section
      className="relative py-14 sm:py-16"
      style={{
        background: `linear-gradient(180deg, ${C.bgTop} 0%, ${C.bgBottom} 100%)`,
      }}
    >
      <div className="mx-auto max-w-6xl px-4">
        {/* ===== Top Serif Title (matches screenshot) ===== */}
        <h2
          className="text-center font-serif font-semibold text-white leading-tight"
          style={{ fontSize: "clamp(36px,5.4vw,64px)" }}
        >
          Appeal Judgment &amp; Final Ruling
        </h2>

        {/* ===== Three glass cards row (matches screenshot) ===== */}
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          <GlassCard
            icon={<TbShieldCheck />}
            title="Public Prosecution Appeal"
            bullets={[
              "The Public Prosecution also appealed against the First Instance Court ruling that acquitted some of the defendants.",
            ]}
          />

          {/* Middle card with golden heading like the screenshot */}
          <GlassCard
            icon={<TbScale />}
            title="Final Decision by the Court of Appeal"
            titleColor={C.goldText}
            bullets={[
              "The Appeal Court acquitted all defendants.The ruling confi",
              "The ruling confirmed the innocence of the accused.",
              "The case continued for 11 months of trial sessions.",
            ]}
          />

          <GlassCard
            icon={<TbListDetails />}
            title="Reasoning Behind the Judgment"
            bullets={[
              "The case was surrounded by many doubts and suspicions.",
              "The documents and evidence lacked any conclusive proof of the defendants’ involvement in the crime.",
            ]}
          />
        </div>

        {/* ===== Section header (gold) ===== */}
        <h3
          className="mt-10 text-center font-serif font-semibold"
          style={{ color: C.goldText, fontSize: "clamp(28px,3.8vw,40px)" }}
        >
          Legal Excellence Proven
        </h3>

        {/* ===== 4 Feature tiles (glossy w/ big gradient icon) ===== */}
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <FeatureTile
            colorFrom="#27e787"
            colorTo="#0aad64"
            icon={<TbCheck />}
            title="100% Acquittal Rate"
            text="Successfully defended all 11 defendants in this complex case"
          />
          <FeatureTile
            colorFrom="#4da7ff"
            colorTo="#2f80ff"
            icon={<TbScale />}
            title="Expert Legal Defense"
            text="Demonstrated exceptional expertise in bribery and money laundering cases"
          />
          <FeatureTile
            colorFrom="#ffa33a"
            colorTo="#ff7f11"
            icon={<TbHourglassHigh />}
            title="11 Months Dedication"
            text="Persistent legal representation throughout extensive proceedings"
          />
          <FeatureTile
            colorFrom="#b06cff"
            colorTo="#8a2cff"
            icon={<TbUsers />}
            title="Client-Focused Results"
            text="Committed to protecting client rights and achieving justice"
          />
        </div>

        {/* ===== Stats (big gold numbers) ===== */}
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          <StatTile icon={<TbClockHour3 />} value="19+" label="Years Experience" accent={C.goldText} />
          <StatTile icon={<TbBriefcase />} value="500+" label="Cases Won" accent={C.goldText} />
          <StatTile icon={<TbMoodSmile />} value="100%" label="Client Satisfaction" accent={C.goldText} />
        </div>

        {/* ===== CTA card ===== */}
        <div className="mt-8 rounded-[28px] bg-white p-7 shadow-[0_28px_70px_rgba(0,0,0,.18)]">
          <h4 className="text-center text-[22px] sm:text-[24px] font-extrabold text-[#1f2937]">
            Need Expert Legal Representation?
          </h4>

          {/* CTA Buttons */}
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {/* Gold filled pill */}
            <a
              href="tel:+97466164000"
              className="inline-flex items-center gap-3 rounded-full px-7 py-4 text-[15px] font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_16px_34px_rgba(198,161,91,.35)]"
              style={{
                background: `linear-gradient(180deg, ${C.goldA}, ${C.goldB})`,
              }}
            >
              <TbPhoneCall className="text-[18px]" />
              <span>Call +974 6616 4000</span>
              <span className="ml-1 text-white/90">→</span>
            </a>

            {/* Outlined pill with gold border */}
            <a
              href="mailto:info@alkhaldi.com"
              className="inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-[15px] font-semibold text-[#1f2937] transition-all duration-300 hover:shadow-[0_10px_26px_rgba(0,0,0,.10)]"
              style={{ border: `2px solid ${C.goldA}`, boxShadow: "0 6px 16px rgba(0,0,0,.06)" }}
            >
              <TbMail className="text-[18px]" />
              <span>Email Consultation</span>
              <span className="ml-1 text-[#6b7280]">→</span>
            </a>

            {/* Dark filled pill */}
            <a
              href="#contact"
              className="inline-flex items-center gap-3 rounded-full px-7 py-4 text-[15px] font-semibold text-white transition-all duration-300 hover:brightness-[1.06] hover:shadow-[0_14px_30px_rgba(0,0,0,.25)]"
              style={{ background: C.darkBtn }}
            >
              <TbMessageChatbot className="text-[18px]" />
              <span>Request a Consultation</span>
              <span className="ml-1 text-white/90">→</span>
            </a>
          </div>

          {/* Divider */}
          <div className="mx-auto my-6 h-px w-full max-w-[92%] bg-black/10" />

          {/* Mini stats under CTA */}
          <div className="grid gap-6 sm:grid-cols-3">
            <MiniStatGold value="19+" label="Years Experience" color={C.goldText} />
            <MiniStatGold value="500+" label="Cases Won" color={C.goldText} />
            <MiniStatGold value="100%" label="Client Satisfaction" color={C.goldText} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===================== Blocks ===================== */

/** Glass card that looks like your screenshot (soft glass, rounded, bullets) */
function GlassCard({
  icon,
  title,
  bullets,
  titleColor = "#ffffff", // pass a gold here for highlighted middle card
}) {
  return (
    <div
      className="group rounded-[22px] p-7 text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(0,0,0,.32)]"
      style={{
        background:
          "linear-gradient(180deg, rgba(255,255,255,.09), rgba(255,255,255,.06))",
        border: "1px solid rgba(255,255,255,.12)",
        boxShadow: "0 12px 30px rgba(0,0,0,.25)",
      }}
    >
      <div className="mb-3 flex items-center gap-3">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-white/12 text-[18px]">
          {icon}
        </span>
        <h4
          className="font-serif text-[22px] sm:text-[24px] leading-snug"
          style={{ color: titleColor }}
        >
          {title}
        </h4>
      </div>

      <ul className="mt-2 space-y-3 text-[14px] leading-7 text-white/90">
        {bullets.map((b, i) => (
          <li key={i} className="flex items-start gap-3">
            <span className="mt-[10px] inline-block h-1.5 w-1.5 rounded-full bg-white/90" />
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Feature tile — glossy card, centered content + large gradient icon square */
function FeatureTile({
  icon,
  title,
  text,
  colorFrom = "#4ea3ff",
  colorTo = "#2a72ff",
}) {
  return (
    <div
      className="group rounded-[26px] p-7 text-white transition-all duration-300 hover:-translate-y-[8px] hover:shadow-[0_24px_48px_rgba(0,0,0,.32)]"
      style={{
        background: "rgba(255,255,255,.08)",
        border: "1px solid rgba(255,255,255,.12)",
        boxShadow: "0 14px 34px rgba(0,0,0,.25)",
      }}
    >
      <div className="flex flex-col items-center text-center">
        <div
          className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl text-[22px] shadow-[0_12px_24px_rgba(0,0,0,.28)]"
          style={{ background: `linear-gradient(180deg, ${colorFrom}, ${colorTo})` }}
        >
          {icon}
        </div>
        <div className="text-[18px] font-semibold">{title}</div>
        <p className="mt-3 max-w-[26ch] text-[13.5px] leading-6 text-white/85">
          {text}
        </p>
      </div>
    </div>
  );
}

/** Stat tile — big gold number + icon circle + small white label */
function StatTile({ icon, value, label, accent = "#d8cba1" }) {
  return (
    <div
      className="group flex flex-col items-center rounded-[26px] p-7 text-white transition-all duration-300 hover:-translate-y-[6px] hover:shadow-[0_20px_44px_rgba(0,0,0,.28)]"
      style={{
        background: "rgba(255,255,255,.06)",
        border: "1px solid rgba(255,255,255,.12)",
        boxShadow: "0 12px 30px rgba(0,0,0,.22)",
      }}
    >
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/12 text-[22px]">
        {icon}
      </div>
      <div
        className="font-extrabold leading-none"
        style={{ color: accent, fontSize: "clamp(28px,4vw,40px)" }}
      >
        {value}
      </div>
      <div className="mt-2 text-[14px] text-white/85">{label}</div>
    </div>
  );
}

/** Mini gold stat used under CTA */
function MiniStatGold({ value, label, color = "#d8cba1" }) {
  return (
    <div className="text-center">
      <div
        className="font-extrabold"
        style={{ color, fontSize: "clamp(18px,3vw,26px)" }}
      >
        {value}
      </div>
      <div className="mt-1 text-[14px] text-[#6b7280]">{label}</div>
    </div>
  );
}

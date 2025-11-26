// src/components/contact/ContactHero.jsx
import React from "react";
import {
  TbPhone,
  TbMail,
  TbMapPin,
  TbSend,
  TbBrandWhatsapp,
  TbClockHour3,
} from "react-icons/tb";
import { useTranslation } from "react-i18next";

export default function ContactHero({
  bgUrl = "https://lawyer-pi-three.vercel.app/contact/ch.jpeg",
  phone = "+974 6616 4000",
  email = "info@alkhaldi.net",
  location = "Al Rayyan, Qatar",
  sendMessageHref = "#contact",
  whatsappHref = "https://wa.me/97466164000",
  hours = [
    { label: "Sunday - Thursday:", value: "8:00 AM - 6:00 PM" },
    { label: "Friday:", value: "2:00 PM - 6:00 PM" },
    { label: "Saturday:", value: "Closed" },
  ],
}) {
  const { t, i18n } = useTranslation();
  const gold = "#c6a15b";
  const goldDeep = "#a8833e";

  return (
    <section
      className="relative w-full min-h-screen overflow-hidden"
      style={{
        backgroundImage: `url("${bgUrl}")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlays */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_35%,rgba(0,0,0,0),rgba(0,0,0,0.5))]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/10" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 pt-28 pb-24 text-white">
        {/* Kicker */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-center">
          <span className="hidden sm:block h-px w-16 bg-white/30" />
          <span className="tracking-[0.25em] text-[11px] sm:text-[12px] font-medium text-white/80 uppercase">
            {t("contactForm.quickContact")}
          </span>
          <span className="hidden sm:block h-px w-16 bg-white/30" />
        </div>

        {/* Title */}
        <h1
          className="mt-5 text-center font-serif leading-tight text-white"
          style={{ fontSize: "clamp(28px, 6vw, 60px)" }}
          dir={i18n.language === "ar" ? "rtl" : "ltr"}
        >
          {t("hero.ready")}{" "}
          <span style={{ color: gold }}>{t("hero.legalMatters")}</span>
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mt-4 max-w-2xl sm:max-w-3xl text-center text-[14px] sm:text-[15px] leading-relaxed text-white/85 px-2">
          {t("hero.subtitle")}
        </p>

        {/* Contact Cards */}
        <div className="mx-auto mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 max-w-4xl">
          <InfoCard
            icon={<TbPhone className="text-[26px]" />}
            label={t("hero.callUs")}
            value={phone}
            href={`tel:${phone.replace(/\s+/g, "")}`}
            gold={gold}
          />
          <InfoCard
            icon={<TbMail className="text-[26px]" />}
            label={t("hero.emailUs")}
            value={email}
            href={`mailto:${email}`}
            gold={gold}
          />
          <InfoCard
            icon={<TbMapPin className="text-[26px]" />}
            label={t("hero.visitUs")}
            value={location}
            href="https://maps.google.com"
            gold={gold}
          />
        </div>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 px-2">
          <a
            href={sendMessageHref}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full px-5 py-3 text-[14px] font-semibold text-[#272b33] shadow-[0_12px_28px_rgba(0,0,0,.2)] transition-all duration-300 hover:-translate-y-[1px]"
            style={{
              background: `linear-gradient(180deg, ${gold}, ${goldDeep})`,
            }}
          >
            <TbSend className="text-[18px]" />
            {t("contactForm.sendRequest")}
          </a>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#22c55e] px-5 py-3 text-[14px] font-semibold text-white shadow-[0_12px_28px_rgba(34,197,94,.35)] transition-all duration-300 hover:brightness-[1.08]"
          >
            <TbBrandWhatsapp className="text-[18px]" />
            {t("contactForm.whatsapp")}
          </a>
        </div>

        {/* Business Hours */}
        <div className="mt-10 flex justify-center px-3">
          <div className="w-full sm:max-w-[640px] rounded-2xl bg-[#2e343b]/85 backdrop-blur-sm ring-1 ring-white/10 shadow-[0_20px_60px_rgba(0,0,0,.35)] overflow-hidden">
            <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3 text-white/90">
              <TbClockHour3 className="text-[18px]" style={{ color: gold }} />
              <span className="font-semibold text-[15px] sm:text-[16px]">
                {t("contactForm.businessHours")}
              </span>
            </div>
            <div className="px-5 py-4 text-[13px] sm:text-[14px] text-white/90">
              {hours.map((h, i) => (
                <div
                  key={i}
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-white/5 py-2 last:border-none"
                >
                  <span className="text-white/80">{h.label}</span>
                  <span className="font-medium">{h.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom white fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[80px] bg-gradient-to-b from-transparent to-white" />
    </section>
  );
}

/* ---------- Info Card Component ---------- */
function InfoCard({ icon, label, value, href, gold }) {
  return (
    <a
      href={href}
      className="group block rounded-2xl bg-white/5 p-6 sm:p-7 text-center backdrop-blur-[2px] ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-[3px] hover:bg-white/[.07] hover:ring-white/20"
    >
      <div
        className="mx-auto flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-xl"
        style={{
          background: "rgba(255,255,255,.08)",
          color: gold,
          boxShadow: "0 10px 22px rgba(0,0,0,.28)",
        }}
      >
        {icon}
      </div>
      <div className="mt-3 text-[13px] sm:text-[14px] font-medium text-white/70">
        {label}
      </div>
      <div className="mt-1 text-[15px] sm:text-[16px] font-semibold text-white break-words">
        {value}
      </div>
    </a>
  );
}

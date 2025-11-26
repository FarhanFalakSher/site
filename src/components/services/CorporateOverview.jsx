// src/components/services/CorporateOverview.jsx
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useTranslation } from 'react-i18next'


export default function CorporateOverview() {
  
  useEffect(() => {
    AOS.init({ duration: 600, once: true, offset: 80, easing: "ease-out" });
    
  }, []);
 const { t, i18n } = useTranslation()
  return (
    <section className="relative bg-white">
      <div className="mx-auto w-full max-w-[1220px] px-6 pt-8 pb-14">
        {/* TABS STRIP */}
        <div
          className="
            rounded-[18px] bg-white
            ring-1 ring-black/5
            shadow-[0_28px_80px_-38px_rgba(0,0,0,0.18)]
          "
          data-aos="fade-up"
        >
          {/* Spread evenly like your screenshot */}
          <div className="grid grid-cols-4 place-items-center px-6 py-4 text-[#2F3E53]">
            {/* Active */}
            <button
              className="
                w-full max-w-[320px]
                flex items-center justify-center gap-3
                rounded-[12px] bg-white
                ring-1 ring-black/10
                px-6 py-3
                shadow-[0_22px_60px_-32px_rgba(0,0,0,0.32)]
              "
            >
              <DocIcon className="text-[#B79F6A]" />
              <span className="font-semibold">Overview</span>
            </button>

            {/* Inactive */}
            <button className="flex items-center gap-3 rounded-[12px] px-6 py-3 hover:bg-black/5 transition-colors">
              <GridIcon className="text-[#8EA0B6]" />
              <span className="font-medium">Services</span>
            </button>
            <button className="flex items-center gap-3 rounded-[12px] px-6 py-3 hover:bg-black/5 transition-colors">
              <TargetIcon className="text-[#8EA0B6]" />
              <span className="font-medium">Process</span>
            </button>
            <button className="flex items-center gap-3 rounded-[12px] px-6 py-3 hover:bg-black/5 transition-colors">
              <MedalIcon className="text-[#8EA0B6]" />
              <span className="font-medium">Benefits</span>
            </button>
          </div>
        </div>

        {/* OVERVIEW CARD (tinted background + bigger radius) */}
        <div
          className="
            mt-8 rounded-[20px]
            bg-[#F9FBFF]   /* light tint like screenshot */
            ring-1 ring-black/10
            shadow-[0_26px_80px_-42px_rgba(0,0,0,0.22)]
            px-7 sm:px-9 py-8
          "
          data-aos="fade-up"
          data-aos-delay="60"
        >
          <h3 className="text-[28px] font-bold text-[#223247]">Service Overview</h3>
          <p className="mt-5 text-[#44556A] leading-8 max-w-[1100px]">
            Our corporate legal services are designed to support businesses of all sizes,
            from startups to multinational corporations. We provide end-to-end legal
            solutions that ensure your business operates within legal frameworks while
            maximizing growth opportunities.
          </p>
        </div>

        {/* STATS (fixed height + perfect centering) */}
        <div
          className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-7"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <StatCard
            icon={<BuildingIcon />}
            value="8+"
            label="Specialized Services"
            gradient="from-[#BCA771] to-[#8B7A57]"
          />
          <StatCard
            icon={<ClockIcon />}
            value="24/7"
            label="Support Available"
            gradient="from-[#8F897B] to-[#5E584E]"
          />
          <StatCard
            icon={<AwardIcon />}
            value="25+"
            label="Years Experience"
            gradient="from-[#8E8678] to-[#5D554A]"
          />
        </div>
      </div>
    </section>
  );
}

/* ---------- Stat card ---------- */
function StatCard({ icon, value, label, gradient }) {
  return (
    <div
      className="
        rounded-[20px] bg-white
        ring-1 ring-black/10
        shadow-[0_28px_80px_-40px_rgba(0,0,0,0.20)]
      "
    >
      {/* lock height like screenshot; center vertically */}
      <div className="h-[200px] flex flex-col items-center justify-center px-8 text-center">
        <div
          className={`mb-5 h-12 w-12 rounded-[12px] bg-gradient-to-b ${gradient} text-white
                      flex items-center justify-center shadow-[0_16px_40px_-22px_rgba(0,0,0,0.45)]`}
        >
          {icon}
        </div>
        <div className="text-[30px] font-extrabold text-[#233247] leading-none">{value}</div>
        <div className="mt-2 text-[#6A778A]">{label}</div>
      </div>
    </div>
  );
}

/* ---------- Icons (inline to avoid deps) ---------- */
function DocIcon({ className = "" }) {
  return (
    <svg className={`h-5 w-5 ${className}`} viewBox="0 0 24 24" fill="currentColor">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Zm1 7V3.5L19.5 9H15ZM8 13h8v2H8Zm0 4h8v2H8Zm0-8h5v2H8Z" />
    </svg>
  );
}
function GridIcon({ className = "" }) {
  return (
    <svg className={`h-5 w-5 ${className}`} viewBox="0 0 24 24" fill="currentColor">
      <path d="M3 3h8v8H3Zm10 0h8v8h-8ZM3 13h8v8H3Zm10 0h8v8h-8Z" />
    </svg>
  );
}
function TargetIcon({ className = "" }) {
  return (
    <svg className={`h-5 w-5 ${className}`} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2a10 10 0 1 0 10 10h2A12 12 0 1 1 12 0v2Zm0 4a6 6 0 1 0 6 6h2a8 8 0 1 1-8-8v2Zm0 4a2 2 0 1 1-2 2 2 2 0 0 1 2-2Z" />
    </svg>
  );
}
function MedalIcon({ className = "" }) {
  return (
    <svg className={`h-5 w-5 ${className}`} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2 7 7h10L12 2Zm0 7a6 6 0 1 0 0 12 6 6 0 0 0 0-12Z" />
    </svg>
  );
}
function BuildingIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M3 21V3h12v18H3Zm2-2h8V5H5v14Zm14-9h2v11h-2V10Zm0-6h2v4h-2V4Z" />
    </svg>
  );
}
function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 11h5v-2h-4V7h-2v6Z" />
    </svg>
  );
}
function AwardIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M12 2 7 7h10L12 2Zm0 7a6 6 0 1 0 0 12 6 6 0 0 0 0-12Z" />
    </svg>
  );
}

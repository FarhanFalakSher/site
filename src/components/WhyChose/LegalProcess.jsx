// src/components/WhyChose/LegalProcess.jsx
import { useEffect } from "react";
import { HiOutlineChatBubbleLeftRight, HiOutlineDocumentText } from "react-icons/hi2";
import { MdOutlineRuleFolder, MdOutlineSupportAgent, MdGavel } from "react-icons/md";
import { TbShieldCheck } from "react-icons/tb";
import "aos/dist/aos.css";
import { useTranslation } from 'react-i18next'


export default function LegalProcess() {
  useEffect(() => {
    import("aos").then(({ default: AOS }) => {
      AOS.init({ duration: 900, once: true, offset: 120, easing: "ease-out-cubic" });
      AOS.refresh();
    });
  }, []);
 const { t, i18n } = useTranslation()
  const steps = [
    {
      title: "Initial Consultation",
      desc:
        "Free comprehensive consultation to understand your legal needs and provide initial legal assessment based on our expertise across all areas of law.",
      icon: <HiOutlineChatBubbleLeftRight />,
    },
    {
      title: "Legal Analysis",
      desc:
        "Our team of legal scholars conducts thorough analysis grounded in scientific knowledge and professional accumulations to develop the optimal legal strategy.",
      icon: <HiOutlineDocumentText />,
    },
    {
      title: "Documentation & Preparation",
      desc:
        "Meticulous preparation of all legal documents, contracts, and pleadings with attention to detail and adherence to applicable laws and regulations.",
      icon: <MdOutlineRuleFolder />,
    },
    {
      title: "Legal Representation",
      desc:
        "Expert representation before all levels of courts, from First Instance to Supreme Court, including specialized committees and arbitration tribunals.",
      icon: <MdGavel />,
    },
    {
      title: "Case Resolution",
      desc:
        "Efficient resolution of legal matters through our expedited procedures without compromising service quality, ensuring optimal outcomes for our clients.",
      icon: <TbShieldCheck />,
    },
    {
      title: "Ongoing Support",
      desc:
        "Continuous legal advisory and support, embracing new methods and technological advancements to provide modern legal solutions for future needs.",
      icon: <MdOutlineSupportAgent />,
    },
  ];

  return (
    <section
      className="relative text-white"
      style={{ background: "linear-gradient(180deg,#494C52 0%,#645E58 100%)" }}
    >
      {/* Center gold line — visible & behind content */}
      <span className="pointer-events-none absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[2px] bg-[#c6a15b] z-0 hidden md:block" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:py-20">
        {/* Header */}
        <div className="text-center" data-aos="fade-down">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[12px] tracking-wider text-[#c6a15b]">
            • OUR APPROACH •
          </span>
          <h2 className="mt-3 font-serif text-[34px] leading-tight sm:text-[40px]">
            <span className="text-white">Our </span>
            <span className="bg-gradient-to-b from-[#c6a15b] to-[#a8833e] bg-clip-text text-transparent">
              Legal Process
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-3xl text-[15px] leading-7 text-white/95">
            From initial consultation to successful resolution, we follow a proven methodology that
            combines academic excellence with practical expertise to deliver optimal legal outcomes.
          </p>
        </div>

        {/* Rows */}
        <div className="mt-12 space-y-16 md:space-y-20">
          {steps.map((s, i) => (
            <Row key={i} index={i} data={s} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Row ---------- */
function Row({ index, data }) {
  const isLeft = index % 2 === 0;
  const aos = isLeft ? "fade-right" : "fade-left";

  // Hard reserved gap next to the line so icon sits only in empty space
  const gapClass = isLeft ? "md:pr-[140px]" : "md:pl-[140px]";

  return (
    <div className="relative grid grid-cols-12 items-center">
      <div
        className={[
          isLeft
            ? "col-span-12 md:col-span-6 md:justify-self-end"
            : "col-span-12 md:col-span-6 md:col-start-7 md:justify-self-start",
          gapClass,
        ].join(" ")}
        data-aos={aos}
      >
        <Card
          step={index + 1}
          isLeft={isLeft}
          title={data.title}
          desc={data.desc}
          icon={data.icon}
        />
      </div>
    </div>
  );
}

/* ---------- Card ---------- */
function Card({ step, title, desc, icon, isLeft }) {
  // Coin stays near the line side, always above others
  const coinSide = isLeft ? "right-2 md:-right-8" : "left-2 md:-left-8";

  return (
    <div className="relative w-full md:max-w-[760px]">
      {/* BIG gold icon in the GAP (anchored to card edge facing the line) */}
      <div
        className={[
          "hidden md:flex absolute z-10 top-1/2 -translate-y-1/2",
          // 70px from card edge keeps it centered inside 140px gap, away from line
          isLeft ? "left-full translate-x-[70px]" : "right-full -translate-x-[70px]",
          "h-24 w-24 items-center justify-center rounded-full text-white text-3xl ring-1 ring-white/30 shadow-[0_22px_48px_rgba(0,0,0,.35)]",
        ].join(" ")}
        style={{ background: "linear-gradient(180deg,#c6a15b,#a8833e)" }}
      >
        {icon}
      </div>

      {/* Card body */}
      <div
        className="
          relative rounded-[18px]
          border border-white/18 bg-[#5a6068]/85
          p-6 md:p-8
          shadow-[0_22px_48px_rgba(0,0,0,.35)]
          backdrop-blur-md
        "
      >
        {/* Number coin */}
        <span
          className={`absolute z-20 -top-6 ${coinSide} inline-flex h-12 w-12 items-center justify-center rounded-full text-[15px] font-semibold text-slate-900`}
          style={{
            background: "linear-gradient(180deg,#c6a15b,#a8833e)",
            boxShadow: "0 14px 26px rgba(0,0,0,.35)",
          }}
        >
          {step}
        </span>

        <div className="flex items-start gap-4 md:gap-5">
          <div
            className="mt-1 inline-flex h-14 w-14 items-center justify-center rounded-xl text-2xl text-white shadow-[0_12px_26px_rgba(0,0,0,.35)]"
            style={{ background: "linear-gradient(180deg,#c6a15b,#a8833e)" }}
          >
            {icon}
          </div>

          <div>
            <h3 className="font-serif text-2xl md:text-[28px] leading-tight">{title}</h3>
            <p className="mt-3 text-[15px] md:text-[16px] leading-7 text-white/95">
              {desc}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

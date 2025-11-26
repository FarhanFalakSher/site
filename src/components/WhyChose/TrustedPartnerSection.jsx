import { useEffect } from "react";
import {
  FaBalanceScale,
  FaShieldAlt,
  FaGlobeAmericas,
} from "react-icons/fa";
import { MdWorkspacePremium, MdGavel } from "react-icons/md";
import { LuUsers } from "react-icons/lu";
import { HiOutlineBookmark } from "react-icons/hi";
import { TbBook2 } from "react-icons/tb";
import "aos/dist/aos.css";
import { useTranslation } from "react-i18next";

export default function TrustedPartnerSection() {
  useEffect(() => {
    import("aos").then(({ default: AOS }) => {
      AOS.init({
        duration: 800,
        once: true,
        offset: 80,
        easing: "ease-out-cubic",
      });
      AOS.refresh();
    });
  }, []);

  const { t, i18n } = useTranslation();

  const cards = [
    {
      icon: <FaBalanceScale />,
      title: "Elite Legal Consultants",
      text: "Our office includes elite legal consultants and lawyers with expertise and comprehensive knowledge of all legalities across commercial, criminal, civil, corporate, investment, and family law.",
    },
    {
      icon: <MdWorkspacePremium />,
      title: "19 Years of Experience",
      text: "Professional career spanning from 2005 with leadership positions including Director of Legal Affairs, Head of Legislation, and participation in 22 legislative committees.",
    },
    {
      icon: <MdGavel />,
      title: "All Court Levels Expertise",
      text: "Our lawyers specialize in litigation before all levels of courts, from First Instance to the Supreme Court, including Administrative, Labor, and Tenancy Dispute Settlement Committees.",
    },
    {
      icon: <LuUsers />,
      title: "Professional Association Members",
      text: "Our lawyers are members of relevant professional associations locally, regionally, and internationally, ensuring adherence to the highest professional standards.",
    },
    {
      icon: <FaShieldAlt />,
      title: "Uncompromising Ethics",
      text: "Our commitment is to maintain professional ethics standards and confidentiality of information in dealing with our valued clients, ensuring trust and integrity.",
    },
    {
      icon: <FaGlobeAmericas />,
      title: "International Experience",
      text: "Represented the State of Qatar in regional and international forums, bilateral agreements committees, International Labor Organization, and UPR Committee.",
    },
    {
      icon: <TbBook2 />,
      title: "Academic Excellence",
      text: "Team of legal scholars with high academic competence, grounding consultations and solutions in scientific knowledge and professional accumulations.",
    },
    {
      icon: <HiOutlineBookmark />,
      title: "Comprehensive Coverage",
      text: "Expertise covers all aspects including commercial, criminal, civil, corporate, investment, family law, banking, electronic transactions, and international cases.",
    },
  ];

  return (
    <section className="relative bg-[#eef1f4]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:py-16">
        {/* Top Label */}
        <div className="flex justify-center" data-aos="fade-down">
          <span
            className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-white px-4 py-1.5 text-[12px] font-semibold text-[#7a7a7a]"
            style={{ boxShadow: "0 8px 18px rgba(0,0,0,.08)" }}
          >
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ backgroundColor: "#c6a15b" }}
            />
            WHY AL KHALDI
          </span>
        </div>

        {/* Heading */}
        <div className="mt-4 text-center" data-aos="fade-up">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Your Trusted <span className="text-[#c6a15b]">Legal</span> Partner
          </h2>
          <p className="mx-auto mt-3 max-w-3xl text-[15px] text-gray-600">
            We combine academic excellence with practical experience, maintaining the highest standards of
            professional ethics while delivering comprehensive legal solutions across all areas of law.
          </p>
        </div>

        {/* ====== Cards Section ====== */}
        <div
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {cards.map((c, idx) => (
            <article
              key={idx}
              className="group h-full rounded-2xl bg-white p-8 shadow-[0_8px_28px_rgba(0,0,0,.06)] ring-1 ring-gray-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_36px_rgba(0,0,0,.10)]"
            >
              {/* Icon */}
              <div
                className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl text-2xl text-white shadow-[0_8px_18px_rgba(0,0,0,.20)]"
                style={{
                  background:
                    "linear-gradient(135deg, #c6a15b 0%, #a8833e 100%)",
                }}
              >
                {c.icon}
              </div>

              {/* Title */}
              <h3
                className="text-[20px] font-semibold leading-7 text-[#0f172a] transition-colors duration-300 group-hover:text-[#B9A88C]"
              >
                {c.title}
              </h3>

              {/* Description */}
              <p className="mt-3 text-[15px] leading-7 text-[#4b5563]">
                {c.text}
              </p>
            </article>
          ))}
        </div>

        {/* CTA Section */}
        <div
          className="mt-14 rounded-2xl p-8 sm:p-10 text-white"
          style={{
            background:
              "linear-gradient(180deg, rgba(140,121,101,9) 0%, rgba(138,111,25,8) 100%)",
            boxShadow: "0 20px 40px rgba(0,0,0,.12)",
          }}
          data-aos="zoom-in"
          data-aos-delay="160"
        >
          <div className="mx-auto max-w-4xl text-center">
            <h3 className="text-2xl font-extrabold sm:text-3xl">
              Ready to Experience Legal Excellence?
            </h3>
            <p className="mt-2 text-[15px] text-white/90">
              Trust AL KHALDI for your legal matters. Our expert team is ready
              to provide you with comprehensive legal solutions.
            </p>

            <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-gray-900 transition hover:bg-white/90"
              >
                Schedule Consultation
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-full border border-white/70 bg-transparent px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                View Our Services
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

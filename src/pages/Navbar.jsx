// src/pages/Navbar.jsx
import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";

const LANGS = [
  { code: "en", label: "English", lang: "en", dir: "ltr" },
  { code: "fr", label: "Français", lang: "fr", dir: "ltr" },
  { code: "ar", label: "العربية", lang: "ar", dir: "rtl" },
];

const HOVER_DELAY = 120; // ms

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const location = useLocation();

  // Desktop dropdown state (with hover timers)
  const [langOpen, setLangOpen] = useState(false);
  const [svcOpen, setSvcOpen] = useState(false);
  const langTimer = useRef(null);
  const svcTimer = useRef(null);

  // Mobile sheet
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSvcOpen, setMobileSvcOpen] = useState(false);
  const [mobileLangOpen, setMobileLangOpen] = useState(false);

  // Init language + close menus on route change
  useEffect(() => {
    const saved = localStorage.getItem("lng") || i18n.resolvedLanguage || "en";
    changeLanguage(saved, { persist: false });
    setLangOpen(false);
    setSvcOpen(false);
    setMobileOpen(false);
    setMobileSvcOpen(false);
    setMobileLangOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  function changeLanguage(lng, { persist = true } = {}) {
    i18n.changeLanguage(lng);
    const html = document.documentElement;
    html.setAttribute("lang", lng);
    html.setAttribute("dir", lng === "ar" ? "rtl" : "ltr");
    if (persist) localStorage.setItem("lng", lng);
  }

  const current = (i18n.resolvedLanguage || i18n.language || "en").toUpperCase();

  // helpers: show/hide with small delay to avoid flicker gaps
  const openWith = (setter, timerRef) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setter(true);
  };
  const closeWith = (setter, timerRef) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setter(false), HOVER_DELAY);
  };

  return (
    <nav
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[92%] md:w-[86%]
                 rounded-[20px] border border-white/20 shadow-lg
                 bg-gradient-to-r from-[#6b7072]/80 to-[#6b7072]/60
                 backdrop-blur-lg text-white"
    >
      {/* Bar (consistent height on mobile) */}
      <div className="mx-auto flex items-center justify-between px-4 h-14">
        {/* Logo + title */}
        <Link to="/" className="flex items-center gap-3 min-w-0">
          <img
            className="w-9 h-9 rounded-md object-cover flex-none"
            src="https://lawyer-pi-three.vercel.app/logo.png"
            alt="Al Khaldi"
            loading="lazy"
            decoding="async"
          />
          <div className="leading-tight min-w-0">
            <span className="block text-xl md:text-2xl font-bold truncate">الخالـــــدي</span>
            <span className="block text-[11px] md:text-xs text-white/80 truncate">Al Khaldi</span>
          </div>
        </Link>

        {/* Desktop menu */}
        <ul className="hidden md:flex items-center gap-8 font-medium text-[15px]">
          <li><Link to="/" className="hover:text-white/90">{t("nav.home")}</Link></li>
          <li><Link to="/about" className="hover:text-white/90">{t("nav.about")}</Link></li>

          {/* Services (desktop) — aligned left under “Services”, no flicker */}
          <li
            className="relative flex items-center gap-1"
            onMouseEnter={() => openWith(setSvcOpen, svcTimer)}
            onMouseLeave={() => closeWith(setSvcOpen, svcTimer)}
          >
            <span className={svcOpen ? "text-white/90" : ""}>{t("nav.services")}</span>
            <span className={`text-white/70 transition-transform ${svcOpen ? "rotate-180" : ""}`}>▾</span>

            {svcOpen && (
              <div
                className="absolute left-0 top-[48px]
                           w-[560px] max-w-[92vw] bg-white text-[#2a2a2a]
                           rounded-2xl border border-black/5
                           shadow-[0_28px_88px_-12px_rgba(0,0,0,0.35)]"
                onMouseEnter={() => openWith(setSvcOpen, svcTimer)}
                onMouseLeave={() => closeWith(setSvcOpen, svcTimer)}
              >
                <div className="p-6">
                  <h3 className="text-[18px] font-semibold text-[#2b2f32]">{t("services.title")}</h3>
                  <p className="text-[14px] text-[#8b8f92] mt-1">{t("services.subtitle")}</p>

                  <ul className="mt-5 space-y-5">
                    <li>
                      <Link to="/services/corporates" className="flex items-start gap-3">
                        <span className="mt-2 w-2 h-2 rounded-full bg-[#BBB184] inline-block" />
                        <div>
                          <p className="font-semibold">{t("services.corporates")}</p>
                          <p className="text-[13px] text-[#8b8f92]">{t("services.corporatesDesc")}</p>
                        </div>
                      </Link>
                    </li>
                    <li>
                      <Link to="/services/government" className="flex items-start gap-3">
                        <span className="mt-2 w-2 h-2 rounded-full bg-[#BBB184] inline-block" />
                        <div>
                          <p className="font-semibold">{t("services.government")}</p>
                          <p className="text-[13px] text-[#8b8f92]">{t("services.governmentDesc")}</p>
                        </div>
                      </Link>
                    </li>
                    <li>
                      <Link to="/services/individuals" className="flex items-start gap-3">
                        <span className="mt-2 w-2 h-2 rounded-full bg-[#BBB184] inline-block" />
                        <div>
                          <p className="font-semibold">{t("services.individuals")}</p>
                          <p className="text-[13px] text-[#8b8f92]">{t("services.individualsDesc")}</p>
                        </div>
                      </Link>
                    </li>
                  </ul>

                  <hr className="my-5 border-black/10" />
                  <Link
                    to="/services"
                    className="block text-center w-full rounded-[14px] px-5 py-3 text-[15px] font-semibold
                               bg-gradient-to-r from-[#C6BC8A] to-[#A99155] text-white"
                  >
                    {t("services.viewAll")}
                  </Link>
                </div>
              </div>
            )}
          </li>

          <li><Link to="/why-us" className="hover:text-white/90">{t("nav.whyUs")}</Link></li>
          <li><Link to="/blog" className="hover:text-white/90">{t("nav.blog")}</Link></li>

          {/* Language (desktop) — opens on hover, no flicker */}
          <li
            className="relative"
            onMouseEnter={() => openWith(setLangOpen, langTimer)}
            onMouseLeave={() => closeWith(setLangOpen, langTimer)}
          >
            <div className="flex items-center gap-2 select-none cursor-pointer">
              <span className={langOpen ? "text-white/90" : ""}>{t("nav.language")}</span>
              <span className="rounded-full bg-white/15 px-2 py-[2px] text-[12px]">{current}</span>
              <span className={`text-white/80 transition-transform ${langOpen ? "rotate-180" : ""}`}>▾</span>
            </div>

            {langOpen && (
              <div
                role="menu"
                className="absolute left-1/2 -translate-x-1/2 mt-2
                           w-[170px] bg-white text-[#2a2a2a]
                           rounded-[16px] border border-black/5
                           shadow-[0_20px_60px_-12px_rgba(0,0,0,0.35)] p-2 z-50"
                onMouseEnter={() => openWith(setLangOpen, langTimer)}
                onMouseLeave={() => closeWith(setLangOpen, langTimer)}
              >
                <ul>
                  {LANGS.map((l) => (
                    <li
                      key={l.code}
                      role="menuitem"
                      onClick={() => changeLanguage(l.code)}
                      lang={l.lang}
                      dir={l.dir}
                      className="px-4 py-[10px] rounded-[10px] cursor-pointer
                                 hover:bg-black/5 text-[14.5px] leading-[1.2] text-left"
                    >
                      {l.label}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </li>
        </ul>

        {/* Contact (desktop) */}
        <div className="hidden md:block">
          <Link
            to="/contact"
            className="rounded-full px-5 py-2 text-base font-semibold
                       shadow-md border border-white/10
                       bg-gradient-to-r from-[#C6BC8A] to-[#A99155]"
          >
            <span className="mr-2">📞</span> {t("nav.contact")}
          </Link>
        </div>

        {/* Mobile: hamburger */}
        <button
          className="md:hidden flex-none inline-flex items-center justify-center w-10 h-10 rounded-xl
                     bg-white/10 hover:bg-white/15 active:scale-95 transition"
          onClick={() => setMobileOpen((s) => !s)}
          aria-label="Toggle menu"
        >
          <span className="sr-only">Menu</span>
          <div className="space-y-[5px]">
            <span className="block w-6 h-[2px] bg-white rounded"></span>
            <span className="block w-6 h-[2px] bg-white rounded"></span>
            <span className="block w-6 h-[2px] bg-white rounded"></span>
          </div>
        </button>
      </div>

      {/* Mobile sheet */}
      {mobileOpen && (
        <div className="md:hidden px-3 pb-3">
          <div className="rounded-2xl bg-white/95 text-[#2a2a2a] shadow-[0_28px_88px_-12px_rgba(0,0,0,0.35)] border border-black/5 overflow-hidden">
            <div className="p-3">
              <Link to="/" className="block py-3 text-[16px]" onClick={() => setMobileOpen(false)}>
                {t("nav.home")}
              </Link>
              <Link to="/about" className="block py-3 text-[16px]" onClick={() => setMobileOpen(false)}>
                {t("nav.about")}
              </Link>

              {/* Services (mobile accordion) */}
              <button
                className="w-full text-left py-3 text-[16px] flex items-center justify-between"
                onClick={() => setMobileSvcOpen((s) => !s)}
              >
                <span>{t("nav.services")}</span>
                <span className={`transition-transform ${mobileSvcOpen ? "rotate-180" : ""}`}>▾</span>
              </button>
              {mobileSvcOpen && (
                <div className="pl-2 pb-2">
                  <p className="text-[14px] text-[#8b8f92]">{t("services.subtitle")}</p>
                  <ul className="mt-3 space-y-3">
                    <li>
                      <Link to="/services/corporates" className="block" onClick={() => setMobileOpen(false)}>
                        <span className="inline-block w-2 h-2 rounded-full bg-[#BBB184] mr-2 align-middle" />
                        <span className="align-middle">{t("services.corporates")}</span>
                      </Link>
                      <p className="text-[13px] text-[#8b8f92] pl-4">{t("services.corporatesDesc")}</p>
                    </li>
                    <li>
                      <Link to="/services/government" className="block" onClick={() => setMobileOpen(false)}>
                        <span className="inline-block w-2 h-2 rounded-full bg-[#BBB184] mr-2 align-middle" />
                        <span className="align-middle">{t("services.government")}</span>
                      </Link>
                      <p className="text-[13px] text-[#8b8f92] pl-4">{t("services.governmentDesc")}</p>
                    </li>
                    <li>
                      <Link to="/services/individuals" className="block" onClick={() => setMobileOpen(false)}>
                        <span className="inline-block w-2 h-2 rounded-full bg-[#BBB184] mr-2 align-middle" />
                        <span className="align-middle">{t("services.individuals")}</span>
                      </Link>
                      <p className="text-[13px] text-[#8b8f92] pl-4">{t("services.individualsDesc")}</p>
                    </li>
                  </ul>
                  <Link
                    to="/services"
                    className="block text-center w-full rounded-[12px] mt-4 px-5 py-3 text-[15px] font-semibold
                               bg-gradient-to-r from-[#C6BC8A] to-[#A99155] text-white"
                    onClick={() => setMobileOpen(false)}
                  >
                    {t("services.viewAll")}
                  </Link>
                </div>
              )}

              <Link to="/why-us" className="block py-3 text-[16px]" onClick={() => setMobileOpen(false)}>
                {t("nav.whyUs")}
              </Link>
              <Link to="/blog" className="block py-3 text-[16px]" onClick={() => setMobileOpen(false)}>
                {t("nav.blog")}
              </Link>

              {/* Language (mobile accordion) */}
              <button
                className="w-full text-left py-3 text-[16px] flex items-center justify-between"
                onClick={() => setMobileLangOpen((s) => !s)}
              >
                <span>{t("nav.language")}</span>
                <span className={`transition-transform ${mobileLangOpen ? "rotate-180" : ""}`}>▾</span>
              </button>
              {mobileLangOpen && (
                <ul className="pl-2 pb-2">
                  {LANGS.map((l) => (
                    <li
                      key={l.code}
                      lang={l.lang}
                      dir={l.dir}
                      className="py-2"
                      onClick={() => {
                        changeLanguage(l.code);
                        setMobileOpen(false);
                      }}
                    >
                      {l.label}
                    </li>
                  ))}
                </ul>
              )}

              {/* Contact */}
              <Link
                to="/contact"
                className="mt-2 block text-center rounded-[12px] px-5 py-3 text-[15px] font-semibold
                           bg-gradient-to-r from-[#C6BC8A] to-[#A99155] text-white"
                onClick={() => setMobileOpen(false)}
              >
                <span className="mr-1">📞</span> {t("nav.contact")}
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

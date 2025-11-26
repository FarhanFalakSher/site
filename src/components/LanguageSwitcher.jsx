// src/components/LanguageSwitcher.jsx
import { useTranslation } from "react-i18next";

export default function LanguageSwitcher({
  compact = false, // if you want just the 2 items without a label
}) {
  const { i18n, t } = useTranslation();

  const setLang = (lng) => {
    i18n.changeLanguage(lng);
    // persist explicitly (the detector also caches)
    localStorage.setItem("i18nextLng", lng);
  };

  return (
    <div className="flex items-center gap-2">
      {!compact && (
        <span className="text-sm text-white/80">{t("nav.language")}:</span>
      )}
      <button
        onClick={() => setLang("fr")}
        className={`rounded-full px-3 py-1 text-sm ${
          i18n.resolvedLanguage === "fr"
            ? "bg-white/20 text-white"
            : "bg-white/10 text-white/80 hover:bg-white/20"
        }`}
      >
        {t("nav.fr")}
      </button>

      <button
        onClick={() => setLang("ar")}
        className={`rounded-full px-3 py-1 text-sm ${
          i18n.resolvedLanguage === "ar"
            ? "bg-white/20 text-white"
            : "bg-white/10 text-white/80 hover:bg-white/20"
        }`}
      >
        {t("nav.ar")}
      </button>
    </div>
  );
}

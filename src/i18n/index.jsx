// src/i18n.js
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

/**
 * You can move these into separate JSON files later:
 * src/locales/en/common.json etc.
 * For now it's inline so you can see and edit quickly.
 */
const resources = {
  en: {
    translation: {
      nav: {
        home: "Home",
        about: "About",
        services: "Services",
        whyUs: "Why Us",
        blog: "Blog",
        contact: "Contact",
        language: "Language",
        fr: "Français",
        ar: "العربية",
      },

      hero: {
        ready: "Ready to Discuss Your",
        legalMatters: "Legal Matters?",
        subtitle:
          "Our experienced legal team is here to provide you with comprehensive legal solutions. Schedule your consultation today and let us protect your interests.",
        callUs: "Call Us",
        emailUs: "Email Us",
        visitUs: "Visit Us",
        qatar: "Al Rayyan, Qatar",
      },

      contactForm: {
        contactForm: "CONTACT FORM",
        sectionTitle: "Contact Information",
        fullName: "Full Name *",
        phone: "Phone Number (Whatsapp) *",
        email: "Email Address *",
        serviceType: "Service Type",
        servicePlaceholder: "Select a service",
        message: "Message",
        messagePlaceholder: "Please describe your legal needs in detail...",
        sendRequest: "Send Request",

        officeAddress: "Office Address",
        phoneNumber: "Phone Number",
        emailAddress: "Email Address",
        businessHours: "Business Hour",
        sundayThursday: "Sunday - Thursday:",
        friday: "Friday:",
        saturday: "Saturday:",
        closed: "Closed",

        quickContact: "Quick Contact",
        callNow: "Call Now",
        sendEmail: "Send Email",
        whatsapp: "Whatsapp Chat",
      },

      cta: {
        needExpert: "Need Expert Legal Representation?",
      },
    },
  },

  fr: {
    translation: {
      nav: {
        home: "Accueil",
        about: "À propos",
        services: "Services",
        whyUs: "Pourquoi nous",
        blog: "Blog",
        contact: "Contact",
        language: "Langue",
        fr: "Français",
        ar: "العربية",
      },

      hero: {
        ready: "Prêt à discuter de vos",
        legalMatters: "affaires juridiques ?",
        subtitle:
          "Notre équipe juridique expérimentée fournit des solutions complètes. Planifiez votre consultation dès aujourd’hui et laissez-nous protéger vos intérêts.",
        callUs: "Appelez-nous",
        emailUs: "Envoyez un e-mail",
        visitUs: "Visitez-nous",
        qatar: "Al Rayyan, Qatar",
      },

      contactForm: {
        contactForm: "FORMULAIRE DE CONTACT",
        sectionTitle: "Informations de contact",
        fullName: "Nom complet *",
        phone: "Numéro de téléphone (WhatsApp) *",
        email: "Adresse e-mail *",
        serviceType: "Type de service",
        servicePlaceholder: "Choisir un service",
        message: "Message",
        messagePlaceholder:
          "Veuillez décrire vos besoins juridiques en détail...",
        sendRequest: "Envoyer la demande",

        officeAddress: "Adresse du bureau",
        phoneNumber: "Numéro de téléphone",
        emailAddress: "Adresse e-mail",
        businessHours: "Heures d'ouverture",
        sundayThursday: "Dimanche - Jeudi :",
        friday: "Vendredi :",
        saturday: "Samedi :",
        closed: "Fermé",

        quickContact: "Contact rapide",
        callNow: "Appeler maintenant",
        sendEmail: "Envoyer un e-mail",
        whatsapp: "Chat WhatsApp",
      },

      cta: {
        needExpert: "Besoin d’une représentation juridique experte ?",
      },
    },
  },

  ar: {
    translation: {
      nav: {
        home: "الرئيسية",
        about: "من نحن",
        services: "الخدمات",
        whyUs: "لماذا نحن",
        blog: "المدونة",
        contact: "اتصل بنا",
        language: "اللغة",
        fr: "Français",
        ar: "العربية",
      },

      hero: {
        ready: "هل أنتم مستعدون لمناقشة",
        legalMatters: "قضاياكم القانونية؟",
        subtitle:
          "فريقنا القانوني ذو الخبرة جاهز لتقديم حلول قانونية شاملة. احجز استشارتك اليوم ودعنا نحمي مصالحك.",
        callUs: "اتصل بنا",
        emailUs: "أرسل بريدًا",
        visitUs: "زورونا",
        qatar: "الريان، قطر",
      },

      contactForm: {
        contactForm: "نموذج الاتصال",
        sectionTitle: "معلومات التواصل",
        fullName: "الاسم الكامل *",
        phone: "رقم الهاتف (واتساب) *",
        email: "البريد الإلكتروني *",
        serviceType: "نوع الخدمة",
        servicePlaceholder: "اختر خدمة",
        message: "الرسالة",
        messagePlaceholder: "يرجى وصف احتياجاتك القانونية بالتفصيل...",
        sendRequest: "إرسال الطلب",

        officeAddress: "عنوان المكتب",
        phoneNumber: "رقم الهاتف",
        emailAddress: "البريد الإلكتروني",
        businessHours: "ساعات العمل",
        sundayThursday: "الأحد - الخميس:",
        friday: "الجمعة:",
        saturday: "السبت:",
        closed: "مغلق",

        quickContact: "تواصل سريع",
        callNow: "اتصل الآن",
        sendEmail: "أرسل بريدًا",
        whatsapp: "محادثة واتساب",
      },

      cta: {
        needExpert: "هل تحتاج إلى تمثيل قانوني خبير؟",
      },
    },
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",
    interpolation: { escapeValue: false },
    detection: {
      order: ["localStorage", "navigator", "htmlTag"],
      caches: ["localStorage"],
    },
  });

/**
 * Flip the document direction automatically when language changes.
 */
const setDir = (lng) => {
  const html = document.documentElement;
  if (lng === "ar") {
    html.setAttribute("dir", "rtl");
    html.setAttribute("lang", "ar");
  } else {
    html.setAttribute("dir", "ltr");
    html.setAttribute("lang", lng);
  }
};

// Run once at boot and every time language changes
setDir(i18n.language);
i18n.on("languageChanged", (lng) => setDir(lng));

export default i18n;

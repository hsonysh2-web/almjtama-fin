import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  ar: { translation: {
    headlines: "العناوين",
    readMore: "اقرأ المزيد"
  }},
  en: { translation: {
    headlines: "Headlines",
    readMore: "Read more"
  }}
};

i18n.use(initReactI18next).init({
  resources,
  lng: "ar",
  fallbackLng: "ar",
  interpolation: { escapeValue: false }
});

export default i18n;

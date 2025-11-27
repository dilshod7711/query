import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import enJson from "../public/language/en.json";
import uzJson from "../public/language/en.json";
import ruJson from "../public/language/ru.json";

const resources = {
  en: {
    translation: enJson,
  },
  uz: {
    translation: uzJson,
  },
  ru: {
    translation: ruJson,
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en",

  interpolation: {
    escapeValue: false,
  },
});

export default i18n;

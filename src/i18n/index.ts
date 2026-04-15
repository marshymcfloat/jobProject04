import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import no from "./locales/no.json";
import en from "./locales/en.json";

const STORAGE_KEY = "lang";
const supported = ["no", "en"] as const;
type Lang = (typeof supported)[number];

const stored = (typeof window !== "undefined"
  ? (localStorage.getItem(STORAGE_KEY) as Lang | null)
  : null);
const initial: Lang =
  stored && supported.includes(stored) ? stored : "no";

i18n.use(initReactI18next).init({
  resources: {
    no: { translation: no },
    en: { translation: en },
  },
  lng: initial,
  fallbackLng: "no",
  interpolation: { escapeValue: false },
  returnNull: false,
});

if (typeof window !== "undefined") {
  document.documentElement.lang = initial;
  i18n.on("languageChanged", (lng) => {
    localStorage.setItem(STORAGE_KEY, lng);
    document.documentElement.lang = lng;
  });
}

export default i18n;

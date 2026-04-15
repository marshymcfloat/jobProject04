import { useTranslation } from "react-i18next";

interface LanguageToggleProps {
  className?: string;
  size?: "sm" | "md";
}

/**
 * NO / EN flag toggle that matches the RAW MATTER brutalist language:
 * mono label between two flag SVGs, active lang in bone, inactive in bone/40.
 */
const LanguageToggle = ({ className = "", size = "sm" }: LanguageToggleProps) => {
  const { i18n } = useTranslation();
  const current = i18n.language.startsWith("en") ? "en" : "no";

  const setLang = (lng: "no" | "en") => {
    if (current === lng) return;
    i18n.changeLanguage(lng);
  };

  // 3:2 flag ratio — same dimensions for both flags so NO and EN align exactly
  const flagSize = size === "md" ? "w-9 h-6" : "w-[24px] h-[16px]";
  const textSize = size === "md" ? "text-xs" : "text-[11px]";

  return (
    <div
      className={`flex items-center gap-2 ${className}`}
      role="group"
      aria-label="Language"
    >
      <button
        type="button"
        onClick={() => setLang("no")}
        aria-pressed={current === "no"}
        data-cursor-label="Norsk"
        className={`flex items-center gap-1.5 group transition-opacity duration-300 ${
          current === "no" ? "opacity-100" : "opacity-55 hover:opacity-90"
        }`}
      >
        <img
          src="/flags/no.svg"
          alt="Norsk"
          className={`${flagSize} object-cover ring-1 ring-bone/30`}
          loading="lazy"
        />
        <span
          className={`mono ${textSize} uppercase tracking-widest2 transition-colors duration-300 ${
            current === "no" ? "text-bone" : "text-bone/45 group-hover:text-bone/80"
          }`}
        >
          NO
        </span>
      </button>

      <span className={`mono ${textSize} text-bone/25`}>/</span>

      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={current === "en"}
        data-cursor-label="English"
        className={`flex items-center gap-1.5 group transition-opacity duration-300 ${
          current === "en" ? "opacity-100" : "opacity-55 hover:opacity-90"
        }`}
      >
        <span
          className={`mono ${textSize} uppercase tracking-widest2 transition-colors duration-300 ${
            current === "en" ? "text-bone" : "text-bone/45 group-hover:text-bone/80"
          }`}
        >
          EN
        </span>
        <img
          src="/flags/en.svg"
          alt="English"
          className={`${flagSize} object-cover ring-1 ring-bone/30`}
          loading="lazy"
        />
      </button>
    </div>
  );
};

export default LanguageToggle;

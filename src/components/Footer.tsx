import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollToSection } from "@/hooks/useLenis";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const { t } = useTranslation();
  const footerRef = useRef<HTMLElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordRef.current,
        { xPercent: 10 },
        {
          xPercent: -10,
          ease: "none",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top bottom",
            end: "bottom bottom",
            scrub: 1,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const navLinks = [
    { labelKey: "footer.links.work", id: "tjenester" },
    { labelKey: "footer.links.craft", id: "om-oss" },
    { labelKey: "footer.links.area", id: "omrade" },
    { labelKey: "footer.links.contact", id: "kontakt" },
  ];

  return (
    <footer
      ref={footerRef}
      className="relative bg-char text-bone grain border-t border-bone/15 overflow-hidden"
    >
      <div className="max-w-[1540px] mx-auto px-6 md:px-10 lg:px-14 pt-20 md:pt-28 pb-16">
        <div className="grid grid-cols-12 gap-6 md:gap-10">
          <div className="col-span-12 md:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <img
                src="/favicon.png"
                alt="TF"
                className="w-10 h-10 object-contain invert"
                loading="lazy"
              />
              <span className="mono-label text-bone/60">{t("footer.brand")}</span>
            </div>
            <p className="text-bone/60 text-base max-w-xs leading-relaxed font-medium">
              {t("footer.tagline")}
            </p>
          </div>
          <div className="col-span-6 md:col-span-2">
            <div className="mono-label text-rust mb-4">{t("footer.visitLabel")}</div>
            <p className="mono-small text-bone/70 leading-loose">
              {t("footer.addr1")}<br />
              {t("footer.addr2")}<br />
              {t("footer.country")}
            </p>
          </div>
          <div className="col-span-6 md:col-span-2">
            <div className="mono-label text-rust mb-4">{t("footer.callLabel")}</div>
            <a
              href="tel:+4792042691"
              className="mono-small text-bone hover:text-rust transition-colors duration-300 block"
            >
              920 42 691
            </a>
            <span className="mono-small text-bone/40 block mt-1">{t("footer.hours")}</span>
          </div>
          <div className="col-span-12 md:col-span-4">
            <div className="mono-label text-rust mb-4">{t("footer.navLabel")}</div>
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="mono-small text-bone/70 hover:text-bone text-left uppercase tracking-widest2 transition-colors duration-300"
                >
                  → {t(item.labelKey)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* MASSIVE sliding wordmark */}
      <div className="relative border-t border-bone/15 overflow-hidden">
        <div
          ref={wordRef}
          className="display will-transform text-bone/95 leading-none select-none pointer-events-none flex whitespace-nowrap"
          style={{
            fontSize: "clamp(5rem, 22vw, 22rem)",
            letterSpacing: "-0.055em",
            fontVariationSettings: '"wdth" 110, "opsz" 96',
          }}
        >
          <span className="shrink-0 pr-16">FJELLHEIM</span>
          <span className="shrink-0 pr-16 text-rust">✦</span>
          <span className="shrink-0 pr-16">TØMRER</span>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="border-t border-bone/15 py-6 px-6 md:px-10 lg:px-14">
        <div className="max-w-[1540px] mx-auto flex flex-col md:flex-row items-center md:justify-between justify-center gap-3 mono-small text-bone/40 text-center md:text-left">
          <span>{t("footer.rights", { year: new Date().getFullYear() })}</span>
          <span>{t("footer.estMjondalen")}</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d153584.47074218676!2d9.8790436!3d59.7522799!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4641215ca498e2d5%3A0x413ff23f74a84970!2sPapyrusveien%2026%2C%203050%20Mj%C3%B8ndalen%2C%20Norway!5e1!3m2!1sen!2sph!4v1776239622238!5m2!1sen!2sph";

const MAP_EXTERNAL =
  "https://www.google.com/maps/place/Papyrusveien+26,+3050+Mj%C3%B8ndalen,+Norway/";

const MapSection = () => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      // Section head + CTA fade up
      gsap.from("[data-map-reveal]", {
        opacity: 0,
        y: 40,
        duration: 1.0,
        stagger: 0.08,
        ease: "expo.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });

      // Map frame clip-path reveal top→bottom
      gsap.fromTo(
        frameRef.current,
        { clipPath: "inset(0 0 100% 0)" },
        {
          clipPath: "inset(0 0 0% 0)",
          duration: 1.4,
          ease: "expo.out",
          scrollTrigger: { trigger: frameRef.current, start: "top 80%" },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="lokasjon"
      className="relative bg-char text-bone grain border-t border-bone/15 overflow-hidden"
    >
      <div className="max-w-[1540px] mx-auto px-6 md:px-10 lg:px-14 pt-20 md:pt-32 pb-20 md:pb-32">
        {/* Section head */}
        <div className="grid grid-cols-12 gap-4 mb-12 md:mb-20">
          <div className="col-span-12 md:col-span-3">
            <div className="mono-label text-rust mb-4" data-map-reveal>
              {t("map.sectionLabel")}
            </div>
            <div
              className="mono-small text-bone/50 hidden md:block"
              data-map-reveal
            >
              {t("map.subLabel")}
            </div>
          </div>
          <div className="col-span-12 md:col-span-9">
            <h2
              className="display text-bone text-balance"
              style={{
                fontSize: "clamp(1.85rem, 6vw, 6rem)",
                letterSpacing: "-0.045em",
                lineHeight: 0.92,
              }}
              data-map-reveal
            >
              {t("map.headingLine1")}
              <br />
              <span className="text-tannin">{t("map.headingLine2")}</span>
            </h2>
          </div>
        </div>

        {/* Map frame — relative wrapper with corner brackets + floating meta labels */}
        <div
          ref={frameRef}
          className="relative aspect-[16/11] sm:aspect-[16/10] md:aspect-[21/9] w-full group will-transform"
        >
          {/* Corner frame brackets */}
          <div className="absolute top-0 left-0 w-8 h-8 md:w-10 md:h-10 border-t-2 border-l-2 border-bone/45 z-10 pointer-events-none" />
          <div className="absolute top-0 right-0 w-8 h-8 md:w-10 md:h-10 border-t-2 border-r-2 border-bone/45 z-10 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-8 h-8 md:w-10 md:h-10 border-b-2 border-l-2 border-bone/45 z-10 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-8 h-8 md:w-10 md:h-10 border-b-2 border-r-2 border-bone/45 z-10 pointer-events-none" />

          {/* Top meta — floating over the map */}

          <div className="absolute top-4 right-4 md:top-5 md:right-5 z-10 mono-small text-bone/65 pointer-events-none bg-char/70 backdrop-blur-sm px-2.5 py-1">
            {t("map.coords")}
          </div>

          {/* Bottom meta — workshop pin label */}
          <div className="absolute bottom-4 left-4 md:bottom-5 md:left-5 z-10 mono-label text-bone pointer-events-none bg-char/80 backdrop-blur-sm border-l-2 border-rust px-3 py-2">
            {t("map.workshopPin")}
          </div>

          {/* Iframe — grayscale filter matches RAW MATTER palette, hover reveals full color */}
          <iframe
            src={MAP_SRC}
            className="absolute inset-0 w-full h-full border-0 transition-[filter] duration-700 ease-out"
            style={{
              filter:
                "grayscale(100%) contrast(1.15) brightness(0.85) saturate(0.8)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLIFrameElement).style.filter =
                "grayscale(0%) contrast(1) brightness(1) saturate(1)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLIFrameElement).style.filter =
                "grayscale(100%) contrast(1.15) brightness(0.85) saturate(0.8)";
            }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            title={t("map.workshopPin")}
          />
        </div>

        {/* Bottom CTA strip */}
        <div
          className="mt-10 md:mt-14 pt-8 border-t border-bone/20 flex flex-col md:flex-row items-center justify-between gap-5 md:gap-6"
          data-map-reveal
        >
          <div className="flex items-center gap-3 mono-label text-bone/55">
            <span className="w-6 h-px bg-bone/35 hidden md:inline-block" />
            <span className="w-2 h-2 bg-rust md:hidden" />
            <span>{t("map.driveHere")}</span>
            <span className="text-bone/35 hidden md:inline">·</span>
            <span className="text-bone/55 hidden md:inline">
              PAPYRUSVEIEN 26 / 3050 MJØNDALEN
            </span>
          </div>
          <a
            href={MAP_EXTERNAL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-raw justify-center w-full md:w-auto"
            data-cursor-label={t("common.open")}
          >
            <span>{t("map.openExternal")}</span>
            <span className="arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default MapSection;

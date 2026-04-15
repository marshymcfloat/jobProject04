import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import charredTimber from "@/assets/charred-timber.jpg";
import grainPortrait from "@/assets/grain-portrait.jpg";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const titleRowARef = useRef<HTMLDivElement>(null);
  const titleRowBRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const tickerRef = useRef<HTMLDivElement>(null);

  const tickerItems = [
    t("hero.ticker.brand"),
    t("hero.ticker.est"),
    t("hero.ticker.location"),
    t("hero.ticker.org"),
    t("hero.ticker.coords"),
    t("hero.ticker.tel"),
  ];

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (reduced) return;

      gsap.set([titleRowARef.current, titleRowBRef.current], { yPercent: 100 });
      gsap.set(".hero-meta-line", { opacity: 0, y: 20 });
      gsap.set(tickerRef.current, { opacity: 0 });

      const tl = gsap.timeline({ delay: 2.5 });

      tl.fromTo(
        imageRef.current,
        { clipPath: "inset(0 0 100% 0)" },
        { clipPath: "inset(0 0 0% 0)", duration: 1.6, ease: "expo.out" }
      );

      tl.to(titleRowARef.current, { yPercent: 0, duration: 1.4, ease: "expo.out" }, "-=1.2");
      tl.to(titleRowBRef.current, { yPercent: 0, duration: 1.4, ease: "expo.out" }, "-=1.25");

      tl.to(
        ".hero-meta-line",
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: "power3.out" },
        "-=1.0"
      );

      tl.to(tickerRef.current, { opacity: 1, duration: 0.8 }, "-=0.6");

      gsap.to(imageRef.current, {
        yPercent: -18,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.fromTo(
        [titleRowARef.current, titleRowBRef.current],
        { yPercent: 0, opacity: 1 },
        {
          yPercent: -40,
          opacity: 0,
          ease: "none",
          immediateRender: false,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "70% top",
            scrub: 1,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hjem"
      className="relative vh-screen w-full overflow-hidden bg-char grain"
      style={
        {
          ["--wood-img" as string]: `url(${grainPortrait})`,
        } as React.CSSProperties
      }
    >
      {/* Full-bleed charred-timber image */}
      <div
        ref={imageRef}
        className="absolute inset-0 z-0 will-transform"
        aria-hidden="true"
      >
        <img
          src={charredTimber}
          alt=""
          className="h-full w-full object-cover"
          width={1920}
          height={1280}
          fetchpriority="high"
        />
        <div className="absolute inset-0 bg-char/65" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 40%, transparent 0%, hsl(var(--char) / 0.55) 70%, hsl(var(--char)) 100%)",
          }}
        />
      </div>

      {/* Meta labels — top corners */}
      <div
        ref={metaRef}
        className="absolute top-24 md:top-28 left-0 right-0 z-20 px-6 md:px-10 lg:px-14 flex items-start justify-between"
      >
        <div className="hero-meta-line mono-small text-bone/60 flex flex-col gap-1">
          <span className="text-[10px] md:text-xs">{t("hero.coords")}</span>
          <span className="text-bone/40 hidden md:inline">{t("hero.mjondalenNorge")}</span>
        </div>
        <div className="hero-meta-line mono-small text-bone/60 hidden md:flex flex-col items-end gap-1">
          <span>{t("hero.established")}</span>
          <span className="text-bone/40">{t("hero.year")}</span>
        </div>
      </div>

      {/* MASSIVE title block — center */}
      <div className="absolute inset-0 z-10 flex flex-col justify-center px-4 md:px-8">
        <div className="overflow-hidden">
          <div
            ref={titleRowARef}
            className="display text-wood will-transform leading-none tracking-tightest text-center"
            style={{
              fontSize: "clamp(3.75rem, 22vw, 22rem)",
              letterSpacing: "-0.055em",
              fontVariationSettings: '"wdth" 110, "opsz" 96',
            }}
          >
            TØMRER
          </div>
        </div>
        <div className="overflow-hidden -mt-[0.12em]">
          <div
            ref={titleRowBRef}
            className="display-light text-bone will-transform leading-none text-center"
            style={{
              fontSize: "clamp(2.6rem, 15.5vw, 15.5rem)",
              letterSpacing: "-0.05em",
              fontVariationSettings: '"wdth" 90, "opsz" 96',
              fontWeight: 300,
            }}
          >
            FJELLHEIM
          </div>
        </div>
      </div>

      {/* Side label — right */}
      <div className="hidden lg:flex absolute top-1/2 right-6 -translate-y-1/2 z-20 flex-col items-center gap-4 hero-meta-line">
        <span className="w-px h-16 bg-bone/30" />
        <span className="mono-small text-bone/60 [writing-mode:vertical-rl] tracking-widest2">
          {t("hero.sideLabel")}
        </span>
        <span className="w-px h-16 bg-bone/30" />
      </div>

      {/* Bottom row — MOBILE */}
      <div className="md:hidden absolute bottom-16 left-0 right-0 z-20 px-6 flex flex-col items-center gap-5">
        <div className="hero-meta-line flex items-center gap-3 mono-label text-bone/55">
          <span className="w-6 h-px bg-bone/35" />
          <span>{t("hero.mobileEst")}</span>
          <span className="w-6 h-px bg-bone/35" />
        </div>
        <div className="hero-meta-line">
          <a href="tel:+4792042691" className="btn-raw" data-cursor-label={t("common.call")}>
            <span>{t("hero.callWorkshop")}</span>
            <span className="arrow">→</span>
          </a>
        </div>
      </div>

      {/* Bottom row — DESKTOP */}
      <div className="hidden md:flex absolute bottom-28 left-0 right-0 z-20 px-6 md:px-10 lg:px-14 flex-row items-end justify-between gap-6">
        <div className="hero-meta-line max-w-sm">
          <div className="mono-label text-bone/60 mb-3">{t("hero.manifestLabel")}</div>
          <p className="text-bone/80 text-base leading-relaxed font-medium">
            {t("hero.manifestBody")}
          </p>
        </div>
        <div className="hero-meta-line flex items-center gap-4">
          <a href="tel:+4792042691" className="btn-raw" data-cursor-label={t("common.call")}>
            <span>{t("hero.callWorkshop")}</span>
            <span className="arrow">→</span>
          </a>
        </div>
      </div>

      {/* Running ticker bar — bottom */}
      <div
        ref={tickerRef}
        className="absolute bottom-0 left-0 right-0 z-20 border-t border-bone/15 bg-char/70 backdrop-blur-[2px] py-3 overflow-hidden"
      >
        <div
          className="ticker-track mono-small text-bone/80"
          style={{ ["--ticker-dur" as string]: "22s" }}
        >
          {[...Array(2)].map((_, dupeIdx) => (
            <div key={dupeIdx} className="flex shrink-0">
              {tickerItems.map((item, i) => (
                <span key={`${dupeIdx}-${i}`} className="flex items-center shrink-0">
                  <span className="px-8 uppercase tracking-widest2">{item}</span>
                  <span className="text-rust">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;

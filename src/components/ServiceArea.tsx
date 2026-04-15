import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import logStack from "@/assets/log-stack.jpg";
import { scrollToSection } from "@/hooks/useLenis";

gsap.registerPlugin(ScrollTrigger);

const placeIds = ["mjondalen", "drammen", "buskerud"] as const;

const ServiceArea = () => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".place-row", {
        opacity: 0,
        y: 80,
        duration: 1.0,
        stagger: 0.15,
        ease: "expo.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
      });
      gsap.from("[data-area-head]", {
        opacity: 0,
        y: 30,
        stagger: 0.08,
        duration: 0.8,
        ease: "expo.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });

      gsap.to(imgRef.current, {
        yPercent: -12,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const places = placeIds.map((id) => ({
    id,
    name: t(`area.places.${id}.name`),
    note: t(`area.places.${id}.note`),
    dist: t(`area.places.${id}.dist`),
  }));

  return (
    <section
      ref={sectionRef}
      id="omrade"
      className="relative bg-char text-bone grain overflow-hidden py-32 md:py-48"
    >
      {/* Background: log stack */}
      <div ref={imgRef} className="absolute inset-0 z-0 will-transform" aria-hidden="true">
        <img src={logStack} alt="" className="w-full h-full object-cover opacity-60" loading="lazy" />
        <div className="absolute inset-0 bg-char/92" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, hsl(var(--char)) 0%, hsl(var(--char) / 0.85) 18%, hsl(var(--char) / 0.55) 50%, hsl(var(--char) / 0.85) 82%, hsl(var(--char)) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, hsl(var(--char) / 0.65) 0%, transparent 25%, transparent 55%, hsl(var(--char) / 0.9) 80%, hsl(var(--char)) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1540px] mx-auto px-6 md:px-10 lg:px-14">
        {/* Section head */}
        <div className="grid grid-cols-12 gap-4 mb-16 md:mb-32">
          <div className="col-span-12 md:col-span-3">
            <div className="mono-label text-rust mb-4" data-area-head>
              {t("area.sectionLabel")}
            </div>
            <div className="mono-small text-bone/50 hidden md:block" data-area-head>
              {t("area.subLabel")}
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
              data-area-head
            >
              {t("area.headingLine1")}<br />
              <span className="text-tannin">{t("area.headingLine2")}</span>
            </h2>
          </div>
        </div>

        {/* MOBILE place rows */}
        <div className="md:hidden space-y-8 will-transform">
          {places.map((p, i) => (
            <div
              key={p.id}
              className="place-row border-b border-bone/15 pb-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3 mono-small text-bone/55">
                  <span className="w-2 h-2 bg-rust" />
                  <span>0{i + 1} / 03</span>
                </div>
                <span className="mono-label text-tannin">{p.dist}</span>
              </div>
              <div className="overflow-hidden">
                <h3
                  className="display text-bone leading-[0.88] whitespace-nowrap"
                  style={{
                    fontSize: "clamp(2.75rem, 14vw, 5.5rem)",
                    letterSpacing: "-0.06em",
                    fontVariationSettings: '"wdth" 85, "opsz" 96',
                  }}
                >
                  {p.name}
                </h3>
              </div>
              <div className="mono-label text-bone/70 mt-3">— {p.note}</div>
            </div>
          ))}
        </div>

        {/* DESKTOP place rows */}
        <div className="hidden md:block space-y-8 will-transform">
          {places.map((p, i) => (
            <div
              key={p.id}
              className="place-row grid grid-cols-12 gap-4 items-baseline border-b border-bone/15 pb-10 group"
            >
              <div className="col-span-1 mono-small text-bone/60 pt-6">0{i + 1}</div>
              <div className="col-span-7 overflow-hidden">
                <h3
                  className="display text-bone leading-[0.85] group-hover:text-rust transition-colors duration-700 whitespace-nowrap"
                  style={{
                    fontSize: "clamp(2.25rem, 9vw, 9rem)",
                    letterSpacing: "-0.06em",
                    fontVariationSettings: '"wdth" 85, "opsz" 96',
                  }}
                >
                  {p.name}
                </h3>
              </div>
              <div className="col-span-3 col-start-9 mono-label text-bone/85 pt-6">
                — {p.note}
              </div>
              <div className="col-span-1 col-start-12 mono-label text-tannin text-right pt-6">
                {p.dist}
              </div>
            </div>
          ))}
        </div>

        {/* Editorial bottom */}
        <div className="mt-20 md:mt-36 grid grid-cols-12 gap-8 md:gap-12 items-start">
          <div className="col-span-12 md:col-span-5">
            <div className="mono-label text-rust mb-4 md:mb-6" data-area-reveal>
              {t("area.rangeLabel")}
            </div>

            <div
              className="display text-bone leading-none mb-3"
              style={{
                fontSize: "clamp(3rem, 8.5vw, 8.5rem)",
                letterSpacing: "-0.05em",
                fontVariationSettings: '"wdth" 85, "opsz" 96',
              }}
              data-area-reveal
            >
              {t("area.rangeValue")}
            </div>
            <div
              className="mono-small text-bone/60 uppercase tracking-widest2 mb-8 md:mb-10"
              data-area-reveal
            >
              {t("area.rangeSub")}
            </div>

            <div
              className="border-l-2 border-rust pl-5 md:pl-6 py-2 mb-8 md:mb-10"
              data-area-reveal
            >
              <div className="mono-label text-rust mb-3">{t("area.whyLabel")}</div>
              <p className="text-bone/95 text-sm md:text-lg leading-relaxed font-medium">
                {t("area.whyBody1")}
                <span className="text-tannin">{t("area.whyBody2")}</span>
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 md:gap-4 border-t border-bone/20 pt-6">
              {[
                { label: t("area.stats.travelLabel"), value: t("area.stats.travelValue") },
                { label: t("area.stats.responseLabel"), value: t("area.stats.responseValue") },
                { label: t("area.stats.estLabel"), value: t("area.stats.estValue") },
              ].map((s) => (
                <div key={s.label}>
                  <div className="mono-label text-bone/50 mb-2 text-[9px] md:text-xs">
                    — {s.label}
                  </div>
                  <div
                    className="display text-bone"
                    style={{
                      fontSize: "clamp(1.25rem, 2.3vw, 2.1rem)",
                      letterSpacing: "-0.03em",
                      fontVariationSettings: '"wdth" 95, "opsz" 60',
                    }}
                  >
                    {s.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Radar */}
          <div className="hidden md:block col-span-6 col-start-7 relative">
            <div className="relative aspect-square max-w-[560px] mx-auto" data-area-reveal>
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-bone/30" />
                <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-bone/30" />
                <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-bone/30" />
                <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-bone/30" />
              </div>

              <div className="absolute -top-8 left-0 right-0 flex items-center justify-between mono-small text-bone/60">
                <span>[ {t("area.radar.figLabel")} ]</span>
                <span>{t("area.radar.coords")}</span>
              </div>
              <div className="absolute -bottom-8 left-0 right-0 flex items-center justify-between mono-small text-bone/40">
                <span>{t("area.radar.workshopLabel")}</span>
                <span>{t("area.radar.scale")}</span>
              </div>

              <svg
                viewBox="-220 -220 440 440"
                className="w-full h-full"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.8"
                strokeLinecap="round"
              >
                <g stroke="hsl(var(--bone) / 0.3)" strokeWidth="0.8">
                  <line x1="-210" y1="-210" x2="-180" y2="-210" />
                  <line x1="-210" y1="-210" x2="-210" y2="-180" />
                  <line x1="210" y1="-210" x2="180" y2="-210" />
                  <line x1="210" y1="-210" x2="210" y2="-180" />
                  <line x1="-210" y1="210" x2="-180" y2="210" />
                  <line x1="-210" y1="210" x2="-210" y2="180" />
                  <line x1="210" y1="210" x2="180" y2="210" />
                  <line x1="210" y1="210" x2="210" y2="180" />
                </g>

                <g stroke="hsl(var(--bone) / 0.15)" strokeWidth="0.4">
                  <line x1="-200" y1="0" x2="200" y2="0" />
                  <line x1="0" y1="-200" x2="0" y2="200" />
                </g>

                <g stroke="hsl(var(--bone) / 0.22)" strokeWidth="0.5" strokeDasharray="2 3">
                  <circle cx="0" cy="0" r="45" />
                  <circle cx="0" cy="0" r="90" />
                  <circle cx="0" cy="0" r="135" />
                  <circle cx="0" cy="0" r="180" />
                </g>

                <g
                  fill="hsl(var(--bone) / 0.5)"
                  style={{ fontSize: "10px", fontFamily: "'Space Mono', monospace" }}
                >
                  <text x="48" y="-4">05</text>
                  <text x="93" y="-4">10</text>
                  <text x="138" y="-4">15</text>
                  <text x="183" y="-4">20 KM</text>
                </g>

                <g
                  fill="hsl(var(--bone) / 0.55)"
                  style={{ fontSize: "11px", fontFamily: "'Space Mono', monospace" }}
                >
                  <text x="-4" y="-202" textAnchor="middle">N</text>
                  <text x="-4" y="213" textAnchor="middle">S</text>
                  <text x="207" y="4">Ø</text>
                  <text x="-214" y="4">V</text>
                </g>

                {/* BUSKERUD */}
                <g>
                  <line
                    x1="-170"
                    y1="-130"
                    x2="-128"
                    y2="-128"
                    stroke="hsl(var(--bone) / 0.35)"
                    strokeWidth="0.4"
                    strokeDasharray="2 2"
                  />
                  <text
                    x="-195"
                    y="-150"
                    fill="hsl(var(--bone) / 0.7)"
                    style={{ fontSize: "10px", fontFamily: "'Space Mono', monospace", letterSpacing: "0.14em" }}
                  >
                    {t("area.radar.buskerud")}
                  </text>
                  <text
                    x="-195"
                    y="-135"
                    fill="hsl(var(--bone) / 0.45)"
                    style={{ fontSize: "9px", fontFamily: "'Space Mono', monospace", letterSpacing: "0.14em" }}
                  >
                    {t("area.radar.buskerudZone")}
                  </text>
                </g>

                {/* Drammen pin */}
                <g>
                  <line
                    x1="0"
                    y1="0"
                    x2="82"
                    y2="28"
                    stroke="hsl(var(--rust))"
                    strokeWidth="0.8"
                  />
                  <circle cx="82" cy="28" r="5" fill="hsl(var(--char))" stroke="hsl(var(--rust))" strokeWidth="1.5" />
                  <circle cx="82" cy="28" r="2" fill="hsl(var(--rust))" />
                  <line
                    x1="82"
                    y1="22"
                    x2="82"
                    y2="-14"
                    stroke="hsl(var(--bone) / 0.5)"
                    strokeWidth="0.4"
                    strokeDasharray="2 2"
                  />
                  <text
                    x="82"
                    y="-22"
                    textAnchor="middle"
                    fill="hsl(var(--bone))"
                    style={{ fontSize: "11px", fontFamily: "'Space Mono', monospace", letterSpacing: "0.12em" }}
                  >
                    {t("area.radar.drammen")}
                  </text>
                  <text
                    x="82"
                    y="-34"
                    textAnchor="middle"
                    fill="hsl(var(--rust))"
                    style={{ fontSize: "9px", fontFamily: "'Space Mono', monospace", letterSpacing: "0.14em" }}
                  >
                    {t("area.radar.drammenDist")}
                  </text>
                </g>

                {/* Mjøndalen */}
                <g>
                  <rect
                    x="-5"
                    y="-5"
                    width="10"
                    height="10"
                    fill="hsl(var(--rust))"
                  />
                  <circle cx="0" cy="0" r="14" stroke="hsl(var(--rust))" strokeWidth="1" strokeDasharray="1 2" />
                  <line
                    x1="-10"
                    y1="10"
                    x2="-90"
                    y2="80"
                    stroke="hsl(var(--bone) / 0.5)"
                    strokeWidth="0.4"
                  />
                  <text
                    x="-175"
                    y="94"
                    fill="hsl(var(--bone))"
                    style={{ fontSize: "11px", fontFamily: "'Space Mono', monospace", letterSpacing: "0.12em" }}
                  >
                    {t("area.radar.mjondalen")}
                  </text>
                  <text
                    x="-175"
                    y="108"
                    fill="hsl(var(--rust))"
                    style={{ fontSize: "9px", fontFamily: "'Space Mono', monospace", letterSpacing: "0.14em" }}
                  >
                    {t("area.radar.workshopId")}
                  </text>
                </g>
              </svg>
            </div>
          </div>
        </div>

        {/* Bottom CTA strip */}
        <div className="mt-20 md:mt-36 border-t border-bone/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="hidden md:flex mono-small text-bone/50 uppercase tracking-widest2 items-center gap-6 flex-wrap">
            <span>{t("area.openHours")}</span>
            <span className="text-rust">✦</span>
            <span>{t("area.inspection")}</span>
            <span className="text-rust">✦</span>
            <span>{t("area.placesSlug")}</span>
          </div>
          <div className="md:hidden mono-label text-bone/55 flex items-center gap-3">
            <span className="w-6 h-px bg-bone/35" />
            <span>{t("area.openShort")}</span>
            <span className="w-6 h-px bg-bone/35" />
          </div>
          <button
            type="button"
            onClick={() => scrollToSection("kontakt")}
            className="btn-raw justify-center w-full md:w-auto"
            data-cursor-label={t("common.contact")}
          >
            <span>{t("area.bookInspection")}</span>
            <span className="arrow">→</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ServiceArea;

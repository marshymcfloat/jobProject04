import { useLayoutEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import endGrain from "@/assets/end-grain.jpg";
import logStack from "@/assets/log-stack.jpg";
import timberDome from "@/assets/timber-dome.jpg";
import woodMacro from "@/assets/wood-macro.jpg";
import workbench from "@/assets/workbench-plane.jpg";
import grainPortrait from "@/assets/grain-portrait.jpg";
import { scrollToY } from "@/hooks/useLenis";

gsap.registerPlugin(ScrollTrigger);

// Translation-neutral service metadata — numbers, ids, and images only.
// All text fields (title, cleanTitle, tag, body, lines) are read from i18n
// via `services.items.<id>` keys at render time.
export const services = [
  { num: "01", id: "tomrerarbeid", image: endGrain },
  { num: "02", id: "nybygg", image: logStack },
  { num: "03", id: "rehabilitering", image: timberDome },
  { num: "04", id: "doerer-vinduer", image: grainPortrait },
  { num: "05", id: "isolasjon-kledning", image: woodMacro },
  { num: "06", id: "vedlikehold", image: workbench },
] as const;

/**
 * Scroll directly to a service card by its index or num.
 */
export function scrollToService(target: string | number) {
  const pinEl = document.querySelector<HTMLElement>("[data-services-pin]");
  if (!pinEl) return;
  const st = ScrollTrigger.getAll().find((t) => t.pin === pinEl);
  if (!st) return;

  const idx =
    typeof target === "number"
      ? target
      : services.findIndex(
          (s) => `tjeneste-${s.num}` === target || s.num === target
        );
  if (idx < 0 || idx >= services.length) return;

  const n = services.length;
  const progress = n > 1 ? idx / (n - 1) : 0;
  const distance = st.end - st.start;
  const targetY = st.start + progress * distance;

  scrollToY(targetY, 1.8);
}

const Services = () => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const pin = pinRef.current;
      if (!track || !pin) return;

      const calcDistance = () => track.scrollWidth - window.innerWidth;

      const tween = gsap.to(track, {
        x: () => -calcDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          start: "top top",
          end: () => `+=${calcDistance()}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Parallax images within each card — slight zoom with scroll
      gsap.utils.toArray<HTMLElement>(".svc-img").forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.1 },
          {
            scale: 1.0,
            ease: "none",
            scrollTrigger: {
              trigger: img,
              containerAnimation: tween,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="tjenester"
      className="relative bg-char text-bone grain"
    >
      {/* Section intro — stacked above the horizontal pin */}
      <div className="px-6 md:px-10 lg:px-14 pt-32 md:pt-48 pb-16 md:pb-24 max-w-[1540px] mx-auto grid grid-cols-12 gap-4">
        <div className="col-span-12 md:col-span-3">
          <div className="mono-label text-rust mb-4">{t("services.sectionLabel")}</div>
          <div className="mono-small text-bone/50">{t("services.subLabel")}</div>
        </div>
        <div className="col-span-12 md:col-span-9">
          <h2
            className="display text-bone text-balance"
            style={{
              fontSize: "clamp(2.5rem, 7vw, 7rem)",
              letterSpacing: "-0.045em",
              lineHeight: 0.9,
            }}
          >
            {t("services.headingLine1")}<br />
            <span className="text-tannin">{t("services.headingLine2")}</span>
          </h2>
        </div>
      </div>

      {/* Horizontal pinned scroll */}
      <div ref={pinRef} data-services-pin className="h-scroll-wrap vh-screen">
        <div
          ref={trackRef}
          className="flex h-full will-transform"
          style={{ width: "max-content" }}
        >
          {services.map((s) => {
            const title = t(`services.items.${s.id}.title`);
            const tag = t(`services.items.${s.id}.tag`);
            const body = t(`services.items.${s.id}.body`);
            const lines = t(`services.items.${s.id}.lines`, {
              returnObjects: true,
            }) as string[];

            return (
              <article
                key={s.num}
                id={`tjeneste-${s.num}`}
                className="svc-card relative flex-shrink-0 w-screen h-full flex items-stretch"
              >
                {/* ═════════ MOBILE LAYOUT ═════════ */}
                <div className="md:hidden relative w-full h-full overflow-hidden">
                  <img
                    src={s.image}
                    alt=""
                    className="svc-img absolute inset-0 w-full h-full object-cover will-transform"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-char/45" />
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(180deg, hsl(var(--char) / 0.85) 0%, transparent 22%, transparent 45%, hsl(var(--char) / 0.92) 100%)",
                    }}
                  />

                  {/* TOP bar — pagination + tag */}
                  <div className="absolute top-6 left-0 right-0 px-6 flex items-start justify-between">
                    <div className="mono-label text-rust flex items-center gap-2">
                      <span className="w-2 h-2 bg-rust" />
                      <span>{tag}</span>
                    </div>
                    <div className="mono-small text-bone/60">{s.num} / 06</div>
                  </div>

                  {/* MASSIVE number top-left */}
                  <div
                    className="absolute top-20 left-5 display text-bone/90 leading-none select-none"
                    style={{
                      fontSize: "44vw",
                      fontVariationSettings: '"wdth" 80, "opsz" 96',
                      letterSpacing: "-0.05em",
                    }}
                  >
                    {s.num}
                  </div>

                  {/* BOTTOM — title + one-line tagline */}
                  <div className="absolute bottom-0 left-0 right-0 px-6 pb-10 pt-16">
                    <div className="mono-label text-rust mb-3">— {tag}</div>
                    <h3
                      className="display text-bone text-balance hyphens-manual"
                      style={{
                        fontSize: "clamp(2rem, 9vw, 3.5rem)",
                        letterSpacing: "-0.045em",
                        lineHeight: 0.9,
                        fontVariationSettings: '"wdth" 100, "opsz" 96',
                      }}
                    >
                      {title}
                    </h3>
                    <p className="mt-4 text-bone/75 text-sm leading-relaxed font-medium line-clamp-2 max-w-[26rem]">
                      {body}
                    </p>
                  </div>
                </div>

                {/* ═════════ DESKTOP LAYOUT ═════════ */}
                <div className="hidden md:grid grid-cols-12 gap-0 w-full h-full">
                  <div className="col-span-5 flex flex-col justify-between px-10 lg:px-14 py-16 bg-char relative z-10">
                    <div>
                      <div className="flex items-start justify-between mb-12">
                        <div className="stamp-num text-bone/12 select-none" style={{ fontSize: "clamp(4rem, 9vw, 8rem)" }}>
                          {s.num}
                        </div>
                        <div className="mono-label text-rust pt-2">{tag}</div>
                      </div>
                      <h3
                        className="display text-bone mb-10 text-balance hyphens-manual"
                        style={{
                          fontSize: "clamp(2.25rem, 5.4vw, 5.5rem)",
                          letterSpacing: "-0.045em",
                          lineHeight: 0.88,
                          fontVariationSettings: '"wdth" 100, "opsz" 96',
                        }}
                      >
                        {title}
                      </h3>
                      <p className="text-bone/70 text-lg leading-relaxed max-w-md font-medium mb-12">
                        {body}
                      </p>
                    </div>
                    <ul className="space-y-3 pt-8 border-t border-bone/15">
                      {lines.map((line, i) => (
                        <li key={i} className="flex items-start gap-4 mono-small text-bone/80">
                          <span className="text-rust shrink-0">0{i + 1}</span>
                          <span className="uppercase tracking-widest2">{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="col-span-7 relative overflow-hidden">
                    <img
                      src={s.image}
                      alt=""
                      className="svc-img absolute inset-0 w-full h-full object-cover will-transform"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-char/30 mix-blend-multiply" />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(90deg, hsl(var(--char) / 0.8) 0%, transparent 20%, transparent 80%, hsl(var(--char) / 0.4) 100%)",
                      }}
                    />
                    <div
                      className="absolute bottom-8 right-8 display text-bone/85 leading-none select-none"
                      style={{ fontSize: "clamp(5rem, 14vw, 14rem)", fontVariationSettings: '"wdth" 80, "opsz" 96' }}
                    >
                      {s.num}
                    </div>
                    <div className="absolute top-8 left-8 mono-small text-bone/70 flex items-center gap-3">
                      <span>—</span>
                      <span className="uppercase tracking-widest2">{tag}</span>
                    </div>
                    <div className="absolute top-8 right-8 mono-small text-bone/50">
                      {s.num} / 06
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Bottom bar — pinned progress hint */}
      <div className="border-t border-bone/15 py-6 px-6 md:px-10 lg:px-14 flex items-center justify-between mono-small text-bone/50">
        <span>{t("services.scrollHint")}</span>
        <span>{t("services.progress")}</span>
      </div>
    </section>
  );
};

export default Services;

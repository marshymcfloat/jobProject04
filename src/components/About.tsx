import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import logStack from "@/assets/log-stack.jpg";
import toolsDark from "@/assets/tools-dark.jpg";
import grainPortrait from "@/assets/grain-portrait.jpg";

gsap.registerPlugin(ScrollTrigger);

const beatsMeta = [
  { id: "material", image: logStack },
  { id: "tool", image: toolsDark },
  { id: "time", image: grainPortrait },
] as const;

const About = () => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (reduced) return;

      gsap.set(".about-beat-0", { yPercent: 0 });
      gsap.set(".about-beat-1", { yPercent: 100 });
      gsap.set(".about-beat-2", { yPercent: 100 });
      gsap.set(".about-beat .beat-img", { scale: 1.0 });

      const master = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=300%",
          scrub: 1.2,
          pin: pinRef.current,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      master
        .to(".about-beat-0 .beat-img", { scale: 1.06, duration: 1.6, ease: "none" }, 0)
        .to({}, { duration: 1.6 }, 0);

      master
        .to(".about-beat-0", { yPercent: -100, duration: 1.5 })
        .to(".about-beat-1", { yPercent: 0, duration: 1.5 }, "<");

      const beat1Start = master.duration();
      master
        .to(".about-beat-1 .beat-img", { scale: 1.06, duration: 1.6, ease: "none" }, beat1Start)
        .to({}, { duration: 1.6 }, beat1Start);

      master
        .to(".about-beat-1", { yPercent: -100, duration: 1.5 })
        .to(".about-beat-2", { yPercent: 0, duration: 1.5 }, "<");

      const beat2Start = master.duration();
      master
        .to(".about-beat-2 .beat-img", { scale: 1.06, duration: 1.6, ease: "none" }, beat2Start)
        .to({}, { duration: 1.6 }, beat2Start);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="om-oss"
      className="relative bg-char text-bone grain"
      style={{ minHeight: "400vh" }}
    >
      <div ref={pinRef} className="relative h-[100svh] w-full overflow-hidden">
        {beatsMeta.map((b, i) => {
          const num = t(`about.beats.${b.id}.num`);
          const label = t(`about.beats.${b.id}.label`);
          const word = t(`about.beats.${b.id}.word`);
          const lines = t(`about.beats.${b.id}.lines`, {
            returnObjects: true,
          }) as string[];

          return (
            <div
              key={b.id}
              className={`about-beat about-beat-${i} absolute inset-0`}
            >
              {/* MOBILE LAYOUT */}
              <div className="md:hidden relative w-full h-full overflow-hidden">
                <div className="beat-img absolute inset-0 will-transform">
                  <img
                    src={b.image}
                    alt=""
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-char/55" />
                </div>

                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(180deg, hsl(var(--char) / 0.85) 0%, transparent 20%, transparent 32%, hsl(var(--char) / 0.55) 55%, hsl(var(--char) / 0.95) 100%)",
                  }}
                />

                <div className="absolute top-6 left-0 right-0 px-6 flex items-start justify-between">
                  <div className="flex items-center gap-2 mono-label text-rust">
                    <span className="w-2 h-2 bg-rust" />
                    <span>{num}</span>
                    <span className="text-bone/50">/ {t("about.craftLabel")}</span>
                  </div>
                  <div className="mono-small text-bone/60">0{i + 1} / 03</div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 px-6 pb-14 pt-20">
                  <div className="beat-label mono-label text-rust mb-4">— {label}</div>
                  <div className="overflow-hidden">
                    <h3
                      className="beat-word display text-bone will-transform leading-none"
                      style={{
                        fontSize:
                          b.id === "time"
                            ? "clamp(2.75rem, 14vw, 5rem)"
                            : "clamp(4rem, 22vw, 8rem)",
                        letterSpacing: "-0.06em",
                        lineHeight: 0.82,
                        fontVariationSettings: '"wdth" 110, "opsz" 96',
                      }}
                    >
                      {word}
                    </h3>
                  </div>
                  <div className="mt-5 space-y-1.5 max-w-md">
                    {lines.map((line, j) => (
                      <p
                        key={j}
                        className="beat-line text-bone/85 text-sm leading-snug font-medium flex gap-2.5"
                      >
                        <span className="text-rust shrink-0 mt-0.5">·</span>
                        <span>{line}</span>
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              {/* DESKTOP LAYOUT */}
              <div className="hidden md:grid grid-cols-12 gap-0 w-full h-full">
                <div className="col-span-6 relative overflow-hidden bg-ink">
                  <div className="beat-img absolute inset-0 will-transform">
                    <img
                      src={b.image}
                      alt=""
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-char/35 mix-blend-multiply" />
                  </div>
                  <div className="absolute top-12 left-12 mono-small text-bone/80 flex items-center gap-3">
                    <span className="w-2 h-2 bg-rust" />
                    <span>0{i + 1} / 03</span>
                  </div>
                  <div className="absolute bottom-12 left-12 mono-small text-bone/60 uppercase tracking-widest2">
                    {label}
                  </div>
                </div>

                <div className="col-span-6 relative bg-char flex flex-col justify-between px-10 lg:px-16 py-24">
                  <div>
                    <div className="beat-num mono-label text-rust mb-12">{num} / {t("about.craftLabel")}</div>
                    <div className="beat-label mono-small text-bone/50 uppercase tracking-widest2 mb-6">
                      — {label}
                    </div>
                  </div>

                  <div className="my-auto py-10">
                    <div className="overflow-hidden">
                      <h3
                        className="beat-word display text-bone will-transform"
                        style={{
                          fontSize:
                            b.id === "time"
                              ? "clamp(3rem, 11vw, 11rem)"
                              : "clamp(4.5rem, 16vw, 16rem)",
                          letterSpacing: "-0.06em",
                          lineHeight: 0.82,
                          fontVariationSettings: '"wdth" 110, "opsz" 96',
                        }}
                      >
                        {word}
                      </h3>
                    </div>

                    <div className="mt-14 space-y-3 max-w-md">
                      {lines.map((line, j) => (
                        <p
                          key={j}
                          className="beat-line text-bone/80 text-xl leading-snug font-medium"
                        >
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-end justify-between mono-small text-bone/40">
                    <span>— {label}</span>
                    <span>0{i + 1} / 03</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Progress indicator */}
        <div className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 z-20 mono-small text-bone/50 items-center gap-4">
          <span className="w-8 h-px bg-bone/30" />
          <span>{t("about.scrollHint")}</span>
          <span className="w-8 h-px bg-bone/30" />
        </div>
      </div>
    </section>
  );
};

export default About;

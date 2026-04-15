import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MarqueeStrip = () => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackARef = useRef<HTMLDivElement>(null);
  const trackBRef = useRef<HTMLDivElement>(null);

  const items = t("marquee.items", { returnObjects: true }) as string[];

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.to(trackARef.current, {
        xPercent: -50,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
      gsap.fromTo(
        trackBRef.current,
        { xPercent: -50 },
        {
          xPercent: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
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
      className="relative bg-char grain py-20 md:py-32 border-y border-bone/10 overflow-hidden"
    >
      {/* Track A */}
      <div className="will-transform overflow-hidden">
        <div ref={trackARef} className="flex whitespace-nowrap">
          {[...Array(2)].map((_, dup) => (
            <div key={dup} className="flex shrink-0">
              {items.map((s, i) => (
                <span
                  key={`${dup}-${i}`}
                  className="display-light text-bone/95 shrink-0 pr-16 flex items-center gap-16"
                  style={{
                    fontSize: "clamp(4rem, 14vw, 14rem)",
                    fontVariationSettings: '"wdth" 100, "opsz" 96',
                    fontWeight: 300,
                    letterSpacing: "-0.04em",
                    lineHeight: 0.9,
                  }}
                >
                  {s}
                  <span className="text-rust" style={{ fontSize: "0.45em" }}>✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Track B */}
      <div className="will-transform overflow-hidden mt-6 md:mt-10">
        <div ref={trackBRef} className="flex whitespace-nowrap">
          {[...Array(2)].map((_, dup) => (
            <div key={dup} className="flex shrink-0">
              {items.map((s, i) => (
                <span
                  key={`${dup}-${i}`}
                  className="mono-small shrink-0 pr-10 text-bone/50 uppercase tracking-widest2 flex items-center gap-10"
                >
                  <span>0{i + 1}</span>
                  <span>—</span>
                  <span>{s}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MarqueeStrip;

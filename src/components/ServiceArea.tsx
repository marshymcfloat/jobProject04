import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ServiceArea = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const ctx = gsap.context(() => {
      const places = gsap.utils.toArray<HTMLElement>(".place-name");

      gsap.from(places, {
        y: 40,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      gsap.from("[data-area-text]", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-light py-20 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <span className="utility-text text-warm-gray block mb-6">
          Nedslagsfeltet
        </span>

        <div className="flex flex-wrap items-baseline gap-x-4 md:gap-x-8 gap-y-2 mb-8">
          {["Mjøndalen", "Drammen", "Buskerud"].map((place, i) => (
            <span
              key={place}
              className="place-name display-heading text-charcoal"
              style={{
                fontSize: i < 2 ? "clamp(2rem, 5vw, 4rem)" : "clamp(1.5rem, 3vw, 2.5rem)",
                color: i === 2 ? "hsl(var(--warm-gray))" : undefined,
              }}
            >
              {place}
              {i < 2 && <span className="text-timber mx-2 md:mx-4">·</span>}
            </span>
          ))}
        </div>

        <p className="text-warm-gray text-base md:text-lg max-w-xl leading-relaxed" data-area-text>
          Vi er basert i Mjøndalen og tar hovedsakelig oppdrag i Drammen og
          nærliggende områder. For riktig prosjekt kan også omkringliggende
          deler av Buskerud være aktuelt.
        </p>
      </div>
    </section>
  );
};

export default ServiceArea;

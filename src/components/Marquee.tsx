import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  "Tømrerarbeid",
  "Nybygg",
  "Rehabilitering",
  "Dører og vinduer",
  "Isolasjon",
  "Vedlikehold",
];

const Marquee = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const ctx = gsap.context(() => {
      // Scroll-velocity reactive marquee speed
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const velocity = Math.abs(self.getVelocity());
          const speedFactor = Math.min(velocity / 5000, 2);
          if (trackRef.current) {
            gsap.to(trackRef.current, {
              animationDuration: `${30 / (1 + speedFactor)}s`,
              duration: 0.3,
            });
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const content = services.join(" · ") + " · ";
  const repeated = content.repeat(4);

  return (
    <div
      ref={sectionRef}
      className="py-6 md:py-8 overflow-hidden border-y border-charcoal/10"
      style={{ backgroundColor: "hsl(var(--charcoal))" }}
    >
      <div
        ref={trackRef}
        className="flex whitespace-nowrap animate-marquee"
      >
        <span
          className="display-heading text-offwhite/60 shrink-0"
          style={{ fontSize: "clamp(1.2rem, 3vw, 2.5rem)" }}
        >
          {repeated}
        </span>
        <span
          className="display-heading text-offwhite/60 shrink-0"
          style={{ fontSize: "clamp(1.2rem, 3vw, 2.5rem)" }}
        >
          {repeated}
        </span>
      </div>
    </div>
  );
};

export default Marquee;

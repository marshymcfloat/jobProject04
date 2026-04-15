import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface LoaderProps {
  onComplete: () => void;
}

const Loader = ({ onComplete }: LoaderProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<HTMLSpanElement[]>([]);
  const lineRef = useRef<HTMLDivElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    if (mq.matches) {
      setTimeout(onComplete, 300);
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.to(containerRef.current, {
            yPercent: -100,
            duration: 0.8,
            ease: "expo.inOut",
            onComplete,
          });
        },
      });

      // Letters enter one by one with weight
      tl.from(lettersRef.current, {
        y: 80,
        opacity: 0,
        duration: 0.5,
        ease: "power3.out",
        stagger: 0.08,
      });

      // Spirit level line extends
      tl.from(
        lineRef.current,
        {
          scaleX: 0,
          duration: 0.6,
          ease: "power3.out",
        },
        "-=0.2"
      );

      // Hold
      tl.to({}, { duration: 0.4 });
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  if (prefersReducedMotion) return null;

  const letters = "TØMRER".split("");

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center section-dark grain-overlay"
    >
      <div className="relative z-10 flex flex-col items-center">
        <div className="flex overflow-hidden">
          {letters.map((letter, i) => (
            <span
              key={i}
              ref={(el) => {
                if (el) lettersRef.current[i] = el;
              }}
              className="display-heading text-offwhite"
              style={{ fontSize: "clamp(3rem, 12vw, 10rem)" }}
            >
              {letter}
            </span>
          ))}
        </div>
        <div
          ref={lineRef}
          className="h-[2px] w-32 mt-4 origin-left"
          style={{ backgroundColor: "hsl(var(--timber))" }}
        />
      </div>
    </div>
  );
};

export default Loader;

import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import gsap from "gsap";

interface LoaderProps {
  onComplete: () => void;
}

const SCRAMBLE_CHARS = "ØÅÆAFHKLMNRSTVZ0123456789§¶#×";
const FINAL_WORD = "FJELLHEIM";

const Loader = ({ onComplete }: LoaderProps) => {
  const { t } = useTranslation();
  const containerRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    if (mq.matches) {
      const t = setTimeout(onComplete, 300);
      return () => clearTimeout(t);
    }

    const container = containerRef.current;
    const word = wordRef.current;
    const sub = subRef.current;
    const rule = ruleRef.current;
    const counter = counterRef.current;
    if (!container || !word || !sub || !rule || !counter) return;

    // Build letter spans — lock each at a different moment
    word.innerHTML = "";
    const letters: HTMLSpanElement[] = FINAL_WORD.split("").map((ch) => {
      const span = document.createElement("span");
      span.className = "inline-block";
      span.textContent = ch;
      span.dataset.final = ch;
      word.appendChild(span);
      return span;
    });

    let frameCount = 0;
    let locked = new Set<number>();
    const scrambleStart = performance.now();
    const totalDuration = 2000; // 2s scramble

    const scrambleFrame = () => {
      frameCount++;
      const elapsed = performance.now() - scrambleStart;
      const progress = Math.min(elapsed / totalDuration, 1);

      letters.forEach((span, i) => {
        if (locked.has(i)) return;
        // Lock letters from left to right as progress advances
        const lockAt = (i + 1) / letters.length;
        if (progress >= lockAt) {
          span.textContent = span.dataset.final!;
          locked.add(i);
        } else if (frameCount % 2 === 0) {
          span.textContent = SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        }
      });

      // Update counter percentage
      if (counter) {
        counter.textContent = String(Math.floor(progress * 100)).padStart(3, "0");
      }

      if (progress < 1) {
        rafId = requestAnimationFrame(scrambleFrame);
      }
    };

    let rafId = requestAnimationFrame(scrambleFrame);

    // Enter animations
    const ctx = gsap.context(() => {
      gsap.from(sub, { opacity: 0, y: 20, duration: 0.8, ease: "power3.out", delay: 0.2 });
      gsap.from(rule, { scaleX: 0, duration: 1.2, ease: "power3.out", delay: 0.4, transformOrigin: "left" });

      // Exit
      gsap.delayedCall(2.6, () => {
        const exit = gsap.timeline({ onComplete });
        exit
          .to([sub, rule], { opacity: 0, duration: 0.3, ease: "power2.in" })
          .to(word, { opacity: 0, y: -20, duration: 0.4, ease: "power2.in" }, "-=0.15")
          .to(container, { yPercent: -100, duration: 1.1, ease: "expo.inOut" }, "-=0.1");
      });
    }, containerRef);

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, [onComplete]);

  if (reduced) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] bg-char text-bone flex flex-col items-center justify-center grain overflow-hidden"
    >
      {/* Top corner: counter */}
      <div className="absolute top-6 left-6 mono-small text-bone/60 flex items-center gap-3">
        <span>{t("loader.loading")}</span>
        <span ref={counterRef}>000</span>
        <span>%</span>
      </div>
      <div className="absolute top-6 right-6 mono-small text-bone/60">
        TØMRER_FJELLHEIM_AS
      </div>

      {/* MASSIVE word */}
      <div className="relative z-10 px-6 w-full max-w-[90vw] md:max-w-none">
        <div
          ref={wordRef}
          className="display tracking-tightest text-bone text-center"
          style={{ fontSize: "clamp(2.75rem, 14vw, 14rem)", lineHeight: 0.85 }}
        />
        <div
          ref={ruleRef}
          className="h-px w-full bg-bone/30 mt-5 md:mt-6 origin-left"
        />
        <div ref={subRef} className="mt-4">
          {/* Desktop — 3-column wide justify-between */}
          <div className="hidden md:flex mono-small text-bone/60 items-center justify-between">
            <span>{t("loader.tomrerAs")}</span>
            <span>N 59°45′ · E 10°00′</span>
            <span>{t("loader.mjondalenNorge")}</span>
          </div>
          {/* Mobile — two short centered lines */}
          <div className="md:hidden flex flex-col items-center gap-1 mono-small text-bone/55 text-center">
            <span>N 59°45′ · E 10°00′</span>
            <span className="text-bone/40">
              {t("loader.tomrerAs")}
              <span className="text-bone/25 mx-2">·</span>
              {t("loader.mjondalenNorge")}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom corner */}
      <div className="absolute bottom-6 left-6 mono-small text-bone/40">
        {t("loader.established")}
      </div>
      <div className="absolute bottom-6 right-6 mono-small text-bone/40">
        v / 1.0
      </div>
    </div>
  );
};

export default Loader;

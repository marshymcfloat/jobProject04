import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const CustomCursor = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const hasTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    setIsTouch(hasTouch);
    if (hasTouch) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const dot = dotRef.current;
    const label = labelRef.current;
    if (!dot || !label) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;

    const xTo = gsap.quickTo(dot, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(dot, "y", { duration: 0.35, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      // Center the dot on the cursor; quickTo handles the ease
      const rect = dot.getBoundingClientRect();
      const w = rect.width || 14;
      const h = rect.height || 14;
      targetX = e.clientX - w / 2;
      targetY = e.clientY - h / 2;
    };
    const tick = () => {
      xTo(targetX);
      yTo(targetY);
    };
    gsap.ticker.add(tick);
    window.addEventListener("mousemove", onMove, { passive: true });

    const getLabel = (el: Element): string => {
      if (el.closest("a[href^='tel']")) return "Ring";
      if (el.closest("a[href^='mailto']")) return "Skriv";
      if (el.closest("form") || el.closest("input") || el.closest("textarea")) return "Fyll";
      if (el.closest("[data-cursor-label]")) {
        return (el.closest("[data-cursor-label]") as HTMLElement).dataset.cursorLabel ?? "Se";
      }
      return "Se";
    };

    const onOver = (e: MouseEvent) => {
      const t = e.target;
      if (!(t instanceof Element)) return;
      if (t.closest("a, button, [data-cursor-hover], [data-cursor-label], input, textarea")) {
        dot.classList.add("hovering");
        label.textContent = getLabel(t);
      }
    };
    const onOut = (e: MouseEvent) => {
      const t = e.target;
      if (!(t instanceof Element)) return;
      if (t.closest("a, button, [data-cursor-hover], [data-cursor-label], input, textarea")) {
        dot.classList.remove("hovering");
      }
    };
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      gsap.ticker.remove(tick);
    };
  }, []);

  if (isTouch) return null;
  return (
    <div ref={dotRef} className="raw-cursor hidden md:block">
      <span ref={labelRef} className="label-text">Se</span>
    </div>
  );
};

export default CustomCursor;

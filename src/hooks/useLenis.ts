import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Module-scoped instance so anchor links / nav buttons can call scrollTo
let lenisInstance: Lenis | null = null;

/**
 * Programmatic smooth-scroll helper — call this instead of
 * `element.scrollIntoView({ behavior: "smooth" })` so it stays in sync
 * with Lenis. Falls back to native smooth scroll if Lenis isn't mounted
 * (e.g. under prefers-reduced-motion).
 */
export function scrollToSection(target: string | HTMLElement, offset = 0) {
  if (lenisInstance) {
    const selector =
      typeof target === "string"
        ? target.startsWith("#")
          ? target
          : `#${target}`
        : target;
    lenisInstance.scrollTo(selector, { offset, duration: 1.4 });
    return;
  }
  const el =
    typeof target === "string"
      ? document.getElementById(target.replace(/^#/, ""))
      : target;
  el?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/**
 * Scroll to the top of the page using Lenis (or native fallback).
 */
export function scrollToTop() {
  if (lenisInstance) {
    lenisInstance.scrollTo(0, { duration: 1.4 });
    return;
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/**
 * Scroll to an absolute Y offset using Lenis (or native fallback).
 * Used by the Services horizontal-scroll targeting.
 */
export function scrollToY(y: number, duration = 1.6) {
  if (lenisInstance) {
    lenisInstance.scrollTo(y, { duration });
    return;
  }
  window.scrollTo({ top: y, behavior: "smooth" });
}

/**
 * Pause Lenis smooth scroll AND native scroll. Used by modals/lightboxes that
 * want to freeze the background page while they're open. Falls back to locking
 * `body.overflow` + preserving scroll position on reduced-motion.
 */
export function stopLenis() {
  if (lenisInstance) {
    lenisInstance.stop();
  }
  if (typeof document !== "undefined") {
    document.body.style.overflow = "hidden";
    document.body.style.touchAction = "none";
  }
}

/**
 * Resume Lenis smooth scroll and unlock the body. Pair with `stopLenis()`.
 */
export function startLenis() {
  if (lenisInstance) {
    lenisInstance.start();
  }
  if (typeof document !== "undefined") {
    document.body.style.overflow = "";
    document.body.style.touchAction = "";
  }
}

/**
 * Initialises Lenis smooth scroll for the whole page and bridges its raf
 * to GSAP's ticker so every ScrollTrigger stays in sync with Lenis.
 *
 * Respects prefers-reduced-motion — skips initialisation entirely so the
 * browser's native scroll takes over.
 */
export function useLenis() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      // Standard Studio Freight ease — expo.out style, very buttery
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
    });

    lenisInstance = lenis;

    // Keep ScrollTrigger in sync with Lenis
    lenis.on("scroll", ScrollTrigger.update);

    // Drive Lenis from GSAP's ticker (single rAF loop for both systems)
    const tickCb = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickCb);
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger after Lenis is wired so pin distances recalc
    ScrollTrigger.refresh();

    return () => {
      gsap.ticker.remove(tickCb);
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);
}

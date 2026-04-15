import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { startLenis, stopLenis } from "@/hooks/useLenis";

import interior from "@/assets/gallery/interior-windows.jpg";
import beams from "@/assets/gallery/ceiling-beams.jpg";
import spiral from "@/assets/gallery/spiral-stairs.jpg";
import framing from "@/assets/gallery/framing-wide.jpg";
import renovation from "@/assets/gallery/renovation.jpg";
import stairsAbove from "@/assets/gallery/stairs-above.jpg";
import mountain from "@/assets/gallery/mountain-cabin.jpg";
import modern from "@/assets/gallery/modern-cabin.jpg";

gsap.registerPlugin(ScrollTrigger);

/**
 * 8 gallery items with per-breakpoint bento span patterns.
 *
 * Cell budgets (no holes, grid-flow-dense):
 *   mobile  (2 col × 6 row = 12): 2+1+1+2+1+1+2+2 = 12 ✓
 *   tablet  (3 col × 4 row = 12): 4+1+1+1+1+1+2+1 = 12 ✓
 *   desktop (4 col × 3 row = 12): 4+1+1+2+1+1+1+1 = 12 ✓
 */
const items = [
  {
    id: "interior",
    img: interior,
    span:
      "col-span-2 md:col-span-2 md:row-span-2 lg:col-span-2 lg:row-span-2",
  },
  { id: "beams", img: beams, span: "col-span-1" },
  { id: "spiral", img: spiral, span: "col-span-1" },
  {
    id: "framing",
    img: framing,
    span: "col-span-2 md:col-span-1 lg:col-span-2",
  },
  { id: "renovation", img: renovation, span: "col-span-1" },
  { id: "stairsAbove", img: stairsAbove, span: "col-span-1" },
  {
    id: "mountain",
    img: mountain,
    span: "col-span-2 md:col-span-2 lg:col-span-1",
  },
  {
    id: "modern",
    img: modern,
    span: "col-span-2 md:col-span-1 lg:col-span-1",
  },
] as const;

const Gallery = () => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState<number | null>(null);

  // Scroll-reveal the section head + grid cells
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-gallery-head]", {
        opacity: 0,
        y: 40,
        duration: 1.0,
        stagger: 0.08,
        ease: "expo.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });
      gsap.from(".gallery-cell", {
        opacity: 0,
        y: 30,
        scale: 0.98,
        duration: 0.9,
        stagger: 0.07,
        ease: "expo.out",
        scrollTrigger: { trigger: ".gallery-grid", start: "top 85%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  // Lenis scroll lock + keyboard nav while the lightbox is open
  useEffect(() => {
    if (active === null) return;
    stopLenis();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActive(null);
      } else if (e.key === "ArrowRight") {
        setActive((a) => (a !== null ? (a + 1) % items.length : 0));
      } else if (e.key === "ArrowLeft") {
        setActive((a) => (a !== null ? (a - 1 + items.length) % items.length : 0));
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      startLenis();
      document.removeEventListener("keydown", onKey);
    };
  }, [active]);

  const prev = () =>
    setActive((a) => (a !== null ? (a - 1 + items.length) % items.length : 0));
  const next = () =>
    setActive((a) => (a !== null ? (a + 1) % items.length : 0));

  return (
    <>
      <section
        ref={sectionRef}
        id="galleri"
        className="relative bg-char text-bone grain overflow-hidden border-t border-bone/15"
      >
        <div className="max-w-[1540px] mx-auto px-6 md:px-10 lg:px-14 pt-24 md:pt-40 pb-20 md:pb-32">
          {/* Section head */}
          <div className="grid grid-cols-12 gap-4 mb-12 md:mb-20">
            <div className="col-span-12 md:col-span-3">
              <div className="mono-label text-rust mb-4" data-gallery-head>
                {t("gallery.sectionLabel")}
              </div>
              <div
                className="mono-small text-bone/50 hidden md:block"
                data-gallery-head
              >
                {t("gallery.subLabel")}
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
                data-gallery-head
              >
                {t("gallery.headingLine1")}
                <br />
                <span className="text-tannin">{t("gallery.headingLine2")}</span>
              </h2>
            </div>
          </div>

          {/* Bento grid — responsive: 2 col / 3 col / 4 col, dense flow */}
          <div className="gallery-grid grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 grid-flow-dense gap-3 md:gap-4 auto-rows-[180px] sm:auto-rows-[220px] md:auto-rows-[240px] lg:auto-rows-[260px]">
            {items.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(i)}
                data-cursor-label={t("common.open")}
                aria-label={t(`gallery.captions.${item.id}`)}
                className={`gallery-cell ${item.span} relative overflow-hidden group bg-ink will-transform`}
              >
                <img
                  src={item.img}
                  alt={t(`gallery.captions.${item.id}`)}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                  loading="lazy"
                />
                {/* Subtle dark wash — lifts on hover */}
                <div className="absolute inset-0 bg-char/20 group-hover:bg-char/5 transition-colors duration-700" />

                {/* Frame number top-right */}
                <div className="absolute top-3 right-3 mono-small text-bone/70 bg-char/70 backdrop-blur-sm px-2 py-0.5 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-rust" />
                  <span>
                    {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                  </span>
                </div>

                {/* Bottom caption — reveals on hover */}
                <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 bg-gradient-to-t from-char via-char/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="mono-label text-bone flex items-center gap-2">
                    <span className="text-rust shrink-0">{String(i + 1).padStart(2, "0")}</span>
                    <span className="truncate">
                      {t(`gallery.captions.${item.id}`)}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Bottom hint */}
          <div
            className="mt-10 md:mt-14 pt-8 border-t border-bone/15 flex flex-col md:flex-row items-center justify-between gap-3 mono-small text-bone/50"
            data-gallery-head
          >
            <span>{t("gallery.progress")}</span>
            <span>{t("gallery.scrollHint")}</span>
          </div>
        </div>
      </section>

      {/* ═════════════ LIGHTBOX ═════════════ */}
      {active !== null && (
        <div
          className="fixed inset-0 z-[100] bg-char/95 backdrop-blur-md flex flex-col animate-[fadeIn_0.3s_ease-out]"
          role="dialog"
          aria-modal="true"
          data-lenis-prevent
          onClick={(e) => {
            // Close only when clicking the outer container (not children)
            if (e.target === e.currentTarget) setActive(null);
          }}
        >
          {/* Top bar */}
          <div
            className="flex items-center justify-between px-5 md:px-10 lg:px-14 py-5 md:py-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mono-label text-rust flex items-center gap-3">
              <span className="w-2 h-2 bg-rust" />
              <span>
                FIG. {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setActive(null)}
              className="mono-small text-bone/70 hover:text-rust transition-colors duration-300 uppercase tracking-widest2 flex items-center gap-3"
              aria-label={t("gallery.lightbox.close")}
            >
              <span className="hidden sm:inline">{t("gallery.lightbox.close")}</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 2 L14 14 M2 14 L14 2"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          {/* Image area */}
          <div
            className="flex-1 min-h-0 min-w-0 relative flex items-center justify-center px-4 md:px-20 pb-4"
            onClick={(e) => {
              // Click on the empty space around the image closes
              if (e.target === e.currentTarget) setActive(null);
            }}
          >
            <img
              key={items[active].id}
              src={items[active].img}
              alt={t(`gallery.captions.${items[active].id}`)}
              className="max-w-full max-h-full w-auto h-auto object-contain select-none pointer-events-none animate-[fadeIn_0.4s_ease-out]"
              style={{
                maxHeight: "min(100%, 78vh)",
                maxWidth: "min(100%, 92vw)",
              }}
            />

            {/* Prev */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="absolute left-3 md:left-10 top-1/2 -translate-y-1/2 w-11 h-11 md:w-14 md:h-14 border border-bone/30 hover:border-rust text-bone/70 hover:text-rust bg-char/70 backdrop-blur-sm transition-colors duration-300 flex items-center justify-center"
              aria-label={t("gallery.lightbox.prev")}
              data-cursor-label={t("gallery.lightbox.prev")}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12 3 L5 9 L12 15"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {/* Next */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-3 md:right-10 top-1/2 -translate-y-1/2 w-11 h-11 md:w-14 md:h-14 border border-bone/30 hover:border-rust text-bone/70 hover:text-rust bg-char/70 backdrop-blur-sm transition-colors duration-300 flex items-center justify-center"
              aria-label={t("gallery.lightbox.next")}
              data-cursor-label={t("gallery.lightbox.next")}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M6 3 L13 9 L6 15"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          {/* Bottom caption bar */}
          <div
            className="px-5 md:px-10 lg:px-14 py-5 md:py-7 border-t border-bone/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mono-small text-bone/60">
              <span className="flex items-center gap-3">
                <span className="w-6 h-px bg-bone/35 hidden sm:inline-block" />
                <span>{t(`gallery.captions.${items[active].id}`)}</span>
              </span>
              <span className="mono-label text-bone/50">
                {String(active + 1).padStart(2, "0")} {t("gallery.lightbox.of")}{" "}
                {String(items.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Gallery;

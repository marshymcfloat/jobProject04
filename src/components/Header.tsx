import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import gsap from "gsap";
import { scrollToSection, scrollToTop } from "@/hooks/useLenis";
import { services, scrollToService } from "@/components/Services";
import LanguageToggle from "@/components/LanguageToggle";
import { ScrollArea } from "@/components/ui/scroll-area";

const Header = () => {
  const { t } = useTranslation();
  const headerRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [workOpen, setWorkOpen] = useState(false);

  // Reset the work accordion whenever the sheet is closed
  useEffect(() => {
    if (!menuOpen) setWorkOpen(false);
  }, [menuOpen]);

  useEffect(() => {
    let isScrolled = window.scrollY > 80;
    setScrolled(isScrolled);
    const onScroll = () => {
      const next = window.scrollY > 80;
      if (next !== isScrolled) {
        isScrolled = next;
        setScrolled(next);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current,
        { y: -40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "expo.out", delay: 2.8 }
      );
    }
  }, []);

  const go = (id: string) => {
    setMenuOpen(false);
    scrollToSection(id);
  };

  const nav = [
    { labelKey: "nav.workLabel", id: "tjenester" },
    { labelKey: "nav.craftLabel", id: "om-oss" },
    { labelKey: "nav.areaLabel", id: "omrade" },
    { labelKey: "nav.contactLabel", id: "kontakt" },
  ];
  const navWithoutWork = nav.slice(1);

  const mobileNavKeys = [
    { key: "nav.work", id: "tjenester" },
    { key: "nav.craft", id: "om-oss" },
    { key: "nav.area", id: "omrade" },
    { key: "nav.contact", id: "kontakt" },
  ];

  const pickService = (num: string) => {
    scrollToService(num);
  };

  const pickServiceMobile = (num: string) => {
    setMenuOpen(false);
    scrollToService(num);
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-40 transition-[padding,background-color,border-color] duration-500 border-b ${
          scrolled
            ? "py-3 bg-char/90 backdrop-blur-sm border-bone/15"
            : "py-5 bg-transparent border-transparent"
        }`}
        style={{ opacity: 0 }}
      >
        <div className="max-w-[1540px] mx-auto pl-6 pr-8 md:px-10 lg:px-14 grid grid-cols-12 gap-4 items-center">
          {/* Left — Wordmark block */}
          <button
            onClick={() => scrollToTop()}
            className="col-span-6 md:col-span-3 flex items-center gap-3 text-left"
            aria-label={t("nav.toTop")}
            data-cursor-label={t("common.top")}
          >
            <img src="/favicon.png" alt="TF" className="w-9 h-9 md:w-10 md:h-10 object-contain invert" />
            <div className="flex flex-col">
              <span className="heading text-bone text-sm leading-none">TØMRER</span>
              <span className="mono-small text-bone/50 leading-none mt-1">FJELLHEIM / AS</span>
            </div>
          </button>

          {/* Center — nav */}
          <nav className="hidden md:flex col-span-6 md:col-start-4 md:col-span-6 items-center justify-center gap-8">
            {/* ARBEID — dropdown */}
            <div className="relative group/work">
              <button
                type="button"
                onClick={() => go("tjenester")}
                className="mono-small text-bone/70 hover:text-bone transition-colors duration-300 uppercase flex items-center gap-1.5"
                aria-haspopup="true"
              >
                <span>{t("nav.workLabel")}</span>
                <svg
                  width="8"
                  height="8"
                  viewBox="0 0 10 10"
                  fill="none"
                  className="transition-transform duration-500 group-hover/work:rotate-180 text-bone/60 group-hover/work:text-rust"
                  aria-hidden="true"
                >
                  <path d="M1.5 3.5 L5 7 L8.5 3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              {/* Dropdown panel */}
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-5 opacity-0 invisible translate-y-[-6px] group-hover/work:opacity-100 group-hover/work:visible group-hover/work:translate-y-0 transition-all duration-400 ease-out pointer-events-none group-hover/work:pointer-events-auto">
                <div className="bg-char/95 backdrop-blur-md border border-bone/15 min-w-[360px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]">
                  <div className="flex items-center justify-between px-5 py-3 border-b border-bone/10">
                    <span className="mono-label text-rust">{t("nav.sixDisciplines")}</span>
                    <span className="mono-small text-bone/40">06 / 06</span>
                  </div>
                  <div className="py-1">
                    {services.map((s) => (
                      <button
                        key={s.num}
                        type="button"
                        onClick={() => pickService(s.num)}
                        data-cursor-label={t("common.open")}
                        className="w-full group/item flex items-baseline gap-5 px-5 py-3 text-left relative hover:bg-bone/[0.04] transition-colors duration-300"
                      >
                        <span className="absolute left-0 top-0 bottom-0 w-[2px] bg-rust scale-y-0 origin-top group-hover/item:scale-y-100 transition-transform duration-400 ease-out" />
                        <span className="mono-small text-bone/40 group-hover/item:text-rust transition-colors duration-300 shrink-0 w-6">
                          {s.num}
                        </span>
                        <span className="heading text-bone/80 group-hover/item:text-bone transition-colors duration-300 text-sm tracking-tight flex-1">
                          {t(`services.items.${s.id}.cleanTitle`)}
                        </span>
                        <span className="mono-small text-bone/30 group-hover/item:text-rust transition-all duration-300 group-hover/item:translate-x-1">
                          →
                        </span>
                      </button>
                    ))}
                  </div>
                  <div className="px-5 py-3 border-t border-bone/10 mono-small text-bone/35 flex items-center justify-between">
                    <span>{t("nav.chooseDiscipline")}</span>
                    <span className="text-rust">✦</span>
                  </div>
                </div>
              </div>
            </div>

            {navWithoutWork.map((item) => (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                className="mono-small text-bone/70 hover:text-bone transition-colors duration-300 uppercase"
              >
                {t(item.labelKey)}
              </button>
            ))}
          </nav>

          {/* Right — language toggle + call */}
          <div className="hidden md:flex col-span-3 col-start-10 justify-end items-center gap-6">
            <LanguageToggle />
            <a
              href="tel:+4792042691"
              className="flex items-center gap-3 group"
              data-cursor-label={t("common.call")}
            >
              <span className="mono-small text-bone/50 uppercase">{t("nav.direct")}</span>
              <span className="heading text-bone text-sm group-hover:text-rust transition-colors duration-300">
                920 42 691
              </span>
            </a>
          </div>

          {/* Mobile trigger */}
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="md:hidden col-start-12 col-span-1 relative z-50 w-8 h-8 ml-auto"
            aria-label={t("nav.menu")}
          >
            <span
              className={`absolute left-1/2 top-1/2 block h-px w-6 bg-bone transition-transform duration-500 ${
                menuOpen ? "-translate-x-1/2 -translate-y-1/2 rotate-45" : "-translate-x-1/2 -translate-y-[4px]"
              }`}
            />
            <span
              className={`absolute left-1/2 top-1/2 block h-px w-6 bg-bone transition-transform duration-500 ${
                menuOpen ? "-translate-x-1/2 -translate-y-1/2 -rotate-45" : "-translate-x-1/2 translate-y-[3px]"
              }`}
            />
          </button>
        </div>
      </header>

      {/* Mobile overlay — fixed flex-col: scrollable nav container + pinned footer */}
      <div
        data-lenis-prevent
        className={`fixed inset-0 z-30 bg-char flex flex-col transition-opacity duration-500 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Top spacer — aligns with the header bar above */}
        <div className="shrink-0 h-20" aria-hidden="true" />

        {/* ═════════ Nav links container (scrollable) ═════════ */}
        <ScrollArea className="flex-1 min-h-0 w-full">
          <div className="flex flex-col items-start gap-6 px-8 py-6">
            {/* WORK — collapsible accordion */}
            <div className="w-full">
              <button
                type="button"
                onClick={() => setWorkOpen((o) => !o)}
                aria-expanded={workOpen}
                className="display text-bone text-5xl hover:text-rust transition-colors duration-300 text-left flex items-center gap-4"
              >
                <span>{t("nav.work")}</span>
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 22 22"
                  fill="none"
                  className={`transition-transform duration-500 ${
                    workOpen ? "rotate-180 text-rust" : "text-bone/50"
                  }`}
                  aria-hidden="true"
                >
                  <path
                    d="M4 8 L11 15 L18 8"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {/* Collapsible service list */}
              <div
                className={`overflow-hidden transition-[max-height,opacity,margin] duration-500 ease-out ${
                  workOpen
                    ? "max-h-[640px] opacity-100 mt-5"
                    : "max-h-0 opacity-0 mt-0"
                }`}
              >
                <div className="border-l border-bone/20 pl-5 ml-1 space-y-3 py-1">
                  {services.map((s) => (
                    <button
                      key={s.num}
                      type="button"
                      onClick={() => pickServiceMobile(s.num)}
                      className="w-full flex items-baseline gap-4 text-left group/item py-1.5"
                    >
                      <span className="mono-small text-rust shrink-0 w-6">
                        {s.num}
                      </span>
                      <span className="heading text-bone/80 group-hover/item:text-bone transition-colors duration-300 text-base tracking-tight flex-1">
                        {t(`services.items.${s.id}.cleanTitle`)}
                      </span>
                      <span className="mono-small text-bone/30 group-hover/item:text-rust transition-all duration-300 group-hover/item:translate-x-1">
                        →
                      </span>
                    </button>
                  ))}

                  {/* SEE ALL SERVICES */}
                  <button
                    type="button"
                    onClick={() => go("tjenester")}
                    className="w-full flex items-center gap-4 text-left mt-4 pt-4 border-t border-bone/20 group/all"
                  >
                    <span className="w-6 h-px bg-rust" />
                    <span className="mono-label text-rust uppercase tracking-widest2 flex-1">
                      {t("nav.seeAllServices")}
                    </span>
                    <span className="mono-small text-rust group-hover/all:translate-x-1 transition-transform duration-300">
                      →
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Other 3 nav items — flat */}
            {mobileNavKeys.slice(1).map((item) => (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                className="display text-bone text-5xl hover:text-rust transition-colors duration-300 text-left"
              >
                {t(item.key)}
              </button>
            ))}
          </div>
        </ScrollArea>

        {/* ═════════ Footer container — pinned to bottom, never scrolls ═════════ */}
        <div className="shrink-0 border-t border-bone/15 px-8 py-6 flex items-center justify-between gap-4">
          <a
            href="tel:+4792042691"
            className="mono-small text-bone/80 hover:text-rust transition-colors duration-300 flex items-center gap-2"
          >
            <span className="text-rust">✦</span>
            <span>920 42 691</span>
          </a>
          <LanguageToggle size="md" />
        </div>
      </div>
    </>
  );
};

export default Header;

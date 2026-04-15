import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import toolsDark from "@/assets/tools-dark.jpg";
import { services } from "@/components/Services";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const phoneRef = useRef<HTMLAnchorElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const confirmRef = useRef<HTMLDivElement>(null);
  const subjectWrapRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [subject, setSubject] = useState<string | null>(null);
  const [subjectOpen, setSubjectOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Build translated subject options from the live services list + "ANNET / RÅD"
  const subjectOptions = [
    ...services.map((s) => ({
      num: s.num,
      label: t(`services.items.${s.id}.cleanTitle`),
    })),
    { num: "07", label: t("services.items.annet.cleanTitle") },
  ];

  // Close subject dropdown on outside click / Escape
  useEffect(() => {
    if (!subjectOpen) return;
    const onDown = (e: MouseEvent) => {
      if (
        subjectWrapRef.current &&
        !subjectWrapRef.current.contains(e.target as Node)
      ) {
        setSubjectOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSubjectOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [subjectOpen]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const chars = phoneRef.current?.querySelectorAll(".phone-char");
      if (chars) {
        gsap.set(chars, { yPercent: 110 });
        gsap.to(chars, {
          yPercent: 0,
          duration: 1.2,
          stagger: 0.04,
          ease: "expo.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 65%" },
        });
      }

      gsap.from("[data-contact-reveal]", {
        opacity: 0,
        y: 40,
        duration: 1.0,
        stagger: 0.08,
        ease: "expo.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 65%" },
      });

      gsap.from(".contact-field", {
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: formRef.current, start: "top 80%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject) {
      setSubjectOpen(true);
      return;
    }
    setSubmitted(true);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced && confirmRef.current) {
      gsap.fromTo(
        confirmRef.current,
        { opacity: 0, scale: 1.3 },
        { opacity: 1, scale: 1, duration: 0.8, ease: "expo.out" }
      );
    }
  };

  const phoneDisplay = "920 42 691";

  return (
    <section
      ref={sectionRef}
      id="kontakt"
      className="relative bg-char text-bone grain overflow-hidden pt-32 md:pt-48 pb-24"
    >
      <div
        className="absolute right-0 bottom-0 w-[60%] h-[60%] pointer-events-none opacity-30"
        aria-hidden="true"
        style={{
          backgroundImage: `url(${toolsDark})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          maskImage: "radial-gradient(ellipse at bottom right, black 0%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(ellipse at bottom right, black 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-[1540px] mx-auto px-6 md:px-10 lg:px-14">
        {/* Heading */}
        <div className="grid grid-cols-12 gap-4 mb-12 md:mb-20">
          <div className="col-span-12 md:col-span-3">
            <div className="mono-label text-rust mb-4" data-contact-reveal>{t("contact.sectionLabel")}</div>
            <div className="mono-small text-bone/50 hidden md:block" data-contact-reveal>{t("contact.subLabel")}</div>
          </div>
          <div className="col-span-12 md:col-span-9">
            <h2
              className="display text-bone text-balance"
              style={{
                fontSize: "clamp(1.15rem, 6vw, 6rem)",
                letterSpacing: "-0.045em",
                lineHeight: 0.95,
              }}
              data-contact-reveal
            >
              {t("contact.headingLine1")}<br />
              <span className="text-tannin">{t("contact.headingLine2")}</span>
            </h2>
          </div>
        </div>

        {/* HUGE clickable phone */}
        <div className="border-y border-bone/20 py-10 md:py-24 mb-14 md:mb-24 overflow-hidden">
          <a
            ref={phoneRef}
            href="tel:+4792042691"
            data-cursor-label={t("common.call")}
            className="block group"
          >
            <div
              className="display text-bone group-hover:text-rust transition-colors duration-700 flex leading-none justify-center md:justify-start whitespace-nowrap"
              style={{
                fontSize: "clamp(3rem, 14vw, 14rem)",
                letterSpacing: "-0.06em",
                fontVariationSettings: '"wdth" 85, "opsz" 96',
              }}
            >
              {phoneDisplay.split("").map((char, i) => (
                <span key={i} className="overflow-hidden inline-block">
                  <span className="phone-char inline-block will-transform">
                    {char === " " ? "\u00A0" : char}
                  </span>
                </span>
              ))}
            </div>
          </a>
          <div className="hidden md:flex mt-6 items-center justify-between mono-small text-bone/50">
            <span data-contact-reveal>{t("contact.directLine")}</span>
            <span data-contact-reveal>{t("contact.pressToCall")}</span>
          </div>
          <div className="md:hidden mt-5 flex items-center justify-center gap-3 mono-label text-bone/55">
            <span className="w-6 h-px bg-bone/35" />
            <span>{t("contact.pressToCall")}</span>
            <span className="w-6 h-px bg-bone/35" />
          </div>
        </div>

        {/* Form + details */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
          {/* Stripped form */}
          <div className="order-2 md:order-none md:col-span-7">
            <div className="mono-label text-rust mb-8" data-contact-reveal>
              {t("contact.orWrite")}
            </div>
            {submitted ? (
              <div
                ref={confirmRef}
                className="border border-rust p-10 md:p-14 bg-rust/5"
              >
                <div className="mono-label text-rust mb-4">{t("contact.received")}</div>
                <h3
                  className="display text-bone mb-4"
                  style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", letterSpacing: "-0.04em", lineHeight: 0.95 }}
                >
                  {t("contact.thankYouLine1")}<br />{t("contact.thankYouLine2")}
                </h3>
                <p className="text-bone/70 text-lg max-w-md font-medium">
                  {t("contact.confirmBody")}
                </p>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-10 md:space-y-12">
                {/* 01 / HENVENDELSE — custom select */}
                <div
                  ref={subjectWrapRef}
                  className="contact-field will-transform relative"
                  style={{ zIndex: subjectOpen ? 50 : 20 }}
                >
                  <div className="flex items-baseline justify-between mb-3">
                    <label className="mono-label text-bone/50">{t("contact.fields.inquiryLabel")}</label>
                    <span className="mono-small text-bone/25">{t("common.required")}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubjectOpen((o) => !o)}
                    data-cursor-label={t("common.choose")}
                    aria-haspopup="listbox"
                    aria-expanded={subjectOpen}
                    className={`w-full min-w-0 bg-transparent border-b-2 py-4 text-xl sm:text-2xl md:text-3xl font-medium tracking-tight transition-colors duration-500 flex items-center justify-between text-left ${
                      subjectOpen ? "border-rust" : "border-bone/25 hover:border-bone/50"
                    }`}
                  >
                    <span
                      className={`truncate ${
                        subject
                          ? "text-bone"
                          : "text-bone/20 uppercase tracking-wide"
                      }`}
                    >
                      {subject ?? t("contact.fields.inquiryPlaceholder")}
                    </span>
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 10 10"
                      fill="none"
                      className={`shrink-0 ml-4 transition-transform duration-500 ${
                        subjectOpen ? "rotate-180 text-rust" : "text-bone/40"
                      }`}
                      aria-hidden="true"
                    >
                      <path
                        d="M1.5 3.5 L5 7 L8.5 3.5"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>

                  <div
                    className={`absolute left-0 right-0 top-full mt-3 transition-all duration-400 ease-out ${
                      subjectOpen
                        ? "opacity-100 visible translate-y-0 pointer-events-auto"
                        : "opacity-0 invisible -translate-y-1.5 pointer-events-none"
                    }`}
                  >
                    <div className="bg-char border border-bone/15 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]">
                      <div className="flex items-center justify-between px-5 py-3 border-b border-bone/10">
                        <span className="mono-label text-rust">{t("contact.selectHeader")}</span>
                        <span className="mono-small text-bone/40">
                          {t("contact.selectCount")}
                        </span>
                      </div>

                      <div
                        className="py-1 max-h-[60vh] overflow-y-auto"
                        role="listbox"
                        data-lenis-prevent
                      >
                        {subjectOptions.map((opt) => {
                          const active = subject === opt.label;
                          return (
                            <button
                              key={opt.num}
                              type="button"
                              role="option"
                              aria-selected={active}
                              data-cursor-label={t("common.choose")}
                              onClick={() => {
                                setSubject(opt.label);
                                setSubjectOpen(false);
                              }}
                              className={`w-full group/item flex items-baseline gap-5 px-5 py-3 text-left relative transition-colors duration-300 ${
                                active ? "bg-bone/[0.06]" : "hover:bg-bone/[0.04]"
                              }`}
                            >
                              <span
                                className={`absolute left-0 top-0 bottom-0 w-[2px] bg-rust origin-top transition-transform duration-400 ease-out ${
                                  active
                                    ? "scale-y-100"
                                    : "scale-y-0 group-hover/item:scale-y-100"
                                }`}
                              />
                              <span
                                className={`mono-small transition-colors duration-300 shrink-0 w-6 ${
                                  active
                                    ? "text-rust"
                                    : "text-bone/40 group-hover/item:text-rust"
                                }`}
                              >
                                {opt.num}
                              </span>
                              <span
                                className={`heading transition-colors duration-300 text-sm tracking-tight flex-1 ${
                                  active
                                    ? "text-bone"
                                    : "text-bone/80 group-hover/item:text-bone"
                                }`}
                              >
                                {opt.label}
                              </span>
                              <span
                                className={`mono-small transition-all duration-300 ${
                                  active
                                    ? "text-rust translate-x-1"
                                    : "text-bone/30 group-hover/item:text-rust group-hover/item:translate-x-1"
                                }`}
                              >
                                {active ? "✦" : "→"}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="px-5 py-3 border-t border-bone/10 mono-small text-bone/35 flex items-center justify-between">
                        <span>{t("contact.selectFooter")}</span>
                        <span className="text-rust">✦</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="contact-field will-transform">
                  <div className="flex items-baseline justify-between mb-3">
                    <label className="mono-label text-bone/50">{t("contact.fields.nameLabel")}</label>
                    <span className="mono-small text-bone/25">{t("common.required")}</span>
                  </div>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder={t("contact.fields.namePlaceholder")}
                    className="w-full min-w-0 bg-transparent border-b-2 border-bone/25 focus:border-rust outline-none py-4 text-bone text-xl sm:text-2xl md:text-3xl font-medium tracking-tight transition-colors duration-500 placeholder:text-bone/20 placeholder:uppercase placeholder:tracking-wide"
                  />
                </div>
                <div className="contact-field will-transform">
                  <div className="flex items-baseline justify-between mb-3">
                    <label className="mono-label text-bone/50">{t("contact.fields.phoneLabel")}</label>
                    <span className="mono-small text-bone/25">{t("common.required")}</span>
                  </div>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder={t("contact.fields.phonePlaceholder")}
                    className="w-full min-w-0 bg-transparent border-b-2 border-bone/25 focus:border-rust outline-none py-4 text-bone text-xl sm:text-2xl md:text-3xl font-medium tracking-tight transition-colors duration-500 placeholder:text-bone/20 placeholder:uppercase placeholder:tracking-wide"
                  />
                </div>
                <div className="contact-field will-transform">
                  <div className="flex items-baseline justify-between mb-3">
                    <label className="mono-label text-bone/50">{t("contact.fields.descLabel")}</label>
                    <span className="mono-small text-bone/25">{t("common.optional")}</span>
                  </div>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder={t("contact.fields.descPlaceholder")}
                    className="w-full min-w-0 bg-transparent border-b-2 border-bone/25 focus:border-rust outline-none py-4 text-bone text-lg sm:text-xl md:text-2xl font-medium tracking-tight leading-snug transition-colors duration-500 resize-none placeholder:text-bone/20 placeholder:uppercase placeholder:tracking-wide"
                  />
                </div>
                <div className="contact-field flex flex-col md:flex-row items-stretch md:items-center justify-between gap-5 md:gap-6 pt-4 will-transform">
                  <span className="hidden md:inline mono-small text-bone/40">
                    {t("contact.weekdayNote")}
                  </span>
                  <button
                    type="submit"
                    className="btn-raw justify-center w-full md:w-auto"
                    data-cursor-label={t("common.send")}
                  >
                    <span>{t("contact.send")}</span>
                    <span className="arrow">→</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Details — 2-col receipt block on mobile (above form), vertical stack on desktop */}
          <div className="order-1 md:order-none md:col-span-4 md:col-start-9 pb-10 md:pb-0 md:pt-2 border-b md:border-0 border-bone/15">
            <div className="grid grid-cols-2 md:grid-cols-1 gap-6 md:gap-10 md:space-y-0">
              <div className="col-span-2 md:col-span-1" data-contact-reveal>
                <div className="mono-label text-rust mb-3">{t("contact.workshopLabel")}</div>
                <p
                  className="display text-bone leading-none"
                  style={{
                    fontSize: "clamp(1.5rem, 2.2vw, 2rem)",
                    letterSpacing: "-0.03em",
                    fontVariationSettings: '"wdth" 100, "opsz" 96',
                  }}
                >
                  {t("contact.workshopAddr1")}<br />
                  <span className="text-bone/70">{t("contact.workshopAddr2")}</span>
                </p>
              </div>
              <div data-contact-reveal>
                <div className="mono-label text-rust mb-3">{t("contact.hoursLabel")}</div>
                <p className="mono-small text-bone/70 leading-loose">
                  <span className="md:inline">{t("contact.hoursDay")}</span>
                  <br />
                  {t("contact.hoursTime")}
                </p>
              </div>
              <div data-contact-reveal>
                <div className="mono-label text-rust mb-3">{t("contact.companyLabel")}</div>
                <p className="mono-small text-bone/70 leading-loose">
                  {t("contact.companyOrg")}<br />
                  {t("contact.companyOrgVal")}
                  <span className="hidden md:block">{t("contact.companyMva")}</span>
                  <span className="block mt-1 md:mt-0">{t("contact.companyEst")}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

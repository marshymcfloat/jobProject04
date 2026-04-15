import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { usePageSEO } from "@/hooks/usePageSEO";

const NotFound = () => {
  const { t } = useTranslation();
  const location = useLocation();

  usePageSEO("seo.notFoundTitle", "seo.notFoundDesc");

  useEffect(() => {
    // Intentional: log the missing route for diagnostics
    console.error("404: no route at", location.pathname);
  }, [location.pathname]);

  return (
    <main className="min-h-[100svh] bg-char text-bone grain relative overflow-hidden flex flex-col">
      {/* Corner frame brackets */}
      <div className="absolute top-6 left-6 w-6 h-6 border-t border-l border-bone/30 pointer-events-none" />
      <div className="absolute top-6 right-6 w-6 h-6 border-t border-r border-bone/30 pointer-events-none" />
      <div className="absolute bottom-6 left-6 w-6 h-6 border-b border-l border-bone/30 pointer-events-none" />
      <div className="absolute bottom-6 right-6 w-6 h-6 border-b border-r border-bone/30 pointer-events-none" />

      {/* Top meta */}
      <div className="relative z-10 flex items-start justify-between px-8 md:px-14 pt-10 md:pt-14">
        <Link
          to="/"
          className="flex items-center gap-3"
          aria-label="Tømrer Fjellheim"
        >
          <img
            src="/favicon.png"
            alt="TF"
            className="w-6 h-6 object-contain invert"
          />
          <div className="flex flex-col">
            <span className="heading text-bone text-sm leading-none">TØMRER</span>
            <span className="mono-small text-bone/50 leading-none mt-1">
              FJELLHEIM / AS
            </span>
          </div>
        </Link>
        <div className="mono-small text-bone/55 text-right">
          <div>{t("notFound.coords")}</div>
          <div className="text-bone/40 mt-1">{location.pathname}</div>
        </div>
      </div>

      {/* Center — big code + heading + body + CTA */}
      <div className="relative z-10 flex-1 flex flex-col justify-center px-8 md:px-14">
        <div className="max-w-[1540px] mx-auto w-full grid grid-cols-12 gap-6">
          {/* Huge 404 code */}
          <div className="col-span-12 md:col-span-5">
            <div className="mono-label text-rust mb-6 flex items-center gap-3">
              <span className="w-2 h-2 bg-rust" />
              <span>{t("notFound.label")}</span>
            </div>
            <div
              className="display text-bone/95 leading-none select-none"
              style={{
                fontSize: "clamp(6rem, 22vw, 22rem)",
                letterSpacing: "-0.06em",
                fontVariationSettings: '"wdth" 100, "opsz" 96',
              }}
            >
              {t("notFound.code")}
            </div>
          </div>

          {/* Heading + body + CTA */}
          <div className="col-span-12 md:col-span-6 md:col-start-7 flex flex-col justify-end pb-4">
            <h1
              className="display text-bone text-balance mb-6"
              style={{
                fontSize: "clamp(1.75rem, 4.5vw, 4.5rem)",
                letterSpacing: "-0.045em",
                lineHeight: 0.95,
              }}
            >
              {t("notFound.headingLine1")}
              <br />
              <span className="text-tannin">{t("notFound.headingLine2")}</span>
            </h1>
            <p className="text-bone/80 text-base md:text-lg font-medium leading-relaxed max-w-md mb-10">
              {t("notFound.body")}
            </p>
            <div className="flex items-center gap-4">
              <Link to="/" className="btn-raw" data-cursor-label={t("common.top")}>
                <span>{t("notFound.backHome")}</span>
                <span className="arrow">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="relative z-10 px-8 md:px-14 pb-10 md:pb-14 border-t border-bone/15 pt-6 flex flex-col sm:flex-row items-center sm:justify-between gap-3 mono-small text-bone/45">
        <span>ETABLERT 2022 — MJØNDALEN</span>
        <a
          href="tel:+4792042691"
          className="hover:text-rust transition-colors duration-300"
        >
          ✦ 920 42 691
        </a>
      </div>
    </main>
  );
};

export default NotFound;

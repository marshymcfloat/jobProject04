import { useEffect } from "react";
import { useTranslation } from "react-i18next";

/**
 * Per-page SEO hook.
 *
 * Sets `document.title` and updates the `<meta name="description">` tag
 * whenever the component mounts OR the active language changes. Pass the
 * **translation keys**, not raw strings, so both the Norwegian and English
 * values resolve through `react-i18next`.
 *
 * Usage:
 *   usePageSEO("seo.indexTitle", "seo.indexDesc");
 */
export function usePageSEO(titleKey: string, descKey?: string) {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = t(titleKey);

    if (descKey) {
      const content = t(descKey);
      let meta = document.querySelector<HTMLMetaElement>(
        'meta[name="description"]'
      );
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("name", "description");
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", content);
    }
    // Re-run on language change — i18n.language is reactive via the hook
  }, [titleKey, descKey, t, i18n.language]);
}

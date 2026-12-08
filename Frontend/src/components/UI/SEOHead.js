import { useEffect } from "react";

const upsertMeta = (attrName, attrValue, content) => {
  if (!content) return;
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const SEOHead = ({
  title,
  description,
  canonicalPath,
  ogType = "website",
  ogImage,
  noindex = false,
  jsonLd,
}) => {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | TechOrcas`
      : "TechOrcas — Intelligent Digital Solutions & Engineering Insights";
    document.title = fullTitle;

    upsertMeta(
      "name",
      "robots",
      noindex
        ? "noindex, nofollow"
        : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
    );

    if (description) {
      upsertMeta("name", "description", description);
      upsertMeta("property", "og:description", description);
      upsertMeta("name", "twitter:description", description);
    }

    upsertMeta("property", "og:site_name", "TechOrcas");
    upsertMeta("property", "og:title", fullTitle);
    upsertMeta("property", "og:type", ogType);
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", fullTitle);

    const rawOrigin = window.location.origin || "https://techorcas.com";
    const origin = rawOrigin.replace(/^https?:\/\/www\./i, "https://");
    const canonicalUrl = canonicalPath ? `${origin}${canonicalPath}` : window.location.href;
    const resolvedImage = ogImage
      ? ogImage.startsWith("http")
        ? ogImage
        : `${origin}${ogImage}`
      : `${origin}/logo512.png`;

    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("property", "og:image", resolvedImage);
    upsertMeta("name", "twitter:image", resolvedImage);

    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement("link");
      canonicalEl.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute("href", canonicalUrl);

    const serverLd = document.getElementById("server-json-ld");
    if (serverLd) serverLd.remove();

    const existingLd = document.getElementById("to-json-ld");
    if (existingLd) existingLd.remove();

    if (jsonLd) {
      const script = document.createElement("script");
      script.id = "to-json-ld";
      script.type = "application/ld+json";
      script.text = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }

    return () => {
      const ld = document.getElementById("to-json-ld");
      if (ld) ld.remove();
    };
  }, [title, description, canonicalPath, ogType, ogImage, noindex, jsonLd]);

  return null;
};

export default SEOHead;

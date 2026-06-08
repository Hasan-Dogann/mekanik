import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { seoDefaults, siteSettings } from "../data/siteContent";

function ensureMeta(attribute, key, content) {
  if (!content) {
    return;
  }

  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

function ensureLink(rel, href, extraAttributes = {}) {
  let element = document.head.querySelector(`link[rel="${rel}"]`);

  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    document.head.appendChild(element);
  }

  element.setAttribute("href", href);

  Object.entries(extraAttributes).forEach(([key, value]) => {
    element.setAttribute(key, value);
  });
}

function toAbsoluteUrl(origin, value) {
  if (!value) {
    return "";
  }

  if (value.startsWith("http://") || value.startsWith("https://")) {
    return value;
  }

  return `${origin}${value.startsWith("/") ? value : `/${value}`}`;
}

function SeoHead({
  title,
  description,
  keywords = [],
  image = siteSettings.defaultShareImage,
  structuredData = [],
}) {
  const location = useLocation();
  const keywordsContent = keywords.join(", ");
  const schemaKey = JSON.stringify(
    Array.isArray(structuredData) ? structuredData : [structuredData]
  );

  useEffect(() => {
    const origin = window.location.origin || siteSettings.siteUrl;
    const canonicalUrl = `${origin}${location.pathname}`;
    const imageUrl = toAbsoluteUrl(origin, image);
    const pageTitle = title || seoDefaults.title;
    const pageDescription = description || seoDefaults.description;
    const pageKeywords = keywordsContent || seoDefaults.keywords.join(", ");

    document.documentElement.lang = "tr-TR";
    document.title = pageTitle;

    ensureMeta("name", "description", pageDescription);
    ensureMeta("name", "keywords", pageKeywords);
    ensureMeta("name", "robots", "index, follow, max-image-preview:large");
    ensureMeta("name", "author", siteSettings.companyName);
    ensureMeta("name", "theme-color", "#020617");
    ensureMeta("name", "application-name", siteSettings.companyName);
    ensureMeta("name", "apple-mobile-web-app-title", siteSettings.companyName);
    ensureMeta("name", "geo.region", "TR-36");
    ensureMeta("name", "geo.placename", "Kağızman, Kars");

    ensureMeta("property", "og:locale", "tr_TR");
    ensureMeta("property", "og:type", "website");
    ensureMeta("property", "og:title", pageTitle);
    ensureMeta("property", "og:description", pageDescription);
    ensureMeta("property", "og:url", canonicalUrl);
    ensureMeta("property", "og:site_name", siteSettings.companyName);
    ensureMeta("property", "og:image", imageUrl);
    ensureMeta(
      "property",
      "og:image:alt",
      `${siteSettings.companyName} Kağızman tesisat hizmetleri`
    );

    ensureMeta("name", "twitter:card", "summary_large_image");
    ensureMeta("name", "twitter:title", pageTitle);
    ensureMeta("name", "twitter:description", pageDescription);
    ensureMeta("name", "twitter:image", imageUrl);

    ensureLink("canonical", canonicalUrl);
    ensureLink("alternate", canonicalUrl, { hreflang: "tr-TR" });

    document
      .querySelectorAll('script[data-seo-structured-data="true"]')
      .forEach((node) => node.remove());

    JSON.parse(schemaKey)
      .filter(Boolean)
      .forEach((schema) => {
        const script = document.createElement("script");
        script.type = "application/ld+json";
        script.dataset.seoStructuredData = "true";
        script.text = JSON.stringify(schema);
        document.head.appendChild(script);
      });
  }, [description, image, keywordsContent, location.pathname, schemaKey, title]);

  return null;
}

export default SeoHead;

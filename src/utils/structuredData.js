import {
  faqItems,
  serviceAreas,
  serviceCategories,
  services,
  siteSettings,
} from "../data/siteContent";

function normalizePhoneNumber(phone) {
  if (!phone) {
    return "";
  }

  if (phone.startsWith("90")) {
    return `+${phone}`;
  }

  if (phone.startsWith("0")) {
    return `+9${phone}`;
  }

  return phone.startsWith("+") ? phone : `+${phone}`;
}

export function getSiteOrigin() {
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin;
  }

  return siteSettings.siteUrl;
}

export function toAbsoluteUrl(pathOrUrl) {
  if (!pathOrUrl) {
    return "";
  }

  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) {
    return pathOrUrl;
  }

  const origin = getSiteOrigin();
  return `${origin}${pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`}`;
}

export function buildLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Plumber", "LocalBusiness"],
    name: siteSettings.companyName,
    url: toAbsoluteUrl("/"),
    image: [toAbsoluteUrl(siteSettings.defaultShareImage)],
    description:
      "Kağızman ve Kars çevresinde su tesisatı, doğalgaz tesisatı, sıhhi tesisat, petek döşeme, kombi alt yapısı ve yerden ısıtma hizmetleri sunan yerel mekanik işletme.",
    telephone: normalizePhoneNumber(siteSettings.phoneHref),
    email: siteSettings.email,
    areaServed: serviceAreas.map((item) => ({
      "@type": "Place",
      name: item,
    })),
    address: {
      "@type": "PostalAddress",
      streetAddress: siteSettings.address,
      addressLocality: siteSettings.district,
      addressRegion: siteSettings.city,
      addressCountry: siteSettings.country,
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      telephone: normalizePhoneNumber(siteSettings.phoneHref),
      areaServed: "TR",
      availableLanguage: ["tr"],
    },
    hasMap: siteSettings.googleMapsUrl,
    knowsAbout: serviceCategories,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Kağızman tesisat ve mekanik hizmetleri",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.searchTitle,
          serviceType: service.title,
          url: toAbsoluteUrl(`/hizmetler/${service.id}`),
        },
      })),
    },
  };
}

export function buildBreadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path),
    })),
  };
}

export function buildFaqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildServicesItemListSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Kağızman tesisat hizmetleri",
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: service.searchTitle,
      url: toAbsoluteUrl(`/hizmetler/${service.id}`),
    })),
  };
}

export function buildServiceSchema(service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.searchTitle,
    serviceType: service.title,
    description: service.fullDescription,
    areaServed: serviceAreas.map((item) => ({
      "@type": "Place",
      name: item,
    })),
    image: toAbsoluteUrl(service.mediaUrl),
    url: toAbsoluteUrl(`/hizmetler/${service.id}`),
    provider: {
      "@type": ["Plumber", "LocalBusiness"],
      name: siteSettings.companyName,
      telephone: normalizePhoneNumber(siteSettings.phoneHref),
      address: {
        "@type": "PostalAddress",
        addressLocality: siteSettings.district,
        addressRegion: siteSettings.city,
        addressCountry: siteSettings.country,
      },
    },
  };
}

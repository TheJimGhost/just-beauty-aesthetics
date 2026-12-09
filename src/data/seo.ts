import { BRAND } from "./brand";

export function buildStructuredData(
  siteOrigin: string,
  pathname: string,
  title: string,
  description: string
) {
  const canonical = `${siteOrigin}${pathname}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BeautySalon",
        "@id": `${siteOrigin}/#studio`,
        name: BRAND.name,
        alternateName: BRAND.facebookName,
        description,
        url: siteOrigin,
        image: `${siteOrigin}/og-image.jpg`,
        email: BRAND.email,
        priceRange: "$$",
        founder: {
          "@type": "Person",
          name: BRAND.founder,
          alternateName: "Justine Jade",
          jobTitle: BRAND.credential,
        },
        areaServed: {
          "@type": "City",
          name: "Tampa",
          addressRegion: "FL",
          addressCountry: "US",
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: BRAND.city,
          addressRegion: BRAND.state,
          addressCountry: "US",
        },
        sameAs: [BRAND.instagramUrl, BRAND.facebookUrl],
      },
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: title,
        description,
        about: { "@id": `${siteOrigin}/#studio` },
      },
    ],
  };
}

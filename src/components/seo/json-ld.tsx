import {
  SITE_DESCRIPTION,
  SITE_GITHUB,
  SITE_LINKEDIN,
  SITE_NAME,
  siteUrl,
} from "@/lib/site";

export function JsonLd() {
  const url = siteUrl();
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        name: SITE_NAME,
        url,
        description: SITE_DESCRIPTION,
        inLanguage: "en-IN",
      },
      {
        "@type": "Person",
        "@id": `${url}/#person`,
        name: SITE_NAME,
        url,
        description: SITE_DESCRIPTION,
        sameAs: [SITE_LINKEDIN, SITE_GITHUB],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}

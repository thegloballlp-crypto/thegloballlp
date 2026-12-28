// Single source of truth for page metadata. Used in the browser (RouteEffects)
// and at build time (scripts/prerender.mjs).
export const SITE_URL = "https://thegloballlp.in";
export const SITE_NAME = "Global Production and Distribution LLP";
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

export const PAGES = {
  "/": {
    name: "Home",
    title: "Jute Tote Bags Manufacturer in Varanasi | Global Production",
    description:
      "Eco-friendly jute tote bags for shopping, gifting, office and promotions. Custom logo printing, bulk and export orders from Varanasi, India.",
  },
  "/product": {
    name: "Catalogue",
    title: "Jute Bag Catalogue: Tote, Gift & Office Bags | Global Production",
    description:
      "Browse our jute bag catalogue: shopping totes, gift and designer bags, office and laptop bags, document folders, bottle covers and potli bags.",
  },
  "/terms": {
    name: "Terms & Conditions",
    title: "Order Terms & Conditions | Global Production and Distribution LLP",
    description:
      "Terms for jute bag orders: pricing, minimum order quantity, 50% advance payment, customisation, delivery timelines, shipping and returns.",
  },
  "/contact": {
    name: "Contact Us",
    title: "Contact Us for Custom & Bulk Jute Bags | Global Production",
    description:
      "Request a quote for custom printed, wholesale or export jute bags. Call +91-92897-98062 or send an enquiry to our office at AIC BHU, Varanasi.",
  },
};

export const NOT_FOUND = {
  title: "Page not found | Global Production and Distribution LLP",
  description: "The page you were looking for has moved or never existed.",
};

export const normalizePath = (pathname) => pathname.replace(/\/+$/, "") || "/";
export const pageUrl = (path) => `${SITE_URL}${path}`;

const business = {
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/android-chrome-512x512.png`,
  image: OG_IMAGE,
  description: PAGES["/"].description,
  telephone: "+91-92897-98062",
  address: {
    "@type": "PostalAddress",
    streetAddress: "AIC BHU, 5th Floor (Office No. 8), Institute of Management Studies, Banaras Hindu University",
    addressLocality: "Varanasi",
    addressRegion: "Uttar Pradesh",
    postalCode: "221005",
    addressCountry: "IN",
  },
};

export const structuredData = (path) => {
  const page = PAGES[path];
  const graph = [
    business,
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      inLanguage: "en",
      publisher: { "@id": business["@id"] },
    },
    {
      "@type": { "/product": "CollectionPage", "/contact": "ContactPage" }[path] ?? "WebPage",
      "@id": `${pageUrl(path)}#webpage`,
      url: pageUrl(path),
      name: page.title,
      description: page.description,
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": business["@id"] },
    },
  ];
  if (path !== "/") {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: page.name, item: pageUrl(path) },
      ],
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
};

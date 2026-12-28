// Runs after `vite build`: writes real HTML for every page, a 404 page and the sitemap,
// so search engines and link previews do not depend on JavaScript.
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { NOT_FOUND, OG_IMAGE, PAGES, SITE_NAME, SITE_URL, pageUrl, structuredData } from "../src/constants/seo.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

const { render } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);
const template = await fs.readFile(path.join(dist, "index.html"), "utf8");
const manifest = JSON.parse(await fs.readFile(path.join(dist, ".vite/manifest.json"), "utf8"));

const HEAD = /<!--seo-->[\s\S]*?<!--\/seo-->/;
const ROOT = '<div id="root"></div>';
if (!HEAD.test(template) || !template.includes(ROOT)) throw new Error("index.html is missing the prerender markers");

const escape = (text) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Pages are lazy-loaded: the first render starts the import, later ones have the content.
const renderPage = async (url) => {
  for (let attempt = 0; attempt < 100; attempt += 1) {
    const html = render(url);
    if (html.includes('id="main"')) return html;
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
  throw new Error(`Prerender failed for ${url}`);
};

const assetTags = (source) => {
  const chunk = manifest[source];
  if (!chunk) throw new Error(`No build output for ${source}`);
  return [
    ...(chunk.css ?? []).map((file) => `<link rel="stylesheet" crossorigin href="/${file}">`),
    `<link rel="modulepreload" crossorigin href="/${chunk.file}">`,
  ].join("\n    ");
};

const headFor = (url, page) => {
  const known = url !== null;
  const title = escape(page.title);
  const description = escape(page.description);
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    `<meta name="robots" content="${known ? "index, follow, max-image-preview:large" : "noindex"}">`,
  ];
  if (known) {
    tags.push(
      `<link rel="canonical" href="${pageUrl(url)}">`,
      '<meta property="og:type" content="website">',
      `<meta property="og:site_name" content="${escape(SITE_NAME)}">`,
      '<meta property="og:locale" content="en_IN">',
      `<meta property="og:url" content="${pageUrl(url)}">`,
      `<meta property="og:title" content="${title}">`,
      `<meta property="og:description" content="${description}">`,
      `<meta property="og:image" content="${OG_IMAGE}">`,
      '<meta property="og:image:width" content="1200">',
      '<meta property="og:image:height" content="630">',
      '<meta property="og:image:alt" content="Jute tote bags from the collection">',
      '<meta name="twitter:card" content="summary_large_image">',
      `<script type="application/ld+json">${JSON.stringify(structuredData(url)).replace(/</g, "\\u003c")}</script>`
    );
  }
  return tags.join("\n    ");
};

const build = (url, page, source, html) =>
  template
    .replace(HEAD, () => headFor(url, page))
    // Page CSS goes last so it keeps the same cascade order as the lazy-loaded version.
    .replace("</head>", () => `  ${assetTags(source)}\n  </head>`)
    .replace(ROOT, () => `<div id="root"${url === null ? "" : ` data-path="${url}"`}>${html}</div>`);

const outputs = {
  "/": ["index.html", "src/pages/Home.jsx"],
  "/product": ["product.html", "src/pages/Product.jsx"],
  "/terms": ["terms.html", "src/pages/About.jsx"],
  "/contact": ["contact.html", "src/pages/Contact.jsx"],
};

const sitemap = [];
for (const [url, page] of Object.entries(PAGES)) {
  const [file, source] = outputs[url];
  const html = await renderPage(url);
  await fs.writeFile(path.join(dist, file), build(url, page, source, html));
  const main = html.slice(html.indexOf("<main"), html.indexOf("</main>"));
  const images = [...new Set([...main.matchAll(/<img[^>]* src="(\/[^"]+)"/g)].map((match) => match[1]))];
  sitemap.push(
    `  <url>\n    <loc>${pageUrl(url)}</loc>\n${images
      .map((src) => `    <image:image><image:loc>${SITE_URL}${src}</image:loc></image:image>\n`)
      .join("")}  </url>`
  );
}
await fs.writeFile(path.join(dist, "404.html"), build(null, NOT_FOUND, "src/pages/Error.jsx", await renderPage("/404")));
await fs.writeFile(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${sitemap.join("\n")}\n</urlset>\n`
);

await fs.rm(path.join(dist, ".vite"), { recursive: true });
await fs.rm(ssrDir, { recursive: true });
console.log(`Prerendered ${sitemap.length} pages, 404.html and sitemap.xml`);

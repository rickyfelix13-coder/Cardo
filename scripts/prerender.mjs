import { mkdirSync, readFileSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import { TYPE_BEATS } from "../src/data/typeBeats.js";

const SITE = "https://www.cardoesc.com";
const dist = join(process.cwd(), "dist");
const template = readFileSync(join(dist, "index.html"), "utf8");

const pages = [
  {
    path: "/",
    title: "CardoESC Beats | Lease Trap and Type Beats",
    description:
      "CardoESC beat store. Preview 10 beats, lease for $29.99 or buy exclusive for $149.99. Full catalog on Traktrain.",
  },
  {
    path: "/catalog",
    title: "Full Catalog | CardoESC Beats on Traktrain",
    description:
      "Browse the full CardoESC catalog: 49+ MP3 leases on Traktrain. Play beats and buy licenses from the embedded store.",
  },
  {
    path: "/type-beats",
    title: "Type Beats | CardoESC",
    description:
      "CardoESC type beats for Future, Pop Smoke, and Playboi Carti. Watch each beat and lease it on Traktrain.",
  },
  {
    path: "/about",
    title: "About CardoESC | Ricardo Felix",
    description: "CardoESC is the producer name of Ricardo Felix. Beats, type beats, and licenses.",
  },
  ...TYPE_BEATS.map((beat) => ({
    path: `/type-beats/${beat.slug}`,
    title: beat.seoTitle,
    description: beat.seoDescription,
    image: `https://i.ytimg.com/vi/${beat.youtubeId}/hqdefault.jpg`,
    body: `<main><h1>${beat.artist} Type Beat "${beat.title}"</h1><p>${beat.description}</p><p>${beat.bpm} BPM</p><p><a href="${beat.leaseUrl}">Lease ${beat.title}</a></p></main>`,
  })),
];

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function render(page) {
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${description}" />`)
    .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${SITE}${page.path}" />`)
    .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${title}" />`)
    .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${description}" />`)
    .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${SITE}${page.path}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${title}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${description}" />`);

  if (page.image) {
    html = html.replace(/<meta property="og:image" content="[^"]*" \/>/, `<meta property="og:image" content="${page.image}" />`);
  }
  if (page.body) {
    html = html.replace('<div id="root"></div>', `<div id="root">${page.body}</div>`);
  }
  return html;
}

for (const page of pages) {
  const file = page.path === "/" ? join(dist, "index.html") : join(dist, page.path, "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, render(page));
}

const sitemapPages = [
  "/",
  "/catalog",
  "/type-beats",
  "/about",
  "/music",
  "/journal",
  "/fitness",
  ...TYPE_BEATS.map((beat) => `/type-beats/${beat.slug}`),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapPages.map((path) => `  <url><loc>${SITE}${path === "/" ? "/" : path}</loc></url>`).join("\n")}
</urlset>
`;

writeFileSync(join(dist, "sitemap.xml"), sitemap);
writeFileSync(
  join(dist, "robots.txt"),
  `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`
);

console.log(`Prerendered ${pages.length} pages and wrote sitemap.xml`);

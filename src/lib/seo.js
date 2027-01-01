import { SITE } from "../data/site";

function upsert(selector, create) {
  let node = document.head.querySelector(selector);
  if (!node) {
    node = create();
    document.head.appendChild(node);
  }
  return node;
}

export function setPageMeta({ title, description, path = "/", image }) {
  const url = `${SITE.domain}${path}`;
  const ogImage = image || `${SITE.domain}/og.png`;

  document.title = title;

  upsert('meta[name="description"]', () => {
    const meta = document.createElement("meta");
    meta.setAttribute("name", "description");
    return meta;
  }).setAttribute("content", description);

  const pairs = [
    ["property", "og:title", title],
    ["property", "og:description", description],
    ["property", "og:url", url],
    ["property", "og:type", "website"],
    ["property", "og:image", ogImage],
    ["property", "og:site_name", SITE.name],
    ["name", "twitter:card", "summary_large_image"],
    ["name", "twitter:title", title],
    ["name", "twitter:description", description],
  ];

  for (const [attr, key, value] of pairs) {
    upsert(`meta[${attr}="${key}"]`, () => {
      const meta = document.createElement("meta");
      meta.setAttribute(attr, key);
      return meta;
    }).setAttribute("content", value);
  }

  upsert('link[rel="canonical"]', () => {
    const link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    return link;
  }).setAttribute("href", url);
}

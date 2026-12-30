// Vercel runs this on every deploy. It reads SHOP from index.html and writes the finished site to dist/.
import fs from "node:fs";

let html = fs.readFileSync("index.html", "utf8");
const block = html.match(/const SHOP = \{[\s\S]*?\n\};/);
if (!block) throw new Error("Could not find the SHOP block in index.html");
const SHOP = new Function(block[0] + "\nreturn SHOP;")();

const host = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || "localhost:3000";
const site = (/^https?:/.test(host) ? host : "https://" + host).replace(/\/+$/, "");
const phone = SHOP.whatsapp.replace(/\D/g, "");
const priced = p => typeof p.price === "number" && p.price > 0;

// Stop an unfinished shop from going live.
const missing = [];
if (!SHOP.brand.trim()) missing.push("brand");
if (!/^91[6-9]\d{9}$/.test(phone)) missing.push("whatsapp (91 followed by 10 digits)");
SHOP.products.filter(p => !priced(p)).forEach(p => missing.push("price of " + p.name));
if (missing.length) {
  console.warn("Missing in SHOP: " + missing.join(", "));
  if (process.env.VERCEL_ENV === "production") { console.error("Not publishing until these are filled in."); process.exit(1); }
}

const esc = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const title = html.match(/<title>(.*?)<\/title>/)[1];
const desc = html.match(/<meta name="description" content="(.*?)"/)[1];
const share = site + "/share.png";
const picture = id => SHOP.photos[id] ? new URL(SHOP.photos[id], site + "/").href : share;

const data = { "@context": "https://schema.org", "@graph": [
  { "@type": "LocalBusiness", "@id": site + "/#shop", name: SHOP.brand, url: site + "/", image: share, description: "Homemade gajar ka halwa, Hubballi-Dharwad",
    ...(phone && { telephone: "+" + phone }),
    address: { "@type": "PostalAddress", addressLocality: "Hubballi", addressRegion: "Karnataka", addressCountry: "IN" },
    areaServed: SHOP.deliveryArea || "Hubballi-Dharwad" },
  ...SHOP.products.filter(priced).map(p => ({ "@type": "Product", name: `Gajar ka halwa, ${p.name}`, description: p.note, image: picture(p.id), brand: { "@type": "Brand", name: SHOP.brand },
    offers: { "@type": "Offer", price: p.price, priceCurrency: "INR", availability: "https://schema.org/InStock", url: site + "/#shop", seller: { "@id": site + "/#shop" } } }))
] };

const put = (from, to) => { if (!html.match(from)) throw new Error("build.mjs could not find " + from); html = html.replace(from, () => to); };
put(/<!--SEO:.*?-->/, `<link rel="canonical" href="${site}/">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(SHOP.brand)}">
<meta property="og:locale" content="en_IN">
<meta property="og:url" content="${site}/">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="${share}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="A bowl of gajar ka halwa under the name ${esc(SHOP.brand)}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`);

// Put the real text in the HTML, so search engines see it without running scripts.
html = html.replace(/ data-brand><\//g, () => ` data-brand>${esc(SHOP.brand)}</`)
  .replace(/ data-info="(\w+)"><\//g, (m, k) => ` data-info="${k}">${esc(SHOP[k] || "[add later]")}</`);
html = html.replace(/ *<div data-needs="(\w+)">.*?<\/div>\n/g, (m, key) => SHOP[key] ? m : "");
put('<div class="cards" id="cards"></div>', `<div class="cards" id="cards">${SHOP.products.map(p => `<article class="card"><h3>${esc(p.name)}</h3><p>${esc(p.note)}</p><p class="price">₹${priced(p) ? p.price.toLocaleString("en-IN") : "[add later]"}</p></article>`).join("")}</div>`);

fs.rmSync("dist", { recursive: true, force: true });
fs.mkdirSync("dist");
fs.writeFileSync("dist/index.html", html);
fs.writeFileSync("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
fs.writeFileSync("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${site}/</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url></urlset>\n`);
fs.copyFileSync("share.png", "dist/share.png");
if (fs.existsSync("images")) fs.cpSync("images", "dist/images", { recursive: true });
for (const [slot, src] of Object.entries(SHOP.photos)) if (src && !/^https?:/.test(src) && !fs.existsSync("dist/" + src)) throw new Error(`Photo for "${slot}" not found: ${src}. Put photos in the images folder.`);
console.log("Built for " + site);

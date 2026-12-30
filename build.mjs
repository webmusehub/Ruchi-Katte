// Vercel runs this on every deploy. It reads shop.js and writes the finished pages to dist/.
import fs from "node:fs";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import makePages from "./src/pages.mjs";

const read = f => fs.readFileSync(new URL(f, import.meta.url), "utf8").replace(/\r\n/g, "\n").trim();
const b64 = f => fs.readFileSync(new URL(f, import.meta.url)).toString("base64");
const shopJs = read("shop.js"), sharedJs = read("src/shared.js");

/* photos: only the ones that really are in the images folder */
const found = fs.existsSync("images") ? fs.readdirSync("images") : [];
const all = new Function(shopJs + "\nreturn SHOP;")().photos;
const PHOTOS = Object.fromEntries(Object.entries(all).filter(([, p]) => found.includes(p.file)));
for (const p of Object.values(PHOTOS)) if (fs.statSync("images/" + p.file).size > 300 * 1024) console.warn(`images/${p.file} is over 300 KB. Compress it so the page stays fast.`);
const photosJs = `const PHOTOS = ${JSON.stringify(PHOTOS)};`;
const lib = new Function(shopJs + photosJs + sharedJs + "\nreturn { SHOP, TEXT, money, most, nameOf, art, picture, stepper, toMinutes };")();
const { SHOP, TEXT, money, most, nameOf, art, picture, stepper, toMinutes } = lib;

/* never publish a shop that cannot take orders */
const missing = [];
if (!/^91[6-9]\d{9}$/.test(SHOP.whatsapp)) missing.push("whatsapp (91 followed by 10 digits)");
SHOP.products.filter(p => !(p.price > 0)).forEach(p => missing.push("price of " + p.name));
if (missing.length) { console.error("Fill these in shop.js first: " + missing.join(", ")); process.exit(1); }

const host = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || "localhost:3000";
const site = (/^https?:/.test(host) ? host : "https://" + host).replace(/\/+$/, "");
const url = p => site + (p === "/" ? "/" : p);
const esc = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const phoneText = SHOP.whatsapp.replace(/^91(\d{5})(\d{5})$/, "+91 $1 $2");

/* the bowl drawing is reused on the halwa page without its falling and steaming parts */
const hasDrawing = k => fs.existsSync(new URL(`src/art/${k}.svg`, import.meta.url));
const slot = (k, plain) => PHOTOS[k] ? `<div class="slot">${picture(k, k !== "hero")}</div>` : hasDrawing(k) ? `<div class="slot">${plain ? read(`src/art/${k}.svg`).replace('<g class="steam">', "<g hidden>").replace(' id="fall"', "").replace(' id="mound"', "").replace(' id="garnish"', "") : read(`src/art/${k}.svg`)}</div>` : "";
const steps = list => `<ol class="steps">${list.map(([h, p], i) => `<li class="step">${slot("step" + (i + 1))}<div><h3>${h}</h3><p>${p}</p></div></li>`).join("\n")}</ol>`;
const cards = lang => `<div class="cards" id="cards">${SHOP.products.map((p, i) => { const n = nameOf(p, lang), L = TEXT[lang]; return `<article class="card" data-id="${p.id}"><div class="art ${p.id}">${art(p.id)}</div><h3>${n}</h3><p>${lang === "kn" ? p.kn.note : p.note}</p><p class="price">${money(p.price)}</p><div class="buy">${stepper(n, 1, most(p), L)}<button class="btn${i ? " dark" : ""}" type="button" aria-label="${L.addTo(n)}">${L.add}</button></div></article>`; }).join("\n")}</div>`;
const pages = makePages({ SHOP, money, slot, cards, steps, art, esc, phoneText });

/* ---------- parts every page shares ---------- */
const css = read("src/styles.css"), sprite = read("src/art/sprite.svg");
const latin = `@font-face{font-family:"Baloo 2";font-weight:500 800;font-display:swap;src:url(data:font/woff2;base64,${b64("src/baloo-2.woff2")}) format("woff2")}`;
const kannada = `@font-face{font-family:"Baloo Tamma 2";font-weight:500 800;font-display:swap;src:url(data:font/woff2;base64,${b64("src/baloo-tamma-2.woff2")}) format("woff2")}body{font-family:"Baloo Tamma 2",ui-rounded,"Noto Sans Kannada","Nirmala UI",sans-serif}h1,h2,h3,.hero .big{letter-spacing:0;line-height:1.2}.hero .big{font-size:clamp(3rem,9vw,7.5rem)}h2{font-size:clamp(2.2rem,5.2vw,3.9rem)}`;
/* before first paint: hold the bowl for its animation, and know if today's orders are closed */
const early = `(function(d){var m=matchMedia("(prefers-reduced-motion: no-preference)").matches,c=d.documentElement;if(m){c.classList.add("intro");if(innerHeight>=540)c.classList.add("play");setTimeout(function(){if(!c.classList.contains("ready"))c.classList.remove("intro","play")},6000)}window.rkDay=function(){if((Math.floor(Date.now()/6e4)+330)%1440>${toMinutes(SHOP.lastOrder)}){var a=d.querySelectorAll(".go");a[a.length-1].textContent=c.lang=="kn"?"${TEXT.kn.orderTomorrow}":"${TEXT.en.orderTomorrow}"}}})(document)`;

const bar = lang => `<div class="bar"><div class="wrap">
  <a class="name" href="${lang === "kn" ? "/kn" : "/"}">${lang === "kn" ? SHOP.brandKn : SHOP.brand}</a>
  <button class="cart-btn" type="button" data-open-cart aria-haspopup="dialog"><span>${TEXT[lang].cart}</span><span class="count" data-count aria-hidden="true">0</span><span class="sr" data-count-sr></span></button>
</div></div>`;
const field = (L, k, id, label, input, err) => `<div class="field"><label for="${id}">${label}</label>${input}<p class="err" id="e-${k}" hidden>${err}</p></div>`;
const drawer = lang => { const L = TEXT[lang]; return `<dialog class="drawer" id="cart" aria-labelledby="h-cart"><form novalidate>
  <header><h2 id="h-cart" tabindex="-1">${L.yourCart}</h2><button class="icon" type="button" data-close-cart aria-label="${L.close}"><svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="M3 3 19 19M19 3 3 19" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg></button></header>
  <div class="scroll">
    <div class="empty" id="empty">
      <svg viewBox="0 0 640 480" aria-hidden="true"><ellipse cx="320" cy="206" rx="268" ry="72" fill="#8DB04A"/><ellipse cx="320" cy="208" rx="250" ry="60" fill="#54702A"/><path d="M52 206A268 72 0 0 0 588 206C584 330 510 438 404 452Q320 462 236 452C130 438 56 330 52 206Z" fill="#B9D27C"/><path d="M52 206A268 72 0 0 0 588 206L586 226A268 72 0 0 1 54 226Z" fill="#DCEBB4"/></svg>
      <p>${L.empty}</p>
      <button class="btn" type="button" id="see">${L.see}</button>
    </div>
    <div id="full" hidden>
      <ul class="lines" id="lines"></ul>
      <p class="limit" id="limit" hidden></p>
      ${field(L, "name", "f-name", L.name, `<input id="f-name" name="name" autocomplete="name" maxlength="80" aria-describedby="e-name">`, L.eName)}
      ${field(L, "phone", "f-phone", L.phone, `<input id="f-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" aria-describedby="e-phone">`, L.ePhone)}
      ${field(L, "area", "f-area", L.area, `<select id="f-area" name="area" aria-describedby="e-area h-area"><option value="">${L.choose}</option>${SHOP.areas.map(a => `<option value="${a.name}">${lang === "kn" ? a.kn : a.name}</option>`).join("")}<option value="Other">${L.other}</option></select><p class="hint" id="h-area" hidden>${L.otherHint}</p>`, L.eArea)}
      ${field(L, "address", "f-addr", L.address, `<textarea id="f-addr" name="address" autocomplete="street-address" rows="3" maxlength="400" aria-describedby="e-address"></textarea>`, L.eAddr)}
    </div>
  </div>
  <div class="pay" id="pay" hidden>
    <div class="total"><span>${L.total}</span><span id="total"></span></div>
    <small><span id="when"></span><br><span id="fee"></span></small>
    <button class="btn" type="submit">${L.checkout}</button>
  </div>
</form></dialog>
<div class="sr" role="status" id="say"></div>`; };
const link = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;
const footer = lang => { const kn = lang === "kn"; return `<footer><div class="wrap">
  <div><strong>${kn ? SHOP.brandKn : SHOP.brand}</strong>${kn ? "ಮನೆಯಲ್ಲೇ ಮಾಡಿದ ಗಜ್ಜರಿ ಹಲ್ವಾ, ಹುಬ್ಬಳ್ಳಿ-ಧಾರವಾಡ" : `Homemade gajar ka halwa, Hubballi-Dharwad<br><span lang="kn">${SHOP.brandKn}</span>`}
    <p class="hrs">${kn ? "ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ 9 ರಿಂದ ಸಂಜೆ 6 ರವರೆಗೆ" : "Open 9 AM to 6 PM, every day<br>Order by 4 PM for same-day delivery"}</p></div>
  <nav aria-label="${kn ? "ಪುಟಗಳು" : "Pages"}"><ul>
    <li><a href="/">${kn ? "English" : "Home"}</a></li><li><a href="/gajar-ka-halwa"${kn ? ' hreflang="en"' : ""}>Gajar ka halwa</a></li><li><a href="/bulk-orders"${kn ? ' hreflang="en"' : ""}>Bulk orders</a></li><li><a href="/delivery-areas"${kn ? ' hreflang="en"' : ""}>Delivery areas</a></li><li><a href="/kn" lang="kn" hreflang="kn">ಕನ್ನಡ</a></li>
  </ul></nav>
  <div>${kn ? "ವಾಟ್ಸ್ಆ್ಯಪ್" : "WhatsApp"}<br>${link("https://wa.me/" + SHOP.whatsapp, phoneText)}${SHOP.googleMaps ? "<br>" + link(esc(SHOP.googleMaps), "Google Maps") : ""}${SHOP.instagram ? "<br>" + link(esc(SHOP.instagram), "Instagram") : ""}${SHOP.fssai ? `<p>FSSAI ${esc(SHOP.fssai)}</p>` : ""}</div>
</div></footer>`; };

/* ---------- facts for Google, all of them also visible on the page ---------- */
const share = site + "/share.png", shopId = site + "/#business", sameAs = [SHOP.googleMaps, SHOP.instagram].filter(Boolean);
const business = {
  "@type": "FoodEstablishment", "@id": shopId, name: SHOP.brand, alternateName: SHOP.brandKn, url: site + "/", image: share,
  description: "Homemade gajar ka halwa (carrot halwa), cooked after you order.", telephone: "+" + SHOP.whatsapp,
  address: { "@type": "PostalAddress", addressLocality: "Hubballi-Dharwad", addressRegion: "Karnataka", addressCountry: "IN" },
  areaServed: SHOP.areas.map(a => a.city === a.name ? { "@type": "City", name: a.name } : { "@type": "Place", name: `${a.name}, ${a.city}` }),
  openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: SHOP.opens, closes: SHOP.closes },
  priceRange: `${money(SHOP.products[0].price)}-${money(SHOP.products.at(-1).price)}`, currenciesAccepted: "INR", paymentAccepted: "UPI, Cash", servesCuisine: "Indian sweets",
  ...(sameAs.length && { sameAs })
};
const products = page => SHOP.products.map(p => ({ "@type": "Product", "@id": `${site}/gajar-ka-halwa#${p.id}`, name: `Gajar ka halwa, ${p.name}`, description: p.note, image: PHOTOS[p.id] ? `${site}/images/${p.file || PHOTOS[p.id].file}` : share, brand: { "@type": "Brand", name: SHOP.brand },
  offers: { "@type": "Offer", price: p.price, priceCurrency: "INR", availability: "https://schema.org/InStock", url: url("/gajar-ka-halwa"), seller: { "@id": shopId } } }));
const graph = p => ({ "@context": "https://schema.org", "@graph": [business,
  ...(p.path === "/" ? [{ "@type": "WebSite", "@id": site + "/#website", url: site + "/", name: SHOP.brand, alternateName: SHOP.brandKn, publisher: { "@id": shopId } }] : []),
  ...(p.products ? products(p) : []),
  ...(p.path !== "/" ? [{ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: site + "/" }, { "@type": "ListItem", position: 2, name: p.crumb, item: url(p.path) }] }] : [])] });

/* ---------- write the site ---------- */
fs.rmSync("dist", { recursive: true, force: true });
fs.mkdirSync("dist/images", { recursive: true });
const app = [shopJs, photosJs, sharedJs, read("src/app.js")].join("\n");
const appFile = `app.${createHash("sha256").update(app).digest("hex").slice(0, 10)}.js`;
fs.writeFileSync("dist/" + appFile, app);
const pair = [["en", "/"], ["kn", "/kn"], ["x-default", "/"]];

for (const p of pages) {
  if ([...p.title].length >= 60) throw new Error(`Title of ${p.path} is ${[...p.title].length} characters`);
  const kn = p.lang === "kn";
  fs.writeFileSync(`dist/${p.path === "/" ? "index" : p.path.slice(1)}.html`, `<!DOCTYPE html>
<html lang="${p.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<link rel="canonical" href="${url(p.path)}">${p.path === "/" && SHOP.googleVerify ? `
<meta name="google-site-verification" content="${esc(SHOP.googleVerify)}">` : ""}
${p.alt ? pair.map(([l, h]) => `<link rel="alternate" hreflang="${l}" href="${url(h)}">`).join("\n") + "\n" : ""}<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SHOP.brand}">
<meta property="og:locale" content="${kn ? "kn_IN" : "en_IN"}">
<meta property="og:url" content="${url(p.path)}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:image" content="${share}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="A bowl of gajar ka halwa under the name ${SHOP.brand}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#F47A20">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<style>${latin}${css}${kn ? kannada : ""}</style>
<script>${early}</script>
<script src="/${appFile}" defer></script>
<script type="application/ld+json">${JSON.stringify(graph(p)).replace(/</g, "\\u003c")}</script>
</head>
<body>
<noscript><style>.cart-btn,.buy{display:none!important}</style><p class="noscript">${kn ? "ಆರ್ಡರ್ ಮಾಡಲು ವಾಟ್ಸ್ಆ್ಯಪ್ ಮಾಡಿ:" : "To order, message us on WhatsApp:"} ${link("https://wa.me/" + SHOP.whatsapp, phoneText)}</p></noscript>
${sprite}
${bar(p.lang)}
<main id="top">
${p.body}
</main>
${footer(p.lang)}
${drawer(p.lang)}
</body>
</html>
`);
}

let changed = new Date().toISOString().slice(0, 10);
try { changed = execFileSync("git", ["log", "-1", "--format=%cs"], { stdio: ["ignore", "pipe", "ignore"] }).toString().trim() || changed; } catch {}
const alts = pair.map(([l, h]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${url(h)}"/>`).join("");
fs.writeFileSync("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages.map(p => `<url><loc>${url(p.path)}</loc><lastmod>${changed}</lastmod>${p.alt ? alts : ""}</url>`).join("\n")}
</urlset>
`);
/* everyone may read the site; the search and AI crawlers are named so it is clear they are welcome */
const bots = ["Googlebot", "Google-Extended", "Bingbot", "OAI-SearchBot", "ChatGPT-User", "GPTBot", "PerplexityBot", "Perplexity-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "Applebot"];
fs.writeFileSync("dist/robots.txt", `User-agent: *\nAllow: /\n\n${bots.map(b => "User-agent: " + b).join("\n")}\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
fs.writeFileSync("dist/favicon.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M8 11c0-5 16-5 16 0-1 8-5 15-8 19-3-4-7-11-8-19z" fill="#F47A20"/><path d="M16 9V2M15 9l-5-6M17 9l5-6" stroke="#6E9B34" stroke-width="3" stroke-linecap="round"/></svg>`);
if (SHOP.indexNow) fs.writeFileSync(`dist/${SHOP.indexNow}.txt`, SHOP.indexNow);
fs.copyFileSync("share.png", "dist/share.png");
for (const p of Object.values(PHOTOS)) fs.copyFileSync("images/" + p.file, "dist/images/" + p.file);
console.log(`Built ${pages.length} pages for ${site}, ${Object.keys(PHOTOS).length} photos`);

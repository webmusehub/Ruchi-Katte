/* Used by both build.mjs (to write the HTML) and app.js (in the browser). */
const TEXT = {
  en: {
    cart: "Cart", items: n => n + (n === 1 ? " item" : " items"),
    yourCart: "Your cart", close: "Close cart", empty: "Your cart is empty. Pick a size to fill it.", see: "See products",
    name: "Your name", phone: "Mobile number", area: "Delivery area", choose: "Choose your area", other: "Other", otherHint: "We’ll check on WhatsApp", address: "Delivery address",
    eName: "Enter your name so we know who the order is for.", ePhone: "Enter a 10-digit mobile number so we can call about delivery.",
    eArea: "Choose the area we should deliver to.", eAddr: "Enter the address for delivery, with a landmark if you have one.",
    total: "Total", checkout: "Order on WhatsApp", each: "each", remove: "Remove", add: "Add", added: "Added",
    qty: "Quantity", less: "One less", more: "One more", addTo: n => `Add ${n} to cart`,
    limitBtn: k => k + " limit", limit: k => `That’s close to our ${k} limit for one order.`, refused: k => `Not added. One order can be up to ${k}.`,
    addedSay: (n, p, t) => `${n} × ${p} added. ${t} in cart`, lineSay: (n, p, t) => `${n} × ${p}. Total ${t}`, removed: p => p + " removed",
    orderNow: "Order now", orderTomorrow: "Order now for tomorrow", finish: "Finish your order",
    inCart: n => `You have ${n} ${n === 1 ? "item" : "items"} in your cart.`,
    lastToday: "Cooked fresh after you order. Order by 4 PM for delivery today.", lastTomorrow: "Same-day orders close at 4 PM. Order now and we’ll cook it fresh tomorrow.",
    day: { today: "today", early: "today, after we open at 9 AM", tomorrow: d => "tomorrow, " + d },
    when: (day, extra) => `Delivery ${day}. ${extra}`,
    mins: t => `Allow about ${t}.`, askTime: "We’ll confirm the time on WhatsApp.", askArea: "We’ll check your area on WhatsApp.",
    fee: c => `Delivery charge: ${c}`, askFee: "confirmed on WhatsApp"
  },
  kn: {
    cart: "ಕಾರ್ಟ್", items: n => n + " ಜಾರ್",
    yourCart: "ನಿಮ್ಮ ಕಾರ್ಟ್", close: "ಕಾರ್ಟ್ ಮುಚ್ಚಿ", empty: "ನಿಮ್ಮ ಕಾರ್ಟ್ ಖಾಲಿ ಇದೆ. ಒಂದು ಜಾರ್ ಆರಿಸಿ.", see: "ಜಾರ್‌ಗಳನ್ನು ನೋಡಿ",
    name: "ನಿಮ್ಮ ಹೆಸರು", phone: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ", area: "ಡೆಲಿವರಿ ಪ್ರದೇಶ", choose: "ನಿಮ್ಮ ಪ್ರದೇಶ ಆರಿಸಿ", other: "ಬೇರೆ ಪ್ರದೇಶ", otherHint: "ವಾಟ್ಸ್ಆ್ಯಪ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ ತಿಳಿಸುತ್ತೇವೆ", address: "ಡೆಲಿವರಿ ವಿಳಾಸ",
    eName: "ನಿಮ್ಮ ಹೆಸರು ಬರೆಯಿರಿ.", ePhone: "10 ಅಂಕಿಗಳ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಬರೆಯಿರಿ.",
    eArea: "ಡೆಲಿವರಿ ಪ್ರದೇಶ ಆರಿಸಿ.", eAddr: "ಪೂರ್ತಿ ವಿಳಾಸ ಬರೆಯಿರಿ. ಹತ್ತಿರದ ಗುರುತು ಇದ್ದರೆ ಸೇರಿಸಿ.",
    total: "ಒಟ್ಟು", checkout: "ವಾಟ್ಸ್ಆ್ಯಪ್‌ನಲ್ಲಿ ಆರ್ಡರ್ ಮಾಡಿ", each: "ಒಂದಕ್ಕೆ", remove: "ತೆಗೆಯಿರಿ", add: "ಸೇರಿಸಿ", added: "ಸೇರಿಸಲಾಗಿದೆ",
    qty: "ಸಂಖ್ಯೆ", less: "ಒಂದು ಕಡಿಮೆ ಮಾಡಿ", more: "ಒಂದು ಹೆಚ್ಚು ಮಾಡಿ", addTo: n => `${n} ಕಾರ್ಟ್‌ಗೆ ಸೇರಿಸಿ`,
    limitBtn: () => "5 ಕೆಜಿ ಮಿತಿ", limit: () => "ಒಂದು ಆರ್ಡರ್‌ಗೆ 5 ಕೆಜಿ ಮಿತಿ ಇದೆ.", refused: () => "ಸೇರಿಸಲಿಲ್ಲ. ಒಂದು ಆರ್ಡರ್‌ಗೆ 5 ಕೆಜಿ ಮಿತಿ ಇದೆ.",
    addedSay: (n, p, t) => `${n} × ${p} ಸೇರಿಸಲಾಗಿದೆ. ಕಾರ್ಟ್‌ನಲ್ಲಿ ${t}`, lineSay: (n, p, t) => `${n} × ${p}. ಒಟ್ಟು ${t}`, removed: p => p + " ತೆಗೆಯಲಾಗಿದೆ",
    orderNow: "ಈಗಲೇ ಆರ್ಡರ್ ಮಾಡಿ", orderTomorrow: "ನಾಳೆಗೆ ಆರ್ಡರ್ ಮಾಡಿ", finish: "ಆರ್ಡರ್ ಪೂರ್ಣಗೊಳಿಸಿ",
    inCart: n => `ನಿಮ್ಮ ಕಾರ್ಟ್‌ನಲ್ಲಿ ${n} ಜಾರ್ ಇದೆ.`,
    lastToday: "ಆರ್ಡರ್ ಬಂದ ನಂತರ ತಾಜಾ ಮಾಡುತ್ತೇವೆ. ಇಂದೇ ಬೇಕಾದರೆ ಸಂಜೆ 4 ಗಂಟೆಯೊಳಗೆ ಆರ್ಡರ್ ಮಾಡಿ.", lastTomorrow: "ಇಂದಿನ ಆರ್ಡರ್ ಸಂಜೆ 4 ಗಂಟೆಗೆ ಮುಗಿದಿದೆ. ಈಗ ಆರ್ಡರ್ ಮಾಡಿದರೆ ನಾಳೆ ತಾಜಾ ಮಾಡಿ ಕೊಡುತ್ತೇವೆ.",
    day: { today: "ಇಂದು", early: "ಇಂದು ಬೆಳಿಗ್ಗೆ 9 ಗಂಟೆಯ ನಂತರ", tomorrow: d => "ನಾಳೆ, " + d },
    when: (day, extra) => `ಡೆಲಿವರಿ: ${day}. ${extra}`,
    mins: () => "ಸುಮಾರು 60 ರಿಂದ 120 ನಿಮಿಷ ಬೇಕಾಗುತ್ತದೆ.", askTime: "ಸಮಯವನ್ನು ವಾಟ್ಸ್ಆ್ಯಪ್‌ನಲ್ಲಿ ತಿಳಿಸುತ್ತೇವೆ.", askArea: "ನಿಮ್ಮ ಪ್ರದೇಶವನ್ನು ವಾಟ್ಸ್ಆ್ಯಪ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸುತ್ತೇವೆ.",
    fee: c => `ಡೆಲಿವರಿ ಶುಲ್ಕ: ${c}`, askFee: "ವಾಟ್ಸ್ಆ್ಯಪ್‌ನಲ್ಲಿ ತಿಳಿಸುತ್ತೇವೆ"
  }
};
const money = n => "₹" + n.toLocaleString("en-IN");
const most = p => Math.floor(SHOP.maxGrams / p.grams);
const nameOf = (p, lang) => lang === "kn" ? p.kn.name : p.name;
const LIMIT = SHOP.maxGrams / 1000 + "kg";

/* India is always UTC+5:30, so the order cut-off is right whatever the visitor's own clock zone is */
const toMinutes = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
function orderDay(now) {
  const mins = (Math.floor(now / 6e4) + 330) % 1440, late = mins > toMinutes(SHOP.lastOrder);
  const date = new Date(now + 330 * 6e4 + (late ? 864e5 : 0));
  return { late, early: mins < toMinutes(SHOP.opens), text: loc => date.toLocaleDateString(loc, { timeZone: "UTC", weekday: "long", day: "numeric", month: "long" }) };
}

/* PHOTOS is filled in by build.mjs with the photos that really exist in the images folder */
function picture(id, lazy = true) {
  const p = PHOTOS[id];
  return `<img src="/images/${p.file}" alt="${p.alt}" width="1000" height="1000" ${lazy ? 'loading="lazy" decoding="async"' : 'fetchpriority="high"'}>`;
}
function art(id) {
  if (PHOTOS[id]) return picture(id);
  const p = SHOP.products.find(x => x.id === id);
  return `<svg viewBox="16 0 208 294" width="208" height="294" aria-hidden="true"><use href="#jar"/><text x="120" y="219" text-anchor="middle" font-size="34" font-weight="800" fill="#C94A08">${p.size}</text></svg>`;
}
const MINUS = `<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 9H15" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"/></svg>`;
const PLUS = `<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 9H15M9 3V15" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"/></svg>`;
const stepper = (name, n, max, L) => `<div class="qty" role="group" aria-label="${L.qty}, ${name}"><button type="button" data-step="-1" aria-label="${L.less}, ${name}"${n <= 1 ? " disabled" : ""}>${MINUS}</button><output>${n}</output><button type="button" data-step="1" aria-label="${L.more}, ${name}"${n >= max ? " disabled" : ""}>${PLUS}</button></div>`;

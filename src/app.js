(() => {
"use strict";
const root = document.documentElement, LANG = root.lang === "kn" ? "kn" : "en", L = TEXT[LANG];
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const motion = () => !!window.gsap && !calm.matches;
const byId = id => SHOP.products.find(p => p.id === id);
const label = p => nameOf(p, LANG);

/* ---------- drawings filled in by code ---------- */
function rng(seed) { return () => (seed = (seed * 16807) % 2147483647) / 2147483647; }
const TONES = ["#F47A20", "#FF9A4D", "#C94A08", "#F08A3A"];
$$("[data-shreds]").forEach(g => {
  const [cx, cy, rx, ry, n, seed, shape] = g.dataset.shreds.split(",");
  const r = rng(+seed * 7919), d = ["", "", "", ""];
  for (let i = 0; i < +n; i++) {
    let u, v;
    do { u = r() * 2 - 1; v = r() * 2 - 1; } while (shape !== "box" && u * u + v * v > 1);
    const a = r() * Math.PI, l = 9 + r() * 9, c = Math.cos(a) * l, s = Math.sin(a) * l * .75, b = (r() - .5) * 14;
    const x = +cx + u * rx, y = +cy + v * ry;
    d[i % 4] += `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Q${(x + b).toFixed(1)} ${(y + b).toFixed(1)} ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}`;
  }
  g.innerHTML = d.map((p, i) => `<path d="${p}" fill="none" stroke="${TONES[i]}" stroke-width="5.5" stroke-linecap="round"/>`).join("");
});
if ($("#fringe")) { // hanging fringe of grated carrot
  const r = rng(4242); let d = "";
  for (let x = 0; x < 2600; x += 15) { const h = 14 + Math.pow(r(), 1.7) * 68; d += `M${x} 0H${x + 15.5}V${h.toFixed(1)}a7.75 7.75 0 0 1-15.5 0Z`; }
  $("#fringe").setAttribute("d", d);
}
if ($("#holes")) { // grater holes
  let d = ""; for (let y = 0; y < 7; y++) for (let x = 0; x < 4; x++) d += `M${158 - y * 3 + x * (18 + y * 1.6)} ${124 + y * 27}l7 5`;
  $("#holes").innerHTML = `<path d="${d}"/>`;
}

/* the bar shows the brand only once the big heading has scrolled away */
const big = $(".hero .big");
if (big && window.IntersectionObserver) new IntersectionObserver(([e]) => $(".bar .name").classList.toggle("off", e.isIntersecting), { rootMargin: "-68px 0px 0px" }).observe(big);

/* ---------- cart ---------- */
const KEY = "halwa-cart";
function load() {
  const out = {}; let left = SHOP.maxGrams;
  try {
    const raw = JSON.parse(localStorage.getItem(KEY)) || {};
    SHOP.products.forEach(p => { const n = raw[p.id]; if (!Number.isInteger(n) || n < 1) return; const k = Math.min(n, Math.floor(left / p.grams)); if (k) { out[p.id] = k; left -= k * p.grams; } });
  } catch {}
  return out;
}
let cart = load();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch {} };
const lines = () => SHOP.products.filter(p => cart[p.id]).map(p => ({ p, n: cart[p.id] }));
/* how many more of p still fit in one order */
const room = p => Math.floor((SHOP.maxGrams - lines().reduce((a, l) => a + l.p.grams * l.n, 0)) / p.grams);
const pieces = () => lines().reduce((a, l) => a + l.n, 0);
const totalText = () => money(lines().reduce((a, x) => a + x.p.price * x.n, 0));
const say = t => { $("#say").textContent = ""; setTimeout(() => $("#say").textContent = t, 60); };
function setStepper(box, n, max) { $("output", box).textContent = n; $("[data-step='-1']", box).disabled = n <= 1; $("[data-step='1']", box).disabled = n >= max; }

function badge() { const n = pieces(); $("[data-count]").textContent = n; $("[data-count-sr]").textContent = L.items(n); }
function totals() {
  const n = pieces(), day = orderDay(Date.now());
  $("#total").textContent = totalText();
  $("#empty").hidden = n > 0; $("#full").hidden = $("#pay").hidden = n === 0;
  $("#limit").hidden = !lines().some(l => room(l.p) < 1);
  $$(".go").forEach(b => b.textContent = day.late ? L.orderTomorrow : L.orderNow);
  if ($("#last-btn")) {
    $("#last-text").textContent = n ? L.inCart(n) : day.late ? L.lastTomorrow : L.lastToday;
    $("#last-btn").textContent = n ? L.finish : day.late ? L.orderTomorrow : L.orderNow;
  }
  delivery(day);
}
/* what the cart says about delivery, from the chosen area and the time in India */
function delivery(day) {
  const v = $("#f-area").value, area = SHOP.areas.find(a => a.name === v), other = v === "Other";
  const zone = area && (area.city === "Dharwad" ? SHOP.dharwad : SHOP.hubballi);
  const when = day.late ? L.day.tomorrow(day.text(LANG === "kn" ? "kn-IN" : "en-IN")) : day.early ? L.day.early : L.day.today;
  $("#when").textContent = L.when(when, other ? L.askArea : !day.late && !day.early && zone && zone.time ? L.mins(zone.time) : L.askTime);
  $("#fee").textContent = L.fee(zone && zone.charge ? zone.charge : L.askFee);
  $("#h-area").hidden = !other;
}
function drawLines() {
  $("#lines").replaceChildren(...lines().map(({ p, n }) => {
    const li = document.createElement("li"); li.className = "line"; li.dataset.id = p.id;
    li.innerHTML = `<div class="thumb">${art(p.id)}</div><div class="what">${label(p)}<small>${money(p.price)} ${L.each}</small></div><div class="sum">${money(p.price * n)}</div><div class="ctl">${stepper(label(p), n, n + room(p), L)}<button class="rm" type="button" aria-label="${L.remove}, ${label(p)}">${L.remove}</button></div>`;
    return li;
  }));
}
/* one line's quantity changes how much room the others have */
const syncSteppers = () => $$(".line").forEach(li => { const p = byId(li.dataset.id); setStepper(li, cart[p.id], cart[p.id] + room(p)); });
function refresh() { badge(); totals(); drawLines(); }
addEventListener("storage", e => { if (e.key === KEY || e.key === null) { cart = load(); refresh(); } });
/* coming back to the tab, or with the back button, shows the current cart and the right day */
addEventListener("pageshow", e => { if (e.persisted) { cart = load(); refresh(); } });
document.addEventListener("visibilitychange", () => { if (!document.hidden) totals(); });
setInterval(totals, 30000);

$("#lines").addEventListener("click", e => {
  const li = e.target.closest(".line"), b = e.target.closest("button"); if (!li || !b) return;
  const p = byId(li.dataset.id);
  if (b.dataset.step) {
    const step = +b.dataset.step; if (step > 0 && room(p) < 1) return;
    const n = cart[p.id] = Math.max(1, cart[p.id] + step); save(); syncSteppers();
    $(".sum", li).textContent = money(p.price * n);
    if (b.disabled) $("button:not(:disabled)", li).focus();
    badge(); totals(); say(L.lineSay(n, label(p), totalText()));
  } else {
    delete cart[p.id]; save(); li.remove(); syncSteppers(); badge(); totals(); say(L.removed(label(p)));
    $("#h-cart").focus();
  }
});

/* ---------- product cards (already in the HTML) ---------- */
$$(".card[data-id]").forEach(el => {
  const p = byId(el.dataset.id), add = $(".btn", el); let n = 1, t;
  $(".qty", el).addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    n = Math.max(1, Math.min(most(p), n + +b.dataset.step)); setStepper(el, n, most(p)); if (b.disabled) $(".qty button:not(:disabled)", el).focus();
  });
  add.addEventListener("click", () => {
    const ok = addToCart(p, n, $(".art", el).firstElementChild);
    if (ok) { n = 1; setStepper(el, 1, most(p)); }
    add.textContent = ok ? L.added : L.limitBtn(LIMIT); clearTimeout(t); t = setTimeout(() => add.textContent = L.add, 1300);
  });
});
function addToCart(p, n, from) {
  if (n > room(p)) { say(L.refused(LIMIT)); return false; }
  cart[p.id] = (cart[p.id] || 0) + n; save(); totals(); drawLines();
  say(L.addedSay(n, label(p), pieces()));
  if (!motion()) { badge(); return true; }
  const a = from.getBoundingClientRect(), z = $("[data-count]").getBoundingClientRect();
  const f = document.createElement("div"); f.className = "fly"; f.setAttribute("aria-hidden", "true");
  const w = a.width, h = a.height;
  f.style.width = w + "px"; f.style.height = h + "px";
  f.append(from.cloneNode(true));
  const inner = f.firstElementChild; inner.style.width = inner.style.height = "100%";
  document.body.append(f);
  const x0 = a.left + a.width / 2 - w / 2, y0 = a.top + a.height / 2 - h / 2;
  gsap.set(f, { x: x0, y: y0 });
  gsap.timeline({ onComplete() { f.remove(); badge(); gsap.fromTo("[data-count]", { scale: 1.75 }, { scale: 1, duration: .7, ease: "elastic.out(1.1,.4)", overwrite: true }); } })
    .to(f, { scale: 1.12, duration: .14, ease: "power2.out" })
    .to(f, { x: z.left + z.width / 2 - w / 2, duration: .55, ease: "power1.in" }, .14)
    .to(f, { y: z.top + z.height / 2 - h / 2, duration: .55, ease: "back.in(1.1)" }, .14)
    .to(f, { scale: .1, rotation: 24, duration: .55, ease: "power2.in" }, .14);
  return true;
}

/* ---------- drawer ---------- */
const box = $("#cart"); let closing;
function openCart() {
  clearTimeout(closing); drawLines(); totals();
  if (!box.open) box.showModal();
  root.style.overflow = "hidden";
  box.getBoundingClientRect(); box.classList.add("on"); $("#h-cart").focus();
}
function closeCart(then) {
  box.classList.remove("on"); clearTimeout(closing);
  closing = setTimeout(() => { box.close(); root.style.overflow = ""; if (typeof then === "function") then(); }, calm.matches ? 0 : 320);
}
/* pages without product cards send people to the ones on the home page */
const toShop = () => { const s = $("#shop"); if (!s) return void (location.href = "/#shop"); s.scrollIntoView(); $("#cards .btn").focus({ preventScroll: true }); };
$("[data-open-cart]").addEventListener("click", openCart);
$("[data-close-cart]").addEventListener("click", closeCart);
box.addEventListener("cancel", e => { e.preventDefault(); closeCart(); });
box.addEventListener("click", e => { if (e.target === box) closeCart(); });
$("#see").addEventListener("click", () => closeCart(toShop));
if ($("#last-btn")) $("#last-btn").addEventListener("click", () => pieces() ? openCart() : toShop());

/* ---------- checkout ---------- */
const fields = ["#f-name", "#f-phone", "#f-area", "#f-addr"].map(s => $(s));
/* accepts 9876543210, 98765 43210, 09876543210 and +91 98765 43210; returns the 10 digits, or "" if it is not a mobile number */
const mobile = v => (v.replace(/[\s().-]/g, "").match(/^(?:\+?91|0)?([6-9]\d{9})$/) || [])[1] || "";
const check = f => { const bad = f.name === "phone" ? !mobile(f.value) : !f.value.trim(); f.setAttribute("aria-invalid", bad); $("#e-" + f.name).hidden = !bad; return !bad; };
fields.forEach(f => {
  try { f.value = sessionStorage.getItem("halwa-" + f.name) || ""; } catch {}
  f.addEventListener("input", () => { try { sessionStorage.setItem("halwa-" + f.name, f.value); } catch {} if (f.getAttribute("aria-invalid") === "true") check(f); if (f.name === "area") totals(); });
});
$("#limit").textContent = L.limit(LIMIT);
/* the message is always in English, so every order reads the same way for the shop */
$("form", box).addEventListener("submit", e => {
  e.preventDefault(); if (!pieces()) return;
  const bad = fields.filter(f => !check(f)); if (bad.length) return bad[0].focus();
  const [name, phone, area, addr] = fields.map(f => f.value.trim()), a = SHOP.areas.find(x => x.name === area), day = orderDay(Date.now());
  const text = [
    `Hi ${SHOP.brand}, I would like to order:`, "",
    ...lines().map(({ p, n }) => `${n} x ${p.name} = ${money(p.price * n)}`), "",
    `Total: ${totalText()} + delivery charge`,
    `Delivery day: ${day.late ? "Tomorrow" : "Today"}, ${day.text("en-IN")}`, "",
    `Name: ${name}`, `Mobile: ${mobile(phone)}`,
    `Area: ${!a ? "Other (please check)" : a.city === a.name ? a.name : a.name + ", " + a.city}`, `Address: ${addr}`
  ].join("\n");
  const link = document.createElement("a");
  link.href = `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`; link.target = "_blank"; link.rel = "noopener";
  document.body.append(link); link.click(); link.remove();
});
refresh();

/* ---------- motion: loaded only after the page and its text are ready ---------- */
const steam = $(".steam");
const still = () => { root.classList.remove("intro", "play"); if (steam) steam.classList.add("on"); };
const script = src => new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
const CDN = "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/";
async function loadMotion() {
  if (calm.matches) return still();
  try { await script(CDN + "gsap.min.js"); await script(CDN + "ScrollTrigger.min.js"); startMotion(); } catch { still(); }
}
if (document.readyState === "complete") loadMotion(); else addEventListener("load", loadMotion);

function startMotion() {
gsap.registerPlugin(ScrollTrigger); gsap.config({ nullTargetWarn: false }); ScrollTrigger.config({ ignoreMobileResize: true });
const mm = gsap.matchMedia();

mm.add("(prefers-reduced-motion: no-preference)", () => {
  /* hero: ingredients fall in, halwa rises, garnish lands, steam starts */
  const fall = $("#fall");
  if (fall) {
    const kinds = ["carrot", "almond", "carrot", "pista", "carrot", "almond", "pista", "carrot", "pista", "almond", "carrot", "almond"];
    const xs = [250, 400, 420, 210, 320, 300, 470, 190, 360, 160, 440, 260];
    fall.innerHTML = kinds.map(k => `<g><use href="#${k}" transform="scale(${k === "carrot" ? 1.25 : 1.6})"/></g>`).join("");
    const tl = gsap.timeline({ delay: .15, onComplete() { fall.innerHTML = ""; } });
    tl.fromTo("#mound", { y: 190 }, { y: 0, duration: 1.7, ease: "power1.inOut" }, .55);
    [...fall.children].forEach((g, i) => {
      gsap.set(g, { x: xs[i], y: -760, rotation: i * 47 });
      tl.to(g, { y: 360, duration: .85, ease: "power2.in" }, i * .12).to(g, { rotation: "+=" + (i % 2 ? 150 : -120), duration: .85, ease: "none" }, i * .12);
    });
    tl.from("#garnish > g", { y: -760, duration: .62, ease: "power2.in", stagger: .06 }, 1.65)
      .to("#mound", { scaleY: .965, transformOrigin: "50% 100%", duration: .1, yoyo: true, repeat: 1 }, 2.75)
      .add(() => steam.classList.add("on"), 2.8)
      .from(".steam", { autoAlpha: 0, duration: .8 }, 2.8);
  }
  return () => { if (steam) steam.classList.remove("on"); };
});

root.classList.remove("intro");

/* the four steps, tied to scroll */
mm.add("(prefers-reduced-motion: no-preference) and (min-height: 540px)", () => {
  if (!$(".track")) return;
  root.classList.add("play", "ready");
  const steps = $$(".step"), bars = $$(".meter b");
  const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ".track", start: "top top", end: "bottom bottom", scrub: .4 } });
  steps.forEach((s, i) => {
    if (i) tl.fromTo(s, { autoAlpha: 0, yPercent: 8 }, { autoAlpha: 1, yPercent: 0, duration: .12 }, i);
    if (i < 3) tl.to(s, { autoAlpha: 0, yPercent: -8, duration: .1 }, i + .9);
    tl.fromTo(bars[i], { scaleX: 0 }, { scaleX: 1, duration: 1 }, i);
  });
  // 1 grate
  tl.fromTo("#grate", { x: -14, y: -34 }, { keyframes: { x: [-14, 22, -14, 22, -14, 22, -14], y: [-34, 62, -34, 62, -34, 62, -34] }, duration: .8, ease: "none" }, .03)
    .fromTo("#pile", { scaleY: .06, scaleX: .5, transformOrigin: "50% 100%" }, { scaleY: 1, scaleX: 1, duration: .78 }, .05)
  // 2 milk
    .fromTo("#jug", { attr: { transform: "rotate(0)" } }, { attr: { transform: "rotate(-100)" }, duration: .24 }, 1.1)
    .fromTo("#pour", { strokeDashoffset: 1.1 }, { strokeDashoffset: 0, duration: .1 }, 1.32)
    .fromTo(["#milk", "#floaters"], { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: .42 }, 1.4)
  // 3 cook
    .fromTo("#cooked", { opacity: 0 }, { opacity: 1, duration: .7 }, 2.12)
    .fromTo("#stir", { x: -62 }, { keyframes: { x: [-62, 30, -62, 30, -62, 0] }, duration: .8, ease: "none" }, 2.06)
    .fromTo("#flames", { scaleY: .7, transformOrigin: "50% 100%" }, { keyframes: { scaleY: [.7, 1.1, .8, 1.1, .85, 1] }, duration: .8, ease: "none" }, 2.06)
    .fromTo("#cooksteam path", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: .4, stagger: .15 }, 2.25)
  // 4 pack
    .fromTo("#fillr", { attr: { y: 290 } }, { attr: { y: 80 }, duration: .4 }, 3.08)
    .fromTo("#lid", { y: -96, rotation: -12, transformOrigin: "50% 50%" }, { y: 0, rotation: 0, duration: .22, ease: "power2.in" }, 3.46)
    .fromTo("#lab", { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: .16, ease: "back.out(1.6)" }, 3.7);
  return () => root.classList.remove("play", "ready");
});

/* cards tilt towards the pointer */
mm.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", () => {
  const off = $$(".card").map(c => {
    const rx = gsap.quickTo(c, "rotationX", { duration: .4, ease: "power2.out" }), ry = gsap.quickTo(c, "rotationY", { duration: .4, ease: "power2.out" });
    const move = e => { const b = c.getBoundingClientRect(); ry(((e.clientX - b.left) / b.width - .5) * 9); rx((.5 - (e.clientY - b.top) / b.height) * 7); };
    const out = () => { rx(0); ry(0); };
    c.addEventListener("pointermove", move); c.addEventListener("pointerleave", out);
    return () => { c.removeEventListener("pointermove", move); c.removeEventListener("pointerleave", out); };
  });
  return () => off.forEach(f => f());
});
ScrollTrigger.sort(); ScrollTrigger.refresh();
}
})();

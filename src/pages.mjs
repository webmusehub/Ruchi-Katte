/* The words on each page. Prices, phone, areas and hours come from shop.js, never typed here. */
export default function pages({ SHOP, money, slot, cards, steps, art, esc, phoneText }) {
  const [p250, p500, p1000] = SHOP.products, rs = p => money(p.price);
  const wa = text => `https://wa.me/${SHOP.whatsapp}${text ? "?text=" + encodeURIComponent(text) : ""}`;
  const waLink = `<a href="${wa()}" target="_blank" rel="noopener">${phoneText}</a>`;
  const hub = SHOP.areas.filter(a => a.city === "Hubballi"), hubNames = hub.map(a => a.name).slice(0, -1).join(", ") + " and " + hub.at(-1).name;
  const onWa = "Confirmed on WhatsApp";
  const timeD = SHOP.dharwad.time || onWa, timeH = SHOP.hubballi.time || onWa, feeD = SHOP.dharwad.charge || onWa, feeH = SHOP.hubballi.charge || onWa;
  const qa = list => list.map(([q, a]) => `<details><summary>${q}<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10H17M10 3V17" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg></summary><p>${a}</p></details>`).join("\n    ");
  const hours = "Open 9 AM to 6 PM, every day. Order by 4 PM for same-day delivery.";
  const kg = n => money(p1000.price * n);

  const hero = (promise, go, hrs) => `<section class="hero"><div class="wrap">
  <h1><span class="big">${promise.brand}</span> <span class="promise">${promise.text}</span></h1>
  <div class="order"><a class="btn go" href="#shop">${go}</a><script>rkDay()</script><p class="hours">${hrs}</p></div>
  <div class="bowl">${slot("hero")}</div>
</div></section>`;
  const make = (title, list) => `<section class="make" id="make" aria-labelledby="h-make">
  <div class="track"><div class="pin wrap">
    <h2 id="h-make">${title}</h2>
    ${steps(list)}
    <div class="meter" aria-hidden="true"><i><b></b></i><i><b></b></i><i><b></b></i><i><b></b></i></div>
  </div></div>
  <div class="fringe" aria-hidden="true"><svg width="2600" height="96"><path id="fringe" fill="#F47A20"/></svg></div>
</section>`;
  const last = title => `<section class="last"><div class="wrap">
  <h2>${title.h}</h2>
  <p id="last-text">${title.p}</p>
  <button class="btn dark" type="button" id="last-btn">${title.b}</button>
</div></section>`;
  const head = (crumb, h1, lead, cta, pic) => `<section class="page-head"><div class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li aria-current="page">${crumb}</li></ol></nav>
  <div class="top"><div><h1>${h1}</h1><p class="lead">${lead}</p>${cta}</div>
  <div class="pic">${pic}</div></div></div>
  <div class="fringe" aria-hidden="true"><svg width="2600" height="96"><path id="fringe" fill="#F47A20"/></svg></div>
</section>`;
  const order = href => `<a class="btn dark go" href="${href}">Order now</a><script>rkDay()</script><p class="hours" style="margin-left:0">${hours}</p>`;
  const priceTable = `<table class="tbl"><caption>Gajar ka halwa prices at Ruchi Katte. Delivery is extra.</caption>
<thead><tr><th scope="col">Size</th><th scope="col" class="num">Price</th><th scope="col" class="num">Per 100g</th></tr></thead><tbody>
${SHOP.products.map(p => `<tr><th scope="row">${p.name}</th><td class="num">${rs(p)}</td><td class="num">${money(p.price / p.grams * 100)}</td></tr>`).join("\n")}</tbody></table>`;
  const deliveryTable = `<table class="tbl"><caption>Where we deliver, how long it takes and what it costs.</caption>
<thead><tr><th scope="col">Area</th><th scope="col">Delivery time</th><th scope="col">Delivery charge</th></tr></thead><tbody>
<tr><th scope="row">Dharwad city</th><td>${timeD}</td><td>${feeD}</td></tr>
${hub.map(a => `<tr><th scope="row">${a.name}, Hubballi</th><td>${timeH}</td><td>${feeH}</td></tr>`).join("\n")}</tbody></table>`;

  const home = {
    path: "/", lang: "en", alt: true,
    title: "Gajar Ka Halwa in Hubballi-Dharwad | Ruchi Katte",
    desc: `Homemade gajar ka halwa (carrot halwa) cooked after you order. ${rs(p250)} to ${rs(p1000)}. Home delivery in Dharwad and Hubli up to Vidyanagar. Order on WhatsApp.`,
    products: true,
    body: `${hero({ brand: SHOP.brand, text: 'Homemade gajar ka halwa in <span class="nb">Hubballi-Dharwad</span>' }, "Order now", hours)}
<section class="about-line" aria-label="About Ruchi Katte in short"><div class="wrap">
  <p>Ruchi Katte makes homemade gajar ka halwa (carrot halwa) in Hubballi-Dharwad, Karnataka, and cooks it after you order: ${rs(p250)} for 250g, ${rs(p500)} for 500g and ${rs(p1000)} for 1kg. We deliver in Dharwad, and in Hubballi (Hubli) up to Vidyanagar BRTS, and you order on this page or on WhatsApp at ${waLink}.</p>
</div></section>
${make("How it’s made", [
      ["1. Grate the carrots", "Fresh carrots, washed, peeled and grated."],
      ["2. Pour in the milk", "The carrots go into the kadhai with milk."],
      ["3. Cook it slowly", "Stirred on a low flame until the milk thickens."],
      ["4. Pack the jar", "Packed as soon as it is cooked, then brought to you."]])}
<section class="shop" id="shop" aria-labelledby="h-shop"><div class="wrap">
  <h2 id="h-shop">Pick your size</h2>
  ${cards("en")}
  <p style="margin-top:22px">See the <a href="/gajar-ka-halwa" style="color:inherit;font-weight:700">ingredients and shelf life of our gajar ka halwa</a>, or plan a <a href="/bulk-orders" style="color:inherit;font-weight:700">bulk order up to 5kg</a>.</p>
</div></section>
<section class="facts" aria-labelledby="h-facts"><div class="wrap">
  <h2 id="h-facts">Delivery and storage</h2>
  <dl>
    <div><dt>Where we deliver</dt><dd>Dharwad, and Hubballi up to Vidyanagar BRTS. <a href="/delivery-areas">See all delivery areas</a></dd></div>
    <div><dt>Order hours</dt><dd>9 AM to 6 PM, every day. Order by 4 PM for same-day delivery.</dd></div>
    <div><dt>Delivery time</dt><dd>Dharwad: ${SHOP.dharwad.time ? "about " + SHOP.dharwad.time + ", because we cook it fresh after you order" : "we confirm it on WhatsApp"}. Hubballi: ${SHOP.hubballi.time ? "about " + SHOP.hubballi.time : "we confirm the time on WhatsApp"}.</dd></div>
    <div><dt>Delivery charge</dt><dd>${SHOP.dharwad.charge || SHOP.hubballi.charge ? `Dharwad: ${feeD}. Hubballi: ${feeH}.` : "Depends on your area. We’ll confirm it on WhatsApp."}</dd></div>
    <div><dt>Shelf life</dt><dd>2 days at room temperature, or 3 to 4 days in the fridge.</dd></div>
    <div><dt>How to store it</dt><dd>Keep it in the fridge if you won’t finish it in 2 days.</dd></div>
  </dl>
</div></section>
${SHOP.about ? `<section class="sec" style="padding-top:80px;padding-bottom:0" id="about"><div class="wrap"><h2>About Ruchi Katte</h2><p>${esc(SHOP.about)}</p></div></section>` : ""}
<section class="faq" aria-labelledby="h-faq"><div class="wrap">
  <h2 id="h-faq">Questions</h2>
  <div class="list">
    ${qa([
      ["Where can I buy gajar ka halwa in Hubli-Dharwad?", "You can buy homemade gajar ka halwa from Ruchi Katte. We cook it after you order and deliver in Dharwad, and in Hubballi up to Vidyanagar BRTS. Pick a size on this page and send the order on WhatsApp."],
      ["Do you make other homemade sweets in Hubli-Dharwad?", 'Not yet. Gajar ka halwa, also called gajar halwa or carrot halwa, is the one sweet we sell, and we cook it after you order. For a party or an office, see <a href="/bulk-orders">bulk sweet orders up to 5kg</a>.'],
      ["What is the price of 1kg gajar ka halwa?", `1kg of gajar ka halwa costs ${rs(p1000)} at Ruchi Katte. A 500g jar is ${rs(p500)} and a 250g jar is ${rs(p250)}. Delivery is extra, and we confirm the charge for your area on WhatsApp.`],
      ["Is it homemade?", 'Yes. We make it at home with fresh carrots, milk, ghee, sugar, almonds and pistachios, and we start cooking after you order. <a href="/gajar-ka-halwa">Read how we make it</a>.'],
      ["How long does it stay fresh?", "It stays fresh for 2 days at room temperature, or 3 to 4 days in the fridge. Put it in the fridge if you won’t finish it in 2 days."],
      ["Do you deliver to Hubli?", `Yes, we deliver in Hubballi up to Vidyanagar BRTS stop, from 9 AM to 6 PM. That covers ${hubNames}. We do not deliver beyond Vidyanagar yet. <a href="/delivery-areas">See home delivery areas</a>.`],
      ["Can I order for a function?", 'Yes, up to 5kg in one order, for birthdays, weddings, offices and other functions. Send us the date, time and area on WhatsApp. <a href="/bulk-orders">See bulk orders</a>.'],
      ["How do I order?", "Add a jar to your cart, fill in your name, mobile number, area and address, then tap “Order on WhatsApp”. WhatsApp opens with your order already typed. Press send and we’ll reply there."],
      ["How do I pay?", "By UPI or cash."],
      ["What is in the halwa?", "Fresh carrots, milk, ghee, sugar, almonds and pistachios. It contains milk and nuts. If you have any allergy, ask us on WhatsApp before you order."]])}
  </div>
</div></section>
${last({ h: "Bring home the halwa", p: "Cooked fresh after you order. Order by 4 PM for same-day delivery.", b: "Order now" })}`
  };

  const halwa = {
    path: "/gajar-ka-halwa", lang: "en", crumb: "Gajar ka halwa", products: true,
    title: "Homemade Gajar Ka Halwa: Price, Ingredients | Ruchi Katte",
    desc: `What goes into our homemade gajar ka halwa, how we cook it, how long it keeps, and the price of 250g (${rs(p250)}), 500g (${rs(p500)}) and 1kg (${rs(p1000)}) jars.`,
    body: `${head("Gajar ka halwa", "Homemade gajar ka halwa", `Grated carrots cooked slowly in milk, with ghee, sugar, almonds and pistachios. A 250g jar is ${rs(p250)}, 500g is ${rs(p500)} and 1kg is ${rs(p1000)}.`, order("#shop"), slot("hero", true))}
<section class="sec first"><div class="wrap two">
  <div><h2>What it is</h2>
    <p>Gajar ka halwa is an Indian sweet made by cooking grated carrots in milk until the milk thickens around them. People also call it carrot halwa, gajar halwa or, in Kannada, <span lang="kn">ಗಜ್ಜರಿ ಹಲ್ವಾ</span>.</p>
    <p>Ours is homemade in Hubballi-Dharwad. We cook it after your order comes in, not days before.</p></div>
  <div><h2>Price</h2>${priceTable}</div>
</div></section>
<section class="pale"><div class="wrap two sec" style="padding-bottom:0">
  <div><h2>Ingredients</h2>
    <ul><li>Fresh carrots</li><li>Milk</li><li>Ghee</li><li>Sugar</li><li>Almonds</li><li>Pistachios</li></ul>
    <h3>Allergies</h3><p>It contains milk and nuts (almonds and pistachios). If you have any allergy, ask us on WhatsApp before you order.</p></div>
  <div><h2>How we make it</h2>
    <ol class="plain"><li>We wash, peel and grate fresh carrots.</li><li>The grated carrot goes into a kadhai with milk.</li><li>We stir it on a low flame until the milk thickens.</li><li>It is packed in a jar as soon as it is cooked, then brought to you.</li></ol></div>
</div></section>
<section class="sec"><div class="wrap">
  <h2>How long it keeps</h2>
  <table class="tbl"><caption>Shelf life of our gajar ka halwa</caption><thead><tr><th scope="col">Where you keep it</th><th scope="col">Stays fresh for</th></tr></thead><tbody><tr><th scope="row">Room temperature</th><td>2 days</td></tr><tr><th scope="row">In the fridge</th><td>3 to 4 days</td></tr></tbody></table>
  <p style="margin-top:18px">If you won’t finish it in 2 days, put it in the fridge on the day it arrives.</p>
</div></section>
<section class="sec shop-in" id="shop"><div class="wrap">
  <h2>Order a jar</h2>
  ${cards("en")}
  <p style="margin-top:22px">Not sure we reach you? Check the <a href="/delivery-areas">delivery areas in Dharwad and Hubballi</a>. Need more than a few jars? See <a href="/bulk-orders">bulk orders</a>.</p>
</div></section>`
  };

  const bulkMsg = `Hi ${SHOP.brand}, I would like a bulk order of gajar ka halwa.\n\nQuantity (up to 5kg):\nOccasion:\nDate and time:\nArea:\nName:`;
  const bulk = {
    path: "/bulk-orders", lang: "en", crumb: "Bulk orders",
    title: "Bulk Sweet Orders in Hubli-Dharwad up to 5kg | Ruchi Katte",
    desc: `Order up to 5kg of homemade gajar ka halwa for a birthday, wedding function or office in Hubli-Dharwad. 5kg costs ${kg(5)} in 1kg jars. Ask on WhatsApp.`,
    body: `${head("Bulk orders", "Bulk gajar ka halwa for functions", `Order up to 5kg of homemade halwa for a birthday, a wedding function or your office. 5kg in 1kg jars costs ${kg(5)}, plus delivery.`, `<a class="btn dark" href="${esc(wa(bulkMsg))}" target="_blank" rel="noopener">Ask on WhatsApp</a>`,
      `<div class="slot">${slot("bulk") || `<div class="trio" role="img" aria-label="Three jars of gajar ka halwa: 250g, 500g and 1kg">${SHOP.products.map(p => art(p.id)).join("")}</div>`}</div>`)}
<section class="sec first"><div class="wrap">
  <h2>What 5kg looks like</h2>
  <table class="tbl"><caption>Three ways to order 5kg, our limit for one order. Delivery is extra.</caption>
  <thead><tr><th scope="col">Jars</th><th scope="col">Good for</th><th scope="col" class="num">Price</th></tr></thead><tbody>
  ${[[p1000, "Serving guests from one table"], [p500, "One jar for each family"], [p250, "One jar for each guest to take home"]].map(([p, use]) => { const n = SHOP.maxGrams / p.grams; return `<tr><th scope="row">${n} × ${p.name}</th><td>${use}</td><td class="num">${money(n * p.price)}</td></tr>`; }).join("\n  ")}</tbody></table>
  <p style="margin-top:18px">You can mix sizes, as long as the order stays within 5kg.</p>
</div></section>
<section class="pale"><div class="wrap sec" style="padding-bottom:0">
  <h2>What are you planning?</h2>
  <div class="two">
    <div><h3>Birthdays</h3><p>1kg jars are easy to open and serve next to the cake. Tell us when the party starts, so we can plan the cooking around it.</p>
    <h3>Weddings and family functions</h3><p>With a 5kg limit, we suit the smaller events: a haldi, an engagement at home, a naming ceremony or a housewarming. 250g jars also work as something sweet for guests to take home.</p></div>
    <div><h3>Offices</h3><p>For a team treat or a festival at work, 250g jars mean nobody has to share a spoon. We take orders from 9 AM to 6 PM, every day.</p>
    <h3>Bigger than 5kg?</h3><p>5kg is the most we can make in one order right now.</p></div>
  </div>
</div></section>
<section class="sec"><div class="wrap">
  <h2>How to place a bulk order</h2>
  <ol class="plain"><li>Message us on WhatsApp at ${waLink} with the quantity, date, time and area.</li><li>We reply to confirm that we can make it, and the delivery charge.</li><li>Pay by UPI or cash.</li></ol>
  <p style="margin-top:18px">We cook after you order, and same-day orders close at 4 PM. For a function, message us before the day. We deliver in Dharwad, and in <a href="/delivery-areas">Hubballi up to Vidyanagar BRTS</a>. The halwa contains milk and nuts, so do check the <a href="/gajar-ka-halwa">ingredients</a> with your guests in mind.</p>
  <p class="cta" style="margin-top:24px;max-width:none"><a class="btn" href="${esc(wa(bulkMsg))}" target="_blank" rel="noopener">Ask on WhatsApp</a><a href="/#shop">Or add jars to your cart</a></p>
</div></section>`
  };

  const delivery = {
    path: "/delivery-areas", lang: "en", crumb: "Delivery areas",
    title: "Gajar Halwa Home Delivery, Dharwad & Hubli | Ruchi Katte",
    desc: `Gajar halwa home delivery in Dharwad city and in Hubli up to Vidyanagar BRTS stop. 9 AM to 6 PM, every day. See areas, times and charges.`,
    body: `${head("Delivery areas", "Gajar halwa home delivery in Dharwad and Hubli", "We deliver in Dharwad city, and in Hubballi along the BRTS route up to Vidyanagar stop, from 9 AM to 6 PM every day.", order("/#shop"),
      `<ol class="route" aria-label="Our delivery route, from Dharwad to Vidyanagar"><li>Dharwad<small>All of Dharwad city</small></li>${hub.map((a, i) => `<li>${a.name}<small>Hubballi${i === hub.length - 1 ? ", our last stop" : ""}</small></li>`).join("")}</ol>`)}
<section class="sec first"><div class="wrap">
  <h2>Areas, time and charges</h2>
  ${deliveryTable}
</div></section>
<section class="pale"><div class="wrap sec two" style="padding-bottom:0">
  <div><h2>When will it reach me?</h2>
    <p>Order between 9 AM and 4 PM and we cook and deliver the same day. ${SHOP.dharwad.time ? `In Dharwad that takes about ${SHOP.dharwad.time}, including the cooking.` : ""} ${SHOP.hubballi.time ? `In Hubballi, allow about ${SHOP.hubballi.time}.` : "For Hubballi, we confirm the time on WhatsApp when you order."}</p>
    <p>After 4 PM, you can still order here. We cook it the next day.</p></div>
  <div><h2>Outside these areas</h2>
    <p>We do not deliver beyond Vidyanagar in Hubballi yet. If you are just off the route, choose “Other” as your area in the cart and we’ll check on WhatsApp.</p>
    <p>You can also ask first, at ${waLink}.</p></div>
</div></section>
<section class="sec"><div class="wrap">
  <h2>What can I order?</h2>
  <p>Homemade gajar ka halwa in <a href="/#shop">250g, 500g and 1kg jars</a>, from ${rs(p250)}. See the <a href="/gajar-ka-halwa">ingredients and shelf life</a>, or <a href="/bulk-orders">order up to 5kg for a function</a>.</p>
</div></section>`
  };

  const hubKn = hub.map(a => a.kn).slice(0, -1).join(", ") + " ಮತ್ತು " + hub.at(-1).kn;
  const knWa = "ವಾಟ್ಸ್ಆ್ಯಪ್‌ನಲ್ಲಿ ತಿಳಿಸುತ್ತೇವೆ", knTime = SHOP.dharwad.time ? "60 ರಿಂದ 120 ನಿಮಿಷ" : knWa;
  const kn = {
    path: "/kn", lang: "kn", alt: true, crumb: "ಕನ್ನಡ", products: true,
    title: "ಗಜ್ಜರಿ ಹಲ್ವಾ ಧಾರವಾಡ, ಹುಬ್ಬಳ್ಳಿ | ರುಚಿ ಕಟ್ಟೆ",
    desc: `ಆರ್ಡರ್ ಬಂದ ನಂತರ ಮನೆಯಲ್ಲೇ ಮಾಡುವ ಗಜ್ಜರಿ ಹಲ್ವಾ. ${rs(p250)} ರಿಂದ ${rs(p1000)}. ಧಾರವಾಡ ಮತ್ತು ಹುಬ್ಬಳ್ಳಿಯ ವಿದ್ಯಾನಗರದವರೆಗೆ ಹೋಮ್ ಡೆಲಿವರಿ.`,
    body: `${hero({ brand: SHOP.brandKn, text: "ಹುಬ್ಬಳ್ಳಿ-ಧಾರವಾಡದಲ್ಲಿ ಮನೆಯಲ್ಲೇ ಮಾಡಿದ ಗಜ್ಜರಿ ಹಲ್ವಾ" }, "ಈಗಲೇ ಆರ್ಡರ್ ಮಾಡಿ", "ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ 9 ರಿಂದ ಸಂಜೆ 6 ರವರೆಗೆ. ಇಂದೇ ಬೇಕಾದರೆ ಸಂಜೆ 4 ಗಂಟೆಯೊಳಗೆ ಆರ್ಡರ್ ಮಾಡಿ.")}
<section class="about-line" aria-label="ಸಂಕ್ಷಿಪ್ತ ಮಾಹಿತಿ"><div class="wrap">
  <p>ರುಚಿ ಕಟ್ಟೆ (Ruchi Katte) ಹುಬ್ಬಳ್ಳಿ-ಧಾರವಾಡದಲ್ಲಿ ಆರ್ಡರ್ ಬಂದ ನಂತರ ಮನೆಯಲ್ಲೇ ತಾಜಾ ಗಜ್ಜರಿ ಹಲ್ವಾ ಮಾಡುತ್ತದೆ: 250 ಗ್ರಾಂಗೆ ${rs(p250)}, 500 ಗ್ರಾಂಗೆ ${rs(p500)}, 1 ಕೆಜಿಗೆ ${rs(p1000)}. ಧಾರವಾಡದಲ್ಲಿ ಮತ್ತು ಹುಬ್ಬಳ್ಳಿಯ ವಿದ್ಯಾನಗರ BRTS ನಿಲ್ದಾಣದವರೆಗೆ ಡೆಲಿವರಿ ಇದೆ; ಈ ಪುಟದಲ್ಲಿ ಅಥವಾ ವಾಟ್ಸ್ಆ್ಯಪ್‌ನಲ್ಲಿ ${waLink} ಆರ್ಡರ್ ಮಾಡಿ.</p>
</div></section>
${make("ಹೇಗೆ ಮಾಡುತ್ತೇವೆ", [
      ["1. ಗಜ್ಜರಿ ತುರಿಯುತ್ತೇವೆ", "ತಾಜಾ ಗಜ್ಜರಿಯನ್ನು ತೊಳೆದು, ಸಿಪ್ಪೆ ತೆಗೆದು ತುರಿಯುತ್ತೇವೆ."],
      ["2. ಹಾಲು ಹಾಕುತ್ತೇವೆ", "ಗಜ್ಜರಿ ತುರಿಯನ್ನು ಹಾಲಿನ ಜೊತೆ ಬಾಣಲೆಗೆ ಹಾಕುತ್ತೇವೆ."],
      ["3. ನಿಧಾನವಾಗಿ ಬೇಯಿಸುತ್ತೇವೆ", "ಹಾಲು ಗಟ್ಟಿಯಾಗುವವರೆಗೆ ಸಣ್ಣ ಉರಿಯಲ್ಲಿ ಕೈಯಾಡಿಸುತ್ತೇವೆ."],
      ["4. ಜಾರ್‌ಗೆ ತುಂಬುತ್ತೇವೆ", "ಹಲ್ವಾ ಸಿದ್ಧವಾದ ಕೂಡಲೇ ಪ್ಯಾಕ್ ಮಾಡಿ ನಿಮಗೆ ತಲುಪಿಸುತ್ತೇವೆ."]])}
<section class="shop" id="shop" aria-labelledby="h-shop"><div class="wrap">
  <h2 id="h-shop">ನಿಮಗೆ ಎಷ್ಟು ಬೇಕು?</h2>
  ${cards("kn")}
</div></section>
<section class="facts" aria-labelledby="h-facts"><div class="wrap">
  <h2 id="h-facts">ಡೆಲಿವರಿ ಮಾಹಿತಿ</h2>
  <table class="tbl" style="--pista:#8DB04A;margin-top:26px"><caption>ಎಲ್ಲಿಗೆ ಡೆಲಿವರಿ ಇದೆ, ಎಷ್ಟು ಸಮಯ ಬೇಕು</caption>
  <thead><tr><th scope="col">ಪ್ರದೇಶ</th><th scope="col">ಸಮಯ</th><th scope="col">ಶುಲ್ಕ</th></tr></thead><tbody>
  <tr><th scope="row">ಧಾರವಾಡ ನಗರ</th><td>${knTime}</td><td>${SHOP.dharwad.charge || knWa}</td></tr>
  <tr><th scope="row">ಹುಬ್ಬಳ್ಳಿ: ${hubKn}</th><td>${SHOP.hubballi.time || knWa}</td><td>${SHOP.hubballi.charge || knWa}</td></tr></tbody></table>
  <p style="margin-top:18px">ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ 9 ರಿಂದ ಸಂಜೆ 6 ರವರೆಗೆ ತೆರೆದಿರುತ್ತದೆ. ಸಂಜೆ 4 ಗಂಟೆಯ ನಂತರ ಬಂದ ಆರ್ಡರ್‌ಗಳನ್ನು ಮರುದಿನ ತಲುಪಿಸುತ್ತೇವೆ.</p>
</div></section>
${SHOP.aboutKn ? `<section class="sec" style="padding-top:80px;padding-bottom:0" id="about"><div class="wrap"><h2>ನಮ್ಮ ಬಗ್ಗೆ</h2><p>${esc(SHOP.aboutKn)}</p></div></section>` : ""}
<section class="faq" aria-labelledby="h-faq"><div class="wrap">
  <h2 id="h-faq">ಪ್ರಶ್ನೆಗಳು</h2>
  <div class="list">
    ${qa([
      ["ಹುಬ್ಬಳ್ಳಿ-ಧಾರವಾಡದಲ್ಲಿ ಗಜ್ಜರಿ ಹಲ್ವಾ ಎಲ್ಲಿ ಸಿಗುತ್ತದೆ?", "ಮನೆಯಲ್ಲೇ ಮಾಡಿದ ಗಜ್ಜರಿ ಹಲ್ವಾ ರುಚಿ ಕಟ್ಟೆಯಲ್ಲಿ ಸಿಗುತ್ತದೆ. ಧಾರವಾಡದಲ್ಲಿ ಮತ್ತು ಹುಬ್ಬಳ್ಳಿಯ ವಿದ್ಯಾನಗರ BRTS ನಿಲ್ದಾಣದವರೆಗೆ ಮನೆಗೇ ತಲುಪಿಸುತ್ತೇವೆ."],
      ["1 ಕೆಜಿ ಗಜ್ಜರಿ ಹಲ್ವಾ ಬೆಲೆ ಎಷ್ಟು?", `1 ಕೆಜಿಗೆ ${rs(p1000)}. 500 ಗ್ರಾಂಗೆ ${rs(p500)}, 250 ಗ್ರಾಂಗೆ ${rs(p250)}. ಡೆಲಿವರಿ ಶುಲ್ಕ ಪ್ರತ್ಯೇಕ. ಅದನ್ನು ವಾಟ್ಸ್ಆ್ಯಪ್‌ನಲ್ಲಿ ತಿಳಿಸುತ್ತೇವೆ.`],
      ["ಹಲ್ವಾದಲ್ಲಿ ಏನೇನು ಇದೆ?", "ತಾಜಾ ಗಜ್ಜರಿ, ಹಾಲು, ತುಪ್ಪ, ಸಕ್ಕರೆ, ಬಾದಾಮಿ ಮತ್ತು ಪಿಸ್ತಾ. ಇದರಲ್ಲಿ ಹಾಲು ಮತ್ತು ಬೀಜಗಳು ಇವೆ. ಅಲರ್ಜಿ ಇದ್ದರೆ ಆರ್ಡರ್ ಮಾಡುವ ಮೊದಲು ನಮ್ಮನ್ನು ಕೇಳಿ."],
      ["ಎಷ್ಟು ದಿನ ಚೆನ್ನಾಗಿರುತ್ತದೆ?", "ಹೊರಗೆ ಇಟ್ಟರೆ 2 ದಿನ, ಫ್ರಿಜ್‌ನಲ್ಲಿ ಇಟ್ಟರೆ 3 ರಿಂದ 4 ದಿನ ಚೆನ್ನಾಗಿರುತ್ತದೆ."],
      ["ಕಾರ್ಯಕ್ರಮಕ್ಕೆ ಆರ್ಡರ್ ಮಾಡಬಹುದೇ?", "ಹೌದು. ಹುಟ್ಟುಹಬ್ಬ, ಮದುವೆ ಅಥವಾ ಆಫೀಸ್ ಕಾರ್ಯಕ್ರಮಕ್ಕೆ ಒಂದು ಆರ್ಡರ್‌ನಲ್ಲಿ 5 ಕೆಜಿವರೆಗೆ ಮಾಡಿ ಕೊಡುತ್ತೇವೆ. ದಿನಾಂಕ, ಸಮಯ ಮತ್ತು ಪ್ರದೇಶವನ್ನು ವಾಟ್ಸ್ಆ್ಯಪ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿ."],
      ["ಹಣ ಹೇಗೆ ಕೊಡುವುದು?", "UPI ಅಥವಾ ನಗದು."]])}
  </div>
</div></section>
${last({ h: "ಹಲ್ವಾ ಮನೆಗೆ ತರಿಸಿ", p: "ಆರ್ಡರ್ ಬಂದ ನಂತರ ತಾಜಾ ಮಾಡುತ್ತೇವೆ. ಇಂದೇ ಬೇಕಾದರೆ ಸಂಜೆ 4 ಗಂಟೆಯೊಳಗೆ ಆರ್ಡರ್ ಮಾಡಿ.", b: "ಈಗಲೇ ಆರ್ಡರ್ ಮಾಡಿ" })}`
  };
  return [home, halwa, bulk, delivery, kn];
}

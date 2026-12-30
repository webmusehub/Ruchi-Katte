/* =====================================================================
   YOUR SHOP DETAILS. This is the only file you need to edit.
   Every page, the cart, the WhatsApp message and the Google data use it,
   so prices, phone and areas always match everywhere.
   Anything left as "" stays hidden on the site.
   ===================================================================== */
const SHOP = {
  brand: "Ruchi Katte",
  brandKn: "ರುಚಿ ಕಟ್ಟೆ",
  whatsapp: "917892489273",      // 91 followed by your 10 digits, no + or spaces

  products: [
    { id: "jar250",  size: "250g", grams: 250,  price: 125, name: "250g jar", note: "A small jar of homemade carrot halwa.",
      kn: { name: "250 ಗ್ರಾಂ ಜಾರ್", note: "ಮನೆಯಲ್ಲೇ ಮಾಡಿದ ಗಜ್ಜರಿ ಹಲ್ವಾದ ಚಿಕ್ಕ ಜಾರ್." } },
    { id: "jar500",  size: "500g", grams: 500,  price: 240, name: "500g jar", note: "Twice the halwa, for sharing at home.",
      kn: { name: "500 ಗ್ರಾಂ ಜಾರ್", note: "ಮನೆಮಂದಿ ಹಂಚಿಕೊಂಡು ತಿನ್ನಲು." } },
    { id: "jar1000", size: "1kg",  grams: 1000, price: 500, name: "1kg jar",  note: "Our biggest jar, for family get-togethers.",
      kn: { name: "1 ಕೆಜಿ ಜಾರ್", note: "ಕುಟುಂಬದ ಕಾರ್ಯಕ್ರಮಗಳಿಗೆ ದೊಡ್ಡ ಜಾರ್." } }
  ],
  maxGrams: 5000,                // the most one order can weigh: 5000 is 5kg

  /* Opening hours, every day, in 24-hour time */
  opens: "09:00",
  closes: "18:00",
  lastOrder: "16:00",            // after this, the site takes orders for tomorrow

  /* Delivery. Leave a time or charge "" and the site says it is confirmed on WhatsApp. */
  dharwad:  { time: "60 to 120 minutes", charge: "" },
  hubballi: { time: "", charge: "" },
  areas: [                       // the choices in the cart ("Other" is added for you)
    { name: "Dharwad",         city: "Dharwad",  kn: "ಧಾರವಾಡ" },
    { name: "Navanagar",       city: "Hubballi", kn: "ನವನಗರ" },
    { name: "Bairidevarkoppa", city: "Hubballi", kn: "ಭೈರಿದೇವರಕೊಪ್ಪ" },
    { name: "Unkal",           city: "Hubballi", kn: "ಉಣಕಲ್" },
    { name: "Vidyanagar",      city: "Hubballi", kn: "ವಿದ್ಯಾನಗರ" }
  ],

  /* Add these when you have them. They appear on the site by themselves. */
  fssai: "",                     // your real FSSAI number only
  googleMaps: "",                // your Google Maps or Business Profile link
  instagram: "",                 // e.g. "https://www.instagram.com/yourname"
  about: "",                     // your real story: who cooks, and since when
  aboutKn: "",                   // the same story in Kannada

  /* Google Search Console code. Keep it here or Google stops trusting the site owner. */
  googleVerify: "WPiTTiBWMNqFsT3o3FRuqEXmsjanCN896nSL3Zae25I",

  /* Lets Bing know when pages change (IndexNow). It is public, not a password. */
  indexNow: "4f1c9a7be2d84c0f9b6a35d17e80c2ba",

  /* PHOTOS. Save a square photo in the images folder with exactly this file
     name and it replaces the drawing. Keep each one under 200 KB. */
  photos: {
    hero:    { file: "gajar-ka-halwa-bowl-ruchi-katte.jpg",      alt: "Bowl of homemade gajar ka halwa by Ruchi Katte, Hubballi-Dharwad" },
    step1:   { file: "grating-fresh-carrots-for-halwa.jpg",      alt: "Fresh carrots being grated for halwa" },
    step2:   { file: "milk-and-carrot-in-kadhai.jpg",            alt: "Milk being poured over grated carrot in a kadhai" },
    step3:   { file: "gajar-halwa-cooking-slowly.jpg",           alt: "Gajar halwa cooking slowly on a low flame" },
    step4:   { file: "packing-gajar-halwa-jar.jpg",              alt: "Fresh gajar halwa being packed in a jar" },
    jar250:  { file: "gajar-ka-halwa-250g-jar.jpg",              alt: "250g jar of gajar ka halwa" },
    jar500:  { file: "gajar-ka-halwa-500g-jar.jpg",              alt: "500g jar of gajar ka halwa" },
    jar1000: { file: "gajar-ka-halwa-1kg-jar.jpg",               alt: "1kg jar of gajar ka halwa" },
    bulk:    { file: "bulk-gajar-halwa-order-hubli-dharwad.jpg", alt: "Jars of gajar ka halwa packed for a bulk order" }
  }
};

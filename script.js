// ===== i18n =====
const i18n = {
  ar: {
    nav_work: "الأعمال",
    nav_services: "الخدمات",
    nav_packages: "الباقات",
    nav_about: "من نحن",
    nav_contact_btn: "تواصل",

    nav_shop: "المتجر",
    pill: "✨ Luxury / Premium • Creative / Colorful",
    hero_title: 'نصنع <span class="grad">هوية بصرية</span> ترفع قيمة علامتك.',
    hero_sub: "STARTING AGENCY تساعدك على انطلاقة قوية عبر تصميم شعار وهوية متكاملة (ألوان، خطوط، دليل استخدام) بأسلوب فاخر ولمسات إبداعية.",
    cta_work: "شاهد الأعمال",
    cta_quote: "اطلب عرض سعر",
    trust_1: "✅ تسليم سريع",
    trust_2: "✅ تعديلات مرنة",
    trust_3: "✅ ملفات المصدر",

    qr_title: "تواصل سريع",
    qr_sub: "امسح الرمز أو اضغط الزر للتواصل عبر واتساب",
    wa_now: "تواصل واتساب الآن",
    wa_alt: "أرسل تفاصيل مشروعك",

    work_h: "أعمال مختارة",
    work_sub: "نماذج من أعمالي السابقة — سيتم تنظيمها بأسلوب فاخر داخل بورتفوليو الوكالة.",

    // Shop
    shop_h: "المتجر",
    shop_sub: "تصفح منتجاتي على Etsy — الصور هنا مرتبطة مباشرة من Etsy.",
    shop_search: "ابحث عن منتج...",
    shop_filter_all: "الكل",
    shop_filter_planner: "بلانرات",
    shop_filter_wall: "لوحات",
    shop_filter_coloring: "كتب تلوين",
    shop_btn: "شاهد على Etsy",
    shop_preview: "معاينة",
    shop_no_results: "لا توجد نتائج.",

    // Product page
    product_preview: "معاينة سريعة للمنتج قبل الشراء.",
    product_back: "رجوع للمتجر",
    product_buy: "Buy on Etsy",
    product_not_found: "المنتج غير موجود",

    // Work filters
    filter_all: "الكل",
    filter_logo: "شعارات",
    filter_identity: "هوية",
    filter_social: "سوشيال",

    w1_t: "تصميم بادج موظف",
    w1_d: "بادج احترافي يسهّل التعريف بالموظف ويعزز مصداقية العلامة.",
    w1_m: "Identity • Mockup",

    w2_t: "بوست إنستاغرام",
    w2_d: "تصميم منشور إعلاني مناسب للتسويق عبر منصات التواصل.",
    w2_m: "Social • Post",

    w3_t: "بانر للهوية",
    w3_d: "بانر يعكس الهوية ويجذب الانتباه في المعارض والواجهات.",
    w3_m: "Identity • Banner",

    w4_t: "تصميم بنر إعلاني",
    w4_d: "بنر احترافي بتكوين بصري متوازن ومناسب للحملات.",
    w4_m: "Identity • Campaign",

    w5_t: "تصميم بانر سوشيال",
    w5_d: "بانر جاهز للنشر بمقاس مناسب وبأسلوب حديث.",
    w5_m: "Social • Banner",

    w6_t: "تصميم إعلان ويبинар",
    w6_d: "تصميم دعائي منظم مع تسلسل بصري واضح للمعلومات.",
    w6_m: "Social • Event",

    w7_t: "تطبيقات هوية (Stationery)",
    w7_d: "عناصر مطبوعة (بطاقة/ورق رسمي) بأسلوب راقٍ.",
    w7_m: "Identity • Print",

    w8_t: "بزنس كارد فاخر",
    w8_d: "تصميم بطاقة بطابع ذهبي يعكس الفخامة والثقة.",
    w8_m: "Identity • Business Card",

    srv_h: "الخدمات",
    srv_sub: "نحوّل فكرتك إلى نظام بصري جاهز للنشر والطباعة.",
    srv1_t: "تصميم شعار فاخر",
    srv1_d: "فكرة أصلية + نسخ متعددة + ألوان متناسقة + تسليم بجودة عالية.",
    srv2_t: "هوية بصرية كاملة",
    srv2_d: "ألوان + خطوط + باترن + دليل استخدام + تطبيقات (كرت/بادج/بنرات...).",
    srv3_t: "تصاميم سوشيال ميديا",
    srv3_d: "قوالب منشورات وستوري متناسقة مع هوية العلامة.",
    srv4_t: "تصميم موقع تعريفي",
    srv4_d: "موقع سريع ومتجاوب (HTML/CSS/JS) وتسليم الملفات الأصلية.",

    pkg_h: "الباقات",
    pkg_sub: "ضع أسعارك الحقيقية هنا لاحقًا—الباقات جاهزة للتعديل.",
    p1_name: "Starter",
    p1_tag: "انطلاقة",
    p1_1: "شعار واحد + نسخ متعددة",
    p1_2: "لوحة ألوان وخطوط",
    p1_3: "تعديلان",
    p1_4: "ملفات PNG/JPG",
    p_btn: "اطلبها",

    p2_name: "Premium",
    p2_tag: "الأكثر طلبًا",
    p2_1: "شعار + دليل مصغر",
    p2_2: "هوية (ألوان/خطوط/باترن)",
    p2_3: "تطبيقات (كرت + بروفايل)",
    p2_4: "تعديلات أكثر",
    p2_5: "ملفات المصدر عند الطلب",
    p_btn2: "اطلبها",

    p3_name: "Agency",
    p3_tag: "كامل",
    p3_1: "هوية كاملة + دليل شامل",
    p3_2: "حزمة سوشيال (قوالب)",
    p3_3: "تطبيقات متعددة",
    p3_4: "جاهزة للطباعة والنشر",
    p_btn3: "اطلبها",

    about_h: "من نحن",
    about_p:
      "STARTING AGENCY تمثل خبرة في التصميم الجرافيكي وتطوير المواقع وكتابة المحتوى. نعمل على تحويل أفكارك إلى هوية بصرية متناسقة (شعار، بزنس كارد، بادج، أوراق مراسلات، بنرات…) مع إخراج احترافي وموكابات جذابة.",
    about2_h: "ماذا يميزنا؟",
    about2_1: "<span>فهم الفكرة:</span> تحليل سريع ومتقن لاحتياج المشروع",
    about2_2: "<span>تسليم:</span> ملفات منظمة وصيغ متعددة",
    about2_3: "<span>تعديلات:</span> حتى رضا العميل",
    about2_4: "<span>التزام:</span> احترام الموعد المتفق عليه",
    about_cta: "ابدأ مشروعك",

    c_h: "تواصل",
    c_sub: "اكتب بياناتك وسنرجع لك عبر واتساب أو البريد.",
    f_name: "الاسم",
    f_email: "الإيميل",
    f_whatsapp: "واتساب",
    f_msg: "تفاصيل المشروع",
    f_send: "إرسال",
    ph_name: "اسمك",
    ph_email: "you@email.com",
    ph_whatsapp: "+212 6xx xxx xxx",
    ph_msg: "نوع النشاط، المطلوب، الموعد...",

    c_wa_h: "واتساب",
    c_wa_sub: "امسح QR أو اضغط للتواصل",
    c_wa_note: "رقم الواتساب: +212 635 609 404",

    foot_left: "STARTING AGENCY 2026 ©",
    to_top: "⬆ العودة للأعلى",

    form_ok: "✅ تم تجهيز رسالتك. اضغط هنا لإرسالها عبر واتساب:",
    form_bad_email: "رجاءً أدخل بريدًا صحيحًا.",
    form_bad_wa: "رجاءً أدخل رقم واتساب صحيحًا."
  },

  en: {
    nav_work: "Work",
    nav_services: "Services",
    nav_packages: "Packages",
    nav_about: "About",
    nav_contact_btn: "Contact",

    nav_shop: "Shop",
    pill: "✨ Luxury / Premium • Creative / Colorful",
    hero_title: 'We build <span class="grad">premium brand identities</span> that elevate your value.',
    hero_sub:
      "STARTING AGENCY helps you launch strong with a luxury branding system: logo, colors, typography, and guidelines—crafted with creative flair.",
    cta_work: "View Work",
    cta_quote: "Request a Quote",
    trust_1: "✅ Fast delivery",
    trust_2: "✅ Flexible revisions",
    trust_3: "✅ Source files",

    qr_title: "Quick Contact",
    qr_sub: "Scan the QR or tap the button to chat on WhatsApp",
    wa_now: "Chat on WhatsApp",
    wa_alt: "Send project details",

    work_h: "Selected Work",
    work_sub: "A selection from previous work — organized in a premium agency-style portfolio.",

    // Shop
    shop_h: "Shop",
    shop_sub: "Browse my Etsy products — images here are hotlinked directly from Etsy.",
    shop_search: "Search products...",
    shop_filter_all: "All",
    shop_filter_planner: "Planners",
    shop_filter_wall: "Wall Art",
    shop_filter_coloring: "Coloring Books",
    shop_btn: "View on Etsy",
    shop_preview: "Preview",
    shop_no_results: "No results.",

    // Product page
    product_preview: "Quick preview of the product before purchase.",
    product_back: "Back to shop",
    product_buy: "Buy on Etsy",
    product_not_found: "Product not found",

    // Work filters
    filter_all: "All",
    filter_logo: "Logos",
    filter_identity: "Identity",
    filter_social: "Social",

    w1_t: "Employee Badge Design",
    w1_d: "A professional badge that improves recognition and brand trust.",
    w1_m: "Identity • Mockup",

    w2_t: "Instagram Post",
    w2_d: "A promotional post designed for social media marketing.",
    w2_m: "Social • Post",

    w3_t: "Brand Banner",
    w3_d: "A banner that reflects the identity and grabs attention in events.",
    w3_m: "Identity • Banner",

    w4_t: "Campaign Banner",
    w4_d: "A balanced composition suitable for marketing campaigns.",
    w4_m: "Identity • Campaign",

    w5_t: "Social Banner",
    w5_d: "Ready-to-publish banner with modern styling.",
    w5_m: "Social • Banner",

    w6_t: "Webinar Ad Design",
    w6_d: "Clean layout with clear visual hierarchy for information.",
    w6_m: "Social • Event",

    w7_t: "Stationery Applications",
    w7_d: "Print elements (card/letterhead) with a refined look.",
    w7_m: "Identity • Print",

    w8_t: "Luxury Business Card",
    w8_d: "Gold-style business card conveying luxury and confidence.",
    w8_m: "Identity • Business Card",

    srv_h: "Services",
    srv_sub: "We turn your idea into a visual system ready for print and publishing.",
    srv1_t: "Luxury Logo Design",
    srv1_d: "Original concept + variations + balanced colors + high-quality delivery.",
    srv2_t: "Complete Brand Identity",
    srv2_d: "Colors + typography + patterns + guidelines + applications (card/badge/banners...).",
    srv3_t: "Social Media Designs",
    srv3_d: "Post & story templates consistent with your identity.",
    srv4_t: "Company Website",
    srv4_d: "Fast responsive site (HTML/CSS/JS) and full source delivery.",

    pkg_h: "Packages",
    pkg_sub: "Replace these with your real pricing — the structure is ready.",
    p1_name: "Starter",
    p1_tag: "Launch",
    p1_1: "1 logo + variations",
    p1_2: "Color & typography set",
    p1_3: "2 revisions",
    p1_4: "PNG/JPG files",
    p_btn: "Get it",

    p2_name: "Premium",
    p2_tag: "Most popular",
    p2_1: "Logo + mini guide",
    p2_2: "Identity (colors/typography/patterns)",
    p2_3: "Applications (card + profile)",
    p2_4: "More revisions",
    p2_5: "Source files on request",
    p_btn2: "Get it",

    p3_name: "Agency",
    p3_tag: "Full",
    p3_1: "Full identity + full guideline",
    p3_2: "Social template pack",
    p3_3: "Multiple applications",
    p3_4: "Print & publish-ready",
    p_btn3: "Get it",

    about_h: "About",
    about_p:
      "STARTING AGENCY represents expertise in graphic design, web development, and content writing. We transform your ideas into a consistent brand identity (logo, business cards, badges, stationery, banners...) with professional output and attractive mockups.",
    about2_h: "Why us?",
    about2_1: "<span>Understanding:</span> quick, accurate project analysis",
    about2_2: "<span>Delivery:</span> organized files in multiple formats",
    about2_3: "<span>Revisions:</span> until you’re satisfied",
    about2_4: "<span>Commitment:</span> on-time delivery",
    about_cta: "Start your project",

    c_h: "Contact",
    c_sub: "Leave your details and we’ll reach you via WhatsApp or email.",
    f_name: "Name",
    f_email: "Email",
    f_whatsapp: "WhatsApp",
    f_msg: "Project details",
    f_send: "Send",
    ph_name: "Your name",
    ph_email: "you@email.com",
    ph_whatsapp: "+212 6xx xxx xxx",
    ph_msg: "Business type, requirements, deadline...",

    c_wa_h: "WhatsApp",
    c_wa_sub: "Scan the QR or tap to chat",
    c_wa_note: "WhatsApp: +212 635 609 404",

    foot_left: "STARTING AGENCY 2026 ©",
    to_top: "⬆ Back to top",

    form_ok: "✅ Message ready. Click here to send it on WhatsApp:",
    form_bad_email: "Please enter a valid email.",
    form_bad_wa: "Please enter a valid WhatsApp number."
  }
};

function setText(el, value){
  // if value contains markup (we used spans), allow it
  if (typeof value === "string" && value.includes("<")) el.innerHTML = value;
  else el.textContent = value;
}

function setLanguage(lang){
  const isAr = lang === "ar";
  document.documentElement.lang = isAr ? "ar" : "en";
  document.documentElement.dir = isAr ? "rtl" : "ltr";
  localStorage.setItem("lang", lang);

  // text nodes
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    const value = i18n[lang] ? i18n[lang][key] : undefined;
    if (value !== undefined) setText(el, value);
  });

  // placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    const value = i18n[lang] ? i18n[lang][key] : undefined;
    if (value !== undefined) el.setAttribute("placeholder", value);
  });

  // active btn
  document.querySelectorAll(".lang-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.lang === lang);
  });

  // notify other components
  document.dispatchEvent(new Event("languageChanged"));
}

document.querySelectorAll(".lang-btn").forEach(btn => {
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
});

setLanguage(localStorage.getItem("lang") || "ar");

// ===== Mobile menu =====
const menuBtn = document.querySelector(".menu-btn");
const links = document.querySelector(".links");

if (menuBtn && links) {
  menuBtn.addEventListener("click", () => {
    const isOpen = links.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  links.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      links.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// ===== Work filters (index.html only) =====
const chips = document.querySelectorAll(".chipbtn[data-filter]");
const cards = document.querySelectorAll(".work-card");

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");

    const filter = chip.dataset.filter;
    cards.forEach((card) => {
      const tag = card.dataset.tag;
      const show = filter === "all" || tag === filter;
      card.style.display = show ? "block" : "none";
    });
  });
});

// ===== Back to top (pages that have #toTop) =====
const toTopBtn = document.getElementById("toTop");
if (toTopBtn) {
  toTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ===== Contact form (index.html only) =====
const form = document.getElementById("contactForm");
const note = document.getElementById("formNote");
const AGENCY_WA = "212635609404";

function sanitizeWhatsAppNumber(s){
  return String(s || "").replace(/[^0-9+]/g, "");
}

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const lang = localStorage.getItem("lang") || "ar";
    const data = Object.fromEntries(new FormData(form).entries());

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.email || ""));
    if (!emailOk) {
      note.textContent = i18n[lang].form_bad_email;
      return;
    }

    const wa = sanitizeWhatsAppNumber(data.whatsapp);
    const waOk = wa.replace(/^\+/, "").length >= 8;
    if (!waOk) {
      note.textContent = i18n[lang].form_bad_wa;
      return;
    }

    const msg = lang === "ar"
      ? `مرحبا، لدي طلب خدمة.\n\nالاسم: ${data.name}\nالإيميل: ${data.email}\nواتسابي: ${wa}\n\nتفاصيل المشروع:\n${data.message}`
      : `Hi, I’d like to request a service.\n\nName: ${data.name}\nEmail: ${data.email}\nMy WhatsApp: ${wa}\n\nProject details:\n${data.message}`;

    const waLink = `https://wa.me/${AGENCY_WA}?text=${encodeURIComponent(msg)}`;
    note.innerHTML = `${i18n[lang].form_ok} <a href="${waLink}" target="_blank" rel="noopener">WhatsApp</a>`;
    form.reset();
  });
}

// ===== Shop page (Etsy hotlink grid) =====
const productsGrid = document.getElementById("productsGrid");
if (productsGrid) {
  const state = { q: "", tag: "all" };

  const filterBtns = Array.from(document.querySelectorAll("[data-shop-filter]"));
  const searchInput = document.getElementById("shopSearch");

  function getLang() {
    return localStorage.getItem("lang") || "ar";
  }

  function getProductsSafe() {
    return (typeof PRODUCTS !== "undefined" && Array.isArray(PRODUCTS)) ? PRODUCTS : [];
  }

  function matches(p) {
    const q = state.q.trim().toLowerCase();
    const tagOk = state.tag === "all" || p.tag === state.tag;
    const title = (p.title || "").toLowerCase();
    const qOk = !q || title.includes(q);
    return tagOk && qOk;
  }

  function productCard(p) {
    const lang = getLang();
    const btnLabel = i18n[lang]?.shop_btn || "View on Etsy";
    const previewLabel = i18n[lang]?.shop_preview || "Preview";
    return `
      <article class="product-card" data-tag="${p.tag}">
        <a class="product-img" href="product.html?id=${encodeURIComponent(p.id)}" aria-label="${previewLabel}">
          <img src="${p.img}" alt="${p.title}" loading="lazy" />
        </a>

        <div class="product-body">
          <h3 class="product-title">
            <a href="product.html?id=${encodeURIComponent(p.id)}">${p.title}</a>
          </h3>

          <div class="product-actions">
            <a class="btn small" href="product.html?id=${encodeURIComponent(p.id)}">${previewLabel}</a>
            <a class="btn small ghost" href="${p.url}" target="_blank" rel="noopener">${btnLabel}</a>
          </div>
        </div>
      </article>
    `;
  }

  function render() {
    const lang = getLang();
    const list = getProductsSafe().filter(matches);

    productsGrid.innerHTML =
      list.map(productCard).join("") ||
      `<p class="muted" style="margin-top:12px">${i18n[lang]?.shop_no_results || "No results."}</p>`;
  }

  filterBtns.forEach((b) => {
    b.addEventListener("click", () => {
      filterBtns.forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      state.tag = b.getAttribute("data-shop-filter") || "all";
      render();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.q = e.target.value || "";
      render();
    });
  }

  // Re-render on language change to update button labels
  document.addEventListener("languageChanged", render);

  render();
}
function renderGallery(folder, count) {
  const mainImage = document.getElementById("pImg");
  const thumbs = document.getElementById("pThumbs");

  thumbs.innerHTML = "";

  for (let i = 1; i <= count; i++) {
    const src = `assets/products/${folder}/${i}.jpg`;

    const img = document.createElement("img");
    img.src = src;

    if (i === 1) {
      mainImage.src = src;
      img.classList.add("active");
    }

    img.onclick = () => {
      mainImage.src = src;
      thumbs.querySelectorAll("img").forEach(t => t.classList.remove("active"));
      img.classList.add("active");
    };

    thumbs.appendChild(img);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const id = new URLSearchParams(window.location.search).get("id");
  const product = PRODUCTS.find(p => p.id === id);

  if (!product) return;

  document.getElementById("pTitle").textContent = product.title;
  document.getElementById("pDesc").textContent = product.desc_ar;
  document.getElementById("pBadge").textContent = product.badge || "";
  document.getElementById("pBadge").style.display = product.badge ? "inline-block" : "none";

  
});
document.addEventListener("DOMContentLoaded", () => {
  const img = document.getElementById("pImg");
  const prev = document.getElementById("prevBtn");
  const next = document.getElementById("nextBtn");

  const id = new URLSearchParams(window.location.search).get("id");
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;

  const images = [];
  for (let i = 1; i <= product.imagesCount; i++) {
    images.push(`assets/products/${product.imageFolder}/${i}.jpg`);
  }

  // ✅ Preload images
  images.forEach(src => {
    const i = new Image();
    i.src = src;
  });

  let index = 0;
  img.src = images[index];

  function show(i) {
    if (i < 0) i = images.length - 1;
    if (i >= images.length) i = 0;
    index = i;
    img.src = images[index];
  }

  prev.onclick = () => show(index - 1);
  next.onclick = () => show(index + 1);

  // swipe
  let startX = 0;
  img.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
  });

  img.addEventListener("touchend", e => {
    const endX = e.changedTouches[0].clientX;
    if (startX - endX > 40) show(index + 1);
    if (endX - startX > 40) show(index - 1);
  });
});


/* اظع=هار الصور الصغيرة */
document.addEventListener("DOMContentLoaded", () => {
  const mainImg = document.getElementById("pImg");
  const thumbs = document.getElementById("pThumbs");

  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightboxImg");
  const lbThumbs = document.getElementById("lightboxThumbs");
  const lbClose = document.getElementById("lightboxClose");

  const id = new URLSearchParams(window.location.search).get("id");
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;

  // جهّز قائمة الصور
  const images = [];
  for (let i = 1; i <= product.imagesCount; i++) {
    images.push(`assets/products/${product.imageFolder}/${i}.jpg`);
  }

  // preload
  images.forEach(src => { const im = new Image(); im.src = src; });

  let index = 0;

  function setActiveThumb(container, idx){
    container.querySelectorAll("img").forEach((t, i) => {
      t.classList.toggle("active", i === idx);
    });
  }

  function show(idx){
    if (idx < 0) idx = images.length - 1;
    if (idx >= images.length) idx = 0;
    index = idx;

    mainImg.src = images[index];
    if (lb.style.display === "flex") lbImg.src = images[index];

    setActiveThumb(thumbs, index);
    setActiveThumb(lbThumbs, index);
  }

  // بناء مصغرات الصفحة
  thumbs.innerHTML = "";
  images.forEach((src, i) => {
    const t = document.createElement("img");
    t.src = src;
    t.onclick = () => show(i);
    thumbs.appendChild(t);
  });

  // بناء مصغرات الزوم
  lbThumbs.innerHTML = "";
  images.forEach((src, i) => {
    const t = document.createElement("img");
    t.src = src;
    t.onclick = () => show(i);
    lbThumbs.appendChild(t);
  });

  // أول صورة
  show(0);

  // فتح الزوم عند الضغط على الصورة الرئيسية
  mainImg.addEventListener("click", () => {
    lbImg.src = images[index];
    lb.style.display = "flex";
    document.body.classList.add("no-scroll");
    setActiveThumb(lbThumbs, index);
  });

  // إغلاق
  function closeLB(){
    lb.style.display = "none";
    document.body.classList.remove("no-scroll");
  }

  lbClose.addEventListener("click", closeLB);

  lb.addEventListener("click", (e) => {
    if (e.target === lb) closeLB();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lb.style.display === "flex") closeLB();
  });
});
/*  نهاية */


 
  

 






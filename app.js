// ===== Tabteel website engine: language, themes, video, content =====
(function () {
  "use strict";
  var THEMES = [
    { id: "emerald",   swatch: "linear-gradient(135deg,#06362B 55%,#E5C158)" },
    { id: "sapphire",  swatch: "linear-gradient(135deg,#0E2D4C 55%,#E5C158)" },
    { id: "rose",      swatch: "linear-gradient(135deg,#402939 55%,#E8B7C7)" },
    { id: "turquoise", swatch: "linear-gradient(135deg,#0E4D57 55%,#E5C158)" },
    { id: "obsidian",  swatch: "linear-gradient(135deg,#141416 55%,#D4AF37)" }
  ];
  var GALLERY = [
    "assets/screens/home-ar.jpg", "assets/screens/mushaf.jpg",
    "assets/screens/azkar.jpg", "assets/screens/stories.jpg",
    "assets/screens/hifz.jpg", "assets/screens/radio.jpg",
    "assets/screens/tools.jpg", "assets/screens/qibla.jpg"
  ];
  var lang = localStorage.getItem("tabteel-lang") || "ar";
  if (!TABTEEL_I18N[lang]) lang = "ar";
  var theme = localStorage.getItem("tabteel-theme") || "emerald";
  if (!THEMES.some(function (t) { return t.id === theme; })) theme = "emerald";

  function t() { return TABTEEL_I18N[lang]; }
  function el(id) { return document.getElementById(id); }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("tabteel-theme", theme);
    document.querySelectorAll(".theme-dot").forEach(function (b) {
      b.classList.toggle("active", b.dataset.theme === theme);
    });
  }

  function buildThemeBar() {
    var bar = el("themeBar");
    if (!bar) return;
    bar.innerHTML = "";
    THEMES.forEach(function (th, i) {
      var b = document.createElement("button");
      b.className = "theme-dot";
      b.dataset.theme = th.id;
      b.innerHTML = '<i style="background:' + th.swatch + '"></i><span></span>';
      b.querySelector("span").textContent = t().theme_names[i];
      b.addEventListener("click", function () { theme = th.id; applyTheme(); });
      bar.appendChild(b);
    });
    applyTheme();
  }

  function applyStaticText() {
    document.querySelectorAll("[data-i18n]").forEach(function (n) {
      var v = t()[n.dataset.i18n];
      if (typeof v === "string") n.textContent = v;
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (n) {
      var v = t()[n.dataset.i18nHtml];
      if (typeof v === "string") n.innerHTML = v;
    });
    var chips = [t().features[0][1], t().features[3][1]];
    document.querySelectorAll("[data-chip]").forEach(function (n) {
      n.textContent = chips[Number(n.dataset.chip)] || "";
    });
  }

  function buildFeatures() {
    var g = el("featuresGrid"); if (!g) return;
    g.innerHTML = "";
    t().features.forEach(function (f) {
      var d = document.createElement("article");
      d.className = "card reveal in";
      d.innerHTML = '<div class="icon"></div><h3></h3><p></p>';
      d.querySelector(".icon").textContent = f[0];
      d.querySelector("h3").textContent = f[1];
      d.querySelector("p").textContent = f[2];
      g.appendChild(d);
    });
  }

  function buildTools() {
    var g = el("toolsGrid"); if (!g) return;
    g.innerHTML = "";
    t().tools.forEach(function (name) {
      var d = document.createElement("div");
      d.className = "tool";
      d.innerHTML = "<i></i><span></span>";
      d.querySelector("span").textContent = name;
      g.appendChild(d);
    });
  }

  function buildGallery() {
    var g = el("thumbs"); if (!g) return;
    g.innerHTML = "";
    GALLERY.forEach(function (src, i) {
      var b = document.createElement("button");
      b.className = "thumb" + (i === 0 ? " active" : "");
      b.innerHTML = '<img loading="lazy" alt=""><span></span>';
      b.querySelector("img").src = src;
      b.querySelector("span").textContent = t().gallery[i] || "";
      b.addEventListener("click", function () {
        el("showcaseScreen").src = src;
        g.querySelectorAll(".thumb").forEach(function (x) { x.classList.remove("active"); });
        b.classList.add("active");
      });
      g.appendChild(b);
    });
  }

  function buildFaq() {
    var g = el("faqList"); if (!g) return;
    g.innerHTML = "";
    t().faq.forEach(function (qa) {
      var d = document.createElement("details");
      d.innerHTML = "<summary></summary><p></p>";
      d.querySelector("summary").textContent = qa[0];
      d.querySelector("p").textContent = qa[1];
      g.appendChild(d);
    });
  }

  function storeButton(glyph, small, label, href, live) {
    var a = document.createElement("a");
    a.className = "store-btn" + (live ? "" : " soon");
    a.innerHTML = '<span class="glyph"></span><span><small></small><span class="lbl"></span></span>';
    a.querySelector(".glyph").textContent = glyph;
    a.querySelector("small").textContent = small;
    a.querySelector(".lbl").textContent = label;
    if (live && href) { a.href = href; a.target = "_blank"; a.rel = "noopener"; }
    else { a.href = "#download"; a.setAttribute("aria-disabled", "true"); }
    return a;
  }

  function buildDownload() {
    var row = el("storeRow"); if (!row) return;
    var c = TABTEEL_CONFIG;
    row.innerHTML = "";
    row.appendChild(storeButton("▶", "Google Play",
      c.showGooglePlayLive ? t().play_live : t().play_soon,
      c.googlePlayUrl, c.showGooglePlayLive && !!c.googlePlayUrl));
    row.appendChild(storeButton("", "App Store",
      c.showAppStoreLive ? t().store_live : t().store_soon,
      c.appStoreUrl, c.showAppStoreLive && !!c.appStoreUrl));
    row.appendChild(storeButton("⬇", "Android APK",
      c.apkDownloadUrl ? t().apk_live : t().apk_soon,
      c.apkDownloadUrl, !!c.apkDownloadUrl));
    el("versionNote").textContent = t().version + " " + c.apkVersion + " • " + t().hero_badge;
  }

  function applyVideo() {
    var v = el("promoVideo"), poster = el("videoPoster");
    if (!v || !poster) return;
    var url = (TABTEEL_CONFIG.videos || {})[lang] || "";
    v.pause();
    if (url) {
      if (v.getAttribute("src") !== url) { v.src = url; v.load(); }
      v.hidden = false; poster.hidden = true;
    } else {
      v.removeAttribute("src"); v.load();
      v.hidden = true; poster.hidden = false;
    }
  }

  function buildLegal() {
    var page = document.body.dataset.page;
    var g = el("legalSections");
    if (!page || !g) return;
    document.title = t()[page + "_title"] + " | تبتيل - Tabteel";
    g.innerHTML = "";
    (t()[page + "_sections"] || []).forEach(function (s) {
      var h = document.createElement("h3"); h.textContent = s[0];
      var p = document.createElement("p"); p.textContent = s[1];
      g.appendChild(h); g.appendChild(p);
    });
    var m = el("legalMail");
    if (m) { m.textContent = TABTEEL_CONFIG.contactEmail; m.href = "mailto:" + TABTEEL_CONFIG.contactEmail; }
  }

  function applyFooter() {
    var m = el("footerMail");
    if (m) { m.textContent = TABTEEL_CONFIG.contactEmail; m.href = "mailto:" + TABTEEL_CONFIG.contactEmail; }
    var wrap = el("footerFbWrap"), fb = el("footerFb");
    if (wrap && fb && TABTEEL_CONFIG.facebookPageUrl) {
      fb.href = TABTEEL_CONFIG.facebookPageUrl; wrap.hidden = false;
    }
    var y = el("year"); if (y) y.textContent = new Date().getFullYear();
  }

  function applyLanguage() {
    document.documentElement.lang = lang;
    document.documentElement.dir = t().dir;
    localStorage.setItem("tabteel-lang", lang);
    document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.classList.toggle("active", b.dataset.lang === lang);
    });
    var hero = el("heroScreen");
    if (hero) hero.src = "assets/screens/home-" + lang + ".jpg";
    applyStaticText();
    buildThemeBar();
    buildFeatures(); buildTools(); buildGallery(); buildFaq();
    buildDownload(); applyVideo(); buildLegal(); applyFooter();
  }

  document.querySelectorAll(".lang-switch button").forEach(function (b) {
    b.addEventListener("click", function () { lang = b.dataset.lang; applyLanguage(); });
  });
  var burger = el("burger"), nav = el("mainNav");
  if (burger && nav) burger.addEventListener("click", function () { nav.classList.toggle("open"); });
  if (nav) nav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { nav.classList.remove("open"); });
  });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (n) { io.observe(n); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (n) { n.classList.add("in"); });
  }

  applyTheme();
  applyLanguage();
})();

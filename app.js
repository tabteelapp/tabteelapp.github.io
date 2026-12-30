// ===== Tabteel website engine: language, themes, video, CSS app previews =====
(function () {
  "use strict";
  var THEMES = [
    { id: "emerald",   swatch: "linear-gradient(135deg,#06362B 55%,#E5C158)" },
    { id: "sapphire",  swatch: "linear-gradient(135deg,#0E2D4C 55%,#E5C158)" },
    { id: "rose",      swatch: "linear-gradient(135deg,#402939 55%,#E8B7C7)" },
    { id: "turquoise", swatch: "linear-gradient(135deg,#0E4D57 55%,#E5C158)" },
    { id: "obsidian",  swatch: "linear-gradient(135deg,#141416 55%,#D4AF37)" }
  ];
  var LANGS = ["ar", "en", "fr", "ur"];
  var LANG_LABEL = { ar: "العربية", en: "EN", fr: "FR", ur: "اردو" };
  // Minimal royal-gold stroke icons (inline SVG, no emoji)
  var ICONS = {
    mosque: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M24 6v4M14 22c0-6 4.5-9 10-12 5.5 3 10 6 10 12"/><path d="M10 42V24M38 42V24M6 42h36"/><path d="M19 42v-8a5 5 0 0 1 10 0v8"/><path d="M6 24h4M38 24h4M8 18v6M40 18v6"/></svg>',
    mushaf: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M24 12c-4-3.5-9-5-16-5v30c7 0 12 1.5 16 5 4-3.5 9-5 16-5V7c-7 0-12 1.5-16 5z"/><path d="M24 12v30"/><path d="M13 15c2.5-.3 4.5.2 6 1.2M29 16.2c1.5-1 3.5-1.5 6-1.2"/></svg>',
    dua: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 40c-2-8-1-16 3-22 1.5-2.2 4-1.6 4.5.8L23 26"/><path d="M34 40c2-8 1-16-3-22-1.5-2.2-4-1.6-4.5.8L25 26"/><path d="M14 40h20M24 8l1.2 2.8L28 12l-2.8 1.2L24 16l-1.2-2.8L20 12l2.8-1.2z"/></svg>',
    mic: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="19" y="5" width="10" height="22" rx="5"/><path d="M12 21a12 12 0 0 0 24 0M24 33v8M16 43h16"/></svg>',
    radio: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="30" r="4"/><path d="M15.5 38.5a12 12 0 0 1 0-17M32.5 21.5a12 12 0 0 1 0 17M11 43a18 18 0 0 1 0-26M37 17a18 18 0 0 1 0 26"/><path d="M24 26V8M24 8l8-3"/></svg>',
    tasbih: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="7.5" stroke-dasharray="2.5 2.8"/><circle cx="12" cy="21" r="1.4" fill="currentColor"/></svg>',
    compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l2.2 5.3L20 9l-4.2 3.9L17 18.5 12 15.7 7 18.5l1.2-5.6L4 9l5.8-.7z"/></svg>',
    calc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="6" y="3" width="12" height="18" rx="2"/><path d="M9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01" stroke-linecap="round" stroke-width="2.2"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 4h13a1 1 0 011 1v14a1 1 0 01-1 1H5z"/><path d="M5 4v16M9 8h6"/></svg>',
    kaaba: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l8 4v10l-8 4-8-4V7z"/><path d="M4 7l8 4 8-4M12 11v10"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="6" width="16" height="14" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/></svg>',
    card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/></svg>',
    scale: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 4v16M6 20h12M12 6H5m7 0h7M5 6l-2.5 6a3.5 3.5 0 007 0L7 6M19 6l-2.5 6a3.5 3.5 0 007 0L21 6"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
    tajweed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 18V7a2 2 0 012-2h13v13H6a2 2 0 00-2 2zm0 0a2 2 0 002 2h13"/></svg>',
    plane: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 11l18-7-5 16-4-6-6 2 2-5z"/></svg>',
    moon: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M38 30A16 16 0 1 1 18 10a13 13 0 0 0 20 20z"/><path d="M36 8l.9 2.1L39 11l-2.1.9L36 14l-.9-2.1L33 11l2.1-.9z"/></svg>'
  };
  var SCREENS = ["assets/home-ar.jpg","assets/mushaf.jpg","assets/azkar.jpg","assets/stories.jpg","assets/hifz.jpg","assets/radio.jpg"];
  var tasbihCount = 0, currentScreenIdx = 1;
  function screensForLang() { return (window.SCREEN_IMGS && window.SCREEN_IMGS[lang]) || SCREENS; }

  var lang = localStorage.getItem("tabteel-lang") || "ar";
  if (!TABTEEL_I18N[lang]) lang = "ar";
  var theme = localStorage.getItem("tabteel-theme") || "emerald";
  if (!THEMES.some(function (t) { return t.id === theme; })) theme = "emerald";

  function t() { return TABTEEL_I18N[lang]; }
  function el(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* ---------- CSS app previews (no images) ---------- */
  function screenHTML(kind) {
    var d = t(), head = '<div class="scr-brand"><img src="assets/logo.svg" alt=""><span>تبتيل</span></div>';
    if (kind === "prayer") {
      var times = ["05:12", "06:34", "12:18", "15:42", "18:03", "19:31"];
      var rows = d.scr_prayers.map(function (p, i) {
        return '<div class="scr-row' + (i === 4 ? " next" : "") + '"><span>' + esc(p) + '</span><b dir="ltr">' + times[i] + "</b></div>";
      }).join("");
      return head + '<div class="scr-card scr-hero-card"><small>' + esc(d.scr_next) + " • " + esc(d.scr_prayers[4]) +
        '</small><div class="scr-count" dir="ltr">01:24:36</div><small>' + esc(d.scr_countdown) + "</small></div>" +
        '<div class="scr-card">' + rows + "</div>";
    }
    if (kind === "mushaf") {
      return head + '<div class="scr-card scr-hero-card"><small>' + esc(d.scr_mushaf) + '</small><h4>' + esc(d.scr_surah) + "</h4></div>" +
        '<div class="scr-card scr-mushaf"><p class="scr-verse">﴿يَا أَيُّهَا الْمُزَّمِّلُ ۝ قُمِ اللَّيْلَ إِلَّا قَلِيلًا ۝ نِصْفَهُ أَوِ انقُصْ مِنْهُ قَلِيلًا ۝ أَوْ زِدْ عَلَيْهِ وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا﴾</p>' +
        '<div class="scr-progress"><i style="width:62%"></i></div><small>' + esc(d.scr_wird) + " • 62%</small></div>";
    }
    if (kind === "stories") {
      var rows2 = d.scr_story_names.map(function (n, i) {
        return '<div class="scr-row"><span><i class="scr-num">' + (i + 1) + "</i>" + esc(n) + '</span><b class="scr-play">▶</b></div>';
      }).join("");
      return head + '<div class="scr-card scr-hero-card"><h4>' + esc(d.scr_stories) + "</h4></div>" +
        '<div class="scr-card">' + rows2 + "</div>";
    }
    if (kind === "zakat") {
      return head + '<div class="scr-card scr-hero-card"><small>' + esc(d.scr_zakat) + '</small><div class="scr-count" dir="ltr">2.5%</div><small>' +
        esc(d.scr_zakat_due) + '</small><h4 dir="ltr">1,250</h4></div>' +
        '<div class="scr-card"><div class="scr-row"><span>' + esc(d.scr_halal) + '</span><b class="scr-ok">' + esc(d.scr_halal_ok) + "</b></div>" +
        '<div class="scr-row"><span>E100</span><b class="scr-ok">' + esc(d.scr_halal_ok) + "</b></div>" +
        '<div class="scr-row"><span>E471</span><b>؟</b></div></div>';
    }
    return head + '<div class="scr-card scr-hero-card"><small>' + esc(d.scr_tasbih) + '</small><h4 class="scr-dhikr">' + esc(d.scr_dhikr) + "</h4></div>" +
      '<button type="button" class="tasbih-btn" id="tasbihBtn" aria-label="tasbih"><span id="tasbihCount">' + tasbihCount + "</span></button>" +
      '<p class="scr-tap">' + esc(d.scr_tap) + " • 33</p>";
  }
  var heroTimer = null, heroIdx = 0;
  function renderScreens() {
    var hero = el("heroScreen"), chip = el("heroChip");
    if (!hero) return;
    clearInterval(heroTimer);
    if (chip) chip.style.display = "none";
    var THEME_FILTERS = ["none", "hue-rotate(58deg) saturate(1.15)",
      "hue-rotate(152deg) saturate(0.75) brightness(1.05)",
      "hue-rotate(24deg) saturate(1.2)", "saturate(0.22) brightness(0.72)"];
    function applyHero() {
      document.querySelectorAll(".hero-img").forEach(function (img) {
        var idx = (heroIdx + parseInt(img.dataset.slot || "0", 10)) % 5;
        if (lang === "ar" && window.THEME_SCREEN_IMGS) {
          img.src = window.THEME_SCREEN_IMGS[idx]; img.style.filter = "none";
        } else {
          img.src = screensForLang()[0]; img.style.filter = THEME_FILTERS[idx];
        }
      });
    }
    applyHero();
    heroTimer = setInterval(function () { heroIdx = (heroIdx + 1) % 5; applyHero(); }, 3000);
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("tabteel-theme", theme);
    document.querySelectorAll(".theme-dot").forEach(function (b) {
      b.classList.toggle("active", b.dataset.theme === theme);
    });
    if (typeof renderSalawat === "function") renderSalawat();
  }
  function buildThemeBar() {
    var bar = el("themeBar"); if (!bar) return;
    bar.innerHTML = "";
    THEMES.forEach(function (th, i) {
      var b = document.createElement("button");
      b.className = "theme-dot"; b.dataset.theme = th.id;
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
    var sc = screensForLang();
    var shots = [sc[0], sc[1], sc[2], sc[4], sc[5], sc[3]];
    t().features.forEach(function (f, i) {
      var d = document.createElement("article");
      d.className = "card card-shot reveal in";
      d.innerHTML = '<div class="shot"><img loading="lazy" alt=""><span class="shot-fade"></span><div class="icon"></div></div>' +
                    '<div class="card-body"><h3></h3><p></p></div>';
      d.querySelector(".shot img").src = shots[i];
      d.querySelector(".shot").style.setProperty("--shot", "url(" + shots[i] + ")");
      d.querySelector(".icon").innerHTML = ICONS[f[0]] || ICONS.moon;
      d.querySelector("h3").textContent = f[1];
      d.querySelector("p").textContent = f[2];
      g.appendChild(d);
    });
  }
  function buildTools() {
    var g = el("toolsGrid"); if (!g) return;
    g.innerHTML = "";
    var toolIcons = ["dua","dua","moon","tasbih","compass","mic","star","calc","book","kaaba","calendar","mosque","card","scale","shield","tajweed","plane"];
    var show = el("toolsShowcase");
    if (show) {
      show.innerHTML = "";
      t().tools.slice(0, 8).forEach(function (name, i) {
        var c = document.createElement("div");
        c.className = "showcase-cell";
        c.innerHTML = '<span class="showcase-icon"></span><span class="showcase-name"></span>';
        c.querySelector(".showcase-icon").innerHTML = ICONS[toolIcons[i]] || ICONS.star;
        c.querySelector(".showcase-name").textContent = name;
        show.appendChild(c);
      });
    }
    t().tools.slice(8).forEach(function (name, j) {
      var i = j + 8;
      var d = document.createElement("div");
      d.className = "tool tool-card";
      d.innerHTML = '<span class="tool-icon"></span><span class="tool-name"></span>';
      d.querySelector(".tool-icon").innerHTML = ICONS[toolIcons[i]] || ICONS.star;
      d.querySelector(".tool-name").textContent = name;
      g.appendChild(d);
    });
  }

  var THEME_CARDS = [
    ["emerald", "#0B4A3A", "#E5C158"], ["sapphire", "#0E2D4C", "#5EB1EF"],
    ["rose", "#402939", "#E8B4B8"], ["turquoise", "#0E4D57", "#4FD1C5"],
    ["obsidian", "#141416", "#E5C158"]];
  var MUSHAF_COLORS = ["#F5EFE0", "#0B4A3A", "#123B63", "#4A2E3F", "#0E4D57", "#17171A"];
  function buildThemeCards() {
    var g = el("themeCards"); if (!g) return;
    g.innerHTML = "";
    THEME_CARDS.forEach(function (tc, i) {
      var b = document.createElement("button");
      b.className = "theme-card" + (document.documentElement.dataset.theme === tc[0] ? " active" : "");
      b.style.background = "linear-gradient(150deg," + tc[1] + "," + tc[1] + "CC)";
      b.innerHTML = '<img src="assets/logo.svg" alt=""><span class="tc-name"></span><span class="tc-dots"><i style="background:' + tc[2] + '"></i><i style="background:' + tc[1] + '"></i></span>';
      b.querySelector(".tc-name").textContent = t().theme_names[i];
      b.addEventListener("click", function () { setTheme(tc[0]); });
      g.appendChild(b);
    });
    var m = el("mushafColors"); if (!m) return;
    m.innerHTML = "";
    MUSHAF_COLORS.forEach(function (c, i) {
      var d = document.createElement("div");
      d.className = "mushaf-color";
      d.innerHTML = '<span class="mc-swatch"></span><span class="mc-name"></span>';
      d.querySelector(".mc-swatch").style.background = c;
      d.querySelector(".mc-name").textContent = t().mushaf_colors[i];
      m.appendChild(d);
    });
  }

  function buildGallery() {
    var g = el("thumbs"); if (!g) return;
    g.innerHTML = "";
    screensForLang().forEach(function (kind, i) {
      var b = document.createElement("button");
      b.className = "thumb" + (i === currentScreenIdx ? " active" : "");
      b.innerHTML = '<span class="mini-phone"><img loading="lazy" alt=""></span>';
      b.querySelector("img").src = kind;
      var tl = b.querySelector(".thumb-label"); if (tl) tl.textContent = t().gallery[i] || "";
      b.addEventListener("click", function () {
        currentScreenIdx = i; el("showcaseScreen").src = kind; cycleMushafColors();
        g.querySelectorAll(".thumb").forEach(function (x) { x.classList.remove("active"); });
        b.classList.add("active");
      });
      g.appendChild(b);
    });
  }

  var MUSHAF_FILTERS = window.MUSHAF_COLOR_IMGS || [];
  var colorTimer = null, colorIdx = 0;
  function cycleMushafColors() {
    clearInterval(colorTimer);
    var img = el("showcaseScreen"), chip = el("colorChip"), dots = el("colorDots");
    if (!img || !chip) return;
    if (currentScreenIdx !== 1) { chip.style.display = "none"; dots.style.display = "none"; img.style.filter = "none"; return; }
    chip.style.display = ""; dots.style.display = "";
    dots.innerHTML = MUSHAF_FILTERS.map(function () { return "<i></i>"; }).join("");
    var CSS_FILTERS = ["none",
      "invert(0.88) sepia(0.65) hue-rotate(72deg) saturate(2.1) brightness(0.72)",
      "invert(0.88) sepia(0.65) hue-rotate(182deg) saturate(2.2) brightness(0.74)",
      "invert(0.88) sepia(0.6) hue-rotate(298deg) saturate(1.8) brightness(0.74)",
      "invert(0.88) sepia(0.65) hue-rotate(138deg) saturate(2.1) brightness(0.74)",
      "invert(0.93) sepia(0.25) brightness(0.88)"];
    function apply() {
      if (lang === "ar") { img.src = MUSHAF_FILTERS[colorIdx]; img.style.filter = "none"; }
      else { img.src = screensForLang()[1]; img.style.filter = CSS_FILTERS[colorIdx]; }
      chip.textContent = t().mushaf_colors[colorIdx];
      Array.prototype.forEach.call(dots.children, function (d, i) { d.className = i === colorIdx ? "on" : ""; });
    }
    apply();
    colorTimer = setInterval(function () { colorIdx = (colorIdx + 1) % MUSHAF_FILTERS.length; apply(); }, 3000);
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
    if (glyph.charAt(0) === "<") a.querySelector(".glyph").innerHTML = glyph; else a.querySelector(".glyph").textContent = glyph;
    a.querySelector("small").textContent = small;
    a.querySelector(".lbl").textContent = label;
    if (live && href) { a.href = href; a.target = "_blank"; a.rel = "noopener"; }
    else { a.href = "#download"; a.setAttribute("aria-disabled", "true"); }
    return a;
  }

  var downloadCountVal = null;
  var DL_LABEL = {ar:"مرة تحميل للتطبيق",en:"app downloads",fr:"téléchargements de l'application",ur:"ایپ ڈاؤن لوڈز"};
  function renderDownloadCount(){
    var p = el("downloadCount"); if (!p || downloadCountVal === null) return;
    if (!downloadCountVal) { p.hidden = true; return; }
    var loc = {ar:"ar-EG",en:"en-US",fr:"fr-FR",ur:"ur-PK"}[lang];
    p.textContent = "⬇ " + downloadCountVal.toLocaleString(loc) + " " + (DL_LABEL[lang]||DL_LABEL.ar);
    p.hidden = false;
  }
  function countDownload(){
    if (typeof downloadCountVal === "number") { downloadCountVal += 1; renderDownloadCount(); }
  }
  function initDownloadCount(){
    if (!el("downloadCount")) return;
    var KEY = "tabteel-dl-cache", TTL = 10 * 60 * 1000;
    try {
      var cached = JSON.parse(localStorage.getItem(KEY) || "null");
      if (cached && typeof cached.value === "number") {
        downloadCountVal = cached.value; renderDownloadCount();
        if (Date.now() - cached.ts < TTL) return;
      }
    } catch(e){}
    fetch("https://api.github.com/repos/tabteelapp/tabteelapp.github.io/releases")
      .then(function(r){ if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function(releases){
        var total = 0;
        (releases || []).forEach(function(rel){
          (rel.assets || []).forEach(function(asset){
            if (/\.apk$/i.test(asset.name || "")) total += asset.download_count || 0;
          });
        });
        downloadCountVal = total; renderDownloadCount();
        try { localStorage.setItem(KEY, JSON.stringify({value: total, ts: Date.now()})); } catch(e){}
      }).catch(function(){ /* keep last cached value */ });
  }
  function buildDownload() {
    var row = el("storeRow"); if (!row) return;
    var c = TABTEEL_CONFIG;
    var primary = el("apkPrimary");
    if (primary) {
      primary.innerHTML = "";
      var a = document.createElement("a");
      a.className = "btn btn-apk";
      a.innerHTML = '<span class="apk-glyph">⬇</span><span></span>';
      a.querySelector("span:last-child").textContent = c.apkDownloadUrl ? t().apk_btn : t().apk_btn + " • " + t().apk_soon_short;
      if (c.apkDownloadUrl) { a.href = c.apkDownloadUrl; a.setAttribute("download", ""); a.addEventListener("click", countDownload); }
      else { a.href = "#download"; a.classList.add("soon"); }
      primary.appendChild(a);
    }
    row.innerHTML = "";
    row.appendChild(storeButton('<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 4l14 8-14 8z"/></svg>', "Google Play",
      c.showGooglePlayLive ? t().play_live : t().apk_soon_short,
      c.googlePlayUrl, c.showGooglePlayLive && !!c.googlePlayUrl));
    row.appendChild(storeButton('<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 12.54c-.03-2.89 2.36-4.27 2.47-4.34-1.35-1.97-3.44-2.24-4.18-2.27-1.78-.18-3.47 1.05-4.37 1.05-.9 0-2.29-1.02-3.77-1-1.94.03-3.72 1.13-4.72 2.86-2.01 3.49-.51 8.66 1.45 11.5.96 1.38 2.1 2.94 3.6 2.88 1.44-.06 1.99-.93 3.73-.93s2.24.93 3.77.9c1.56-.02 2.55-1.41 3.5-2.8 1.1-1.61 1.55-3.17 1.58-3.25-.04-.02-3.03-1.16-3.06-4.6zM14.16 4.06c.8-.97 1.34-2.31 1.19-3.65-1.15.05-2.55.77-3.38 1.74-.74.86-1.39 2.23-1.22 3.55 1.29.1 2.6-.65 3.41-1.64z"/></svg>', "App Store",
      c.showAppStoreLive ? t().store_live : t().apk_soon_short,
      c.appStoreUrl, c.showAppStoreLive && !!c.appStoreUrl));
    var steps = el("apkStepsList");
    if (steps) {
      steps.innerHTML = "";
      t().apk_steps.forEach(function (s) {
        var li = document.createElement("li"); li.textContent = s; steps.appendChild(li);
      });
    }
    renderDownloadCount();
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
      if (window.VIDEO_COVERS && window.VIDEO_COVERS[lang]) v.poster = window.VIDEO_COVERS[lang];
    } else {
      v.removeAttribute("src"); v.load();
      v.hidden = true; poster.hidden = false;
    }
  }
  function buildLegal() {
    var page = document.body.dataset.page, g = el("legalSections");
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
    if (wrap && fb && TABTEEL_CONFIG.facebookPageUrl) { fb.href = TABTEEL_CONFIG.facebookPageUrl; wrap.hidden = false; }
    var y = el("year"); if (y) y.textContent = new Date().getFullYear();
  }


  var REV = {
    ar:{kicker:"آراء المستخدمين",title:"آراء وتجارب المستخدمين",empty:"كن من أوائل المقيّمين لتبتيل — شاركنا تجربتك ودعاءك",
      form:"شاركنا رأيك",name:"اسمك",country:"بلدك",text:"اكتب تجربتك مع تبتيل…",submit:"إرسال رأيي",
      note:"سيفتح بريدك لإرسال رأيك إلينا، وبعد مراجعته قد يُنشر هنا. جزاك الله خيرًا.",
      avg:function(a,n){return "متوسط التقييم "+a+" من 5 ("+n+" رأي)";},visits:"زيارة للموقع",subject:"رأي جديد في تطبيق تبتيل"},
    en:{kicker:"User Reviews",title:"User Reviews & Feedback",empty:"Be among the first to review Tabteel — share your experience and your dua",
      form:"Share your review",name:"Your name",country:"Your country",text:"Write your experience with Tabteel…",submit:"Send my review",
      note:"Your email app will open to send us your review; after approval it may be published here. May Allah reward you.",
      avg:function(a,n){return "Average rating "+a+" of 5 ("+n+" reviews)";},visits:"Site Visits",subject:"New Tabteel review"},
    fr:{kicker:"Avis des utilisateurs",title:"Avis des utilisateurs",empty:"Soyez parmi les premiers à évaluer Tabteel — partagez votre expérience et votre dua",
      form:"Partagez votre avis",name:"Votre nom",country:"Votre pays",text:"Écrivez votre expérience avec Tabteel…",submit:"Envoyer mon avis",
      note:"Votre messagerie s'ouvrira pour nous envoyer votre avis ; après validation, il pourra être publié ici. Qu'Allah vous récompense.",
      avg:function(a,n){return "Note moyenne "+a+" sur 5 ("+n+" avis)";},visits:"Visites du site",subject:"Nouvel avis Tabteel"},
    ur:{kicker:"صارفین کی آراء",title:"صارفین کی آراء اور تجربات",empty:"تبتیل کا جائزہ لینے والوں میں سب سے پہلے بنیں — اپنا تجربہ اور دعا شیئر کریں",
      form:"اپنی رائے شیئر کریں",name:"آپ کا نام",country:"آپ کا ملک",text:"تبتیل کے ساتھ اپنا تجربہ لکھیں…",submit:"میری رائے بھیجیں",
      note:"آپ کی ای میل ایپ کھلے گی تاکہ آپ اپنی رائے بھیج سکیں؛ منظوری کے بعد یہ یہاں شائع ہو سکتی ہے۔ جزاک اللہ خیرا۔",
      avg:function(a,n){return "اوسط درجہ "+a+" از 5 ("+n+" آراء)";},visits:"ویب سائٹ وزٹس",subject:"تبتیل کی نئی رائے"}
  };
  var reviewRating = 5, visitCount = null;
  function starsHtml(n){var s="";for(var i=1;i<=5;i++)s+='<span class="star'+(i<=n?" on":"")+'">★</span>';return s;}
  function buildReviews() {
    var grid = el("reviewsGrid"); if (!grid) return;
    var L = REV[lang];
    el("reviewsKicker").textContent = L.kicker;
    el("reviewsTitle").textContent = L.title;
    el("reviewFormTitle").textContent = L.form;
    el("reviewName").placeholder = L.name;
    el("reviewCountry").placeholder = L.country;
    el("reviewText").placeholder = L.text;
    el("reviewSubmit").textContent = L.submit;
    el("reviewNote").textContent = L.note;
    var stars = el("reviewStars");
    stars.innerHTML = "";
    for (var i = 1; i <= 5; i++) (function (n) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "star-btn" + (n <= reviewRating ? " on" : ""); b.textContent = "★";
      b.setAttribute("aria-label", n + "/5");
      b.addEventListener("click", function () { reviewRating = n; buildReviews(); buildSupport(); });
      stars.appendChild(b);
    })(i);
    var reviews = (window.TABTEEL_CONFIG && TABTEEL_CONFIG.reviews) || [];
    grid.innerHTML = "";
    if (!reviews.length) {
      el("reviewsAvg").textContent = "";
      var d = document.createElement("div");
      d.className = "review-card review-empty";
      d.innerHTML = '<div class="review-stars">' + starsHtml(5) + '</div><p></p>';
      d.querySelector("p").textContent = L.empty;
      grid.appendChild(d);
    } else {
      var sum = 0;
      reviews.forEach(function (r) {
        sum += r.rating || 5;
        var c = document.createElement("div");
        c.className = "review-card";
        c.innerHTML = '<div class="review-stars">' + starsHtml(r.rating || 5) + '</div><p class="review-text"></p><p class="review-meta"></p>';
        c.querySelector(".review-text").textContent = (r.text && (r.text[lang] || r.text.ar || r.text.en)) || "";
        c.querySelector(".review-meta").textContent = r.name + (r.country ? " — " + r.country : "");
        grid.appendChild(c);
      });
      el("reviewsAvg").textContent = L.avg((sum / reviews.length).toFixed(1), reviews.length);
    }
    renderVisitPill();
  }
  function renderVisitPill() {
    var pill = el("visitPill"); if (!pill || visitCount === null) return;
    var loc = {ar:"ar-EG",en:"en-US",fr:"fr-FR",ur:"ur-PK"}[lang];
    pill.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg><b></b><span></span>';
    pill.querySelector("b").textContent = visitCount.toLocaleString(loc);
    pill.querySelector("span").textContent = REV[lang].visits;
    pill.hidden = false;
  }
  function initCounter() {
    if (!el("visitPill")) return;
    var counted = false;
    try { counted = sessionStorage.getItem("tabteel-counted") === "1"; } catch (e) {}
    var url = "https://abacus.jasoncameron.dev/" + (counted ? "get" : "hit") + "/tabteelapp-com/visits";
    fetch(url).then(function (r) { return r.json(); }).then(function (d) {
      if (typeof d.value === "number" && d.value > 0) {
        visitCount = d.value;
        try { sessionStorage.setItem("tabteel-counted", "1"); } catch (e) {}
        renderVisitPill();
      }
    }).catch(function () {});
  }
  var submitBtn = el("reviewSubmit");
  if (submitBtn) submitBtn.addEventListener("click", function () {
    var L = REV[lang];
    var body = el("reviewName").value + " (" + el("reviewCountry").value + ")\n" +
      "★".repeat(reviewRating) + " " + reviewRating + "/5\n\n" + el("reviewText").value;
    location.href = "mailto:" + TABTEEL_CONFIG.contactEmail +
      "?subject=" + encodeURIComponent(L.subject) + "&body=" + encodeURIComponent(body);
  });


  var SUPPORT = {
    ar:{kicker:"مساهمة مجتمعية",badge:"مجاني ١٠٠٪ • بدون إعلانات",title:"ادعم استمرار وتطوير تبتيل",
      text:"تبتيل مجاني بالكامل للجميع وبدون إعلانات ولا أي قيود. إن تيسر لك وحببت المساهمة في تغطية مصاريف التشغيل وتطوير الميزات الجديدة فجزاك الله خيراً، وإن لم يتيسر فالتطبيق لك دائماً ويكفينا منك دعوة طيبة.",btn:"ادعم تطوير تبتيل"},
    en:{kicker:"Community Support",badge:"100% Free • Ad-Free",title:"Support Tabteel's Development",
      text:"Tabteel is 100% free for everyone with no ads or locked features. Optional support is always welcome if you're able to help cover hosting and updates—otherwise, enjoy the app freely and keep us in your prayers.",btn:"Support Tabteel"},
    fr:{kicker:"Soutien communautaire",badge:"100 % gratuit • Sans publicité",title:"Soutenir le développement de Tabteel",
      text:"Tabteel est 100 % gratuit pour tous, sans publicité ni fonctionnalités verrouillées. Votre soutien est entièrement facultatif si vous pouvez aider aux frais d'hébergement ; sinon, profitez librement de l'application.",btn:"Soutenir Tabteel"},
    ur:{kicker:"کمیونٹی تعاون",badge:"100٪ مفت • اشتہارات کے بغیر",title:"تبتیل کی ترقی میں تعاون کریں",
      text:"تبتیل سب کے لیے مکمل طور پر مفت اور اشتہارات سے پاک ہے۔ اگر آپ آسانی سے ہوسٹنگ اور اپڈیٹس میں تعاون کرنا چاہیں تو جزاک اللہ خیراً، ورنہ ایپ ہمیشہ آپ کے لیے مفت دستیاب ہے اور بس دعاؤں میں یاد رکھیں۔",btn:"تبتیل کی حمایت کریں"}
  };
  function buildSupport() {
    if (!el("supportTitle")) return;
    var L = SUPPORT[lang];
    el("supportKicker").textContent = L.kicker;
    el("supportBadge").textContent = L.badge;
    el("supportTitle").textContent = L.title;
    el("supportText").textContent = L.text;
    el("supportBtn").textContent = L.btn;
  }

  function applyLanguage() {
    document.documentElement.lang = lang;
    var TITLES = {ar:"تطبيق تبتيل - Tabteel | القرآن الكريم، مواقيت الصلاة، الأذكار والقبلة", en:"Tabteel | Your Complete Islamic Companion",
      fr:"Tabteel | Votre compagnon islamique complet", ur:"تبتیل - Tabteel | آپ کا جامع اسلامی ساتھی"};
    if (!document.body.dataset.page) document.title = TITLES[lang];
    document.querySelectorAll(".brand-name").forEach(function (n) {
      n.textContent = (lang === "ar" || lang === "ur") ? "تبتيل" : "Tabteel";
    });
    document.documentElement.dir = t().dir;
    localStorage.setItem("tabteel-lang", lang);
    document.querySelectorAll("[data-setlang]").forEach(function (b) {
    b.addEventListener("click", function () { lang = b.dataset.setlang; applyLanguage(); });
  });
  document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.classList.toggle("active", b.dataset.lang === lang);
    });
    var cyc = el("langCycle");
    if (cyc) { cyc.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.7 2.6 4 5.7 4 9s-1.3 6.4-4 9c-2.7-2.6-4-5.7-4-9s1.3-6.4 4-9z"/></svg>'; cyc.innerHTML += '<span class="lang-code">' + lang.toUpperCase() + '</span>'; cyc.title = LANG_LABEL[lang]; cyc.setAttribute("aria-label", LANG_LABEL[lang]); }
    applyStaticText();
    buildThemeBar(); renderShare(); renderSalawat();
    buildFeatures(); buildTools(); buildThemeCards(); buildGallery(); if (currentScreenIdx !== 1 && el("showcaseScreen")) el("showcaseScreen").src = screensForLang()[currentScreenIdx]; cycleMushafColors(); buildFaq();
    buildDownload(); applyVideo(); buildLegal(); applyFooter(); buildReviews(); buildSupport();
    renderScreens();
  }

  document.querySelectorAll("[data-setlang]").forEach(function (b) {
    b.addEventListener("click", function () { lang = b.dataset.setlang; applyLanguage(); });
  });
  document.querySelectorAll(".lang-switch button").forEach(function (b) {
    b.addEventListener("click", function () { lang = b.dataset.lang; applyLanguage(); });
  });
  var cycBtn = el("langCycle");
  if (cycBtn) cycBtn.addEventListener("click", function () {
    lang = LANGS[(LANGS.indexOf(lang) + 1) % LANGS.length];
    applyLanguage();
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

  var mode = localStorage.getItem("tabteel-mode") || "night";
  var SUN = '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>';
  function applyMode() {
    document.documentElement.setAttribute("data-mode", mode);
    localStorage.setItem("tabteel-mode", mode);
    var b = el("modeBtn");
    if (b) b.innerHTML = mode === "night" ? SUN : MOON;
  }
  var modeBtn = el("modeBtn");
  if (modeBtn) modeBtn.addEventListener("click", function () {
    mode = mode === "night" ? "day" : "night"; applyMode();
  });
  var themeBtn = el("themeBtn"), themeMenu = el("themeMenu");
  if (themeBtn && themeMenu) {
    themeBtn.addEventListener("click", function (e) {
      e.stopPropagation(); themeMenu.hidden = !themeMenu.hidden;
    });
    document.addEventListener("click", function (e) {
      if (!themeMenu.contains(e.target)) themeMenu.hidden = true;
    });
    themeMenu.addEventListener("click", function () { themeMenu.hidden = true; });
  }
  applyMode();
  var SHARE = {
    ar:{title:"شارك الخير وانشر النفع",text:"الدال على الخير كفاعله — شارك تبتيل مع أهلك وأصحابك ليستفيدوا من تطبيق إسلامي مجاني بلا إعلانات.",main:"مشاركة فورية",wa:"واتساب",fb:"فيسبوك",copy:"نسخ الرابط",copied:"تم النسخ ✓",follow:"تابع صفحتنا الرسمية على فيسبوك",msg:"تطبيق تبتيل — رفيقك الإسلامي الشامل للقرآن والصلاة والأذكار، مجاني بالكامل وبدون إعلانات: https://tabteelapp.com"},
    en:{title:"Share the Good",text:"Whoever guides to goodness earns its reward — share Tabteel with family and friends.",main:"Share Now",wa:"WhatsApp",fb:"Facebook",copy:"Copy Link",copied:"Copied ✓",follow:"Follow our official Facebook page",msg:"Tabteel — your complete Islamic companion, fully free with no ads: https://tabteelapp.com"},
    fr:{title:"Partagez le bien",text:"Celui qui guide vers le bien en reçoit la récompense — partagez Tabteel avec vos proches.",main:"Partager",wa:"WhatsApp",fb:"Facebook",copy:"Copier le lien",copied:"Copié ✓",follow:"Suivez notre page Facebook officielle",msg:"Tabteel — votre compagnon islamique complet, gratuit et sans publicité : https://tabteelapp.com"},
    ur:{title:"خیر بانٹیں، نفع پھیلائیں",text:"نیکی کی طرف رہنمائی کرنے والے کو اسی کا اجر ملتا ہے — تبتیل اپنے عزیزوں کے ساتھ بانٹیں۔",main:"ابھی بانٹیں",wa:"واٹس ایپ",fb:"فیس بک",copy:"لنک کاپی کریں",copied:"کاپی ہو گیا ✓",follow:"ہمارا سرکاری فیس بک پیج فالو کریں",msg:"تبتیل — قرآن، نماز اور اذکار کے لیے آپ کا جامع اسلامی ساتھی، مکمل مفت اور بغیر اشتہارات: https://tabteelapp.com"}
  };
  function renderShare() {
    var sh = SHARE[lang] || SHARE.ar;
    if (!el("shareTitle")) return;
    el("shareTitle").textContent = sh.title;
    el("shareText").textContent = sh.text;
    el("shareMain").textContent = sh.main;
    el("shareWa").textContent = sh.wa;
    el("shareFb").textContent = sh.fb;
    el("shareCopy").textContent = sh.copy;
    el("shareFollow").textContent = sh.follow;
    el("shareFollow").href = (window.TABTEEL_CONFIG || {}).facebookPageUrl || "https://www.facebook.com/tabteelapp";
    el("shareWa").href = "https://wa.me/?text=" + encodeURIComponent(sh.msg);
    el("shareFb").href = "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent("https://tabteelapp.com");
  }
  if (el("shareMain")) {
    el("shareMain").addEventListener("click", function () {
      var sh = SHARE[lang] || SHARE.ar;
      if (navigator.share) navigator.share({title:"Tabteel",text:sh.msg,url:"https://tabteelapp.com"}).catch(function(){});
      else if (navigator.clipboard) navigator.clipboard.writeText(sh.msg);
    });
    el("shareCopy").addEventListener("click", function () {
      var sh = SHARE[lang] || SHARE.ar, btn = this;
      if (navigator.clipboard) navigator.clipboard.writeText("https://tabteelapp.com").then(function () {
        btn.textContent = sh.copied;
        setTimeout(function () { btn.textContent = sh.copy; }, 1800);
      });
    });
  }

  // ===== Nafahat Tabteel: salawat =====
  var SALAWAT = {
    formulas: ["اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّدٍ","اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ","صَلَّى اللهُ عَلَى نَبِيِّنَا مُحَمَّدٍ ﷺ"],
    ar:{kicker:"نَفَحَات تَبْتِيل",title:"صَلِّ عَلَى النَّبِيِّ ﷺ",ref:"[الأحزاب: 56]",tr:"",play:"استمع للصلاة على النبي ﷺ",tap:"صلِّ على النبي صلى الله عليه وسلم",count:"مجموع صلواتك",reset:"تصفير العداد",reminder:"تذكير صوتي كل",off:"إيقاف"},
    en:{kicker:"Nafahat Tabteel",title:"Send Blessings on the Prophet ﷺ",ref:"[Al-Ahzab: 56]",tr:"Indeed, Allah and His angels send blessings on the Prophet. O you who believe, send blessings and peace upon him.",play:"Listen to the salawat",tap:"I sent blessings on the Prophet ﷺ",count:"Your total blessings",reset:"Reset counter",reminder:"Audio reminder every",off:"Off"},
    fr:{kicker:"Nafahat Tabteel",title:"Priez sur le Prophète ﷺ",ref:"[Al-Ahzab : 56]",tr:"Certes, Allah et Ses anges prient sur le Prophète. Ô vous qui croyez, priez sur lui et saluez-le.",play:"Écouter la salawat",tap:"J'ai prié sur le Prophète ﷺ",count:"Vos prières au total",reset:"Réinitialiser",reminder:"Rappel audio toutes les",off:"Arrêt"},
    ur:{kicker:"نفحات تبتیل",title:"نبی ﷺ پر درود بھیجیں",ref:"[الاحزاب: 56]",tr:"بے شک اللہ اور اس کے فرشتے نبی پر درود بھیجتے ہیں، اے ایمان والو تم بھی ان پر درود و سلام بھیجو۔",play:"درود سنیں",tap:"میں نے نبی ﷺ پر درود بھیجا",count:"آپ کے کل درود",reset:"کاؤنٹر صفر کریں",reminder:"صوتی یاددہانی ہر",off:"بند"}
  };
  var salawatIdx = 0, salawatAudio = null, salawatTimer = null;
  function salawatTotal(){ return parseInt(localStorage.getItem("tabteel-salawat")||"0",10)||0; }
  function renderSalawat(){
    if (!el("salawatFab") || typeof SALAWAT === "undefined" || !SALAWAT) return;
    var L = SALAWAT[lang] || SALAWAT.ar, total = salawatTotal();
    var themeId = document.documentElement.dataset.theme || "emerald";
    if (window.SALAWAT_IMG) el("salawatFabImg").src = window.SALAWAT_IMG[themeId] || window.SALAWAT_IMG.emerald;
    if (window.SALAWAT_ICON && el("salawatLogo")) el("salawatLogo").src = window.SALAWAT_ICON[themeId] || window.SALAWAT_ICON.emerald;
    el("salawatBadge").textContent = total;
    el("salawatKicker").textContent = L.kicker;
    el("salawatTitle").textContent = L.title;
    el("salawatVerseRef").textContent = L.ref;
    el("salawatVerseTr").textContent = L.tr;
    el("salawatVerseTr").style.display = L.tr ? "" : "none";
    el("salawatFormula").textContent = SALAWAT.formulas[salawatIdx];
    el("salawatPlayLabel").textContent = L.play;
    el("salawatTap").textContent = L.tap;
    el("salawatCount").textContent = total;
    el("salawatCountLabel").textContent = L.count;
    el("salawatReset").textContent = L.reset;
    el("salawatReminderLabel").textContent = L.reminder;
    el("salawatOff").textContent = L.off;
    el("salawatRing").style.strokeDashoffset = 339.3 * (1 - (total % 10 === 0 && total > 0 ? 10 : total % 10) / 10);
  }
  function playSalawat(){
    if (!window.SALAWAT_AUDIO) return;
    if (!salawatAudio) { salawatAudio = new Audio(window.SALAWAT_AUDIO); salawatAudio.preload = "none"; }
    var btn = el("salawatPlay");
    salawatAudio.onended = function(){ if (btn) btn.classList.remove("playing"); };
    salawatAudio.currentTime = 0;
    salawatAudio.play().then(function(){ if (btn) btn.classList.add("playing"); }).catch(function(){});
  }
  if (el("salawatFab")) {
    el("salawatFab").addEventListener("click", function(){ el("salawatOverlay").hidden = false; renderSalawat(); });
    el("salawatClose").addEventListener("click", function(){ el("salawatOverlay").hidden = true; });
    el("salawatOverlay").addEventListener("click", function(e){ if (e.target === this) this.hidden = true; });
    el("salawatNext").addEventListener("click", function(){ salawatIdx = (salawatIdx+1)%3; renderSalawat(); });
    el("salawatPrev").addEventListener("click", function(){ salawatIdx = (salawatIdx+2)%3; renderSalawat(); });
    el("salawatPlay").addEventListener("click", playSalawat);
    el("salawatTap").addEventListener("click", function(){
      localStorage.setItem("tabteel-salawat", salawatTotal()+1);
      if (navigator.vibrate) navigator.vibrate(12);
      renderSalawat();
    });
    el("salawatReset").addEventListener("click", function(){ localStorage.setItem("tabteel-salawat","0"); renderSalawat(); });
    document.querySelectorAll(".salawat-reminder-btns button").forEach(function(b){
      b.addEventListener("click", function(){
        document.querySelectorAll(".salawat-reminder-btns button").forEach(function(x){x.classList.remove("active");});
        b.classList.add("active");
        if (salawatTimer) { clearInterval(salawatTimer); salawatTimer = null; }
        var min = parseInt(b.dataset.min,10);
        if (min > 0) salawatTimer = setInterval(playSalawat, min*60*1000);
      });
    });
    salawatTimer = setInterval(playSalawat, 60*1000);
  }

  applyLanguage();
  initCounter(); initDownloadCount();
})();

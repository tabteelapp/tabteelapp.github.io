// ===== Tabteel daily tools + zakat calculator (v86) — fail-safe, never breaks site =====
(function () {
  "use strict";
  function el(id) { try { return document.getElementById(id); } catch (e) { return null; } }
  function lang() {
    var l = (document.documentElement.lang || "ar").slice(0, 2);
    return ["ar", "en", "fr", "ur"].indexOf(l) >= 0 ? l : "ar";
  }
  var L = {
    ar: { title: "أدوات تبتيل اليومية", sub: "نفحات يومية من تطبيق تبتيل — التاريخ الهجري، مواقيت الصلاة، آية اليوم وإذاعة القرآن.",
      hijri: "التاريخ الهجري اليوم", nextOcc: "أقرب مناسبة", daysLeft: function (n) { return n === 0 ? "اليوم!" : n + " يوم"; }, remain: "باقي على",
      ramadan: "شهر رمضان المبارك", fitr: "عيد الفطر", arafah: "يوم عرفة", adha: "عيد الأضحى", occShort: { ramadan: "رمضان", fitr: "عيد الفطر", arafah: "يوم عرفة", adha: "عيد الأضحى" }, live: "مباشر", saudiShort: "السعودية", cairoShort: "القاهرة",
      prayer: "مواقيت الصلاة", nextPrayer: "الصلاة القادمة", myLoc: "تحديد موقعي", loading: "جارٍ تحميل المواقيت…",
      prayerErr: "تعذّر تحميل المواقيت، حاول مرة أخرى.", prayerFoot: "للأذان الكامل وودجات الشاشة — حمّل تبتيل",
      fajr: "الفجر", dhuhr: "الظهر", asr: "العصر", maghrib: "المغرب", isha: "العشاء",
      verse: "آية اليوم", shareWa: "مشاركة على واتساب", copy: "نسخ الآية", copied: "تم النسخ ✓",
      radio: "إذاعة القرآن الكريم", zakatCard: "حاسبة الزكاة", zakatSub: "احسب زكاة مالك وذهبك بسعر الذهب الحي، واعرف هل بلغ مالك النصاب.", zakatCta: "احسب زكاتك الآن", saudi: "إذاعة السعودية", cairo: "إذاعة القاهرة", play: "تشغيل", stop: "إيقاف", playing: "يُبث الآن",
      cities: ["مكة المكرمة", "المدينة المنورة", "الرياض", "القاهرة", "دبي", "إسطنبول", "باريس", "لندن", "كراتشي"] },
    en: { title: "Tabteel Daily Tools", sub: "Daily blessings from Tabteel — Hijri date, prayer times, verse of the day and Quran radio.",
      hijri: "Today's Hijri date", nextOcc: "Nearest occasion", daysLeft: function (n) { return n === 0 ? "Today!" : n + " days"; }, remain: "Until",
      ramadan: "Ramadan", fitr: "Eid al-Fitr", arafah: "Day of Arafah", adha: "Eid al-Adha", occShort: { ramadan: "Ramadan", fitr: "Eid al-Fitr", arafah: "Arafah", adha: "Eid al-Adha" }, live: "Live", saudiShort: "Saudi", cairoShort: "Cairo",
      prayer: "Prayer Times", nextPrayer: "Next prayer", myLoc: "Use my location", loading: "Loading prayer times…",
      prayerErr: "Could not load prayer times, please try again.", prayerFoot: "Full adhan & widgets — get Tabteel",
      fajr: "Fajr", dhuhr: "Dhuhr", asr: "Asr", maghrib: "Maghrib", isha: "Isha",
      verse: "Verse of the Day", shareWa: "Share on WhatsApp", copy: "Copy verse", copied: "Copied ✓",
      radio: "Quran Radio", zakatCard: "Zakat Calculator", zakatSub: "Calculate zakat on your money and gold at live gold prices, and check the nisab.", zakatCta: "Calculate your zakat", saudi: "Saudi Quran Radio", cairo: "Cairo Quran Radio", play: "Play", stop: "Stop", playing: "Now playing",
      cities: ["Makkah", "Madinah", "Riyadh", "Cairo", "Dubai", "Istanbul", "Paris", "London", "Karachi"] },
    fr: { title: "Outils quotidiens Tabteel", sub: "Bienfaits quotidiens de Tabteel — date hégirienne, horaires de prière, verset du jour et radio du Coran.",
      hijri: "Date hégirienne du jour", nextOcc: "Prochaine occasion", daysLeft: function (n) { return n === 0 ? "Aujourd'hui !" : n + " jours"; }, remain: "Avant",
      ramadan: "Ramadan", fitr: "Aïd al-Fitr", arafah: "Jour d'Arafat", adha: "Aïd al-Adha", occShort: { ramadan: "Ramadan", fitr: "Aïd al-Fitr", arafah: "Arafat", adha: "Aïd al-Adha" }, live: "En direct", saudiShort: "Saoudienne", cairoShort: "Le Caire",
      prayer: "Horaires de prière", nextPrayer: "Prochaine prière", myLoc: "Ma position", loading: "Chargement des horaires…",
      prayerErr: "Impossible de charger les horaires, réessayez.", prayerFoot: "Adhan complet & widgets — Tabteel",
      fajr: "Fajr", dhuhr: "Dhuhr", asr: "Asr", maghrib: "Maghrib", isha: "Isha",
      verse: "Verset du jour", shareWa: "Partager sur WhatsApp", copy: "Copier le verset", copied: "Copié ✓",
      radio: "Radio du Coran", zakatCard: "Calculateur de Zakat", zakatSub: "Calculez la zakat de votre argent et de votre or au prix de l'or en direct.", zakatCta: "Calculer votre zakat", saudi: "Radio saoudienne", cairo: "Radio du Caire", play: "Écouter", stop: "Arrêter", playing: "En cours",
      cities: ["La Mecque", "Médine", "Riyad", "Le Caire", "Dubaï", "Istanbul", "Paris", "Londres", "Karachi"] },
    ur: { title: "تبتیل کے روزمرہ اوزار", sub: "تبتیل کی روزانہ برکتیں — ہجری تاریخ، نماز کے اوقات، آج کی آیت اور قرآن ریڈیو۔",
      hijri: "آج کی ہجری تاریخ", nextOcc: "قریب ترین موقع", daysLeft: function (n) { return n === 0 ? "آج!" : n + " دن"; }, remain: "باقی",
      ramadan: "ماہِ رمضان", fitr: "عید الفطر", arafah: "یومِ عرفہ", adha: "عید الاضحیٰ", occShort: { ramadan: "رمضان", fitr: "عید الفطر", arafah: "یومِ عرفہ", adha: "عید الاضحیٰ" }, live: "براہ راست", saudiShort: "سعودی", cairoShort: "قاہرہ",
      prayer: "نماز کے اوقات", nextPrayer: "اگلی نماز", myLoc: "میرا مقام", loading: "اوقات لوڈ ہو رہے ہیں…",
      prayerErr: "اوقات لوڈ نہیں ہو سکے، دوبارہ کوشش کریں۔", prayerFoot: "مکمل اذان و وِجٹس — تبتیل ڈاؤن لوڈ کریں",
      fajr: "فجر", dhuhr: "ظہر", asr: "عصر", maghrib: "مغرب", isha: "عشاء",
      verse: "آج کی آیت", shareWa: "واٹس ایپ پر بانٹیں", copy: "آیت کاپی کریں", copied: "کاپی ہو گیا ✓",
      radio: "قرآن ریڈیو", zakatCard: "زکاۃ کیلکولیٹر", zakatSub: "سونے کی لائیو قیمت پر اپنے مال اور سونے کی زکاۃ معلوم کریں۔", zakatCta: "اپنی زکاۃ معلوم کریں", saudi: "سعودی قرآن ریڈیو", cairo: "قاہرہ قرآن ریڈیو", play: "چلائیں", stop: "روکیں", playing: "ابھی چل رہا ہے",
      cities: ["مکہ مکرمہ", "مدینہ منورہ", "ریاض", "قاہرہ", "دبئی", "استنبول", "پیرس", "لندن", "کراچی"] }
  };
  function t() { return L[lang()] || L.ar; }
  var ICON = {
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6.5-5.4-6.5-10.2A6.5 6.5 0 0 1 12 4a6.5 6.5 0 0 1 6.5 6.8C18.5 15.6 12 21 12 21z"/><circle cx="12" cy="10.6" r="2.3"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3z"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15H4.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6.5" y="5" width="4" height="14" rx="1.2"/><rect x="13.5" y="5" width="4" height="14" rx="1.2"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="dt-arrow"><path d="M7 17L17 7M9 7h8v8"/></svg>'
  };


  // ---------- Hijri ----------
  function hijriParts(date) {
    var parts = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { day: "numeric", month: "numeric", year: "numeric" }).formatToParts(date);
    var o = {};
    parts.forEach(function (p) { o[p.type] = parseInt(p.value, 10); });
    return o;
  }
  function renderHijri() {
    var box = el("dtHijriDate"); if (!box) return;
    try {
      var now = new Date();
      var loc = { ar: "ar-SA", en: "en", fr: "fr", ur: "ur" }[lang()];
      box.textContent = new Intl.DateTimeFormat(loc + "-u-ca-islamic-umalqura", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(now);
      var occ = [ { m: 9, d: 1, k: "ramadan" }, { m: 10, d: 1, k: "fitr" }, { m: 12, d: 9, k: "arafah" }, { m: 12, d: 10, k: "adha" } ];
      var found = null;
      for (var i = 0; i <= 400 && !found; i++) {
        var dt = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
        var h = hijriParts(dt);
        for (var j = 0; j < occ.length; j++) {
          if (h.month === occ[j].m && h.day === occ[j].d) { found = { k: occ[j].k, days: i }; break; }
        }
      }
      if (found && el("dtOccasion")) {
        el("dtOccasion").textContent = found.days === 0 ? (t().occShort[found.k] || t()[found.k]) + " " + t().daysLeft(0) : t().remain + " " + (t().occShort[found.k] || t()[found.k]) + " " + t().daysLeft(found.days);
      }
    } catch (e) {}
  }

  // ---------- Prayer times ----------
  var CITIES = [
    { city: "Makkah", country: "Saudi Arabia" }, { city: "Madinah", country: "Saudi Arabia" },
    { city: "Riyadh", country: "Saudi Arabia" }, { city: "Cairo", country: "Egypt" },
    { city: "Dubai", country: "UAE" }, { city: "Istanbul", country: "Turkey" },
    { city: "Paris", country: "France" }, { city: "London", country: "United Kingdom" },
    { city: "Karachi", country: "Pakistan" }
  ];
  var prayerData = null, prayerTimer = null;
  function ddmmyyyy(d) {
    function p(n) { return (n < 10 ? "0" : "") + n; }
    return p(d.getDate()) + "-" + p(d.getMonth() + 1) + "-" + d.getFullYear();
  }
  function fetchPrayer(url) {
    var status = el("dtPrayerStatus");
    if (status) status.textContent = t().loading;
    fetch(url).then(function (r) { return r.json(); }).then(function (d) {
      if (!d || !d.data || !d.data.timings) throw new Error("bad");
      prayerData = d.data.timings;
      if (status) status.textContent = "";
      renderPrayer();
    }).catch(function () { if (status) status.textContent = t().prayerErr; });
  }
  function loadCity(idx) {
    var c = CITIES[idx] || CITIES[0];
    fetchPrayer("https://api.aladhan.com/v1/timingsByCity/" + ddmmyyyy(new Date()) +
      "?city=" + encodeURIComponent(c.city) + "&country=" + encodeURIComponent(c.country) + "&method=4");
  }
  function renderPrayer() {
    var grid = el("dtPrayerGrid"); if (!grid || !prayerData) return;
    var keys = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
    var labels = [t().fajr, t().dhuhr, t().asr, t().maghrib, t().isha];
    var now = new Date(), nextIdx = -1, nextDate = null;
    var times = keys.map(function (k) {
      var hm = String(prayerData[k] || "00:00").slice(0, 5).split(":");
      var dt = new Date(now.getFullYear(), now.getMonth(), now.getDate(), +hm[0], +hm[1]);
      return dt;
    });
    for (var i = 0; i < times.length; i++) { if (times[i] > now) { nextIdx = i; nextDate = times[i]; break; } }
    if (nextIdx < 0) { nextIdx = 0; nextDate = new Date(times[0].getTime() + 86400000); }
    grid.innerHTML = "";
    keys.forEach(function (k, i) {
      var div = document.createElement("div");
      div.className = "dt-prayer" + (i === nextIdx ? " next" : "");
      div.innerHTML = "<span></span><b></b>";
      div.querySelector("span").textContent = labels[i];
      div.querySelector("b").textContent = String(prayerData[k] || "").slice(0, 5);
      grid.appendChild(div);
    });
    var prevDate;
    if (nextIdx > 0) prevDate = times[nextIdx - 1];
    else if (nextDate > times[0]) prevDate = times[4];
    else prevDate = new Date(times[4].getTime() - 86400000);
    var lbl = el("dtNextLabel"); if (lbl) lbl.textContent = t().nextPrayer;
    var nm = el("dtNextName"); if (nm) nm.textContent = labels[nextIdx];
    function tick() {
      var cd = el("dtCountdown"); if (!cd) return;
      var nowMs = Date.now();
      var diff = Math.max(0, nextDate - nowMs);
      var h = Math.floor(diff / 3600000), m = Math.floor(diff % 3600000 / 60000), s = Math.floor(diff % 60000 / 1000);
      function p(n) { return (n < 10 ? "0" : "") + n; }
      cd.textContent = p(h) + ":" + p(m) + ":" + p(s);
      var fill = el("dtProgressFill");
      if (fill) {
        var span = Math.max(1, nextDate - prevDate);
        var pct = Math.min(100, Math.max(0, (nowMs - prevDate) / span * 100));
        fill.style.width = pct.toFixed(2) + "%";
      }
      if (diff <= 0) renderPrayer();
    }
    tick();
    if (prayerTimer) clearInterval(prayerTimer);
    prayerTimer = setInterval(tick, 1000);
  }
  function initPrayer() {
    var sel = el("dtCity"); if (!sel) return;
    function fillCities() {
      var cur = sel.value || "0";
      sel.innerHTML = "";
      t().cities.forEach(function (name, i) {
        var o = document.createElement("option"); o.value = i; o.textContent = name; sel.appendChild(o);
      });
      sel.value = cur;
    }
    fillCities();
    sel.addEventListener("change", function () { loadCity(+sel.value); });
    var locBtn = el("dtLocate");
    if (locBtn) locBtn.addEventListener("click", function () {
      if (!navigator.geolocation) return;
      navigator.geolocation.getCurrentPosition(function (pos) {
        fetchPrayer("https://api.aladhan.com/v1/timings/" + ddmmyyyy(new Date()) +
          "?latitude=" + pos.coords.latitude + "&longitude=" + pos.coords.longitude + "&method=4");
      }, function () { var s = el("dtPrayerStatus"); if (s) s.textContent = t().prayerErr; });
    });
    loadCity(0);
    initPrayer.fillCities = fillCities;
  }

  // ---------- Verse of the day ----------
  var VERSES = [
    ["﴿فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ﴾", "البقرة: 152", "اذكروا الله بالطاعة يذكركم بالمغفرة والثواب، واشكروا نعمه ولا تجحدوها.", "Remember Allah, and He will remember you; be grateful and do not deny His blessings.", "Souvenez-vous d'Allah, Il se souviendra de vous ; soyez reconnaissants.", "اللہ کو یاد کرو، وہ تمہیں یاد کرے گا، اور شکر کرو۔"],
    ["﴿لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا﴾", "البقرة: 286", "لا يحمّل الله أحدًا فوق طاقته، فكل ابتلاء على قدر الاحتمال.", "Allah does not burden a soul beyond its capacity.", "Allah n'impose à aucune âme plus qu'elle ne peut supporter.", "اللہ کسی جان کو اس کی طاقت سے زیادہ تکلیف نہیں دیتا۔"],
    ["﴿وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنْتُمُ الْأَعْلَوْنَ إِنْ كُنْتُمْ مُؤْمِنِينَ﴾", "آل عمران: 139", "لا تضعفوا ولا تحزنوا، فأنتم الأعلى بالإيمان والحق.", "Do not weaken or grieve; you will be superior if you are believers.", "Ne faiblissez pas et ne vous affligez pas ; vous aurez le dessus si vous êtes croyants.", "کمزور نہ پڑو اور غم نہ کرو، تم ہی غالب رہو گے اگر ایمان والے ہو۔"],
    ["﴿إِنْ يَنْصُرْكُمُ اللَّهُ فَلَا غَالِبَ لَكُمْ﴾", "آل عمران: 160", "من كان الله معه بنصره فلا يقدر أحد على غلبته.", "If Allah helps you, none can overcome you.", "Si Allah vous secourt, nul ne peut vous vaincre.", "اگر اللہ تمہاری مدد کرے تو کوئی تم پر غالب نہیں آ سکتا۔"],
    ["﴿وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ﴾", "المائدة: 2", "تعاونوا على فعل الخير وترك المعاصي.", "Cooperate in righteousness and piety.", "Entraidez-vous dans la bonté et la piété.", "نیکی اور پرہیزگاری میں ایک دوسرے کی مدد کرو۔"],
    ["﴿قُلْ إِنَّ صَلَاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ﴾", "الأنعام: 162", "كل عبادتي وحياتي ومماتي خالصة لله وحده.", "My prayer, sacrifice, life and death are for Allah, Lord of the worlds.", "Ma prière, mon sacrifice, ma vie et ma mort appartiennent à Allah.", "میری نماز، قربانی، زندگی اور موت اللہ رب العالمین کے لیے ہے۔"],
    ["﴿وَادْعُوهُ خَوْفًا وَطَمَعًا ۚ إِنَّ رَحْمَتَ اللَّهِ قَرِيبٌ مِنَ الْمُحْسِنِينَ﴾", "الأعراف: 56", "ادعوا ربكم خائفين من عقابه طامعين في رحمته القريبة من المحسنين.", "Call upon Him in fear and hope; Allah's mercy is near the doers of good.", "Invoquez-Le avec crainte et espoir ; Sa miséricorde est proche des bienfaisants.", "اسے خوف اور امید سے پکارو، اللہ کی رحمت نیکوکاروں کے قریب ہے۔"],
    ["﴿قُلْ لَنْ يُصِيبَنَا إِلَّا مَا كَتَبَ اللَّهُ لَنَا ۚ هُوَ مَوْلَانَا﴾", "التوبة: 51", "لن يصيبنا إلا ما قدّره الله لنا، فهو ناصرنا ومتولي أمورنا.", "Nothing will befall us except what Allah has decreed for us.", "Rien ne nous atteindra sauf ce qu'Allah a décrété pour nous.", "ہمیں وہی پہنچے گا جو اللہ نے ہمارے لیے لکھ دیا ہے۔"],
    ["﴿أَلَا إِنَّ أَوْلِيَاءَ اللَّهِ لَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ﴾", "يونس: 62", "أولياء الله المؤمنون المتقون لا خوف عليهم ولا حزن.", "The allies of Allah have no fear, nor do they grieve.", "Les alliés d'Allah n'ont ni crainte ni tristesse.", "اللہ کے دوستوں پر نہ خوف ہے نہ وہ غمگین ہوں گے۔"],
    ["﴿وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ ۚ عَلَيْهِ تَوَكَّلْتُ وَإِلَيْهِ أُنِيبُ﴾", "هود: 88", "ما توفيقي في كل أمري إلا بعون الله، عليه اعتمدت وإليه أرجع.", "My success is only by Allah; upon Him I rely and to Him I return.", "Ma réussite ne vient que d'Allah ; en Lui je place ma confiance.", "میری توفیق صرف اللہ کی طرف سے ہے، اسی پر بھروسا ہے۔"],
    ["﴿وَلَا تَيْأَسُوا مِنْ رَوْحِ اللَّهِ﴾", "يوسف: 87", "لا تقنطوا من رحمة الله وفرجه، فاليأس ليس من صفة المؤمنين.", "Do not despair of Allah's mercy and relief.", "Ne désespérez pas de la miséricorde d'Allah.", "اللہ کی رحمت سے ناامید نہ ہو۔"],
    ["﴿أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ﴾", "الرعد: 28", "بذكر الله تسكن القلوب وتطمئن وتزول همومها.", "Verily, in the remembrance of Allah hearts find rest.", "C'est par le rappel d'Allah que les cœurs s'apaisent.", "اللہ کے ذکر سے دلوں کو اطمینان ملتا ہے۔"],
    ["﴿لَئِنْ شَكَرْتُمْ لَأَزِيدَنَّكُمْ﴾", "إبراهيم: 7", "إن شكرتم نعم الله بالطاعة زادكم من فضله.", "If you are grateful, I will surely increase you in favor.", "Si vous êtes reconnaissants, J'augmenterai Mes bienfaits pour vous.", "اگر شکر کرو گے تو میں تمہیں اور زیادہ دوں گا۔"],
    ["﴿إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ﴾", "الحجر: 9", "الله أنزل القرآن وتكفل بحفظه من التحريف إلى يوم القيامة.", "We sent down the Reminder, and We will surely guard it.", "Nous avons fait descendre le Rappel et Nous en sommes le Gardien.", "ہم نے ہی ذکر نازل کیا اور ہم ہی اس کی حفاظت کرنے والے ہیں۔"],
    ["﴿إِنَّ اللَّهَ يَأْمُرُ بِالْعَدْلِ وَالْإِحْسَانِ وَإِيتَاءِ ذِي الْقُرْبَىٰ﴾", "النحل: 90", "يأمر الله بالعدل والإحسان وصلة الأرحام، وينهى عن كل قبيح.", "Allah commands justice, excellence and giving to relatives.", "Allah ordonne la justice, la bienfaisance et le don aux proches.", "اللہ عدل، احسان اور رشتہ داروں کو دینے کا حکم دیتا ہے۔"],
    ["﴿وَقُلْ رَبِّ زِدْنِي عِلْمًا﴾", "طه: 114", "دعاء نبوي بطلب زيادة العلم النافع من الله.", "Say: My Lord, increase me in knowledge.", "Dis : Seigneur, augmente ma science.", "کہو: اے میرے رب، میرے علم میں اضافہ فرما۔"],
    ["﴿لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ ۖ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ﴾", "الأنبياء: 87", "دعاء يونس عليه السلام الذي فرّج الله به كربه، فادعُ به عند الشدائد.", "The dua of Yunus, by which Allah relieved his distress.", "L'invocation de Yunus, par laquelle Allah l'a délivré.", "یونس علیہ السلام کی دعا جس سے اللہ نے ان کی تکلیف دور کی۔"],
    ["﴿اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ﴾", "النور: 35", "الله منوّر السماوات والأرض بهدايته ونوره الذي يهدي به من يشاء.", "Allah is the Light of the heavens and the earth.", "Allah est la Lumière des cieux et de la terre.", "اللہ آسمانوں اور زمین کا نور ہے۔"],
    ["﴿وَعِبَادُ الرَّحْمَٰنِ الَّذِينَ يَمْشُونَ عَلَى الْأَرْضِ هَوْنًا﴾", "الفرقان: 63", "عباد الرحمن يمشون بتواضع وسكينة، وإذا خاطبهم الجاهلون قالوا سلامًا.", "The servants of the Most Merciful walk humbly upon the earth.", "Les serviteurs du Tout Miséricordieux marchent humblement sur la terre.", "رحمن کے بندے زمین پر عاجزی سے چلتے ہیں۔"],
    ["﴿وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا﴾", "العنكبوت: 69", "من جاهد نفسه في طاعة الله هداه الله طرق الحق والخير.", "Those who strive for Us — We will guide them to Our paths.", "Ceux qui luttent pour Nous, Nous les guiderons sur Nos voies.", "جو ہماری راہ میں کوشش کرتے ہیں ہم انہیں اپنے راستے دکھاتے ہیں۔"],
    ["﴿يَا بُنَيَّ أَقِمِ الصَّلَاةَ وَأْمُرْ بِالْمَعْرُوفِ وَانْهَ عَنِ الْمُنْكَرِ﴾", "لقمان: 17", "وصية لقمان لابنه: حافظ على الصلاة وادعُ إلى الخير واصبر على الأذى.", "O my son, establish prayer, enjoin good and forbid evil.", "Ô mon fils, accomplis la prière, ordonne le bien et interdis le mal.", "اے میرے بیٹے، نماز قائم کرو، بھلائی کا حکم دو اور برائی سے روکو۔"],
    ["﴿إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ ۚ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا﴾", "الأحزاب: 56", "الله وملائكته يثنون على النبي ﷺ، فأكثروا من الصلاة والسلام عليه.", "Allah and His angels send blessings on the Prophet; so send blessings and peace upon him.", "Allah et Ses anges prient sur le Prophète ; priez donc sur lui.", "اللہ اور اس کے فرشتے نبی پر درود بھیجتے ہیں، تم بھی درود و سلام بھیجو۔"],
    ["﴿قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنْفُسِهِمْ لَا تَقْنَطُوا مِنْ رَحْمَةِ اللَّهِ﴾", "الزمر: 53", "باب التوبة مفتوح، فلا تيأسوا من مغفرة الله مهما عظمت الذنوب.", "Do not despair of Allah's mercy; He forgives all sins.", "Ne désespérez pas de la miséricorde d'Allah ; Il pardonne tous les péchés.", "اللہ کی رحمت سے ناامید نہ ہو، وہ تمام گناہ معاف کر دیتا ہے۔"],
    ["﴿وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ﴾", "غافر: 60", "الله يدعوك أن تدعوه ويعدك بالإجابة، فلا تترك الدعاء.", "Your Lord says: Call upon Me, I will respond to you.", "Votre Seigneur dit : Invoquez-Moi, Je vous répondrai.", "تمہارا رب فرماتا ہے: مجھے پکارو، میں تمہاری دعا قبول کروں گا۔"],
    ["﴿فَإِنَّ مَعَ الْعُسْرِ يُسْرًا * إِنَّ مَعَ الْعُسْرِ يُسْرًا﴾", "الشرح: 5-6", "مع كل ضيق فرج قريب، ولن يغلب عسرٌ يسرين.", "Indeed, with hardship comes ease; indeed, with hardship comes ease.", "À côté de la difficulté est, certes, une facilité.", "بے شک تنگی کے ساتھ آسانی ہے۔"],
    ["﴿وَمَنْ يَتَّقِ اللَّهَ يَجْعَلْ لَهُ مَخْرَجًا * وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ﴾", "الطلاق: 2-3", "من يتقي الله يجعل له من كل ضيق مخرجًا ويرزقه من حيث لا يتوقع.", "Whoever is mindful of Allah, He makes a way out for him and provides from where he does not expect.", "Quiconque craint Allah, Il lui ménage une issue et le pourvoit d'où il ne s'y attend pas.", "جو اللہ سے ڈرتا ہے اللہ اس کے لیے نکلنے کا راستہ بناتا ہے اور بے گمان رزق دیتا ہے۔"],
    ["﴿إِنَّ اللَّهَ مَعَ الصَّابِرِينَ﴾", "البقرة: 153", "الله مع الصابرين بعونه وتأييده، فاصبر واحتسب.", "Indeed, Allah is with the patient.", "Allah est avec les patients.", "بے شک اللہ صبر کرنے والوں کے ساتھ ہے۔"],
    ["﴿رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ﴾", "البقرة: 201", "دعاء جامع لخيري الدنيا والآخرة والنجاة من النار.", "Our Lord, give us good in this world and good in the Hereafter, and shield us from the Fire.", "Seigneur, accorde-nous le bien ici-bas et dans l'au-delà, et protège-nous du Feu.", "اے ہمارے رب، ہمیں دنیا اور آخرت کی بھلائی عطا فرما اور آگ سے بچا۔"],
    ["﴿حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ﴾", "آل عمران: 173", "الله كافينا ونعم من نتوكل عليه في كل أمورنا.", "Allah is sufficient for us, and He is the best Disposer of affairs.", "Allah nous suffit, Il est le meilleur garant.", "اللہ ہمیں کافی ہے اور وہ بہترین کارساز ہے۔"],
    ["﴿وَقُلِ اعْمَلُوا فَسَيَرَى اللَّهُ عَمَلَكُمْ وَرَسُولُهُ وَالْمُؤْمِنُونَ﴾", "التوبة: 105", "اعملوا الصالحات فالله مطّلع على أعمالكم وسيجازيكم عليها.", "Work, for Allah will see your deeds, and His Messenger and the believers.", "Œuvrez, Allah verra vos œuvres, ainsi que Son Messager et les croyants.", "عمل کرو، اللہ تمہارے اعمال دیکھے گا اور اس کا رسول اور ایمان والے بھی۔"]
  ];
  function verseOfDay() { return VERSES[(new Date().getDate() - 1) % VERSES.length]; }
  function renderVerse() {
    var v = verseOfDay(); if (!el("dtVerse")) return;
    el("dtVerse").textContent = v[0];
    el("dtVerseRef").textContent = "[" + v[1] + "]";
    var idx = { ar: 2, en: 3, fr: 4, ur: 5 }[lang()];
    el("dtVerseTafsir").textContent = v[idx];
  }
  function verseShareText() {
    var v = verseOfDay();
    return v[0] + " [" + v[1] + "]\n— من تطبيق تبتيل | https://tabteelapp.com";
  }
  function initVerse() {
    var wa = el("dtVerseWa"), cp = el("dtVerseCopy");
    if (wa) wa.addEventListener("click", function () {
      window.open("https://wa.me/?text=" + encodeURIComponent(verseShareText()), "_blank", "noopener");
    });
    if (cp) cp.addEventListener("click", function () {
      var done = function () { cp.innerHTML = ICON.copy + "<span></span>"; cp.querySelector("span").textContent = t().copied; setTimeout(renderLabels, 1800); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(verseShareText()).then(done).catch(function () {});
    });
  }

  // ---------- Radio ----------
  var STATIONS = { saudi: "https://backup.qurango.net/radio/riyadh", cairo: "https://stream.radiojar.com/8s5u5tpdtwzuv" };
  var radioAudio = null, radioStation = "saudi";
  function renderRadio() {
    var play = el("dtRadioPlay"), wave = el("dtRadioWave"), now = el("dtRadioNow");
    var isPlaying = radioAudio && !radioAudio.paused;
    if (play) { play.innerHTML = isPlaying ? ICON.pause : ICON.play; play.setAttribute("aria-label", isPlaying ? t().stop : t().play); play.classList.toggle("playing", !!isPlaying); }
    if (wave) wave.classList.toggle("playing", !!isPlaying);
    var stName = el("dtRadioStation");
    if (stName) stName.textContent = radioStation === "saudi" ? t().saudi : t().cairo;
    if (now) now.innerHTML = isPlaying ? '<span class="dt-live-dot"></span><span></span>' : "";
    if (now && isPlaying) now.querySelector("span:last-child").textContent = t().live;
    ["saudi", "cairo"].forEach(function (k) {
      var b = el(k === "saudi" ? "dtStationSaudi" : "dtStationCairo");
      if (b) b.classList.toggle("active", radioStation === k);
    });
  }
  function initRadio() {
    var play = el("dtRadioPlay"); if (!play) return;
    function setStation(k) {
      radioStation = k;
      if (radioAudio && !radioAudio.paused) { radioAudio.src = STATIONS[k]; radioAudio.play().catch(function () {}); }
      renderRadio();
    }
    var bs = el("dtStationSaudi"), bc = el("dtStationCairo");
    if (bs) bs.addEventListener("click", function () { setStation("saudi"); });
    if (bc) bc.addEventListener("click", function () { setStation("cairo"); });
    play.addEventListener("click", function () {
      try {
        if (!radioAudio) {
          radioAudio = new Audio(); radioAudio.preload = "none";
          radioAudio.addEventListener("playing", renderRadio);
          radioAudio.addEventListener("pause", renderRadio);
          radioAudio.addEventListener("error", renderRadio);
        }
        if (radioAudio.paused) { radioAudio.src = STATIONS[radioStation]; radioAudio.play().catch(function () {}); }
        else { radioAudio.pause(); radioAudio.removeAttribute("src"); radioAudio.load(); }
      } catch (e) {}
      renderRadio();
    });
  }

  // ---------- Labels ----------
  function setText(id, txt) { var n = el(id); if (n) n.textContent = txt; }
  function renderLabels() {
    setText("dtTitle", t().title); setText("dtTitleH", t().title); setText("dtSub", t().sub);
    setText("dtHijriTitle", t().hijri);
    setText("dtPrayerTitle", t().prayer);
    var loc = el("dtLocate"); if (loc) loc.innerHTML = ICON.pin + "<span></span>", loc.querySelector("span").textContent = t().myLoc;
    var foot = el("dtPrayerFoot"); if (foot) foot.innerHTML = "<span></span>" + ICON.arrow, foot.querySelector("span").textContent = t().prayerFoot;
    setText("dtVerseTitle", t().verse);
    var waB = el("dtVerseWa"); if (waB) waB.innerHTML = ICON.wa + "<span></span>", waB.querySelector("span").textContent = t().shareWa;
    var cpB = el("dtVerseCopy"); if (cpB) cpB.innerHTML = ICON.copy + "<span></span>", cpB.querySelector("span").textContent = t().copy;
    setText("dtRadioTitle", t().radio); setText("dtZakatTitle", t().zakatCard); setText("dtZakatSub", t().zakatSub); setText("dtZakatCta", t().zakatCta); setText("dtStationSaudi", t().saudiShort); setText("dtStationCairo", t().cairoShort);
    renderHijri(); renderVerse(); renderRadio();
    if (prayerData) renderPrayer();
    if (initPrayer.fillCities) initPrayer.fillCities();
    renderZakatLabels();
  }

  // ---------- Zakat ----------
  var Z = {
    ar: { title: "حاسبة الزكاة", sub: "احسب زكاة مالك وذهبك بسهولة، بأسعار حية ومقدار النصاب الشرعي (85 جرام ذهب عيار 24).",
      cash: "المبلغ النقدي", gold: "جرامات الذهب", karat: "العيار", currency: "العملة",
      goldPrice: "سعر جرام الذهب عيار 24 (يدوي اختياري)", goldPricePh: "اتركه فارغًا للسعر الحي",
      live: "السعر الحي لجرام الذهب", nisab: "قيمة النصاب (85 جرامًا)", reached: "بلغ مالك النصاب، والزكاة واجبة",
      notReached: "لم يبلغ مالك النصاب بعد", total: "إجمالي المال الخاضع للزكاة", due: "مقدار الزكاة الواجبة (2.5%)",
      fetching: "جارٍ جلب الأسعار الحية…", fetchErr: "تعذّر جلب الأسعار الحية، أدخل سعر الجرام يدويًا.",
      foot: "لأدوات إسلامية شاملة وحاسبة زكاة متكاملة — حمّل تطبيق تبتيل" },
    en: { title: "Zakat Calculator", sub: "Calculate zakat on your money and gold with live prices and the nisab threshold (85g of 24k gold).",
      cash: "Cash amount", gold: "Gold grams", karat: "Karat", currency: "Currency",
      goldPrice: "Gold price per gram, 24k (optional manual)", goldPricePh: "Leave empty for live price",
      live: "Live gold price per gram", nisab: "Nisab value (85 grams)", reached: "Your wealth reached the nisab — zakat is due",
      notReached: "Your wealth has not reached the nisab yet", total: "Total zakatable wealth", due: "Zakat due (2.5%)",
      fetching: "Fetching live prices…", fetchErr: "Could not fetch live prices, enter the gram price manually.",
      foot: "For complete Islamic tools and a full zakat calculator — download Tabteel" },
    fr: { title: "Calculateur de Zakat", sub: "Calculez la zakat de votre argent et de votre or avec les prix en direct et le seuil du nisab (85 g d'or 24 carats).",
      cash: "Montant en espèces", gold: "Grammes d'or", karat: "Carats", currency: "Devise",
      goldPrice: "Prix du gramme d'or 24 carats (manuel, optionnel)", goldPricePh: "Laissez vide pour le prix en direct",
      live: "Prix de l'or en direct par gramme", nisab: "Valeur du nisab (85 grammes)", reached: "Votre patrimoine atteint le nisab — la zakat est due",
      notReached: "Votre patrimoine n'atteint pas encore le nisab", total: "Patrimoine total soumis à la zakat", due: "Zakat due (2,5 %)",
      fetching: "Récupération des prix en direct…", fetchErr: "Prix en direct indisponibles, saisissez le prix du gramme manuellement.",
      foot: "Pour des outils islamiques complets — téléchargez Tabteel" },
    ur: { title: "زکوٰۃ کیلکولیٹر", sub: "زندہ قیمتوں اور نصاب (85 گرام 24 قیراط سونا) کے ساتھ اپنے مال اور سونے کی زکوٰۃ حساب کریں۔",
      cash: "نقد رقم", gold: "سونے کے گرام", karat: "قیراط", currency: "کرنسی",
      goldPrice: "24 قیراط سونے کے گرام کی قیمت (اختیاری دستی)", goldPricePh: "زندہ قیمت کے لیے خالی چھوڑیں",
      live: "سونے کی زندہ قیمت فی گرام", nisab: "نصاب کی قیمت (85 گرام)", reached: "آپ کا مال نصاب کو پہنچ گیا ہے — زکوٰۃ واجب ہے",
      notReached: "آپ کا مال ابھی نصاب کو نہیں پہنچا", total: "کل قابلِ زکوٰۃ مال", due: "واجب زکوٰۃ (2.5%)",
      fetching: "زندہ قیمتیں لائی جا رہی ہیں…", fetchErr: "زندہ قیمتیں نہیں مل سکیں، گرام کی قیمت دستی درج کریں۔",
      foot: "مکمل اسلامی اوزار اور زکوٰۃ کیلکولیٹر کے لیے — تبتیل ڈاؤن لوڈ کریں" }
  };
  var goldUsdGram = null, fxRates = { USD: 1 };
  function zt() { return Z[lang()] || Z.ar; }
  function fmtMoney(n, cur) {
    try {
      return new Intl.NumberFormat({ ar: "ar-EG", en: "en-US", fr: "fr-FR", ur: "ur-PK" }[lang()],
        { style: "currency", currency: cur, maximumFractionDigits: 2 }).format(n);
    } catch (e) { return n.toFixed(2) + " " + cur; }
  }
  function renderZakatLabels() {
    if (!el("zkTitle")) return;
    setText("zkTitle", zt().title); setText("zkTitleH", zt().title); setText("zkSub", zt().sub);
    setText("zkCashLabel", zt().cash); setText("zkGoldLabel", zt().gold);
    setText("zkKaratLabel", zt().karat); setText("zkCurrencyLabel", zt().currency);
    setText("zkGoldPriceLabel", zt().goldPrice); setText("zkFoot", zt().foot);
    var gp = el("zkGoldPrice"); if (gp) gp.placeholder = zt().goldPricePh;
    calcZakat();
  }
  function calcZakat() {
    if (!el("zkResult")) return;
    var cur = (el("zkCurrency") || {}).value || "SAR";
    var cash = parseFloat((el("zkCash") || {}).value) || 0;
    var grams = parseFloat((el("zkGold") || {}).value) || 0;
    var karat = parseFloat((el("zkKarat") || {}).value) || 24;
    var manual = parseFloat((el("zkGoldPrice") || {}).value) || 0;
    var rate = fxRates[cur] || null;
    var gramPrice = manual > 0 ? manual : (goldUsdGram && rate ? goldUsdGram * rate : null);
    var liveEl = el("zkLive");
    if (liveEl) liveEl.textContent = gramPrice ? zt().live + ": " + fmtMoney(gramPrice, cur) : zt().fetching;
    if (!gramPrice) { el("zkResult").innerHTML = ""; return; }
    var goldValue = grams * (karat / 24) * gramPrice;
    var total = cash + goldValue;
    var nisab = 85 * gramPrice;
    var reached = total >= nisab && total > 0;
    var due = reached ? total * 0.025 : 0;
    el("zkResult").innerHTML =
      '<div class="zk-row"><span></span><b class="zk-nisab"></b></div>' +
      '<div class="zk-row"><span></span><b class="zk-total"></b></div>' +
      '<p class="zk-status ' + (reached ? "ok" : "") + '"></p>' +
      '<div class="zk-due"><span></span><b></b></div>';
    var rows = el("zkResult").querySelectorAll(".zk-row span");
    rows[0].textContent = zt().nisab; rows[1].textContent = zt().total;
    el("zkResult").querySelector(".zk-nisab").textContent = fmtMoney(nisab, cur);
    el("zkResult").querySelector(".zk-total").textContent = fmtMoney(total, cur);
    el("zkResult").querySelector(".zk-status").textContent = total > 0 ? (reached ? zt().reached : zt().notReached) : "";
    el("zkResult").querySelector(".zk-due span").textContent = zt().due;
    el("zkResult").querySelector(".zk-due b").textContent = fmtMoney(due, cur);
  }
  function initZakat() {
    if (!el("zkTitle")) return;
    ["zkCash", "zkGold", "zkKarat", "zkCurrency", "zkGoldPrice"].forEach(function (id) {
      var n = el(id); if (n) { n.addEventListener("input", calcZakat); n.addEventListener("change", calcZakat); }
    });
    var liveEl = el("zkLive"); if (liveEl) liveEl.textContent = zt().fetching;
    var pGold = fetch("https://api.gold-api.com/price/XAU").then(function (r) { return r.json(); })
      .then(function (d) { if (d && d.price) goldUsdGram = d.price / 31.1035; });
    var pFx1 = fetch("https://open.er-api.com/v6/latest/USD").then(function (r) { return r.json(); })
      .then(function (d) { if (d && d.rates) { ["SAR", "EGP", "EUR", "PKR", "USD"].forEach(function (c) { if (d.rates[c]) fxRates[c] = d.rates[c]; }); } });
    var pFx2 = fetch("https://api.frankfurter.dev/v1/latest?base=USD").then(function (r) { return r.json(); })
      .then(function (d) { if (d && d.rates && d.rates.EUR) fxRates.EUR = d.rates.EUR; }).catch(function () {});
    Promise.allSettled([pGold, pFx1, pFx2]).then(function () {
      if (!goldUsdGram && liveEl) liveEl.textContent = zt().fetchErr;
      calcZakat();
    });
  }

  // ---------- Init ----------
  function init() {
    try { initPrayer(); } catch (e) {}
    try { initVerse(); } catch (e) {}
    try { initRadio(); } catch (e) {}
    try { initZakat(); } catch (e) {}
    try { renderLabels(); } catch (e) {}
    try {
      new MutationObserver(function () { try { renderLabels(); } catch (e) {} })
        .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

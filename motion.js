// Premium motion layer — vanilla equivalents inspired by Motion / Magic UI /
// NumberFlow / React Bits / Animate UI / Liquid Glass. No dependencies.
(function(){
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;
  var easeOut = function(t){ return 1 - Math.pow(1 - t, 4); }; // bezier-style easing

  // NumberFlow-style count-up for hero stats
  function countUp(node){
    var target = parseFloat((node.textContent || "").replace(/[^\d.]/g, ""));
    if (!isFinite(target) || target <= 0) return;
    var suffix = (node.textContent || "").replace(/[\d.,\s]/g, "");
    var start = null, dur = 1400;
    function step(ts){
      if (!start) start = ts;
      var p = Math.min(1, (ts - start) / dur);
      node.textContent = Math.round(target * easeOut(p)) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var stats = document.querySelectorAll(".stat b, .stat strong, .hero-stats b, .stats b");
  if ("IntersectionObserver" in window && stats.length) {
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){ if (e.isIntersecting) { countUp(e.target); io.unobserve(e.target); } });
    }, {threshold:.4});
    stats.forEach(function(n){ io.observe(n); });
  }

  // Subtle 3D tilt + shine tracking on cards (desktop pointers only)
  if (window.matchMedia("(pointer:fine)").matches) {
    document.querySelectorAll(".dt-card, .card, .share-card, .support-card").forEach(function(card){
      card.addEventListener("pointermove", function(ev){
        var r = card.getBoundingClientRect();
        var x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
        card.style.setProperty("--mx", (x*100) + "%");
        card.style.setProperty("--my", (y*100) + "%");
        card.style.transform = "perspective(900px) rotateX(" + ((0.5-y)*3.2).toFixed(2) + "deg) rotateY(" + ((x-0.5)*3.2).toFixed(2) + "deg) translateY(-2px)";
      });
      card.addEventListener("pointerleave", function(){ card.style.transform = ""; });
    });
    // Magnetic pull on gold CTAs
    document.querySelectorAll(".btn-gold, .btn-apk, .share-main, .dt-zakat-cta").forEach(function(btn){
      btn.addEventListener("pointermove", function(ev){
        var r = btn.getBoundingClientRect();
        var dx = ev.clientX - (r.left + r.width/2), dy = ev.clientY - (r.top + r.height/2);
        btn.style.transform = "translate(" + (dx*0.08).toFixed(1) + "px," + (dy*0.14).toFixed(1) + "px)";
      });
      btn.addEventListener("pointerleave", function(){ btn.style.transform = ""; });
    });
  }

  // Touch tilt: card follows the finger (mobile-visible)
  document.querySelectorAll(".dt-card, .card, .share-card").forEach(function(card){
    card.addEventListener("pointermove", function(ev){
      if (ev.pointerType === "mouse") return;
      var r = card.getBoundingClientRect();
      var x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
      card.style.transform = "perspective(800px) rotateX(" + ((0.5-y)*6).toFixed(2) + "deg) rotateY(" + ((x-0.5)*6).toFixed(2) + "deg) scale(.99)";
    });
    ["pointerup","pointercancel","pointerleave"].forEach(function(t){
      card.addEventListener(t, function(){ card.style.transform = ""; });
    });
  });
  // Gold ripple on tap for main buttons
  document.querySelectorAll(".btn, .share-main, .share-btn, .dt-btn").forEach(function(btn){
    btn.style.position = btn.style.position || "relative";
    btn.style.overflow = "hidden";
    btn.addEventListener("pointerdown", function(ev){
      var r = btn.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2;
      var s = document.createElement("span"); s.className = "ripple";
      s.style.width = s.style.height = d + "px";
      s.style.left = (ev.clientX - r.left) + "px"; s.style.top = (ev.clientY - r.top) + "px";
      btn.appendChild(s); setTimeout(function(){ s.remove(); }, 700);
    });
  });
})();

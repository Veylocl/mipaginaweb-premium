(function () {
  "use strict";

  var data = window.__BRAND__ || {};
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, scope) { return (scope || document).querySelector(s); };
  var $$ = function (s, scope) { return Array.from((scope || document).querySelectorAll(s)); };
  var escHTML = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]; }); };
  var safe = function (fn, n) { try { fn(); } catch (e) { console.warn("[" + n + "]", e); } };

  function initNav() {
    var h = $("#hamburger"), m = $("#mobileMenu");
    if (!h || !m) return;
    h.addEventListener("click", function () {
      var o = h.classList.toggle("is-active");
      m.classList.toggle("is-open", o);
      h.setAttribute("aria-expanded", o);
      document.body.style.overflow = o ? "hidden" : "";
    });
    m.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { h.classList.remove("is-active"); m.classList.remove("is-open"); h.setAttribute("aria-expanded","false"); document.body.style.overflow = ""; });
    });
  }

  function initSmoothScroll() {
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var href = a.getAttribute("href");
      if (!href || href === "#") return;
      var el = document.querySelector(href);
      if (!el) return;
      e.preventDefault();
      window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 60, behavior: reduced ? "auto" : "smooth" });
    });
  }

  function initReveals() {
    var els = $$(".reveal");
    if (!els.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); } });
    }, { threshold: 0.05, rootMargin: "0px 0px -2% 0px" });
    els.forEach(function (el) { io.observe(el); });
    setTimeout(function () { $$(".reveal:not(.is-visible)").forEach(function (el) { el.classList.add("is-visible"); }); }, 4000);
  }

  function initCounters() {
    if (reduced) return;
    $$(".counter").forEach(function (el) {
      var target = parseFloat(el.getAttribute("data-target")) || 0;
      var suffix = el.getAttribute("data-suffix") || "";
      var dur = 2000, start = performance.now();
      function update(now) {
        var t = Math.min((now - start) / dur, 1);
        var val = target * (1 - Math.pow(1 - t, 3));
        if (target >= 1000) el.textContent = Math.floor(val).toLocaleString("es-CL") + suffix;
        else el.textContent = val.toFixed(0) + suffix;
        if (t < 1) requestAnimationFrame(update);
      }
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { requestAnimationFrame(update); io.unobserve(el); } });
      }, { threshold: 0.5 });
      io.observe(el);
    });
  }

  function mountSignature() {
    var c = $("[data-signature]");
    if (!c || !data.signature) return;
    c.innerHTML = data.signature.map(function (s) {
      return '<div class="signature-card reveal">' +
        '<div class="signature-card-img" style="background-image:url(' + s.img + ')"></div>' +
        '<div class="signature-card-body">' +
        '<h3>' + escHTML(s.name) + '</h3>' +
        '<p>' + escHTML(s.desc) + '</p>' +
        '<div class="signature-card-footer">' +
        '<span class="signature-card-price">' + s.price + '</span>' +
        '<span class="signature-card-badge">Chef</span>' +
        '</div></div></div>';
    }).join("");
  }

  function initMenu() {
    var container = $("[data-menu-panels]");
    var tabs = $("[data-menu-tabs]");
    if (!container || !tabs || !data.menuCategories) return;

    tabs.innerHTML = data.menuCategories.map(function (c, i) {
      return '<button class="menu-tab' + (i === 0 ? ' is-active' : '') + '" data-tab="' + c.id + '">' + escHTML(c.name) + '</button>';
    }).join("");

    container.innerHTML = data.menuCategories.map(function (c, i) {
      return '<div class="menu-panel' + (i === 0 ? ' is-active' : '') + '" data-panel="' + c.id + '">' +
        '<p style="font-size:.8rem;color:var(--ink-mute);margin-bottom:1.25rem;">' + escHTML(c.desc) + '</p>' +
        '<div class="menu-items">' +
        c.items.map(function (item) {
          return '<div class="menu-item">' +
            '<span class="menu-item-marker"></span>' +
            '<div class="menu-item-body">' +
            '<div class="menu-item-name">' + escHTML(item.name) + (item.badge ? '<span class="menu-item-badge">' + item.badge + '</span>' : '') + '</div>' +
            '<div class="menu-item-desc">' + escHTML(item.desc) + '</div>' +
            '</div>' +
            '<div class="menu-item-side">' +
            '<div class="menu-item-price">' + item.price + '</div>' +
            '<div class="menu-item-portion">' + item.portion + '</div>' +
            '</div></div>';
        }).join("") +
        '</div></div>';
    }).join("");

    tabs.addEventListener("click", function (e) {
      var b = e.target.closest("[data-tab]");
      if (!b) return;
      var id = b.getAttribute("data-tab");
      $$("[data-tab]").forEach(function (t) { t.classList.remove("is-active"); });
      b.classList.add("is-active");
      $$("[data-panel]").forEach(function (p) { p.classList.toggle("is-active", p.getAttribute("data-panel") === id); });
    });
  }

  function mountChefs() {
    var c = $("[data-chefs]");
    if (!c || !data.team) return;
    c.innerHTML = data.team.map(function (t) {
      return '<div class="chef-card">' +
        '<div class="chef-photo"><img src="' + escHTML(t.img) + '" alt="' + escHTML(t.name) + '" loading="lazy"></div>' +
        '<h3 class="chef-name">' + t.name + '</h3>' +
        '<div class="chef-role">' + t.role + '</div>' +
        '<p class="chef-bio">' + t.bio + '</p></div>';
    }).join("");
  }

  function initTestimonialSpotlight() {
    var el = $("[data-testimonial-spotlight]");
    var dots = $("[data-testimonial-dots]");
    if (!el || !dots || !data.testimonials) return;
    var i = 0, timer = null;

    function show(idx) {
      var t = data.testimonials[idx];
      el.innerHTML = '<div class="testimonial-spotlight-quote reveal is-visible">&ldquo;' + escHTML(t.text) + '&rdquo;</div>' +
        '<div class="testimonial-spotlight-author">' + escHTML(t.name) + '</div>' +
        '<div class="testimonial-spotlight-service">' + escHTML(t.service) + '</div>';
      $$(".testimonial-dot").forEach(function (d) { d.classList.toggle("is-active", parseInt(d.getAttribute("data-idx")) === idx); });
    }

    dots.innerHTML = data.testimonials.map(function (_, idx) {
      return '<span class="testimonial-dot' + (idx === 0 ? ' is-active' : '') + '" data-idx="' + idx + '"></span>';
    }).join("");

    dots.addEventListener("click", function (e) {
      var d = e.target.closest(".testimonial-dot");
      if (!d) return;
      i = parseInt(d.getAttribute("data-idx"));
      show(i); resetTimer();
    });

    function resetTimer() { if (timer) clearInterval(timer); timer = setInterval(function () { i = (i + 1) % data.testimonials.length; show(i); }, 5000); }
    show(0); resetTimer();
  }

  function initGSAP() {
    if (typeof gsap === "undefined") return;
    if (reduced) return;
    var tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(".hero-kicker", { opacity: 0, y: 12, duration: .6 }, 0);
    var title = $(".hero-title");
    if (title) {
      var lines = title.innerHTML.split("<br>");
      title.innerHTML = lines.map(function (l) {
        return '<span class="hero-title-line"><span class="hero-title-inner">' + l + '</span></span>';
      }).join("<br>");
      tl.from(".hero-title-inner", { y: "100%", duration: .8, stagger: .12 }, .15);
    }
    tl.from(".hero-sub", { opacity: 0, y: 15, duration: .6 }, .5);
    tl.from(".hero-actions", { opacity: 0, y: 15, duration: .6 }, .65);
    var hv = $(".hero-visual");
    if (hv) tl.from(hv, { opacity: 0, scale: 1.08, duration: 1.2 }, .05);
    var badge = $(".hero-visual-badge");
    if (badge) {
      gsap.from(badge, { opacity: 0, y: 8, duration: .6, delay: .8, ease: "power2.out" });
      gsap.to(badge, { y: -4, duration: 2.5, ease: "power1.inOut", yoyo: true, repeat: -1, delay: 1.8 });
    }
    if (typeof ScrollTrigger !== "undefined") {
      gsap.to(".hero-visual", {
        y: "12%", ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
      });
    }
  }

  function boot() {
    safe(initNav, "nav");
    safe(initSmoothScroll, "scroll");
    safe(initReveals, "reveal");
    safe(initCounters, "counters");
    safe(mountSignature, "signature");
    safe(initMenu, "menu");
    safe(initTestimonialSpotlight, "spots");
    safe(initGSAP, "gsap");
    document.documentElement.classList.add("is-ready");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

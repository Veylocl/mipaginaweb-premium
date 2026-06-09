(function () {
  "use strict";

  var data = window.__BRAND__ || {};
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  var $ = function (sel, scope) { return (scope || document).querySelector(sel); };
  var $$ = function (sel, scope) { return Array.from((scope || document).querySelectorAll(sel)); };
  var escHTML = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  };
  var safe = function (fn, name) { try { fn(); } catch (e) { console.warn("[" + name + "]", e); } };

  function initNav() {
    var nav = $("#nav");
    var hamburger = $("#hamburger");
    var mobileMenu = $("#mobileMenu");
    if (!nav || !hamburger || !mobileMenu) return;
    var hero = $("#hero");
    var heroObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { nav.classList.toggle("is-solid", !e.isIntersecting); });
    }, { threshold: 0, rootMargin: "-70px 0px 0px 0px" });
    if (hero) heroObserver.observe(hero);

    hamburger.addEventListener("click", function () {
      var open = hamburger.classList.toggle("is-active");
      mobileMenu.classList.toggle("is-open", open);
      hamburger.setAttribute("aria-expanded", open);
      document.body.style.overflow = open ? "hidden" : "";
    });
    mobileMenu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        hamburger.classList.remove("is-active");
        mobileMenu.classList.remove("is-open");
        hamburger.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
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
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: reduced ? "auto" : "smooth" });
    });
  }

  function initCounters() {
    if (reduced) return;
    var counters = $$(".counter");
    if (!counters.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        var target = parseFloat(el.getAttribute("data-target")) || 0;
        var suffix = el.getAttribute("data-suffix") || "";
        var prefix = el.getAttribute("data-prefix") || "";
        var decimals = parseInt(el.getAttribute("data-decimals")) || 0;
        var duration = 2000;
        var start = performance.now();
        function update(now) {
          var t = Math.min((now - start) / duration, 1);
          var eased = 1 - Math.pow(1 - t, 3);
          var val = target * eased;
          if (target >= 1000) { el.textContent = prefix + Math.floor(val).toLocaleString("es-CL") + suffix; }
          else { el.textContent = prefix + val.toFixed(decimals) + suffix; }
          if (t < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
        io.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { io.observe(c); });
  }

  function initReveals() {
    var els = $$(".reveal");
    if (!els.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-visible");
        io.unobserve(e.target);
      });
    }, { threshold: 0.05, rootMargin: "0px 0px -2% 0px" });
    els.forEach(function (el) { io.observe(el); });
    setTimeout(function () {
      $$(".reveal:not(.is-visible)").forEach(function (el) { el.classList.add("is-visible"); });
    }, 4000);
  }

  function initPracticeDetails() {
    if (!data.practiceAreas) return;
    var container = $("[data-practice-container]");
    if (!container || container.children.length > 0) return;

    var SVGS = {
      gavel: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="10" y1="13" x2="14" y2="13"/><line x1="10" y1="17" x2="14" y2="17"/></svg>',
      briefcase: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
      shield: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
      building: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><line x1="8" y1="6" x2="10" y2="6"/><line x1="14" y1="6" x2="16" y2="6"/><line x1="8" y1="10" x2="10" y2="10"/><line x1="14" y1="10" x2="16" y2="10"/><line x1="8" y1="14" x2="10" y2="14"/><line x1="14" y1="14" x2="16" y2="14"/></svg>',
      "file-text": '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>',
      users: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>'
    };

    container.innerHTML = data.practiceAreas.map(function (area) {
      var svg = SVGS[area.icon] || SVGS.gavel;
      return '<article class="practice-card reveal">' +
        '<div class="practice-icon">' + svg + '</div>' +
        '<h3>' + area.name + '</h3>' +
        '<p>' + area.desc + '</p>' +
        '<ul>' + area.items.map(function (item) { return '<li>' + escHTML(item) + '</li>'; }).join("") + '</ul>' +
        '</article>';
    }).join("");
  }

  function mountTeam() {
    var grid = $("[data-team-grid]");
    if (!grid || !data.team || grid.children.length > 0) return;
    grid.innerHTML = data.team.map(function (t) {
      return '<div class="team-card reveal">' +
        '<div class="team-photo"><img src="' + escHTML(t.img) + '" alt="' + escHTML(t.name) + '" loading="lazy"></div>' +
        '<h3 class="team-name">' + t.name + '</h3>' +
        '<span class="team-role">' + t.role + '</span>' +
        '<p class="team-bio">' + t.bio + '</p>' +
        '<div class="team-social">' +
        '<a href="#" aria-label="LinkedIn"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg></a>' +
        '<a href="#" aria-label="Email"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg></a>' +
        '</div>' +
        '</div>';
    }).join("");
  }

  function initTestimonials() {
    var grid = $("[data-testimonials-grid]");
    if (!grid || !data.testimonials || grid.children.length > 0) return;
    grid.innerHTML = data.testimonials.map(function (t) {
      var stars = "";
      for (var i = 0; i < 5; i++) { stars += i < t.stars ? "★" : "☆"; }
      return '<div class="testimonial-card reveal">' +
        '<div class="testimonial-stars">' + stars + '</div>' +
        '<p class="testimonial-text">&ldquo;' + escHTML(t.text) + '&rdquo;</p>' +
        '<div class="testimonial-author">' +
        '<span class="testimonial-name">' + escHTML(t.name) + '</span>' +
        '<span class="testimonial-meta">' + escHTML(t.service) + '</span>' +
        '</div>' +
        '</div>';
    }).join("");
  }

  function initBackTop() {
    var btn = $("#backTop");
    if (!btn) return;
    window.addEventListener("scroll", function () { btn.classList.toggle("is-visible", window.scrollY > 600); });
    btn.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }); });
  }

  function initMarquee() {
    var track = $("[data-marquee]");
    if (!track) return;
    track.innerHTML = track.innerHTML + track.innerHTML;
  }

  function initHeroGradient() {
    if (reduced) return;
    var grad = $("[data-hero-gradient]");
    if (!grad) return;
    var root = document.documentElement;
    function move(e) {
      var x = (e.clientX / window.innerWidth) * 100;
      var y = (e.clientY / window.innerHeight) * 100;
      root.style.setProperty("--mx", x + "%");
      root.style.setProperty("--my", y + "%");
      if (!grad.classList.contains("is-ready")) grad.classList.add("is-ready");
    }
    window.addEventListener("mousemove", move, { passive: true });
    grad.classList.add("is-ready");
  }

  function initGSAPEffects() {
    if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;
    try { gsap.registerPlugin(ScrollTrigger); } catch (_) {}
    if (reduced) return;

    var heroContent = $(".hero-content");
    if (heroContent) { gsap.from(heroContent, { opacity: 0, y: 60, duration: 1.2, ease: "power3.out", delay: 0.3 }); }
    $(".hero-kicker") && gsap.from(".hero-kicker", { opacity: 0, y: 20, duration: 0.8, delay: 0.1, ease: "power3.out" });
    $(".hero-title") && gsap.from(".hero-title", { opacity: 0, y: 30, duration: 1, delay: 0.2, ease: "power3.out" });
    $(".hero-sub") && gsap.from(".hero-sub", { opacity: 0, y: 20, duration: 0.8, delay: 0.35, ease: "power3.out" });
    $(".hero-actions") && gsap.from(".hero-actions", { opacity: 0, y: 20, duration: 0.8, delay: 0.5, ease: "power3.out" });
    $(".hero-scroll") && gsap.from(".hero-scroll", { opacity: 0, duration: 0.8, delay: 0.8 });

    var decorRings = $$(".hero-decor-ring");
    if (decorRings.length) {
      gsap.from(decorRings, { opacity: 0, scale: 0.8, duration: 1.5, stagger: 0.2, ease: "power3.out", delay: 0.3 });
    }

    var trustItems = $$(".trust-item");
    if (trustItems.length) {
      gsap.from(trustItems, { opacity: 0, y: 24, duration: 0.6, stagger: 0.1, scrollTrigger: { trigger: ".trust", start: "top 85%", toggleActions: "play none none none" } });
    }
    gsap.from(".marquee", { opacity: 0, duration: 0.8, scrollTrigger: { trigger: ".marquee", start: "top 90%", toggleActions: "play none none none" } });
  }

  function initTilt() {
    if (!fineHover || reduced) return;
    $$(".practice-card").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var rect = card.getBoundingClientRect();
        var x = (e.clientX - rect.left) / rect.width - 0.5;
        var y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = "perspective(800px) rotateY(" + (x * 7) + "deg) rotateX(" + (-y * 7) + "deg) translateY(-3px)";
      });
      card.addEventListener("mouseleave", function () { card.style.transform = ""; });
    });
  }

  function boot() {
    safe(initNav, "nav");
    safe(initSmoothScroll, "smoothScroll");
    safe(initCounters, "counters");
    safe(initPracticeDetails, "practiceDetails");
    safe(mountTeam, "team");
    safe(initTestimonials, "testimonials");
    safe(initReveals, "reveals");
    safe(initBackTop, "backTop");
    safe(initMarquee, "marquee");
    safe(initHeroGradient, "heroGradient");
    safe(initTilt, "tilt");
    safe(initGSAPEffects, "gsapEffects");
    document.documentElement.classList.add("is-ready");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

})();

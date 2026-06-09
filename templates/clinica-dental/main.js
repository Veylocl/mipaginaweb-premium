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
      var a = e.target.closest("[data-nav]");
      if (!a) return;
      var target = a.getAttribute("data-nav");
      if (!target) return;
      var el = document.getElementById(target);
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: "auto", block: "start" });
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

  function mountServices() {
    var c = $("[data-services]");
    if (!c || !data.services) return;
    var icons = [
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 12h3l2-5 4 10 2-5 3 5 2-5 3 5h2"/></svg>',
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>',
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="8" r="5"/><path d="M3 21v-2a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v2"/></svg>',
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
    ];
    c.innerHTML = data.services.map(function (s, i) {
      return '<div class="service-item">' +
        '<div class="service-item-header" role="button" tabindex="0" aria-expanded="false">' +
        '<span class="service-item-icon">' + (icons[i] || icons[0]) + '</span>' +
        '<span class="service-item-name">' + escHTML(s.name) + '</span>' +
        '<svg class="service-item-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 9l6 6 6-6"/></svg>' +
        '</div>' +
        '<div class="service-item-body"><div class="service-item-body-img"><img src="' + escHTML(s.img) + '" alt="' + escHTML(s.name) + '" loading="lazy"></div><div class="service-item-body-content"><p>' + escHTML(s.desc) + '</p><div class="service-item-meta"><span class="service-item-time"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="14" height="14"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>' + escHTML(s.time) + '</span><span class="service-item-price">' + escHTML(s.price) + '</span></div></div></div></div>';
    }).join("");

    c.addEventListener("click", function (e) {
      var h = e.target.closest(".service-item-header");
      if (!h) return;
      var item = h.parentElement;
      var isOpen = item.classList.toggle("is-open");
      h.setAttribute("aria-expanded", isOpen);
    });
    c.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        var h = e.target.closest(".service-item-header");
        if (!h) return;
        e.preventDefault();
        var item = h.parentElement;
        var isOpen = item.classList.toggle("is-open");
        h.setAttribute("aria-expanded", isOpen);
      }
    });
  }

  function mountTeam() {
    var c = $("[data-team]");
    if (!c || !data.team) return;
    c.innerHTML = data.team.map(function (t) {
      return '<div class="team-card reveal">' +
        '<div class="team-photo"><img src="' + escHTML(t.img) + '" alt="' + escHTML(t.name) + '" loading="lazy"></div>' +
        '<div class="team-card-body">' +
        '<h3>' + escHTML(t.name) + '</h3>' +
        '<div class="team-card-role">' + escHTML(t.role) + '</div>' +
        '<p>' + escHTML(t.desc) + '</p></div></div>';
    }).join("");
  }

  function initTestimonials() {
    var scroll = $("[data-testimonials-scroll]");
    var dots = $("[data-testimonials-dots]");
    if (!scroll || !dots || !data.testimonials) return;

    scroll.innerHTML = data.testimonials.map(function (t) {
      return '<div class="testimonial-card">' +
        '<div class="testimonial-card-head">' +
        '<div class="testimonial-card-avatar">' + t.name.charAt(0) + '</div>' +
        '<div><div class="testimonial-card-name">' + escHTML(t.name) + '</div>' +
        '<div class="testimonial-card-service">' + escHTML(t.service) + '</div></div></div>' +
        '<div class="testimonial-card-text">&ldquo;' + escHTML(t.text) + '&rdquo;</div></div>';
    }).join("");

    dots.innerHTML = data.testimonials.map(function (_, idx) {
      return '<span class="testimonial-dot' + (idx === 0 ? ' is-active' : '') + '" data-idx="' + idx + '"></span>';
    }).join("");

    dots.addEventListener("click", function (e) {
      var d = e.target.closest(".testimonial-dot");
      if (!d) return;
      var cards = $$(".testimonial-card", scroll);
      var idx = parseInt(d.getAttribute("data-idx"));
      if (cards[idx]) cards[idx].scrollIntoView({ behavior: "auto", block: "nearest", inline: "start" });
      $$(".testimonial-dot").forEach(function (dot) { dot.classList.toggle("is-active", parseInt(dot.getAttribute("data-idx")) === idx); });
    });
  }

  function boot() {
    safe(initNav, "nav");
    safe(initSmoothScroll, "scroll");
    safe(initReveals, "reveal");
    safe(mountServices, "services");
    safe(mountTeam, "team");
    safe(initTestimonials, "testimonials");
    document.documentElement.classList.add("is-ready");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

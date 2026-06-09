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

  function mountPrograms() {
    var c = $("[data-programs]");
    if (!c || !data.programs) return;
    c.innerHTML = data.programs.map(function (p) {
      return '<div class="program-card reveal' + (p.featured ? ' is-featured' : '') + '">' +
        '<div class="program-name">' + escHTML(p.name) + '</div>' +
        '<div class="program-price">' + p.price + ' <small>' + p.period + '</small></div>' +
        '<p class="program-desc">' + escHTML(p.desc) + '</p>' +
        '<ul class="program-features">' + p.features.map(function (f) { return '<li>' + escHTML(f) + '</li>'; }).join("") + '</ul>' +
        '<a href="#contacto" class="program-cta">Elegir Plan</a></div>';
    }).join("");
  }

  function mountBenefits() {
    var c = $("[data-benefits]");
    if (!c || !data.benefits) return;
    c.innerHTML = data.benefits.map(function (b) {
      return '<div class="benefit-card reveal">' +
        '<span class="benefit-icon">' + b.icon + '</span>' +
        '<h3>' + escHTML(b.name) + '</h3>' +
        '<p>' + escHTML(b.desc) + '</p></div>';
    }).join("");
  }

  function mountTestimonials() {
    var c = $("[data-testimonials]");
    if (!c || !data.testimonials) return;
    c.innerHTML = data.testimonials.map(function (t) {
      return '<div class="t-card reveal">' +
        '<div class="t-card-img"><img src="' + t.image + '" alt="' + escHTML(t.name) + '" loading="lazy"></div>' +
        '<div class="t-card-text">' + escHTML(t.text) + '</div>' +
        '<div class="t-card-name">' + escHTML(t.name) + '</div></div>';
    }).join("");
  }

  function initGSAP() {
    if (typeof gsap === "undefined") return;
    if (reduced) return;
    var title = $(".hero-title");
    if (title) {
      var lines = title.innerHTML.split("<br>");
      title.innerHTML = lines.map(function (l) {
        return '<span class="hero-title-line"><span class="hero-title-inner">' + l + '</span></span>';
      }).join("<br>");
      gsap.from(".hero-title-inner", { y: "100%", duration: .8, stagger: .2, ease: "power3.out", delay: .15 });
    }
    gsap.from(".hero-kicker", { opacity: 0, y: 12, duration: .6, ease: "power3.out" }, 0);
    gsap.from(".hero-sub", { opacity: 0, y: 15, duration: .6, ease: "power3.out", delay: .5 });
    gsap.from(".hero-actions", { opacity: 0, y: 15, duration: .6, ease: "power3.out", delay: .65 });
    if (typeof ScrollTrigger !== "undefined") {
      gsap.to(".hero-bg", { y: "12%", ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    }
  }

  function boot() {
    safe(initNav, "nav");
    safe(initSmoothScroll, "scroll");
    safe(initReveals, "reveal");
    safe(mountPrograms, "programs");
    safe(mountBenefits, "benefits");
    safe(mountTestimonials, "testimonials");
    safe(initGSAP, "gsap");
    document.documentElement.classList.add("is-ready");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

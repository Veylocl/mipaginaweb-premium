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

  function mountProjects() {
    var c = $("[data-projects]");
    if (!c || !data.projects) return;
    c.innerHTML = data.projects.map(function (p) {
      return '<div class="project-card reveal">' +
        '<div class="project-card-img" style="background-image:url(' + p.img + ')"></div>' +
        '<div class="project-card-overlay"></div>' +
        '<div class="project-card-body">' +
        '<h3>' + escHTML(p.name) + '</h3>' +
        '<p>' + escHTML(p.desc) + '</p></div></div>';
    }).join("");
  }

  function mountServices() {
    var c = $("[data-services]");
    if (!c || !data.services) return;
    c.innerHTML = data.services.map(function (s) {
      return '<div class="service-card reveal">' +
        '<span class="service-card-icon">' + s.icon + '</span>' +
        '<h3>' + escHTML(s.name) + '</h3>' +
        '<p>' + escHTML(s.desc) + '</p></div>';
    }).join("");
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
    safe(mountProjects, "projects");
    safe(mountServices, "services");
    safe(initCounters, "counters");
    safe(initGSAP, "gsap");
    document.documentElement.classList.add("is-ready");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

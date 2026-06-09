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

  function mountProperties() {
    var c = $("[data-properties]");
    if (!c || !data.properties) return;
    c.innerHTML = data.properties.map(function (p) {
      return '<div class="prop-card reveal" id="prop-' + escHTML(p.id) + '">' +
        '<div class="prop-card-img" style="background-image:url(' + p.img + ')"></div>' +
        '<div class="prop-card-body">' +
        '<span class="prop-card-type">' + escHTML(p.type) + '</span>' +
        '<h3>' + escHTML(p.name) + '</h3>' +
        '<p>' + escHTML(p.desc) + '</p>' +
        '<span class="prop-card-price">' + p.price + '</span></div></div>';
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

  function initHeroSlider() {
    var slide = $("[data-hero-slide]");
    var nam = $("[data-hero-name]");
    var feats = $("[data-hero-feats]");
    var nav = $("[data-hero-nav]");
    var props = data.properties;
    if (!slide || !props || !props.length) return;
    var i = 0, timer = null;

    function show(idx) {
      var p = props[idx];
      if (typeof gsap !== "undefined" && !reduced) {
        if (idx === 0) {
          slide.style.backgroundImage = "url(" + p.img + ")";
          slide.classList.add("is-active");
          gsap.set(slide, { opacity: 1 });
        } else {
          gsap.to(slide, { opacity: 0, duration: .3, ease: "power2.out", onComplete: function () {
            slide.style.backgroundImage = "url(" + p.img + ")";
            slide.classList.add("is-active");
            gsap.to(slide, { opacity: 1, duration: .6, ease: "power2.in" });
          }});
        }
      } else {
        slide.style.backgroundImage = "url(" + p.img + ")";
        slide.classList.add("is-active");
      }
      nam.textContent = p.name;
      if (feats) {
        feats.innerHTML = [
          '<span class="hero-feat"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>' + p.beds + '</span>',
          '<span class="hero-feat"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 21h16M6 21V9a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v12"/><path d="M12 3v3M8 3l4 3 4-3"/></svg>' + p.baths + '</span>',
          '<span class="hero-feat"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>' + p.sqm + ' m²</span>'
        ].join("");
      }
      $$(".hero-dot").forEach(function (d) { d.classList.toggle("is-active", parseInt(d.getAttribute("data-idx")) === idx); });
    }

    nav.innerHTML = props.map(function (_, idx) {
      return '<span class="hero-dot' + (idx === 0 ? ' is-active' : '') + '" data-idx="' + idx + '"></span>';
    }).join("");

    nav.addEventListener("click", function (e) {
      var d = e.target.closest(".hero-dot");
      if (!d) return;
      i = parseInt(d.getAttribute("data-idx"));
      show(i); resetTimer();
    });

    var detailsBtn = $("[data-hero-details]");
    if (detailsBtn) {
      detailsBtn.addEventListener("click", function (e) {
        e.preventDefault();
        var p = props[i];
        var target = document.getElementById("prop-" + p.id);
        if (target) {
          target.classList.add("prop-card-highlight");
          window.scrollTo({ top: target.getBoundingClientRect().top + scrollY - 80, behavior: reduced ? "auto" : "smooth" });
          setTimeout(function () { target.classList.remove("prop-card-highlight"); }, 2000);
        }
      });
    }

    function resetTimer() { if (timer) clearInterval(timer); timer = setInterval(function () { i = (i + 1) % props.length; show(i); }, 5000); }
    show(0); resetTimer();
  }

  function boot() {
    safe(initNav, "nav");
    safe(initSmoothScroll, "scroll");
    safe(initReveals, "reveal");
    safe(mountProperties, "properties");
    safe(mountServices, "services");
    safe(initCounters, "counters");
    safe(initTestimonialSpotlight, "spots");
    safe(initHeroSlider, "slider");
    document.documentElement.classList.add("is-ready");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

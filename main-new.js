(function () {
  "use strict";

  var D = window.__BRAND__ || {};
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fineHover = matchMedia("(hover: hover) and (pointer: fine)").matches;

  gsap.registerPlugin(ScrollTrigger);

  /* ---- Lenis Smooth Scroll — premium feel ---- */
  if (!reduced && typeof Lenis !== "undefined") {
    var lenis = new Lenis({
      duration: 1.2,
      easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2
    });
    lenis.on("scroll", ScrollTrigger.update);
    var raf = function (time) { lenis.raf(time); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    window.__LENIS = lenis;
  }

  function safe(fn, name) { try { fn(); } catch (e) { console.warn("[" + name + "]", e); } }

  /* ---- Nav — tubelight ---- */
  function initNav() {
    var links = document.querySelectorAll("[data-nav-item]");
    var lamp = document.querySelector("[data-nav-lamp]");
    var container = document.querySelector("[data-nav-links]");
    if (!links.length || !lamp || !container) return;

    function centerOffset(el) {
      var nav = document.querySelector("[data-nav]");
      var nb = nav ? nav.getBoundingClientRect().bottom : 0;
      var vh = window.innerHeight, eh = el.offsetHeight, av = vh - nb;
      // Sections with container scroll (planes) — skip into the animation
      if (el.querySelector(".scroll-container")) return nb + vh * 0.75;
      return eh < av ? -(nb + (av - eh) / 2) : 20;
    }

    function moveLamp(el) {
      if (!el) return;
      if (!container.querySelector(".nav-lamp-glow")) { var g = document.createElement("div"); g.className = "nav-lamp-glow"; lamp.appendChild(g); }
      gsap.killTweensOf(lamp);
      var cr = container.getBoundingClientRect();
      var er = el.getBoundingClientRect();
      gsap.to(lamp, { left: er.left - cr.left + container.scrollLeft, width: er.width, duration: 0.5, ease: "back.out(1.5)" });
    }

    var navigating = false;

    function highlight(hash) {
      var found = false;
      links.forEach(function (link) {
        var href = link.getAttribute("href");
        var isActive = href && href === hash;
        link.classList.toggle("is-active", isActive);
        if (isActive) found = true;
      });
      if (!found) links.forEach(function (l) { l.classList.remove("is-active"); });
    }

    function setActive(hash) {
      highlight(hash);
      links.forEach(function (link) {
        if (link.getAttribute("href") === hash) moveLamp(link);
      });
    }

    /* click */
    links.forEach(function (link) {
      link.addEventListener("click", function (e) {
        var href = link.getAttribute("href");
        if (href && href.startsWith("#")) {
          e.preventDefault();
          var target = document.querySelector(href);
          if (target) {
            var lenis = window.__LENIS;
            var off = link.classList.contains("btn-cta") ? 0 : centerOffset(target);
            navigating = true;
            if (lenis) {
              lenis.scrollTo(target, { offset: off, immediate: link.classList.contains("btn-cta") });
            } else {
              window.scrollTo({ top: target.getBoundingClientRect().top + scrollY + off, behavior: link.classList.contains("btn-cta") ? "instant" : "smooth" });
            }
            var navDuration = link.classList.contains("btn-cta") ? 100 : 1400;
            setTimeout(function () { navigating = false; }, navDuration);
          }
          setActive(href);
        }
      });
    });

    /* scroll spy */
    var sections = [];
    links.forEach(function (link) {
      var href = link.getAttribute("href");
      if (href && href.startsWith("#")) { var s = document.querySelector(href); if (s) sections.push({ el: s, hash: href }); }
    });
    var ticking = false;
    function onScroll() {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        if (!navigating) {
          var mid = scrollY + window.innerHeight / 2;
          var best = null;
          sections.forEach(function (s) {
            var top = s.el.offsetTop, bot = top + s.el.offsetHeight;
            if (top <= mid && bot >= mid) best = s.hash;
          });
          if (best) setActive(best);
        }
        ticking = false;
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    setTimeout(onScroll, 100);
    onScroll();
  }

  /* ---- Hamburger ---- */
  function initHamburger() {
    var btn = document.querySelector("[data-hamburger]");
    var menu = document.querySelector("[data-nav-mobile]");
    if (!btn || !menu) return;
    btn.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open);
      menu.setAttribute("aria-hidden", !open);
    });
    menu.querySelectorAll("[data-mobile-link]").forEach(function (link) {
      link.addEventListener("click", function () {
        menu.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
        menu.setAttribute("aria-hidden", "true");
      });
    });
  }

  /* ---- Smooth anchors ---- */
  function initSmoothAnchors() {
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a || a.closest("[data-nav]")) return;
      var id = a.getAttribute("href");
      if (!id || id === "#") return;
      var el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      var off = a.classList.contains("btn-cta") ? 0 : (function () { var n = document.querySelector("[data-nav]"), nb = n ? n.getBoundingClientRect().bottom : 0, vh = window.innerHeight, eh = el.offsetHeight, av = vh - nb; if (el.querySelector(".scroll-container")) return nb + vh * 1.5; return eh < av ? -(nb + (av - eh) / 2) : 20; })();
      var lenis = window.__LENIS;
      if (lenis) { lenis.scrollTo(el, { offset: off, immediate: a.classList.contains("btn-cta") }); }
      else { window.scrollTo({ top: el.getBoundingClientRect().top + scrollY + off, behavior: a.classList.contains("btn-cta") ? "instant" : "smooth" }); }
    });
  }

  /* ---- Back to top ---- */
  function initBackToTop() {
    var btn = document.querySelector(".back-to-top");
    if (!btn) return;
    window.addEventListener("scroll", function () {
      btn.classList.toggle("is-visible", scrollY > 600);
    }, { passive: true });
  }

  function initHeroParallax() {
    var wrap = document.querySelector("[data-phone-wrap]");
    if (!wrap || reduced || !fineHover) return;
    var img = wrap.querySelector(".hero-float-img");
    var card = wrap.querySelector(".hero-float-card");
    if (!img) return;

    wrap.addEventListener("mousemove", function (e) {
      var rect = wrap.getBoundingClientRect();
      var mx = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
      var my = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
      gsap.to(img, {
        x: mx * -12, y: my * -8,
        rotateY: mx * 3, rotateX: -my * 2,
        duration: 0.5, ease: "power2.out", force3D: true
      });
      if (card) {
        gsap.to(card, {
          x: mx * 15, y: my * 10,
          duration: 0.4, ease: "power2.out", force3D: true
        });
      }
    }, { passive: true });

    wrap.addEventListener("mouseleave", function () {
      gsap.to(img, { x: 0, y: 0, rotateY: -4, rotateX: 2, duration: 0.8, ease: "power2.out", force3D: true });
      if (card) gsap.to(card, { x: 0, y: 0, duration: 0.8, ease: "power2.out", force3D: true });
    }, { passive: true });
  }

  /* ---- Stats counters ---- */
  function initStatsCounters() {
    if (reduced) return;
    var nums = document.querySelectorAll("[data-count]");
    if (!nums.length) return;
    var animated = false;
    function animate() {
      if (animated) return;
      animated = true;
      nums.forEach(function (el, i) {
        var target = parseInt(el.getAttribute("data-count"), 10);
        var obj = { val: 0 };
        gsap.to(obj, {
          val: target, duration: 2, delay: i * 0.15, ease: "power2.out",
          onUpdate: function () { el.textContent = Math.round(obj.val); }
        });
      });
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { animate(); io.unobserve(e.target); } });
    }, { threshold: 0.3 });
    var grid = document.querySelector(".stats-grid");
    if (grid) io.observe(grid);
  }

  /* ---- Fan Carousel ---- */
  var FAN_POSITIONS = [
    { rot: -21, scale: 0.78, x: -30, y: 7.3, zIndex: 1 },
    { rot: -14, scale: 0.85, x: -22, y: 4.0, zIndex: 2 },
    { rot: -7,  scale: 0.93, x: -11, y: 1.3, zIndex: 3 },
    { rot: 0,   scale: 1.0,  x: 0,   y: 0.0, zIndex: 10 },
    { rot: 7,   scale: 0.93, x: 11,  y: 1.3, zIndex: 3 },
    { rot: 14,  scale: 0.85, x: 22,  y: 4.0, zIndex: 2 },
    { rot: 21,  scale: 0.78, x: 30,  y: 7.3, zIndex: 1 },
  ];
  var MAX_VISIBLE = 7;
  var HALF = 3;

  function getFanMult() {
    var w = window.innerWidth;
    if (w < 480) return 0.28;
    if (w < 640) return 0.38;
    if (w < 768) return 0.5;
    if (w < 1024) return 0.75;
    return 1.0;
  }

  function mountFanCarousel() {
    var layout = document.querySelector("[data-fan-layout]");
    var dots = document.querySelector("[data-fan-dots]");
    if (!layout || !D.templates) return;

    var cards = D.templates;
    var needsPagination = cards.length > MAX_VISIBLE;
    var centerIndex = needsPagination ? HALF : Math.floor(cards.length / 2);

    /* Render cards */
    layout.innerHTML = cards.map(function (t, i) {
      return '<a href="' + (t.url || '#') + '" target="_blank" rel="noopener" class="fan-card" data-fan-index="' + i + '">' +
        '<img src="' + t.img + '" alt="' + t.title + '" loading="lazy" decoding="async">' +
        '<div class="fan-card-overlay"><span class="fan-card-title">' + t.title + '</span><span class="fan-card-badge">' + t.category + '</span></div>' +
        '</a>';
    }).join("");

    /* Render dots */
    if (dots) {
      dots.innerHTML = cards.map(function (_, i) {
        return '<span class="fan-dot' + (i === centerIndex ? ' is-active' : '') + '"></span>';
      }).join("");
    }

    var cardEls = layout.querySelectorAll(".fan-card");
    var isAnimating = false;

    function getVisibleMap(center) {
      var map = {};
      if (!needsPagination) {
        cards.forEach(function (_, i) { map[i] = i; });
        return map;
      }
      for (var slot = 0; slot < MAX_VISIBLE; slot++) {
        var idx = ((center + slot - HALF) % cards.length + cards.length) % cards.length;
        map[idx] = slot;
      }
      return map;
    }

    function layoutCards(center, isEntry) {
      if (isAnimating && !isEntry) return;
      if (isEntry) isAnimating = true;
      var mult = getFanMult();
      var visibleMap = getVisibleMap(center);
      var done = 0;
      var total = Object.keys(visibleMap).length;

      cardEls.forEach(function (el) {
        var idx = parseInt(el.getAttribute("data-fan-index"), 10);
        var slot = visibleMap[idx];

        if (slot !== undefined) {
          var pos = FAN_POSITIONS[slot];
          var rx = pos.x * mult;
          var ry = pos.y * mult;
          gsap.to(el, {
            x: rx + "rem", y: ry + "rem",
            rotation: pos.rot, scale: pos.scale, opacity: 1,
            zIndex: pos.zIndex,
            duration: isEntry ? 1.2 : 0.5,
            ease: isEntry ? "elastic.out(1.05,.78)" : "power2.out",
            delay: isEntry ? 0.2 + slot * 0.06 : 0,
            onComplete: function () {
              done++;
              if (isEntry && done >= total) isAnimating = false;
            }
          });
        } else {
          /* Off-screen: hide */
          gsap.to(el, {
            opacity: 0, scale: 0.5, rotation: 0,
            x: "0rem", y: "0rem",
            duration: 0.4, ease: "power2.in"
          });
        }
      });
    }

    /* Entry animation */
    var visibleMap = getVisibleMap(centerIndex);
    cardEls.forEach(function (el) {
      var idx = parseInt(el.getAttribute("data-fan-index"), 10);
      var slot = visibleMap[idx];
      if (slot === undefined) {
        gsap.set(el, { opacity: 0, scale: 0.3, x: "0rem", y: "0rem", zIndex: 0 });
      } else {
        gsap.set(el, { x: "0rem", y: "12rem", rotation: 0, scale: 0.5, opacity: 0 });
      }
    });
    layoutCards(centerIndex, true);

    /* Navigation */
    var prevBtn = document.querySelector("[data-fan-prev]");
    var nextBtn = document.querySelector("[data-fan-next]");

    function cycle(dir) {
      if (isAnimating || !needsPagination) return;
      isAnimating = true;
      if (dir === "right") {
        centerIndex = (centerIndex + 1) % cards.length;
      } else {
        centerIndex = (centerIndex - 1 + cards.length) % cards.length;
      }
      layoutCards(centerIndex, false);

      /* Update dots */
      if (dots) {
        var dotEls = dots.querySelectorAll(".fan-dot");
        dotEls.forEach(function (d, i) { d.classList.toggle("is-active", i === centerIndex); });
      }
    }

    if (prevBtn) prevBtn.addEventListener("click", function () { cycle("left"); });
    if (nextBtn) nextBtn.addEventListener("click", function () { cycle("right"); });

    /* Hover: lift center card */
    var hoverTimeout;
    layout.addEventListener("mouseleave", function () {
      clearTimeout(hoverTimeout);
      hoverTimeout = setTimeout(function () {
        cardEls.forEach(function (el) {
          var idx = parseInt(el.getAttribute("data-fan-index"), 10);
          var slot = visibleMap[idx];
          if (slot !== undefined) {
            var pos = FAN_POSITIONS[slot];
            var mult = getFanMult();
            gsap.to(el, {
              x: pos.x * mult + "rem", y: pos.y * mult + "rem",
              rotation: pos.rot, scale: pos.scale,
              duration: 0.4, ease: "power2.out"
            });
          }
        });
      }, 50);
    });

    cardEls.forEach(function (el) {
      el.addEventListener("mouseenter", function () {
        clearTimeout(hoverTimeout);
        var idx = parseInt(el.getAttribute("data-fan-index"), 10);
        var slot = visibleMap[idx];
        if (slot === undefined) return;
        var pos = FAN_POSITIONS[slot];
        var mult = getFanMult();

        cardEls.forEach(function (other) {
          var oIdx = parseInt(other.getAttribute("data-fan-index"), 10);
          var oSlot = visibleMap[oIdx];
          if (oSlot === undefined) return;
          var oPos = FAN_POSITIONS[oSlot];
          if (oIdx === idx) {
            /* Hovered card: lift up */
            gsap.to(other, {
              y: (oPos.y * mult - 2.5) + "rem",
              scale: oPos.scale * 1.08,
              duration: 0.4, ease: "power2.out"
            });
          } else {
            /* Push others slightly apart */
            var push = oSlot < slot ? -6 : 6;
            gsap.to(other, {
              x: (oPos.x * mult + push) + "rem",
              duration: 0.4, ease: "power2.out"
            });
          }
        });
      });
    });

    /* Resize handler */
    window.addEventListener("resize", function () {
      visibleMap = getVisibleMap(centerIndex);
      var mult = getFanMult();
      cardEls.forEach(function (el) {
        var idx = parseInt(el.getAttribute("data-fan-index"), 10);
        var slot = visibleMap[idx];
        if (slot === undefined) return;
        var pos = FAN_POSITIONS[slot];
        gsap.set(el, { x: pos.x * mult + "rem", y: pos.y * mult + "rem" });
      });
    });
  }

  /* ---- 3D phone tilt ---- */
  function initPhoneTilt() {
    var wrap = document.querySelector(".section-promo [data-phone-wrap]");
    if (!wrap || reduced || !fineHover) return;
    var phone = wrap.querySelector(".promo-phone");
    if (!phone) return;
    wrap.addEventListener("mousemove", function (e) {
      var rect = wrap.getBoundingClientRect();
      var mx = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
      var my = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
      gsap.to(phone, {
        rotateY: mx * 12, rotateX: -my * 8,
        transformPerspective: 1000,
        duration: 0.4, ease: "power2.out", force3D: true
      });
    }, { passive: true });
    wrap.addEventListener("mouseleave", function () {
      gsap.to(phone, { rotateY: 0, rotateX: 0, duration: 0.8, ease: "power2.out", force3D: true });
    }, { passive: true });
  }

  /* ---- Plans ---- */
  function mountPlans() {
    var grid = document.querySelector("[data-plans]");
    if (!grid || !D.plans) return;
    grid.innerHTML = D.plans.map(function (p) {
      var features = p.features.map(function (f) {
        return '<li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' + f + '</li>';
      }).join("");
      return '<div class="plan-card' + (p.popular ? ' plan-card--popular' : '') + '">' +
        (p.popular ? '<span class="plan-badge">Mas elegido</span>' : '') +
        '<div class="plan-header"><h3>' + p.name + '</h3><p>' + p.desc + '</p></div>' +
        '<div class="plan-price"><span class="plan-amount">' + p.price + '</span><span class="plan-period">/ unico</span></div>' +
        '<ul class="plan-features">' + features + '</ul>' +
        '<a href="https://wa.me/56984202452?text=' + encodeURIComponent('Hola! Quiero el plan ' + p.name) + '" target="_blank" rel="noopener" class="btn btn-primary">Elegir Plan</a></div>';
    }).join("");
  }

  /* ---- FAQ ---- */
  function mountFaq() {
    var el = document.querySelector("[data-faq]");
    if (!el || !D.faq) return;
    el.innerHTML = D.faq.map(function (f) {
      return '<details class="faq-item"><summary class="faq-q">' + f.q + '</summary><div class="faq-a">' + f.a + '</div></details>';
    }).join("");
  }

  /* ---- Contact form ---- */
  function initForm() {
    var form = document.getElementById("contactForm");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var btn = form.querySelector("button[type=submit]");
      if (btn.disabled) return;
      btn.disabled = true;
      btn.textContent = "Enviando...";
      var data = {
        name: form.querySelector('input[aria-label="Tu nombre"]').value.trim(),
        email: form.querySelector('input[aria-label="Email"]').value.trim(),
        phone: form.querySelector('input[aria-label="Tel\u00e9fono"]').value.trim(),
        type: form.querySelector(".form-select").value,
        message: form.querySelector("textarea").value.trim()
      };
      fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      }).then(function (r) { return r.json(); }).then(function (res) {
        if (res.ok) {
          form.style.display = "none";
          document.getElementById("formSuccess").classList.add("is-visible");
        } else {
          btn.disabled = false;
          btn.textContent = "Quiero mi p\u00e1gina web";
          alert("Error: " + (res.error || "Intenta de nuevo"));
        }
      }).catch(function () {
        btn.disabled = false;
        btn.textContent = "Quiero mi p\u00e1gina web";
        alert("Error de conexi\u00f3n. Intenta de nuevo.");
      });
    });
  }

  /* ============================================================
     SCROLL ANIMATIONS — scrub-based like samu-webart
     ============================================================ */

  function initScrollAnimations() {
    if (reduced) return;

    /* ---- Hero entrance (CSS animation fallback) ---- */
    gsap.from(".hero-title", {
      x: -80, opacity: 0, duration: 1, ease: "power3.out", delay: 0.2
    });
    gsap.from(".hero-card", {
      x: -60, opacity: 0, duration: 0.9, ease: "power3.out", delay: 0.5
    });
    gsap.from(".hero-float-img", {
      x: 80, opacity: 0, duration: 1.2, ease: "power2.out", delay: 0.3
    });
    gsap.from(".hero-float-card", {
      x: 60, opacity: 0, duration: 0.8, ease: "power2.out", delay: 0.7
    });

    /* ---- Sobre mí: parallax translateY up ---- */
    gsap.fromTo(".section-about-inner",
      { y: 80, opacity: 0 },
      {
        y: 0, opacity: 1,
        scrollTrigger: { trigger: ".section-about", start: "top 85%", end: "top 30%", scrub: 1 }
      }
    );

    /* ---- Process: steps fade in with stagger ---- */
    gsap.fromTo(".process-step",
      { y: 40, opacity: 0 },
      {
        y: 0, opacity: 1, stagger: 0.12,
        scrollTrigger: { trigger: ".process-strip", start: "top 80%", end: "top 40%", scrub: 0.8 }
      }
    );
    gsap.fromTo(".process-num",
      { scale: 0 },
      { scale: 1, stagger: 0.12, ease: "back.out(2)",
        scrollTrigger: { trigger: ".process-strip", start: "top 75%", end: "top 35%", scrub: 0.8 }
      }
    );

    /* ---- Quote: clip-path reveal with scrub ---- */
    var quote = document.querySelector("[data-quote-reveal]");
    if (quote) {
      gsap.fromTo(quote,
        { clipPath: "inset(0 100% 0 0)", opacity: 0 },
        {
          clipPath: "inset(0 0% 0 0)", opacity: 1,
          scrollTrigger: { trigger: quote, start: "top 80%", end: "top 30%", scrub: 1 },
          onComplete: function () { quote.style.clipPath = "none"; }
        }
      );
    }

    /* ---- Promo section: text + phone parallax ---- */
    gsap.fromTo(".promo-text",
      { x: -80, opacity: 0 },
      {
        x: 0, opacity: 1,
        scrollTrigger: { trigger: ".section-promo", start: "top 80%", end: "top 35%", scrub: 1 }
      }
    );
    gsap.fromTo(".promo-visual",
      { x: 80, opacity: 0 },
      {
        x: 0, opacity: 1,
        scrollTrigger: { trigger: ".section-promo", start: "top 80%", end: "top 35%", scrub: 1 }
      }
    );
    gsap.fromTo(".promo-step",
      { y: 40, opacity: 0 },
      {
        y: 0, opacity: 1, stagger: 0.15,
        scrollTrigger: { trigger: ".promo-steps", start: "top 90%", end: "top 60%", scrub: 1 }
      }
    );

    /* ---- Plans: tiny-square expansion reveal ---- */
    var scrollInner = document.querySelector(".scroll-container-inner");
    var scrollContent = document.querySelector(".scroll-content");
    if (scrollInner && scrollContent) {
      var tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".scroll-container",
          start: "top top",
          end: "bottom bottom",
          scrub: 1.2
        }
      });
      tl.fromTo(scrollInner,
        { scale: 0.04, borderRadius: "50%", background: "#059669" },
        { scale: 1, borderRadius: "0%", background: "#f5f5f7", ease: "none" }
      );
      tl.fromTo(scrollContent,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, ease: "none" },
        0.55
      );
      gsap.from(".plan-card", {
        y: 50, opacity: 0, rotateX: 10, stagger: 0.1, ease: "power2.out",
        scrollTrigger: { trigger: ".scroll-container", start: "top 70%", end: "bottom 15%", scrub: 0.8 }
      });
    }

    /* ---- FAQ: items stagger in ---- */
    gsap.fromTo(".faq-left",
      { x: -60, opacity: 0 },
      {
        x: 0, opacity: 1,
        scrollTrigger: { trigger: ".section-faq", start: "top 80%", end: "top 45%", scrub: 1 }
      }
    );
    gsap.fromTo(".faq-item",
      { y: 40, opacity: 0 },
      {
        y: 0, opacity: 1, stagger: 0.08,
        scrollTrigger: { trigger: ".faq-list", start: "top 85%", end: "top 50%", scrub: 1 }
      }
    );

    /* ---- Contact ---- */
    gsap.fromTo(".contact-title",
      { y: 60, opacity: 0 },
      {
        y: 0, opacity: 1,
        scrollTrigger: { trigger: ".section-contact", start: "top 80%", end: "top 50%", scrub: 1 }
      }
    );
    gsap.fromTo(".contact-form",
      { y: 50, opacity: 0 },
      {
        y: 0, opacity: 1,
        scrollTrigger: { trigger: ".contact-form", start: "top 90%", end: "top 60%", scrub: 1 }
      }
    );
    gsap.fromTo(".contact-social",
      { y: 40, opacity: 0 },
      {
        y: 0, opacity: 1,
        scrollTrigger: { trigger: ".contact-social", start: "top 92%", end: "top 70%", scrub: 1 }
      }
    );

    /* ---- Footer ---- */
    gsap.fromTo(".footer-inner",
      { y: 40, opacity: 0 },
      {
        y: 0, opacity: 1,
        scrollTrigger: { trigger: ".footer", start: "top 95%", end: "top 80%", scrub: 1 }
      }
    );

    /* ---- Parallax: hero image float slower than scroll ---- */
    gsap.to(".hero-visual-col", {
      y: 100,
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1.5 }
    });

    /* ---- Parallax: promo phone float ---- */
    gsap.to(".promo-phone", {
      y: -50,
      scrollTrigger: { trigger: ".section-promo", start: "top bottom", end: "bottom top", scrub: 2 }
    });

  }

  /* ---- Boot ---- */
  function boot() {
    safe(initNav, "nav");
    safe(initHamburger, "hamburger");
    safe(initSmoothAnchors, "anchors");
    safe(initBackToTop, "backToTop");
    safe(initStatsCounters, "statsCounters");
    safe(mountFanCarousel, "fanCarousel");
    safe(mountPlans, "mountPlans");
    safe(mountFaq, "mountFaq");
    safe(initForm, "form");
    safe(initHeroParallax, "heroParallax");
    safe(initPhoneTilt, "phoneTilt");
    safe(initScrollAnimations, "scrollAnimations");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();

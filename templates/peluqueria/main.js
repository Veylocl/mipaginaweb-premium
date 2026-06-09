(function () {
  "use strict";

  var data = window.__BRAND__ || {};
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fineHover = matchMedia("(hover: hover) and (pointer: fine)").matches;

  var $ = function (sel, scope) { return (scope || document).querySelector(sel); };
  var $$ = function (sel, scope) { return Array.from((scope || document).querySelectorAll(sel)); };
  var escHTML = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  };
  var safe = function (fn, name) { try { fn(); } catch (e) { console.warn("[" + name + "]", e); } };
  var clamp = function (v, min, max) { return Math.max(min, Math.min(max, v)); };

  /* ---- Cursor ---- */
  function initCursor() {
    if (!fineHover) return;
    var dot = document.querySelector(".cursor-dot");
    var ring = document.querySelector(".cursor-ring");
    var cursor = document.querySelector(".cursor");
    if (!dot || !ring || !cursor) return;
    var rx = 0, ry = 0;
    var mx = 0, my = 0;
    var firstMove = false;

    document.addEventListener("mousemove", function (e) {
      rx = e.clientX;
      ry = e.clientY;
      if (!firstMove) {
        firstMove = true;
        mx = rx; my = ry;
        ring.style.transform = "translate3d(" + rx + "px, " + ry + "px, 0)";
        cursor.classList.add("is-ready");
      }
    });

    function raf() {
      mx += (rx - mx) * 0.15;
      my += (ry - my) * 0.15;
      dot.style.transform = "translate3d(" + rx + "px, " + ry + "px, 0)";
      ring.style.transform = "translate3d(" + mx + "px, " + my + "px, 0)";
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    $$("a, button, .service-card, .gallery-item, .team-card, .testimonial-card").forEach(function (el) {
      el.addEventListener("mouseenter", function () { cursor.classList.add("is-hover"); });
      el.addEventListener("mouseleave", function () { cursor.classList.remove("is-hover"); });
    });
  }

  /* ---- Nav ---- */
  function initNav() {
    var nav = $("#nav");
    var hamburger = $("#hamburger");
    var mobileMenu = $("#mobileMenu");
    if (!nav || !hamburger || !mobileMenu) return;

    var hero = $("#hero");
    var heroObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        nav.classList.toggle("is-solid", !e.isIntersecting);
      });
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

  /* ---- Smooth scroll for anchors ---- */
  function initSmoothScroll() {
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var href = a.getAttribute("href");
      if (!href || href === "#") return;
      var el = document.querySelector(href);
      if (!el) return;
      e.preventDefault();
      var offset = 80;
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - offset,
        behavior: reduced ? "auto" : "smooth"
      });
    });
  }

  /* ---- Counters ---- */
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
          var text = prefix + val.toFixed(decimals);
          if (suffix) text += suffix;
          if (target >= 1000) text = prefix + Math.floor(val).toLocaleString("es-CL") + suffix;
          el.textContent = text;
          if (t < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
        io.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { io.observe(c); });
  }

  /* ---- Gallery ---- */
  function initGallery() {
    var grid = $("#galleryGrid");
    if (!grid || !data.gallery) return;

    data.gallery.forEach(function (item, i) {
      var div = document.createElement("div");
      div.className = "gallery-item reveal";
      div.setAttribute("data-cat", item.cat);
      div.innerHTML =
        '<img src="' + escHTML(item.img) + '" alt="' + escHTML(item.name) + '" loading="lazy">' +
        '<div class="gallery-item-overlay"><span>' + escHTML(item.name) + '</span><small>' + escHTML(item.cat) + '</small></div>';
      div.addEventListener("click", function () { openLightbox(i); });
      grid.appendChild(div);
    });

    var filters = $$(".gallery-filter");
    filters.forEach(function (btn) {
      btn.addEventListener("click", function () {
        filters.forEach(function (b) { b.classList.remove("is-active"); b.setAttribute("aria-selected", "false"); });
        btn.classList.add("is-active");
        btn.setAttribute("aria-selected", "true");
        var filter = btn.getAttribute("data-filter");
        $$(".gallery-item", grid).forEach(function (item) {
          if (filter === "all" || item.getAttribute("data-cat") === filter) {
            item.classList.remove("is-hidden");
          } else {
            item.classList.add("is-hidden");
          }
        });
      });
    });
  }

  var galleryIdx = 0;

  function openLightbox(i) {
    var lb = $("#lightbox");
    var img = $("#lbImage");
    var name = $("#lbName");
    var cat = $("#lbCat");
    var counter = $("#lbCounter");
    if (!lb || !img || !name || !cat) return;

    galleryIdx = i;
    var item = data.gallery[i];
    img.src = item.img;
    img.alt = item.name;
    name.textContent = item.name;
    cat.textContent = item.cat;
    counter.textContent = (i + 1) + " / " + data.gallery.length;
    lb.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    var lb = $("#lightbox");
    if (!lb) return;
    lb.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  function navLightbox(dir) {
    galleryIdx = (galleryIdx + dir + data.gallery.length) % data.gallery.length;
    openLightbox(galleryIdx);
    var img = $("#lbImage");
    var counter = $("#lbCounter");
    if (img && counter) {
      img.src = data.gallery[galleryIdx].img;
      counter.textContent = (galleryIdx + 1) + " / " + data.gallery.length;
    }
  }

  function initLightboxEvents() {
    var lb = $("#lightbox");
    if (!lb) return;
    lb.addEventListener("click", function (e) {
      if (e.target === lb || e.target.closest(".lightbox-close")) closeLightbox();
    });
    $$(".lightbox-prev", lb).forEach(function (b) { b.addEventListener("click", function () { navLightbox(-1); }); });
    $$(".lightbox-next", lb).forEach(function (b) { b.addEventListener("click", function () { navLightbox(1); }); });
  }

  /* ---- Testimonials carousel ---- */
  function initTestimonials() {
    var track = $("#testimonialTrack");
    var dots = $("#testimonialDots");
    var prev = $(".testimonial-prev");
    var next = $(".testimonial-next");
    if (!track || !dots) return;

    var cards = $$(".testimonial-card", track);
    if (cards.length < 2) return;

    dots.innerHTML = cards.map(function (_, i) {
      return '<button class="testimonial-dot' + (i === 0 ? " is-active" : "") + '" data-index="' + i + '" aria-label="Testimonio ' + (i + 1) + '"></button>';
    }).join("");

    var current = 0;
    var autoTimer = null;

    function goTo(i) {
      if (i < 0) i = cards.length - 1;
      if (i >= cards.length) i = 0;
      current = i;
      var card = cards[i];
      track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: reduced ? "auto" : "smooth" });
      $$(".testimonial-dot", dots).forEach(function (d) { d.classList.toggle("is-active", parseInt(d.getAttribute("data-index")) === i); });
    }

    function startAuto() { stopAuto(); autoTimer = setInterval(function () { goTo(current + 1); }, 5000); }
    function stopAuto() { if (autoTimer) { clearInterval(autoTimer); autoTimer = null; } }

    dots.addEventListener("click", function (e) {
      var dot = e.target.closest(".testimonial-dot");
      if (!dot) return;
      goTo(parseInt(dot.getAttribute("data-index")));
      startAuto();
    });

    if (prev) prev.addEventListener("click", function () { goTo(current - 1); startAuto(); });
    if (next) next.addEventListener("click", function () { goTo(current + 1); startAuto(); });

    track.addEventListener("mouseenter", stopAuto);
    track.addEventListener("mouseleave", startAuto);

    if (!reduced) startAuto();
  }

  /* ---- WhatsApp booking ---- */
  function initBooking() {
    var waBase = (data.ctaWhatsapp || "https://wa.me/56912345678").split("?")[0];
    var msg = "Hola%2C%20quiero%20agendar%20una%20hora";
    $$("[data-open-booking]").forEach(function (el) {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        window.open(waBase + "?text=" + msg, "_blank");
      });
    });
  }

  /* ---- Scroll reveal ---- */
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
      $$(".reveal:not(.is-visible)").forEach(function (el) {
        el.classList.add("is-visible");
      });
    }, 4000);
  }

  /* ---- Back to top ---- */
  function initBackTop() {
    var btn = $("#backTop");
    if (!btn) return;
    window.addEventListener("scroll", function () {
      btn.classList.toggle("is-visible", window.scrollY > 600);
    });
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    });
  }

  /* ---- Marquee duplication for seamless loop ---- */
  function initMarquee() {
    var track = $("[data-marquee]");
    if (!track) return;
    var html = track.innerHTML;
    track.innerHTML = html + html;
  }

  /* ---- Service expanded detail ---- */
  function initServiceExpanded() {
    if (!data.serviceDetails) return;
    var bento = $("[data-services]");
    if (!bento) return;
    bento.addEventListener("click", function (e) {
      if (bento.classList.contains("is-simple")) return;
      var li = e.target.closest("[data-id]");
      if (!li || e.target.closest(".service-expanded")) return;
      var id = li.getAttribute("data-id");
      var detail = data.serviceDetails[id];
      if (!detail) return;
      var existing = li.nextElementSibling;
      if (existing && existing.classList.contains("service-expanded")) {
        li.classList.remove("is-active");
        existing.remove();
        return;
      }
      $$(".service-expanded.is-open").forEach(function (p) {
        p.classList.remove("is-open");
        var prevLi = p.previousElementSibling;
        if (prevLi) prevLi.classList.remove("is-active");
        setTimeout(function () { p.remove(); }, 350);
      });
      li.classList.add("is-active");
      var panel = document.createElement("div");
      panel.className = "service-expanded is-open";
      panel.innerHTML =
        '<div class="service-expanded-inner">' +
          '<div class="service-expanded-img"><img src="' + escHTML(detail.img) + '" alt="' + escHTML(li.querySelector("span")?.textContent || "") + '" loading="lazy"></div>' +
          '<div class="service-expanded-body">' +
            '<h4>' + escHTML(li.querySelector("span")?.textContent || "") + '</h4>' +
            '<p>' + escHTML(detail.longDesc) + '</p>' +
            '<ul class="service-expanded-includes">' + (detail.includes || []).map(function (inc) { return "<li>" + escHTML(inc) + "</li>"; }).join("") + '</ul>' +
            '<div class="service-expanded-meta">' +
              '<div class="service-expanded-price">' + (li.querySelector("span:last-child")?.innerHTML || "") + '</div>' +
              '<a href="' + escHTML((data.ctaWhatsapp || "https://wa.me/56912345678").split("?")[0]) + '?text=' + encodeURIComponent('Hola, quiero agendar una hora para ' + (li.querySelector("span")?.textContent || "un servicio")) + '" target="_blank" class="btn btn-primary" rel="noopener">Agendar</a>' +
            '</div>' +
          '</div>' +
        '</div>';
      li.parentNode.insertBefore(panel, li.nextSibling);
    });
  }

  /* ---- GSAP parallax (only if GSAP loaded) ---- */
  function initGSAPEffects() {
    if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;
    try { gsap.registerPlugin(ScrollTrigger); } catch (_) {}

    if (reduced) return;

    var heroContent = $(".hero-content");
    if (heroContent) {
      gsap.from(heroContent, {
        opacity: 0,
        y: 60,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.3
      });
    }

    $(".hero-kicker") && gsap.from(".hero-kicker", { opacity: 0, y: 20, duration: 0.8, delay: 0.1, ease: "power3.out" });
    $(".hero-title") && gsap.from(".hero-title", { opacity: 0, y: 30, duration: 1, delay: 0.2, ease: "power3.out" });
    $(".hero-sub") && gsap.from(".hero-sub", { opacity: 0, y: 20, duration: 0.8, delay: 0.35, ease: "power3.out" });
    $(".hero-actions") && gsap.from(".hero-actions", { opacity: 0, y: 20, duration: 0.8, delay: 0.5, ease: "power3.out" });

    var trustItems = $$(".trust-item");
    if (trustItems.length) {
      gsap.from(trustItems, {
        opacity: 0,
        y: 24,
        duration: 0.6,
        stagger: 0.1,
        scrollTrigger: {
          trigger: ".trust",
          start: "top 85%",
          toggleActions: "play none none none"
        }
      });
    }

    gsap.from(".marquee", {
      opacity: 0,
      duration: 0.8,
      scrollTrigger: {
        trigger: ".marquee",
        start: "top 90%",
        toggleActions: "play none none none"
      }
    });

  }

  /* ---- Tilt effect on service cards ---- */
  function initTilt() {
    if (!fineHover || reduced) return;
    $$(".service-card").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var rect = card.getBoundingClientRect();
        var x = (e.clientX - rect.left) / rect.width - 0.5;
        var y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform =
          "perspective(800px) rotateY(" + (x * 7) + "deg) rotateX(" + (-y * 7) + "deg) translateY(-4px)";
      });
      card.addEventListener("mouseleave", function () {
        card.style.transform = "";
      });
    });
  }

  /* ---- Boot ---- */
  function boot() {
    safe(initCursor, "cursor");
    safe(initNav, "nav");
    safe(initSmoothScroll, "smoothScroll");
    safe(initCounters, "counters");
    safe(initGallery, "gallery");
    safe(initLightboxEvents, "lightboxEvents");
    safe(initTestimonials, "testimonials");
    safe(initBooking, "booking");
    safe(initReveals, "reveals");
    safe(initBackTop, "backTop");
    safe(initMarquee, "marquee");
    safe(initServiceExpanded, "serviceExpanded");
    safe(initTilt, "tilt");
    safe(initGSAPEffects, "gsapEffects");
    document.documentElement.classList.add("is-ready");
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeLightbox(); }
    if (e.key === "ArrowLeft" && $("#lightbox").classList.contains("is-open")) { navLightbox(-1); }
    if (e.key === "ArrowRight" && $("#lightbox").classList.contains("is-open")) { navLightbox(1); }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

})();

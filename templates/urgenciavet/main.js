(function () {
  "use strict";

  var D = window.__VET__ || {};

  function safe(fn, name) { try { fn(); } catch (e) { console.warn("[" + name + "]", e); } }

  function initNav() {
    var nav = document.querySelector("[data-nav]");
    if (!nav) return;
    var on = function () { nav.classList.toggle("is-scrolled", scrollY > 60); };
    on(); window.addEventListener("scroll", on, { passive: true });
  }

  function initScrollProgress() {
    var bar = document.querySelector("[data-scroll-progress]");
    if (!bar) return;
    var raf = null;
    function update() {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? scrollY / max : 0) + ")";
      raf = null;
    }
    window.addEventListener("scroll", function () { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
    update();
  }

  function initCursor() {
    var root = document.querySelector("[data-cursor-root]");
    if (!root || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    document.documentElement.classList.add("has-cursor");
    var ring = root.querySelector(".cursor-ring");
    var dot = root.querySelector(".cursor-dot");
    var tx = 0, ty = 0, rx = 0, ry = 0, firstMove = false;
    window.addEventListener("mousemove", function (e) {
      tx = e.clientX; ty = e.clientY;
      if (dot) dot.style.transform = "translate3d(" + tx + "px, " + ty + "px, 0)";
      if (!firstMove) { firstMove = true; rx = tx; ry = ty; if (ring) ring.style.transform = "translate3d(" + rx + "px, " + ry + "px, 0)"; root.classList.add("is-ready"); }
    }, { passive: true });
    function tick() { rx += (tx - rx) * 0.18; ry += (ty - ry) * 0.18; if (ring) ring.style.transform = "translate3d(" + rx + "px, " + ry + "px, 0)"; requestAnimationFrame(tick); }
    requestAnimationFrame(tick);
    var HOVERABLES = "[data-cursor], .card, .btn, a[href]";
    document.addEventListener("mouseover", function (e) { if (e.target.closest(HOVERABLES)) root.classList.add("is-interactive"); });
    document.addEventListener("mouseout", function (e) { if (e.target.closest(HOVERABLES) && !(e.relatedTarget && e.relatedTarget.closest(HOVERABLES))) root.classList.remove("is-interactive"); });
  }

  function initReveals() {
    var els = document.querySelectorAll("[data-reveal]");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-revealed"); io.unobserve(e.target); } });
    }, { threshold: 0.01, rootMargin: "0px 0px -2% 0px" });
    els.forEach(function (el) { io.observe(el); });
    setTimeout(function () {
      document.querySelectorAll("[data-reveal]:not(.is-revealed)").forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("is-revealed");
      });
    }, 6000);
  }

  function initSplitText() {
    if (!window.gsap || !window.ScrollTrigger) return;
    document.querySelectorAll("[data-split]").forEach(function (el) {
      var mode = el.dataset.split;
      if (mode !== "chars") return;
      el.setAttribute("aria-label", el.textContent.trim());
      var html = Array.from(el.childNodes).map(function (node) {
        if (node.nodeType === 3) {
          return node.textContent.split("").map(function (ch) { return ch === " " ? " " : '<span class="split-char" aria-hidden="true">' + escHTML(ch) + "</span>"; }).join("");
        }
        if (node.nodeName === "BR") return "<br>";
        if (node.nodeType === 1) {
          var tag = node.tagName.toLowerCase();
          var inner = node.textContent.split("").map(function (ch) { return ch === " " ? " " : '<span class="split-char" aria-hidden="true">' + escHTML(ch) + "</span>"; }).join("");
          return "<" + tag + ">" + inner + "</" + tag + ">";
        }
        return "";
      }).join("");
      el.innerHTML = html;
      var chars = el.querySelectorAll(".split-char");
      gsap.set(chars, { y: 32, opacity: 0 });
      gsap.to(chars, { y: 0, opacity: 1, duration: 0.7, stagger: 0.02, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
    });
  }

  function escHTML(str) { var d = document.createElement("div"); d.appendChild(document.createTextNode(str)); return d.innerHTML; }

  function mountServices() {
    var grid = document.getElementById("servicesGrid");
    if (!grid || !D.services) return;
    grid.innerHTML = D.services.map(function (s) {
      return '<article class="service-card" data-reveal>' +
        '<img src="' + s.img + '" alt="' + s.title + '" class="card-img" loading="lazy" />' +
        '<span class="service-card-icon">' + s.icon + '</span>' +
        '<h3>' + s.title + '</h3>' +
        '<p>' + s.desc + '</p>' +
        '</article>';
    }).join("");
  }

  function mountTeam() {
    var grid = document.getElementById("teamGrid");
    if (!grid || !D.team) return;
    grid.innerHTML = D.team.map(function (m) {
      return '<article class="team-card" data-reveal>' +
        '<img src="' + m.img + '" alt="' + m.name + '" class="team-card-img" loading="lazy" />' +
        '<div class="team-card-body">' +
        '<h3>' + m.name + '</h3>' +
        '<p class="role">' + m.role + '</p>' +
        '<p>' + m.desc + '</p>' +
        '</div></article>';
    }).join("");
  }

  function mountTestimonials() {
    var track = document.getElementById("testimonialsTrack");
    if (!track || !D.testimonials) return;
    track.innerHTML = D.testimonials.map(function (t) {
      return '<blockquote class="testimonial-card" data-reveal>' +
        '<p>"' + escHTML(t.text) + '"</p>' +
        '<cite><strong>' + escHTML(t.name) + '</strong><span>' + escHTML(t.pet) + '</span></cite>' +
        '</blockquote>';
    }).join("");
  }

  function initCountUp() {
    document.querySelectorAll("[data-count-to]").forEach(function (el) {
      var target = parseFloat(el.dataset.countTo);
      var decimals = (el.dataset.countTo.split(".")[1] || "").length;
      var obj = { v: 0 };
      var triggered = false;
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting && !triggered) {
            triggered = true;
            io.unobserve(e.target);
            if (window.gsap) {
              gsap.to(obj, { v: target, duration: 1.4, ease: "power2.out", onUpdate: function () { el.textContent = obj.v.toFixed(decimals) + (el.dataset.countToSuffix || "+"); } });
            } else {
              el.textContent = target.toFixed(decimals) + (el.dataset.countToSuffix || "+");
            }
          }
        });
      }, { threshold: 0.5 });
      io.observe(el);
    });
  }

  function initTilt() {
    if (matchMedia("(hover: none)").matches) return;
    document.querySelectorAll(".service-card, .team-card").forEach(function (card) {
      var MAX = 7, tx = 0, ty = 0, cx = 0, cy = 0, raf = null;
      card.classList.add("has-tilt");
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        tx = -py * MAX; ty = px * MAX;
        if (!raf) raf = requestAnimationFrame(loop);
      });
      card.addEventListener("mouseleave", function () { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(loop); });
      function loop() {
        cx += (tx - cx) * 0.15; cy += (ty - cy) * 0.15;
        card.style.setProperty("--rx", cx.toFixed(2) + "deg");
        card.style.setProperty("--ry", cy.toFixed(2) + "deg");
        raf = (Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05) ? requestAnimationFrame(loop) : null;
      }
    });
  }

  function initHamburger() {
    var btn = document.querySelector("[data-hamburger]");
    var menu = document.querySelector("[data-nav-mobile]");
    if (!btn || !menu) return;
    btn.addEventListener("click", function () {
      var open = menu.getAttribute("aria-hidden") === "true";
      menu.setAttribute("aria-hidden", !open);
      btn.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open);
      document.body.style.overflow = open ? "hidden" : "";
    });
    menu.querySelectorAll("[data-mobile-link]").forEach(function (a) {
      a.addEventListener("click", function () {
        if (a.getAttribute("href") && a.getAttribute("href").startsWith("#")) {
          menu.setAttribute("aria-hidden", "true");
          btn.classList.remove("is-open");
          btn.setAttribute("aria-expanded", "false");
          document.body.style.overflow = "";
        }
      });
    });
  }

  function initSmoothAnchors() {
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute("href");
      if (!id || id === "#") return;
      var el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 80, behavior: "smooth" });
    });
  }

  function boot() {
    if (window.gsap && window.ScrollTrigger) { gsap.registerPlugin(ScrollTrigger); }
    safe(initNav, "nav");
    safe(initScrollProgress, "scrollProgress");
    safe(initCursor, "cursor");
    safe(mountServices, "services");
    safe(mountTeam, "team");
    safe(mountTestimonials, "testimonials");
    safe(initReveals, "reveals");
    safe(initSplitText, "split");
    safe(initCountUp, "countUp");
    safe(initTilt, "tilt");
    safe(initHamburger, "hamburger");
    safe(initSmoothAnchors, "anchors");
  }

  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", boot); } else { boot(); }
})();

(function () {
  "use strict";

  var D = window.__BRAND__ || {};
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fineHover = matchMedia("(hover: hover) and (pointer: fine)").matches;

  function safe(fn, name) { try { fn(); } catch (e) { console.warn("[" + name + "]", e); } }

  var _deferred = [];
  function defer(fn) { if (window.requestIdleCallback) { requestIdleCallback(fn, { timeout: 800 }); } else { _deferred.push(fn); if (_deferred.length === 1) setTimeout(flushDeferred, 1200); } }
  function flushDeferred() { _deferred.forEach(function (fn) { fn(); }); _deferred = []; }

  function initNav() {
    var nav = document.querySelector("[data-nav]");
    if (!nav) return;
    function on() { nav.classList.toggle("is-scrolled", scrollY > 60); }
    on(); window.addEventListener("scroll", on, { passive: true });
  }

  function initScrollProgress() {
    var bar = document.querySelector("[data-scroll-progress]");
    if (!bar) return;
    var raf = null, max = 1;
    function measure() { max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight); }
    function update() {
      bar.style.transform = "scaleX(" + (scrollY / max) + ")";
      raf = null;
    }
    measure();
    window.addEventListener("resize", function () { requestAnimationFrame(measure); }, { passive: true });
    window.addEventListener("scroll", function () { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
    update();
  }

  function initCursor() {
    if (!fineHover) return;
    var root = document.querySelector("[data-cursor-root]");
    if (!root) return;
    document.documentElement.classList.add("has-cursor");
    var ring = root.querySelector(".cursor-ring");
    var dot = root.querySelector(".cursor-dot");
    var tx = 0, ty = 0, rx = 0, ry = 0, firstMove = false, ticking = false, idleTimer = null;
    function startTick() {
      if (!ticking) { ticking = true; requestAnimationFrame(tick); }
      clearTimeout(idleTimer);
      idleTimer = setTimeout(function () { ticking = false; }, 900);
    }
    window.addEventListener("mousemove", function (e) {
      tx = e.clientX; ty = e.clientY;
      if (dot) dot.style.transform = "translate3d(" + tx + "px, " + ty + "px, 0)";
      if (!firstMove) { firstMove = true; rx = tx; ry = ty; if (ring) ring.style.transform = "translate3d(" + rx + "px, " + ry + "px, 0)"; root.classList.add("is-ready"); }
      startTick();
    }, { passive: true });
    function tick() {
      rx += (tx - rx) * 0.18; ry += (ty - ry) * 0.18;
      if (ring) ring.style.transform = "translate3d(" + rx + "px, " + ry + "px, 0)";
      if (ticking) requestAnimationFrame(tick);
    }
    var HOVERABLES = "[data-cursor], .btn, a[href], .gallery-card";
    document.addEventListener("mouseover", function (e) { if (e.target.closest(HOVERABLES)) root.classList.add("is-interactive"); });
    document.addEventListener("mouseout", function (e) { if (e.target.closest(HOVERABLES) && !(e.relatedTarget && e.relatedTarget.closest(HOVERABLES))) root.classList.remove("is-interactive"); });
  }

  function initReveals() {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-revealed"); io.unobserve(e.target); } });
    }, { threshold: 0.01, rootMargin: "0px 0px -2% 0px" });
    document.querySelectorAll("[data-reveal]").forEach(function (el) { io.observe(el); });
    document.querySelectorAll("[data-stagger-reveal]").forEach(function (el) {
      el.querySelectorAll(":scope > *").forEach(function (child, i) { child.style.setProperty("--i", i); });
      io.observe(el);
    });
    setTimeout(function () {
      document.querySelectorAll("[data-reveal]:not(.is-revealed)").forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("is-revealed");
      });
      document.querySelectorAll("[data-stagger-reveal]:not(.is-revealed)").forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("is-revealed");
      });
    }, 6000);
  }

  function mountGallery() {
    var grid = document.getElementById("galleryGrid");
    if (!grid || !D.templates || grid.children.length > 0) return;
    var categoryLabels = { landing: "Landing", ecommerce: "E-commerce", corporativa: "Corporativa", saas: "SaaS / App" };
    grid.innerHTML = D.templates.map(function (t, i) {
      var waMsg = encodeURIComponent("Hola! Me interesa la plantilla " + t.title + " para mi negocio. ¿Podemos cotizar?");
      var overlay = t.url
        ? '<div class="gallery-card-overlay">' +
          '<span class="gallery-card-cta" data-view-site>' +
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg> Ver Sitio</span>' +
          '<a href="https://wa.me/56984202452?text=' + waMsg + '" target="_blank" rel="noopener" class="gallery-card-cta-wa">' +
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-1.102-1.01-1.85-2.258-2.067-2.64-.217-.382-.023-.588.163-.779.166-.17.374-.446.561-.669.188-.223.25-.382.375-.637.125-.255.062-.478-.031-.67-.094-.192-.67-1.614-.92-2.212-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg> Cotizar</a>' +
          '</div>'
        : '<div class="gallery-card-overlay"><span class="gallery-card-cta">Ver Detalle</span></div>';
      var label = categoryLabels[t.category] || t.category;
      return '<article class="gallery-card' + (i > 5 ? ' is-hidden' : '') + '" data-gallery-id="' + t.id + '"' + (t.url ? ' data-url="' + t.url + '"' : '') + '>' +
        '<div class="gallery-card-img-wrap">' +
        '<div class="gallery-browser-bar" aria-hidden="true"><span></span><span></span><span></span><em>' + t.title + '</em></div>' +
        '<div class="browser-content">' +
        '<img src="' + t.img + '" alt="Plantilla web - ' + t.title + '" class="gallery-card-img" loading="lazy" decoding="async" fetchpriority="low" />' +
        '</div>' +
        overlay +
        '</div>' +
        '<div class="gallery-card-body">' +
        '<div class="gallery-card-kicker"><span class="gallery-card-category">' + label + '</span><span class="gallery-card-status">Demo real</span></div>' +
        '<h3>' + t.title + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="8 7 17 7 17 16"/></svg></h3>' +
        '<p>' + t.desc + '</p>' +
        '<div class="gallery-card-tags">' + t.tags.map(function (s) { return '<span>' + s + '</span>'; }).join("") + '</div>' +
        '</div>' +
        '</article>';
    }).join("");
  }

  function initGallery() {
    var grid = document.getElementById("galleryGrid");
    var empty = document.getElementById("galleryEmpty");
    var input = document.getElementById("searchInput");
    var clearBtn = document.getElementById("clearFilters");
    var moreBtn = document.getElementById("galleryMoreBtn");
    var showingAll = false;
    var activeFilter = "all";

    function render() {
      var q = (input ? input.value : "").toLowerCase().trim();
      var visible = 0;
      var totalVisible = 0;
      var cards = grid.querySelectorAll(".gallery-card");
      cards.forEach(function (card) {
        var id = card.dataset.galleryId;
        var t = D.templates.find(function (x) { return x.id === id; });
        if (!t) { card.style.display = "none"; return; }
        var matchFilter = activeFilter === "all" || t.category === activeFilter;
        var matchSearch = !q || t.title.toLowerCase().indexOf(q) !== -1 || t.tags.some(function (tag) { return tag.toLowerCase().indexOf(q) !== -1; });
        var match = matchFilter && matchSearch;
        card.classList.toggle("is-hidden", match && !showingAll && totalVisible > 5);
        card.style.display = match ? "" : "none";
        if (match) {
          totalVisible++;
          if (showingAll || totalVisible <= 6) visible++;
        }
      });
      var hasMore = !showingAll && totalVisible > 6;
      if (moreBtn) { moreBtn.style.display = hasMore ? "" : "none"; }
      if (empty) {
        empty.classList.toggle("is-visible", totalVisible === 0);
        empty.setAttribute("aria-hidden", totalVisible > 0);
      }
    }

    if (moreBtn) {
      moreBtn.addEventListener("click", function () {
        showingAll = true;
        render();
        moreBtn.style.display = "none";
      });
    }

    document.querySelectorAll("[data-filters] .gallery-filter").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll("[data-filters] .gallery-filter").forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        activeFilter = btn.dataset.filter;
        showingAll = false;
        render();
      });
    });

    if (input) input.addEventListener("input", function () { showingAll = false; render(); });
    if (clearBtn) clearBtn.addEventListener("click", function () {
      document.querySelectorAll("[data-filters] .gallery-filter").forEach(function (b) { b.classList.remove("is-active"); });
      var all = document.querySelector('[data-filters] .gallery-filter[data-filter="all"]');
      if (all) { all.classList.add("is-active"); activeFilter = "all"; }
      if (input) input.value = "";
      showingAll = false;
      render();
    });

    grid.addEventListener("click", function (e) {
      var card = e.target.closest(".gallery-card");
      if (!card) return;
      var url = card.dataset.url;
      if (url) {
        var waLink = e.target.closest(".gallery-card-cta-wa");
        if (waLink) return;
        var viewBtn = e.target.closest("[data-view-site]");
        if (viewBtn) { window.open(url, "_blank"); return; }
        window.open(url, "_blank");
        return;
      }
      var id = card.dataset.galleryId;
      var t = D.templates.find(function (x) { return x.id === id; });
      if (t && t.img) {
        window.open(t.img, "_blank");
      }
    });

    render();
  }

  function initGSAPGlobals() {
    if (window.gsap) {
      gsap.ticker.lagSmoothing(0);
      if (window.ScrollTrigger) {
        ScrollTrigger.config({ ignoreMobileResize: true });
      }
    }
  }

  function mountTestimonials() {
    var carousel = document.querySelector("[data-testi-carousel]");
    if (!carousel || !D.testimonials) return;
    var track = carousel.querySelector("[data-testi-track]");
    var dots = carousel.querySelector("[data-testi-dots]");
    if (!track) return;
    track.innerHTML = D.testimonials.map(function (t) {
      return '<div class="testi-slide"><div class="testi-stars">\u2605\u2605\u2605\u2605\u2605</div><p>\u201c' + t.text + '\u201d</p><cite><strong>' + t.name + '</strong><span>' + t.role + '</span></cite></div>';
    }).join("");
    var slides = track.querySelectorAll(".testi-slide");
    if (slides.length < 2) return;

    var arrows = document.createElement("div");
    arrows.className = "testi-arrows";
    arrows.innerHTML = '<button class="testi-arrow testi-arrow--prev" aria-label="Anterior testimonio"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg></button><button class="testi-arrow testi-arrow--next" aria-label="Siguiente testimonio"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg></button>';
    carousel.appendChild(arrows);
    var arrowPrev = arrows.querySelector(".testi-arrow--prev");
    var arrowNext = arrows.querySelector(".testi-arrow--next");

    slides.forEach(function (_, i) {
      var dot = document.createElement("button");
      dot.className = "testi-dot" + (i === 0 ? " is-active" : "");
      dot.setAttribute("aria-label", "Ir al testimonio " + (i + 1));
      dot.addEventListener("click", function () { goTo(i); resetAuto(); });
      dots.appendChild(dot);
    });

    var progressWrap = document.createElement("div");
    progressWrap.className = "testi-progress";
    progressWrap.innerHTML = '<div class="testi-progress-bar"></div>';
    carousel.appendChild(progressWrap);
    var progressBar = progressWrap.querySelector(".testi-progress-bar");

    var current = 0;
    var autoTimer = null;
    var progressTimer = null;
    var isPaused = false;
    var touchStartX = 0;
    var touchDiff = 0;

    function goTo(i) {
      if (i === current || i < 0 || i >= slides.length) return;
      if (reduced) {
        current = i;
        track.style.transform = "translateX(-" + (current * 100) + "%)";
        updateDots();
        return;
      }
      track.style.opacity = "0";
      setTimeout(function () {
        current = i;
        track.style.transform = "translateX(-" + (current * 100) + "%)";
        track.style.opacity = "1";
        updateDots();
      }, 250);
      resetProgress();
    }

    function goNext() { goTo((current + 1) % slides.length); resetAuto(); }
    function goPrev() { goTo((current - 1 + slides.length) % slides.length); resetAuto(); }

    function updateDots() {
      dots.querySelectorAll(".testi-dot").forEach(function (d, idx) { d.classList.toggle("is-active", idx === current); });
    }

    function startAuto() {
      if (reduced || isPaused) return;
      autoTimer = setInterval(function () { goNext(); }, 5000);
      startProgress();
    }

    function resetAuto() {
      if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
      if (progressTimer) { clearInterval(progressTimer); progressTimer = null; }
      startAuto();
    }

    var progressWidth = 100;
    var progressTick = 100 / (5000 / 50);

    function startProgress() {
      if (reduced || isPaused) return;
      progressWidth = 100;
      progressBar.style.width = "100%";
      progressTimer = setInterval(function () {
        if (isPaused) return;
        progressWidth = Math.max(0, progressWidth - progressTick);
        progressBar.style.width = progressWidth + "%";
      }, 50);
    }

    function resetProgress() {
      if (progressTimer) { clearInterval(progressTimer); progressTimer = null; }
      startProgress();
    }

    function pauseAuto() {
      isPaused = true;
      carousel.classList.add("is-paused");
      if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
      if (progressTimer) { clearInterval(progressTimer); progressTimer = null; }
    }

    function resumeAuto() {
      isPaused = false;
      carousel.classList.remove("is-paused");
      startAuto();
    }

    carousel.addEventListener("mouseenter", pauseAuto);
    carousel.addEventListener("mouseleave", resumeAuto);

    arrowPrev.addEventListener("click", goPrev);
    arrowNext.addEventListener("click", goNext);

    carousel.addEventListener("touchstart", function (e) {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    carousel.addEventListener("touchmove", function (e) {
      if (!touchStartX) return;
      touchDiff = e.changedTouches[0].screenX - touchStartX;
    }, { passive: true });

    carousel.addEventListener("touchend", function () {
      if (Math.abs(touchDiff) > 50) {
        if (touchDiff < 0) goNext(); else goPrev();
      }
      touchStartX = 0;
      touchDiff = 0;
    }, { passive: true });

    startAuto();
  }

  function mountPlans() {
    var grid = document.querySelector("[data-plans]");
    if (!grid || !D.plans) return;
    grid.innerHTML = D.plans.map(function (p) {
      var features = p.features.map(function (f) {
        return '<li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' + f + '</li>';
      }).join("");
      return '<div class="plan-card' + (p.popular ? ' plan-card--popular' : '') + '" data-reveal>' +
        (p.popular ? '<span class="plan-badge">M\u00e1s elegido</span>' : '') +
        '<div class="plan-header"><h3>' + p.name + '</h3><p>' + p.desc + '</p></div>' +
        '<div class="plan-price"><span class="plan-amount">' + p.price + '</span><span class="plan-period">/ \u00fanico</span></div>' +
        '<ul class="plan-features">' + features + '</ul>' +
        '<a href="https://wa.me/56984202452?text=' + encodeURIComponent('Hola! Quiero el plan ' + p.name) + '" target="_blank" rel="noopener" class="btn ' + (p.popular ? 'btn-primary' : 'btn-outline') + ' btn-full">Elegir Plan</a></div>';
    }).join("");
  }

  function mountClients() {
    var el = document.querySelector("[data-clients]");
    if (!el || !D.clients) return;
    var logos = D.clients.map(function (n) {
      return '<span class="client-logo">' + n + '</span>';
    }).join("");
    el.innerHTML = logos + logos;
  }

  function mountFaq() {
    var el = document.querySelector("[data-faq]");
    if (!el || !D.faq) return;
    el.innerHTML = D.faq.map(function (f) {
      return '<details class="faq-item"><summary class="faq-q">' + f.q + '</summary><div class="faq-a">' + f.a + '</div></details>';
    }).join("");
  }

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

  function initForm() {
    var form = document.getElementById("contactForm");
    if (!form) return;
    var wrap = form.closest(".contact-form-wrap");
    var btn = form.querySelector("button[type=submit]");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (btn.disabled) return;
      btn.disabled = true;
      btn.textContent = "Enviando...";
      var data = {
        name: form.querySelector('input[placeholder="Tu nombre"]').value.trim(),
        email: form.querySelector("input[aria-label=email]").value.trim(),
        phone: form.querySelector("input[aria-label=tel]").value.trim(),
        type: form.querySelector("select").value,
        message: form.querySelector("textarea").value.trim(),
      };
      fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      }).then(function (r) { return r.json(); }).then(function (res) {
        if (res.ok) {
          wrap.classList.add("form-submitted");
        } else {
          btn.disabled = false;
          btn.textContent = "Quiero mi página web";
          alert("Error: " + (res.error || "intenta de nuevo"));
        }
      }).catch(function () {
        btn.disabled = false;
        btn.textContent = "Quiero mi página web";
        alert("Error de conexión. Intenta de nuevo.");
      });
    });

    var emailInput = document.getElementById("emailInput");
    var suggestions = document.getElementById("emailSuggestions");
    if (emailInput && suggestions) {
      var domains = ["gmail.com","hotmail.com","outlook.com","yahoo.com","icloud.com","live.cl","ufromail.cl","mail.com"];
      emailInput.addEventListener("input", function () {
        var val = emailInput.value;
        var atPos = val.indexOf("@");
        if (atPos === -1 || atPos === val.length - 1) { suggestions.style.display = "none"; return; }
        var typed = val.slice(atPos + 1).toLowerCase();
        if (!typed) { suggestions.style.display = "none"; return; }
        var matches = domains.filter(function (d) { return d.indexOf(typed) === 0; });
        if (!matches.length) { suggestions.style.display = "none"; return; }
        suggestions.innerHTML = matches.map(function (d) { return "<li><span>@" + d + "</span></li>"; }).join("");
        suggestions.style.display = "block";
      });
      suggestions.addEventListener("click", function (e) {
        var li = e.target.closest("li");
        if (!li) return;
        var atPos = emailInput.value.indexOf("@");
        emailInput.value = emailInput.value.slice(0, atPos + 1) + li.textContent.replace("@", "");
        suggestions.style.display = "none";
        emailInput.focus();
      });
      document.addEventListener("click", function (e) {
        if (!emailInput.contains(e.target) && !suggestions.contains(e.target)) suggestions.style.display = "none";
      });
    }
  }

  function initPhoneEntry() {
    var wrap = document.querySelector("[data-phone-wrap]");
    if (!wrap) return;
    
    if (reduced) {
      wrap.style.opacity = "1";
      wrap.style.visibility = "visible";
      wrap.style.transform = "perspective(1000px) rotateY(-6deg) rotateX(3deg)";
      return;
    }
    
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
          
          // Start the interactive simulation cycle once phone becomes visible
          setTimeout(function() {
            runShowcaseCycle(0);
          }, 1000);
        }
      });
    }, { threshold: 0.1 });
    
    io.observe(wrap);
    init3DTilt(wrap);
  }

  function init3DTilt(wrap) {
    var mockup = wrap.querySelector(".phone-mockup");
    var badges = wrap.querySelectorAll("[data-badge]");
    if (!mockup) return;
    
    var _rect = null;
    function getRect() {
      if (!_rect) _rect = wrap.getBoundingClientRect();
      return _rect;
    }
    function onResize() { _rect = null; }
    window.addEventListener("resize", onResize, { passive: true });
    
    wrap.addEventListener("mousemove", function (e) {
      var rect = getRect();
      var mx = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
      var my = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
      
      gsap.to(mockup, {
        rotateY: mx * 10,
        rotateX: -my * 8,
        transformPerspective: 1000,
        duration: 0.4,
        ease: "power2.out",
        force3D: true
      });
      
      badges.forEach(function (badge, idx) {
        var speed = (idx + 1) * 5;
        var zDepth = 30 + idx * 20;
        gsap.to(badge, {
          x: mx * speed,
          y: my * (speed * 0.7),
          z: zDepth,
          rotateY: mx * 3,
          rotateX: -my * 2,
          transformPerspective: 1000,
          duration: 0.5,
          ease: "power2.out",
          force3D: true
        });
      });
    }, { passive: true });
    
    wrap.addEventListener("mouseleave", function () {
      gsap.to(mockup, {
        rotateY: -6,
        rotateX: 3,
        duration: 0.8,
        ease: "power2.out",
        force3D: true
      });
      
      badges.forEach(function (badge) {
        gsap.to(badge, {
          x: 0, y: 0, z: 0,
          rotateY: 0, rotateX: 0,
          duration: 0.8,
          ease: "power2.out",
          force3D: true
        });
      });
    }, { passive: true });
  }

  function runShowcaseCycle(slideIdx) {
    var wrap = document.querySelector("[data-phone-wrap]");
    if (!wrap) return;
    var track = wrap.querySelector("[data-process-track]");
    var dots = wrap.querySelectorAll(".phone-app-dot");
    var toast = wrap.querySelector("[data-laptop-toast]");
    var confetti = wrap.querySelector("[data-phone-confetti-container]");
    if (!track || !track.children.length) return;

    var total = track.children.length;
    var index = ((slideIdx % total) + total) % total;

    if (wrap._phoneCycleTimer) {
      clearTimeout(wrap._phoneCycleTimer);
    }

    gsap.to(track, {
      xPercent: -100 * index,
      duration: 0.72,
      ease: "power2.inOut",
      force3D: true
    });

    Array.prototype.forEach.call(track.children, function (slide, i) {
      slide.classList.toggle("is-active", i === index);
    });

    dots.forEach(function (dot, i) {
      dot.classList.toggle("is-active", i === index);
    });

    if (toast) {
      toast.classList.toggle("is-open", index === total - 1);
    }

    if (confetti && index === total - 1) {
      var confettiInterval = setInterval(function () {
        createConfettiParticle(confetti);
      }, 90);

      setTimeout(function () {
        clearInterval(confettiInterval);
        if (toast) toast.classList.remove("is-open");
      }, 1500);
    }

    wrap._phoneCycleTimer = setTimeout(function () {
      runShowcaseCycle(index + 1);
    }, index === total - 1 ? 2600 : 2200);
  }

  function createConfettiParticle(parent) {
    var p = document.createElement("span");
    p.className = "phone-confetti";
    var colors = ["#059669", "#34d399", "#10b981", "#6ee7b7", "#a7f3d0"];
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.left = (Math.random() * 88 + 6) + "%";
    p.style.top = "-4%";
    p.style.transform = "scale(" + (Math.random() * 0.7 + 0.35) + ")";
    parent.appendChild(p);

    gsap.to(p, {
      y: 280,
      x: (Math.random() * 40 - 20),
      rotation: Math.random() * 360,
      duration: Math.random() * 1.4 + 1.2,
      ease: "power1.out",
      force3D: true,
      onComplete: function () {
        p.remove();
      }
    });
  }

  function initProcessChain() {
    var grid = document.querySelector('[data-process-chain]');
    if (!grid || reduced) return;
    var cards = grid.querySelectorAll(':scope > *');
    if (cards.length < 2) return;
    gsap.set(cards, { opacity: 0, y: 22, scale: 0.96, transformOrigin: "center center" });
    function play() {
      gsap.to(cards, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.62,
        ease: "power3.out",
        force3D: true,
        stagger: 0.12
      });
    }
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            io.unobserve(entry.target);
            play();
          }
        });
      }, { rootMargin: "0px 0px -18% 0px", threshold: 0.01 });
      io.observe(grid);
    } else {
      play();
    }
  }

  function initTheme() {
    var html = document.documentElement;

    function syncThemeButtons() {
      var isLight = html.classList.contains("light");
      document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
        var label = isLight ? "Claro" : "Oscuro";
        var next = isLight ? "oscuro" : "claro";
        btn.setAttribute("aria-pressed", isLight ? "true" : "false");
        btn.setAttribute("aria-label", "Cambiar a modo " + next);
        var text = btn.querySelector(".theme-toggle-text");
        if (text) text.textContent = label;
      });
    }

    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var isLight = html.classList.toggle("light");
        localStorage.setItem("theme", isLight ? "light" : "dark");
        syncThemeButtons();
      });
    });

    syncThemeButtons();
  }

  function initRotatingHeadline() {
    var wrap = document.querySelector(".rh-words");
    if (!wrap || reduced) return;
    var words = [].slice.call(wrap.querySelectorAll(".rh-word"));
    if (words.length < 2) return;

    var maxW = 0, maxH = 0;
    words.forEach(function (w) {
      w.style.opacity = "1";
      w.style.position = "static";
      w.style.width = "auto";
      var r = w.getBoundingClientRect();
      if (r.width > maxW) maxW = r.width;
      if (r.height > maxH) maxH = r.height;
      w.style.opacity = "";
      w.style.position = "";
      w.style.width = "";
    });
    if (maxW > 0) wrap.style.minWidth = maxW + "px";
    if (maxH > 0) wrap.style.minHeight = maxH + "px";

    var current = 0, timer = null;
    function tick() {
      words.forEach(function (w) { w.classList.remove("is-active", "is-leaving"); });
      words[current].classList.add("is-leaving");
      current = (current + 1) % words.length;
      words[current].classList.add("is-active");
      timer = setTimeout(tick, 2200);
    }
    timer = setTimeout(tick, 4000);
  }

  function boot() {
    safe(initTheme, "theme");
    safe(initNav, "nav");
    safe(initGSAPGlobals, "gsapGlobals");
    safe(initHamburger, "hamburger");
    safe(initSmoothAnchors, "anchors");
    safe(initScrollProgress, "scrollProgress");
    safe(initForm, "form");
    safe(mountTestimonials, "mountTestimonials");
    safe(mountPlans, "mountPlans");
    safe(mountClients, "mountClients");
    safe(mountFaq, "mountFaq");
    safe(initReveals, "reveals");
    safe(initRotatingHeadline, "rotatingHeadline");
    defer(function () {
      safe(initCursor, "cursor");
      safe(mountGallery, "mountGallery");
      safe(initGallery, "gallery");
      safe(initPhoneEntry, "phoneEntry");
      setTimeout(function () { safe(initProcessChain, "processChain"); }, 240);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();

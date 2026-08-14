/* =====================================================================
   MAIN.JS — shared site behaviour (nav, footer, theme, reveal, FAQ,
   WhatsApp FAB, scroll progress, back-to-top, toasts, loader)
   ===================================================================== */

(function () {
  var S = window.SITE;
  if (!S) return;

  /* ---------- Page loader ---------- */
  function initLoader() {
    var wrap = document.getElementById("loader");
    if (!wrap) return;
    window.addEventListener("load", function () {
      setTimeout(function () { wrap.classList.add("done"); }, 450);
    });
    setTimeout(function () { wrap.classList.add("done"); }, 2600);
  }

  /* ---------- Announcement bar ---------- */
  function initAnnounce() {
    var bar = document.getElementById("announce");
    if (!bar) return;
    var text = document.getElementById("announce-text");
    if (text) text.textContent = S.brand.announcement;
    var close = document.getElementById("announce-close");
    if (close) close.addEventListener("click", function () { bar.style.display = "none"; });
  }

  /* ---------- Icons helper ---------- */
  function iconEl(name, size) {
    return '<span class="ic">' + window.icon(name, size || 20) + '</span>';
  }

  /* ---------- Navbar ---------- */
  function initNav() {
    var nav = document.getElementById("nav-links");
    var mobileNav = document.getElementById("mobile-links");
    var page = document.body.getAttribute("data-page") || "";
    var html = S.nav.map(function (n) {
      var active = n.url.replace(".html", "") === page ? " class=\"active\"" : "";
      return '<a href="' + n.url + '"' + active + '>' + n.label + '</a>';
    }).join("");
    if (nav) nav.innerHTML = html;
    if (mobileNav) mobileNav.innerHTML = S.nav.map(function (n) {
      var active = n.url.replace(".html", "") === page ? " class=\"active\"" : "";
      return '<a href="' + n.url + '"' + active + '>' + n.label + window.icon("arrowRight", 18) + '</a>';
    }).join("");

    var toggle = document.getElementById("nav-toggle");
    var mobile = document.getElementById("mobile-menu");
    var closeBtn = document.getElementById("mobile-close");
    var overlay = document.getElementById("menu-overlay");

    if (toggle && mobile) {
      function openMenu() { mobile.classList.add("open"); if (overlay) overlay.classList.add("show"); toggle.setAttribute("aria-expanded", "true"); document.body.style.overflow = "hidden"; }
      function closeMenu() { mobile.classList.remove("open"); if (overlay) overlay.classList.remove("show"); toggle.setAttribute("aria-expanded", "false"); document.body.style.overflow = ""; }
      toggle.addEventListener("click", openMenu);
      if (closeBtn) closeBtn.addEventListener("click", closeMenu);
      if (overlay) overlay.addEventListener("click", closeMenu);
      mobile.addEventListener("click", function (e) {
        if (e.target.closest("a")) closeMenu();
      });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });
    }

    var navbar = document.getElementById("navbar");
    if (!navbar) return;
    window.addEventListener("scroll", function () {
      if (window.scrollY > 10) navbar.classList.add("scrolled");
      else navbar.classList.remove("scrolled");
    }, { passive: true });
  }

  /* ---------- Theme toggle ---------- */
  function initTheme() {
    var btn = document.getElementById("theme-toggle");
    var saved = localStorage.getItem("ab-theme");
    if (saved === "dark") document.documentElement.setAttribute("data-theme", "dark");
    else if (saved === "light") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", "dark");
    if (!btn) return;
    function render() {
      var dark = document.documentElement.getAttribute("data-theme") === "dark";
      btn.innerHTML = iconEl(dark ? "sun" : "moon", 20);
      btn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    }
    render();
    btn.addEventListener("click", function () {
      var dark = document.documentElement.getAttribute("data-theme") === "dark";
      if (dark) { document.documentElement.removeAttribute("data-theme"); localStorage.setItem("ab-theme", "light"); }
      else { document.documentElement.setAttribute("data-theme", "dark"); localStorage.setItem("ab-theme", "dark"); }
      render();
    });
  }

  /* ---------- Scroll progress ---------- */
  function initProgress() {
    var bar = document.getElementById("scroll-progress");
    if (!bar) return;
    window.addEventListener("scroll", function () {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      var p = max > 0 ? (h.scrollTop / max) * 100 : 0;
      bar.style.width = p + "%";
    }, { passive: true });
  }

  /* ---------- Back to top ---------- */
  function initBackTop() {
    var btn = document.getElementById("back-top");
    if (!btn) return;
    window.addEventListener("scroll", function () {
      btn.classList.toggle("show", window.scrollY > 500);
    }, { passive: true });
    btn.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  }

  /* ---------- Floating WhatsApp ---------- */
  function initFab() {
    var fab = document.getElementById("fab-wa");
    if (!fab) return;
    fab.href = window.WA.link("Hello AB Creative, I am interested in your website services. I would like to discuss my requirements.");
    fab.setAttribute("aria-label", "Chat on WhatsApp");
  }

  /* ---------- Scroll reveal ---------- */
  function initReveal() {
    var els = document.querySelectorAll(".reveal, .hero-anim");
    if (!("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (el) { io.observe(el); });
    window.appReveal = function (host) {
      if (!host) return;
      var children = host.querySelectorAll(".reveal");
      if (!("IntersectionObserver" in window)) { children.forEach(function (c) { c.classList.add("in"); }); return; }
      children.forEach(function (el) { io.observe(el); });
    };
  }

  /* ---------- FAQ accordion ---------- */
  function initFaq() {
    var items = document.querySelectorAll(".faq-item");
    items.forEach(function (item) {
      var q = item.querySelector(".faq-q");
      if (!q) return;
      q.setAttribute("aria-expanded", "false");
      q.addEventListener("click", function () {
        var isOpen = item.classList.contains("open");
        items.forEach(function (i) {
          i.classList.remove("open");
          var a = i.querySelector(".faq-a");
          if (a) a.style.maxHeight = null;
          var b = i.querySelector(".faq-q");
          if (b) b.setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          item.classList.add("open");
          var ans = item.querySelector(".faq-a");
          if (ans) ans.style.maxHeight = ans.scrollHeight + "px";
          q.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  /* ---------- Toast ---------- */
  function toast(message, type) {
    var wrap = document.getElementById("toast-wrap");
    if (!wrap) return;
    var t = document.createElement("div");
    t.className = "toast" + (type === "error" ? " error" : "");
    t.innerHTML = iconEl(type === "error" ? "info" : "check", 20) + "<span>" + message + "</span>";
    wrap.appendChild(t);
    setTimeout(function () { t.style.opacity = "0"; t.style.transition = "opacity .4s"; setTimeout(function () { t.remove(); }, 400); }, 3600);
  }
  window.appToast = toast;

  /* ---------- Copy to clipboard ---------- */
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { toast("Link copied to clipboard"); });
    }
    return Promise.reject(new Error("clipboard unavailable"));
  }
  window.appCopy = copyText;

  /* ---------- Share links ---------- */
  function shareLinks(url, text) {
    var encoded = encodeURIComponent(text);
    return {
      wa: "https://wa.me/" + S.contact.whatsapp + "?text=" + encodeURIComponent(text + "\n" + url),
      fb: "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(url),
      tg: "https://t.me/share/url?url=" + encodeURIComponent(url) + "&text=" + encoded
    };
  }
  window.appShare = shareLinks;

  /* ---------- Footer ---------- */
  function initFooter() {
    var year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();

    var quick = document.getElementById("footer-quick");
    if (quick) quick.innerHTML = S.footer.quickLinks.map(function (l) {
      return '<li><a href="' + l.url + '">' + l.label + '</a></li>';
    }).join("");

    var services = document.getElementById("footer-services");
    if (services) services.innerHTML = S.footer.serviceLinks.map(function (l) {
      return '<li><a href="' + l.url + '">' + l.label + '</a></li>';
    }).join("");

    var brandName = document.querySelectorAll("[data-brand-name]");
    brandName.forEach(function (el) { el.textContent = S.brand.name; });
    var taglines = document.querySelectorAll("[data-brand-tagline]");
    taglines.forEach(function (el) { el.textContent = S.brand.tagline; });

    document.querySelectorAll("[data-phone]").forEach(function (el) {
      el.href = "tel:" + S.contact.phone;
      if (el.classList.contains("link-text")) el.textContent = S.contact.phoneDisplay;
    });
    document.querySelectorAll("[data-email]").forEach(function (el) {
      el.href = "mailto:" + S.contact.email;
      if (el.classList.contains("link-text")) el.textContent = S.contact.email;
      if (el.classList.contains("icon-btn")) el.innerHTML = window.icon("mail", 20);
    });
    document.querySelectorAll("[data-wa]").forEach(function (el) {
      el.href = window.WA.link("Hello AB Creative, I am interested in your website services.");
      if (el.classList.contains("icon-btn")) el.innerHTML = window.icon("whatsapp", 20);
      if (el.classList.contains("link-text")) el.textContent = S.contact.whatsappDisplay;
    });
    document.querySelectorAll("[data-linkedin]").forEach(function (el) {
      el.href = S.contact.linkedin;
      if (el.classList.contains("icon-btn")) el.innerHTML = window.icon("linkedin", 20);
      if (el.classList.contains("link-text")) el.textContent = S.contact.linkedinDisplay;
    });
    document.querySelectorAll("[data-github]").forEach(function (el) {
      el.href = S.contact.github;
      if (el.classList.contains("icon-btn")) el.innerHTML = window.icon("github", 20);
      if (el.classList.contains("link-text")) el.textContent = S.contact.githubDisplay;
    });
    document.querySelectorAll("[data-location]").forEach(function (el) { el.textContent = S.brand.location; });

    document.title = S.brand.title;
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", S.brand.description);
  }

  /* ---------- Hero particles ---------- */
  function initParticles() {
    document.querySelectorAll(".particles").forEach(function (host) {
      var count = host.dataset.particles ? parseInt(host.dataset.particles, 10) : 22;
      for (var i = 0; i < count; i++) {
        var dot = document.createElement("i");
        var size = 3 + Math.random() * 5;
        var colors = ["#00AEEF", "#FF7A00", "#FFB000", "#ffffff"];
        dot.style.cssText = "width:" + size + "px;height:" + size + "px;left:" + Math.random() * 100 + "%;" +
          "background:" + colors[Math.floor(Math.random() * colors.length)] + ";" +
          "opacity:.55;animation-duration:" + (9 + Math.random() * 14) + "s;animation-delay:" + (-Math.random() * 14) + "s;";
        host.appendChild(dot);
      }
    });
  }

  /* ---------- Cursor glow ---------- */
  function initCursorGlow() {
    var glow = document.querySelector(".cursor-glow");
    if (!glow || !window.matchMedia("(pointer: fine)").matches) return;
    var hero = glow.closest(".hero");
    if (!hero) return;
    hero.addEventListener("mousemove", function (e) {
      var r = hero.getBoundingClientRect();
      glow.style.left = (e.clientX - r.left) + "px";
      glow.style.top = (e.clientY - r.top) + "px";
    });
  }

  /* ---------- Counters ---------- */
  function initCounters() {
    var counters = document.querySelectorAll("[data-count]");
    if (!counters.length) return;
    function run(el) {
      var target = parseFloat(el.dataset.count);
      var suffix = el.dataset.suffix || "";
      var duration = 1400, start = null;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / duration, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        var val = Math.round(target * eased);
        el.textContent = val.toLocaleString("en-IN") + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if (!("IntersectionObserver" in window)) { counters.forEach(run); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { run(en.target); io.unobserve(en.target); }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) run(el);
      else io.observe(el);
    });
  }

  /* ---------- Shared section renderers ---------- */
  function renderStats(containerId) {
    var host = document.getElementById(containerId);
    if (!host) return;
    host.innerHTML = S.stats.map(function (s) {
      return '<div class="hero-stat"><b data-count="' + s.value + '" data-suffix="' + s.suffix + '">0' + s.suffix + '</b><span>' + s.label + '</span></div>';
    }).join("");
    initCounters();
  }

  function renderSteps(containerId, max) {
    var host = document.getElementById(containerId);
    if (!host) return;
    var list = max ? S.processSteps.slice(0, max) : S.processSteps;
    host.innerHTML = list.map(function (s, i) {
      return '<div class="card step-card reveal reveal-delay-' + (i % 4) + '">' +
        '<div class="step-num">' + (i + 1) + '</div>' +
        '<h3>' + s.title + '</h3>' +
        '<p>' + s.detail + '</p>' +
      '</div>';
    }).join("");
    window.appReveal && window.appReveal(host);
  }

  function renderProcessTimeline(containerId) {
    var host = document.getElementById(containerId);
    if (!host) return;
    host.innerHTML = S.processSteps.map(function (s, i) {
      return '<div class="process-step" data-n="' + (i + 1) + '">' +
        '<div class="card">' +
          '<h3>' + window.icon(i % 2 ? "sparkles" : "arrowRight", 20) + s.title + '</h3>' +
          '<p>' + s.detail + '</p>' +
        '</div>' +
      '</div>';
    }).join("");
    window.appReveal && window.appReveal(host);
  }

  function renderWhyChoose(containerId) {
    var host = document.getElementById(containerId);
    if (!host) return;
    host.innerHTML = S.whyChooseUs.map(function (w, i) {
      return '<div class="card why-card reveal reveal-delay-' + (i % 4) + '">' +
        '<div class="trust-icon">' + window.icon(w.icon, 26) + '</div>' +
        '<h3>' + w.title + '</h3>' +
        '<p>' + w.text + '</p>' +
      '</div>';
    }).join("");
    window.appReveal && window.appReveal(host);
  }

  function renderFaq(containerId, max) {
    var host = document.getElementById(containerId);
    if (!host) return;
    var list = max ? S.faq.slice(0, max) : S.faq;
    host.innerHTML = list.map(function (f, i) {
      return '<div class="faq-item reveal reveal-delay-' + (i % 4) + '">' +
        '<button class="faq-q" aria-expanded="false" id="faq-q-' + i + '">' + f.q +
          '<span class="faq-icon">' + window.icon("plus", 14) + '</span>' +
        '</button>' +
        '<div class="faq-a" role="region" aria-labelledby="faq-q-' + i + '">' +
          '<div class="faq-a-inner">' + f.a + '</div>' +
        '</div>' +
      '</div>';
    }).join("");
    window.appReveal && window.appReveal(host);
    initFaq();
  }

  function renderTechMarquee(containerId) {
    var host = document.getElementById(containerId);
    if (!host) return;
    var names = [];
    S.techGroups.forEach(function (g) {
      g.items.forEach(function (t) { names.push(t.name); });
    });
    var doubled = names.concat(names);
    host.innerHTML = '<div class="marquee-track">' + doubled.map(function (n) {
      return '<span class="marquee-item">' + window.icon("sparkles", 20) + n + '</span>';
    }).join("") + '</div>';
  }

  function renderTechGroups(containerId) {
    var host = document.getElementById(containerId);
    if (!host) return;
    host.innerHTML = S.techGroups.map(function (g, gi) {
      return '<div class="tech-group reveal reveal-delay-' + (gi % 4) + '">' +
        '<h3>' + window.icon(g.icon, 20) + g.name + '</h3>' +
        '<div class="tech-tags">' + g.items.map(function (t) {
          return '<span class="tech-tag">' + window.icon(t.icon, 16) + t.name + '</span>';
        }).join("") + '</div>' +
      '</div>';
    }).join("");
    window.appReveal && window.appReveal(host);
  }

  function renderReviews(containerId) {
    var host = document.getElementById(containerId);
    if (!host) return;
    var colors = ["linear-gradient(135deg,#00AEEF,#38bdf8)", "linear-gradient(135deg,#FF7A00,#FFB000)", "linear-gradient(135deg,#0f2a4a,#00AEEF)"];
    host.innerHTML = S.reviews.map(function (r, i) {
      var stars = "";
      for (var s = 0; s < 5; s++) stars += '<svg viewBox="0 0 24 24" fill="' + (s < r.rating ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="1.6"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
      var initials = r.name.split(/\s+/).map(function (w) { return w[0]; }).slice(0, 2).join("").toUpperCase() || "U";
      var meta = r.date ? r.service + " · " + r.date : r.service;
      return '<article class="card review-card' + (r.placeholder ? " review-placeholder" : "") + ' reveal reveal-delay-' + (i % 3) + '">' +
        '<div class="review-stars">' + stars + '</div>' +
        '<p>"' + r.text + '"</p>' +
        '<div class="review-author">' +
          '<div class="review-avatar" style="background:' + colors[i % colors.length] + '">' + initials + '</div>' +
          '<div><b>' + r.name + '</b><span>' + meta + '</span></div>' +
        '</div>' +
      '</article>';
    }).join("");
    window.appReveal && window.appReveal(host);
  }

  function renderServiceFiltersAndGrid(containerId, limit) {
    var host = document.getElementById(containerId);
    if (!host) return;
    var list = limit ? S.services.slice(0, limit) : S.services;
    host.innerHTML = list.map(function (svc) {
      var feats = svc.features.slice(0, 3).map(function (f) {
        return '<li>' + window.icon("check", 15) + '<span>' + f + '</span></li>';
      }).join("");
      var price = svc.price != null
        ? '<div class="service-price"><small>Starting From</small>' + (S.currency || "₹") + Number(svc.price).toLocaleString("en-IN") + '</div>'
        : '<div class="service-price"><small>Custom</small>On Request</div>';
      return '<article class="card service-card reveal" id="' + svc.id + '">' +
        '<div class="service-top">' +
          '<div class="service-emoji" style="background:linear-gradient(135deg,' + svc.theme.from + ',' + svc.theme.to + ');color:#fff">' + svc.emoji + '</div>' +
          '<span class="chip">' + svc.category + '</span>' +
          '<h3>' + svc.name + '</h3>' +
        '</div>' +
        '<div class="service-body">' +
          '<p>' + svc.tagline + '</p>' +
          '<ul class="service-feats">' + feats + '</ul>' +
          '<div class="service-meta">' + price +
            '<span class="service-deliv">' + window.icon("clock", 15) + ' Delivery: ' + svc.delivery + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="service-actions">' +
          '<button class="btn btn-ghost" onclick="window.Services.viewDemo(\'' + svc.id + '\')">' + window.icon("eye", 16) + '<span>View Demo</span></button>' +
          '<button class="btn btn-primary" onclick="window.Services.order(\'' + svc.id + '\')">' + window.icon("arrowRight", 16) + '<span title="' + svc.cta + '">' + svc.cta + '</span></button>' +
        '</div>' +
      '</article>';
    }).join("");
    window.appReveal && window.appReveal(host);
  }

  /* ---------- Init ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    initLoader();
    initAnnounce();
    initNav();
    initTheme();
    initProgress();
    initBackTop();
    initFab();
    initReveal();
    initFaq();
    initFooter();
    initParticles();
    initCursorGlow();
    initCounters();
    renderStats("hero-stats");
    renderStats("stats-grid");
    renderSteps("steps-grid");
    renderProcessTimeline("process-timeline");
    renderWhyChoose("why-grid");
    renderFaq("faq-list");
    renderFaq("faq-list-home", 6);
    renderTechMarquee("tech-marquee");
    renderTechGroups("tech-groups");
    renderReviews("reviews-grid");
    renderServiceFiltersAndGrid("featured-services", 6);
  });
})();

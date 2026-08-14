/* =====================================================================
   SERVICES.JS — renders the 11 service products, category filters,
   additional web services and the "View Demo" product modal.
   ===================================================================== */

(function () {
  var S = window.SITE;
  if (!S) return;

  var CURRENCY = S.currency || "₹";

  function money(n) { return CURRENCY + Number(n).toLocaleString("en-IN"); }

  function svg(name) { return window.icon(name, 15); }

  /* ---------- service card ---------- */
  function serviceCard(svc) {
    var feats = svc.features.slice(0, 4).map(function (f) { return "<li>" + svg("check") + "<span>" + f + "</span></li>"; }).join("");
    var price = svc.price != null
      ? '<div class="service-price"><small>Starting From</small>' + money(svc.price) + '</div>'
      : '<div class="service-price"><small>Custom</small>On Request</div>';
    return '<article class="card service-card reveal" data-category="' + svc.category + '" id="' + svc.id + '">' +
      '<div class="service-top">' +
        '<div class="service-emoji" style="background:linear-gradient(135deg,' + svc.theme.from + ',' + svc.theme.to + ');color:#fff">' + svc.emoji + '</div>' +
        '<span class="chip">' + svc.category + '</span>' +
        '<h3>' + svc.name + '</h3>' +
      '</div>' +
      '<div class="service-body">' +
        '<p>' + svc.tagline + '</p>' +
        '<ul class="service-feats">' + feats + '</ul>' +
        '<div class="service-meta">' + price +
          '<span class="service-deliv">' + svg("clock") + ' Delivery: ' + svc.delivery + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="service-actions">' +
        '<button class="btn btn-ghost" onclick="window.Services.viewDemo(\'' + svc.id + '\')" aria-label="View demo of ' + svc.name + '">' + svg("eye") + '<span>View Demo</span></button>' +
        '<button class="btn btn-primary" onclick="window.Services.order(\'' + svc.id + '\')" aria-label="Get ' + svc.name + '">' + svg("arrowRight") + '<span title="' + svc.cta + '">' + svc.cta + '</span></button>' +
      '</div>' +
    '</article>';
  }

  /* ---------- other service card ---------- */
  function otherCard(s, i) {
    var feats = s.features.map(function (f) { return "<li>" + f + "</li>"; }).join("");
    return '<div class="card other-card reveal reveal-delay-' + (i % 4) + '">' +
      '<h3>' + svg("sparkles") + s.name + '</h3>' +
      '<p>' + s.description + '</p>' +
      '<ul>' + feats + '</ul>' +
      '<a class="btn btn-ghost btn-sm" href="contact.html?type=' + encodeURIComponent(s.name) + '">' + svg("send") + 'Get a Quote</a>' +
    '</div>';
  }

  /* ---------- price list rows ---------- */
  function priceRows() {
    return S.services.map(function (s) {
      var pr = s.price != null ? money(s.price) : "On Request";
      return '<div class="svc-price-row reveal">' +
        '<div class="nm"><span>' + s.emoji + '</span>' + s.name + '<span class="deliv">· ' + s.delivery + '</span></div>' +
        '<div class="pr">' + pr + '</div>' +
      '</div>';
    }).join("");
  }

  /* ---------- render into containers ---------- */
  function renderServices(containerId, filter) {
    var host = document.getElementById(containerId);
    if (!host) return;
    var list = filter ? S.services.filter(function (s) { return s.category === filter; }) : S.services;
    host.innerHTML = list.map(serviceCard).join("");
    window.appReveal && window.appReveal(host);
  }

  function renderOther() {
    var host = document.getElementById("other-services-grid");
    if (!host) return;
    host.innerHTML = S.otherServices.map(otherCard).join("");
    window.appReveal && window.appReveal(host);
  }

  function renderPriceRows() {
    var host = document.getElementById("svc-price-list");
    if (!host) return;
    host.innerHTML = priceRows();
    window.appReveal && window.appReveal(host);
  }

  /* ---------- filters ---------- */
  function initFilters(containerId) {
    var host = document.getElementById(containerId);
    var wrap = document.getElementById(containerId + "-filters");
    if (!host || !wrap) return;
    var cats = ["All"].concat(S.services.map(function (s) { return s.category; }).filter(function (v, i, a) { return a.indexOf(v) === i; }));
    wrap.innerHTML = cats.map(function (c) {
      return '<button class="filter-btn' + (c === "All" ? " active" : "") + '" data-filter="' + c + '" aria-pressed="' + (c === "All") + '">' + c + '</button>';
    }).join("");
    wrap.addEventListener("click", function (e) {
      var btn = e.target.closest(".filter-btn");
      if (!btn) return;
      wrap.querySelectorAll(".filter-btn").forEach(function (b) { b.classList.remove("active"); b.setAttribute("aria-pressed", "false"); });
      btn.classList.add("active"); btn.setAttribute("aria-pressed", "true");
      var f = btn.dataset.filter;
      var cards = host.querySelectorAll(".service-card");
      cards.forEach(function (c) {
        var show = f === "All" || c.dataset.category === f;
        c.style.display = show ? "" : "none";
      });
    });
  }

  /* ---------- demo modal ---------- */
  var modalBackdrop = null;
  function openModal() {
    if (!modalBackdrop) {
      modalBackdrop = document.createElement("div");
      modalBackdrop.className = "modal-backdrop";
      modalBackdrop.id = "demo-modal";
      modalBackdrop.setAttribute("role", "dialog");
      modalBackdrop.setAttribute("aria-modal", "true");
      modalBackdrop.addEventListener("click", function (e) {
        if (e.target === modalBackdrop) closeModal();
      });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });
      document.body.appendChild(modalBackdrop);
    }
    return modalBackdrop;
  }

  function closeModal() {
    if (modalBackdrop) modalBackdrop.classList.remove("open");
    document.body.style.overflow = "";
  }

  function buildDemoModal(svc) {
    var base = document.getElementById("demo-modal");
    var feats = svc.features.map(function (f) { return "<li>" + svg("check") + "<span>" + f + "</span></li>"; }).join("");
    var options = ["Custom colors & fonts", "Your own photos & content", "Background music", "Custom text & messages", "Your own domain", "Hosting add-on"].map(function (o) {
      return '<div class="meta-box"><b>' + svg("check") + '</b><span>' + o + '</span></div>';
    }).join("");
    var pageUrl = typeof location !== "undefined" ? location.origin + location.pathname : "";
    var share = window.appShare ? window.appShare(pageUrl, "Check out the " + svc.name + " website service — " + svc.tagline) : {};
    var priceBlock = svc.price != null
      ? '<div class="meta-box"><b>' + money(svc.price) + '</b><span>Starting from</span></div>'
      : '<div class="meta-box"><b>On Request</b><span>Custom quote</span></div>';
    var previewStyle = "background:linear-gradient(135deg," + svc.theme.from + "," + svc.theme.to + ")";

    base.innerHTML =
      '<div class="modal">' +
        '<button class="modal-close" onclick="window.Services.closeDemo()" aria-label="Close demo">' + window.icon("close", 18) + '</button>' +
        '<div class="modal-hero" style="' + previewStyle + '">' +
          '<span class="chip">' + svc.category + ' · Demo Preview</span>' +
          '<h2 class="mt-2">' + svc.emoji + ' ' + svc.name + '</h2>' +
          '<p class="mt-1" style="color:rgba(255,255,255,.9);max-width:600px">' + svc.description + '</p>' +
        '</div>' +
        '<div class="modal-body">' +
          '<h3>Features</h3>' +
          '<ul class="service-feats" style="grid-template-columns:1fr 1fr">' + feats + '</ul>' +
          '<h3>Pricing & Delivery</h3>' +
          '<div class="grid-2">' + priceBlock +
            '<div class="meta-box"><b>' + svc.delivery + '</b><span>Estimated delivery</span></div>' +
          '</div>' +
          '<h3>Customization Options</h3>' +
          '<div class="grid-2">' + options + '</div>' +
          '<h3>Share This Service</h3>' +
          '<div class="share-row">' +
            '<a class="share-btn share-wa" target="_blank" rel="noopener" href="' + (share.wa || "#") + '">' + window.icon("whatsapp", 16) + 'WhatsApp</a>' +
            '<a class="share-btn share-fb" target="_blank" rel="noopener" href="' + (share.fb || "#") + '">' + window.icon("facebook", 16) + 'Facebook</a>' +
            '<a class="share-btn share-tg" target="_blank" rel="noopener" href="' + (share.tg || "#") + '">' + window.icon("telegram", 16) + 'Telegram</a>' +
            '<button class="share-btn share-copy" onclick="window.Services.copyServiceLink()">' + window.icon("copy", 16) + 'Copy Link</button>' +
          '</div>' +
          '<div class="btn-row mt-4" style="display:flex;gap:12px;flex-wrap:wrap">' +
            '<a class="btn btn-primary" href="order.html?service=' + svc.id + '">' + svg("arrowRight") + svc.cta + '</a>' +
            '<a class="btn btn-wa" target="_blank" rel="noopener" href="' + window.WA.link(window.WA.serviceMessage(svc.name)) + '">' + window.icon("whatsapp", 18) + 'Talk on WhatsApp</a>' +
          '</div>' +
        '</div>' +
      '</div>';
    modalBackdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function copyServiceLink() {
    var url = location.origin + location.pathname;
    window.appCopy(url);
  }

  /* ---------- public API ---------- */
  window.Services = {
    viewDemo: function (id) {
      var svc = S.services.find(function (s) { return s.id === id; });
      if (!svc) return;
      openModal();
      buildDemoModal(svc);
    },
    closeDemo: closeModal,
    order: function (id) {
      var svc = S.services.find(function (s) { return s.id === id; });
      window.location.href = "order.html?service=" + (svc ? svc.id : "custom");
    },
    renderServices: renderServices,
    renderOther: renderOther,
    renderPriceRows: renderPriceRows,
    initFilters: initFilters,
    copyServiceLink: copyServiceLink
  };

  document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById("services-grid")) renderServices("services-grid");
    if (document.getElementById("other-services-grid")) renderOther();
    if (document.getElementById("svc-price-list")) renderPriceRows();
    if (document.getElementById("services-grid") && document.getElementById("services-grid-filters")) initFilters("services-grid");
    var target = new URLSearchParams(location.search).get("service");
    if (target) {
      var svc = S.services.find(function (s) { return s.id === target; });
      if (svc) setTimeout(function () {
        var el = document.getElementById(svc.id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        el && el.classList.add("card-flash");
      }, 500);
    }
  });
})();

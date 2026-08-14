/* =====================================================================
   PORTFOLIO.JS — demo grid with category filters and themed
   placeholder previews (swap in real images via config later).
   ===================================================================== */

(function () {
  var S = window.SITE;
  if (!S) return;

  function svcFor(serviceId) {
    return S.services.find(function (s) { return s.id === serviceId; });
  }

  /* Theme placeholder "preview" — replaced automatically when a real
     image path is set on the portfolio item in config.js */
  function placeholder(item) {
    var svc = svcFor(item.service);
    var from = svc ? svc.theme.from : "#00AEEF";
    var to = svc ? svc.theme.to : "#FF7A00";
    var emoji = svc ? svc.emoji : "🖥️";
    return '<div class="ph" style="background:linear-gradient(135deg,' + from + ',' + to + ')">' +
      '<div class="ph-inner"><span class="ph-emoji">' + emoji + '</span><span class="ph-text">' + item.name + '</span></div>' +
    '</div>';
  }

  function preview(item) {
    if (item.image) return '<img src="' + item.image + '" alt="' + item.name + ' preview" loading="lazy">';
    return placeholder(item);
  }

  function card(item) {
    return '<article class="card portfolio-card reveal" data-category="' + item.category + '">' +
      '<a class="portfolio-preview" href="#" data-demo="' + item.id + '" onclick="return window.Portfolio.openDemo(\'' + item.id + '\')" aria-label="View demo of ' + item.name + '">' +
        preview(item) +
        '<div class="portfolio-overlay"><span class="btn btn-primary btn-sm">' + window.icon("eye", 16) + ' View Demo</span></div>' +
      '</a>' +
      '<div class="portfolio-body">' +
        '<span class="chip">' + item.category + '</span>' +
        '<h3>' + item.name + '</h3>' +
        '<p>' + item.description + '</p>' +
        '<div class="portfolio-links">' +
          '<button class="btn btn-primary" onclick="window.Portfolio.openDemo(\'' + item.id + '\')">' + window.icon("eye", 16) + ' View Demo</button>' +
          '<a class="btn btn-ghost" href="contact.html?type=' + encodeURIComponent(item.name + " (similar website)") + '">' + window.icon("sparkles", 16) + ' Request Similar</a>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function render(filter) {
    var host = document.getElementById("portfolio-grid");
    if (!host) return;
    var list = filter && filter !== "All"
      ? S.portfolio.filter(function (p) { return p.category === filter; })
      : S.portfolio;
    host.innerHTML = list.map(card).join("");
    window.appReveal && window.appReveal(host);
  }

  function initFilters() {
    var wrap = document.getElementById("portfolio-filters");
    var host = document.getElementById("portfolio-grid");
    if (!wrap || !host) return;
    wrap.innerHTML = S.portfolioCategories.map(function (c, i) {
      return '<button class="filter-btn' + (c === "All" ? " active" : "") + '" data-filter="' + c + '" aria-pressed="' + (c === "All") + '">' + c + '</button>';
    }).join("");
    wrap.addEventListener("click", function (e) {
      var btn = e.target.closest(".filter-btn");
      if (!btn) return;
      wrap.querySelectorAll(".filter-btn").forEach(function (b) { b.classList.remove("active"); b.setAttribute("aria-pressed", "false"); });
      btn.classList.add("active"); btn.setAttribute("aria-pressed", "true");
      render(btn.dataset.filter);
    });
  }

  function openDemo(id) {
    var item = S.portfolio.find(function (p) { return p.id === id; });
    if (!item) return false;
    var svc = svcFor(item.service);
    if (svc && window.Services && window.Services.viewDemo) {
      window.Services.viewDemo(svc.id);
      return false;
    }
    return false;
  }

  window.Portfolio = { render: render, initFilters: initFilters, openDemo: openDemo };

  document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById("portfolio-grid")) render("All");
    if (document.getElementById("portfolio-filters")) initFilters();
  });
})();

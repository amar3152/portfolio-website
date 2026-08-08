/* =====================================================================
   PRICING.JS — renders the three pricing plans from config.js
   ===================================================================== */

(function () {
  var S = window.SITE;
  if (!S) return;

  var CURRENCY = S.currency || "₹";
  function money(n) { return CURRENCY + Number(n).toLocaleString("en-IN"); }

  function planCard(plan) {
    var feats = plan.features.map(function (f) {
      return '<li>' + window.icon("check", 18) + '<span>' + f + '</span></li>';
    }).join("");
    var tag = plan.tag ? '<div class="price-popular-tag">' + plan.tag + '</div>' : "";
    var cls = plan.popular ? " price-card popular" : " price-card";
    var btn = plan.popular
      ? '<a class="btn btn-primary btn-block" href="order.html?package=' + encodeURIComponent(plan.name) + '">' + window.icon("arrowRight", 18) + 'Order ' + plan.name + '</a>'
      : '<a class="btn btn-ghost btn-block" href="order.html?package=' + encodeURIComponent(plan.name) + '">Choose ' + plan.name + '</a>';
    return '<div class="card' + cls + '">' + tag +
      '<h3>' + plan.name + '</h3>' +
      '<p class="desc">' + plan.description + '</p>' +
      '<div class="price-amount"><b>' + money(plan.price) + '</b><span>starting</span></div>' +
      '<div class="price-note">One-time project price</div>' +
      '<ul class="price-feats">' + feats + '</ul>' +
      btn +
    '</div>';
  }

  function render(containerId) {
    var host = document.getElementById(containerId);
    if (!host) return;
    host.innerHTML = S.pricingPlans.map(planCard).join("");
    window.appReveal && window.appReveal(host);
  }

  window.Pricing = { render: render, money: money, plans: function () { return S.pricingPlans; } };

  document.addEventListener("DOMContentLoaded", function () {
    var containers = document.querySelectorAll("[data-pricing-plans]");
    containers.forEach(function (c) { render(c.id || c.getAttribute("data-pricing-plans")); });
  });
})();

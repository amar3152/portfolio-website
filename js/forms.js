/* =====================================================================
   FORMS.JS — validation, order flow, confirmation screen, quote form,
   review submission, contact form. All submissions push to WhatsApp.
   ===================================================================== */

(function () {
  var S = window.SITE;

  function emailValid(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
  function phoneValid(v) { return /^[+]?[\d\s-]{10,15}$/.test(String(v).trim()); }
  function required(v) { return String(v || "").trim().length > 0; }

  function fieldValue(el) { return el ? el.value.trim() : ""; }
  function optionText(el) { return el && el.options && el.selectedIndex > -1 ? el.options[el.selectedIndex].text : ""; }

  function setInvalid(el, bad) {
    var field = el.closest(".field");
    if (bad) { el.classList.add("invalid"); field.classList.add("invalid"); el.setAttribute("aria-invalid", "true"); }
    else { el.classList.remove("invalid"); field.classList.remove("invalid"); el.removeAttribute("aria-invalid"); }
  }

  /* Validate a form: returns { ok, data }. Rules keyed by [name]. */
  function validate(form, rules) {
    var data = {};
    var ok = true;
    var firstBad = null;
    rules.forEach(function (r) {
      var el = form.querySelector('[name="' + r.name + '"]');
      var val = r.type === "select" ? optionText(el) : fieldValue(el);
      data[r.name] = val;
      var bad = false;
      if (r.required && !required(val)) bad = true;
      if (!bad && val && r.email && !emailValid(val)) bad = true;
      if (!bad && val && r.phone && !phoneValid(val)) bad = true;
      if (r.min && String(val).length > 0 && String(val).length < r.min) bad = true;
      setInvalid(el, bad);
      if (bad) { ok = false; firstBad = firstBad || el; }
    });
    if (firstBad) firstBad.focus();
    return { ok: ok, data: data };
  }

  /* ---------- ORDER FORM ---------- */
  function initOrderForm() {
    var form = document.getElementById("order-form");
    if (!form) return;

    var svcSel = form.querySelector('[name="service"]');
    var pkgSel = form.querySelector('[name="package"]');
    if (svcSel) {
      svcSel.innerHTML = ["Select service"]
        .concat(S.services.map(function (s) { return s.name; }))
        .concat(S.otherServices.map(function (s) { return s.name; }))
        .concat(["Custom / Other"])
        .filter(function (o, i, a) { return a.indexOf(o) === i; })
        .map(function (o) { return '<option value="' + o + '">' + o + '</option>'; }).join("");
    }
    if (pkgSel) {
      pkgSel.innerHTML = ["Select package"].concat(S.pricingPlans.map(function (p) { return p.name; })).concat(["Custom / Not sure"]).map(function (o) { return '<option value="' + o + '">' + o + '</option>'; }).join("");
    }

    var params = new URLSearchParams(location.search);
    var svcParam = params.get("service");
    var pkgParam = params.get("package");
    if (svcParam && svcSel) {
      var match = S.services.find(function (s) { return s.id === svcParam; });
      if (match) {
        svcSel.value = match.name;
        svcSel.dispatchEvent(new Event("change", { bubbles: true }));
      }
    }
    if (pkgParam && pkgSel) {
      var pm = S.pricingPlans.find(function (p) { return p.name.toLowerCase() === pkgParam.toLowerCase(); });
      if (pm) pkgSel.value = pm.name;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var res = validate(form, [
        { name: "name", required: true, min: 2 },
        { name: "email", required: true, email: true },
        { name: "phone", required: true, phone: true },
        { name: "whatsapp", phone: true },
        { name: "service", required: true, type: "select" },
        { name: "package", required: true, type: "select" },
        { name: "requirements" },
        { name: "theme" },
        { name: "pages" },
        { name: "domain", type: "select" },
        { name: "hosting", type: "select" },
        { name: "maintenance", type: "select" },
        { name: "budget", type: "select" },
        { name: "message" }
      ]);
      if (!res.ok) { window.appToast && window.appToast("Please fix the highlighted fields.", "error"); return; }
      var wa = window.WA.orderMessage(res.data);
      showConfirmation(form, wa, res.data.service);
    });

    form.querySelectorAll("input, select, textarea").forEach(function (el) {
      el.addEventListener("input", function () { setInvalid(el, false); });
    });
  }

  function showConfirmation(form, waMsg, serviceName) {
    var wrap = document.getElementById("order-confirm");
    if (!wrap) return;
    var waLink = window.WA.link(waMsg);
    var serviceLine = serviceName ? " — <strong>" + serviceName + "</strong>" : "";
    wrap.classList.remove("hidden");
    form.classList.add("hidden");
    var continueWa = wrap.querySelector("[data-confirm-wa]");
    if (continueWa) continueWa.href = waLink;
    var summary = wrap.querySelector("[data-confirm-summary]");
    if (summary) {
      var base = 'Your project request for a';
      summary.innerHTML = serviceName
        ? base + ' <strong>' + serviceName + '</strong> website has been received.'
        : base + ' website has been received.';
    }
    wrap.scrollIntoView({ behavior: "smooth", block: "center" });
    window.appToast && window.appToast("Project request received!");
  }

  /* ---------- CUSTOM QUOTE FORM ---------- */
  function initQuoteForm() {
    var form = document.getElementById("quote-form");
    if (!form) return;
    var typeSel = form.querySelector('[name="type"]');
    if (typeSel) {
      typeSel.innerHTML = ["Select website type"].concat(S.websiteTypes).map(function (o) { return '<option value="' + o + '">' + o + '</option>'; }).join("");
    }
    var budgetSel = form.querySelector('[name="budget"]');
    if (budgetSel) {
      budgetSel.innerHTML = ["Select budget"].concat(S.budgets).map(function (o) { return '<option value="' + o + '">' + o + '</option>'; }).join("");
    }

    var params = new URLSearchParams(location.search);
    var typeParam = params.get("type");
    if (typeParam && typeSel) {
      var found = false;
      for (var i = 0; i < typeSel.options.length; i++) {
        if (typeSel.options[i].value.toLowerCase().indexOf(typeParam.toLowerCase()) > -1) { typeSel.selectedIndex = i; found = true; break; }
      }
      if (!found) { typeSel.selectedIndex = typeSel.options.length - 1; }
      var custom = form.querySelector('[name="message"]');
      if (custom && !custom.value) custom.value = typeParam;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var res = validate(form, [
        { name: "name", required: true, min: 2 },
        { name: "email", required: true, email: true },
        { name: "phone", required: true, phone: true },
        { name: "type", required: true, type: "select" },
        { name: "budget", type: "select" },
        { name: "features" },
        { name: "date" },
        { name: "message" }
      ]);
      if (!res.ok) { window.appToast && window.appToast("Please fix the highlighted fields.", "error"); return; }
      var wa = window.WA.inquiryMessage(res.data);
      window.open(window.WA.link(wa), "_blank");
      window.appToast && window.appToast("Opening WhatsApp with your quote details…");
    });
  }

  /* ---------- CONTACT FORM ---------- */
  function initContactForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var res = validate(form, [
        { name: "name", required: true, min: 2 },
        { name: "email", required: true, email: true },
        { name: "phone", phone: true },
        { name: "subject" },
        { name: "message", required: true, min: 10 }
      ]);
      if (!res.ok) { window.appToast && window.appToast("Please fix the highlighted fields.", "error"); return; }
      var lines = ["Hello AB Creative,"];
      lines.push("Name: " + res.data.name);
      if (res.data.email) lines.push("Email: " + res.data.email);
      if (res.data.phone) lines.push("Phone: " + res.data.phone);
      if (res.data.subject) lines.push("Subject: " + res.data.subject);
      lines.push("Message: " + res.data.message);
      window.open(window.WA.link(lines.join("\n")), "_blank");
      window.appToast && window.appToast("Opening WhatsApp to send your message…");
    });
  }

  /* ---------- REVIEW SUBMISSION ---------- */
  function initReviewForm() {
    var form = document.getElementById("review-form");
    if (!form) return;
    var svcSel = form.querySelector('[name="review-service"]');
    if (svcSel) {
      svcSel.innerHTML = ["Select service purchased"].concat(S.services.map(function (s) { return s.name; })).map(function (o) { return '<option value="' + o + '">' + o + '</option>'; }).join("");
    }
    var ratingInputs = form.querySelectorAll('[name="rating"]');
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var rating = 0;
      ratingInputs.forEach(function (r) { if (r.checked) rating = parseInt(r.value, 10); });
      var res = validate(form, [
        { name: "name", required: true, min: 2 },
        { name: "review-service", required: true, type: "select" },
        { name: "text", required: true, min: 10 }
      ]);
      if (rating < 1) { window.appToast && window.appToast("Please select a star rating.", "error"); return; }
      if (!res.ok) { window.appToast && window.appToast("Please fix the highlighted fields.", "error"); return; }

      var lines = ["Hello AB Creative, I would like to submit a review."];
      lines.push("Name: " + res.data.name);
      lines.push("Service: " + res.data["review-service"]);
      lines.push("Rating: " + rating + "/5");
      lines.push("Review: " + res.data.text);
      window.open(window.WA.link(lines.join("\n")), "_blank");
      window.appToast && window.appToast("Thank you! Opening WhatsApp to send your review.");

      var host = document.getElementById("reviews-grid");
      if (host) {
        var card = document.createElement("article");
        card.className = "card review-card";
        card.innerHTML = '<div class="review-stars">' + starsHtml(rating) + '</div>' +
          '<p>"' + res.data.text + '"</p>' +
          '<div class="review-author"><div class="review-avatar" style="background:linear-gradient(135deg,#00AEEF,#FF7A00)">' + initials(res.data.name) + '</div>' +
          '<div><b>' + res.data.name + '</b><span>' + res.data["review-service"] + ' · ' + new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) + '</span></div></div>';
        host.prepend(card);
        form.reset();
      }
    });
  }

  function starsHtml(rating) {
    var html = "";
    for (var i = 1; i <= 5; i++) {
      html += '<svg viewBox="0 0 24 24" fill="' + (i <= rating ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="1.6"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
    }
    return html;
  }

  function initials(name) {
    var parts = String(name).trim().split(/\s+/);
    return (parts[0][0] + (parts[1] ? parts[1][0] : "")).toUpperCase() || "U";
  }

  /* ---------- CONTACT PAGE type prefill ---------- */
  function initContactPageType() {
    var typeSel = document.getElementById("quote-type");
    if (!typeSel) return;
    var params = new URLSearchParams(location.search);
    var typeParam = params.get("type");
    if (!typeParam) return;
    for (var i = 0; i < typeSel.options.length; i++) {
      if (typeSel.options[i].value.toLowerCase().indexOf(typeParam.toLowerCase()) > -1) { typeSel.selectedIndex = i; break; }
    }
    var msg = document.getElementById("quote-msg");
    if (msg && !msg.value) msg.value = "I'm interested in: " + typeParam;
  }

  document.addEventListener("DOMContentLoaded", function () {
    initOrderForm();
    initQuoteForm();
    initContactForm();
    initReviewForm();
    initContactPageType();
  });
})();

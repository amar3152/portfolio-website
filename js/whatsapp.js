/* =====================================================================
   WHATSAPP.JS — WhatsApp link builders (used everywhere)
   ===================================================================== */

window.WA = (function () {
  var number = window.SITE.contact.whatsapp;

  function link(message) {
    return "https://wa.me/" + number + "?text=" + encodeURIComponent(message);
  }

  function serviceMessage(serviceName) {
    return "Hello AB Creative, I am interested in your " + serviceName + " website service. I would like to discuss my requirements.";
  }

  function orderMessage(form) {
    var parts = [];
    parts.push("Hello AB Creative, I would like to place an order for a new website.");
    if (form.name) parts.push("Name: " + form.name);
    if (form.email) parts.push("Email: " + form.email);
    if (form.phone) parts.push("Phone: " + form.phone);
    if (form.service) parts.push("Service: " + form.service);
    if (form.package) parts.push("Package: " + form.package);
    if (form.pages) parts.push("Pages: " + form.pages);
    if (form.theme) parts.push("Preferred theme: " + form.theme);
    if (form.domain) parts.push("Need domain: " + form.domain);
    if (form.hosting) parts.push("Need hosting: " + form.hosting);
    if (form.maintenance) parts.push("Need maintenance: " + form.maintenance);
    if (form.budget) parts.push("Budget: " + form.budget);
    if (form.requirements) parts.push("Requirements: " + form.requirements);
    if (form.message) parts.push("Message: " + form.message);
    return parts.join("\n");
  }

  function inquiryMessage(form) {
    var parts = [];
    parts.push("Hello AB Creative, I would like a custom quote for a website.");
    if (form.name) parts.push("Name: " + form.name);
    if (form.email) parts.push("Email: " + form.email);
    if (form.phone) parts.push("Phone: " + form.phone);
    if (form.type) parts.push("Website type: " + form.type);
    if (form.budget) parts.push("Budget: " + form.budget);
    if (form.features) parts.push("Required features: " + form.features);
    if (form.date) parts.push("Preferred delivery date: " + form.date);
    if (form.message) parts.push("Message: " + form.message);
    return parts.join("\n");
  }

  return { link: link, serviceMessage: serviceMessage, orderMessage: orderMessage, inquiryMessage: inquiryMessage, number: number };
})();

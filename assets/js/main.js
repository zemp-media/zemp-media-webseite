// Zemp Media – kleine Helfer: Mobile-Menü, aktiver Menüpunkt, Kontaktformular, Jahreszahl.
(function () {
  "use strict";

  // Jahreszahl im Footer
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Mobile-Menü
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Aktiven Menüpunkt beim Scrollen hervorheben (nur Startseite)
  var links = Array.prototype.slice.call(document.querySelectorAll('.main-nav a[href^="#"]'));
  var sections = links
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);
  if (sections.length && "IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { observer.observe(s); });
  }

  // Kontaktformular (Web3Forms)
  var form = document.getElementById("contact-form");
  if (!form) return;
  var status = form.querySelector(".form-status");
  var button = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }

    var key = form.querySelector('input[name="access_key"]').value;
    if (!key || key.indexOf("DEIN_") === 0) {
      status.textContent = "Formular ist noch nicht eingerichtet (Web3Forms-Schlüssel fehlt). Bitte schreib direkt an info@zemp-media.ch.";
      status.className = "form-status is-error";
      return;
    }

    button.disabled = true;
    button.textContent = "Wird gesendet …";
    status.textContent = "";
    status.className = "form-status";

    fetch(form.action, {
      method: "POST",
      headers: { "Accept": "application/json" },
      body: new FormData(form)
    })
      .then(function (r) { return r.json().catch(function () { return { success: r.ok }; }); })
      .then(function (data) {
        if (data && data.success) {
          form.reset();
          status.textContent = "Danke für deine Nachricht! Ich melde mich so schnell wie möglich bei dir.";
          status.className = "form-status is-success";
        } else {
          throw new Error((data && data.message) || "Fehler");
        }
      })
      .catch(function () {
        status.textContent = "Leider hat das nicht geklappt. Bitte versuch es nochmals oder schreib direkt an info@zemp-media.ch.";
        status.className = "form-status is-error";
      })
      .finally(function () {
        button.disabled = false;
        button.textContent = "Senden";
      });
  });
})();

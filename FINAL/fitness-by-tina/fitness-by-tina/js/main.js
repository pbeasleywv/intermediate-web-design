/* Fitness by Tina - site scripts */
(function () {
  "use strict";

  // Current year in footer
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Back-to-top button
  var toTop = document.getElementById("backToTop");
  if (toTop) {
    window.addEventListener("scroll", function () {
      toTop.classList.toggle("show", window.scrollY > 500);
    }, { passive: true });
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0 });
      var main = document.getElementById("main");
      if (main) { main.setAttribute("tabindex", "-1"); main.focus({ preventScroll: true }); }
    });
  }

  // Scroll reveal (skipped automatically for reduced motion via CSS)
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  // Quote carousel pause / play (accessibility: user can stop motion)
  var carouselEl = document.getElementById("quoteCarousel");
  var toggleBtn = document.getElementById("carouselToggle");
  if (carouselEl && toggleBtn && window.bootstrap) {
    var carousel = bootstrap.Carousel.getOrCreateInstance(carouselEl);
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var setPaused = function (paused) {
      toggleBtn.setAttribute("aria-pressed", paused ? "true" : "false");
      toggleBtn.querySelector("i").className = paused ? "bi bi-play-fill" : "bi bi-pause-fill";
      toggleBtn.querySelector("span").textContent = paused ? "Play quotes" : "Pause quotes";
      if (paused) { carousel.pause(); } else { carousel.cycle(); }
    };
    toggleBtn.addEventListener("click", function () {
      setPaused(toggleBtn.getAttribute("aria-pressed") !== "true");
    });
    if (reduce) setPaused(true);
  }

  // Contact form: Bootstrap validation, then copy message and open Messenger
  var form = document.getElementById("contactForm");
  if (form) {
    var params = new URLSearchParams(window.location.search);
    var preset = params.get("program");
    var select = document.getElementById("program");
    if (preset && select && select.querySelector('option[value="' + preset + '"]')) {
      select.value = preset;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        var firstInvalid = form.querySelector(":invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }
      form.classList.add("was-validated");

      var programText = select.options[select.selectedIndex].text;
      var lines = [
        "Hi Tina! My name is " + form.name.value.trim() + ".",
        "I'm interested in: " + programText + ".",
        form.message.value.trim(),
        "Email: " + form.email.value.trim()
      ];
      if (form.phone.value.trim()) lines.push("Phone: " + form.phone.value.trim());
      var text = lines.join("\n");

      var toastBody = document.getElementById("toastBody");
      var showToast = function (msg) {
        if (toastBody) toastBody.textContent = msg;
        var toastEl = document.getElementById("sentToast");
        if (toastEl && window.bootstrap) bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 8000 }).show();
      };

      var openMessenger = function () {
        window.open("https://m.me/FitnessbyTina", "_blank", "noopener");
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          showToast("Thanks, " + form.name.value.trim() + "! Your message is copied. Paste it into Messenger to send it to Tina.");
          openMessenger();
        }).catch(function () {
          showToast("Messenger is opening. Please type or paste your message to Tina there.");
          openMessenger();
        });
      } else {
        showToast("Messenger is opening. Please type or paste your message to Tina there.");
        openMessenger();
      }
    });
  }
})();

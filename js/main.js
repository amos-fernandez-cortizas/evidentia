// Evidentia - client-side interactivity.
// Everything runs in the browser: no backend, no credentials, no data stored.

document.addEventListener("DOMContentLoaded", function () {
  // --- Mobile navigation toggle -------------------------------------------
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 760) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // --- FAQ accordion --------------------------------------------------------
  document.querySelectorAll(".faq-question").forEach(function (button) {
    button.addEventListener("click", function () {
      var answer = button.closest(".faq-item").querySelector(".faq-answer");
      var expanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!expanded));
      answer.hidden = expanded;
    });
  });

  // --- Blog category filter -------------------------------------------------
  var filterButtons = document.querySelectorAll(".filter-button");
  var posts = document.querySelectorAll(".post");
  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var filter = button.dataset.filter;
      filterButtons.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === button));
      });
      posts.forEach(function (post) {
        post.hidden = filter !== "all" && post.dataset.category !== filter;
      });
    });
  });

  // --- Pricing calculator ---------------------------------------------------
  var calculator = document.getElementById("price-calculator");
  if (calculator) {
    calculator.addEventListener("submit", function (event) {
      event.preventDefault();
      var domains = Number(document.getElementById("domains").value);
      var result = document.getElementById("calculator-result");
      if (!Number.isInteger(domains) || domains < 1) {
        result.textContent = "Please enter a whole number of domains (1 or more).";
        return;
      }
      var plan, price;
      if (domains <= 5) { plan = "Starter"; price = 49; }
      else if (domains <= 25) { plan = "Growth"; price = 119; }
      else if (domains <= 100) { plan = "Scale"; price = 249; }
      else {
        result.textContent = "For more than 100 domains, contact us for a custom plan.";
        return;
      }
      result.textContent = "For " + domains + " domain(s) we recommend " + plan +
        " at " + price + " euros/month.";
    });
  }

  // --- Contact form validation (front-end only) -----------------------------
  var form = document.getElementById("contact-form");
  if (form) {
    if (!document.getElementById("error-name") ||
        !document.getElementById("error-email") ||
        !document.getElementById("error-message") ||
        !document.getElementById("consent")) {
      return;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var feedback = document.getElementById("form-feedback");
      var valid = true;

      function check(fieldId, errorId, isValid, message) {
        document.getElementById(errorId).textContent = isValid ? "" : message;
        if (!isValid) valid = false;
      }

      var name = document.getElementById("name").value.trim();
      var email = document.getElementById("email").value.trim();
      var message = document.getElementById("message").value.trim();
      var consent = document.getElementById("consent").checked;

      check("name", "error-name", name.length >= 2,
        "Please enter your full name.");
      check("email", "error-email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
        "Please enter a valid email address.");
      check("message", "error-message", message.length >= 10,
        "Please write a message of at least 10 characters.");
      check("consent", "error-consent", consent,
        "Please tick the box so we can contact you.");

      if (valid) {
        feedback.textContent = "Thank you, " + name + ". Your enquiry looks good. " +
          "(Demo form: nothing was sent or stored.)";
        form.reset();
      } else {
        feedback.textContent = "Please fix the highlighted fields and try again.";
      }
    });
  }
});

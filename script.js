/* Mirpur Plumber Service — lightweight interaction layer
   No dependencies, no external libraries. */

(function () {
  "use strict";

  /* ---------- Scroll-reveal for cards & sections ---------- */
  var revealTargets = document.querySelectorAll(
    ".service-card, .pricing-card, .why-card, .review-card, .gallery-item, .faq-item, .section-head"
  );

  revealTargets.forEach(function (el) {
    el.classList.add("reveal");
  });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealTargets.forEach(function (el) {
      io.observe(el);
    });
  } else {
    // Fallback: no IntersectionObserver support, just show everything
    revealTargets.forEach(function (el) {
      el.classList.add("in-view");
    });
  }

  /* ---------- FAQ: keep only one answer open at a time ---------- */
  var faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (item.open) {
        faqItems.forEach(function (other) {
          if (other !== item) other.removeAttribute("open");
        });
      }
    });
  });

  /* ---------- Smooth-scroll offset for sticky header on hash links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      var id = link.getAttribute("href");
      if (!id || id === "#") return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var headerOffset = 84;
      var top =
        target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
      window.scrollTo({ top: top, behavior: "smooth" });
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
  });
})();

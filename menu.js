(function () {
  "use strict";
  function init() {
    var button = document.querySelector(".menu-toggle");
    var menu = document.getElementById("mobile-nav");
    var header = document.querySelector(".topbar");

    if (button && menu && header) {
      var desktop = window.matchMedia("(min-width: 900px)");
      function setOpen(open) {
        button.setAttribute("aria-expanded", open ? "true" : "false");
        menu.hidden = !open;
      }
      button.addEventListener("click", function () {
        setOpen(button.getAttribute("aria-expanded") !== "true");
      });
      menu.addEventListener("click", function (e) {
        if (e.target.closest("a")) setOpen(false);
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && !menu.hidden) {
          setOpen(false);
          button.focus();
        }
      });
      document.addEventListener("click", function (e) {
        if (!menu.hidden && !header.contains(e.target)) setOpen(false);
      });
      header.addEventListener("focusout", function (e) {
        if (!menu.hidden && e.relatedTarget && !header.contains(e.relatedTarget)) setOpen(false);
      });
      function onResize() { if (desktop.matches) setOpen(false); }
      if (desktop.addEventListener) desktop.addEventListener("change", onResize);
      else if (desktop.addListener) desktop.addListener(onResize);
      window.addEventListener("pageshow", function (e) { if (e.persisted) setOpen(false); });
    }

    /* Keep fixed controls from covering disclaimer text while scrolling. */
    var disclaimers = Array.prototype.slice.call(
      document.querySelectorAll(".notice, .notice-statute, .notice-attorney, .footer-disclaimer, .hero-note")
    );
    var disclaimerText = /no somos abogados|no soy abogada|no es un despacho de abogados|not an attorney|not attorneys|not a law firm/i;
    Array.prototype.forEach.call(document.querySelectorAll("body p, body li, label.consent, .faq-item h3"), function (e) {
      if (disclaimerText.test(e.textContent)) disclaimers.push(e);
    });
    var pending = false;
    function overlaps(a, b) {
      return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
    }
    function update() {
      pending = false;
      var controls = [document.querySelector(".sticky-cta"), document.querySelector(".prc-launcher")];
      controls.forEach(function (control) {
        if (!control) return;
        var rect = control.getBoundingClientRect();
        var covered = rect.width > 0 && rect.height > 0 && disclaimers.some(function (d) {
          var r = d.getBoundingClientRect();
          return r.width > 0 && r.height > 0 && overlaps(rect, r);
        });
        if (control.classList.contains("prc-launcher")) {
          control.classList.toggle("prc-avoid-disclaimer", covered);
        } else {
          control.classList.toggle("sticky-avoid-disclaimer", covered);
        }
      });
    }
    function schedule() {
      if (!pending) { pending = true; window.requestAnimationFrame(update); }
    }
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("load", schedule);
    window.addEventListener("pageshow", schedule);
    if (window.ResizeObserver) new ResizeObserver(schedule).observe(document.body);
    update();
    window.addEventListener("DOMContentLoaded", schedule);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

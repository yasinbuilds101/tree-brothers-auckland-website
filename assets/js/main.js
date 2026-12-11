/* Tree Brothers — main.js
   Minimal vanilla JS: menu, header state, reveals, the service index
   photo swap, the hero crossfade pause, the mailto form, the mobile bar.
   Everything works without JS; this layer only enhances. */
(function () {
  "use strict";

  /* ---------- header state ---------- */
  var header = document.querySelector(".header");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- mobile menu sheet ---------- */
  var menu = document.getElementById("menu");
  var openBtn = document.getElementById("menu-open");
  var closeBtn = document.getElementById("menu-close");
  function openMenu() {
    if (!menu) return;
    menu.hidden = false;
    requestAnimationFrame(function () { menu.classList.remove("is-closing"); });
    if (closeBtn) closeBtn.focus();
    document.body.style.overflow = "hidden";
  }
  function closeMenu() {
    if (!menu) return;
    menu.classList.add("is-closing");
    document.body.style.overflow = "";
    setTimeout(function () { menu.hidden = true; }, 240);
  }
  if (openBtn) openBtn.addEventListener("click", openMenu);
  if (closeBtn) closeBtn.addEventListener("click", closeMenu);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu && !menu.hidden) closeMenu();
  });

  /* ---------- scroll reveals (once) ---------- */
  var revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.1 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- hero crossfade: pause when tab hidden ---------- */
  var heroDisc = document.getElementById("hero-disc");
  if (heroDisc) {
    document.addEventListener("visibilitychange", function () {
      heroDisc.classList.toggle("is-paused", document.hidden);
    });
  }

  /* ---------- moving picture: stop under reduced motion ---------- */
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  var clips = document.querySelectorAll("video[autoplay]");
  function syncClips() {
    clips.forEach(function (v) {
      if (calm.matches) { v.removeAttribute("autoplay"); v.pause(); v.load(); }
      else { v.play().catch(function () {}); }
    });
  }
  if (clips.length) {
    syncClips();
    calm.addEventListener && calm.addEventListener("change", syncClips);
    document.addEventListener("visibilitychange", function () {
      clips.forEach(function (v) { if (document.hidden) v.pause(); else if (!calm.matches) v.play().catch(function () {}); });
    });
  }

  /* ---------- service index: hover/focus swaps the photo ---------- */
  var rows = document.querySelectorAll(".svc__row");
  var photos = document.querySelectorAll("[data-svc-photo]");
  function activate(key) {
    photos.forEach(function (d) {
      d.classList.toggle("is-on", d.getAttribute("data-svc-photo") === key);
    });
  }
  rows.forEach(function (row) {
    var key = row.getAttribute("data-svc");
    row.addEventListener("mouseenter", function () { activate(key); });
    row.addEventListener("focusin", function () { activate(key); });
  });

  /* ---------- FAQ: one open at a time ---------- */
  var faqItems = document.querySelectorAll(".faq__item");
  faqItems.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (item.open) faqItems.forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });

  /* ---------- contact form: builds a real mailto enquiry ---------- */
  var form = document.getElementById("quote-form");
  if (form) {
    /* preselect the service when arriving via ?service=… */
    try {
      var wanted = new URLSearchParams(window.location.search).get("service");
      var select = form.querySelector("select");
      var map = {
        trees: "Tree Brothers", hedges: "Tree Brothers", green: "Tree Brothers",
        plans: "Tree Brothers and Hushh Gardening", nature: "Tree Brothers",
        hushh: "Hushh Gardening"
      };
      if (wanted && map[wanted] && select) select.value = map[wanted];
    } catch (err) { /* older browsers: skip preselect */ }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = function (id) { var el = form.querySelector("#" + id); return el ? el.value.trim() : ""; };
      var subject = "Tree work enquiry — " + v("f-service");
      var lines = [
        "Name: " + v("f-name"),
        "Email: " + v("f-email"),
        "Mobile: " + v("f-mobile"),
        "Address: " + v("f-address"),
        "Team needed: " + v("f-service"),
        "",
        "The job:",
        v("f-message") || "(no details given)"
      ];
      var href = "mailto:admin@treebrothers.co.nz"
        + "?subject=" + encodeURIComponent(subject)
        + "&body=" + encodeURIComponent(lines.join("\n"));
      window.location.href = href;
      var note = form.querySelector(".coupon__note");
      if (note) {
        note.textContent = "Opening your email app with your enquiry ready to send — or call 0800 873 3276 and we'll take the details now.";
      }
    });
  }
})();

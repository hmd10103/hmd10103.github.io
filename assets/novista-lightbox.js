/* NOVISTA in-page image viewer (lightbox).
   Clicking a content image (prompts, wallpapers, AI tools, shortcuts,
   app covers) opens it enlarged inside the same page instead of
   navigating to a separate image page. Wallpaper download buttons
   keep their original behaviour. */
(function () {
  "use strict";
  if (window.__novistaLightbox) return;
  window.__novistaLightbox = true;

  var SELECTOR = ".prompt-media img, .show-media img, .app-media img";

  var css = [
    ".prompt-media img,.show-media img,.app-media img{cursor:zoom-in}",
    ".nv-lb{position:fixed;inset:0;z-index:9999;display:none;align-items:center;justify-content:center;",
    "background:rgba(5,6,18,.92);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);padding:18px}",
    ".nv-lb.open{display:flex}",
    ".nv-lb figure{margin:0;max-width:min(1100px,96vw);max-height:92vh;display:flex;flex-direction:column;align-items:center;gap:12px}",
    ".nv-lb img.nv-lb-img{max-width:96vw;max-height:80vh;width:auto;height:auto;object-fit:contain;",
    "border-radius:16px;box-shadow:0 30px 80px rgba(0,0,0,.65);background:#0a0b1e}",
    ".nv-lb figcaption{color:#e8e9f5;font-size:.95rem;line-height:1.6;text-align:center;max-width:min(820px,92vw)}",
    ".nv-lb .nv-lb-count{color:#a7a9c4;font-size:.82rem}",
    ".nv-lb button{position:absolute;display:grid;place-items:center;width:48px;height:48px;border-radius:999px;",
    "border:1px solid rgba(255,255,255,.28);background:rgba(20,21,44,.78);color:#fff;font-size:26px;line-height:1;",
    "cursor:pointer;transition:background .2s,transform .2s;z-index:2}",
    ".nv-lb button:hover{background:rgba(80,60,180,.9);transform:scale(1.06)}",
    ".nv-lb button:focus-visible{outline:3px solid #9d8cff;outline-offset:2px}",
    ".nv-lb .nv-lb-close{top:16px;inset-inline-end:16px;font-size:22px}",
    ".nv-lb .nv-lb-prev{inset-inline-start:14px;top:50%;margin-top:-24px}",
    ".nv-lb .nv-lb-next{inset-inline-end:14px;top:50%;margin-top:-24px}",
    "html[dir='rtl'] .nv-lb .nv-lb-prev span,html[dir='rtl'] .nv-lb .nv-lb-next span{transform:scaleX(-1);display:inline-block}",
    ".nv-lb .nv-lb-dl{position:static;width:auto;height:auto;padding:10px 22px;font-size:.92rem;font-weight:700;",
    "border-radius:999px;background:linear-gradient(120deg,#6d4bd8,#9b5de5)}",
    "@media (max-width:640px){.nv-lb{padding:10px}.nv-lb img.nv-lb-img{max-height:74vh}",
    ".nv-lb .nv-lb-prev{inset-inline-start:6px}.nv-lb .nv-lb-next{inset-inline-end:6px}",
    ".nv-lb button{width:44px;height:44px}}",
    "@media (prefers-reduced-motion:reduce){.nv-lb button{transition:none}}"
  ].join("");
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  var T = {
    ar: { close: "إغلاق الصورة", prev: "الصورة السابقة", next: "الصورة التالية",
          download: "تحميل الخلفية", dialog: "عارض الصور" },
    en: { close: "Close image", prev: "Previous image", next: "Next image",
          download: "Download wallpaper", dialog: "Image viewer" }
  };
  function lang() { return document.documentElement.lang === "en" ? "en" : "ar"; }

  var lb = document.createElement("div");
  lb.className = "nv-lb";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.innerHTML =
    '<button type="button" class="nv-lb-close" aria-label="">✕</button>' +
    '<button type="button" class="nv-lb-prev" aria-label=""><span aria-hidden="true">‹</span></button>' +
    '<figure><img class="nv-lb-img" alt="" />' +
    '<figcaption><span class="nv-lb-cap"></span> <span class="nv-lb-count"></span></figcaption>' +
    '<button type="button" class="nv-lb-dl" hidden></button></figure>' +
    '<button type="button" class="nv-lb-next" aria-label=""><span aria-hidden="true">›</span></button>';
  document.body.appendChild(lb);

  var imgEl = lb.querySelector(".nv-lb-img");
  var capEl = lb.querySelector(".nv-lb-cap");
  var countEl = lb.querySelector(".nv-lb-count");
  var closeBtn = lb.querySelector(".nv-lb-close");
  var prevBtn = lb.querySelector(".nv-lb-prev");
  var nextBtn = lb.querySelector(".nv-lb-next");
  var dlBtn = lb.querySelector(".nv-lb-dl");

  var gallery = [];
  var index = 0;
  var lastFocus = null;
  var currentDownload = null;

  function isVisible(el) {
    if (!el || !(el.currentSrc || el.getAttribute("src"))) return false;
    var r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return false;
    var cs = window.getComputedStyle(el);
    return cs.display !== "none" && cs.visibility !== "hidden";
  }

  function captionFor(el) {
    var l = lang();
    return el.getAttribute("data-alt-" + l) || el.getAttribute("alt") || "";
  }

  function show(i) {
    if (!gallery.length) return;
    index = (i + gallery.length) % gallery.length;
    var el = gallery[index];
    imgEl.src = el.getAttribute("data-full") || el.currentSrc || el.src;
    imgEl.alt = captionFor(el);
    capEl.textContent = captionFor(el);
    countEl.textContent = gallery.length > 1 ? "(" + (index + 1) + " / " + gallery.length + ")" : "";
    prevBtn.style.display = nextBtn.style.display = gallery.length > 1 ? "" : "none";
    var card = el.closest ? el.closest(".wp-card") : null;
    currentDownload = card ? card.querySelector(".wp-download") : null;
    dlBtn.hidden = !currentDownload;
    dlBtn.textContent = T[lang()].download;
  }

  function open(el) {
    var section = el.closest ? el.closest("section") : null;
    var scope = section || document;
    gallery = Array.prototype.filter.call(scope.querySelectorAll(SELECTOR), isVisible);
    if (gallery.indexOf(el) === -1) gallery = [el];
    var t = T[lang()];
    lb.setAttribute("aria-label", t.dialog);
    closeBtn.setAttribute("aria-label", t.close);
    prevBtn.setAttribute("aria-label", t.prev);
    nextBtn.setAttribute("aria-label", t.next);
    lastFocus = document.activeElement;
    show(gallery.indexOf(el));
    lb.classList.add("open");
    document.documentElement.style.overflow = "hidden";
    closeBtn.focus();
  }

  function close() {
    lb.classList.remove("open");
    document.documentElement.style.overflow = "";
    imgEl.removeAttribute("src");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* Capture phase: run before the wallpaper preview handler that used
     to open the image in a separate page. Download buttons are not
     images, so they are never intercepted. */
  document.addEventListener("click", function (ev) {
    if (lb.classList.contains("open")) return;
    var target = ev.target;
    if (!target || !target.closest) return;
    var el = target.closest(SELECTOR);
    if (!el) {
      var preview = target.closest("[data-wp-preview]");
      if (preview) el = preview.querySelector("img");
    }
    if (!el || !(el.currentSrc || el.getAttribute("src"))) return;
    ev.preventDefault();
    ev.stopPropagation();
    open(el);
  }, true);

  closeBtn.addEventListener("click", close);
  prevBtn.addEventListener("click", function () { show(index - 1); });
  nextBtn.addEventListener("click", function () { show(index + 1); });
  dlBtn.addEventListener("click", function () {
    if (currentDownload) currentDownload.click();
  });
  lb.addEventListener("click", function (ev) {
    if (ev.target === lb) close();
  });

  document.addEventListener("keydown", function (ev) {
    if (!lb.classList.contains("open")) return;
    var rtl = document.documentElement.dir === "rtl";
    if (ev.key === "Escape") { ev.preventDefault(); close(); }
    else if (ev.key === "ArrowRight") { ev.preventDefault(); show(index + (rtl ? -1 : 1)); }
    else if (ev.key === "ArrowLeft") { ev.preventDefault(); show(index + (rtl ? 1 : -1)); }
  });

  var touchX = null;
  lb.addEventListener("touchstart", function (ev) {
    touchX = ev.changedTouches[0].clientX;
  }, { passive: true });
  lb.addEventListener("touchend", function (ev) {
    if (touchX === null) return;
    var dx = ev.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) < 45) return;
    var rtl = document.documentElement.dir === "rtl";
    show(index + ((dx < 0) !== rtl ? 1 : -1));
  }, { passive: true });
})();

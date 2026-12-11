/* CipherWatch — інтерактивність сайту */
(function () {
  "use strict";

  /* ---------- мобільне меню ---------- */
  var burger = document.querySelector(".burger");
  var links = document.querySelector(".nav-links");
  if (burger && links) {
    burger.addEventListener("click", function () {
      burger.classList.toggle("open");
      links.classList.toggle("show");
    });
  }

  /* ---------- поява блоків при прокручуванні ---------- */
  var items = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  function show(el) { el.classList.add("in"); }

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          show(e.target);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(show);
  }

  /* страховка: усі блоки стають видимими навіть без прокручування */
  window.setTimeout(function () { items.forEach(show); }, 1200);

  /* ---------- лічильники ---------- */
  var counters = Array.prototype.slice.call(document.querySelectorAll("[data-count]"));

  function animate(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var suffix = el.getAttribute("data-suffix") || "";
    var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
    var start = null;
    var dur = 1300;

    function tick(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var val = target * eased;
      el.textContent = (decimals ? val.toFixed(decimals) : Math.round(val).toLocaleString("uk-UA")) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  if (counters.length) {
    if ("IntersectionObserver" in window) {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            animate(e.target);
            cio.unobserve(e.target);
          }
        });
      }, { threshold: 0.4 });
      counters.forEach(function (el) { cio.observe(el); });
    } else {
      counters.forEach(animate);
    }
    /* страховка для скріншотів і повільного скролу */
    window.setTimeout(function () {
      counters.forEach(function (el) {
        if (!el.dataset.done) {
          el.dataset.done = "1";
          el.textContent = (el.getAttribute("data-decimals") === "2"
            ? parseFloat(el.getAttribute("data-count")).toFixed(2)
            : Math.round(parseFloat(el.getAttribute("data-count"))).toLocaleString("uk-UA"))
            + (el.getAttribute("data-suffix") || "");
        }
      });
    }, 1800);
  }

  /* ---------- акордеон FAQ ---------- */
  document.querySelectorAll(".faq-q").forEach(function (q) {
    q.addEventListener("click", function () {
      var item = q.parentElement;
      var open = item.classList.contains("open");
      item.parentElement.querySelectorAll(".faq-item.open").forEach(function (o) { o.classList.remove("open"); });
      if (!open) item.classList.add("open");
    });
  });

  /* ---------- форма ---------- */
  var form = document.querySelector("[data-demo-form]");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var ok = form.querySelector(".form-ok");
      if (ok) ok.classList.add("show");
      form.reset();
    });
  }

  /* ---------- рік у футері ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- підсвічування активного пункту меню ---------- */
  var page = document.body.getAttribute("data-page");
  if (page) {
    document.querySelectorAll('.nav-links a[data-nav="' + page + '"]').forEach(function (a) {
      a.classList.add("active");
    });
  }
})();

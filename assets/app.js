(function () {
  var root = document.documentElement;

  // ---- Theme toggle (light / dark), remembers the choice on this device ----
  var saved = null;
  try { saved = localStorage.getItem("gp-theme"); } catch (e) {}
  if (saved === "light" || saved === "dark") root.setAttribute("data-theme", saved);

  function isDark() {
    var t = root.getAttribute("data-theme");
    if (t) return t === "dark";
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  var btn = document.querySelector(".theme-btn");
  function label() { if (btn) btn.textContent = isDark() ? "Light mode" : "Dark mode"; }
  label();
  if (btn) {
    btn.addEventListener("click", function () {
      var next = isDark() ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("gp-theme", next); } catch (e) {}
      label();
    });
  }

  // ---- Footer year ----
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // ---- Highlight current section in the table of contents ----
  var links = document.querySelectorAll(".toc a");
  if (links.length && "IntersectionObserver" in window) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (l) { l.classList.remove("active"); });
          var a = map[en.target.id];
          if (a) a.classList.add("active");
        }
      });
    }, { rootMargin: "-80px 0px -70% 0px" });
    document.querySelectorAll(".doc h2[id]").forEach(function (h) { obs.observe(h); });
  }

  // ---- Deletion checklist progress (delete-account page) ----
  var boxes = document.querySelectorAll(".check-list input[type=checkbox]");
  var bar = document.querySelector(".progress i");
  if (boxes.length && bar) {
    var update = function () {
      var done = 0;
      boxes.forEach(function (b) { if (b.checked) done++; });
      bar.style.width = Math.round((done / boxes.length) * 100) + "%";
    };
    boxes.forEach(function (b) { b.addEventListener("change", update); });
    update();
  }
})();

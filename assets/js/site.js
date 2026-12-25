/* Konstantinos Mavridis · site script
   Two small jobs: the theme switch, and marking the section in view in the nav.
   The page reads the same without it. */
(function () {
  "use strict";

  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");
  var prefersDark = window.matchMedia("(prefers-color-scheme: dark)");

  function currentTheme() {
    var chosen = root.getAttribute("data-theme");
    if (chosen === "light" || chosen === "dark") return chosen;
    return prefersDark.matches ? "dark" : "light";
  }

  function describe() {
    if (!toggle) return;
    var next = currentTheme() === "dark" ? "light" : "dark";
    toggle.setAttribute("aria-label", "Switch to " + next + " theme");
    toggle.setAttribute("title", "Switch to " + next + " theme");

    // Keep the browser chrome in step with a theme chosen by hand.
    var paper = getComputedStyle(root).getPropertyValue("--paper").trim();
    var metas = document.querySelectorAll('meta[name="theme-color"]');
    for (var i = 0; i < metas.length; i++) {
      if (root.hasAttribute("data-theme") && paper) metas[i].setAttribute("content", paper);
    }
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {
        /* private mode: the choice lasts for this page view only */
      }
      describe();
    });
  }

  if (prefersDark.addEventListener) prefersDark.addEventListener("change", describe);
  describe();

  // Mark the section in view.
  var links = document.querySelectorAll('.nav a[href^="#"]');
  if (!links.length || !("IntersectionObserver" in window)) return;

  var byId = {};
  var sections = [];
  for (var j = 0; j < links.length; j++) {
    var id = links[j].getAttribute("href").slice(1);
    var section = document.getElementById(id);
    if (section) {
      byId[id] = links[j];
      sections.push(section);
    }
  }

  var visible = {};
  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        visible[entry.target.id] = entry.isIntersecting;
      });
      var marked = false;
      sections.forEach(function (s) {
        var on = !marked && visible[s.id];
        if (on) marked = true;
        if (on) byId[s.id].setAttribute("aria-current", "true");
        else byId[s.id].removeAttribute("aria-current");
      });
    },
    { rootMargin: "-30% 0px -60% 0px" }
  );
  sections.forEach(function (s) {
    observer.observe(s);
  });
})();

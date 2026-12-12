(function () {
  var cfg = window.LL_CONFIG || {};

  // Placeholder highlighting
  if (cfg.showPlaceholders) document.body.classList.add("show-ph");

  // Footer year
  document.getElementById("year").textContent = new Date().getFullYear();

  // Countdown
  var launch = new Date(cfg.launchDate || "2030-01-01T00:00:00Z").getTime();
  function pad(n, w) { n = String(n); while (n.length < w) n = "0" + n; return n; }
  function tick() {
    var d = Math.max(0, launch - Date.now());
    document.getElementById("cd-days").textContent = pad(Math.floor(d / 864e5), 3);
    document.getElementById("cd-hours").textContent = pad(Math.floor(d / 36e5) % 24, 2);
    document.getElementById("cd-mins").textContent = pad(Math.floor(d / 6e4) % 60, 2);
    document.getElementById("cd-secs").textContent = pad(Math.floor(d / 1e3) % 60, 2);
  }
  tick(); setInterval(tick, 1000);

  // Reveal on scroll
  var revealEls = document.querySelectorAll(".section .wrap > *, .steps li, .card");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { el.classList.add("reveal"); io.observe(el); });
  }

  // Back to top: the header is sticky, so jumping to it does nothing. Scroll the page instead.
  document.querySelectorAll('a[href="#top"]').forEach(function (a) {
    a.addEventListener("click", function (ev) {
      ev.preventDefault();
      var smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
      if (history.replaceState) history.replaceState(null, "", location.pathname + location.search);
    });
  });

  // 3D-printed lemons pre-order form
  if (cfg.printedFormUrl) {
    var box = document.getElementById("gform-3d");
    box.querySelector("iframe").src = cfg.printedFormUrl;
    box.hidden = false;
    var link = document.getElementById("gform-3d-link");
    link.querySelector("a").href = cfg.printedFormUrl.replace("embedded=true", "usp=sf_link");
    link.hidden = false;
    document.getElementById("gform-3d-soon").hidden = true;
    document.getElementById("gform-3d-privacy").hidden = false;
  }
})();

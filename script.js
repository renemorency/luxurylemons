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

  // Captcha (Cloudflare Turnstile)
  var widgetId = null;
  function renderTurnstile() {
    if (!window.turnstile) return setTimeout(renderTurnstile, 200);
    widgetId = window.turnstile.render("#turnstile", { sitekey: cfg.turnstileSiteKey, theme: "light" });
  }
  renderTurnstile();

  // Pre-order form
  var form = document.getElementById("preorder-form");
  var msg = document.getElementById("form-msg");
  var btn = document.getElementById("submit-btn");
  function say(text, kind) { msg.textContent = text; msg.className = "form-msg " + (kind || ""); }

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var email = form.email.value.trim();
    if (form.website.value) return; // bot filled the honeypot
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return say("That email doesn't look quite right. Try again?", "err");
    if (!form.consent.checked) return say("Please tick the box so we're allowed to email you.", "err");
    var token = window.turnstile && widgetId !== null ? window.turnstile.getResponse(widgetId) : "";
    if (!token) return say("Please complete the 'I'm human' check first.", "err");

    if (!cfg.appsScriptUrl) {
      say("Demo mode: the form isn't connected to the Google Sheet yet, so nothing was saved.", "err");
      return;
    }

    btn.disabled = true; say("Squeezing you onto the list…");
    fetch(cfg.appsScriptUrl, {
      method: "POST",
      // Sent as plain text on purpose: avoids a CORS pre-flight that Apps Script can't answer.
      body: JSON.stringify({ email: email, consent: true, token: token, page: location.href })
    })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (res.ok) {
          say(res.duplicate ? "You're already on the list. Sweet!" : "You're on the list! We'll be in touch before launch. 🍋", "ok");
          form.reset();
        } else {
          say(res.error || "Something went wrong. Please try again.", "err");
        }
      })
      .catch(function () { say("Couldn't reach the server. Please try again in a moment.", "err"); })
      .finally(function () {
        btn.disabled = false;
        if (window.turnstile && widgetId !== null) window.turnstile.reset(widgetId);
      });
  });
})();

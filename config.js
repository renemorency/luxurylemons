/* =========================================================
   LUXURY LEMONS — SITE SETTINGS
   This is the only file you need to edit to switch the form on.
   ========================================================= */
window.LL_CONFIG = {
  // 1. Paste your Google Apps Script "Web app URL" here (ends in /exec).
  //    Leave it empty and the form runs in demo mode (nothing is saved).
  appsScriptUrl: "",

  // 2. Your Cloudflare Turnstile SITE key (the public one, not the secret).
  //    The value below is Cloudflare's official TEST key: it always passes
  //    and works on any address, so the page works before you sign up.
  turnstileSiteKey: "1x00000000000000000000AA",

  // 3. Launch date used by the countdown. PLACEHOLDER: real 2030 date TBC.
  launchDate: "2030-06-01T09:00:00+01:00",

  // 4. While true, guessed copy is highlighted with a pink "placeholder" tag.
  //    Set to false before showing the site publicly.
  showPlaceholders: true
};

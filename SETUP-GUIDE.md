# Luxury Lemons website: setup guide

## What's in the box

```
luxury-lemons/
  site/                  <- this folder IS the website. Upload all 4 files together.
    index.html           the page
    styles.css           colours, fonts, layout
    script.js            countdown, animations, form
    config.js            <- the only file you edit (form URL, captcha key, launch date)
  google-apps-script/
    Code.gs              code that saves emails into the Google Sheet
```

Open `site/index.html` in your browser to see it. Text with a pink dashed box and a
"PLACEHOLDER" tag is guessed copy. Send me the real words and I'll swap them in.
When it's final, set `showPlaceholders: false` in `config.js` to hide the tags.

The Google Sheet is already made in your Drive: **Luxury Lemons – Pre-orders**
https://docs.google.com/spreadsheets/d/1BgFjbV-Sgfa_JQfGDEY1NVBvBer8CZhabvtGFckTzWs/edit

---

## Step 1: Connect the Sheet (about 5 minutes)

1. Open the Sheet above. Click **Extensions > Apps Script**.
2. Delete what's in the editor, paste in everything from `google-apps-script/Code.gs`, click the save icon.
3. Click the cog (**Project Settings**) on the left, scroll to **Script Properties**, **Add script property**:
   - Property: `TURNSTILE_SECRET`
   - Value: `1x0000000000000000000000000000000AA` (Cloudflare's test secret for now; swap for your real one in Step 2)
   - Save.
4. Back in the editor (`< >` icon), pick **setup** in the function dropdown at the top and click **Run**.
   Google will ask you to authorise it: choose your account, then **Advanced > Go to (project name) (unsafe) > Allow**.
   That warning is normal for your own scripts. A "Pre-orders" tab appears in the Sheet (you can delete the empty first tab).
5. Click **Deploy > New deployment**. Click the cog next to "Select type" and choose **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone** (this lets the website send to it; nobody can read the Sheet)
   - Click **Deploy** and copy the **Web app URL** (ends in `/exec`).
6. Paste that URL into `site/config.js` as `appsScriptUrl: "https://script.google.com/macros/s/.../exec"`.
   (Or just send me the URL and I'll do it.)

If you change Code.gs later: **Deploy > Manage deployments > pencil icon > Version: New version > Deploy**. The URL stays the same.

## Step 2: Real captcha keys (free, about 5 minutes, once you have a host)

The site ships with Cloudflare's **test** keys, which always pass. Fine for a demo, no use against real bots.

1. Make a free Cloudflare account at https://dash.cloudflare.com/sign-up
2. Go to **Turnstile > Add widget**. Name it "Luxury Lemons", add your site's address
   (e.g. `luxurylemons.pages.dev`, plus your own domain if you buy one), mode **Managed**.
3. You get two keys:
   - **Site key** -> put in `config.js` as `turnstileSiteKey`
   - **Secret key** -> put in the Apps Script **Script Properties** as `TURNSTILE_SECRET` (never in the website files)

## Step 3: Hosting

**About Google Drive:** Google stopped Drive from serving websites in 2016. A public Drive folder
will let people download the files, but they won't see a working web page, and the form can't run
there. It's fine for passing the files around; it won't work as the live site.

Free options that work:

| Host | Cost | How you update | Good for |
|---|---|---|---|
| **Cloudflare Pages** (recommended) | Free | Drag the `site` folder in, or auto-update from GitHub | Same account as the captcha, fast in the UK, free `yourname.pages.dev` address |
| Netlify | Free tier | Drag-and-drop at app.netlify.com/drop, or GitHub | Easiest first upload |
| GitHub Pages | Free (code must be public) | GitHub | Simple, but your files are public |

**My suggestion:** a free GitHub account (private repository) connected to Cloudflare Pages. Then when you
send me an update in this chat, I commit the change and the live site updates itself within a minute.
To set that up: connect GitHub to Claude at https://claude.ai/connect-github, and tell me. I'll create the repository
and walk you through the two clicks in Cloudflare to link it.

Quick start without GitHub: Cloudflare dashboard > **Workers & Pages > Create > Pages > Upload assets**,
name it `luxurylemons`, drag in the `site` folder. Re-upload the folder whenever it changes.

A custom domain (e.g. luxurylemons.co.uk) is optional, about £5-£12 a year from any registrar, and plugs into any of the hosts above.

## Things to check before going public

- Real launch date in `config.js` (`launchDate`)
- Real contact email in the privacy note (currently `hello@example.com`)
- UK GDPR: you're collecting emails, so keep the privacy note honest and delete people who ask. If you plan to email
  more than launch news, mention it in the consent text.

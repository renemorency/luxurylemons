# Luxury Lemons website: setup guide

## What's in the box

```
index.html     the page (the pre-order section embeds the Google Form)
styles.css     colours, fonts, layout
script.js      countdown and animations
config.js      launch date and placeholder settings
```

Open `site/index.html` in your browser to see it. Text with a pink dashed box and a
"PLACEHOLDER" tag is guessed copy. Send me the real words and I'll swap them in.
When it's final, set `showPlaceholders: false` in `config.js` to hide the tags.

The Google Sheet is already made in your Drive: **Luxury Lemons – Pre-orders**
https://docs.google.com/spreadsheets/d/1BgFjbV-Sgfa_JQfGDEY1NVBvBer8CZhabvtGFckTzWs/edit

---

## Pre-order form

Sign-ups come from an embedded Google Form, **Luxury Lemons pre-orders**, owned by rene.morency@browsergroup.com.
It collects an email address and a required consent tick, accepts responses from anyone with the link, and
copies every response into the Luxury Lemons Sheet above (a "Form responses" tab).

- Edit the questions or wording in Google Forms; the website picks up changes automatically.
- To stop taking sign-ups, turn off "Accepting responses" in the form.
- No captcha: Google Forms has its own basic spam filtering. Check the Sheet for junk now and then.
- The same person can sign up twice, so remove duplicates in the Sheet before emailing.

## Hosting

The site is hosted on GitHub Pages from this repository. Changes pushed to the main branch go live
within a minute or two. A custom domain (e.g. luxurylemons.co.uk) can be added in the repository's
Settings > Pages.

## Things to check before going public

- Real launch date in `config.js` (`launchDate`)
- Real contact email in the privacy note (currently `hello@example.com`)
- UK GDPR: you're collecting emails, so keep the privacy note honest and delete people who ask. If you plan to email
  more than launch news, mention it in the consent text.

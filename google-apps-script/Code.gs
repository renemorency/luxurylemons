/**
 * Luxury Lemons — pre-order email collector
 * Paste this into the Google Sheet's Apps Script editor (Extensions > Apps Script).
 * It receives emails from the website, checks the Cloudflare Turnstile captcha,
 * and adds a row to the "Pre-orders" tab.
 *
 * The Turnstile SECRET key is NOT stored here. Add it under
 * Project Settings > Script Properties as:  TURNSTILE_SECRET
 * (For testing you can use Cloudflare's test secret: 1x0000000000000000000000000000000AA)
 */

var SHEET_NAME = 'Pre-orders';

function doPost(e) {
  try {
    var data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var email = String(data.email || '').trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 254) {
      return json_({ ok: false, error: 'Please enter a valid email address.' });
    }
    if (data.consent !== true) {
      return json_({ ok: false, error: 'Please tick the consent box.' });
    }
    if (!verifyTurnstile_(data.token)) {
      return json_({ ok: false, error: "The 'I'm human' check failed. Please try again." });
    }

    var lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      var sheet = getSheet_();
      var last = sheet.getLastRow();
      if (last > 1) {
        var existing = sheet.getRange(2, 2, last - 1, 1).getValues();
        for (var i = 0; i < existing.length; i++) {
          if (String(existing[i][0]).toLowerCase() === email) {
            return json_({ ok: true, duplicate: true });
          }
        }
      }
      sheet.appendRow([new Date(), email, 'Yes', String(data.page || '').slice(0, 200)]);
    } finally {
      lock.releaseLock();
    }
    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'Something went wrong on our side. Please try again.' });
  }
}

// Lets you open the web app URL in a browser to check it's alive.
function doGet() {
  return json_({ ok: true, message: 'Luxury Lemons pre-order endpoint is running.' });
}

function verifyTurnstile_(token) {
  var secret = PropertiesService.getScriptProperties().getProperty('TURNSTILE_SECRET');
  if (!secret || !token) return false;
  var res = UrlFetchApp.fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'post',
    payload: { secret: secret, response: String(token) },
    muteHttpExceptions: true
  });
  try {
    return JSON.parse(res.getContentText()).success === true;
  } catch (e) {
    return false;
  }
}

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Signed up (UK time)', 'Email', 'Marketing consent', 'Page']);
    sheet.setFrozenRows(1);
    sheet.getRange('A1:D1').setFontWeight('bold').setBackground('#FFE600');
  }
  return sheet;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/** Run this once from the editor (select it, press Run) to create the tab and approve permissions. */
function setup() {
  getSheet_();
  SpreadsheetApp.getActiveSpreadsheet().setSpreadsheetTimeZone('Europe/London');
}

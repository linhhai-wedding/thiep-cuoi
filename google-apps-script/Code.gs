/**
 * Google Apps Script backend for Sổ Lưu Bút (Wedding Guestbook)
 * ------------------------------------------------------------
 * 1. Create a Google Sheet -> Extensions -> Apps Script
 * 2. Paste this entire file into Code.gs and Save
 * 3. Deploy -> New deployment -> Type: Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Copy the Web App URL (ends with /exec) into VITE_APPS_SCRIPT_URL
 */

const SHEET_NAME = 'Wishes';
const HEADERS = ['id', 'guest_name', 'message', 'created_at'];

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
  } else if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function jsonResponse_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  const sheet = getOrCreateSheet_();
  const lastRow = sheet.getLastRow();
  if (lastRow <= 1) {
    return jsonResponse_({ wishes: [] });
  }

  const values = sheet.getRange(2, 1, lastRow - 1, 4).getValues();
  const wishes = values
    .filter(function (row) {
      return String(row[1] || '').trim() && String(row[2] || '').trim();
    })
    .map(function (row) {
      return {
        id: String(row[0] || ''),
        guest_name: String(row[1] || ''),
        message: String(row[2] || ''),
        created_at:
          row[3] instanceof Date ? row[3].toISOString() : String(row[3] || ''),
      };
    });

  return jsonResponse_({ wishes: wishes });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const raw = (e && e.postData && e.postData.contents) || '{}';
    const data = JSON.parse(raw);

    const guestName = String(data.guest_name || '').trim();
    const message = String(data.message || '').trim();

    if (guestName.length < 1 || guestName.length > 60) {
      return jsonResponse_({ ok: false, error: 'Invalid guest_name length' });
    }
    if (message.length < 2 || message.length > 500) {
      return jsonResponse_({ ok: false, error: 'Invalid message length' });
    }

    const id = String(data.id || 'sheet-' + Date.now());
    const createdAt = String(data.created_at || new Date().toISOString());

    const sheet = getOrCreateSheet_();
    sheet.appendRow([id, guestName, message, createdAt]);

    return jsonResponse_({
      ok: true,
      wish: {
        id: id,
        guest_name: guestName,
        message: message,
        created_at: createdAt,
      },
    });
  } finally {
    lock.releaseLock();
  }
}

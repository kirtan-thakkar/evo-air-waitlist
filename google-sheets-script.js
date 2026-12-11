/**
 * ============================================================================
 * EVOLUIR (EVO-AIR) - GOOGLE APPS SCRIPT WEB APP
 * ============================================================================
 *
 * Paste into Google Apps Script (Code.gs) attached to your Google Sheet,
 * then Deploy -> New deployment -> Web app (Execute as: Me, Who has access: Anyone).
 * ============================================================================
 */

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Auto-create header row on empty sheet
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Timestamp",
        "Full Name",
        "Email Address",
        "Phone"
      ]);

      var headerRange = sheet.getRange(1, 1, 1, 4);
      headerRange.setFontWeight("bold");
      headerRange.setBackground("#111111");
      headerRange.setFontColor("#FFFFFF");
      sheet.setFrozenRows(1);
    }

    var data = {};
    if (e.parameter && Object.keys(e.parameter).length > 0) {
      data = e.parameter;
    } else if (e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (err) {
        data = {};
      }
    }

    var timestamp = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
    var name = cleanField(data.name || "");
    var email = cleanField(data.email || "");
    var phone = cleanPhone(data.phone || "");

    sheet.appendRow([
      timestamp,
      name,
      email,
      phone
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ result: "success" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: "error", error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

// Security: Neutralize spreadsheet formula injection (=, +, -, @)
function cleanField(val) {
  if (typeof val !== "string") return "";
  val = val.trim();
  if (/^[=+\-@]/.test(val)) {
    return "'" + val;
  }
  return val;
}

// Format phone with leading apostrophe so Google Sheets keeps '+' and doesn't treat as math
function cleanPhone(val) {
  if (typeof val !== "string") return "";
  val = val.trim();
  return "'" + val;
}

function doGet(e) {
  return ContentService
    .createTextOutput("Evoluir Evo-Air Waitlist API is active.")
    .setMimeType(ContentService.MimeType.TEXT);
}

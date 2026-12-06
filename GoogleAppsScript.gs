/** Pink Dream — ghi lượt truy cập và điều ước vào Google Sheets.
 * Không có hàm đọc dữ liệu công khai; website không thể xem lại điều ước.
 */
const SPREADSHEET_ID = "1VFJh35wVg_pwnRKb2yKxApBly_7_hvDwarKN45KuwSU";
const SHEET_NAME = "Dieu uoc";

function getSheet_() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Thời gian", "Sự kiện", "Điều ước"]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doPost(e) {
  try {
    const params = (e && e.parameter) || {};
    const eventType = String(params.event || "wish").trim();
    const now = new Date();
    const sheet = getSheet_();

    if (eventType === "visit") {
      sheet.appendRow([now, "Lượt truy cập (nhập đúng mật khẩu)", ""]);
    } else {
      const wish = String(params.wish || "").trim();
      if (!wish) throw new Error("Bạn chưa nhập điều ước.");
      const safeWish = wish.replace(/[\u0000-\u001F\u007F]/g, " ").slice(0, 100);
      sheet.appendRow([now, "Điều ước", safeWish]);
    }

    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, message: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

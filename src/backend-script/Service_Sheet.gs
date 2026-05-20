/**
 * @fileOverview Thao tác thô với Google Sheet.
 */
function getTableData(sheetName) {
  const ss = SpreadsheetApp.openById(CONFIG.SHEET_ID);
  const sheet = ss.getSheetByName(sheetName);
  if (!sheet) throw new Error("Sheet not found: " + sheetName);
  return sheet.getDataRange().getValues();
}

function updateRowById(id, dataObject) {
  const ss = SpreadsheetApp.openById(CONFIG.SHEET_ID);
  const sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  const idIndex = headers.indexOf('id');

  for (let i = 1; i < data.length; i++) {
    if (data[i][idIndex] == id) {
      for (let key in dataObject) {
        const colIndex = headers.indexOf(key);
        if (colIndex > -1) {
          sheet.getRange(i + 1, colIndex + 1).setValue(dataObject[key]);
        }
      }
      return true;
    }
  }
  return false;
}

function appendNewTask(taskObject) {
  const ss = SpreadsheetApp.openById(CONFIG.SHEET_ID);
  const sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  const headers = sheet.getDataRange().getValues()[0];
  const newRow = headers.map(h => taskObject[h] || "");
  sheet.appendRow(newRow);
}

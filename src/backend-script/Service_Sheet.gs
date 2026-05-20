/**
 * @fileOverview Database operations using Google Sheets.
 */

const Service_Sheet = (function() {
  const SPREADSHEET_ID = 'YOUR_SPREADSHEET_ID_HERE'; // Replace after setup
  
  function getSheet() {
    const ss = SPREADSHEET_ID === 'YOUR_SPREADSHEET_ID_HERE' 
      ? SpreadsheetApp.getActiveSpreadsheet() 
      : SpreadsheetApp.openById(SPREADSHEET_ID);
    let sheet = ss.getSheetByName('Tasks');
    if (!sheet) {
      sheet = ss.insertSheet('Tasks');
      sheet.appendRow(['id', 'title', 'description', 'status', 'priority', 'updatedAt']);
    }
    return sheet;
  }

  return {
    getAllTasks: function() {
      const sheet = getSheet();
      const data = sheet.getDataRange().getValues();
      const headers = data.shift();
      return data.map(row => {
        const obj = {};
        headers.forEach((header, i) => obj[header] = row[i]);
        return obj;
      });
    },

    addTask: function(task) {
      const sheet = getSheet();
      const id = Utilities.getUuid();
      const timestamp = new Date().toISOString();
      const newRow = [id, task.title, task.description, 'todo', task.priority, timestamp];
      sheet.appendRow(newRow);
      return { id, ...task, status: 'todo', updatedAt: timestamp };
    },

    updateTaskStatus: function(id, status) {
      const sheet = getSheet();
      const data = sheet.getDataRange().getValues();
      for (let i = 1; i < data.length; i++) {
        if (data[i][0] == id) {
          sheet.getRange(i + 1, 4).setValue(status);
          sheet.getRange(i + 1, 6).setValue(new Date().toISOString());
          return true;
        }
      }
      return false;
    }
  };
})();
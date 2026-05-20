/**
 * @fileOverview Quản lý dữ liệu trong Google Sheets (Database Layer).
 */

const Service_Sheet = {
  getSheet: function() {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName("Tasks");
    if (!sheet) {
      sheet = ss.insertSheet("Tasks");
      sheet.appendRow(["ID", "Title", "Description", "Status", "Priority", "UpdatedAt", "Author"]);
      sheet.getRange(1, 1, 1, 7).setFontWeight("bold").setBackground("#f3f3f3");
    }
    return sheet;
  },

  getTasks: function() {
    const sheet = this.getSheet();
    const data = sheet.getDataRange().getValues();
    const headers = data.shift();
    
    return data.map(row => {
      let task = {};
      headers.forEach((header, index) => {
        task[header.toLowerCase()] = row[index];
      });
      return task;
    });
  },

  createTask: function(taskData) {
    const sheet = this.getSheet();
    const id = Utilities.getUuid();
    const timestamp = new Date().toISOString();
    const author = Session.getActiveUser().getEmail();
    
    sheet.appendRow([
      id,
      taskData.title,
      taskData.description,
      taskData.status || 'todo',
      taskData.priority || 'feature',
      timestamp,
      author
    ]);
    
    return { success: true, id: id };
  },

  updateTaskStatus: function(id, status) {
    const sheet = this.getSheet();
    const data = sheet.getDataRange().getValues();
    
    for (let i = 1; i < data.length; i++) {
      if (data[i][0] === id) {
        sheet.getRange(i + 1, 4).setValue(status);
        sheet.getRange(i + 1, 6).setValue(new Date().toISOString());
        return { success: true };
      }
    }
    return { success: false, error: "Task ID not found" };
  }
};

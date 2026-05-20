
/**
 * Patto Drive v2 - Sheet Service
 * Quản lý Database trên Google Sheets.
 */

const TaskService = {
  getSpreadsheet: function() {
    // Tìm hoặc tạo Sheet tên "Patto_DB"
    const files = DriveApp.getFilesByName("Patto_DB");
    if (files.hasNext()) {
      return SpreadsheetApp.open(files.next());
    }
    const ss = SpreadsheetApp.create("Patto_DB");
    const sheet = ss.getSheets()[0];
    sheet.appendRow(["id", "title", "description", "status", "priority", "updatedAt", "userEmail"]);
    return ss;
  },

  getAllTasks: function() {
    const ss = this.getSpreadsheet();
    const sheet = ss.getSheets()[0];
    const data = sheet.getDataRange().getValues();
    const headers = data.shift();
    
    return data.map(row => {
      let obj = {};
      headers.forEach((h, i) => obj[h] = row[i]);
      return obj;
    });
  },

  add: function(taskData) {
    const ss = this.getSpreadsheet();
    const sheet = ss.getSheets()[0];
    const id = "TASK_" + new Date().getTime();
    const timestamp = new Date().toISOString();
    
    sheet.appendRow([
      id,
      taskData.title,
      taskData.description,
      'todo',
      taskData.priority,
      timestamp,
      Session.getActiveUser().getEmail()
    ]);
    
    return { status: 'success', id: id };
  },

  updateStatus: function(id, status) {
    const ss = this.getSpreadsheet();
    const sheet = ss.getSheets()[0];
    const data = sheet.getDataRange().getValues();
    
    for (let i = 1; i < data.length; i++) {
      if (data[i][0] === id) {
        sheet.getRange(i + 1, 4).setValue(status);
        sheet.getRange(i + 1, 6).setValue(new Date().toISOString());
        return { status: 'success' };
      }
    }
    throw new Error("Không tìm thấy Task ID: " + id);
  }
};

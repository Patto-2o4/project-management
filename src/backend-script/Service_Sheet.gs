/**
 * Quản lý dữ liệu trong Google Sheets (Database)
 */

const Service_Sheet = {
  getSpreadsheet: function() {
    const props = PropertiesService.getScriptProperties();
    const id = props.getProperty('SHEET_ID');
    return id ? SpreadsheetApp.openById(id) : SpreadsheetApp.getActiveSpreadsheet();
  },

  getTasks: function() {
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

  addTask: function(task) {
    const ss = this.getSpreadsheet();
    const sheet = ss.getSheets()[0];
    const id = Utilities.getUuid();
    const timestamp = new Date().toISOString();
    
    sheet.appendRow([
      id, 
      task.title, 
      task.description, 
      'todo', 
      task.priority, 
      timestamp
    ]);
    
    return { id, ...task, status: 'todo', updatedAt: 'Vừa xong' };
  },

  updateStatus: function(id, status) {
    const ss = this.getSpreadsheet();
    const sheet = ss.getSheets()[0];
    const data = sheet.getDataRange().getValues();
    
    for (let i = 1; i < data.length; i++) {
      if (data[i][0] == id) {
        sheet.getRange(i + 1, 4).setValue(status);
        return { success: true };
      }
    }
    return { success: false, message: 'Task not found' };
  }
};
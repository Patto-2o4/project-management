
/**
 * PATTO DRIVE V2 - BACKEND ROUTER
 * Xử lý mọi yêu cầu từ giao diện Next.js
 */

function doGet(e) {
  const action = e.parameter.action;
  let result = [];
  
  try {
    switch (action) {
      case 'getTasks':
        result = getTasksFromSheet();
        break;
      case 'getDriveFiles':
        result = getDriveFilesList();
        break;
      default:
        result = { error: 'Action not found' };
    }
  } catch (err) {
    result = { error: err.toString() };
  }

  return ContentService.createTextOutput(JSON.stringify(result))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const action = data.action;
  const payload = data.payload;
  let response = { success: false };

  try {
    switch (action) {
      case 'createTask':
        response = createTaskInSheet(payload);
        break;
      case 'updateTaskStatus':
        response = updateStatusInSheet(payload.id, payload.status);
        break;
      case 'testConnection':
        response = { success: true, message: 'Connected to Apps Script!' };
        break;
    }
  } catch (err) {
    response = { success: false, error: err.toString() };
  }

  return ContentService.createTextOutput(JSON.stringify(response))
    .setMimeType(ContentService.MimeType.JSON);
}

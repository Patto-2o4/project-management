/**
 * Patto Drive v2 - Main Entry Point
 * Xử lý các yêu cầu HTTP từ Web App
 */

function doGet(e) {
  const action = e.parameter.action;
  
  try {
    switch(action) {
      case 'getTasks':
        return createResponse(Service_Sheet.getTasks());
      case 'getDrive':
        return createResponse(Service_Drive.getFiles(e.parameter.folderId));
      case 'getCalendar':
        return createResponse(Service_Ecosystem.getEvents());
      default:
        return createResponse({ status: 'ok', message: 'Patto API is running' });
    }
  } catch (err) {
    return createResponse({ status: 'error', message: err.toString() }, 500);
  }
}

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const action = data.action;

  try {
    switch(action) {
      case 'createTask':
        const task = Service_Sheet.addTask(data.payload);
        Service_Notification.sendDiscord(`🚀 **Task Mới:** ${task.title}`);
        Service_Notification.sendEmail(task);
        return createResponse(task);
      case 'updateTaskStatus':
        return createResponse(Service_Sheet.updateStatus(data.payload.id, data.payload.status));
      case 'testDiscord':
        Service_Notification.sendDiscord("🔔 **Test Connection:** Patto Drive v2 đã kết nối thành công!");
        return createResponse({ status: 'success' });
      default:
        return createResponse({ status: 'error', message: 'Unknown action' }, 400);
    }
  } catch (err) {
    return createResponse({ status: 'error', message: err.toString() }, 500);
  }
}

function createResponse(data, code = 200) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
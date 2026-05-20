
/**
 * Patto Drive v2 - API Router
 * Xử lý các yêu cầu HTTP từ Web App và các nền tảng bên thứ 3 (Discord, GitHub).
 */

function doGet(e) {
  const action = e.parameter.action;
  let response;

  try {
    switch (action) {
      case 'getTasks':
        response = TaskService.getAllTasks();
        break;
      case 'getDrive':
        response = DriveService.getStructure();
        break;
      default:
        response = { status: 'error', message: 'Hành động không xác định' };
    }
  } catch (err) {
    response = { status: 'error', message: err.message };
  }

  return ContentService.createTextOutput(JSON.stringify(response))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  let data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    data = e.parameter;
  }

  const action = data.action || e.parameter.action;
  let result;

  try {
    switch (action) {
      case 'createTask':
        result = TaskService.add(data);
        NotificationService.sendDiscordAlert(data);
        NotificationService.sendEmailConfirm(data);
        break;
      case 'updateTaskStatus':
        result = TaskService.updateStatus(data.id, data.status);
        break;
      case 'discordInteraction':
        result = NotificationService.handleDiscordClick(data);
        break;
      default:
        result = { status: 'error', message: 'Action Post không hợp lệ' };
    }
  } catch (err) {
    result = { status: 'error', message: err.message };
  }

  return ContentService.createTextOutput(JSON.stringify(result))
    .setMimeType(ContentService.MimeType.JSON);
}

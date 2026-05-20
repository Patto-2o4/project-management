/**
 * @fileOverview Router chính xử lý các yêu cầu HTTP từ Frontend.
 */

const CONFIG = {
  SHEET_ID: "", // Sẽ được điền tự động hoặc lấy từ thuộc tính dự án
  DISCORD_WEBHOOK: "",
  ADMIN_EMAIL: Session.getActiveUser().getEmail()
};

function doGet(e) {
  const action = e.parameter.action;
  let response;

  try {
    switch (action) {
      case 'getTasks':
        response = Service_Sheet.getTasks();
        break;
      case 'getDriveFiles':
        response = Service_Drive.getFiles();
        break;
      case 'getEcosystemData':
        response = {
          tasks: Service_Sheet.getTasks(),
          photos: Service_Drive.getPhotos(),
          user: { email: CONFIG.ADMIN_EMAIL, name: Session.getActiveUser().getUsername() }
        };
        break;
      default:
        response = { error: "Action not found" };
    }
  } catch (err) {
    response = { error: err.toString() };
  }

  return ContentService.createTextOutput(JSON.stringify(response))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const action = data.action;
  let response;

  try {
    switch (action) {
      case 'createTask':
        response = Service_Sheet.createTask(data.payload);
        Service_Notification.sendDiscord(`🚀 **Task Mới:** ${data.payload.title}`);
        Service_Notification.sendEmail(CONFIG.ADMIN_EMAIL, "Xác nhận Task Mới", `Bạn vừa tạo task: ${data.payload.title}`);
        break;
      case 'updateTaskStatus':
        response = Service_Sheet.updateTaskStatus(data.payload.id, data.payload.status);
        break;
      case 'testConnection':
        response = { success: true, message: "Kết nối Google Apps Script thành công!" };
        break;
      default:
        response = { error: "Post action not found" };
    }
  } catch (err) {
    response = { error: err.toString() };
  }

  return ContentService.createTextOutput(JSON.stringify(response))
    .setMimeType(ContentService.MimeType.JSON);
}

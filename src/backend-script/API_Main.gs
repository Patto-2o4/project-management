/**
 * @fileOverview ĐIỀM ĐẾN CHÍNH (Router)
 * Tệp này nằm trên Google Apps Script, đón các yêu cầu từ Web gửi đến.
 */

/**
 * Xử lý yêu cầu lấy dữ liệu (GET)
 */
function doGet(e) {
  const action = e.parameter.action;
  
  // Dựa vào "action" để biết Web đang muốn gì
  switch (action) {
    case 'getTasks':
      return createJsonResponse(getTasksFromSheet());
    case 'getDriveStructure':
      return createJsonResponse(getDriveFiles());
    default:
      return createJsonResponse({ error: 'Hành động không hợp lệ' });
  }
}

/**
 * Xử lý yêu cầu gửi dữ liệu (POST)
 */
function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const action = data.action;
  const payload = data.payload;

  switch (action) {
    case 'createTask':
      return createJsonResponse(saveTaskToSheet(payload));
    case 'updateTaskStatus':
      return createJsonResponse(updateStatusInSheet(payload.id, payload.status));
    case 'testConnection':
      return createJsonResponse({ success: true, message: 'Kết nối Google Apps Script thành công!' });
    default:
      return createJsonResponse({ success: false, message: 'Hành động POST không hợp lệ' });
  }
}

/**
 * Hàm hỗ trợ trả về dữ liệu dạng JSON cho trình duyệt hiểu được
 */
function createJsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
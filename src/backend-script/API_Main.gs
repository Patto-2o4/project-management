/**
 * @fileOverview Entrypoint cho toàn bộ hệ thống Patto Drive v2.
 */

function doGet(e) {
  const action = e.parameter.action;
  
  try {
    if (action === "getFiles") {
      const data = getDriveStructure();
      return Utils.createJsonResponse(data);
    }
    
    // Mặc định trả về dữ liệu task
    const rawData = Service_Sheet.getRawDataFromSheet(CONFIG.DEFAULT_SHEET_NAME);
    const projects = Service_DataTransformer.transformProjectData(rawData);
    return Utils.createJsonResponse(projects);
    
  } catch (error) {
    return Utils.createJsonResponse({ status: "error", message: error.message });
  }
}

function doPost(e) {
  try {
    const postData = JSON.parse(e.postData.contents);
    const action = postData.action;

    if (action === "testDiscord") {
      sendDiscordEmbed("Test Kết Nối 🚀", "Thông báo này được gửi từ giao diện Patto Drive v2 của bạn.", NOTIFY_COLORS.SUCCESS);
      return Utils.createJsonResponse({ status: "success", message: "Đã gửi test tới Discord" });
    }

    if (action === "testGoogle") {
      const email = Session.getActiveUser().getEmail();
      sendEmailAlert("Xác thực Patto Drive", "Tài khoản Google của bạn (" + email + ") đã kết nối thành công.");
      return Utils.createJsonResponse({ status: "success", user: email });
    }

    // Các logic xử lý task khác ở đây...
    return Utils.createJsonResponse({ status: "unknown_action" });

  } catch (error) {
    return Utils.createJsonResponse({ status: "error", message: error.message });
  }
}
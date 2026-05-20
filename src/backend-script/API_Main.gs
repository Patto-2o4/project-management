/**
 * Patto Drive v2 - Entry Point
 * Xử lý các yêu cầu GET (Web App UI) và POST (Webhooks/Interactions)
 */

function doGet(e) {
  try {
    const action = e.parameter.action || "getTasks";
    
    if (action === "getTasks") {
      const rawData = Service_Sheet.getRawDataFromSheet(CONFIG.SHEET_NAME_PROJECTS);
      const transformedData = Service_DataTransformer.transformProjectData(rawData);
      return Utils.createJsonResponse(transformedData);
    }
    
    return Utils.createJsonResponse({ status: "success", message: "API is online" });
  } catch (error) {
    Logger.log(error);
    return Utils.createJsonResponse({ status: "error", message: error.message });
  }
}

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    
    // Xử lý Interaction từ Discord (Nút Hoàn thành)
    if (body.type && body.type === 3) {
      const taskId = body.data.custom_id.replace("done_", "");
      Service_Sheet.updateTaskStatus(taskId, "done");
      
      return Utils.createJsonResponse({
        type: 4,
        data: { content: "✅ Đã xác nhận hoàn thành Task #" + taskId }
      });
    }

    // Xử lý tạo Task mới từ Next.js
    if (body.action === "createTask") {
      const newRow = Service_Sheet.appendTask(body.taskData);
      
      // Gửi Email xác nhận tự động
      Service_Notification.sendEmailConfirmation(body.taskData);
      
      // Gửi Discord Webhook
      Service_Notification.sendDiscordTaskNotification(body.taskData);
      
      return Utils.createJsonResponse({ status: "success", data: newRow });
    }

    return Utils.createJsonResponse({ status: "error", message: "Invalid action" });
  } catch (error) {
    return Utils.createJsonResponse({ status: "error", message: error.message });
  }
}

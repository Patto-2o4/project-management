
/**
 * API_Main.gs
 * Entrypoint của hệ thống.
 */

function doGet(e) {
  const action = e.parameter.action;
  
  try {
    switch(action) {
      case 'getDriveContents':
        const contents = DriveService.getFolderContents(e.parameter.id);
        return Utils.createJsonResponse({ status: "success", data: contents });
        
      case 'getEcosystem':
        const ecosystem = {
          calendar: EcosystemService.getCalendarEvents(),
          tasks: EcosystemService.getTasks()
        };
        return Utils.createJsonResponse({ status: "success", data: ecosystem });

      default:
        // Mặc định là lấy dữ liệu Kanban
        const rawData = Service_Sheet.getRawDataFromSheet(CONFIG.SHEET_NAME_PROJECTS);
        const transformedData = Service_DataTransformer.transformProjectData(rawData);
        return Utils.createJsonResponse({ status: "success", data: transformedData });
    }
  } catch (error) {
    return Utils.createJsonResponse({ status: "error", message: error.message });
  }
}

function doPost(e) {
  const payload = JSON.parse(e.postData.contents);
  const action = payload.action;

  try {
    if (action === 'renameDriveItem') {
      const result = DriveService.renameItem(payload.id, payload.newName, payload.type);
      return Utils.createJsonResponse(result);
    }
    
    if (action === 'deleteDriveItem') {
      const result = DriveService.deleteItem(payload.id, payload.type);
      return Utils.createJsonResponse(result);
    }

    // Logic xử lý Task từ Discord hoặc Web Form
    Service_Notification.sendDiscordNotification(payload);
    return Utils.createJsonResponse({ status: "success", message: "Đã xử lý payload" });
  } catch (error) {
    return Utils.createJsonResponse({ status: "error", message: error.message });
  }
}

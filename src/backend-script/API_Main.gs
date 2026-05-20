/**
 * @fileOverview Entry point for the Web App.
 * Handles incoming GET and POST requests.
 */

function doGet(e) {
  try {
    const action = e.parameter.action || 'getTasks';
    
    switch (action) {
      case 'getTasks':
        const tasks = Service_Sheet.getAllTasks();
        return Service_Utils.createJsonResponse(tasks);
      case 'ping':
        return Service_Utils.createJsonResponse({ status: "success", message: "Patto Drive v2 is Online" });
      default:
        return Service_Utils.createJsonResponse({ status: "error", message: "Invalid action" }, 400);
    }
  } catch (error) {
    return Service_Utils.createJsonResponse({ status: "error", message: error.toString() }, 500);
  }
}

function doPost(e) {
  try {
    const postData = JSON.parse(e.postData.contents);
    const action = postData.action;

    switch (action) {
      case 'createTask':
        const newTask = Service_Sheet.addTask(postData.payload);
        // Optional: Send Discord notification
        // Service_Notification.sendDiscord(newTask);
        return Service_Utils.createJsonResponse({ status: "success", data: newTask });
      case 'updateStatus':
        const updated = Service_Sheet.updateTaskStatus(postData.payload.id, postData.payload.status);
        return Service_Utils.createJsonResponse({ status: "success", data: updated });
      default:
        return Service_Utils.createJsonResponse({ status: "error", message: "Invalid action" }, 400);
    }
  } catch (error) {
    return Service_Utils.createJsonResponse({ status: "error", message: error.toString() }, 500);
  }
}
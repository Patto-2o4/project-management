/**
 * @fileOverview Entrypoint cho Web App.
 */
function doGet(e) {
  try {
    const rawData = getTableData(CONFIG.SHEET_NAME);
    const tasks = transformTasks(rawData);
    return createResponse({ status: "success", data: tasks });
  } catch (error) {
    return createResponse({ status: "error", message: error.message });
  }
}

function doPost(e) {
  try {
    const postData = JSON.parse(e.postData.contents);
    const { action, id, taskData } = postData;

    if (action === "update") {
      updateRowById(id, taskData);
    } else if (action === "create") {
      appendNewTask(taskData);
    }

    return createResponse({ status: "success" });
  } catch (error) {
    return createResponse({ status: "error", message: error.message });
  }
}

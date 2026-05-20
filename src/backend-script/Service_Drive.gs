/**
 * @fileOverview Module xử lý Google Drive 2 chiều.
 */

function getDriveStructure() {
  const root = DriveApp.getRootFolder();
  const folders = root.getFolders();
  const files = root.getFiles();
  
  const result = {
    folders: [],
    files: []
  };

  // Lấy 10 thư mục gần nhất
  let count = 0;
  while (folders.hasNext() && count < 10) {
    const f = folders.next();
    result.folders.push({
      id: f.getId(),
      name: f.getName(),
      items: "Đang tính toán..."
    });
    count++;
  }

  // Lấy 10 tệp gần nhất
  count = 0;
  while (files.hasNext() && count < 10) {
    const f = files.next();
    result.files.push({
      id: f.getId(),
      name: f.getName(),
      size: (f.getSize() / 1024 / 1024).toFixed(2) + " MB",
      date: f.getLastUpdated().toLocaleDateString(),
      type: f.getMimeType()
    });
    count++;
  }

  return result;
}

function syncItemName(id, newName, isFolder) {
  if (isFolder) {
    DriveApp.getFolderById(id).setName(newName);
  } else {
    DriveApp.getFileById(id).setName(newName);
  }
  return { status: "success", message: "Đã cập nhật tên trên Drive" };
}
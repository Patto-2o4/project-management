
/**
 * DRIVE SERVICE - QUẢN LÝ TỆP TIN
 */

function getDriveFilesList() {
  const files = [];
  const folders = DriveApp.getFolders();
  
  // Lấy danh sách thư mục (Giới hạn 10 để nhanh)
  let count = 0;
  while (folders.hasNext() && count < 5) {
    const folder = folders.next();
    files.push({
      id: folder.getId(),
      name: folder.getName(),
      type: 'folder',
      size: '--',
      date: folder.getLastUpdated().toLocaleDateString(),
      color: 'text-blue-500'
    });
    count++;
  }

  // Lấy danh sách tệp
  const driveFiles = DriveApp.getFiles();
  count = 0;
  while (driveFiles.hasNext() && count < 10) {
    const file = driveFiles.next();
    files.push({
      id: file.getId(),
      name: file.getName(),
      type: file.getMimeType().includes('image') ? 'image' : 'pdf',
      size: Math.round(file.getSize() / 1024) + ' KB',
      date: file.getLastUpdated().toLocaleDateString(),
      color: file.getMimeType().includes('image') ? 'text-emerald-500' : 'text-red-500'
    });
    count++;
  }

  return files;
}

function createNewFolder(name) {
  try {
    const folder = DriveApp.createFolder(name);
    return { success: true, id: folder.getId() };
  } catch (e) {
    return { success: false, error: e.toString() };
  }
}

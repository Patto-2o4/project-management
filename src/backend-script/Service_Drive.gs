
/**
 * Service_Drive.gs
 * Xử lý các thao tác chuyên sâu với Google Drive (2-way Sync logic).
 */

const DriveService = {
  /**
   * Lấy danh sách tệp và thư mục từ một thư mục cụ thể.
   * @param {string} folderId 
   */
  getFolderContents(folderId) {
    const folder = folderId ? DriveApp.getFolderById(folderId) : DriveApp.getRootFolder();
    const contents = {
      folders: [],
      files: []
    };

    const folders = folder.getFolders();
    while (folders.hasNext()) {
      const f = folders.next();
      contents.folders.push({
        id: f.id(),
        name: f.getName(),
        updatedAt: f.getLastUpdated().toISOString()
      });
    }

    const files = folder.getFiles();
    while (files.hasNext()) {
      const fi = files.next();
      contents.files.push({
        id: fi.getId(),
        name: fi.getName(),
        mimeType: fi.getMimeType(),
        size: fi.getSize(),
        updatedAt: fi.getLastUpdated().toISOString()
      });
    }

    return contents;
  },

  /**
   * Đổi tên một đối tượng trên Drive (Thư mục hoặc Tệp).
   */
  renameItem(id, newName, type) {
    if (type === 'folder') {
      DriveApp.getFolderById(id).setName(newName);
    } else {
      DriveApp.getFileById(id).setName(newName);
    }
    return { status: "success", message: "Đã đổi tên trên Drive" };
  },

  /**
   * Xóa đối tượng trên Drive.
   */
  deleteItem(id, type) {
    if (type === 'folder') {
      DriveApp.getFolderById(id).setTrashed(true);
    } else {
      DriveApp.getFileById(id).setTrashed(true);
    }
    return { status: "success", message: "Đã chuyển vào thùng rác Drive" };
  }
};

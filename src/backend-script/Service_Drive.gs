/**
 * Quản lý tệp tin trực tiếp trên Google Drive
 */

const Service_Drive = {
  getFiles: function(folderId) {
    const folder = folderId ? DriveApp.getFolderById(folderId) : DriveApp.getRootFolder();
    const files = folder.getFiles();
    const folders = folder.getFolders();
    
    let results = {
      files: [],
      folders: []
    };

    while (folders.hasNext()) {
      let f = folders.next();
      results.folders.push({
        id: f.getId(),
        name: f.getName(),
        items: '---'
      });
    }

    while (files.hasNext()) {
      let f = files.next();
      results.files.push({
        id: f.getId(),
        name: f.getName(),
        size: (f.getSize() / (1024 * 1024)).toFixed(2) + ' MB',
        date: Utilities.formatDate(f.getLastUpdated(), "GMT+7", "dd/MM/yyyy"),
        type: f.getMimeType()
      });
    }

    return results;
  }
};
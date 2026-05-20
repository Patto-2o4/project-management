
/**
 * Patto Drive v2 - Drive Service
 * Quản lý đồng bộ tệp tin 2 chiều.
 */

const DriveService = {
  getStructure: function() {
    const folders = DriveApp.getRootFolder().getFolders();
    const files = DriveApp.getRootFolder().getFiles();
    
    let result = { folders: [], files: [] };
    
    while (folders.hasNext()) {
      let f = folders.next();
      result.folders.push({ id: f.getId(), name: f.getName(), items: 'Check Drive' });
    }
    
    while (files.hasNext()) {
      let f = files.next();
      result.files.push({ 
        id: f.getId(), 
        name: f.getName(), 
        size: Math.round(f.getSize() / 1024 / 1024 * 10) / 10 + ' MB',
        date: Utilities.formatDate(f.getLastUpdated(), "GMT+7", "dd/MM/yyyy"),
        type: f.getMimeType()
      });
    }
    
    return result;
  },

  deleteItem: function(id) {
    const file = DriveApp.getFileById(id);
    file.setTrashed(true);
    return { status: 'success' };
  }
};

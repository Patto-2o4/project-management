/**
 * Tự động hóa thông báo (Discord & Email)
 */

const Service_Notification = {
  sendDiscord: function(message) {
    const props = PropertiesService.getScriptProperties();
    const url = props.getProperty('DISCORD_WEBHOOK');
    if (!url) return;

    const payload = {
      embeds: [{
        title: "Patto Drive v2 Update",
        description: message,
        color: 0x1a73e8,
        timestamp: new Date().toISOString()
      }]
    };

    UrlFetchApp.fetch(url, {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify(payload)
    });
  },

  sendEmail: function(task) {
    const email = Session.getActiveUser().getEmail();
    const subject = `[Patto] Task mới: ${task.title}`;
    const body = `Chào bạn,\n\nMột task mới đã được tạo:\n\nTiêu đề: ${task.title}\nMô tả: ${task.description}\nƯu tiên: ${task.priority}\n\nXem tại: ${Service_Sheet.getSpreadsheet().getUrl()}`;
    
    MailApp.sendEmail(email, subject, body);
  }
};
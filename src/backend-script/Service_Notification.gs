/**
 * Service xử lý thông báo tự động (Discord & Email)
 */

const Service_Notification = {
  
  /**
   * Gửi thông báo Task mới tới Discord Webhook
   */
  sendDiscordTaskNotification: function(task) {
    if (!CONFIG.DISCORD_WEBHOOK_URL) return;
    
    const payload = {
      embeds: [{
        title: "🚀 CÓ TASK MỚI: " + task.title,
        description: task.description,
        color: 5814783, // Indigo
        fields: [
          { name: "Ưu tiên", value: task.priority, inline: true },
          { name: "Ngày tạo", value: new Date().toLocaleString(), inline: true }
        ],
        footer: { text: "Patto Drive v2 - Automation System" }
      }]
    };
    
    UrlFetchApp.fetch(CONFIG.DISCORD_WEBHOOK_URL, {
      method: "post",
      contentType: "application/json",
      payload: JSON.stringify(payload)
    });
  },
  
  /**
   * Gửi Email xác nhận hệ thống đã nhận task
   */
  sendEmailConfirmation: function(task) {
    const userEmail = Session.getActiveUser().getEmail();
    const subject = "[Patto Drive] Xác nhận tạo Task: " + task.title;
    const body = `Chào bạn,\n\nHệ thống đã ghi nhận task mới của bạn.\nTiêu đề: ${task.title}\nChi tiết: ${task.description}\n\nDữ liệu đã được lưu an toàn tại Google Sheet của bạn.`;
    
    MailApp.sendEmail(userEmail, subject, body);
  }
};

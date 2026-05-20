
/**
 * Patto Drive v2 - Notification Service
 * Giao tiếp với Discord Webhook và Email.
 */

const NotificationService = {
  WEBHOOK_URL: 'YOUR_DISCORD_WEBHOOK_URL', // Cấu hình trong Settings Web App

  sendDiscordAlert: function(task) {
    if (!this.WEBHOOK_URL || this.WEBHOOK_URL === 'YOUR_DISCORD_WEBHOOK_URL') return;

    const payload = {
      embeds: [{
        title: "🚀 Task Mới: " + task.title,
        description: task.description,
        color: 16777215, // White
        fields: [
          { name: "Ưu tiên", value: task.priority, inline: true },
          { name: "Người tạo", value: Session.getActiveUser().getEmail(), inline: true }
        ],
        footer: { text: "Patto Drive v2 / " + new Date().toLocaleString() }
      }]
    };

    UrlFetchApp.fetch(this.WEBHOOK_URL, {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify(payload)
    });
  },

  sendEmailConfirm: function(task) {
    const email = Session.getActiveUser().getEmail();
    const subject = "[PATTO] Xác nhận tạo Task: " + task.title;
    const body = "Chào bạn,\n\nTask của bạn đã được ghi nhận vào hệ thống.\n\nChi tiết:\n- Tiêu đề: " + task.title + "\n- Trạng thái: Cần làm\n\nXem tại: " + ScriptApp.getService().getUrl();
    
    MailApp.sendEmail(email, subject, body);
  },

  handleDiscordClick: function(interactionData) {
    // Logic xử lý nút bấm từ Discord Interaction Endpoint
    return { type: 4, data: { content: "Task đã được cập nhật thành công!" } };
  }
};

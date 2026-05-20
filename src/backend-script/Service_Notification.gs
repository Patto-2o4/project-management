/**
 * @fileOverview Module xử lý thông báo đa kênh.
 */

const NOTIFY_COLORS = {
  SUCCESS: 3066993, // Green
  ERROR: 15158332, // Red
  INFO: 3447003    // Blue
};

function sendDiscordEmbed(title, description, color = NOTIFY_COLORS.INFO) {
  const url = CONFIG.DISCORD_WEBHOOK_URL;
  if (!url) throw new Error("Chưa cấu hình Discord Webhook URL");

  const payload = {
    embeds: [{
      title: title,
      description: description,
      color: color,
      timestamp: new Date().toISOString(),
      footer: { text: "Patto Drive v2 | Google Ecosystem" }
    }]
  };

  const options = {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify(payload)
  };

  UrlFetchApp.fetch(url, options);
}

function sendEmailAlert(subject, body) {
  const email = Session.getActiveUser().getEmail();
  MailApp.sendEmail(email, subject, body);
}
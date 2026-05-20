
"use client"

import Navigation from '@/components/Navigation';
import CodeDisplay from '@/components/CodeDisplay';
import { Terminal, Shield, MessageSquare, Clock, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function CodePage() {
  const codeGs = `/**
 * Google Apps Script: Zero-Cost Task Manager Backend
 * Phiên bản: 1.0 - Hỗ trợ Discord Webhook & Interactive Buttons
 */

const SHEET_NAME = "tasks";
const CONFIG_CELL = "B1"; // Discord Webhook URL

function doGet(e) {
  const action = e.parameter.action;
  if (action === "fetch") return fetchTasks();
  return ContentService.createTextOutput("Zero-Cost API is Live.").setMimeType(ContentService.MimeType.TEXT);
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    
    // Xử lý Interaction từ Discord (Button Click)
    if (data.type === 3) {
      const taskId = data.data.custom_id;
      updateTaskStatus(taskId, "done");
      return ContentService.createTextOutput(JSON.stringify({
        type: 4,
        data: { content: "✅ Task đã được đánh dấu Hoàn thành từ Discord!" }
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    // Xử lý tạo Task từ Web App
    if (data.action === "create") return createTask(data.data);
    if (data.action === "update") return updateTaskStatus(data.id, data.status);

  } catch (err) {
    return ContentService.createTextOutput("Error: " + err.toString());
  }
}

/**
 * DAILY BRIEF: Gửi tóm tắt công việc lúc 7:00 AM
 */
function sendDailyBrief() {
  const tasks = getActiveTasks();
  const webhookUrl = getDiscordWebhook();
  
  if (!webhookUrl || tasks.length === 0) return;
  
  const embed = {
    title: "☀️ BẢN TIN BUỔI SÁNG - " + new Date().toLocaleDateString('vi-VN'),
    description: "Dưới đây là các công việc cần xử lý hôm nay:",
    color: 6512891, // Indigo
    fields: tasks.slice(0, 10).map(t => ({
      name: (t.priority === "bug" ? "🔴 " : "🔹 ") + t.title,
      value: t.description.substring(0, 150) + "...",
      inline: false
    })),
    footer: { text: "Zero-Cost Tasker System" }
  };
  
  UrlFetchApp.fetch(webhookUrl, {
    method: "POST",
    contentType: "application/json",
    payload: JSON.stringify({
      content: "@everyone Chào buổi sáng! Hãy kiểm tra danh sách công việc.",
      embeds: [embed]
    })
  });
}

// --- HÀM BỔ TRỢ ---

function fetchTasks() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const values = sheet.getDataRange().getValues();
  const headers = values[0];
  const data = values.slice(1).map(row => {
    let obj = {};
    headers.forEach((h, i) => obj[h] = row[i]);
    return obj;
  });
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

function updateTaskStatus(id, status) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] == id) {
      sheet.getRange(i + 1, 3).setValue(status); // Cột 3 là Status
      break;
    }
  }
  return ContentService.createTextOutput("Success").setMimeType(ContentService.MimeType.TEXT);
}

function getDiscordWebhook() {
  const configSheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("config");
  return configSheet.getRange(CONFIG_CELL).getValue();
}

function getActiveTasks() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  return data.slice(1)
    .map(row => {
      let obj = {};
      headers.forEach((h, i) => obj[h] = row[i]);
      return obj;
    })
    .filter(t => t.status !== "done");
}`;

  return (
    <div className="min-h-screen pb-20">
      <Navigation />
      
      <header className="pt-32 pb-12 bg-secondary/10 border-b border-white/5">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-headline font-bold mb-4">Mã nguồn Backend</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Dán đoạn code này vào Google Apps Script để kích hoạt sức mạnh của Google Drive.
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-4 gap-12">
          <aside className="lg:col-span-1 space-y-6">
            <Alert className="bg-indigo-500/10 border-indigo-500/20">
              <Clock className="h-4 w-4 text-indigo-400" />
              <AlertTitle className="text-indigo-400 font-bold">Tự động hóa</AlertTitle>
              <AlertDescription className="text-xs opacity-70">
                Tạo một "Time-driven trigger" cho hàm <code>sendDailyBrief</code> chạy lúc 7:00 AM hàng ngày.
              </AlertDescription>
            </Alert>
            
            <div className="p-6 rounded-2xl border border-white/5 bg-secondary/20">
              <h3 className="font-bold mb-4 flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
                <MessageSquare className="w-4 h-4 text-primary" /> Webhooks
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Tạo sheet <code>config</code> và dán Discord Webhook URL vào ô <strong>B1</strong>.
              </p>
            </div>
          </aside>

          <div className="lg:col-span-3 space-y-12">
            <section>
              <div className="flex items-center gap-3 mb-6">
                <Terminal className="w-5 h-5 text-primary" />
                <h2 className="text-2xl font-headline font-bold">Code.gs</h2>
              </div>
              <CodeDisplay code={codeGs} language="javascript" title="Engine chính" />
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}

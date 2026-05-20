
"use client"

import Navigation from '@/components/Navigation';
import CodeDisplay from '@/components/CodeDisplay';
import { Terminal, Shield, MessageSquare, Clock, Info } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function CodePage() {
  const codeGs = `/**
 * Zero-Cost Tasker Backend (Engine V1.0)
 * Hạ tầng Database phi tập trung trên Google Drive
 */

const SHEET_NAME = "tasks";
const CONFIG_SHEET = "config";

function doGet(e) {
  const action = e.parameter.action;
  if (action === "fetch") return fetchTasks();
  return ContentService.createTextOutput("Zero-Cost API is Live.").setMimeType(ContentService.MimeType.TEXT);
}

/**
 * Xử lý Requests POST từ Web App và Discord Interactions
 */
function doPost(e) {
  try {
    const postData = e.postData.contents;
    const data = JSON.parse(postData);
    
    // 1. XỬ LÝ DISCORD INTERACTION (Nút bấm trên tin nhắn)
    if (data.type === 3) { // Interaction Type: Message Component
      const taskId = data.data.custom_id; // Giả định custom_id chính là Task ID
      updateTaskStatus(taskId, "done");
      
      return ContentService.createTextOutput(JSON.stringify({
        type: 4, // Callback Type: Channel Message with Source
        data: { 
          content: "✅ Task #" + taskId + " đã được hoàn thành trực tiếp từ Discord!" 
        }
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    // 2. XỬ LÝ LỆNH TỪ FRONTEND
    if (data.action === "create") return createTask(data.data);
    if (data.action === "update") return updateTaskStatus(data.id, data.status);

  } catch (err) {
    return ContentService.createTextOutput("Error: " + err.toString());
  }
}

/**
 * Gửi báo cáo hàng ngày (7:00 AM)
 */
function sendDailyBrief() {
  const tasks = getActiveTasks();
  const webhookUrl = getDiscordWebhook();
  
  if (!webhookUrl || tasks.length === 0) return;
  
  const embeds = [{
    title: "☀️ BẢN TIN BUỔI SÁNG - " + Utilities.formatDate(new Date(), "GMT+7", "dd/MM/yyyy"),
    description: "Dưới đây là các đầu việc cần xử lý hôm nay:",
    color: 6512891, // Indigo color
    fields: tasks.slice(0, 5).map(t => ({
      name: (t.priority === "bug" ? "🔴 " : t.priority === "feature" ? "🟣 " : "🔵 ") + t.title,
      value: t.description.substring(0, 100) + "...",
      inline: false
    })),
    footer: { text: "Hệ thống quản lý $0/tháng" }
  }];
  
  // Discord Component: Nút bấm hoàn thành cho Task đầu tiên (Demo)
  const components = [{
    type: 1,
    components: [{
      type: 2,
      label: "Hoàn thành Task #" + tasks[0].id,
      style: 3, // Green button
      custom_id: tasks[0].id
    }]
  }];
  
  UrlFetchApp.fetch(webhookUrl, {
    method: "POST",
    contentType: "application/json",
    payload: JSON.stringify({
      content: "@everyone Chào buổi sáng! Kiểm tra Kanban board nhé.",
      embeds: embeds,
      components: tasks.length > 0 ? components : []
    })
  });
}

// --- HÀM DATABASE ---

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
  const configSheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG_SHEET);
  return configSheet.getRange("B1").getValue();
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
    <div className="min-h-screen pb-20 bg-background">
      <Navigation />
      
      <header className="pt-32 pb-12 bg-indigo-500/5 border-b border-white/5">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-headline font-bold mb-4">Mã nguồn Backend</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Copy đoạn mã này vào Google Apps Script để kích hoạt hệ thống cơ sở dữ liệu phi tập trung.
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-4 gap-12">
          <aside className="lg:col-span-1 space-y-6">
            <Alert className="bg-indigo-500/10 border-indigo-500/20">
              <Clock className="h-4 w-4 text-indigo-400" />
              <AlertTitle className="text-indigo-400 font-bold text-xs uppercase tracking-widest">Tự động hóa</AlertTitle>
              <AlertDescription className="text-[11px] opacity-70 leading-relaxed">
                Thiết lập <strong>Time-driven trigger</strong> cho hàm <code>sendDailyBrief</code> chạy lúc 7:00 AM để nhận thông báo Discord.
              </AlertDescription>
            </Alert>
            
            <div className="p-6 rounded-2xl border border-white/10 bg-secondary/20">
              <h3 className="font-bold mb-4 flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                <MessageSquare className="w-4 h-4 text-primary" /> Webhooks
              </h3>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                Đừng quên tạo sheet <code>config</code> và dán link Webhook vào ô <strong>B1</strong> để hệ thống có thể gửi tin nhắn.
              </p>
            </div>
          </aside>

          <div className="lg:col-span-3">
            <Tabs defaultValue="code" className="w-full">
              <TabsList className="mb-6 bg-secondary/50 border border-white/5">
                <TabsTrigger value="code" className="text-xs">Code.gs</TabsTrigger>
                <TabsTrigger value="manifest" className="text-xs">appsscript.json</TabsTrigger>
              </TabsList>
              <TabsContent value="code">
                <div className="flex items-center gap-3 mb-6">
                  <Terminal className="w-5 h-5 text-primary" />
                  <h2 className="text-2xl font-headline font-bold">Logics xử lý chính</h2>
                </div>
                <CodeDisplay code={codeGs} language="javascript" title="Google Apps Script Engine" />
              </TabsContent>
              <TabsContent value="manifest">
                <CodeDisplay code={`{
  "timeZone": "Asia/Ho_Chi_Minh",
  "dependencies": {},
  "webapp": {
    "executeAs": "USER_DEPLOYING",
    "access": "ANYONE"
  },
  "exceptionLogging": "STACKDRIVER",
  "runtimeVersion": "V8"
}`} language="json" title="Manifest File" />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
    </div>
  );
}

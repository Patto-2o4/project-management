
"use client"

import Navigation from '@/components/Navigation';
import CodeDisplay from '@/components/CodeDisplay';
import { Button } from '@/components/ui/button';
import { ExternalLink, Terminal, Shield, MessageSquare, Clock } from 'lucide-react';

export default function CodePage() {
  const codeGs = `/**
 * Google Apps Script: Zero-Cost Task Manager Backend
 * Purpose: Handles Task CRUD, Discord Notifications, and Interactions
 */

const SHEET_NAME = "tasks";
const CONFIG_SHEET = "config";

function doGet(e) {
  const action = e.parameter.action;
  
  if (action === "fetch") return fetchTasks();
  if (action === "sync") return syncTask(e.parameter.id, e.parameter.status);
  
  return renderMessage("Task Manager API is Live.");
}

function doPost(e) {
  // Handle Discord Interactions (Buttons)
  try {
    const data = JSON.parse(e.postData.contents);
    
    // Discord Interaction Logic
    if (data.type === 3) { // Message Component (Button)
      const taskId = data.data.custom_id;
      updateTaskStatus(taskId, "done");
      
      return ContentService.createTextOutput(JSON.stringify({
        type: 4,
        data: { content: "✅ Task marked as Done directly from Discord!" }
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    // Web App Logic
    const payload = JSON.parse(e.postData.contents);
    if (payload.action === "create") return createTask(payload.data);
    
  } catch (err) {
    return renderMessage("Error: " + err.toString());
  }
}

/**
 * DAILY BRIEF: Send 7:00 AM Discord Notification
 * Setup: Run this function via Time-driven trigger
 */
function sendDailyBrief() {
  const tasks = getActiveTasks();
  const webhookUrl = getDiscordWebhook();
  
  if (!webhookUrl || tasks.length === 0) return;
  
  const embed = {
    title: "☀️ MORNING BRIEF - " + new Date().toLocaleDateString(),
    description: "Here are your pending tasks for today:",
    color: 5814783, // Indigo
    fields: tasks.map(t => ({
      name: t.priority === "bug" ? "🔴 " + t.title : "🔹 " + t.title,
      value: t.description.substring(0, 100) + "...",
      inline: false
    })),
    footer: { text: "Click below to complete tasks." }
  };
  
  // Interactive Buttons (Requires Discord Bot Auth, else use standard webhook)
  UrlFetchApp.fetch(webhookUrl, {
    method: "POST",
    contentType: "application/json",
    payload: JSON.stringify({
      content: "@everyone Daily task reminder!",
      embeds: [embed]
    })
  });
}

// --- HELPER FUNCTIONS ---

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
}

function updateTaskStatus(id, status) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] == id) {
      sheet.getRange(i + 1, 3).setValue(status); // Assuming 3rd column is status
      break;
    }
  }
}

function getDiscordWebhook() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG_SHEET);
  return sheet.getRange("B1").getValue(); // Assuming B1 has the URL
}

function renderMessage(msg) {
  return ContentService.createTextOutput(msg).setMimeType(ContentService.MimeType.TEXT);
}`;

  const manifestJson = `{
  "timeZone": "GMT",
  "dependencies": {},
  "exceptionLogging": "STACKDRIVER",
  "runtimeVersion": "V8",
  "webapp": {
    "executeAs": "USER_DEPLOYING",
    "access": "ANYONE"
  }
}`;

  return (
    <div className="min-h-screen pb-20">
      <Navigation />
      
      <header className="pt-32 pb-12 bg-secondary/30 border-b border-white/5">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-headline font-bold mb-4">The Backend Logic</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            This script transforms your Google Sheet into a powerful task engine with Discord triggers.
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1 space-y-6">
            <div className="p-6 rounded-xl border border-primary/20 bg-secondary/20">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" /> Automation
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Setup a <strong>Time-driven trigger</strong> in Apps Script to run <code>sendDailyBrief</code> every morning at 7:00 AM.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-white/5 bg-secondary/20">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-primary" /> Webhooks
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Create a <code>config</code> sheet with your Discord Webhook URL in cell <strong>B1</strong> to enable notifications.
              </p>
            </div>
          </aside>

          <div className="lg:col-span-3 space-y-12">
            <section>
              <div className="flex items-center gap-3 mb-6">
                <Terminal className="w-5 h-5 text-primary" />
                <h2 className="text-2xl font-headline font-bold">Code.gs</h2>
              </div>
              <CodeDisplay code={codeGs} language="javascript" title="Task Engine" />
            </section>

            <section>
              <div className="flex items-center gap-3 mb-6">
                <Shield className="w-5 h-5 text-primary" />
                <h2 className="text-2xl font-headline font-bold">appsscript.json</h2>
              </div>
              <CodeDisplay code={manifestJson} language="json" title="Manifest" />
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}

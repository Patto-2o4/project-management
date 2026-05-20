"use client"

import Navigation from '@/components/Navigation';
import CodeDisplay from '@/components/CodeDisplay';
import { Terminal, Shield, FileCode2, Command, Globe } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function CodePage() {
  const claspSetup = `# 1. Cài đặt clasp toàn cục
npm install -g @google/clasp

# 2. Đăng nhập Google (Dành cho Cloud Workstations)
# Copy link trả về dán vào trình duyệt, sau đó dán mã code vào terminal
clasp login --no-localhost --open-browser=false

# 3. Tạo mới và kết nối dự án Apps Script
clasp create --title "Patto_Drive_v2_Backend" --type webapp

# 4. Đẩy code từ thư mục src/backend-script lên Cloud
clasp push`;

  const apiSample = `// Ví dụ gọi API từ Frontend Next.js
const API_URL = "https://script.google.com/macros/s/.../exec";

// Cập nhật trạng thái Task (Optimistic UI)
const updateTask = async (id, newStatus) => {
  const response = await fetch(API_URL, {
    method: 'POST',
    body: JSON.stringify({
      action: 'update',
      id: id,
      status: newStatus,
      updatedAt: new Date().toISOString()
    })
  });
  return await response.json();
};`;

  return (
    <div className="min-h-screen pb-20 bg-background">
      <Navigation />
      
      <header className="pt-32 pb-12 bg-indigo-500/5 border-b border-white/5">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-headline font-bold mb-4">Môi trường Clasp & Backend</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Sử dụng Clasp để đồng bộ mã nguồn Backend Patto Drive v2 trực tiếp từ môi trường phát triển Cloud.
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-4 gap-12">
          <aside className="lg:col-span-1 space-y-6">
            <Alert className="bg-indigo-500/10 border-indigo-500/20">
              <Command className="h-4 w-4 text-indigo-400" />
              <AlertTitle className="text-indigo-400 font-bold text-xs uppercase tracking-widest">Lưu ý Cloud Login</AlertTitle>
              <AlertDescription className="text-[11px] opacity-70 leading-relaxed">
                Khi dùng Cloud Workstations, bạn <strong>bắt buộc</strong> dùng cờ <code>--no-localhost</code> để lấy mã xác thực thủ công.
              </AlertDescription>
            </Alert>
            
            <div className="p-6 rounded-2xl border border-white/10 bg-secondary/20">
              <h3 className="font-bold mb-4 flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                <FileCode2 className="w-4 h-4 text-primary" /> Folder Structure
              </h3>
              <ul className="text-[11px] space-y-3 opacity-70">
                <li>• <strong>src/backend-script/</strong>: Toàn bộ code .gs</li>
                <li>• <strong>.claspignore</strong>: File lọc dữ liệu đẩy</li>
                <li>• <strong>src/app/</strong>: Giao diện Next.js (Bị bỏ qua khi push)</li>
              </ul>
            </div>
          </aside>

          <div className="lg:col-span-3">
            <Tabs defaultValue="setup" className="w-full">
              <TabsList className="mb-6 bg-secondary/50 border border-white/5">
                <TabsTrigger value="setup" className="text-xs">Setup Clasp</TabsTrigger>
                <TabsTrigger value="api" className="text-xs">API Frontend</TabsTrigger>
                <TabsTrigger value="ignore" className="text-xs">.claspignore</TabsTrigger>
              </TabsList>
              <TabsContent value="setup">
                <div className="flex items-center gap-3 mb-6">
                  <Terminal className="w-5 h-5 text-primary" />
                  <h2 className="text-2xl font-headline font-bold">Quy trình đồng bộ Cloud</h2>
                </div>
                <CodeDisplay code={claspSetup} language="bash" title="Terminal Setup" />
              </TabsContent>
              <TabsContent value="api">
                <div className="flex items-center gap-3 mb-6">
                  <Globe className="w-5 h-5 text-primary" />
                  <h2 className="text-2xl font-headline font-bold">Kết nối Frontend</h2>
                </div>
                <CodeDisplay code={apiSample} language="javascript" title="Fetch API Pattern" />
              </TabsContent>
              <TabsContent value="ignore">
                <CodeDisplay code={`# Bỏ qua toàn bộ Next.js để tránh nặng API\n**/*\n!src/backend-script/\n!src/backend-script/*.gs\n!src/backend-script/appsscript.json`} language="text" title=".claspignore" />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
    </div>
  );
}
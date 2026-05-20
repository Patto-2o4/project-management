"use client"

import Navigation from '@/components/Navigation';
import CodeDisplay from '@/components/CodeDisplay';
import { Terminal, FileCode2, Command, Globe } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function CodePage() {
  const claspSetup = `# 1. Cài đặt clasp toàn cục
npm install -g @google/clasp

# 2. Đăng nhập Google (Dành cho Cloud Workstations)
clasp login --no-localhost --open-browser=false

# 3. Tạo mới dự án Apps Script
clasp create --title "Patto_Drive_v2_Backend" --type webapp

# 4. Đẩy code lên Cloud
clasp push`;

  return (
    <div className="min-h-screen pb-20 bg-background">
      <Navigation />
      
      <header className="pt-24 pb-10 border-b border-white/5">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-2">Backend & Clasp</h1>
          <p className="text-sm text-muted-foreground">Đồng bộ mã nguồn trực tiếp từ máy tính lên Google Apps Script.</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1 space-y-4">
            <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
              <div className="flex items-center gap-2 mb-2 text-primary">
                <Command className="w-4 h-4" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Lưu ý Cloud</span>
              </div>
              <p className="text-[11px] leading-relaxed text-muted-foreground">
                Sử dụng <code>--no-localhost</code> nếu bạn đang code trên môi trường Cloud để nhận mã xác thực thủ công.
              </p>
            </div>
            
            <div className="p-4 rounded-lg border border-white/5 bg-secondary/30">
              <div className="flex items-center gap-2 mb-3 text-muted-foreground">
                <FileCode2 className="w-4 h-4" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Thư mục</span>
              </div>
              <ul className="text-[11px] space-y-2 text-muted-foreground">
                <li>• <b>src/backend-script/</b>: Mã nguồn .gs</li>
                <li>• <b>.claspignore</b>: File loại trừ code web</li>
              </ul>
            </div>
          </aside>

          <div className="lg:col-span-3">
            <Tabs defaultValue="setup" className="w-full">
              <TabsList className="bg-secondary/50 border border-white/5 mb-6">
                <TabsTrigger value="setup" className="text-xs">Setup Clasp</TabsTrigger>
                <TabsTrigger value="backend" className="text-xs">Mã nguồn Backend</TabsTrigger>
              </TabsList>
              
              <TabsContent value="setup">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-primary" /> Quy trình Setup
                </h2>
                <CodeDisplay code={claspSetup} language="bash" title="Terminal commands" />
              </TabsContent>
              
              <TabsContent value="backend">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Globe className="w-5 h-5 text-primary" /> API_Main.gs
                </h2>
                <CodeDisplay code={`function doGet(e) {\n  return Utils.createJsonResponse({ status: "success", data: "Patto Drive v2 is Online" });\n}`} language="javascript" title="Main Entrypoint" />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
    </div>
  );
}
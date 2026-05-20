"use client"

import Navigation from '@/components/Navigation';
import CodeDisplay from '@/components/CodeDisplay';
import { Terminal, FileCode2, Command, Globe, Info } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function CodePage() {
  const claspSetup = `# 1. Cài đặt clasp toàn cục
npm install -g @google/clasp

# 2. Đăng nhập Google (Dành cho Cloud Workstations)
clasp login --no-localhost --open-browser=false

# 3. Tạo dự án kết nối
clasp create --title "Patto_Drive_v2_Backend" --type webapp

# 4. Đẩy code từ src/backend-script/ lên Cloud
clasp push`;

  const backendCode = `/**
 * Entry point for the Patto Drive v2 API
 */
function doGet(e) {
  const action = e.parameter.action || 'getTasks';
  // ... Logic xử lý GET ...
}

function doPost(e) {
  const postData = JSON.parse(e.postData.contents);
  // ... Logic xử lý POST ...
}`;

  return (
    <div className="min-h-screen pb-20 bg-[#F8F9FA]">
      <Navigation />
      
      <header className="pt-24 pb-10 border-b border-slate-100 bg-white">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-extrabold text-slate-900">Backend & Clasp</h1>
          <p className="text-sm text-slate-500 font-medium">Đồng bộ mã nguồn trực tiếp từ dự án này lên Google Apps Script.</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1 space-y-4">
            <Alert className="bg-blue-50 border-blue-100 rounded-2xl">
              <Command className="w-4 h-4 text-blue-600" />
              <AlertTitle className="text-xs font-bold uppercase tracking-widest text-blue-600">Lưu ý Cloud</AlertTitle>
              <AlertDescription className="text-[11px] leading-relaxed text-blue-700 mt-1">
                Sử dụng <code>--no-localhost</code> vì bạn đang code trên môi trường Cloud. Copy link được cung cấp vào trình duyệt để lấy mã xác thực.
              </AlertDescription>
            </Alert>
            
            <div className="p-5 rounded-2xl border border-slate-100 bg-white shadow-sm">
              <div className="flex items-center gap-2 mb-3 text-slate-400">
                <FileCode2 className="w-4 h-4" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Cấu trúc thư mục</span>
              </div>
              <ul className="text-[11px] space-y-2 text-slate-600 font-medium">
                <li>• <b className="text-slate-900">src/backend-script/</b>: Mã nguồn .gs</li>
                <li>• <b className="text-slate-900">.claspignore</b>: File loại trừ Next.js</li>
                <li>• <b className="text-slate-900">appsscript.json</b>: Cấu hình manifest</li>
              </ul>
            </div>
          </aside>

          <div className="lg:col-span-3">
            <Tabs defaultValue="setup" className="w-full">
              <TabsList className="bg-slate-100 p-1 rounded-xl mb-6">
                <TabsTrigger value="setup" className="text-xs rounded-lg px-6 font-bold">1. Setup Clasp</TabsTrigger>
                <TabsTrigger value="backend" className="text-xs rounded-lg px-6 font-bold">2. Xem Mã Nguồn</TabsTrigger>
              </TabsList>
              
              <TabsContent value="setup" className="space-y-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                  <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-slate-900">
                    <Terminal className="w-5 h-5 text-blue-600" /> Quy trình Triển khai
                  </h2>
                  <CodeDisplay code={claspSetup} language="bash" title="Terminal commands" />
                  <div className="mt-6 p-4 rounded-xl bg-amber-50 border border-amber-100 flex gap-3">
                    <Info className="w-5 h-5 text-amber-600 flex-shrink-0" />
                    <p className="text-xs text-amber-700 font-medium leading-relaxed">
                      Lệnh <code>clasp push</code> sẽ tự động đọc file <code>.claspignore</code> để chỉ đẩy mã nguồn trong <code>src/backend-script/</code> lên Drive, bỏ qua toàn bộ code Next.js nặng nề.
                    </p>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="backend">
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                  <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-slate-900">
                    <Globe className="w-5 h-5 text-blue-600" /> API_Main.gs
                  </h2>
                  <CodeDisplay code={backendCode} language="javascript" title="Main Entrypoint (Pre-configured)" />
                  <p className="mt-4 text-xs text-slate-500 italic">
                    * Mã nguồn đầy đủ đã có sẵn trong thư mục <code>src/backend-script/</code> của bạn.
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
    </div>
  );
}
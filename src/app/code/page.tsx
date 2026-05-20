"use client"

import Navigation from '@/components/Navigation';
import CodeDisplay from '@/components/CodeDisplay';
import { Terminal, FileCode2, Command, Globe, Info, ExternalLink, Zap } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from '@/components/ui/button';

export default function CodePage() {
  const claspSetup = `# 1. Cài đặt clasp toàn cục
npm install -g @google/clasp

# 2. Đăng nhập Google (Dành cho Cloud Workstations)
clasp login --no-localhost --open-browser=false

# 3. Tạo dự án kết nối
clasp create --title "Patto_Drive_v2_Backend" --type webapp

# 4. Đẩy code từ src/backend-script/ lên Cloud
clasp push`;

  const manifestCode = `{
  "timeZone": "Asia/Ho_Chi_Minh",
  "dependencies": {},
  "webapp": {
    "executeAs": "USER_DEPLOYING",
    "access": "ANYONE_ANONYMOUS"
  },
  "exceptionLogging": "STACKDRIVER",
  "runtimeVersion": "V8"
}`;

  return (
    <div className="min-h-screen pb-20 bg-[#F8F9FA]">
      <Navigation />
      
      <header className="pt-24 pb-10 border-b border-slate-100 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Deployment Center</h1>
              <p className="text-sm text-slate-500 font-medium mt-1">Triển khai Backend lên Google Apps Script bằng Clasp.</p>
            </div>
            <Button asChild variant="outline" className="rounded-xl border-slate-200 font-bold">
              <a href="https://script.google.com/home" target="_blank" className="flex items-center gap-2">
                GAS Home <ExternalLink className="w-4 h-4" />
              </a>
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1 space-y-4">
            <Alert className="bg-blue-50 border-blue-100 rounded-2xl">
              <Zap className="w-4 h-4 text-blue-600" />
              <AlertTitle className="text-xs font-bold uppercase tracking-widest text-blue-600">Lưu ý Cloud</AlertTitle>
              <AlertDescription className="text-[11px] leading-relaxed text-blue-700 mt-1">
                Sử dụng <code>--no-localhost</code> vì bạn đang code trên môi trường Cloud. Copy link được cung cấp vào trình duyệt để lấy mã xác thực.
              </AlertDescription>
            </Alert>
            
            <div className="p-5 rounded-2xl border border-slate-100 bg-white shadow-sm">
              <div className="flex items-center gap-2 mb-3 text-slate-400">
                <FileCode2 className="w-4 h-4" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Thư mục Backend</span>
              </div>
              <ul className="text-[11px] space-y-2 text-slate-600 font-medium">
                <li>• <b className="text-slate-900">API_Main.gs</b>: Router chính</li>
                <li>• <b className="text-slate-900">Service_Sheet.gs</b>: DB Logic</li>
                <li>• <b className="text-slate-900">Service_Drive.gs</b>: File Logic</li>
                <li>• <b className="text-slate-900">Service_Notification.gs</b>: Discord</li>
              </ul>
            </div>
          </aside>

          <div className="lg:col-span-3">
            <Tabs defaultValue="setup" className="w-full">
              <TabsList className="bg-slate-100 p-1 rounded-xl mb-6">
                <TabsTrigger value="setup" className="text-xs rounded-lg px-6 font-bold">1. Setup Clasp</TabsTrigger>
                <TabsTrigger value="manifest" className="text-xs rounded-lg px-6 font-bold">2. Manifest Config</TabsTrigger>
              </TabsList>
              
              <TabsContent value="setup" className="space-y-6">
                <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-slate-900">
                    <Terminal className="w-5 h-5 text-blue-600" /> Quy trình Triển khai $0
                  </h2>
                  <CodeDisplay code={claspSetup} language="bash" title="Terminal commands" />
                  
                  <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-5 rounded-2xl bg-amber-50 border border-amber-100">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-amber-600 mb-2">Bước quan trọng</h4>
                      <p className="text-[11px] text-amber-700 font-medium leading-relaxed">
                        Mở Google Apps Script API tại <a href="https://script.google.com/home/usersettings" target="_blank" className="underline">User Settings</a> và bật trạng thái <b>ON</b> để Clasp có quyền ghi file.
                      </p>
                    </div>
                    <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-slate-600 mb-2">Sau khi Push</h4>
                      <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
                        Vào dashboard GAS, chọn <b>Deploy > New Deployment</b> để lấy URL Web App dán vào cài đặt Frontend.
                      </p>
                    </div>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="manifest">
                <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
                  <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-slate-900">
                    <Globe className="w-5 h-5 text-blue-600" /> appsscript.json
                  </h2>
                  <p className="text-sm text-slate-500 mb-6 font-medium">File cấu hình bắt buộc để xác định quyền hạn của Web App.</p>
                  <CodeDisplay code={manifestCode} language="json" title="Manifest (Auto-pushed)" />
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
    </div>
  );
}
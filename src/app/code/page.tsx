"use client"

import Navigation from '@/components/Navigation';
import CodeDisplay from '@/components/CodeDisplay';
import { Terminal, Shield, MessageSquare, Clock, Info, FileCode2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function CodePage() {
  const codeModular = `/**
 * MODULE 1: Config.gs
 * Lưu trữ các hằng số và cấu hình tập trung.
 */
const CONFIG = {
  SHEET_ID: "ID_GOOGLE_SHEET_CUA_BAN", // <<< THAY THẾ ID CỦA BẠN VÀO ĐÂY
  SHEET_NAME_PROJECTS: "projects"
};

/**
 * MODULE 2: Service_Sheet.gs
 * Trừu tượng hóa mọi tương tác với Google Sheet.
 */
function getRawDataFromSheet(sheetName) {
  const ss = SpreadsheetApp.openById(CONFIG.SHEET_ID);
  const sheet = ss.getSheetByName(sheetName);
  if (!sheet) throw new Error("Không tìm thấy sheet: " + sheetName);
  return sheet.getDataRange().getValues();
}

/**
 * MODULE 3: Service_DataTransformer.gs
 * Bộ não xử lý: Chuyển đổi dữ liệu thô sang JSON cấu trúc.
 */
function transformProjectData(rawData) {
  if (!rawData || rawData.length === 0) return [];
  
  const headers = rawData[0];
  return rawData.slice(1).map(row => {
    let obj = {};
    headers.forEach((h, i) => {
      let val = row[i];
      
      // Chuyển đổi tools (chuỗi phẩy -> mảng)
      if (h === 'tools' && typeof val === 'string') {
        val = val.split(',').map(s => s.trim());
      }
      
      // Parse JSON fields (process_json, technicalSpecs_json)
      if ((h === 'process_json' || h === 'technicalSpecs_json') && typeof val === 'string') {
        try {
          val = JSON.parse(val);
        } catch (e) {
          val = h === 'process_json' ? [] : {};
        }
      }
      
      // Chuyển đổi Boolean (TRUE/FALSE từ Sheet)
      if (h === 'isFeatured') {
        val = String(val).toUpperCase() === 'TRUE';
      }
      
      obj[h] = val;
    });
    return obj;
  });
}

/**
 * MODULE 4: Utils.gs
 * Các hàm tiện ích dùng chung (Response, CORS).
 */
function createJsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON)
    .addHeader("Access-Control-Allow-Origin", "*"); // Cho phép CORS
}

/**
 * MODULE 5: API_Main.gs
 * Entrypoint điều phối luồng hoạt động của API.
 */
function doGet(e) {
  try {
    // 1. Lấy dữ liệu thô
    const rawData = getRawDataFromSheet(CONFIG.SHEET_NAME_PROJECTS);
    
    // 2. Chuyển đổi sang JSON cấu trúc
    const transformedData = transformProjectData(rawData);
    
    // 3. Trả về Response
    return createJsonResponse(transformedData);
    
  } catch (error) {
    Logger.log(error);
    return createJsonResponse({
      status: "error",
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
}`;

  return (
    <div className="min-h-screen pb-20 bg-background">
      <Navigation />
      
      <header className="pt-32 pb-12 bg-indigo-500/5 border-b border-white/5">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-headline font-bold mb-4">Kiến Trúc Modular API</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Hệ thống được chia thành 5 module riêng biệt để đảm bảo code sạch sẽ và dễ bảo trì.
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-4 gap-12">
          <aside className="lg:col-span-1 space-y-6">
            <Alert className="bg-indigo-500/10 border-indigo-500/20">
              <Shield className="h-4 w-4 text-indigo-400" />
              <AlertTitle className="text-indigo-400 font-bold text-xs uppercase tracking-widest">Bảo mật</AlertTitle>
              <AlertDescription className="text-[11px] opacity-70 leading-relaxed">
                Khi deploy Web App, hãy chọn <strong>Execute as: Me</strong> và <strong>Access: Anyone</strong> để kích hoạt Public API.
              </AlertDescription>
            </Alert>
            
            <div className="p-6 rounded-2xl border border-white/10 bg-secondary/20">
              <h3 className="font-bold mb-4 flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                <FileCode2 className="w-4 h-4 text-primary" /> Module List
              </h3>
              <ul className="text-[11px] space-y-3 opacity-70">
                <li>• <strong>API_Main.gs</strong>: Điều phối luồng.</li>
                <li>• <strong>Service_Sheet.gs</strong>: Đọc dữ liệu thô.</li>
                <li>• <strong>Service_DataTransformer.gs</strong>: Brain logic.</li>
                <li>• <strong>Utils.gs</strong>: JSON & CORS.</li>
                <li>• <strong>Config.gs</strong>: Cấu hình ID/Name.</li>
              </ul>
            </div>
          </aside>

          <div className="lg:col-span-3">
            <Tabs defaultValue="code" className="w-full">
              <TabsList className="mb-6 bg-secondary/50 border border-white/5">
                <TabsTrigger value="code" className="text-xs">Mã Nguồn Module (.gs)</TabsTrigger>
                <TabsTrigger value="manifest" className="text-xs">appsscript.json</TabsTrigger>
              </TabsList>
              <TabsContent value="code">
                <div className="flex items-center gap-3 mb-6">
                  <Terminal className="w-5 h-5 text-primary" />
                  <h2 className="text-2xl font-headline font-bold">Mã nguồn đồng bộ</h2>
                </div>
                <CodeDisplay code={codeModular} language="javascript" title="Modular CMS Engine" />
              </TabsContent>
              <TabsContent value="manifest">
                <CodeDisplay code={`{
  "timeZone": "Asia/Ho_Chi_Minh",
  "dependencies": {},
  "webapp": {
    "executeAs": "USER_DEPLOYING",
    "access": "ANYONE_ANONYMOUS"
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

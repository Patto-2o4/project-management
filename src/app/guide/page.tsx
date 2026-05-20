
import Navigation from '@/components/Navigation';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2, ArrowRight, Lightbulb, ShieldAlert, Key } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function GuidePage() {
  const steps = [
    {
      title: "Cấu hình Google Cloud (Quan trọng nhất)",
      description: "Truy cập Google Cloud Console, tạo dự án và lấy mã Client ID để khắc phục lỗi 401.",
      details: "Bạn cần thêm http://localhost:9002 vào mục 'Authorized JavaScript origins' trong cấu hình OAuth."
    },
    {
      title: "Tạo Google Sheet Database",
      description: "Tạo một file Google Sheet mới và đặt tên các cột tại dòng 1: id, title, description, status, priority, updatedAt.",
      details: "Hệ thống sẽ dùng file này như một Headless CMS miễn phí."
    },
    {
      title: "Mở Trình biên tập Script",
      description: "Trong Google Sheet, chọn Tiện ích mở rộng > Apps Script. Đây là nơi bạn sẽ dán code backend.",
      details: "Hãy sử dụng lệnh 'clasp push' từ máy tính để đẩy code tự động và an toàn."
    },
    {
      title: "Triển khai Web App",
      description: "Chọn Triển khai > Triển khai mới. Loại là 'Ứng dụng web'. Đặt quyền truy cập là 'Mọi người'.",
      details: "Copy URL nhận được dán vào Discord Webhook để nhận thông báo 2 chiều."
    }
  ];

  return (
    <div className="min-h-screen pb-20 bg-white">
      <Navigation />
      
      <header className="pt-32 pb-16 border-b border-slate-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Hướng dẫn triển khai</h1>
            <p className="text-lg text-slate-500 font-medium leading-relaxed">
              Làm theo các bước dưới đây để thiết lập hệ thống quản lý công việc $0 hoàn chỉnh.
            </p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Cảnh báo cấu hình OAuth */}
          <div className="mb-12 p-6 rounded-2xl bg-amber-50 border border-amber-100 flex gap-4">
            <ShieldAlert className="w-8 h-8 text-amber-600 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-amber-900 mb-1">Tránh lỗi Authorization (401)</h3>
              <p className="text-sm text-amber-700 leading-relaxed">
                Ứng dụng yêu cầu <b>Google Client ID</b> hợp lệ để đăng nhập. Bạn PHẢI thay thế mã placeholder trong file <code>src/app/layout.tsx</code> bằng mã của riêng bạn trước khi sử dụng.
              </p>
            </div>
          </div>

          <div className="space-y-12">
            {steps.map((step, idx) => (
              <div key={idx} className="flex gap-8 relative group">
                <div className="flex-shrink-0 w-12 h-12 rounded-2xl blue-gradient flex items-center justify-center text-white font-bold shadow-lg shadow-blue-100">
                  {idx + 1}
                </div>
                <div className="flex-grow">
                  <div className="p-8 rounded-3xl border border-slate-100 bg-white hover:shadow-xl hover:shadow-slate-100/50 transition-all">
                    <h3 className="text-xl font-bold mb-3 text-slate-900">{step.title}</h3>
                    <p className="text-slate-500 mb-6 text-sm leading-relaxed font-medium">
                      {step.description}
                    </p>
                    <div className="p-4 rounded-2xl bg-slate-50 flex items-start gap-3 border border-slate-100">
                      <Key className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                      <p className="text-[11px] text-slate-600 font-bold uppercase tracking-wider">{step.details}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 p-12 rounded-[2.5rem] blue-gradient text-center text-white shadow-2xl shadow-blue-200">
            <h2 className="text-3xl font-extrabold mb-4">Bạn đã sẵn sàng?</h2>
            <p className="text-white/80 mb-10 max-w-lg mx-auto text-sm font-medium">
              Lấy mã nguồn Backend được tối ưu hóa để triển khai ngay lập tức lên Google Apps Script.
            </p>
            <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-slate-50 rounded-full px-12 h-14 font-bold shadow-xl">
              <Link href="/code" className="flex items-center gap-2">
                Lấy Mã Nguồn Backend <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}


import Navigation from '@/components/Navigation';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2, ArrowRight, Lightbulb } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function GuidePage() {
  const steps = [
    {
      title: "Tạo Google Sheet",
      description: "Tạo một file Google Sheet mới và đặt tên các cột tại dòng 1: id, title, description, status, priority, updatedAt.",
      details: "Tên Sheet nên đặt là 'tasks' để tương thích với code mẫu."
    },
    {
      title: "Mở Trình biên tập Script",
      description: "Trong Google Sheet, chọn Tiện ích mở rộng > Apps Script. Đây là nơi bạn sẽ dán code backend.",
      details: "Hãy xóa hết code mặc định (hàm myFunction) trước khi dán."
    },
    {
      title: "Dán Code Module hóa",
      description: "Copy mã nguồn từ trang 'Lấy Code' của chúng tôi. Chia thành các file tương ứng trong Apps Script để dễ quản lý.",
      details: "Đừng quên thay SHEET_ID trong file Config.gs bằng ID file Sheet của bạn."
    },
    {
      title: "Triển khai Web App",
      description: "Chọn Triển khai > Triển khai mới. Loại là 'Ứng dụng web'. Đặt quyền truy cập là 'Mọi người'.",
      details: "Copy URL web app nhận được và dán vào trang Cài đặt trên ứng dụng này."
    }
  ];

  return (
    <div className="min-h-screen pb-20">
      <Navigation />
      
      <header className="pt-32 pb-12 bg-secondary/20 border-b border-white/5">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold mb-4">Hướng dẫn cài đặt</h1>
            <p className="text-lg text-muted-foreground">
              Chỉ mất 5 phút để bạn có một hệ thống quản lý công việc chuyên nghiệp với chi phí $0.
            </p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-10">
            {steps.map((step, idx) => (
              <div key={idx} className="flex gap-8 relative">
                {idx !== steps.length - 1 && (
                  <div className="absolute left-[24px] top-[50px] bottom-[-40px] w-px bg-white/10"></div>
                )}
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-primary font-bold">
                  {idx + 1}
                </div>
                <div className="flex-grow">
                  <div className="p-6 rounded-xl border border-white/5 bg-secondary/10">
                    <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                      {step.title}
                      {idx === steps.length - 1 && <CheckCircle2 className="w-5 h-5 text-green-500" />}
                    </h3>
                    <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                      {step.description}
                    </p>
                    <div className="p-4 rounded-lg bg-primary/5 border border-primary/10 flex items-start gap-3">
                      <Lightbulb className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-primary/80 italic">{step.details}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 p-10 rounded-2xl bg-gradient-to-br from-primary/10 to-transparent border border-white/5 text-center">
            <h2 className="text-2xl font-bold mb-4">Bạn đã sẵn sàng?</h2>
            <p className="text-muted-foreground mb-8 max-w-lg mx-auto text-sm">
              Mã nguồn đã được module hóa sẵn sàng để bạn triển khai ngay lập tức.
            </p>
            <Button asChild size="lg" className="bg-primary text-white hover:bg-primary/90">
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

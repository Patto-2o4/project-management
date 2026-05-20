
import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Zap, ShieldCheck, Share2, ArrowRight, Database, Code2, LayoutDashboard, Send } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const features = [
    {
      title: "Quản lý Kanban",
      desc: "Kéo thả mượt mà với Optimistic UI, cập nhật 0ms trễ.",
      icon: LayoutDashboard,
      color: "text-blue-400"
    },
    {
      title: "Task Templates",
      desc: "Mẫu Bug, Feature, Meeting điền sẵn cấu trúc Markdown.",
      icon: Send,
      color: "text-purple-400"
    },
    {
      title: "Backend Module",
      desc: "Code sạch sẽ, dễ bảo trì, đồng bộ qua clasp CLI.",
      icon: Code2,
      color: "text-indigo-400"
    },
    {
      title: "Discord Sync",
      desc: "Gửi báo cáo và tương tác qua nút bấm Discord hàng ngày.",
      icon: Share2,
      color: "text-green-400"
    },
    {
      title: "Headless CMS $0",
      desc: "Dùng Google Sheets làm DB, không tốn phí duy trì server.",
      icon: Database,
      color: "text-orange-400"
    },
    {
      title: "Bảo mật Drive",
      desc: "Dữ liệu nằm trong Drive của bạn, không lo bị lộ data tập trung.",
      icon: ShieldCheck,
      color: "text-red-400"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-grow pt-24 pb-16">
        <section className="container mx-auto px-4 mb-20">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 mb-6 px-3 py-1 rounded bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-widest">
              <Zap className="w-3 h-3 fill-primary" /> Patto Drive v2 - Zero Cost Engine
            </div>
            <h1 className="text-4xl sm:text-6xl font-bold mb-6 leading-tight">
              Quản lý công việc <br /> 
              <span className="text-primary">Phi tập trung hiệu năng cao.</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed max-w-2xl">
              Hệ thống Task Manager tinh gọn dành cho Developer. Tận dụng hạ tầng Google Drive để tạo ra một Headless CMS cá nhân hóa với chi phí $0/tháng.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="px-8 font-bold text-xs uppercase tracking-widest">
                <Link href="/dashboard" className="flex items-center gap-2">
                  Vào Workspace <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="px-8 font-bold text-xs uppercase tracking-widest border-white/10">
                <Link href="/guide">Xem Hướng Dẫn</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-16 border-t border-white/5">
          <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground mb-12 text-center">Các tính năng cốt lõi</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div key={i} className="p-8 rounded-xl border border-white/5 bg-secondary/20 hover:bg-secondary/30 transition-colors">
                <f.icon className={`w-8 h-8 ${f.color} mb-6`} />
                <h3 className="font-bold text-lg mb-3">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 py-10 bg-black/20 text-center">
        <p className="text-[10px] text-muted-foreground uppercase tracking-[0.3em]">
          &copy; {new Date().getFullYear()} Patto Drive v2 - Zero Server Cost Framework
        </p>
      </footer>
    </div>
  );
}

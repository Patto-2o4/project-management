
import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Zap, ShieldCheck, Share2, ArrowRight, Database, Code2, LayoutDashboard, Send, Mail } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const features = [
    {
      title: "Quản lý Kanban",
      desc: "Kéo thả mượt mà với Optimistic UI, tự động Rollback khi mất kết nối.",
      icon: LayoutDashboard,
      color: "text-blue-400"
    },
    {
      title: "Task Templates",
      desc: "Mẫu Bug, Feature, Meeting điền sẵn cấu trúc Markdown 0 ma sát.",
      icon: Send,
      color: "text-purple-400"
    },
    {
      title: "Tự động hóa Email",
      desc: "Gửi email xác nhận ngay lập tức cho người dùng khi task được tạo.",
      icon: Mail,
      color: "text-indigo-400"
    },
    {
      title: "Discord Sync",
      desc: "Tương tác 2 chiều: Nhận báo cáo và bấm nút Hoàn thành trực tiếp trên Discord.",
      icon: Share2,
      color: "text-green-400"
    },
    {
      title: "Headless CMS $0",
      desc: "Dùng Google Sheets làm DB, dữ liệu phi tập trung về Drive cá nhân.",
      icon: Database,
      color: "text-orange-400"
    },
    {
      title: "Bảo mật Tuyệt đối",
      desc: "Dữ liệu nằm trong quyền kiểm soát của bạn, hacker không có mục tiêu tập trung.",
      icon: ShieldCheck,
      color: "text-red-400"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-grow pt-24 pb-16">
        <section className="container mx-auto px-4 mb-20 text-center sm:text-left">
          <div className="max-w-4xl mx-auto sm:mx-0">
            <div className="inline-flex items-center gap-2 mb-6 px-3 py-1 rounded bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-widest">
              <Zap className="w-3 h-3 fill-primary" /> Patto Drive v2 - Reliable Serverless
            </div>
            <h1 className="text-4xl sm:text-6xl font-bold mb-6 leading-tight">
              Quản lý công việc <br /> 
              <span className="text-primary">Phi tập trung hiệu năng cao.</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed max-w-2xl">
              Hệ thống Task Manager tinh gọn dành cho Developer. Tận dụng hạ tầng Google Drive để tạo ra một Headless CMS cá nhân hóa với chi phí $0/tháng.
            </p>
            <div className="flex flex-wrap justify-center sm:justify-start gap-4">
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
          <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground mb-12 text-center">Luồng dữ liệu tối giản</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div key={i} className="p-8 rounded-xl border border-white/5 bg-secondary/10 hover:bg-secondary/20 transition-all group">
                <f.icon className={`w-8 h-8 ${f.color} mb-6 group-hover:scale-110 transition-transform`} />
                <h3 className="font-bold text-lg mb-3">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 py-10 bg-black/20 text-center">
        <p className="text-[10px] text-muted-foreground uppercase tracking-[0.3em]">
          &copy; {new Date().getFullYear()} Patto Drive v2 - Decentralized Productivity
        </p>
      </footer>
    </div>
  );
}

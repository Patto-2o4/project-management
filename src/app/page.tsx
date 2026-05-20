import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Zap, ShieldCheck, Share2, ArrowRight, Database, Code2, LayoutDashboard, Send, Mail } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  const features = [
    {
      title: "Kanban Logic",
      desc: "Trải nghiệm kéo thả mượt mà với cơ chế tự động khôi phục dữ liệu.",
      icon: LayoutDashboard,
      color: "text-blue-500"
    },
    {
      title: "Fast Templates",
      desc: "Mẫu Markdown soạn sẵn cho Bug, Feature giúp tối ưu thời gian nhập liệu.",
      icon: Send,
      color: "text-purple-500"
    },
    {
      title: "Email Automation",
      desc: "Tự động gửi email xác nhận trực tiếp tới hộp thư khi tạo task mới.",
      icon: Mail,
      color: "text-green-500"
    },
    {
      title: "Discord Loop",
      desc: "Thông báo báo thức 7h sáng và nút tương tác 2 chiều trên Discord.",
      icon: Share2,
      color: "text-indigo-500"
    },
    {
      title: "Zero Cost CMS",
      desc: "Tận dụng hạ tầng Google để lưu trữ dữ liệu hoàn toàn miễn phí.",
      icon: Database,
      color: "text-orange-500"
    },
    {
      title: "Full Security",
      desc: "Dữ liệu nằm trên Drive cá nhân. Bạn làm chủ 100% tài nguyên của mình.",
      icon: ShieldCheck,
      color: "text-cyan-500"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />

      <main className="flex-grow pt-32 pb-24">
        <section className="container mx-auto px-4 mb-24">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 px-4 py-1.5 rounded-full mb-8 text-xs font-bold uppercase tracking-wider text-primary">
              <Zap className="w-3 h-3 fill-primary" /> Patto Drive v2 / Material Evolution
            </div>
            <h1 className="text-5xl sm:text-7xl font-extrabold mb-6 leading-tight tracking-tight text-foreground">
              Quản lý Task <br /> 
              <span className="text-primary italic">Chi phí $0.</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed max-w-2xl mx-auto">
              Công cụ quản lý Kanban tinh gọn dành cho Developer. Tích hợp sâu Google Drive, Email và Discord Webhook.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild size="lg" className="px-10 rounded-full bg-primary text-white hover:bg-primary/90 shadow-xl shadow-primary/25 h-14 text-base font-bold transition-all active:scale-95">
                <Link href="/dashboard" className="flex items-center gap-2">
                  Bắt đầu ngay <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="px-10 rounded-full border-border hover:bg-accent h-14 text-base font-bold">
                <Link href="/guide">Xem hướng dẫn</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-20 border-t border-border/50 bg-secondary/20">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-muted-foreground mb-16 text-center">Kiến trúc hệ thống</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((f, i) => (
                <div key={i} className="group p-8 rounded-3xl bg-card border border-border hover:border-primary/50 transition-all shadow-sm hover:shadow-md">
                  <div className={`w-12 h-12 rounded-2xl bg-muted flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <f.icon className={`w-6 h-6 ${f.color}`} />
                  </div>
                  <h3 className="font-bold text-lg mb-3 tracking-tight">{f.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-12 bg-card">
        <div className="container mx-auto px-4 text-center">
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-[0.4em]">
            &copy; {new Date().getFullYear()} Patto Drive / Built on Google Cloud Ecosystem
          </p>
        </div>
      </footer>
    </div>
  );
}
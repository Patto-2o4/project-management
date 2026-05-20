import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Zap, ShieldCheck, Share2, ArrowRight, Database, LayoutDashboard, Send, Mail } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const features = [
    {
      title: "Kanban Logic",
      desc: "Trải nghiệm kéo thả mượt mà với cơ chế tự động khôi phục dữ liệu.",
      icon: LayoutDashboard,
      color: "text-blue-600"
    },
    {
      title: "Fast Templates",
      desc: "Mẫu Markdown soạn sẵn cho Bug, Feature giúp tối ưu thời gian nhập liệu.",
      icon: Send,
      color: "text-blue-600"
    },
    {
      title: "Email Automation",
      desc: "Tự động gửi email xác nhận trực tiếp tới hộp thư khi tạo task mới.",
      icon: Mail,
      color: "text-blue-600"
    },
    {
      title: "Discord Loop",
      desc: "Thông báo báo thức 7h sáng và nút tương tác 2 chiều trên Discord.",
      icon: Share2,
      color: "text-blue-600"
    },
    {
      title: "Zero Cost CMS",
      desc: "Tận dụng hạ tầng Google để lưu trữ dữ liệu hoàn toàn miễn phí.",
      icon: Database,
      color: "text-blue-600"
    },
    {
      title: "Full Security",
      desc: "Dữ liệu nằm trên Drive cá nhân. Bạn làm chủ 100% tài nguyên của mình.",
      icon: ShieldCheck,
      color: "text-blue-600"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      <main className="flex-grow pt-32 pb-24">
        <section className="container mx-auto px-4 mb-24 relative overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-50 rounded-full blur-[120px] -z-10 opacity-60" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-50 rounded-full blur-[120px] -z-10 opacity-60" />
          
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 px-4 py-1.5 rounded-full mb-8 text-[11px] font-bold uppercase tracking-wider text-blue-600">
              <Zap className="w-3 h-3 fill-blue-600" /> Patto Drive v2 / Material Evolution
            </div>
            <h1 className="text-5xl sm:text-7xl font-extrabold mb-6 leading-tight tracking-tight text-slate-900">
              Quản lý Task <br /> 
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent italic">Chi phí $0.</span>
            </h1>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto font-medium">
              Công cụ Kanban tinh gọn. Tích hợp sâu Google Drive, Email và Discord Webhook. <br className="hidden md:block" />
              Sạch sẽ, nhanh chóng, hoàn toàn miễn phí.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild size="lg" className="px-10 rounded-full blue-gradient text-white hover:opacity-90 shadow-xl shadow-blue-200 h-14 text-base font-bold transition-all active:scale-95 border-none">
                <Link href="/dashboard" className="flex items-center gap-2">
                  Bắt đầu ngay <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="px-10 rounded-full border-slate-200 bg-white text-slate-600 hover:bg-slate-50 h-14 text-base font-bold">
                <Link href="/guide">Xem hướng dẫn</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-20 border-t border-slate-100 bg-[#FBFBFC]">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-slate-400 mb-16 text-center">Kiến trúc hệ thống</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((f, i) => (
                <div key={i} className="group p-8 rounded-3xl bg-white border border-slate-100 hover:border-blue-200 transition-all shadow-sm hover:shadow-xl hover:-translate-y-1">
                  <div className={`w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <f.icon className={`w-6 h-6 ${f.color}`} />
                  </div>
                  <h3 className="font-bold text-lg mb-3 tracking-tight text-slate-800">{f.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-100 py-12 bg-white">
        <div className="container mx-auto px-4 text-center">
          <p className="text-xs text-slate-400 font-medium uppercase tracking-[0.4em]">
            &copy; {new Date().getFullYear()} Patto Drive / Google Cloud Ecosystem
          </p>
        </div>
      </footer>
    </div>
  );
}
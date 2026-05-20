import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Zap, ShieldCheck, Share2, ArrowRight, Database, Code2 } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-grow pt-24 pb-16">
        <section className="container mx-auto px-4 mb-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-6 px-3 py-1 rounded bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-widest">
              <Database className="w-3 h-3" /> Headless CMS $0/tháng
            </div>
            <h1 className="text-4xl sm:text-6xl font-bold mb-6 leading-tight">
              Biến Google Sheets <br /> 
              <span className="text-primary">Thành API Engine.</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-2xl">
              Hệ thống quản lý task phi tập trung cho Developer. 
              Dữ liệu nằm trên chính Drive của bạn. Không server, không chi phí hàng tháng.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="px-8 font-bold text-xs uppercase tracking-widest">
                <Link href="/dashboard" className="flex items-center gap-2">
                  Vào Workspace <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="px-8 font-bold text-xs uppercase tracking-widest">
                <Link href="/code">Lấy Mã Nguồn</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-16 border-t border-white/5">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-6 rounded-lg border border-white/5 bg-secondary/20">
              <Code2 className="w-6 h-6 text-primary mb-4" />
              <h3 className="font-bold mb-2">Kiến Trúc Module</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">Mã nguồn backend được chia nhỏ, dễ bảo trì bằng Google Clasp.</p>
            </div>
            <div className="p-6 rounded-lg border border-white/5 bg-secondary/20">
              <Zap className="w-6 h-6 text-primary mb-4" />
              <h3 className="font-bold mb-2">Optimistic UI</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">Kéo thả cập nhật trạng thái ngay lập tức, 0ms trễ hiển thị.</p>
            </div>
            <div className="p-6 rounded-lg border border-white/5 bg-secondary/20">
              <ShieldCheck className="w-6 h-6 text-primary mb-4" />
              <h3 className="font-bold mb-2">Bảo Mật Drive</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">Dữ liệu cá nhân nằm trong kho lưu trữ riêng của người dùng.</p>
            </div>
            <div className="p-6 rounded-lg border border-white/5 bg-secondary/20">
              <Share2 className="w-6 h-6 text-primary mb-4" />
              <h3 className="font-bold mb-2">Discord Sync</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">Tự động gửi báo cáo công việc vào Discord mỗi sáng.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 py-10 bg-black/20 text-center">
        <p className="text-[10px] text-muted-foreground uppercase tracking-[0.3em]">
          &copy; {new Date().getFullYear()} Patto Drive v2 - Zero Cost Engine
        </p>
      </footer>
    </div>
  );
}
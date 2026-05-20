import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Zap, ShieldCheck, Share2, ArrowRight, MessageSquare, Database } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-visual');

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-grow pt-24 pb-16">
        {/* Hero Section */}
        <section className="container mx-auto px-4 mb-32 pt-16 lg:flex lg:items-center lg:gap-16">
          <div className="lg:w-1/2 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-bold uppercase tracking-[0.2em]">
              <Database className="w-3 h-3" /> Chi phí vận hành $0/tháng
            </div>
            <h1 className="text-5xl lg:text-7xl font-headline font-extrabold mb-8 leading-[1.1] tracking-tight">
              Quản lý Task <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-600">Phi Tập Trung.</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
              Bảng Kanban hiệu năng cao sử dụng Google Drive làm database. 
              Riêng tư, bảo mật và hoàn toàn miễn phí mãi mãi.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 px-10 h-14 rounded-full text-xs uppercase font-bold tracking-widest shadow-xl shadow-primary/20">
                <Link href="/dashboard" className="flex items-center gap-2">
                  Bắt đầu ngay <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white/10 hover:bg-white/5 h-14 px-10 rounded-full text-xs uppercase font-bold tracking-widest">
                <Link href="/guide" className="flex items-center gap-2">
                  Xem cơ chế hoạt động
                </Link>
              </Button>
            </div>
          </div>
          
          <div className="lg:w-1/2 mt-20 lg:mt-0 relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl blur-2xl opacity-10 group-hover:opacity-20 transition-opacity"></div>
            <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-secondary/30 aspect-[4/3] shadow-2xl">
              {heroImage && (
                <Image 
                  src={heroImage.imageUrl} 
                  alt={heroImage.description}
                  fill
                  className="object-cover opacity-40 group-hover:scale-105 transition-transform duration-700"
                  data-ai-hint="abstract technology background"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
              
              {/* Floating UI Element */}
              <div className="absolute bottom-8 left-8 right-8 glass-morphism p-6 rounded-2xl shadow-2xl border-white/5 animate-in slide-in-from-bottom-10 duration-1000">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-[10px] font-bold uppercase tracking-widest opacity-70">Google Sheets Syncing...</span>
                  </div>
                  <Badge className="bg-indigo-500/20 text-indigo-400 border-indigo-500/30 text-[9px]">0ms Latency</Badge>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full w-2/3 bg-primary animate-progress"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-4 py-24 border-t border-white/5">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 flex items-center justify-center border border-indigo-500/20">
                  <Zap className="w-6 h-6 text-indigo-400" />
                </div>
                <h3 className="text-2xl font-headline font-bold">Optimistic UI Pipeline</h3>
                <p className="text-muted-foreground leading-relaxed font-light">
                  Mọi thay đổi trên giao diện diễn ra tức thì trong vòng 0ms. Hệ thống tự động đồng bộ ngầm với Google Sheets, đảm bảo trải nghiệm mượt mà nhất có thể.
                </p>
              </div>

              <div className="space-y-6">
                <div className="w-12 h-12 rounded-2xl bg-purple-500/20 flex items-center justify-center border border-purple-500/20">
                  <MessageSquare className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="text-2xl font-headline font-bold">Discord Loop</h3>
                <p className="text-muted-foreground leading-relaxed font-light">
                  Nhận báo cáo công việc hàng ngày qua Discord. Tương tác trực tiếp bằng nút bấm trên tin nhắn để cập nhật trạng thái task mà không cần mở trình duyệt.
                </p>
              </div>
              
              <div className="space-y-6">
                <div className="w-12 h-12 rounded-2xl bg-blue-500/20 flex items-center justify-center border border-blue-500/20">
                  <ShieldCheck className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="text-2xl font-headline font-bold">Privacy by Design</h3>
                <p className="text-muted-foreground leading-relaxed font-light">
                  Dữ liệu của bạn thuộc về bạn. Không có cơ sở dữ liệu trung tâm, không có rủi ro rò rỉ dữ liệu quy mô lớn. Mọi thứ được lưu trữ trên Google Drive cá nhân.
                </p>
              </div>

              <div className="space-y-6">
                <div className="w-12 h-12 rounded-2xl bg-green-500/20 flex items-center justify-center border border-green-500/20">
                  <Database className="w-6 h-6 text-green-400" />
                </div>
                <h3 className="text-2xl font-headline font-bold">Decentralized SaaS</h3>
                <p className="text-muted-foreground leading-relaxed font-light">
                  Mô hình phần mềm mới: Nhà phát triển cung cấp công cụ, người dùng cung cấp hạ tầng. Kết quả là chi phí $0 cho cả hai bên.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 py-16 bg-black/20">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex flex-col items-center md:items-start gap-4">
            <Link href="/" className="flex items-center gap-2 font-headline font-bold text-xl text-primary">
              <Zap className="w-6 h-6" />
              <span>ZeroCost Tasker</span>
            </Link>
            <p className="text-xs text-muted-foreground max-w-xs text-center md:text-left">
              Xây dựng với Next.js, Google Sheets và niềm đam mê tối ưu hóa hạ tầng.
            </p>
          </div>
          <div className="flex gap-12">
            <div className="flex flex-col gap-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Sản phẩm</span>
              <Link href="/dashboard" className="text-sm hover:text-primary transition-colors">Dashboard</Link>
              <Link href="/guide" className="text-sm hover:text-primary transition-colors">Hướng dẫn</Link>
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Backend</span>
              <Link href="/code" className="text-sm hover:text-primary transition-colors">Apps Script</Link>
              <Link href="/settings" className="text-sm hover:text-primary transition-colors">Cài đặt</Link>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-16 pt-8 border-t border-white/5 text-center text-[10px] text-muted-foreground uppercase tracking-[0.3em]">
          &copy; {new Date().getFullYear()} Decentralized SaaS Engine. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

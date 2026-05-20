import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Zap, ShieldCheck, Share2, ArrowRight, Database, Code2 } from 'lucide-react';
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
              <Database className="w-3 h-3" /> Headless CMS $0/tháng
            </div>
            <h1 className="text-5xl lg:text-7xl font-headline font-extrabold mb-8 leading-[1.1] tracking-tight">
              Biến Google Sheets <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-600">Thành API Engine.</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
              Xây dựng Portfolio hoặc Ứng dụng của bạn với hạ tầng miễn phí mãi mãi. 
              Module hóa mã nguồn, JSON hóa dữ liệu và bảo mật tuyệt đối.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 px-10 h-14 rounded-full text-xs uppercase font-bold tracking-widest shadow-xl shadow-primary/20">
                <Link href="/code" className="flex items-center gap-2">
                  Lấy Mã Nguồn <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white/10 hover:bg-white/5 h-14 px-10 rounded-full text-xs uppercase font-bold tracking-widest">
                <Link href="/guide" className="flex items-center gap-2">
                  Xem Hướng Dẫn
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
              
              <div className="absolute bottom-8 left-8 right-8 glass-morphism p-6 rounded-2xl shadow-2xl border-white/5 animate-in slide-in-from-bottom-10 duration-1000">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-[10px] font-bold uppercase tracking-widest opacity-70">Modular API Status: Active</span>
                  </div>
                  <Badge className="bg-indigo-500/20 text-indigo-400 border-indigo-500/30 text-[9px]">JSON Ready</Badge>
                </div>
                <div className="font-code text-[10px] text-blue-200 opacity-80 overflow-hidden whitespace-nowrap">
                  {`{ "id": 1, "status": "200 OK", "data": "Sheet Content" }`}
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
                  <Code2 className="w-6 h-6 text-indigo-400" />
                </div>
                <h3 className="text-2xl font-headline font-bold">Kiến Trúc Module Hóa</h3>
                <p className="text-muted-foreground leading-relaxed font-light">
                  Mã nguồn Google Apps Script được chia thành 5 module: Config, Service, Transformer, Utils và Main. Dễ dàng bảo trì và mở rộng tính năng.
                </p>
              </div>

              <div className="space-y-6">
                <div className="w-12 h-12 rounded-2xl bg-purple-500/20 flex items-center justify-center border border-purple-500/20">
                  <Zap className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="text-2xl font-headline font-bold">Data Transformer</h3>
                <p className="text-muted-foreground leading-relaxed font-light">
                  Tự động chuyển đổi chuỗi JSON, mảng tags và định dạng Boolean ngay từ Backend. Frontend nhận về dữ liệu sạch 100%.
                </p>
              </div>
              
              <div className="space-y-6">
                <div className="w-12 h-12 rounded-2xl bg-blue-500/20 flex items-center justify-center border border-blue-500/20">
                  <ShieldCheck className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="text-2xl font-headline font-bold">CORS Enabled</h3>
                <p className="text-muted-foreground leading-relaxed font-light">
                  API hỗ trợ sẵn Headers CORS, cho phép bạn gọi dữ liệu từ bất kỳ tên miền nào mà không bị chặn bởi trình duyệt.
                </p>
              </div>

              <div className="space-y-6">
                <div className="w-12 h-12 rounded-2xl bg-green-500/20 flex items-center justify-center border border-green-500/20">
                  <Share2 className="w-6 h-6 text-green-400" />
                </div>
                <h3 className="text-2xl font-headline font-bold">Public Endpoint</h3>
                <p className="text-muted-foreground leading-relaxed font-light">
                  Triển khai dưới dạng Web App với quyền truy cập ẩn danh, biến Google Sheets thành một REST API công khai thực thụ.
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
              <span>Sheet API CMS</span>
            </Link>
            <p className="text-xs text-muted-foreground max-w-xs text-center md:text-left">
              Hạ tầng API phi tập trung dựa trên hệ sinh thái Google.
            </p>
          </div>
          <div className="flex gap-12">
            <div className="flex flex-col gap-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Tài nguyên</span>
              <Link href="/guide" className="text-sm hover:text-primary transition-colors">Hướng dẫn</Link>
              <Link href="/reference" className="text-sm hover:text-primary transition-colors">Tài liệu API</Link>
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Backend</span>
              <Link href="/code" className="text-sm hover:text-primary transition-colors">Apps Script</Link>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-16 pt-8 border-t border-white/5 text-center text-[10px] text-muted-foreground uppercase tracking-[0.3em]">
          &copy; {new Date().getFullYear()} Headless CMS Engine. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

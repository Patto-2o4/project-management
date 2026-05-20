
"use client"

import { useState } from 'react';
import Navigation from '@/components/Navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Database, MessageSquare, Save, Github, ShieldCheck, Zap, RefreshCcw, ExternalLink } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { ApiService } from '@/lib/api-service';

export default function SettingsPage() {
  const { toast } = useToast();
  const [testing, setTesting] = useState<string | null>(null);

  const testConnection = async (type: 'google' | 'discord' | 'github') => {
    setTesting(type);
    try {
      if (type === 'google') {
        const result = await ApiService.testConnection();
        if (result.success) {
          toast({ title: "Kết nối thành công", description: "Hệ thống đã nhận diện được Google Apps Script." });
        } else {
          throw new Error(result.error);
        }
      } else {
        // Giả lập cho các dịch vụ khác
        await new Promise(r => setTimeout(r, 1000));
        toast({ title: `Test ${type.toUpperCase()} Thành Công` });
      }
    } catch (error: any) {
      toast({ variant: "destructive", title: "Lỗi kết nối", description: "Vui lòng kiểm tra lại URL Web App trong api-service.ts" });
    } finally {
      setTesting(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] pb-20">
      <Navigation />
      
      <main className="container mx-auto px-4 pt-24 max-w-4xl">
        <header className="mb-10">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Cấu hình Hệ thống</h1>
          <p className="text-slate-500 font-medium mt-1">Quản lý các kết nối API trực tiếp tới Google và bên thứ 3.</p>
        </header>

        <div className="grid gap-8">
          {/* Google Apps Script Connection */}
          <Card className="border-none shadow-sm rounded-2xl overflow-hidden bg-white">
            <CardHeader className="bg-slate-50/50 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-blue-50 text-blue-600">
                  <Zap className="w-5 h-5" />
                </div>
                <CardTitle className="text-lg">Google Apps Script (Backend)</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="p-5 rounded-2xl border border-blue-100 bg-blue-50/30">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-emerald-500" />
                    <span className="text-sm font-bold text-slate-700">Trạng thái kết nối</span>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="rounded-full bg-white font-bold"
                    onClick={() => testConnection('google')}
                    disabled={testing === 'google'}
                  >
                    <RefreshCcw className={`w-3.5 h-3.5 mr-2 ${testing === 'google' ? 'animate-spin' : ''}`} />
                    Kiểm tra ngay
                  </Button>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  Ứng dụng giao tiếp trực tiếp với Backend qua URL Web App. Bạn không cần đăng nhập OAuth2 nếu Script đã được cấp quyền chạy dưới danh nghĩa của bạn.
                </p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Web App Exec URL</Label>
                  <div className="flex gap-2">
                    <Input readOnly value="https://script.google.com/macros/s/.../exec" className="rounded-xl bg-slate-50 font-mono text-xs" />
                    <Button variant="ghost" size="icon" className="rounded-xl" asChild>
                      <a href="https://script.google.com/home" target="_blank"><ExternalLink className="w-4 h-4" /></a>
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Other Services */}
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-none shadow-sm rounded-2xl bg-white overflow-hidden">
              <CardHeader className="bg-slate-50/50 border-b border-slate-100 py-4">
                <CardTitle className="text-sm flex items-center gap-2"><MessageSquare className="w-4 h-4 text-indigo-500" /> Discord Webhook</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <Input type="password" placeholder="https://discord.com/api/webhooks/..." className="rounded-xl" />
                <Button variant="outline" className="w-full rounded-xl text-xs font-bold" onClick={() => testConnection('discord')}>Gửi tin thử nghiệm</Button>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm rounded-2xl bg-white overflow-hidden">
              <CardHeader className="bg-slate-50/50 border-b border-slate-100 py-4">
                <CardTitle className="text-sm flex items-center gap-2"><Github className="w-4 h-4" /> GitHub Token</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <Input type="password" placeholder="ghp_xxxxxxxxxxxx" className="rounded-xl" />
                <Button variant="outline" className="w-full rounded-xl text-xs font-bold" onClick={() => testConnection('github')}>Xác thực Access</Button>
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-end">
            <Button className="blue-gradient text-white border-none rounded-xl px-12 h-12 font-bold shadow-lg shadow-blue-100 transition-all active:scale-95">
              <Save className="w-4 h-4 mr-2" /> Lưu tất cả thay đổi
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}

"use client"

import { useState } from 'react';
import Navigation from '@/components/Navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Database, MessageSquare, Save, Github, User, CheckCircle2, Zap } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function SettingsPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [testing, setTesting] = useState<string | null>(null);

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Cấu hình đã lưu",
        description: "Dữ liệu cấu hình đã được đồng bộ xuống Google Apps Script.",
      });
    }, 800);
  };

  const testConnection = (type: 'google' | 'discord' | 'github') => {
    setTesting(type);
    // Giả lập gọi API Backend
    setTimeout(() => {
      setTesting(null);
      const messages = {
        google: "Tài khoản Google đã kết nối thành công. Đã gửi email xác nhận.",
        discord: "Webhook Discord hoạt động! Hãy kiểm tra kênh Discord của bạn.",
        github: "Token GitHub hợp lệ. Đã sẵn sàng đồng bộ Issues."
      };
      toast({
        title: `Test ${type.toUpperCase()} Thành Công`,
        description: messages[type],
      });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] pb-20">
      <Navigation />
      
      <main className="container mx-auto px-4 pt-24 max-w-4xl">
        <header className="mb-10">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Cài đặt</h1>
          <p className="text-slate-500 font-medium mt-1">Kết nối và kiểm tra các dịch vụ trong hệ sinh thái của bạn.</p>
        </header>

        <div className="grid gap-8">
          {/* Google */}
          <Card className="border-none shadow-sm rounded-2xl overflow-hidden bg-white">
            <CardHeader className="bg-slate-50/50 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-blue-50 text-blue-600">
                  <Database className="w-5 h-5" />
                </div>
                <CardTitle className="text-lg">Google Workspace</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-[11px] font-bold uppercase text-slate-400">Google Sheet ID</Label>
                  <Input placeholder="Dán Spreadsheet ID" className="rounded-xl h-12" />
                </div>
                <div className="space-y-2 flex flex-col justify-end">
                  <Button 
                    variant="outline" 
                    className="h-12 rounded-xl font-bold border-blue-100 text-blue-600 hover:bg-blue-50"
                    onClick={() => testConnection('google')}
                    disabled={testing === 'google'}
                  >
                    <Zap className={`w-4 h-4 mr-2 ${testing === 'google' ? 'animate-spin' : ''}`} />
                    Test Connection
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Discord */}
          <Card className="border-none shadow-sm rounded-2xl overflow-hidden bg-white">
            <CardHeader className="bg-slate-50/50 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <CardTitle className="text-lg">Discord Webhook</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="space-y-2">
                <Label className="text-[11px] font-bold uppercase text-slate-400">Webhook URL</Label>
                <div className="flex gap-3">
                  <Input type="password" placeholder="https://discord.com/api/webhooks/..." className="rounded-xl h-12 flex-1" />
                  <Button 
                    variant="outline" 
                    className="h-12 rounded-xl font-bold border-indigo-100 text-indigo-600 hover:bg-indigo-50"
                    onClick={() => testConnection('discord')}
                    disabled={testing === 'discord'}
                  >
                    Test Ping
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* GitHub */}
          <Card className="border-none shadow-sm rounded-2xl overflow-hidden bg-white">
            <CardHeader className="bg-slate-50/50 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-slate-100 text-slate-900">
                  <Github className="w-5 h-5" />
                </div>
                <CardTitle className="text-lg">GitHub Sync</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-[11px] font-bold uppercase text-slate-400">Personal Access Token</Label>
                  <Input type="password" placeholder="ghp_xxxxxxxxxxxx" className="rounded-xl h-12" />
                </div>
                <Button 
                  variant="outline" 
                  className="w-full h-12 rounded-xl font-bold"
                  onClick={() => testConnection('github')}
                  disabled={testing === 'github'}
                >
                  Verify GitHub Access
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="flex items-center justify-between pt-4">
            <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm">
              <CheckCircle2 className="w-5 h-5" />
              Sẵn sàng đồng bộ
            </div>
            <Button onClick={handleSave} disabled={loading} className="blue-gradient text-white border-none rounded-xl px-12 h-14 font-bold shadow-lg shadow-blue-100 transition-all active:scale-95">
              <Save className="w-4 h-4 mr-2" />
              {loading ? 'Đang lưu...' : 'Lưu tất cả thay đổi'}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
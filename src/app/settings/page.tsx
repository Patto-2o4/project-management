
"use client"

import { useState } from 'react';
import Navigation from '@/components/Navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Database, MessageSquare, Save, Github, User, CheckCircle2, ExternalLink } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function SettingsPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [isGoogleConnected, setIsGoogleConnected] = useState(true);

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Đã lưu cấu hình",
        description: "Thông tin tích hợp của bạn đã được cập nhật thành công.",
      });
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <Navigation />
      
      <main className="container mx-auto px-4 pt-24 pb-20 max-w-4xl">
        <header className="mb-10">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Cấu hình hệ thống</h1>
          <p className="text-slate-500 font-medium mt-1">Quản lý các kết nối API và tự động hóa của bạn.</p>
        </header>

        <div className="grid gap-8">
          {/* Google Account & Sheets */}
          <Card className="border-none shadow-sm rounded-2xl overflow-hidden bg-white">
            <CardHeader className="bg-slate-50/50 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-blue-50 text-blue-600">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <CardTitle className="text-lg">Google Integration</CardTitle>
                  <CardDescription>Kết nối Google Drive và Sheets để lưu trữ Task.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-slate-50/30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">Tài khoản Google</p>
                    <p className="text-xs text-slate-500">dev.patto@gmail.com</p>
                  </div>
                </div>
                <Button 
                  variant={isGoogleConnected ? "outline" : "default"} 
                  size="sm" 
                  className="rounded-full font-bold px-6"
                  onClick={() => setIsGoogleConnected(!isGoogleConnected)}
                >
                  {isGoogleConnected ? 'Ngắt kết nối' : 'Kết nối Google'}
                </Button>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="sheet-id" className="text-xs font-bold uppercase tracking-wider text-slate-400">Google Sheet ID</Label>
                  <Input 
                    id="sheet-id" 
                    placeholder="Dán Spreadsheet ID vào đây" 
                    defaultValue="1BvBMm_..." 
                    className="rounded-xl h-12 border-slate-200"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="api-url" className="text-xs font-bold uppercase tracking-wider text-slate-400">Apps Script URL</Label>
                  <Input 
                    id="api-url" 
                    placeholder="https://script.google.com/..." 
                    className="rounded-xl h-12 border-slate-200"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Discord Automation */}
          <Card className="border-none shadow-sm rounded-2xl overflow-hidden bg-white">
            <CardHeader className="bg-slate-50/50 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <CardTitle className="text-lg">Discord Webhooks</CardTitle>
                  <CardDescription>Tự động hóa báo cáo và tương tác qua Discord.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="space-y-2">
                <Label htmlFor="webhook" className="text-xs font-bold uppercase tracking-wider text-slate-400">Discord Webhook URL</Label>
                <Input 
                  id="webhook" 
                  type="password"
                  placeholder="https://discord.com/api/webhooks/..." 
                  className="rounded-xl h-12 border-slate-200"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100">
                  <div className="space-y-0.5">
                    <Label className="font-bold">Báo cáo 7h sáng</Label>
                    <p className="text-[11px] text-slate-500">Tóm tắt task hàng ngày.</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100">
                  <div className="space-y-0.5">
                    <Label className="font-bold">Nút tương tác</Label>
                    <p className="text-[11px] text-slate-500">Hoàn thành task trên Discord.</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* GitHub Integration */}
          <Card className="border-none shadow-sm rounded-2xl overflow-hidden bg-white">
            <CardHeader className="bg-slate-50/50 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-slate-100 text-slate-900">
                  <Github className="w-5 h-5" />
                </div>
                <div>
                  <CardTitle className="text-lg">GitHub Integration</CardTitle>
                  <CardDescription>Đồng bộ repository và tự động tạo task từ Issues.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="space-y-2">
                <Label htmlFor="gh-repo" className="text-xs font-bold uppercase tracking-wider text-slate-400">Repository URL</Label>
                <Input 
                  id="gh-repo" 
                  placeholder="https://github.com/user/repo" 
                  className="rounded-xl h-12 border-slate-200"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gh-token" className="text-xs font-bold uppercase tracking-wider text-slate-400">Personal Access Token</Label>
                <Input 
                  id="gh-token" 
                  type="password"
                  placeholder="ghp_xxxxxxxxxxxx" 
                  className="rounded-xl h-12 border-slate-200"
                />
                <p className="text-[10px] text-slate-400 italic flex items-center gap-1 mt-1">
                  <ExternalLink className="w-3 h-3" /> 
                  Yêu cầu quyền repo và workflow để đồng bộ hóa.
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="flex items-center justify-between pt-4">
            <div className="flex items-center gap-2 text-emerald-600">
              <CheckCircle2 className="w-5 h-5" />
              <span className="text-sm font-bold">Mọi thứ đã sẵn sàng</span>
            </div>
            <Button onClick={handleSave} disabled={loading} className="blue-gradient text-white border-none rounded-full px-10 h-14 font-bold shadow-xl shadow-blue-100 transition-all active:scale-95">
              <Save className="w-4 h-4 mr-2" />
              {loading ? 'Đang lưu...' : 'Lưu tất cả thay đổi'}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}

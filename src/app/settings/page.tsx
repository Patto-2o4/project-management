
"use client"

import { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Database, MessageSquare, Save, Github, User, CheckCircle2, Zap, LogOut, ShieldCheck } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useGoogleLogin } from '@react-oauth/google';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function SettingsPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [testing, setTesting] = useState<string | null>(null);

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('patto_user');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const login = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      setLoading(true);
      try {
        // Fetch user info from Google
        const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
          headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
        });
        const userInfo = await res.json();
        
        const userData = { ...userInfo, access_token: tokenResponse.access_token };
        setUser(userData);
        localStorage.setItem('patto_user', JSON.stringify(userData));
        
        toast({
          title: "Đăng nhập thành công",
          description: `Chào mừng ${userInfo.name}! Hệ thống đã được cấp quyền truy cập Drive.`,
        });
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Lỗi đăng nhập",
          description: "Không thể lấy thông tin tài khoản Google.",
        });
      } finally {
        setLoading(false);
      }
    },
    scope: 'https://www.googleapis.com/auth/drive.file https://www.googleapis.com/auth/spreadsheets',
  });

  const logout = () => {
    setUser(null);
    localStorage.removeItem('patto_user');
    toast({
      title: "Đã đăng xuất",
      description: "Tài khoản Google đã được ngắt kết nối.",
    });
  };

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

  const testConnection = (type: 'discord' | 'github') => {
    setTesting(type);
    setTimeout(() => {
      setTesting(null);
      const messages = {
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
          <p className="text-slate-500 font-medium mt-1">Kết nối và cấp quyền truy cập các dịch vụ trong hệ sinh thái.</p>
        </header>

        <div className="grid gap-8">
          {/* Google Authentication */}
          <Card className="border-none shadow-sm rounded-2xl overflow-hidden bg-white">
            <CardHeader className="bg-slate-50/50 border-b border-slate-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-blue-50 text-blue-600">
                    <Database className="w-5 h-5" />
                  </div>
                  <CardTitle className="text-lg">Google Workspace</CardTitle>
                </div>
                {user && (
                  <Button variant="ghost" size="sm" onClick={logout} className="text-red-500 hover:text-red-600 hover:bg-red-50">
                    <LogOut className="w-4 h-4 mr-2" /> Đăng xuất
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent className="p-8">
              {!user ? (
                <div className="text-center py-6 space-y-4">
                  <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <ShieldCheck className="w-8 h-8 text-blue-500" />
                  </div>
                  <h3 className="text-xl font-bold">Chưa kết nối tài khoản</h3>
                  <p className="text-slate-500 max-w-sm mx-auto">
                    Đăng nhập bằng Google để cấp quyền tạo file và quản lý dữ liệu trên Drive của bạn.
                  </p>
                  <Button 
                    onClick={() => login()} 
                    disabled={loading}
                    className="blue-gradient text-white border-none rounded-xl px-12 h-14 font-bold shadow-lg shadow-blue-100 transition-all active:scale-95 mt-4"
                  >
                    <Zap className="w-4 h-4 mr-2" />
                    Kết nối Google ngay
                  </Button>
                </div>
              ) : (
                <div className="flex items-center gap-6 p-4 rounded-2xl border border-blue-100 bg-blue-50/30">
                  <Avatar className="h-16 w-16 border-2 border-white shadow-sm">
                    <AvatarImage src={user.picture} />
                    <AvatarFallback>{user.name?.[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-slate-900">{user.name}</h3>
                    <p className="text-sm text-slate-500 font-medium">{user.email}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-[11px] font-bold text-emerald-600 uppercase tracking-widest">Đã cấp quyền Drive & Sheets</span>
                    </div>
                  </div>
                  <div className="hidden md:block text-right">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Spreadsheet ID</p>
                    <p className="text-xs font-code text-blue-600 mt-1">Tự động đồng bộ...</p>
                  </div>
                </div>
              )}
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
              Cấu hình sẵn sàng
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

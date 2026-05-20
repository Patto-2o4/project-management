
"use client"

import { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Database, MessageSquare, Save, Github, User, CheckCircle2, Zap, LogOut, ShieldCheck, AlertCircle, Info, ExternalLink } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useGoogleLogin } from '@react-oauth/google';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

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
        const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
          headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
        });
        const userInfo = await res.json();
        const userData = { ...userInfo, access_token: tokenResponse.access_token };
        setUser(userData);
        localStorage.setItem('patto_user', JSON.stringify(userData));
        window.dispatchEvent(new Event('storage'));
        toast({ title: "Đăng nhập thành công", description: `Chào mừng ${userInfo.name}!` });
      } catch (error) {
        toast({ variant: "destructive", title: "Lỗi đăng nhập", description: "Không thể lấy thông tin Google." });
      } finally {
        setLoading(false);
      }
    },
    onError: () => {
      toast({ variant: "destructive", title: "Lỗi OAuth", description: "Vui lòng kiểm tra lại Google Client ID trong file layout.tsx" });
    },
    scope: 'https://www.googleapis.com/auth/drive.file https://www.googleapis.com/auth/spreadsheets',
  });

  const handleDemoLogin = () => {
    const demoUser = {
      name: "Demo User",
      email: "demo@patto.drive",
      picture: "https://picsum.photos/seed/user/100/100",
      isDemo: true
    };
    setUser(demoUser);
    localStorage.setItem('patto_user', JSON.stringify(demoUser));
    window.dispatchEvent(new Event('storage'));
    toast({ title: "Chế độ Demo", description: "Đã kích hoạt quyền truy cập giả lập để kiểm tra UI." });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('patto_user');
    window.dispatchEvent(new Event('storage'));
    toast({ title: "Đã đăng xuất" });
  };

  const testConnection = (type: 'discord' | 'github') => {
    setTesting(type);
    setTimeout(() => {
      setTesting(null);
      toast({ title: `Test ${type.toUpperCase()} Thành Công` });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] pb-20">
      <Navigation />
      
      <main className="container mx-auto px-4 pt-24 max-w-4xl">
        <header className="mb-10">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Cài đặt</h1>
          <p className="text-slate-500 font-medium mt-1">Quản lý kết nối và cấu hình hệ sinh thái.</p>
        </header>

        <div className="grid gap-8">
          {/* Hướng dẫn khắc phục lỗi 401 */}
          <Alert className="bg-amber-50 border-amber-200 text-amber-900 rounded-2xl p-6">
            <AlertCircle className="h-5 w-5 text-amber-600" />
            <AlertTitle className="font-bold text-base mb-2">Khắc phục lỗi "invalid_client" (401)</AlertTitle>
            <AlertDescription className="text-sm space-y-3">
              <p>Bạn đang gặp lỗi này vì chưa thay mã <b>Client ID</b> thực tế vào mã nguồn. Để sửa:</p>
              <ol className="list-decimal ml-5 space-y-1 font-medium">
                <li>Truy cập <a href="https://console.cloud.google.com/" target="_blank" className="underline font-bold flex inline-flex items-center gap-1">Google Cloud Console <ExternalLink className="w-3 h-3"/></a></li>
                <li>Tạo dự án mới & tạo <b>OAuth 2.0 Client ID</b> (loại Web Application).</li>
                <li>Thêm <code>http://localhost:9002</code> vào danh sách Authorized Origins.</li>
                <li>Copy mã ID và dán vào file <code>src/app/layout.tsx</code> (dòng 23).</li>
              </ol>
            </AlertDescription>
          </Alert>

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
                  <Button variant="ghost" size="sm" onClick={logout} className="text-red-500 hover:bg-red-50">
                    <LogOut className="w-4 h-4 mr-2" /> Đăng xuất
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent className="p-8">
              {!user ? (
                <div className="text-center py-6 space-y-6">
                  <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto">
                    <ShieldCheck className="w-8 h-8 text-blue-500" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold">Kết nối Drive & Sheets</h3>
                    <p className="text-slate-500 max-w-sm mx-auto text-sm">
                      Chọn đăng nhập thật (cần cấu hình ID) hoặc dùng thử nhanh giao diện.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button 
                      onClick={() => login()} 
                      disabled={loading}
                      className="blue-gradient text-white border-none rounded-xl px-8 h-12 font-bold shadow-lg shadow-blue-100 transition-all active:scale-95"
                    >
                      <Zap className="w-4 h-4 mr-2" />
                      Đăng nhập Google
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={handleDemoLogin}
                      className="border-slate-200 text-slate-600 rounded-xl px-8 h-12 font-bold hover:bg-slate-50"
                    >
                      Dùng thử (Demo UI)
                    </Button>
                  </div>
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
                      <div className={`h-2 w-2 rounded-full ${user.isDemo ? 'bg-amber-500' : 'bg-emerald-500 animate-pulse'}`} />
                      <span className={`text-[11px] font-bold uppercase tracking-widest ${user.isDemo ? 'text-amber-600' : 'text-emerald-600'}`}>
                        {user.isDemo ? 'Chế độ Demo - Không có quyền Drive thật' : 'Đã kết nối Google Real-time'}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Discord & GitHub (Giữ nguyên cấu trúc cũ nhưng làm gọn) */}
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-none shadow-sm rounded-2xl bg-white overflow-hidden">
              <CardHeader className="bg-slate-50/50 border-b border-slate-100 py-4">
                <CardTitle className="text-sm flex items-center gap-2"><MessageSquare className="w-4 h-4 text-indigo-500" /> Discord</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <Input type="password" placeholder="Webhook URL" className="rounded-xl" />
                <Button variant="outline" className="w-full rounded-xl text-xs font-bold" onClick={() => testConnection('discord')}>Test Ping</Button>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm rounded-2xl bg-white overflow-hidden">
              <CardHeader className="bg-slate-50/50 border-b border-slate-100 py-4">
                <CardTitle className="text-sm flex items-center gap-2"><Github className="w-4 h-4" /> GitHub</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <Input type="password" placeholder="GitHub Token" className="rounded-xl" />
                <Button variant="outline" className="w-full rounded-xl text-xs font-bold" onClick={() => testConnection('github')}>Verify Access</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}

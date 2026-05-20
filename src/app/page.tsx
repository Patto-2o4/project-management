
"use client"

import { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';
import { 
  LayoutDashboard, 
  FileText, 
  CheckCircle2, 
  Clock, 
  Zap, 
  ArrowRight, 
  HardDrive,
  AlertCircle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import Link from 'next/link';
import { ApiService, Task } from '@/lib/api-service';
import { Skeleton } from '@/components/ui/skeleton';

export default function DashboardOverview() {
  const [stats, setStats] = useState({
    totalTasks: 0,
    completedTasks: 0,
    storageUsed: 82,
    recentFiles: [] as any[]
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const tasks = await ApiService.getTasks();
        // Giả lập lấy tệp gần đây từ API
        const driveData = await ApiService.testConnection(); 
        
        setStats({
          totalTasks: tasks.length,
          completedTasks: tasks.filter(t => t.status === 'done').length,
          storageUsed: 82, // Hardcoded for demo
          recentFiles: [
            { id: '1', name: 'Báo cáo dự án Q4.pdf', time: '2 giờ trước' },
            { id: '2', name: 'Thiết kế giao diện v2.fig', time: '5 giờ trước' },
            { id: '3', name: 'Hợp đồng freelancer.docx', time: '1 ngày trước' }
          ]
        });
      } catch (error) {
        console.error("Dashboard loading error:", error);
      } finally {
        setLoading(false);
      }
    };
    loadDashboardData();
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <Navigation />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <header className="mb-10">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Tổng quan Dự án</h1>
          <p className="text-slate-500 font-medium mt-1">Chào mừng trở lại! Dưới đây là tóm tắt hoạt động của bạn.</p>
        </header>

        {/* Thống kê nhanh */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <Card className="border-none shadow-sm rounded-2xl bg-white">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600">
                <LayoutDashboard className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Tổng Task</p>
                <p className="text-2xl font-black text-slate-900">{loading ? '...' : stats.totalTasks}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm rounded-2xl bg-white">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Hoàn thành</p>
                <p className="text-2xl font-black text-slate-900">{loading ? '...' : stats.completedTasks}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm rounded-2xl bg-white">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-600">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Đang làm</p>
                <p className="text-2xl font-black text-slate-900">{loading ? '...' : stats.totalTasks - stats.completedTasks}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm rounded-2xl bg-white">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-600">
                <HardDrive className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Dung lượng</p>
                <Progress value={stats.storageUsed} className="h-1.5 mb-1" />
                <p className="text-[10px] font-bold text-slate-400">{stats.storageUsed}% đã dùng</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cột chính: Hoạt động gần đây */}
          <div className="lg:col-span-2 space-y-8">
            <section className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <FileText className="w-5 h-5 text-blue-600" /> Tệp tin gần đây
                </h2>
                <Button variant="ghost" size="sm" asChild className="text-blue-600 font-bold">
                  <Link href="/drive">Xem tất cả <ArrowRight className="w-4 h-4 ml-1" /></Link>
                </Button>
              </div>

              <div className="space-y-4">
                {loading ? (
                  [1, 2, 3].map(i => <Skeleton key={i} className="h-16 w-full rounded-xl" />)
                ) : (
                  stats.recentFiles.map(file => (
                    <div key={file.id} className="flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-colors group cursor-pointer border border-transparent hover:border-slate-100">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-white group-hover:text-blue-600 shadow-sm transition-all">
                          <FileText className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900">{file.name}</p>
                          <p className="text-[11px] text-slate-400 font-medium">Cập nhật {file.time}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" className="rounded-full">
                        <Zap className="w-4 h-4 text-slate-300" />
                      </Button>
                    </div>
                  ))
                )}
              </div>
            </section>

            <section className="bg-blue-600 rounded-3xl p-10 text-white relative overflow-hidden">
              <div className="relative z-10 max-w-md">
                <h2 className="text-2xl font-black mb-4 tracking-tight">Sẵn sàng để bứt phá?</h2>
                <p className="text-blue-100 font-medium mb-8 leading-relaxed">
                  Bắt đầu ngày mới bằng việc quản lý các dự án quan trọng nhất của bạn ngay bây giờ.
                </p>
                <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-slate-50 rounded-full px-8 font-bold border-none shadow-xl">
                  <Link href="/dashboard">Vào Workspace</Link>
                </Button>
              </div>
              <LayoutDashboard className="absolute -right-10 -bottom-10 w-64 h-64 text-white/10 rotate-12" />
            </section>
          </div>

          {/* Cột phụ: Lối tắt & Thông tin */}
          <aside className="space-y-6">
            <Card className="border-none shadow-sm rounded-3xl bg-white overflow-hidden">
              <CardHeader className="bg-slate-50/50 border-b border-slate-100 py-4">
                <CardTitle className="text-xs font-bold uppercase tracking-widest text-slate-400">Trạng thái hệ thống</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500 font-medium">Google Sheets</span>
                  <span className="flex items-center gap-1.5 text-emerald-500 font-bold">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" /> Kết nối
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500 font-medium">Discord Bot</span>
                  <span className="flex items-center gap-1.5 text-emerald-500 font-bold">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" /> Online
                  </span>
                </div>
                <div className="pt-4 border-t border-slate-100">
                  <p className="text-[10px] text-slate-400 leading-relaxed font-medium">
                    Lần đồng bộ cuối cùng: {new Date().toLocaleTimeString()}
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="p-6 rounded-3xl bg-amber-50 border border-amber-100">
              <div className="flex items-center gap-3 mb-4">
                <AlertCircle className="w-5 h-5 text-amber-600" />
                <h4 className="text-sm font-bold text-amber-900">Mẹo quản lý</h4>
              </div>
              <p className="text-xs text-amber-700 leading-relaxed font-medium">
                Hãy sử dụng các mẫu Task soạn sẵn (Bug, Feature) để tiết kiệm 40% thời gian nhập liệu mỗi ngày.
              </p>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

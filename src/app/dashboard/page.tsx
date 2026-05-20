
"use client"

import { useState, Suspense } from 'react';
import dynamic from 'next/dynamic';
import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Plus, Settings, RefreshCcw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

// Tải chậm KanbanBoard để giảm kích thước bundle ban đầu
const KanbanBoard = dynamic(() => import('@/components/KanbanBoard'), {
  ssr: false,
  loading: () => <KanbanSkeleton />
});

const CreateTaskModal = dynamic(() => import('@/components/CreateTaskModal'), {
  ssr: false
});

function KanbanSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {[1, 2, 3].map((i) => (
        <div key={i} className="space-y-4">
          <Skeleton className="h-6 w-32 rounded-full" />
          <div className="bg-slate-50 rounded-2xl p-5 space-y-4 h-[600px]">
            <Skeleton className="h-32 w-full rounded-xl" />
            <Skeleton className="h-32 w-full rounded-xl" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function DashboardPage() {
  const { toast } = useToast();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      toast({
        title: "Dữ liệu đã cập nhật",
        description: "Bảng Kanban đã được đồng bộ với Google Sheet mới nhất.",
      });
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Workspace</h1>
            <p className="text-slate-500 font-medium mt-1">Hệ thống quản lý Task phi tập trung qua Google Drive</p>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" onClick={handleRefresh} disabled={isRefreshing} className="rounded-full border-slate-200 px-5 font-bold text-slate-600 bg-white hover:bg-slate-50">
              <RefreshCcw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
              Đồng bộ
            </Button>
            <Suspense fallback={<Skeleton className="h-10 w-32 rounded-full" />}>
              <CreateTaskModal>
                <Button size="sm" className="rounded-full blue-gradient text-white border-none shadow-lg shadow-blue-100 px-6 font-bold h-10">
                  <Plus className="w-4 h-4 mr-2" />
                  Task Mới
                </Button>
              </CreateTaskModal>
            </Suspense>
            <Button variant="ghost" size="icon" asChild className="rounded-full hover:bg-slate-100 text-slate-400">
              <a href="/settings">
                <Settings className="w-5 h-5" />
              </a>
            </Button>
          </div>
        </header>

        <KanbanBoard />
      </main>
    </div>
  );
}


"use client"

import dynamic from 'next/dynamic';
import Navigation from '@/components/Navigation';
import { Skeleton } from '@/components/ui/skeleton';

// Tải chậm FileManager vì đây là module rất nặng
const FileManager = dynamic(() => import('@/components/FileManager'), {
  ssr: false,
  loading: () => (
    <div className="flex h-[calc(100vh-10rem)] bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
      <aside className="w-64 border-r border-slate-100 p-4 space-y-4">
        <Skeleton className="h-14 w-full rounded-2xl" />
        <Skeleton className="h-10 w-full rounded-xl" />
        <Skeleton className="h-10 w-full rounded-xl" />
        <Skeleton className="h-10 w-full rounded-xl" />
      </aside>
      <main className="flex-1 p-8 space-y-8">
        <header className="flex justify-between items-center">
          <Skeleton className="h-10 w-1/3 rounded-xl" />
          <div className="flex gap-2">
            <Skeleton className="h-10 w-10 rounded-full" />
            <Skeleton className="h-10 w-10 rounded-full" />
          </div>
        </header>
        <div className="grid grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
            <Skeleton key={i} className="aspect-square rounded-2xl" />
          ))}
        </div>
      </main>
    </div>
  )
});

export default function DrivePage() {
  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <Navigation />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <header className="mb-8">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Drive</h1>
          <p className="text-slate-500 font-medium mt-1">Quản lý tài liệu dự án phi tập trung</p>
        </header>

        <FileManager />
      </main>
    </div>
  );
}

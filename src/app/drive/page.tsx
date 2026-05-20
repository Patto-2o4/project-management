"use client"

import Navigation from '@/components/Navigation';
import FileManager from '@/components/FileManager';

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

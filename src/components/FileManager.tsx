"use client"

import { useState } from 'react';
import { 
  FileText, 
  Image as ImageIcon, 
  File as FileIcon, 
  MoreVertical, 
  Search, 
  Grid, 
  List, 
  Plus, 
  Clock, 
  Star, 
  Trash2, 
  Folder,
  FileArchive
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

const files = [
  { id: '1', name: 'Báo cáo Q3.pdf', type: 'pdf', size: '2.4 MB', date: '2 thg 10, 2023', icon: FileText, color: 'text-red-500' },
  { id: '2', name: 'Thiết kế Patto v2.png', type: 'image', size: '1.1 MB', date: '5 thg 10, 2023', icon: ImageIcon, color: 'text-blue-500' },
  { id: '3', name: 'Backup_Database.zip', type: 'archive', size: '156 MB', date: 'Hôm qua', icon: FileArchive, color: 'text-purple-500' },
  { id: '4', name: 'Kế hoạch Marketing.docx', type: 'doc', size: '542 KB', date: '2 giờ trước', icon: FileText, color: 'text-blue-600' },
  { id: '5', name: 'Ảnh Team Offsite.jpg', type: 'image', size: '4.5 MB', date: 'Tuần trước', icon: ImageIcon, color: 'text-emerald-500' },
];

const folders = [
  { name: 'Tài liệu dự án', items: '12 tệp' },
  { name: 'Ảnh & Video', items: '45 tệp' },
  { name: 'Hợp đồng 2024', items: '3 tệp' },
];

export default function FileManager() {
  const [view, setView] = useState<'grid' | 'list'>('grid');

  return (
    <div className="flex h-[calc(100vh-10rem)] bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
      {/* Sidebar - Drive Style */}
      <aside className="w-64 border-r border-slate-100 p-4 flex flex-col gap-2">
        <Button className="blue-gradient text-white rounded-2xl h-14 w-full shadow-lg shadow-blue-100 border-none mb-6 flex items-center justify-start px-6 gap-3 font-bold">
          <Plus className="w-6 h-6" />
          Mới
        </Button>

        <nav className="space-y-1">
          <Button variant="ghost" className="w-full justify-start rounded-xl gap-3 bg-blue-50 text-blue-600 font-bold h-11">
            <Folder className="w-5 h-5" /> Drive của tôi
          </Button>
          <Button variant="ghost" className="w-full justify-start rounded-xl gap-3 text-slate-500 hover:bg-slate-50 h-11 font-medium">
            <Clock className="w-5 h-5" /> Gần đây
          </Button>
          <Button variant="ghost" className="w-full justify-start rounded-xl gap-3 text-slate-500 hover:bg-slate-50 h-11 font-medium">
            <Star className="w-5 h-5" /> Có gắn dấu sao
          </Button>
          <Button variant="ghost" className="w-full justify-start rounded-xl gap-3 text-slate-500 hover:bg-slate-50 h-11 font-medium">
            <Trash2 className="w-5 h-5" /> Thùng rác
          </Button>
        </nav>

        <div className="mt-auto p-4 bg-slate-50 rounded-2xl">
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
            <span>Bộ nhớ</span>
            <span>75%</span>
          </div>
          <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 w-[75%]" />
          </div>
          <p className="text-[11px] text-slate-500 mt-2">11.2 GB trong tổng số 15 GB</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Topbar */}
        <header className="h-16 border-b border-slate-100 px-6 flex items-center justify-between">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input 
              placeholder="Tìm kiếm trong Drive" 
              className="pl-10 h-10 bg-slate-50 border-none rounded-xl focus-visible:ring-1 focus-visible:ring-blue-200"
            />
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="rounded-full" onClick={() => setView(view === 'grid' ? 'list' : 'grid')}>
              {view === 'grid' ? <List className="w-5 h-5" /> : <Grid className="w-5 h-5" />}
            </Button>
          </div>
        </header>

        {/* File Area */}
        <div className="flex-1 overflow-auto p-6">
          <div className="mb-8">
            <h3 className="text-sm font-bold text-slate-500 mb-4 px-2">Thư mục</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {folders.map((folder, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer group">
                  <div className="p-2 rounded-xl bg-slate-100 group-hover:bg-white transition-colors">
                    <Folder className="w-6 h-6 text-slate-400 fill-slate-400" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">{folder.name}</p>
                    <p className="text-[11px] text-slate-400 font-medium">{folder.items}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-500 mb-4 px-2">Tệp</h3>
            {view === 'grid' ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {files.map((file) => (
                  <div key={file.id} className="group rounded-2xl border border-slate-100 p-2 hover:shadow-lg hover:shadow-slate-100 transition-all bg-white overflow-hidden">
                    <div className="aspect-video bg-slate-50 rounded-xl flex items-center justify-center mb-3 relative overflow-hidden">
                      <file.icon className={`w-10 h-10 ${file.color}`} />
                    </div>
                    <div className="px-2 pb-2">
                      <div className="flex items-start justify-between">
                        <p className="text-sm font-bold text-slate-800 truncate flex-1">{file.name}</p>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-6 w-6 rounded-full -mr-2">
                              <MoreVertical className="w-4 h-4 text-slate-400" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="rounded-xl">
                            <DropdownMenuItem>Tải xuống</DropdownMenuItem>
                            <DropdownMenuItem>Đổi tên</DropdownMenuItem>
                            <DropdownMenuItem className="text-red-500">Xóa</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                      <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">{file.size} • {file.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="border border-slate-100 rounded-2xl overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 text-[11px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">
                    <tr>
                      <th className="px-6 py-4">Tên</th>
                      <th className="px-6 py-4">Ngày sửa đổi</th>
                      <th className="px-6 py-4">Kích thước tệp</th>
                      <th className="px-6 py-4"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {files.map((file) => (
                      <tr key={file.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4 flex items-center gap-3">
                          <file.icon className={`w-5 h-5 ${file.color}`} />
                          <span className="text-sm font-bold text-slate-800">{file.name}</span>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-500 font-medium">{file.date}</td>
                        <td className="px-6 py-4 text-sm text-slate-500 font-medium">{file.size}</td>
                        <td className="px-6 py-4 text-right">
                          <Button variant="ghost" size="icon" className="rounded-full">
                            <MoreVertical className="w-4 h-4 text-slate-400" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

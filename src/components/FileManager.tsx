
"use client"

import { useState, useEffect } from 'react';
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
  FileArchive,
  Calendar,
  CheckSquare,
  Image,
  HardDrive,
  RefreshCw,
  MoreHorizontal
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const filesData = [
  { id: '1', name: 'Báo cáo Q3.pdf', type: 'pdf', size: '2.4 MB', date: '2 thg 10, 2023', icon: FileText, color: 'text-red-500' },
  { id: '2', name: 'Thiết kế Patto v2.png', type: 'image', size: '1.1 MB', date: '5 thg 10, 2023', icon: ImageIcon, color: 'text-blue-500' },
  { id: '3', name: 'Backup_Database.zip', type: 'archive', size: '156 MB', date: 'Hôm qua', icon: FileArchive, color: 'text-purple-500' },
];

const foldersData = [
  { id: 'f1', name: 'Tài liệu dự án', items: '12 tệp' },
  { id: 'f2', name: 'Ảnh & Video', items: '45 tệp' },
];

export default function FileManager() {
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [activeTab, setActiveTab] = useState('drive');
  const [isSyncing, setIsSyncing] = useState(false);
  const { toast } = useToast();

  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      toast({
        title: "Đã đồng bộ 2 chiều",
        description: "Mọi thay đổi trên Drive và Web đã được cập nhật khớp nhau.",
      });
    }, 1500);
  };

  const deleteItem = (name: string) => {
    toast({
      title: "Đang xóa trên Drive...",
      description: `Tệp "${name}" đang được xóa vĩnh viễn khỏi Google Drive.`,
    });
  };

  return (
    <div className="flex h-[calc(100vh-10rem)] bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
      {/* Sidebar - Google Style */}
      <aside className="w-64 border-r border-slate-100 p-4 flex flex-col gap-2 bg-slate-50/30">
        <Button className="blue-gradient text-white rounded-2xl h-14 w-full shadow-lg shadow-blue-100 border-none mb-6 flex items-center justify-start px-6 gap-3 font-bold transition-transform active:scale-95">
          <Plus className="w-6 h-6" />
          Mới
        </Button>

        <nav className="space-y-1">
          <Button 
            variant="ghost" 
            onClick={() => setActiveTab('drive')}
            className={cn("w-full justify-start rounded-xl gap-3 h-11 font-bold transition-all", activeTab === 'drive' ? "bg-blue-50 text-blue-600" : "text-slate-500 hover:bg-slate-50")}
          >
            <HardDrive className="w-5 h-5" /> Drive của tôi
          </Button>
          <Button 
            variant="ghost" 
            onClick={() => setActiveTab('photos')}
            className={cn("w-full justify-start rounded-xl gap-3 h-11 font-bold transition-all", activeTab === 'photos' ? "bg-blue-50 text-blue-600" : "text-slate-500 hover:bg-slate-50")}
          >
            <Image className="w-5 h-5" /> Google Photos
          </Button>
          <Button 
            variant="ghost" 
            onClick={() => setActiveTab('tasks')}
            className={cn("w-full justify-start rounded-xl gap-3 h-11 font-bold transition-all", activeTab === 'tasks' ? "bg-blue-50 text-blue-600" : "text-slate-500 hover:bg-slate-50")}
          >
            <CheckSquare className="w-5 h-5" /> Google Tasks
          </Button>
          <Button 
            variant="ghost" 
            onClick={() => setActiveTab('calendar')}
            className={cn("w-full justify-start rounded-xl gap-3 h-11 font-bold transition-all", activeTab === 'calendar' ? "bg-blue-50 text-blue-600" : "text-slate-500 hover:bg-slate-50")}
          >
            <Calendar className="w-5 h-5" /> Google Calendar
          </Button>
        </nav>

        <div className="mt-auto p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
            <span>Bộ nhớ dùng chung</span>
            <span>82%</span>
          </div>
          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 w-[82%]" />
          </div>
          <p className="text-[10px] text-slate-400 mt-2 leading-tight">Dữ liệu được bảo mật bởi Google Cloud</p>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col">
        <header className="h-16 border-b border-slate-100 px-6 flex items-center justify-between bg-white/50 backdrop-blur-sm">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input 
              placeholder={`Tìm kiếm trong ${activeTab === 'drive' ? 'Drive' : activeTab === 'photos' ? 'Photos' : 'Ecosystem'}`} 
              className="pl-10 h-10 bg-slate-50 border-none rounded-xl focus-visible:ring-1 focus-visible:ring-blue-200 transition-all"
            />
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={handleSync} className={cn("rounded-full", isSyncing && "animate-spin text-blue-600")}>
              <RefreshCw className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full" onClick={() => setView(view === 'grid' ? 'list' : 'grid')}>
              {view === 'grid' ? <List className="w-5 h-5" /> : <Grid className="w-5 h-5" />}
            </Button>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-8">
          {activeTab === 'drive' && (
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-500">
              {/* Folders Section */}
              <section>
                <h3 className="text-sm font-bold text-slate-500 mb-5 px-1 uppercase tracking-widest">Thư mục Drive</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {foldersData.map((folder) => (
                    <div key={folder.id} className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100 hover:border-blue-100 hover:bg-blue-50/10 transition-all cursor-pointer group bg-white shadow-sm">
                      <div className="p-2.5 rounded-xl bg-slate-50 group-hover:bg-blue-50 transition-colors">
                        <Folder className="w-6 h-6 text-blue-400 fill-blue-400" />
                      </div>
                      <div className="flex-1 truncate">
                        <p className="text-sm font-bold text-slate-800 truncate">{folder.name}</p>
                        <p className="text-[11px] text-slate-400 font-bold">{folder.items}</p>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                            <MoreHorizontal className="w-4 h-4 text-slate-400" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="rounded-xl p-1">
                          <DropdownMenuItem className="rounded-lg">Đổi tên (Sync)</DropdownMenuItem>
                          <DropdownMenuItem className="rounded-lg">Di chuyển</DropdownMenuItem>
                          <DropdownMenuItem className="text-red-500 rounded-lg" onClick={() => deleteItem(folder.name)}>Xóa trên Drive</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  ))}
                </div>
              </section>

              {/* Files Section */}
              <section>
                <h3 className="text-sm font-bold text-slate-500 mb-5 px-1 uppercase tracking-widest">Tệp tin gần đây</h3>
                {view === 'grid' ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                    {filesData.map((file) => (
                      <div key={file.id} className="group rounded-2xl border border-slate-100 p-2 hover:shadow-xl hover:shadow-blue-50/50 hover:border-blue-100 transition-all bg-white overflow-hidden shadow-sm">
                        <div className="aspect-square bg-slate-50 rounded-xl flex items-center justify-center mb-3 relative overflow-hidden group-hover:scale-[1.02] transition-transform">
                          <file.icon className={`w-12 h-12 ${file.color}`} />
                        </div>
                        <div className="px-2 pb-2">
                          <div className="flex items-start justify-between">
                            <p className="text-sm font-bold text-slate-800 truncate flex-1">{file.name}</p>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-6 w-6 rounded-full -mr-1">
                                  <MoreVertical className="w-4 h-4 text-slate-400" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="rounded-xl">
                                <DropdownMenuItem>Tải xuống</DropdownMenuItem>
                                <DropdownMenuItem>Chia sẻ</DropdownMenuItem>
                                <DropdownMenuItem className="text-red-500" onClick={() => deleteItem(file.name)}>Xóa</DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                          <p className="text-[10px] text-slate-400 font-bold uppercase mt-1 tracking-tight">{file.size} • {file.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="border border-slate-100 rounded-2xl overflow-hidden bg-white shadow-sm">
                    <table className="w-full text-left">
                      <thead className="bg-slate-50/50 text-[11px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">
                        <tr>
                          <th className="px-6 py-4">Tên tệp</th>
                          <th className="px-6 py-4">Sửa đổi</th>
                          <th className="px-6 py-4">Kích thước</th>
                          <th className="px-6 py-4"></th>
                        </tr>
                      </thead>
                      <tbody>
                        {filesData.map((file) => (
                          <tr key={file.id} className="border-b border-slate-50 last:border-none hover:bg-blue-50/30 transition-colors">
                            <td className="px-6 py-4 flex items-center gap-3">
                              <file.icon className={`w-5 h-5 ${file.color}`} />
                              <span className="text-sm font-bold text-slate-800">{file.name}</span>
                            </td>
                            <td className="px-6 py-4 text-[13px] text-slate-500 font-medium">{file.date}</td>
                            <td className="px-6 py-4 text-[13px] text-slate-500 font-medium">{file.size}</td>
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
              </section>
            </div>
          )}

          {activeTab === 'photos' && (
            <div className="text-center py-20 animate-in zoom-in-95 duration-500">
              <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Image className="w-10 h-10 text-blue-500" />
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Google Photos Library</h2>
              <p className="text-slate-500 max-w-sm mx-auto font-medium">Đang tải bộ sưu tập ảnh cá nhân từ tài khoản Google của bạn...</p>
            </div>
          )}

          {activeTab === 'tasks' && (
            <div className="text-center py-20 animate-in slide-in-from-right-4 duration-500">
              <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckSquare className="w-10 h-10 text-emerald-500" />
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 mb-2">My Google Tasks</h2>
              <p className="text-slate-500 max-w-sm mx-auto font-medium">Đồng bộ các danh sách việc cần làm (Tasks) từ Gmail và Calendar.</p>
            </div>
          )}

          {activeTab === 'calendar' && (
            <div className="text-center py-20 animate-in slide-in-from-left-4 duration-500">
              <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Calendar className="w-10 h-10 text-red-500" />
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Google Calendar View</h2>
              <p className="text-slate-500 max-w-sm mx-auto font-medium">Hiển thị lịch trình và các sự kiện quan trọng trong tuần.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

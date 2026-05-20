"use client"

import { useState } from 'react';
import { 
  FileText, 
  Image as ImageIcon, 
  Search, 
  Grid, 
  List, 
  Plus, 
  Clock, 
  Star, 
  Trash2, 
  Folder,
  FileArchive,
  HardDrive,
  RefreshCw,
  MoreHorizontal,
  ChevronRight,
  UserCheck
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';

const filesData = [
  { id: '1', name: 'Q3 Report Final.pdf', type: 'pdf', size: '2.4 MB', date: 'Oct 12, 2023', icon: FileText, color: 'text-red-500' },
  { id: '2', name: 'Patto UI Design.png', type: 'image', size: '4.8 MB', date: 'Oct 05, 2023', icon: ImageIcon, color: 'text-blue-500' },
  { id: '3', name: 'System_Backup.zip', type: 'archive', size: '1.2 GB', date: 'Yesterday', icon: FileArchive, color: 'text-purple-500' },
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
      toast({ title: "Drive Synced", description: "Your local view is up to date." });
    }, 1500);
  };

  return (
    <div className="flex h-[calc(100vh-12rem)] bg-white rounded-[2rem] border border-slate-100 overflow-hidden shadow-2xl shadow-slate-200/50">
      {/* Sidebar - Professional Google Drive Layout */}
      <aside className="w-72 border-r border-slate-100 p-6 flex flex-col gap-6 bg-slate-50/40">
        <Button className="blue-gradient text-white rounded-2xl h-14 w-full shadow-lg shadow-blue-500/20 border-none flex items-center justify-center gap-3 font-bold">
          <Plus className="w-5 h-5" />
          Create New
        </Button>

        <nav className="space-y-1">
          <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-[0.2em] mb-4 ml-2">My Cloud</p>
          {[
            { id: 'drive', label: 'My Drive', icon: HardDrive },
            { id: 'recent', label: 'Recent Files', icon: Clock },
            { id: 'starred', label: 'Starred', icon: Star },
            { id: 'trash', label: 'Trash', icon: Trash2 },
          ].map((item) => (
            <Button 
              key={item.id}
              variant="ghost" 
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full justify-start rounded-xl gap-3 h-11 font-bold transition-all", 
                activeTab === item.id ? "bg-white shadow-sm text-blue-600" : "text-slate-500 hover:bg-white/50"
              )}
            >
              <item.icon className="w-4 h-4" /> 
              {item.label}
              {activeTab === item.id && <ChevronRight className="w-3.5 h-3.5 ml-auto" />}
            </Button>
          ))}
        </nav>

        <div className="mt-auto p-5 google-card border-none bg-white">
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-3">
            <span>Storage</span>
            <span className="text-blue-600">82% Full</span>
          </div>
          <Progress value={82} className="h-1.5 bg-slate-100" />
          <p className="text-[10px] text-slate-400 mt-3 font-medium leading-relaxed">Using 12.3 GB of 15 GB total storage.</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        <header className="h-20 border-b border-slate-100 px-8 flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
            {activeTab === 'drive' ? 'My Drive' : activeTab === 'recent' ? 'Recent' : activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
            <span className="text-xs font-bold text-slate-300">/ Root</span>
          </h2>
          
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={handleSync} className={cn("rounded-full", isSyncing && "animate-spin text-blue-600")}>
              <RefreshCw className="w-5 h-5" />
            </Button>
            <div className="w-px h-6 bg-slate-200 mx-2" />
            <div className="flex bg-slate-100 p-1 rounded-xl">
              <Button 
                variant={view === 'grid' ? 'secondary' : 'ghost'} 
                size="icon" 
                className="h-8 w-8 rounded-lg" 
                onClick={() => setView('grid')}
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button 
                variant={view === 'list' ? 'secondary' : 'ghost'} 
                size="icon" 
                className="h-8 w-8 rounded-lg" 
                onClick={() => setView('list')}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-10 bg-[#FDFDFD]">
          {view === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filesData.map((file) => (
                <div key={file.id} className="google-card p-4 group cursor-pointer relative overflow-hidden">
                  <div className="aspect-[4/3] bg-slate-50 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-[1.03]">
                    <file.icon className={cn("w-14 h-14", file.color)} />
                  </div>
                  <div className="flex items-start justify-between">
                    <div className="truncate pr-4">
                      <p className="text-sm font-bold text-slate-900 truncate mb-1">{file.name}</p>
                      <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-tighter">{file.size} • {file.date}</p>
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
              
              {/* Quick Add Placeholder */}
              <button className="border-2 border-dashed border-slate-100 rounded-[2rem] p-8 flex flex-col items-center justify-center gap-3 hover:border-blue-200 hover:bg-blue-50/30 transition-all group">
                <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                  <Plus className="w-6 h-6 text-slate-400 group-hover:text-blue-500" />
                </div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Upload New</span>
              </button>
            </div>
          ) : (
            <div className="google-card border-none bg-white">
              <table className="w-full text-left">
                <thead className="text-[11px] font-extrabold text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-4">Name</th>
                    <th className="px-6 py-4">Modified</th>
                    <th className="px-6 py-4">Size</th>
                    <th className="px-6 py-4"></th>
                  </tr>
                </thead>
                <tbody>
                  {filesData.map((file) => (
                    <tr key={file.id} className="group border-b border-slate-50/50 hover:bg-blue-50/30 transition-colors">
                      <td className="px-6 py-5 flex items-center gap-4">
                        <div className="p-2 rounded-lg bg-slate-50 group-hover:bg-white">
                          <file.icon className={cn("w-5 h-5", file.color)} />
                        </div>
                        <span className="text-sm font-bold text-slate-900">{file.name}</span>
                      </td>
                      <td className="px-6 py-5 text-xs font-bold text-slate-500">{file.date}</td>
                      <td className="px-6 py-5 text-xs font-bold text-slate-500">{file.size}</td>
                      <td className="px-6 py-5 text-right">
                        <Button variant="ghost" size="icon" className="rounded-full">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
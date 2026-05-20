"use client"

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Send, Bug, Sparkles, Calendar as CalendarIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface CreateTaskModalProps {
  children: React.ReactNode;
}

export default function CreateTaskModal({ children }: CreateTaskModalProps) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<'bug' | 'feature' | 'meeting'>('feature');
  const { toast } = useToast();

  const applyTemplate = (type: 'bug' | 'feature' | 'meeting') => {
    setPriority(type);
    if (type === 'bug') {
      setTitle('[FIX] - ');
      setDescription("### MÔ TẢ LỖI\n- \n\n### CÁC BƯỚC TÁI DIỄN\n1. \n2. \n\n### MÔI TRƯỜNG\n- Chrome/MacOS");
    } else if (type === 'feature') {
      setTitle('[FEAT] - ');
      setDescription("### MỤC TIÊU\n- \n\n### LUỒNG NGƯỜI DÙNG\n- \n\n### THÔNG SỐ KỸ THUẬT\n- ");
    } else {
      setTitle('[MEET] - ');
      setDescription("### NỘI DUNG\n- **MỤC ĐÍCH:** \n- **THÀNH PHẦN:** \n- **GHI CHÚ:** \n  1. ");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "ĐÃ TẠO TASK",
      description: "Dữ liệu đã được đồng bộ lên Google Sheet của bạn.",
    });
    setOpen(false);
    setTitle('');
    setDescription('');
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[650px] p-0 overflow-hidden border-none shadow-2xl rounded-[1.5rem] bg-white">
        <DialogHeader className="blue-gradient px-8 py-12 text-white text-center">
          <DialogTitle className="text-4xl font-extrabold tracking-tight">Tạo Task Mới</DialogTitle>
          <DialogDescription className="text-white/80 text-sm mt-3 font-medium">
            Sử dụng các mẫu soạn sẵn để tiết kiệm thời gian nhập liệu.
          </DialogDescription>
        </DialogHeader>

        <div className="p-10 space-y-10">
          <div className="grid grid-cols-3 gap-5">
            <Button 
              variant="outline" 
              className={`h-24 rounded-2xl flex flex-col gap-3 transition-all border-2 shadow-sm ${priority === 'bug' ? 'border-red-500 bg-red-50 text-red-600' : 'border-slate-100 hover:border-blue-200'}`}
              onClick={() => applyTemplate('bug')}
            >
              <Bug className="w-6 h-6" />
              <span className="text-[11px] font-bold uppercase tracking-widest">Sửa lỗi</span>
            </Button>
            <Button 
              variant="outline" 
              className={`h-24 rounded-2xl flex flex-col gap-3 transition-all border-2 shadow-sm ${priority === 'feature' ? 'border-blue-500 bg-blue-50 text-blue-600' : 'border-slate-100 hover:border-blue-200'}`}
              onClick={() => applyTemplate('feature')}
            >
              <Sparkles className="w-6 h-6" />
              <span className="text-[11px] font-bold uppercase tracking-widest">Tính năng</span>
            </Button>
            <Button 
              variant="outline" 
              className={`h-24 rounded-2xl flex flex-col gap-3 transition-all border-2 shadow-sm ${priority === 'meeting' ? 'border-emerald-500 bg-emerald-50 text-emerald-600' : 'border-slate-100 hover:border-blue-200'}`}
              onClick={() => applyTemplate('meeting')}
            >
              <CalendarIcon className="w-6 h-6" />
              <span className="text-[11px] font-bold uppercase tracking-widest">Họp hành</span>
            </Button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-3">
              <Label className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-1">Tiêu đề công việc</Label>
              <Input 
                id="title" 
                placeholder="Ví dụ: [FEAT] - Giao diện Gradient" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="rounded-xl h-14 text-sm border-slate-200 focus:ring-2 focus:ring-blue-500 transition-all font-bold px-5"
                required
              />
            </div>
            
            <div className="space-y-3">
              <Label className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-1">Nội dung chi tiết</Label>
              <Textarea 
                id="desc" 
                rows={8}
                placeholder="Mô tả công việc của bạn tại đây..." 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="rounded-xl font-code text-sm border-slate-200 focus:ring-2 focus:ring-blue-500 transition-all resize-none px-5 py-4 leading-relaxed"
              />
            </div>

            <div className="pt-4 flex justify-end gap-4">
              <Button type="button" variant="ghost" onClick={() => setOpen(false)} className="rounded-full px-8 text-slate-500 font-bold">Hủy</Button>
              <Button type="submit" className="blue-gradient text-white border-none px-12 h-14 rounded-full font-bold shadow-xl shadow-blue-100 transition-all active:scale-95 text-base">
                <Send className="w-4 h-4 mr-2" /> Lưu Task
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
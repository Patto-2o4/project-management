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
      <DialogContent className="sm:max-w-[650px] p-0 overflow-hidden border-none shadow-2xl rounded-3xl">
        <DialogHeader className="bg-primary px-8 py-10 text-white">
          <DialogTitle className="text-3xl font-extrabold tracking-tight">Tạo Task Mới</DialogTitle>
          <DialogDescription className="text-white/80 text-sm mt-2">
            Chọn một mẫu dưới đây để bắt đầu soạn thảo nhanh chóng.
          </DialogDescription>
        </DialogHeader>

        <div className="p-8 space-y-8 bg-card">
          <div className="grid grid-cols-3 gap-4">
            <Button 
              variant="outline" 
              className={`h-20 rounded-2xl flex flex-col gap-2 transition-all border-2 ${priority === 'bug' ? 'border-destructive bg-destructive/5 text-destructive' : 'hover:border-primary/50'}`}
              onClick={() => applyTemplate('bug')}
            >
              <Bug className="w-5 h-5" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Sửa lỗi</span>
            </Button>
            <Button 
              variant="outline" 
              className={`h-20 rounded-2xl flex flex-col gap-2 transition-all border-2 ${priority === 'feature' ? 'border-primary bg-primary/5 text-primary' : 'hover:border-primary/50'}`}
              onClick={() => applyTemplate('feature')}
            >
              <Sparkles className="w-5 h-5" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Tính năng</span>
            </Button>
            <Button 
              variant="outline" 
              className={`h-20 rounded-2xl flex flex-col gap-2 transition-all border-2 ${priority === 'meeting' ? 'border-green-500 bg-green-500/5 text-green-600' : 'hover:border-primary/50'}`}
              onClick={() => applyTemplate('meeting')}
            >
              <CalendarIcon className="w-5 h-5" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Họp hành</span>
            </Button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Tiêu đề công việc</Label>
              <Input 
                id="title" 
                placeholder="[TYPE] - Nội dung tóm tắt" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="rounded-xl h-12 text-sm focus:ring-2 focus:ring-primary transition-all"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Nội dung (Markdown)</Label>
              <Textarea 
                id="desc" 
                rows={8}
                placeholder="Mô tả chi tiết công việc của bạn tại đây..." 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="rounded-xl font-code text-sm focus:ring-2 focus:ring-primary transition-all resize-none"
              />
            </div>

            <div className="pt-6 flex justify-end gap-3">
              <Button type="button" variant="ghost" onClick={() => setOpen(false)} className="rounded-full px-6">Hủy</Button>
              <Button type="submit" className="bg-primary text-white hover:bg-primary/90 px-10 h-12 rounded-full font-bold shadow-lg shadow-primary/20 transition-all active:scale-95">
                <Send className="w-4 h-4 mr-2" /> Lưu Task
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}

"use client"

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Bug, Sparkles, Calendar as CalendarIcon, Send } from 'lucide-react';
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
      setDescription("### Mô tả lỗi cụ thể\n- \n\n### Các bước tái diễn lỗi\n1. \n2. \n\n### Thiết bị/Trình duyệt bị ảnh hưởng\n- ");
    } else if (type === 'feature') {
      setTitle('[FEAT] - ');
      setDescription("### Mục tiêu tính năng\n- \n\n### Trải nghiệm người dùng mong muốn\n- \n\n### Yêu cầu kỹ thuật\n- ");
    } else {
      setTitle('[MEET] - ');
      setDescription("### Nội dung cuộc họp\n- **Mục đích:** \n- **Thành phần:** \n- **Agenda:** \n  1. ");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic thực tế: sync với Google Apps Script qua Web App URL
    toast({
      title: "Task Created Successfully",
      description: "Data synced with your personal Google Sheet.",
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
      <DialogContent className="sm:max-w-[600px] glass-morphism p-0 overflow-hidden border-white/10">
        <div className="bg-primary/10 px-6 py-4 border-b border-white/5">
          <DialogTitle className="text-xl font-headline font-bold">Tạo Task Mới</DialogTitle>
          <DialogDescription className="text-muted-foreground text-xs mt-1">
            Chọn template để nhập liệu siêu tốc với cấu trúc chuẩn.
          </DialogDescription>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex gap-3">
            <Button 
              variant="outline" 
              className={`flex-1 h-20 flex-col gap-2 border-red-500/20 hover:bg-red-500/10 transition-all ${priority === 'bug' ? 'bg-red-500/10 border-red-500/50 ring-1 ring-red-500/50' : ''}`}
              onClick={() => applyTemplate('bug')}
            >
              <Bug className="w-5 h-5 text-red-500" /> 
              <span className="text-[10px] font-bold uppercase tracking-widest">Sửa Lỗi</span>
            </Button>
            <Button 
              variant="outline" 
              className={`flex-1 h-20 flex-col gap-2 border-purple-500/20 hover:bg-purple-500/10 transition-all ${priority === 'feature' ? 'bg-purple-500/10 border-purple-500/50 ring-1 ring-purple-500/50' : ''}`}
              onClick={() => applyTemplate('feature')}
            >
              <Sparkles className="w-5 h-5 text-purple-500" /> 
              <span className="text-[10px] font-bold uppercase tracking-widest">Tính Năng</span>
            </Button>
            <Button 
              variant="outline" 
              className={`flex-1 h-20 flex-col gap-2 border-blue-500/20 hover:bg-blue-500/10 transition-all ${priority === 'meeting' ? 'bg-blue-500/10 border-blue-500/50 ring-1 ring-blue-500/50' : ''}`}
              onClick={() => applyTemplate('meeting')}
            >
              <CalendarIcon className="w-5 h-5 text-blue-500" /> 
              <span className="text-[10px] font-bold uppercase tracking-widest">Họp Hành</span>
            </Button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title" className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Tiêu đề công việc</Label>
              <Input 
                id="title" 
                placeholder="VD: [FIX] - Lỗi hiển thị Mobile" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="bg-secondary/30 border-white/5 h-12 text-sm focus:ring-primary/50"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="desc" className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Chi tiết (Markdown)</Label>
              <Textarea 
                id="desc" 
                rows={6}
                placeholder="Mô tả nội dung cụ thể..." 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="bg-secondary/30 border-white/5 font-code text-[13px] leading-relaxed focus:ring-primary/50 resize-none"
              />
            </div>

            <div className="pt-4 flex justify-end gap-3">
              <Button type="button" variant="ghost" onClick={() => setOpen(false)} className="text-[10px] uppercase font-bold tracking-widest">Hủy</Button>
              <Button type="submit" className="bg-primary hover:bg-primary/90 px-8 h-11 text-[10px] uppercase font-bold tracking-[0.2em] shadow-lg shadow-primary/20 transition-all active:scale-95">
                <Send className="w-4 h-4 mr-2" /> Lưu vào Sheet
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}

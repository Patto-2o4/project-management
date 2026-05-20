
"use client"

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Bug, Sparkles, Calendar as CalendarIcon, Send } from 'lucide-react';

interface CreateTaskModalProps {
  children: React.ReactNode;
}

export default function CreateTaskModal({ children }: CreateTaskModalProps) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<'bug' | 'feature' | 'meeting'>('feature');

  const applyTemplate = (type: 'bug' | 'feature' | 'meeting') => {
    setPriority(type);
    if (type === 'bug') {
      setTitle('[FIX] - ');
      setDescription("## Mô tả lỗi\n- **Vấn đề:** \n- **Các bước tái diễn:** \n- **Môi trường:** ");
    } else if (type === 'feature') {
      setTitle('[FEAT] - ');
      setDescription("## Tính năng mới\n- **Mục tiêu:** \n- **Trải nghiệm người dùng:** \n- **Yêu cầu kỹ thuật:** ");
    } else {
      setTitle('[MEET] - ');
      setDescription("## Nội dung họp\n- **Mục đích:** \n- **Thành phần tham dự:** \n- **Agenda:** ");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic thực tế: sync với Google Apps Script qua Web App URL
    setOpen(false);
    setTitle('');
    setDescription('');
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] glass-morphism p-0 overflow-hidden">
        <div className="bg-primary/10 px-6 py-4 border-b border-white/5">
          <DialogTitle className="text-xl font-headline font-bold">Tạo Task Mới</DialogTitle>
          <DialogDescription className="text-muted-foreground text-xs mt-1">
            Chọn template để tự động điền các thông tin cần thiết.
          </DialogDescription>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex gap-3">
            <Button 
              variant="outline" 
              className={`flex-1 h-20 flex-col gap-2 border-red-500/20 hover:bg-red-500/10 ${priority === 'bug' ? 'bg-red-500/10 border-red-500/50 ring-1 ring-red-500/50' : ''}`}
              onClick={() => applyTemplate('bug')}
            >
              <Bug className="w-5 h-5 text-red-500" /> 
              <span className="text-xs font-bold uppercase tracking-wider">Sửa Lỗi</span>
            </Button>
            <Button 
              variant="outline" 
              className={`flex-1 h-20 flex-col gap-2 border-indigo-500/20 hover:bg-indigo-500/10 ${priority === 'feature' ? 'bg-indigo-500/10 border-indigo-500/50 ring-1 ring-indigo-500/50' : ''}`}
              onClick={() => applyTemplate('feature')}
            >
              <Sparkles className="w-5 h-5 text-indigo-500" /> 
              <span className="text-xs font-bold uppercase tracking-wider">Tính Năng</span>
            </Button>
            <Button 
              variant="outline" 
              className={`flex-1 h-20 flex-col gap-2 border-blue-500/20 hover:bg-blue-500/10 ${priority === 'meeting' ? 'bg-blue-500/10 border-blue-500/50 ring-1 ring-blue-500/50' : ''}`}
              onClick={() => applyTemplate('meeting')}
            >
              <CalendarIcon className="w-5 h-5 text-blue-500" /> 
              <span className="text-xs font-bold uppercase tracking-wider">Họp Hành</span>
            </Button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title" className="text-xs font-bold text-muted-foreground uppercase">Tiêu đề công việc</Label>
              <Input 
                id="title" 
                placeholder="VD: [FIX] - Database connection" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="bg-secondary/30 border-white/5 h-12 text-sm focus:ring-primary/50"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="desc" className="text-xs font-bold text-muted-foreground uppercase">Chi tiết (Markdown)</Label>
              <Textarea 
                id="desc" 
                rows={8}
                placeholder="Nội dung công việc cụ thể..." 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="bg-secondary/30 border-white/5 font-code text-[13px] leading-relaxed focus:ring-primary/50"
              />
            </div>

            <div className="pt-4 flex justify-end gap-3">
              <Button type="button" variant="ghost" onClick={() => setOpen(false)} className="text-xs uppercase font-bold tracking-widest">Hủy</Button>
              <Button type="submit" className="bg-primary hover:bg-primary/90 px-8 h-11 text-xs uppercase font-bold tracking-[0.2em] shadow-lg shadow-primary/20">
                <Send className="w-4 h-4 mr-2" /> Lưu Task
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}

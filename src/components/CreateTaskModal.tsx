"use client"

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Send } from 'lucide-react';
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
      setDescription("### DESCRIPTION\n- \n\n### STEPS\n1. \n2. \n\n### ENVIRONMENT\n- ");
    } else if (type === 'feature') {
      setTitle('[FEAT] - ');
      setDescription("### GOAL\n- \n\n### UX FLOW\n- \n\n### TECH SPECS\n- ");
    } else {
      setTitle('[MEET] - ');
      setDescription("### AGENDA\n- **PURPOSE:** \n- **ATTENDEES:** \n- **NOTES:** \n  1. ");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "TASK CREATED",
      description: "Data synced to your sheet.",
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
      <DialogContent className="sm:max-w-[600px] bg-black border-white/20 p-0 rounded-none overflow-hidden">
        <div className="border-b border-white/10 px-8 py-6">
          <DialogTitle className="text-2xl font-bold uppercase tracking-[0.2em]">New Task</DialogTitle>
          <DialogDescription className="text-white/40 text-[10px] uppercase tracking-widest mt-2">
            Select a template to begin.
          </DialogDescription>
        </div>

        <div className="p-8 space-y-8">
          <div className="grid grid-cols-3 gap-4">
            {(['bug', 'feature', 'meeting'] as const).map((type) => (
              <Button 
                key={type}
                variant="outline" 
                className={`h-16 rounded-none border-white/10 text-[10px] font-bold uppercase tracking-widest transition-all ${priority === type ? 'bg-white text-black border-white' : 'hover:border-white/40'}`}
                onClick={() => applyTemplate(type)}
              >
                {type}
              </Button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">Title</Label>
              <Input 
                id="title" 
                placeholder="[TYPE] - SUBJECT" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="bg-transparent border-white/10 rounded-none h-12 text-sm focus:border-white transition-colors"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">Content (Markdown)</Label>
              <Textarea 
                id="desc" 
                rows={6}
                placeholder="..." 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="bg-transparent border-white/10 rounded-none font-code text-[12px] focus:border-white transition-colors resize-none"
              />
            </div>

            <div className="pt-6 flex justify-end gap-4">
              <Button type="button" variant="ghost" onClick={() => setOpen(false)} className="text-[10px] uppercase font-bold tracking-widest rounded-none">Cancel</Button>
              <Button type="submit" className="bg-white text-black hover:bg-white/90 px-10 h-12 text-[10px] uppercase font-bold tracking-[0.3em] rounded-none transition-all active:scale-95">
                <Send className="w-4 h-4 mr-2" /> Save
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
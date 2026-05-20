
"use client"

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Bug, Sparkles, Calendar as CalendarIcon } from 'lucide-react';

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
      setDescription("## Bug Report\n- **Issue:** \n- **Steps to reproduce:** \n- **Environment:** ");
    } else if (type === 'feature') {
      setTitle('[FEAT] - ');
      setDescription("## Feature Proposal\n- **User Story:** \n- **Expected Outcome:** ");
    } else {
      setTitle('[MEET] - ');
      setDescription("## Meeting Agenda\n- **Objective:** \n- **Attendees:** ");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app: sync with GAS
    setOpen(false);
    setTitle('');
    setDescription('');
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[550px] bg-card border-white/10">
        <DialogHeader>
          <DialogTitle className="text-2xl">Create New Task</DialogTitle>
          <DialogDescription>
            Choose a template to populate details automatically.
          </DialogDescription>
        </DialogHeader>

        <div className="flex gap-2 mb-6 mt-2">
          <Button 
            variant="outline" 
            size="sm" 
            className={`flex-1 border-red-500/20 hover:bg-red-500/10 ${priority === 'bug' ? 'bg-red-500/10 border-red-500/50' : ''}`}
            onClick={() => applyTemplate('bug')}
          >
            <Bug className="w-4 h-4 mr-2 text-red-500" /> Bug Fix
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            className={`flex-1 border-purple-500/20 hover:bg-purple-500/10 ${priority === 'feature' ? 'bg-purple-500/10 border-purple-500/50' : ''}`}
            onClick={() => applyTemplate('feature')}
          >
            <Sparkles className="w-4 h-4 mr-2 text-purple-500" /> Feature
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            className={`flex-1 border-blue-500/20 hover:bg-blue-500/10 ${priority === 'meeting' ? 'bg-blue-500/10 border-blue-500/50' : ''}`}
            onClick={() => applyTemplate('meeting')}
          >
            <CalendarIcon className="w-4 h-4 mr-2 text-blue-500" /> Meeting
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Task Title</Label>
            <Input 
              id="title" 
              placeholder="e.g. [FIX] - Database connection" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-secondary/50 border-white/5"
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="desc">Description</Label>
            <Textarea 
              id="desc" 
              rows={6}
              placeholder="What needs to be done?" 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-secondary/50 border-white/5 font-code text-xs"
            />
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" className="bg-primary hover:bg-primary/90 px-8">Save Task</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

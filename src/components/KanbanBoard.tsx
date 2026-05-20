"use client"

import { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Clock, Zap, CheckCircle2, User, Wifi, WifiOff } from 'lucide-react';
import { cn } from '@/lib/utils';

type TaskStatus = 'todo' | 'in-progress' | 'done';
type TaskPriority = 'bug' | 'feature' | 'meeting';

interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  updatedAt: string;
}

const initialTasks: Task[] = [
  { id: '1', title: '[FIX] - Rò rỉ Auth Token', description: 'Kiểm tra memory leak trong OAuth handler tại middleware.', status: 'todo', priority: 'bug', updatedAt: '2 giờ trước' },
  { id: '2', title: '[FEAT] - Discord Buttons', description: 'Triển khai nút bấm tương tác cho webhooks sử dụng Interaction Endpoint.', status: 'in-progress', priority: 'feature', updatedAt: '1 giờ trước' },
  { id: '3', title: '[MEET] - Họp Weekly Sync', description: 'Review lộ trình phát triển quý 3 và thống nhất KPI.', status: 'done', priority: 'meeting', updatedAt: 'Hôm qua' },
];

const columns = [
  { id: 'todo', title: 'Cần làm', color: 'border-white/20' },
  { id: 'in-progress', title: 'Đang làm', color: 'border-white/40' },
  { id: 'done', title: 'Hoàn thành', color: 'border-white' },
];

export default function KanbanBoard() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [isMounted, setIsMounted] = useState(false);
  const [syncStatus, setSyncStatus] = useState<'online' | 'offline' | 'syncing'>('online');
  const { toast } = useToast();

  useEffect(() => {
    setIsMounted(true);
    const wakeUpServer = async () => {
      setSyncStatus('syncing');
      setTimeout(() => setSyncStatus('online'), 1500);
    };
    wakeUpServer();
  }, []);

  const onDragEnd = async (result: DropResult) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    const previousTasks = [...tasks];
    
    const newTasks = tasks.map(t => {
      if (t.id === draggableId) {
        return { ...t, status: destination.droppableId as TaskStatus };
      }
      return t;
    });
    setTasks(newTasks);

    setSyncStatus('syncing');

    try {
      const isSuccess = Math.random() > 0.05; 
      if (!isSuccess) throw new Error("Connection lost");
      setSyncStatus('online');
    } catch (error) {
      setTasks(previousTasks);
      setSyncStatus('offline');
      toast({
        variant: "destructive",
        title: "Lỗi đồng bộ (Rollback)",
        description: "Đang khôi phục vị trí cũ.",
      });
    }
  };

  const getPriorityBadge = (p: TaskPriority) => {
    switch (p) {
      case 'bug': return <Badge variant="outline" className="rounded-none border-white/40 text-white text-[9px] uppercase font-bold tracking-tighter">Bug</Badge>;
      case 'feature': return <Badge variant="outline" className="rounded-none border-white/40 text-white text-[9px] uppercase font-bold tracking-tighter">Feature</Badge>;
      case 'meeting': return <Badge variant="outline" className="rounded-none border-white/40 text-white text-[9px] uppercase font-bold tracking-tighter">Meeting</Badge>;
    }
  };

  if (!isMounted) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 px-2">
        <div className={cn(
          "flex items-center gap-2 px-3 py-1 text-[10px] font-bold uppercase tracking-widest border border-white/10",
          syncStatus === 'online' ? "text-white" :
          syncStatus === 'syncing' ? "text-white/50 animate-pulse" :
          "text-white/30"
        )}>
          {syncStatus === 'online' ? <Wifi className="w-3 h-3" /> : syncStatus === 'syncing' ? <Zap className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
          {syncStatus === 'online' ? "Live" : syncStatus === 'syncing' ? "Sync" : "Offline"}
        </div>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {columns.map(col => (
            <div key={col.id} className="flex flex-col gap-4">
              <div className={cn("flex items-center justify-between px-2 border-b border-white/10 pb-2")}>
                <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-white flex items-center gap-3">
                  {col.title}
                  <span className="text-white/30 text-[9px] font-normal">
                    /{tasks.filter(t => t.status === col.id).length}
                  </span>
                </h3>
              </div>
              
              <Droppable droppableId={col.id}>
                {(provided, snapshot) => (
                  <div
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                    className={cn(
                      "min-h-[600px] flex flex-col gap-4 transition-colors p-1",
                      snapshot.isDraggingOver && "bg-white/[0.02]"
                    )}
                  >
                    {tasks
                      .filter(t => t.status === col.id)
                      .map((task, index) => (
                        <Draggable key={task.id} draggableId={task.id} index={index}>
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className={cn(
                                "task-card",
                                snapshot.isDragging && "border-white z-50 scale-[1.02]"
                              )}
                            >
                              <div className="flex items-center justify-between mb-4">
                                {getPriorityBadge(task.priority)}
                                <div className="flex items-center gap-1 text-[9px] text-white/40 uppercase font-bold tracking-wider">
                                  <Clock className="w-2.5 h-2.5" />
                                  {task.updatedAt}
                                </div>
                              </div>
                              <h4 className="font-bold text-sm mb-2 leading-tight uppercase tracking-tight">
                                {task.title}
                              </h4>
                              <p className="text-[11px] text-white/60 line-clamp-2 leading-relaxed font-light">
                                {task.description}
                              </p>
                              
                              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <div className="w-5 h-5 border border-white/20 flex items-center justify-center">
                                    <User className="w-3 h-3 text-white" />
                                  </div>
                                  <span className="text-[9px] text-white/40 font-bold uppercase">Dev_01</span>
                                </div>
                                {task.status === 'done' ? (
                                  <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                                ) : (
                                  <div className="w-2 h-2 bg-white/20 rounded-full" />
                                )}
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          ))}
        </div>
      </DragDropContext>
    </div>
  );
}
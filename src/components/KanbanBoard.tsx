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
  { id: 'todo', title: 'Cần làm', color: 'bg-muted/50' },
  { id: 'in-progress', title: 'Đang làm', color: 'bg-primary/5' },
  { id: 'done', title: 'Hoàn thành', color: 'bg-green-500/5' },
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
      case 'bug': return <Badge variant="outline" className="rounded-md border-destructive/30 text-destructive bg-destructive/5 px-2 py-0 text-[10px] font-bold uppercase">Bug</Badge>;
      case 'feature': return <Badge variant="outline" className="rounded-md border-primary/30 text-primary bg-primary/5 px-2 py-0 text-[10px] font-bold uppercase">Feature</Badge>;
      case 'meeting': return <Badge variant="outline" className="rounded-md border-green-500/30 text-green-500 bg-green-500/5 px-2 py-0 text-[10px] font-bold uppercase">Meeting</Badge>;
    }
  };

  if (!isMounted) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className={cn(
          "flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-full border transition-all",
          syncStatus === 'online' ? "bg-green-500/10 text-green-600 border-green-500/20" :
          syncStatus === 'syncing' ? "bg-primary/10 text-primary border-primary/20 animate-pulse" :
          "bg-destructive/10 text-destructive border-destructive/20"
        )}>
          {syncStatus === 'online' ? <Wifi className="w-3.5 h-3.5" /> : syncStatus === 'syncing' ? <Zap className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
          {syncStatus === 'online' ? "Đã kết nối" : syncStatus === 'syncing' ? "Đang đồng bộ..." : "Ngoại tuyến"}
        </div>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {columns.map(col => (
            <div key={col.id} className="flex flex-col gap-4">
              <div className="flex items-center justify-between px-2 pb-2">
                <h3 className="text-sm font-bold text-foreground/80 flex items-center gap-2">
                  {col.title}
                  <span className="bg-muted px-2 py-0.5 rounded-full text-[10px] font-medium text-muted-foreground">
                    {tasks.filter(t => t.status === col.id).length}
                  </span>
                </h3>
              </div>
              
              <Droppable droppableId={col.id}>
                {(provided, snapshot) => (
                  <div
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                    className={cn(
                      "kanban-column",
                      col.color,
                      snapshot.isDraggingOver && "ring-2 ring-primary/20 ring-inset"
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
                                snapshot.isDragging && "scale-[1.02] shadow-xl ring-2 ring-primary border-transparent z-50"
                              )}
                            >
                              <div className="flex items-center justify-between mb-3">
                                {getPriorityBadge(task.priority)}
                                <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground font-medium">
                                  <Clock className="w-3 h-3" />
                                  {task.updatedAt}
                                </div>
                              </div>
                              <h4 className="font-bold text-[15px] mb-2 leading-tight tracking-tight">
                                {task.title}
                              </h4>
                              <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed font-normal">
                                {task.description}
                              </p>
                              
                              <div className="mt-5 pt-4 border-t border-border flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <div className="w-6 h-6 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                                    <User className="w-3.5 h-3.5 text-primary" />
                                  </div>
                                  <span className="text-xs text-muted-foreground font-medium">Dev_01</span>
                                </div>
                                {task.status === 'done' ? (
                                  <div className="bg-green-500/10 p-1 rounded-full">
                                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                                  </div>
                                ) : (
                                  <div className="w-2 h-2 bg-primary/30 rounded-full" />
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
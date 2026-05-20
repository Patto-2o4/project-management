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
  { id: 'todo', title: 'Cần làm', color: 'bg-slate-50' },
  { id: 'in-progress', title: 'Đang làm', color: 'bg-blue-50/30' },
  { id: 'done', title: 'Hoàn thành', color: 'bg-emerald-50/30' },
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
      case 'bug': return <Badge variant="outline" className="rounded-md border-red-200 text-red-600 bg-red-50 px-2 py-0 text-[10px] font-bold uppercase">Bug Fix</Badge>;
      case 'feature': return <Badge variant="outline" className="rounded-md border-blue-200 text-blue-600 bg-blue-50 px-2 py-0 text-[10px] font-bold uppercase">Feature</Badge>;
      case 'meeting': return <Badge variant="outline" className="rounded-md border-emerald-200 text-emerald-600 bg-emerald-50 px-2 py-0 text-[10px] font-bold uppercase">Meeting</Badge>;
    }
  };

  if (!isMounted) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className={cn(
          "flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-full border transition-all",
          syncStatus === 'online' ? "bg-emerald-50 text-emerald-600 border-emerald-100" :
          syncStatus === 'syncing' ? "bg-blue-50 text-blue-600 border-blue-100 animate-pulse" :
          "bg-red-50 text-red-600 border-red-100"
        )}>
          {syncStatus === 'online' ? <Wifi className="w-3.5 h-3.5" /> : syncStatus === 'syncing' ? <Zap className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
          {syncStatus === 'online' ? "Đã kết nối" : syncStatus === 'syncing' ? "Đang đồng bộ..." : "Ngoại tuyến"}
        </div>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {columns.map(col => (
            <div key={col.id} className="flex flex-col gap-5">
              <div className="flex items-center justify-between px-2">
                <h3 className="text-[13px] font-extrabold text-slate-800 uppercase tracking-widest flex items-center gap-2">
                  {col.title}
                  <span className="bg-slate-200/50 px-2.5 py-0.5 rounded-full text-[10px] font-bold text-slate-500">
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
                      snapshot.isDraggingOver && "ring-2 ring-blue-100 ring-inset bg-blue-50/10"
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
                                snapshot.isDragging && "scale-[1.03] shadow-2xl ring-2 ring-blue-500 border-transparent z-50 bg-white"
                              )}
                            >
                              <div className="flex items-center justify-between mb-4">
                                {getPriorityBadge(task.priority)}
                                <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-bold">
                                  <Clock className="w-3 h-3" />
                                  {task.updatedAt}
                                </div>
                              </div>
                              <h4 className="font-bold text-[16px] mb-2 text-slate-800 leading-snug tracking-tight">
                                {task.title}
                              </h4>
                              <p className="text-[13px] text-slate-500 line-clamp-2 leading-relaxed font-medium">
                                {task.description}
                              </p>
                              
                              <div className="mt-5 pt-4 border-t border-slate-50 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <div className="w-7 h-7 rounded-full blue-gradient flex items-center justify-center shadow-md shadow-blue-100">
                                    <User className="w-4 h-4 text-white" />
                                  </div>
                                  <span className="text-xs text-slate-600 font-bold">Dev_01</span>
                                </div>
                                {task.status === 'done' ? (
                                  <div className="bg-emerald-50 p-1.5 rounded-full">
                                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                                  </div>
                                ) : (
                                  <div className="w-2.5 h-2.5 bg-blue-200 rounded-full animate-pulse" />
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
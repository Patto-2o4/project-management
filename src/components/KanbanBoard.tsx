
"use client"

import { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Clock, Zap, MoreVertical, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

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
  { id: 'todo', title: 'Cần làm', color: 'border-t-slate-500' },
  { id: 'in-progress', title: 'Đang làm', color: 'border-t-indigo-500' },
  { id: 'done', title: 'Hoàn thành', color: 'border-t-green-500' },
];

export default function KanbanBoard() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [isMounted, setIsMounted] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const onDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    // --- OPTIMISTIC UI PIPELINE ---
    const newTasks = Array.from(tasks);
    const taskIndex = newTasks.findIndex(t => t.id === draggableId);
    if (taskIndex === -1) return;

    const task = newTasks[taskIndex];
    const oldStatus = task.status;
    const newStatus = destination.droppableId as TaskStatus;

    // Cập nhật state cục bộ ngay lập tức (0ms perceived latency)
    task.status = newStatus;
    setTasks(newTasks);

    toast({
      title: "Cập nhật trạng thái",
      description: `Đã chuyển "${task.title}" sang cột ${newStatus}.`,
      duration: 1500,
    });

    // Gửi ngầm request sang Google Apps Script
    // fetch(APPS_SCRIPT_URL, { method: 'POST', body: JSON.stringify({ action: 'update', id: draggableId, status: newStatus }) })
    //   .catch(err => { 
    //      Rollback logic if failed
    //      setTasks(prev => prev.map(t => t.id === draggableId ? {...t, status: oldStatus} : t));
    //   });
  };

  const getPriorityBadge = (p: TaskPriority) => {
    switch (p) {
      case 'bug': return <Badge variant="destructive" className="bg-red-950/30 text-red-400 border-red-500/20 font-bold px-3">🐛 Sửa lỗi</Badge>;
      case 'feature': return <Badge className="bg-purple-950/30 text-purple-400 border-purple-500/20 font-bold px-3">✨ Tính năng</Badge>;
      case 'meeting': return <Badge className="bg-blue-950/30 text-blue-400 border-blue-500/20 font-bold px-3">📅 Họp hành</Badge>;
    }
  };

  if (!isMounted) return null;

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {columns.map(col => (
          <div key={col.id} className="flex flex-col gap-4">
            <div className={`flex items-center justify-between px-3 border-t-2 ${col.color} pt-4`}>
              <h3 className="font-headline font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-3">
                {col.title}
                <span className="w-5 h-5 flex items-center justify-center bg-secondary/50 rounded-full text-[9px] font-bold opacity-70">
                  {tasks.filter(t => t.status === col.id).length}
                </span>
              </h3>
              <Button variant="ghost" size="icon" className="h-6 w-6 opacity-30 hover:opacity-100">
                <MoreVertical className="w-3 h-3" />
              </Button>
            </div>
            
            <Droppable droppableId={col.id}>
              {(provided, snapshot) => (
                <div
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                  className={`kanban-column transition-all duration-300 ${snapshot.isDraggingOver ? 'bg-indigo-500/5 border-indigo-500/10' : ''}`}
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
                            className={`task-card group relative ${snapshot.isDragging ? 'shadow-2xl ring-2 ring-primary/50 border-primary scale-[1.02] z-50' : ''}`}
                          >
                            <div className="flex items-center justify-between mb-4">
                              {getPriorityBadge(task.priority)}
                              <div className="flex items-center gap-1.5 text-[9px] text-muted-foreground font-medium uppercase tracking-tighter">
                                <Clock className="w-3 h-3" />
                                <span>{task.updatedAt}</span>
                              </div>
                            </div>
                            <h4 className="font-bold text-[15px] mb-2 leading-snug group-hover:text-primary transition-colors pr-6">
                              {task.title}
                            </h4>
                            <p className="text-[12px] text-muted-foreground mb-6 line-clamp-2 leading-relaxed opacity-70 group-hover:opacity-100 transition-opacity">
                              {task.description}
                            </p>
                            
                            <div className="flex items-center justify-between pt-4 border-t border-white/5">
                              <div className="flex -space-x-2">
                                <div className="w-6 h-6 rounded-full bg-indigo-500 border-2 border-card flex items-center justify-center text-[8px] font-bold shadow-sm">UV</div>
                                <div className="w-6 h-6 rounded-full bg-slate-800 border-2 border-card flex items-center justify-center text-[8px] font-bold shadow-sm text-slate-400">+1</div>
                              </div>
                              {task.status === 'done' ? (
                                <CheckCircle2 className="w-4 h-4 text-green-500 opacity-80" />
                              ) : (
                                <Zap className={`w-4 h-4 ${task.priority === 'bug' ? 'text-red-500' : 'text-primary'} opacity-20 group-hover:opacity-100 transition-opacity`} />
                              )}
                            </div>
                          </div>
                        )}
                      </Draggable>
                    ))}
                  {provided.placeholder}
                  
                  {tasks.filter(t => t.status === col.id).length === 0 && (
                    <div className="flex flex-col items-center justify-center h-40 border-2 border-dashed border-white/5 rounded-2xl opacity-10">
                      <Zap className="w-6 h-6 mb-2" />
                      <span className="text-[10px] font-bold uppercase tracking-widest">Trống</span>
                    </div>
                  )}
                </div>
              )}
            </Droppable>
          </div>
        ))}
      </div>
    </DragDropContext>
  );
}

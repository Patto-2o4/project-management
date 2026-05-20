"use client"

import { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Clock, Zap, MoreVertical, CheckCircle2, User } from 'lucide-react';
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
  { id: 'todo', title: 'Cần làm', color: 'border-t-slate-400' },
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

    const newTasks = Array.from(tasks);
    const taskIndex = newTasks.findIndex(t => t.id === draggableId);
    if (taskIndex === -1) return;

    const task = newTasks[taskIndex];
    task.status = destination.droppableId as TaskStatus;
    setTasks(newTasks);

    toast({
      title: "Cập nhật thành công",
      description: `Đã chuyển sang cột ${destination.droppableId}`,
      duration: 1000,
    });
  };

  const getPriorityBadge = (p: TaskPriority) => {
    switch (p) {
      case 'bug': return <Badge variant="destructive" className="bg-red-500/10 text-red-400 border-red-500/20 text-[10px]">🐛 Sửa lỗi</Badge>;
      case 'feature': return <Badge className="bg-purple-500/10 text-purple-400 border-purple-500/20 text-[10px]">✨ Tính năng</Badge>;
      case 'meeting': return <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20 text-[10px]">📅 Họp hành</Badge>;
    }
  };

  if (!isMounted) return null;

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {columns.map(col => (
          <div key={col.id} className="flex flex-col gap-3">
            <div className={`flex items-center justify-between px-2 border-t-2 ${col.color} pt-3`}>
              <h3 className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                {col.title}
                <span className="bg-white/5 px-2 py-0.5 rounded text-[9px]">
                  {tasks.filter(t => t.status === col.id).length}
                </span>
              </h3>
              <Button variant="ghost" size="icon" className="h-5 w-5 opacity-50">
                <MoreVertical className="w-3 h-3" />
              </Button>
            </div>
            
            <Droppable droppableId={col.id}>
              {(provided, snapshot) => (
                <div
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                  className={cn(
                    "kanban-column min-h-[500px] transition-colors",
                    snapshot.isDraggingOver && "bg-secondary/60"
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
                              snapshot.isDragging && "ring-2 ring-primary border-transparent shadow-xl"
                            )}
                          >
                            <div className="flex items-center justify-between mb-3">
                              {getPriorityBadge(task.priority)}
                              <div className="flex items-center gap-1 text-[9px] text-muted-foreground">
                                <Clock className="w-2.5 h-2.5" />
                                {task.updatedAt}
                              </div>
                            </div>
                            <h4 className="font-bold text-sm mb-1.5 leading-tight">
                              {task.title}
                            </h4>
                            <p className="text-[11px] text-muted-foreground line-clamp-2 leading-relaxed">
                              {task.description}
                            </p>
                            
                            <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
                              <div className="flex items-center gap-1.5">
                                <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                                  <User className="w-3 h-3 text-primary" />
                                </div>
                                <span className="text-[9px] text-muted-foreground font-bold">DEV_1</span>
                              </div>
                              {task.status === 'done' ? (
                                <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
                              ) : (
                                <Zap className="w-3.5 h-3.5 text-primary opacity-30" />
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
  );
}
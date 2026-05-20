
"use client"

import { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Clock, AlertCircle, Zap, Users, MoreVertical } from 'lucide-react';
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
  { id: '1', title: '[FIX] - Rò rỉ Auth Token', description: 'Kiểm tra memory leak trong OAuth handler.', status: 'todo', priority: 'bug', updatedAt: '2 giờ trước' },
  { id: '2', title: '[FEAT] - Discord Buttons', description: 'Triển khai nút bấm tương tác cho webhooks.', status: 'in-progress', priority: 'feature', updatedAt: '1 giờ trước' },
  { id: '3', title: '[MEET] - Họp Weekly Sync', description: 'Review lộ trình phát triển quý 3.', status: 'done', priority: 'meeting', updatedAt: 'Hôm qua' },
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

    // Optimistic UI update
    const newTasks = Array.from(tasks);
    const taskIndex = newTasks.findIndex(t => t.id === draggableId);
    if (taskIndex === -1) return;

    const [removed] = newTasks.splice(taskIndex, 1);
    const oldStatus = removed.status;
    removed.status = destination.droppableId as TaskStatus;
    newTasks.push(removed);

    setTasks(newTasks);

    toast({
      title: "Đã cập nhật trạng thái",
      description: `Đã chuyển "${removed.title}" sang ${destination.droppableId}.`,
      duration: 2000,
    });
  };

  const getPriorityBadge = (p: TaskPriority) => {
    switch (p) {
      case 'bug': return <Badge variant="destructive" className="bg-red-900/20 text-red-400 border-red-800/50">Bug Fix</Badge>;
      case 'feature': return <Badge className="bg-indigo-900/20 text-indigo-400 border-indigo-800/50">Tính năng</Badge>;
      case 'meeting': return <Badge className="bg-blue-900/20 text-blue-400 border-blue-800/50">Họp hành</Badge>;
    }
  };

  if (!isMounted) return null;

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {columns.map(col => (
          <div key={col.id} className="flex flex-col gap-5">
            <div className={`flex items-center justify-between px-3 border-t-2 ${col.color} pt-3`}>
              <h3 className="font-headline font-bold text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {col.title}
                <span className="ml-3 text-[10px] font-medium opacity-50">
                  {tasks.filter(t => t.status === col.id).length}
                </span>
              </h3>
              <Button variant="ghost" size="icon" className="h-6 w-6">
                <MoreVertical className="w-3 h-3" />
              </Button>
            </div>
            
            <Droppable droppableId={col.id}>
              {(provided, snapshot) => (
                <div
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                  className={`kanban-column ${snapshot.isDraggingOver ? 'bg-secondary/40 border-primary/20' : ''}`}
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
                            className={`task-card group ${snapshot.isDragging ? 'shadow-2xl ring-1 ring-primary border-primary' : ''}`}
                          >
                            <div className="flex items-center justify-between mb-4">
                              {getPriorityBadge(task.priority)}
                              <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                                <Clock className="w-3 h-3" />
                                <span>{task.updatedAt}</span>
                              </div>
                            </div>
                            <h4 className="font-bold text-[15px] mb-2 leading-tight group-hover:text-primary transition-colors">
                              {task.title}
                            </h4>
                            <p className="text-xs text-muted-foreground mb-6 line-clamp-2 leading-relaxed">
                              {task.description}
                            </p>
                            <div className="flex items-center justify-between pt-4 border-t border-white/5">
                              <div className="flex -space-x-2">
                                <div className="w-6 h-6 rounded-full bg-indigo-500 border-2 border-card flex items-center justify-center text-[10px] font-bold">JD</div>
                                <div className="w-6 h-6 rounded-full bg-slate-700 border-2 border-card flex items-center justify-center text-[10px] font-bold">+1</div>
                              </div>
                              <Zap className={`w-4 h-4 ${task.priority === 'bug' ? 'text-red-500' : 'text-primary'} opacity-50`} />
                            </div>
                          </div>
                        )}
                      </Draggable>
                    ))}
                  {provided.placeholder}
                  
                  {tasks.filter(t => t.status === col.id).length === 0 && (
                    <div className="flex flex-col items-center justify-center h-40 border-2 border-dashed border-white/5 rounded-xl opacity-20">
                      <Zap className="w-8 h-8 mb-2" />
                      <span className="text-xs">Chưa có task nào</span>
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

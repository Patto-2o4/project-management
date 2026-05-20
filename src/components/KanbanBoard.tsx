
"use client"

import { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Clock, AlertCircle, Zap, Users } from 'lucide-react';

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
  { id: '1', title: '[FIX] - Auth Token Leak', description: 'Investigate memory leak in OAuth handler.', status: 'todo', priority: 'bug', updatedAt: '2 hours ago' },
  { id: '2', title: '[FEAT] - Discord Buttons', description: 'Implement interactive buttons for webhooks.', status: 'in-progress', priority: 'feature', updatedAt: '1 hour ago' },
  { id: '3', title: '[MEET] - Weekly Sync', description: 'Review roadmap for Q3.', status: 'done', priority: 'meeting', updatedAt: 'Yesterday' },
];

const columns = [
  { id: 'todo', title: 'To Do', color: 'border-t-slate-500' },
  { id: 'in-progress', title: 'In Progress', color: 'border-t-amber-500' },
  { id: 'done', title: 'Done', color: 'border-t-green-500' },
];

export default function KanbanBoard() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const { toast } = useToast();

  const onDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    // Optimistic UI update
    const newTasks = Array.from(tasks);
    const taskIndex = newTasks.findIndex(t => t.id === draggableId);
    if (taskIndex === -1) return;

    const [removed] = newTasks.splice(taskIndex, 1);
    removed.status = destination.droppableId as TaskStatus;
    newTasks.push(removed);

    setTasks(newTasks);

    // Background Sync Notification
    toast({
      title: "Task Updated",
      description: `Moved "${removed.title}" to ${destination.droppableId}.`,
      duration: 3000,
    });
    
    // In a real app, this would trigger:
    // fetch('GAS_URL', { method: 'POST', body: JSON.stringify({ id: draggableId, status: destination.droppableId }) })
  };

  const getPriorityIcon = (p: TaskPriority) => {
    switch (p) {
      case 'bug': return <AlertCircle className="w-3 h-3 text-red-400" />;
      case 'feature': return <Zap className="w-3 h-3 text-purple-400" />;
      case 'meeting': return <Users className="w-3 h-3 text-blue-400" />;
    }
  };

  const getPriorityBadge = (p: TaskPriority) => {
    switch (p) {
      case 'bug': return <Badge variant="destructive" className="bg-red-900/30 text-red-400 border-red-800">Bug Fix</Badge>;
      case 'feature': return <Badge className="bg-purple-900/30 text-purple-400 border-purple-800">Feature</Badge>;
      case 'meeting': return <Badge className="bg-blue-900/30 text-blue-400 border-blue-800">Meeting</Badge>;
    }
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {columns.map(col => (
          <div key={col.id} className="flex flex-col gap-4">
            <div className={`flex items-center justify-between px-2 border-t-2 ${col.color} pt-2`}>
              <h3 className="font-headline font-bold text-sm uppercase tracking-widest text-muted-foreground">
                {col.title}
                <span className="ml-2 text-xs font-normal">({tasks.filter(t => t.status === col.id).length})</span>
              </h3>
            </div>
            
            <Droppable droppableId={col.id}>
              {(provided, snapshot) => (
                <div
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                  className={`kanban-column transition-colors ${snapshot.isDraggingOver ? 'bg-secondary/50' : ''}`}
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
                            className={`task-card ${snapshot.isDragging ? 'shadow-2xl ring-2 ring-primary border-primary' : ''}`}
                          >
                            <div className="flex items-start justify-between mb-2">
                              {getPriorityBadge(task.priority)}
                              <Clock className="w-3 h-3 text-muted-foreground" />
                            </div>
                            <h4 className="font-bold text-sm mb-1 leading-snug">{task.title}</h4>
                            <p className="text-xs text-muted-foreground mb-4 line-clamp-2">
                              {task.description}
                            </p>
                            <div className="flex items-center gap-2 text-[10px] text-muted-foreground font-code">
                              {getPriorityIcon(task.priority)}
                              <span>Updated {task.updatedAt}</span>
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

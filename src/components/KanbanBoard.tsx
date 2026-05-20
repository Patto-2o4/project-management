"use client"

import { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Clock, Zap, CheckCircle2, User, Wifi, WifiOff, RefreshCw, MoreVertical, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ApiService, Task } from '@/lib/api-service';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

const columns = [
  { id: 'todo', title: 'To Do', color: 'border-t-slate-400' },
  { id: 'in-progress', title: 'In Progress', color: 'border-t-blue-500' },
  { id: 'done', title: 'Completed', color: 'border-t-emerald-500' },
];

export default function KanbanBoard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isMounted, setIsMounted] = useState(false);
  const [syncStatus, setSyncStatus] = useState<'online' | 'offline' | 'syncing'>('online');
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  const fetchTasks = async () => {
    setIsLoading(true);
    setSyncStatus('syncing');
    try {
      const data = await ApiService.getTasks();
      setTasks(data);
      setSyncStatus('online');
    } catch (error) {
      setSyncStatus('offline');
      toast({ variant: "destructive", title: "Sync Failed", description: "Could not connect to Google Sheet." });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    setIsMounted(true);
    fetchTasks();
  }, []);

  const onDragEnd = async (result: DropResult) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    const previousTasks = [...tasks];
    const newStatus = destination.droppableId as Task['status'];
    
    const newTasks = tasks.map(t => {
      if (t.id === draggableId) return { ...t, status: newStatus };
      return t;
    });
    setTasks(newTasks);
    setSyncStatus('syncing');

    try {
      await ApiService.updateTaskStatus(draggableId, newStatus);
      setSyncStatus('online');
      toast({ title: "Task Updated", description: `Moved to ${newStatus}` });
    } catch (error) {
      setTasks(previousTasks);
      setSyncStatus('offline');
      toast({ variant: "destructive", title: "Sync Error", description: "Rollback applied." });
    }
  };

  const getPriorityBadge = (p: Task['priority']) => {
    switch (p) {
      case 'bug': return <Badge variant="outline" className="border-red-100 text-red-600 bg-red-50/50 rounded-lg px-2 text-[10px] font-bold">BUG</Badge>;
      case 'feature': return <Badge variant="outline" className="border-blue-100 text-blue-600 bg-blue-50/50 rounded-lg px-2 text-[10px] font-bold">FEATURE</Badge>;
      case 'meeting': return <Badge variant="outline" className="border-emerald-100 text-emerald-600 bg-emerald-50/50 rounded-lg px-2 text-[10px] font-bold">MEETING</Badge>;
    }
  };

  if (!isMounted) return null;

  return (
    <div className="space-y-8">
      {/* Header Info */}
      <div className="flex items-center justify-between bg-white p-3 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex items-center gap-6 px-4">
          <div className="flex items-center gap-2">
            <div className={cn("w-2 h-2 rounded-full", syncStatus === 'online' ? "bg-emerald-500" : syncStatus === 'syncing' ? "bg-blue-500 animate-pulse" : "bg-red-500")} />
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              {syncStatus === 'online' ? "Cloud Synced" : syncStatus === 'syncing' ? "Syncing..." : "Offline"}
            </span>
          </div>
          <div className="h-4 w-px bg-slate-200" />
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            {tasks.length} Tasks Active
          </span>
        </div>
        <Button variant="ghost" size="sm" onClick={fetchTasks} className="rounded-xl text-slate-500 hover:text-blue-600 font-bold px-4">
          <RefreshCw className={cn("w-4 h-4 mr-2", isLoading && "animate-spin")} />
          Sync Now
        </Button>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {columns.map(col => (
            <div key={col.id} className="flex flex-col gap-4">
              <div className={cn("flex items-center justify-between pb-2 border-t-2 pt-4 px-2", col.color)}>
                <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-widest flex items-center gap-2">
                  {col.title}
                  <span className="bg-slate-200/60 px-2 py-0.5 rounded-md text-[10px] text-slate-600">
                    {tasks.filter(t => t.status === col.id).length}
                  </span>
                </h3>
                <Button variant="ghost" size="icon" className="h-7 w-7 rounded-full text-slate-400">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              
              <Droppable droppableId={col.id}>
                {(provided, snapshot) => (
                  <div
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                    className={cn(
                      "kanban-column-modern transition-all duration-300",
                      snapshot.isDraggingOver && "bg-blue-50/40 ring-1 ring-blue-100 ring-inset"
                    )}
                  >
                    <div className="flex flex-col gap-4">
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
                                  "google-card p-5 group relative",
                                  snapshot.isDragging && "scale-[1.05] z-50 shadow-2xl rotate-[2deg] bg-white ring-2 ring-blue-400"
                                )}
                              >
                                <div className="flex items-center justify-between mb-4">
                                  {getPriorityBadge(task.priority)}
                                  <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                      <Button variant="ghost" size="icon" className="h-7 w-7 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                                        <MoreVertical className="w-4 h-4 text-slate-400" />
                                      </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end" className="rounded-xl">
                                      <DropdownMenuItem>Edit Task</DropdownMenuItem>
                                      <DropdownMenuItem>Copy Link</DropdownMenuItem>
                                      <DropdownMenuItem className="text-red-500">Archive</DropdownMenuItem>
                                    </DropdownMenuContent>
                                  </DropdownMenu>
                                </div>
                                <h4 className="font-bold text-slate-900 mb-2 leading-tight tracking-tight">
                                  {task.title}
                                </h4>
                                <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed font-medium mb-5">
                                  {task.description}
                                </p>
                                
                                <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                                  <div className="flex items-center gap-2">
                                    <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-600">
                                      {task.author ? task.author.charAt(0).toUpperCase() : 'G'}
                                    </div>
                                    <div className="flex flex-col">
                                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Due Today</span>
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-bold uppercase">
                                    <Clock className="w-3 h-3" />
                                    {new Date(task.updatedat).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                  </div>
                                </div>
                              </div>
                            )}
                          </Draggable>
                        ))}
                    </div>
                    {provided.placeholder}
                    
                    {tasks.filter(t => t.status === col.id).length === 0 && (
                      <div className="flex flex-col items-center justify-center h-48 border-2 border-dashed border-slate-200 rounded-2xl opacity-40">
                        <Zap className="w-6 h-6 mb-2 text-slate-300" />
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">No Tasks</span>
                      </div>
                    )}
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
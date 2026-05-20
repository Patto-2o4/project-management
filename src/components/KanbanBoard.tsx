"use client"

import { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Clock, Zap, RefreshCw, MoreVertical, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ApiService, Task } from '@/lib/api-service';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

/**
 * ĐỊNH NGHĨA CÁC CỘT (Cấu hình dễ dàng ở đây)
 */
const COLUMNS = [
  { id: 'todo', title: 'Cần làm', color: 'border-t-slate-400' },
  { id: 'in-progress', title: 'Đang thực hiện', color: 'border-t-blue-500' },
  { id: 'done', title: 'Hoàn thành', color: 'border-t-emerald-500' },
];

export default function KanbanBoard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isMounted, setIsMounted] = useState(false);
  const [syncStatus, setSyncStatus] = useState<'online' | 'offline' | 'syncing'>('online');
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  // 1. LUỒNG TẢI DỮ LIỆU (Load)
  const fetchTasks = async () => {
    setIsLoading(true);
    setSyncStatus('syncing');
    try {
      const data = await ApiService.getTasks();
      setTasks(data);
      setSyncStatus('online');
    } catch (error) {
      setSyncStatus('offline');
      toast({ 
        variant: "destructive", 
        title: "Lỗi đồng bộ", 
        description: "Không thể kết nối với Google Sheet của bạn." 
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Tự động chạy khi mở trang
  useEffect(() => {
    setIsMounted(true);
    fetchTasks();
  }, []);

  // 2. LUỒNG KÉO THẢ (Drag & Drop)
  const onDragEnd = async (result: DropResult) => {
    const { destination, source, draggableId } = result;
    
    // Nếu kéo ra ngoài bảng hoặc thả vào đúng vị trí cũ thì không làm gì
    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    const previousTasks = [...tasks];
    const newStatus = destination.droppableId as Task['status'];
    
    // Cập nhật giao diện ngay lập tức (Optimistic UI) để người dùng thấy mượt
    const newTasks = tasks.map(t => {
      if (t.id === draggableId) return { ...t, status: newStatus };
      return t;
    });
    setTasks(newTasks);
    setSyncStatus('syncing');

    // Gửi lệnh cập nhật lên Google
    try {
      await ApiService.updateTaskStatus(draggableId, newStatus);
      setSyncStatus('online');
      toast({ title: "Đã cập nhật", description: `Công việc đã được chuyển sang ${newStatus}` });
    } catch (error) {
      // Nếu lỗi thì hoàn tác (Rollback) lại trạng thái cũ
      setTasks(previousTasks);
      setSyncStatus('offline');
      toast({ variant: "destructive", title: "Lỗi cập nhật", description: "Đã hoàn tác thay đổi do lỗi kết nối." });
    }
  };

  // 3. HIỂN THỊ NHÃN ĐỘ ƯU TIÊN
  const getPriorityBadge = (p: Task['priority']) => {
    const baseClass = "rounded-lg px-2 text-[10px] font-bold border-none shadow-sm";
    switch (p) {
      case 'bug': return <Badge className={cn(baseClass, "bg-red-500 text-white")}>BUG</Badge>;
      case 'feature': return <Badge className={cn(baseClass, "bg-blue-500 text-white")}>FEAT</Badge>;
      case 'meeting': return <Badge className={cn(baseClass, "bg-emerald-500 text-white")}>MEET</Badge>;
    }
  };

  // Tránh lỗi hiển thị trên Server-side
  if (!isMounted) return null;

  return (
    <div className="space-y-6">
      {/* BẢNG TRẠNG THÁI (Status Bar) */}
      <div className="flex items-center justify-between bg-white/50 backdrop-blur-md p-3 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex items-center gap-6 px-4">
          <div className="flex items-center gap-2">
            <div className={cn(
              "w-2.5 h-2.5 rounded-full shadow-inner", 
              syncStatus === 'online' ? "bg-emerald-500" : syncStatus === 'syncing' ? "bg-blue-500 animate-pulse" : "bg-red-500"
            )} />
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              {syncStatus === 'online' ? "Đã đồng bộ Cloud" : syncStatus === 'syncing' ? "Đang gửi dữ liệu..." : "Mất kết nối"}
            </span>
          </div>
          <div className="h-4 w-px bg-slate-200" />
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            {tasks.length} Công việc hiện có
          </span>
        </div>
        <Button variant="ghost" size="sm" onClick={fetchTasks} className="rounded-xl text-slate-500 hover:text-blue-600 font-bold px-4 transition-all">
          <RefreshCw className={cn("w-4 h-4 mr-2", isLoading && "animate-spin")} />
          Làm mới dữ liệu
        </Button>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {COLUMNS.map(col => (
            <div key={col.id} className="flex flex-col gap-4">
              <div className={cn("flex items-center justify-between pb-3 border-t-[3px] pt-5 px-2", col.color)}>
                <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-widest flex items-center gap-3">
                  {col.title}
                  <span className="bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full text-[9px]">
                    {tasks.filter(t => t.status === col.id).length}
                  </span>
                </h3>
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full text-slate-400 hover:bg-white hover:text-blue-600 shadow-sm transition-all">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              
              <Droppable droppableId={col.id}>
                {(provided, snapshot) => (
                  <div
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                    className={cn(
                      "kanban-column-modern transition-all duration-300 min-h-[600px] rounded-[2.5rem] p-4",
                      snapshot.isDraggingOver ? "bg-blue-50/50 ring-2 ring-blue-100 ring-inset" : "bg-slate-50/40"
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
                                  "google-card p-6 group relative border-none",
                                  snapshot.isDragging ? "scale-[1.02] z-50 shadow-2xl rotate-1 bg-white ring-2 ring-blue-500" : "bg-white"
                                )}
                              >
                                <div className="flex items-center justify-between mb-5">
                                  {getPriorityBadge(task.priority)}
                                  <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                                        <MoreVertical className="w-4 h-4 text-slate-400" />
                                      </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end" className="rounded-xl border-none shadow-xl">
                                      <DropdownMenuItem className="font-bold text-xs py-3">Sửa công việc</DropdownMenuItem>
                                      <DropdownMenuItem className="font-bold text-xs py-3">Sao chép link</DropdownMenuItem>
                                      <DropdownMenuItem className="font-bold text-xs py-3 text-red-500">Lưu trữ (Archive)</DropdownMenuItem>
                                    </DropdownMenuContent>
                                  </DropdownMenu>
                                </div>
                                <h4 className="font-bold text-slate-900 mb-3 leading-tight tracking-tight text-base">
                                  {task.title}
                                </h4>
                                <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed font-medium mb-6">
                                  {task.description}
                                </p>
                                
                                <div className="flex items-center justify-between pt-5 border-t border-slate-50">
                                  <div className="flex items-center gap-2.5">
                                    <div className="w-7 h-7 rounded-xl blue-gradient flex items-center justify-center text-[10px] font-bold text-white shadow-lg shadow-blue-500/20">
                                      {task.author ? task.author.charAt(0).toUpperCase() : 'P'}
                                    </div>
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Hết hạn: Nay</span>
                                  </div>
                                  <div className="flex items-center gap-1.5 text-[9px] text-slate-400 font-extrabold uppercase bg-slate-50 px-2 py-1 rounded-md">
                                    <Clock className="w-3 h-3" />
                                    {new Date(task.updatedat).toLocaleDateString('vi-VN', { month: 'short', day: 'numeric' })}
                                  </div>
                                </div>
                              </div>
                            )}
                          </Draggable>
                        ))}
                    </div>
                    {provided.placeholder}
                    
                    {/* TRẠNG THÁI TRỐNG (Empty State) */}
                    {tasks.filter(t => t.status === col.id).length === 0 && (
                      <div className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-slate-200 rounded-[2rem] opacity-30 grayscale">
                        <Zap className="w-8 h-8 mb-3 text-slate-300" />
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Không có Task nào</span>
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
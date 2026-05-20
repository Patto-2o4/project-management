
"use client"

import { useState } from 'react';
import Navigation from '@/components/Navigation';
import KanbanBoard from '@/components/KanbanBoard';
import CreateTaskModal from '@/components/CreateTaskModal';
import { Button } from '@/components/ui/button';
import { Plus, Settings, RefreshCcw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function DashboardPage() {
  const { toast } = useToast();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    // Simulate fetching from Google Sheet
    setTimeout(() => {
      setIsRefreshing(false);
      toast({
        title: "Board Updated",
        description: "Latest tasks fetched from your Google Sheet.",
      });
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-headline font-bold">Workspace</h1>
            <p className="text-muted-foreground">Managing tasks via Google Drive API</p>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" onClick={handleRefresh} disabled={isRefreshing}>
              <RefreshCcw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
              Sync
            </Button>
            <CreateTaskModal>
              <Button size="sm" className="bg-primary hover:bg-primary/90">
                <Plus className="w-4 h-4 mr-2" />
                New Task
              </Button>
            </CreateTaskModal>
            <Button variant="ghost" size="icon" asChild>
              <a href="/settings">
                <Settings className="w-5 h-5" />
              </a>
            </Button>
          </div>
        </header>

        <KanbanBoard />
      </main>
    </div>
  );
}

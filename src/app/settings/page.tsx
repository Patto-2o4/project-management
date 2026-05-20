
"use client"

import { useState } from 'react';
import Navigation from '@/components/Navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Database, MessageSquare, Bell, Save } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function SettingsPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Settings Saved",
        description: "Your configuration has been updated successfully.",
      });
    }, 800);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 pt-24 pb-12 max-w-3xl">
        <h1 className="text-3xl font-headline font-bold mb-8">Settings</h1>

        <div className="space-y-6">
          <Card className="bg-secondary/20 border-white/5">
            <CardHeader>
              <div className="flex items-center gap-3 mb-1">
                <Database className="w-5 h-5 text-primary" />
                <CardTitle>Google Integration</CardTitle>
              </div>
              <CardDescription>Connect your personal Google Sheet to store task data.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="sheet-id">Sheet ID</Label>
                <Input 
                  id="sheet-id" 
                  placeholder="Paste your Spreadsheet ID here" 
                  defaultValue="1BvBMm_..." 
                  className="bg-background border-white/5"
                />
                <p className="text-[10px] text-muted-foreground">Found in your sheet URL: /spreadsheets/d/<b>SHEET_ID</b>/edit</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="api-url">Apps Script Web App URL</Label>
                <Input 
                  id="api-url" 
                  placeholder="https://script.google.com/..." 
                  className="bg-background border-white/5"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-secondary/20 border-white/5">
            <CardHeader>
              <div className="flex items-center gap-3 mb-1">
                <MessageSquare className="w-5 h-5 text-primary" />
                <CardTitle>Discord Automation</CardTitle>
              </div>
              <CardDescription>Enable daily briefs and task completion buttons.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="webhook">Discord Webhook URL</Label>
                <Input 
                  id="webhook" 
                  type="password"
                  placeholder="https://discord.com/api/webhooks/..." 
                  className="bg-background border-white/5"
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Daily Briefing</Label>
                  <p className="text-xs text-muted-foreground">Receive a task summary every morning at 7:00 AM.</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Interactive Buttons</Label>
                  <p className="text-xs text-muted-foreground">Add "Done" buttons directly to your Discord messages.</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end">
            <Button onClick={handleSave} disabled={loading} className="bg-primary hover:bg-primary/90 px-8">
              <Save className="w-4 h-4 mr-2" />
              {loading ? 'Saving...' : 'Save Configuration'}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}

"use client"

import Link from 'next/link';
import { LayoutDashboard, Settings, BookOpen, FileCode, Zap, HardDrive, Search, Bell } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function Navigation() {
  const pathname = usePathname();

  const navItems = [
    { label: 'Drive', href: '/drive', icon: HardDrive },
    { label: 'Workspace', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Guide', href: '/guide', icon: BookOpen },
    { label: 'Source', href: '/code', icon: FileCode },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-8">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0">
          <div className="w-9 h-9 blue-gradient rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
            <Zap className="w-5 h-5 text-white fill-white" />
          </div>
          <span className="font-bold text-lg tracking-tight text-slate-900 hidden lg:block">
            Patto<span className="text-[#1a73e8]">Drive</span>
          </span>
        </Link>
        
        {/* Search Bar - Global Style */}
        <div className="hidden md:flex relative flex-grow max-w-xl">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input 
            placeholder="Search tasks, files or documents..." 
            className="w-full pl-10 h-10.5 bg-slate-100/50 border-transparent focus:bg-white focus:border-blue-200 rounded-xl transition-all"
          />
        </div>

        {/* Navigation Actions */}
        <div className="flex items-center gap-1 sm:gap-2">
          <div className="hidden sm:flex items-center gap-1 mr-2">
            {navItems.map((item) => (
              <Link 
                key={item.href}
                href={item.href} 
                className={cn(
                  "text-sm font-semibold flex items-center gap-2 px-4 py-2 rounded-xl transition-all",
                  pathname === item.href 
                    ? 'bg-blue-50 text-[#1a73e8]' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                )}
              >
                <item.icon className="w-4 h-4" />
                <span className="hidden xl:inline">{item.label}</span>
              </Link>
            ))}
          </div>
          
          <div className="w-px h-6 bg-slate-200 mx-1 hidden sm:block"></div>
          
          <Button variant="ghost" size="icon" className="rounded-full text-slate-500 hover:text-blue-600">
            <Bell className="w-5 h-5" />
          </Button>

          <Link 
            href="/settings" 
            className={cn(
              "p-2 rounded-full transition-all border",
              pathname === '/settings' 
                ? 'border-blue-200 bg-blue-50 text-[#1a73e8]' 
                : 'border-transparent text-slate-500 hover:bg-slate-50'
            )}
          >
            <Settings className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </nav>
  );
}
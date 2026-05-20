
"use client"

import Link from 'next/link';
import { Kanban, LayoutDashboard, Settings, BookOpen, FileCode, Zap } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();

  const navItems = [
    { label: 'Hướng dẫn', href: '/guide', icon: BookOpen },
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Lấy Code', href: '/code', icon: FileCode },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-headline font-bold text-xl text-primary group">
          <div className="bg-primary/20 p-1.5 rounded-lg group-hover:bg-primary/30 transition-colors">
            <Zap className="w-5 h-5" />
          </div>
          <span className="tracking-tight hidden sm:inline">ZeroCost Tasker</span>
        </Link>
        
        <div className="flex items-center gap-1 sm:gap-4">
          {navItems.map((item) => (
            <Link 
              key={item.href}
              href={item.href} 
              className={`text-sm font-medium flex items-center gap-1.5 transition-all px-4 py-2 rounded-full ${
                pathname === item.href 
                  ? 'text-primary bg-primary/10 border border-primary/20 shadow-sm shadow-primary/20' 
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
              }`}
            >
              <item.icon className="w-4 h-4" />
              <span className="hidden md:inline">{item.label}</span>
            </Link>
          ))}
          
          <div className="w-px h-6 bg-white/10 mx-2 hidden sm:block"></div>
          
          <Link 
            href="/settings" 
            className={`p-2 rounded-full transition-colors ${
              pathname === '/settings' ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:text-primary'
            }`}
          >
            <Settings className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </nav>
  );
}

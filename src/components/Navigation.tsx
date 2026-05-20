
"use client"

import Link from 'next/link';
import { Kanban, LayoutDashboard, Settings, BookOpen, FileCode, Zap } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();

  const navItems = [
    { label: 'Hướng dẫn', href: '/guide', icon: BookOpen },
    { label: 'Workspace', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Lấy Code', href: '/code', icon: FileCode },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-headline font-bold text-xl group">
          <div className="bg-primary p-1.5 rounded-xl shadow-lg shadow-primary/20 transition-transform group-hover:scale-110">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="tracking-tight hidden sm:inline text-white">ZeroCost<span className="text-primary">Tasker</span></span>
        </Link>
        
        <div className="flex items-center gap-1 sm:gap-4">
          {navItems.map((item) => (
            <Link 
              key={item.href}
              href={item.href} 
              className={`text-xs font-bold uppercase tracking-widest flex items-center gap-2 transition-all px-4 py-2.5 rounded-full border ${
                pathname === item.href 
                  ? 'text-primary bg-primary/10 border-primary/20' 
                  : 'text-muted-foreground border-transparent hover:text-foreground hover:bg-white/5'
              }`}
            >
              <item.icon className="w-3.5 h-3.5" />
              <span className="hidden md:inline">{item.label}</span>
            </Link>
          ))}
          
          <div className="w-px h-6 bg-white/10 mx-2 hidden sm:block"></div>
          
          <Link 
            href="/settings" 
            className={`p-2.5 rounded-full transition-all border ${
              pathname === '/settings' 
                ? 'text-primary bg-primary/10 border-primary/20' 
                : 'text-muted-foreground border-transparent hover:text-primary hover:bg-primary/5'
            }`}
          >
            <Settings className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </nav>
  );
}

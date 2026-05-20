"use client"

import Link from 'next/link';
import { LayoutDashboard, Settings, BookOpen, FileCode, Zap } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

export default function Navigation() {
  const pathname = usePathname();

  const navItems = [
    { label: 'Tài liệu', href: '/guide', icon: BookOpen },
    { label: 'Ứng dụng', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Mã nguồn', href: '/code', icon: FileCode },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center transition-transform group-hover:scale-105">
            <Zap className="w-5 h-5 text-white fill-white" />
          </div>
          <span className="font-bold text-lg tracking-tight">
            Patto<span className="text-primary">Drive</span>
          </span>
        </Link>
        
        <div className="flex items-center gap-1 sm:gap-4">
          {navItems.map((item) => (
            <Link 
              key={item.href}
              href={item.href} 
              className={cn(
                "text-sm font-medium flex items-center gap-2 px-4 py-2 rounded-full transition-all",
                pathname === item.href 
                  ? 'bg-primary/10 text-primary' 
                  : 'text-muted-foreground hover:bg-accent hover:text-foreground'
              )}
            >
              <item.icon className="w-4 h-4" />
              <span className="hidden sm:inline">{item.label}</span>
            </Link>
          ))}
          
          <div className="w-[1px] h-6 bg-border mx-2"></div>
          
          <Link 
            href="/settings" 
            className={cn(
              "p-2.5 rounded-full transition-all",
              pathname === '/settings' 
                ? 'bg-primary text-white shadow-lg shadow-primary/25' 
                : 'text-muted-foreground hover:bg-accent hover:text-foreground'
            )}
          >
            <Settings className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </nav>
  );
}
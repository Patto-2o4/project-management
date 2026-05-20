"use client"

import Link from 'next/link';
import { LayoutDashboard, Settings, BookOpen, FileCode, Zap } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

export default function Navigation() {
  const pathname = usePathname();

  const navItems = [
    { label: 'Hướng dẫn', href: '/guide', icon: BookOpen },
    { label: 'Workspace', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Lấy Code', href: '/code', icon: FileCode },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-background/95">
      <div className="container mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <Zap className="w-5 h-5 text-primary fill-primary" />
          <span className="tracking-tight text-white">Patto<span className="text-primary">Drive</span></span>
        </Link>
        
        <div className="flex items-center gap-2">
          {navItems.map((item) => (
            <Link 
              key={item.href}
              href={item.href} 
              className={cn(
                "text-[11px] font-bold uppercase tracking-wider flex items-center gap-2 px-3 py-1.5 rounded transition-colors",
                pathname === item.href 
                  ? 'text-primary bg-primary/10' 
                  : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
              )}
            >
              <item.icon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{item.label}</span>
            </Link>
          ))}
          
          <div className="w-px h-4 bg-white/10 mx-1"></div>
          
          <Link 
            href="/settings" 
            className={cn(
              "p-2 rounded transition-colors",
              pathname === '/settings' 
                ? 'text-primary bg-primary/10' 
                : 'text-muted-foreground hover:text-primary hover:bg-white/5'
            )}
          >
            <Settings className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </nav>
  );
}
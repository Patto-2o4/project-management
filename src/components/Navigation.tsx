"use client"

import Link from 'next/link';
import { LayoutDashboard, Settings, BookOpen, FileCode, Zap } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

export default function Navigation() {
  const pathname = usePathname();

  const navItems = [
    { label: 'GUIDE', href: '/guide', icon: BookOpen },
    { label: 'APP', href: '/dashboard', icon: LayoutDashboard },
    { label: 'CODE', href: '/code', icon: FileCode },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-sm">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 font-bold text-sm tracking-[0.4em] uppercase">
          <Zap className="w-4 h-4 text-white fill-white" />
          <span>Patto<span className="text-white/40">Drive</span></span>
        </Link>
        
        <div className="flex items-center gap-2">
          {navItems.map((item) => (
            <Link 
              key={item.href}
              href={item.href} 
              className={cn(
                "text-[9px] font-bold uppercase tracking-[0.2em] flex items-center gap-2 px-4 py-2 transition-all",
                pathname === item.href 
                  ? 'text-black bg-white' 
                  : 'text-white/40 hover:text-white'
              )}
            >
              <item.icon className="w-3 h-3" />
              <span className="hidden sm:inline">{item.label}</span>
            </Link>
          ))}
          
          <div className="w-[1px] h-4 bg-white/10 mx-2"></div>
          
          <Link 
            href="/settings" 
            className={cn(
              "p-2 transition-colors",
              pathname === '/settings' 
                ? 'text-white' 
                : 'text-white/40 hover:text-white'
            )}
          >
            <Settings className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </nav>
  );
}

"use client"

import Link from 'next/link';
import { Kanban, LayoutDashboard, Settings, BookOpen, FileCode } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();

  const navItems = [
    { label: 'Guide', href: '/guide', icon: BookOpen },
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Get Code', href: '/code', icon: FileCode },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-headline font-bold text-xl text-primary">
          <Kanban className="w-6 h-6" />
          <span className="tracking-tight">ZeroCost Tasker</span>
        </Link>
        
        <div className="flex items-center gap-2 sm:gap-6">
          {navItems.map((item) => (
            <Link 
              key={item.href}
              href={item.href} 
              className={`text-sm font-medium flex items-center gap-1.5 transition-colors px-3 py-1.5 rounded-md ${
                pathname === item.href 
                  ? 'text-primary bg-primary/10' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <item.icon className="w-4 h-4" />
              <span className="hidden sm:inline">{item.label}</span>
            </Link>
          ))}
          
          <div className="w-px h-4 bg-white/10 mx-2 hidden sm:block"></div>
          
          <Link href="/settings" className="text-muted-foreground hover:text-primary transition-colors">
            <Settings className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </nav>
  );
}


"use client"

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { LayoutDashboard, Settings, BookOpen, FileCode, Zap, HardDrive } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';

export default function Navigation() {
  const pathname = usePathname();
  const [user, setUser] = useState<any>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const checkUser = () => {
      const savedUser = localStorage.getItem('patto_user');
      if (savedUser) setUser(JSON.parse(savedUser));
      else setUser(null);
    };

    checkUser();
    window.addEventListener('storage', checkUser);
    return () => window.removeEventListener('storage', checkUser);
  }, [pathname]);

  const navItems = [
    { label: 'Tài liệu', href: '/guide', icon: BookOpen },
    { label: 'Drive', href: '/drive', icon: HardDrive },
    { label: 'Ứng dụng', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Mã nguồn', href: '/code', icon: FileCode },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 blue-gradient rounded-xl flex items-center justify-center transition-transform group-hover:scale-105 shadow-md shadow-blue-100">
            <Zap className="w-5 h-5 text-white fill-white" />
          </div>
          <span className="font-bold text-lg tracking-tight text-slate-900">
            Patto<span className="text-blue-600">Drive</span>
          </span>
        </Link>
        
        <div className="flex items-center gap-1 sm:gap-2">
          {navItems.map((item) => (
            <Link 
              key={item.href}
              href={item.href} 
              className={cn(
                "text-sm font-semibold flex items-center gap-2 px-4 py-2 rounded-full transition-all",
                pathname === item.href 
                  ? 'bg-blue-50 text-blue-600' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              )}
            >
              <item.icon className="w-4 h-4" />
              <span className="hidden sm:inline">{item.label}</span>
            </Link>
          ))}
          
          <div className="w-[1px] h-6 bg-slate-200 mx-2"></div>
          
          <Link 
            href="/settings" 
            className={cn(
              "flex items-center gap-2 p-1 pl-1 pr-3 rounded-full transition-all border",
              pathname === '/settings' 
                ? 'border-blue-200 bg-blue-50 text-blue-600' 
                : 'border-transparent text-slate-500 hover:bg-slate-50'
            )}
          >
            {!mounted ? (
              <Skeleton className="h-7 w-7 rounded-full" />
            ) : user ? (
              <Avatar className="h-7 w-7">
                <AvatarImage src={user.picture} />
                <AvatarFallback>{user.name?.[0]}</AvatarFallback>
              </Avatar>
            ) : (
              <div className="p-1.5 rounded-full bg-slate-100">
                <Settings className="w-4 h-4" />
              </div>
            )}
            <span className="text-xs font-bold hidden md:inline">
              {!mounted ? '...' : user ? 'Profile' : 'Settings'}
            </span>
          </Link>
        </div>
      </div>
    </nav>
  );
}

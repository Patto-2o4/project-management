import Link from 'next/link';
import { Database, FileCode, BookOpen, Layers } from 'lucide-react';

export default function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-headline font-bold text-xl text-accent">
          <Database className="w-6 h-6" />
          <span>Sheet Portfolio API</span>
        </Link>
        <div className="flex items-center gap-6">
          <Link href="/guide" className="text-sm font-medium hover:text-accent flex items-center gap-1.5 transition-colors">
            <BookOpen className="w-4 h-4" />
            <span className="hidden sm:inline">Guide</span>
          </Link>
          <Link href="/reference" className="text-sm font-medium hover:text-accent flex items-center gap-1.5 transition-colors">
            <Layers className="w-4 h-4" />
            <span className="hidden sm:inline">Reference</span>
          </Link>
          <Link href="/code" className="text-sm font-medium hover:text-accent flex items-center gap-1.5 transition-colors">
            <FileCode className="w-4 h-4" />
            <span className="hidden sm:inline">Get Code</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}

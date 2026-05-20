import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Zap, ShieldCheck, Share2, ArrowRight, Database, LayoutDashboard, Send, Mail, CheckCircle, Smartphone } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const features = [
    { title: "Kanban Intelligence", desc: "Drag and drop with automatic state recovery.", icon: LayoutDashboard },
    { title: "Smart Templates", desc: "Built-in Markdown templates for Bug, Feature, Meeting.", icon: Send },
    { title: "Email Automator", desc: "Direct notifications to your inbox via Apps Script.", icon: Mail },
    { title: "Discord Ecosystem", icon: Share2, desc: "2-way interactions between Discord and Sheets." },
    { title: "Zero Cost Hosting", icon: Database, desc: "Google Cloud infrastructure at $0 expense." },
    { title: "Privacy First", icon: ShieldCheck, desc: "Your data stays on your personal Google Drive." }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFDFD]">
      <Navigation />

      <main className="flex-grow pt-32 pb-24">
        {/* Hero Section */}
        <section className="container mx-auto px-4 mb-32 relative text-center">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-100/40 rounded-full blur-[120px] -z-10 animate-pulse" />
          
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 px-4 py-1.5 rounded-full mb-10 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#1a73e8]">
              <Zap className="w-3.5 h-3.5 fill-blue-500" /> Patto Drive v2: The Modern Workspace
            </div>
            <h1 className="text-5xl sm:text-7xl font-extrabold mb-8 leading-[1.1] tracking-tight text-slate-900">
              Manage Tasks with <br /> 
              <span className="text-gradient italic">Zero Cost</span> Infrastructure.
            </h1>
            <p className="text-lg text-slate-500 mb-12 leading-relaxed max-w-2xl mx-auto font-medium">
              A high-performance Kanban tool integrated deeply with Google Drive, Gmail, and Discord. <br className="hidden md:block" />
              Clean, fast, and 100% serverless.
            </p>
            <div className="flex flex-wrap justify-center gap-5">
              <Button asChild size="lg" className="px-12 rounded-2xl blue-gradient text-white shadow-2xl shadow-blue-500/25 h-15 text-base font-extrabold transition-all hover:scale-[1.02] active:scale-95">
                <Link href="/dashboard" className="flex items-center gap-2">
                  Launch Workspace <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="px-12 rounded-2xl border-slate-200 bg-white text-slate-600 hover:bg-slate-50 h-15 text-base font-extrabold shadow-sm">
                <Link href="/guide">View Setup Guide</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Feature Grid */}
        <section className="container mx-auto px-4 py-24 border-t border-slate-100/80 bg-slate-50/40">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-[11px] font-extrabold uppercase tracking-[0.4em] text-blue-500 mb-4">Core Ecosystem</h2>
              <p className="text-3xl font-extrabold text-slate-900 tracking-tight">Everything you need, for free.</p>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((f, i) => (
                <div key={i} className="google-card p-10 bg-white group hover:-translate-y-2 transition-all duration-500">
                  <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mb-8 group-hover:bg-blue-50 transition-colors">
                    <f.icon className="w-7 h-7 text-blue-600" />
                  </div>
                  <h3 className="font-extrabold text-xl mb-4 tracking-tight text-slate-900">{f.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed font-medium">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Social Proof / Security */}
        <section className="container mx-auto px-4 py-32 text-center">
          <div className="max-w-2xl mx-auto google-card p-12 bg-slate-900 text-white border-none shadow-blue-900/10">
            <CheckCircle className="w-12 h-12 text-blue-400 mx-auto mb-8 animate-float" />
            <h2 className="text-3xl font-extrabold mb-6 tracking-tight">Enterprise Privacy, <br />Personal Control.</h2>
            <p className="text-slate-400 font-medium mb-10 leading-relaxed">
              Patto Drive uses your own Google Account as the database. <br />
              No external database. No subscription. No data harvesting.
            </p>
            <div className="flex items-center justify-center gap-4 text-xs font-bold uppercase tracking-widest text-blue-300">
              <Smartphone className="w-4 h-4" /> 100% Mobile Ready
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-100 py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="w-6 h-6 blue-gradient rounded-md" />
            <span className="font-bold text-slate-900">Patto Drive v2</span>
          </div>
          <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-[0.5em]">
            Built with Google Apps Script & NextJS / &copy; 2024
          </p>
        </div>
      </footer>
    </div>
  );
}
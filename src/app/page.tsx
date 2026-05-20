import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Zap, ShieldCheck, Share2, ArrowRight, Database, Code2, LayoutDashboard, Send, Mail } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const features = [
    {
      title: "Kanban Logic",
      desc: "Zero latency drag and drop with automatic rollback mechanisms.",
      icon: LayoutDashboard,
    },
    {
      title: "Fast Templates",
      desc: "Pre-structured Markdown for Bug, Feature, and Meeting reports.",
      icon: Send,
    },
    {
      title: "Email Automation",
      desc: "Immediate confirmations sent directly to your inbox on task creation.",
      icon: Mail,
    },
    {
      title: "Discord Loop",
      desc: "Interactive components for two-way communication via Webhooks.",
      icon: Share2,
    },
    {
      title: "Zero Cost CMS",
      desc: "Leverage Google infrastructure for decentralized data storage.",
      icon: Database,
    },
    {
      title: "Full Security",
      desc: "Total control over your data. No central database to target.",
      icon: ShieldCheck,
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-black">
      <Navigation />

      <main className="flex-grow pt-32 pb-24">
        <section className="container mx-auto px-6 mb-32">
          <div className="max-w-4xl">
            <div className="inline-block border border-white/20 px-4 py-1 mb-8 text-[10px] font-bold uppercase tracking-[0.4em] text-white/60">
              Patto Drive v2 / Reliable Serverless
            </div>
            <h1 className="text-5xl sm:text-7xl font-bold mb-8 leading-[1.1] uppercase tracking-tighter italic">
              Decentralized <br /> 
              Productivity.
            </h1>
            <p className="text-lg text-white/50 mb-12 leading-relaxed max-w-xl uppercase text-[12px] tracking-widest font-light">
              A minimalist task manager for developers. Zero monthly costs. Fully decentralized storage on Google Drive.
            </p>
            <div className="flex flex-wrap gap-6">
              <Button asChild size="lg" className="px-10 rounded-none bg-white text-black hover:bg-white/90 text-[10px] uppercase font-bold tracking-[0.3em]">
                <Link href="/dashboard" className="flex items-center gap-2">
                  Launch App <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="px-10 rounded-none border-white/20 hover:border-white text-[10px] uppercase font-bold tracking-[0.3em]">
                <Link href="/guide">Documentation</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-6 py-24 border-t border-white/10">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.5em] text-white/30 mb-20 text-center">Core Architecture</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {features.map((f, i) => (
              <div key={i} className="group border-l border-white/10 pl-8 py-4 hover:border-white transition-colors">
                <f.icon className="w-5 h-5 text-white/40 mb-8 group-hover:text-white transition-colors" />
                <h3 className="font-bold text-sm mb-4 uppercase tracking-[0.2em]">{f.title}</h3>
                <p className="text-[11px] text-white/40 leading-relaxed uppercase tracking-tight font-light">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 py-12 bg-black text-center">
        <p className="text-[9px] text-white/30 uppercase tracking-[0.6em]">
          &copy; {new Date().getFullYear()} Patto Drive / Zero Server Cost Framework
        </p>
      </footer>
    </div>
  );
}
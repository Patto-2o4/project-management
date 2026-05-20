
import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Kanban, Zap, ShieldCheck, Share2, ArrowRight, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'cms-hero');

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-grow pt-24 pb-16">
        {/* Hero Section */}
        <section className="container mx-auto px-4 mb-20 text-center lg:text-left lg:flex lg:items-center lg:gap-12">
          <div className="lg:w-1/2">
            <div className="inline-block mb-4 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
              $0/month Infrastructure
            </div>
            <h1 className="text-4xl lg:text-6xl font-headline font-extrabold mb-6 leading-tight">
              Manage Tasks with <span className="text-primary">Zero Server Cost</span>.
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0">
              A high-performance Kanban board powered entirely by your Google Drive. 
              Decentralized data, Discord automation, and 0ms optimistic UI.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 px-8">
                <Link href="/dashboard" className="flex items-center gap-2">
                  Launch Dashboard <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-primary/50 text-foreground hover:bg-primary/10">
                <Link href="/guide" className="flex items-center gap-2">
                  How it works
                </Link>
              </Button>
            </div>
          </div>
          <div className="lg:w-1/2 mt-12 lg:mt-0 relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-indigo-500 rounded-xl blur opacity-25"></div>
            <div className="relative rounded-xl overflow-hidden border-2 border-primary/50 bg-card aspect-video shadow-2xl">
              {heroImage && (
                <Image 
                  src={heroImage.imageUrl} 
                  alt={heroImage.description}
                  fill
                  className="object-cover opacity-60"
                  data-ai-hint="kanban dashboard"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-background/80 backdrop-blur-md rounded-lg border border-primary/20 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-sm font-code text-primary-foreground/90 font-medium">Syncing to Google Sheets...</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="container mx-auto px-4 py-16 border-t border-white/5">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-headline font-bold mb-4">Why Zero-Server-Cost?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We leverage the Google ecosystem as a decentralized database. Your data stays in your Drive, and the logic runs on Google's global infra for free.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-secondary/20 border-white/5 hover:border-primary/50 transition-all shadow-xl">
              <CardHeader>
                <Zap className="w-10 h-10 text-primary mb-2" />
                <CardTitle>0ms Latency</CardTitle>
                <CardDescription>Optimistic UI updates mean tasks move instantly.</CardDescription>
              </CardHeader>
              <CardContent className="text-muted-foreground text-sm">
                State changes are reflected on your screen immediately while background requests sync with your Google Sheet.
              </CardContent>
            </Card>

            <Card className="bg-secondary/20 border-white/5 hover:border-primary/50 transition-all shadow-xl">
              <CardHeader>
                <MessageSquare className="w-10 h-10 text-primary mb-2" />
                <CardTitle>Discord Loop</CardTitle>
                <CardDescription>Interactive notifications for your daily briefs.</CardDescription>
              </CardHeader>
              <CardContent className="text-muted-foreground text-sm">
                Receive 7 AM summaries and click buttons directly in Discord to complete tasks. Bi-directional sync via Webhooks.
              </CardContent>
            </Card>

            <Card className="bg-secondary/20 border-white/5 hover:border-primary/50 transition-all shadow-xl">
              <CardHeader>
                <ShieldCheck className="w-10 h-10 text-primary mb-2" />
                <CardTitle>Decentralized</CardTitle>
                <CardDescription>Privacy by design. No central database.</CardDescription>
              </CardHeader>
              <CardContent className="text-muted-foreground text-sm">
                Each user's data is isolated in their own Drive. There is no central point of failure or data breach target.
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 py-12 bg-card/50">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 font-headline font-bold text-lg">
            <Kanban className="w-5 h-5 text-primary" />
            <span>ZeroCost Tasker</span>
          </div>
          <div className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Decentralized SaaS.
          </div>
          <div className="flex gap-6">
            <Link href="/guide" className="text-sm hover:text-primary transition-colors">Setup</Link>
            <Link href="/dashboard" className="text-sm hover:text-primary transition-colors">App</Link>
            <Link href="/code" className="text-sm hover:text-primary transition-colors">Script</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

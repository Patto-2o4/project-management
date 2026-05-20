import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Database, Zap, ShieldCheck, Code2, ArrowRight, ExternalLink } from 'lucide-react';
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
            <h1 className="text-4xl lg:text-6xl font-headline font-extrabold mb-6 leading-tight">
              Your Portfolio, <span className="text-accent">Headless</span> and Free.
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0">
              Transform any Google Sheet into a lightning-fast JSON API for your portfolio projects. 
              No databases, no hosting fees, just simple data management.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                <Link href="/guide" className="flex items-center gap-2">
                  Get Started <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-accent text-accent hover:bg-accent/10">
                <Link href="/reference" className="flex items-center gap-2">
                  API Docs <ExternalLink className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
          <div className="lg:w-1/2 mt-12 lg:mt-0 relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-xl blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative rounded-xl overflow-hidden border-2 border-primary/50 bg-card aspect-video">
              {heroImage && (
                <Image 
                  src={heroImage.imageUrl} 
                  alt={heroImage.description}
                  fill
                  className="object-cover opacity-80"
                  data-ai-hint={heroImage.imageHint}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 p-4 bg-background/60 backdrop-blur-sm rounded-lg border border-accent/20">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-sm font-code">GET /exec?sheetId=... HTTP/1.1</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="container mx-auto px-4 py-16 border-t border-white/5">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-headline font-bold mb-4">Core Capabilities</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our Google Apps Script engine handles the complex transformations so you can focus on building beautiful frontends.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-card border-none hover:translate-y-[-4px] transition-transform shadow-xl">
              <CardHeader>
                <Database className="w-10 h-10 text-accent mb-2" />
                <CardTitle>Sheet Integration</CardTitle>
                <CardDescription>Directly connect to Google Sheets as your source of truth.</CardDescription>
              </CardHeader>
              <CardContent className="text-muted-foreground text-sm">
                No complex SQL or NoSQL setup required. If you can edit a spreadsheet, you can manage your portfolio content.
              </CardContent>
            </Card>

            <Card className="bg-card border-none hover:translate-y-[-4px] transition-transform shadow-xl">
              <CardHeader>
                <Zap className="w-10 h-10 text-accent mb-2" />
                <CardTitle>Dynamic JSON</CardTitle>
                <CardDescription>Automatic parsing of complex fields into arrays and objects.</CardDescription>
              </CardHeader>
              <CardContent className="text-muted-foreground text-sm">
                Columns for 'tools' are split into arrays, and nested JSON strings are parsed into usable objects automatically.
              </CardContent>
            </Card>

            <Card className="bg-card border-none hover:translate-y-[-4px] transition-transform shadow-xl">
              <CardHeader>
                <ShieldCheck className="w-10 h-10 text-accent mb-2" />
                <CardTitle>CORS Ready</CardTitle>
                <CardDescription>Production-ready endpoints accessible from any domain.</CardDescription>
              </CardHeader>
              <CardContent className="text-muted-foreground text-sm">
                Configured with wildcard CORS headers to ensure your frontend frameworks like Next.js, React, or Vue can fetch data without issues.
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Use Case Section */}
        <section className="bg-secondary/30 py-20">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="lg:w-1/2 space-y-6">
                <div className="inline-block px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold uppercase tracking-wider">
                  Transformation Logic
                </div>
                <h2 className="text-3xl lg:text-4xl font-headline font-bold">Smart Data Coercion</h2>
                <p className="text-muted-foreground">
                  Typical CMS solutions struggle with unstructured data. Our script ensures your boolean flags remain booleans and your comma-separated lists become clean arrays.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="mt-1 p-1 rounded-full bg-primary/20 text-primary">
                      <Code2 className="w-4 h-4" />
                    </div>
                    <span><strong>isFeatured:</strong> Always returned as a true/false boolean.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-1 p-1 rounded-full bg-primary/20 text-primary">
                      <Code2 className="w-4 h-4" />
                    </div>
                    <span><strong>process_json:</strong> Parsed safely into complex arrays.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-1 p-1 rounded-full bg-primary/20 text-primary">
                      <Code2 className="w-4 h-4" />
                    </div>
                    <span><strong>tools:</strong> Automatically split by commas into string arrays.</span>
                  </li>
                </ul>
              </div>
              <div className="lg:w-1/2 w-full">
                <Card className="bg-background border-primary/20 font-code text-sm">
                  <div className="p-6">
                    <div className="text-accent mb-4">// API Response Mock</div>
                    <pre className="text-blue-100/90 whitespace-pre-wrap">
{`{
  "id": "proj_001",
  "title": "Neon Dashboard",
  "tools": ["Next.js", "Tailwind", "Three.js"],
  "isFeatured": true,
  "process": [
    { "step": "Design", "desc": "Figma layouts" },
    { "step": "Dev", "desc": "API integration" }
  ],
  "technicalSpecs": {
    "latency": "< 50ms",
    "uptime": "99.9%"
  }
}`}
                    </pre>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 py-12 bg-card">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 font-headline font-bold text-lg">
            <Database className="w-5 h-5 text-accent" />
            <span>Sheet Portfolio API</span>
          </div>
          <div className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Headless CMS Solution. Build with speed.
          </div>
          <div className="flex gap-6">
            <Link href="/guide" className="text-sm hover:text-accent transition-colors">Setup</Link>
            <Link href="/reference" className="text-sm hover:text-accent transition-colors">Docs</Link>
            <Link href="/code" className="text-sm hover:text-accent transition-colors">Script</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

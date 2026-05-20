import Navigation from '@/components/Navigation';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Info } from 'lucide-react';

export default function ReferencePage() {
  const schema = [
    { field: "id", type: "String", desc: "Unique identifier for the project." },
    { field: "title", type: "String", desc: "Display title of the project." },
    { field: "tools", type: "Array<String>", desc: "Parsed from comma-separated string (e.g. 'React, TS')." },
    { field: "isFeatured", type: "Boolean", desc: "Hard-coerced boolean value from Sheet." },
    { field: "process_json", type: "Array/Object", desc: "Safely parsed JSON string. Defaults to [] if invalid." },
    { field: "technicalSpecs_json", type: "Object", desc: "Safely parsed JSON string. Defaults to {} if invalid." },
    { field: "*", type: "String/Number", desc: "Any other columns are returned as their raw values." },
  ];

  return (
    <div className="min-h-screen pb-20">
      <Navigation />
      
      <header className="pt-32 pb-12 bg-secondary/20 border-b border-white/5">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-headline font-bold mb-4">API Reference</h1>
            <p className="text-lg text-muted-foreground">
              Detailed documentation of data structures and response formats.
            </p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-2xl font-headline font-bold mb-6">Endpoint Overview</h2>
              <div className="p-4 rounded-lg bg-secondary font-code text-sm border border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Badge className="bg-green-500 text-white hover:bg-green-600">GET</Badge>
                  <span className="text-blue-100">https://script.google.com/macros/s/XXXXX/exec</span>
                </div>
              </div>
              <p className="mt-4 text-muted-foreground">
                This is a public GET endpoint. It does not require authentication unless specified in your Apps Script sharing settings.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-headline font-bold mb-6">Data Schema</h2>
              <Table className="border border-white/5">
                <TableHeader className="bg-secondary/50">
                  <TableRow>
                    <TableHead className="font-bold text-accent">Field Name</TableHead>
                    <TableHead className="font-bold text-accent">Data Type</TableHead>
                    <TableHead className="font-bold text-accent">Description</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {schema.map((item, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-code text-sm">{item.field}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="font-code text-[10px]">{item.type}</Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">{item.desc}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </section>

            <section className="p-6 rounded-xl bg-primary/5 border border-primary/20 flex gap-4">
              <Info className="w-6 h-6 text-accent flex-shrink-0" />
              <div>
                <h4 className="font-bold mb-2">A Note on Performance</h4>
                <p className="text-sm text-muted-foreground">
                  Google Apps Script Web Apps have a slight cold-start latency. For production portfolios, consider using a stale-while-revalidate strategy or a simple fetch cache in your Next.js application to keep the experience snappy.
                </p>
              </div>
            </section>
          </div>

          <aside className="space-y-8">
            <div className="sticky top-24">
              <h3 className="text-lg font-headline font-bold mb-4">Response Sample</h3>
              <Card className="bg-card border-white/5 shadow-2xl">
                <CardContent className="p-4 font-code text-[12px] overflow-x-auto">
                  <pre className="text-blue-200">
{`[
  {
    "id": "1",
    "title": "Project Alpha",
    "tools": ["Figma", "Sass"],
    "isFeatured": true,
    "process_json": [
      {"step": 1, "label": "Draft"}
    ],
    "technicalSpecs_json": {
      "stack": "MERN"
    }
  }
]`}
                  </pre>
                </CardContent>
              </Card>
              
              <div className="mt-8 p-4 bg-secondary/30 rounded-lg border border-white/5">
                <h4 className="text-sm font-bold mb-2 uppercase tracking-tight text-accent">CORS Headers</h4>
                <ul className="text-xs font-code space-y-1 text-muted-foreground">
                  <li>Access-Control-Allow-Origin: *</li>
                  <li>Content-Type: application/json</li>
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

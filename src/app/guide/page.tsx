import Navigation from '@/components/Navigation';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function GuidePage() {
  const steps = [
    {
      title: "Prepare the Spreadsheet",
      description: "Create a Google Sheet and rename the first tab to 'projects'. Add headers like: id, title, description, tools, isFeatured, process_json, technicalSpecs_json.",
      details: "Use commas for multiple tools, and strings like 'true' or 'false' for the isFeatured column."
    },
    {
      title: "Open Apps Script",
      description: "In your Google Sheet, go to Extensions > Apps Script. This opens the script editor for that specific sheet.",
      details: "Delete any existing code in the 'Code.gs' file."
    },
    {
      title: "Paste Logic & Config",
      description: "Copy the Code.gs and appsscript.json from our Code page and paste them into the respective files in the editor.",
      details: "Enable 'Show manifest file' in project settings to edit appsscript.json."
    },
    {
      title: "Deploy as Web App",
      description: "Click 'Deploy' > 'New deployment'. Select 'Web app'. Set 'Execute as' to 'Me' and 'Who has access' to 'Anyone'.",
      details: "Copy the provided Web App URL—this is your API endpoint!"
    }
  ];

  return (
    <div className="min-h-screen pb-20">
      <Navigation />
      
      <header className="pt-32 pb-12 bg-secondary/20 border-b border-white/5">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-headline font-bold mb-4">Setup Guide</h1>
            <p className="text-lg text-muted-foreground">
              Follow these simple steps to go from a spreadsheet to a live API in under 5 minutes.
            </p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-12">
            {steps.map((step, idx) => (
              <div key={idx} className="flex gap-6 relative">
                {idx !== steps.length - 1 && (
                  <div className="absolute left-[23px] top-[50px] bottom-[-30px] w-px bg-white/10"></div>
                )}
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary flex items-center justify-center text-xl font-bold border-2 border-accent/20">
                  {idx + 1}
                </div>
                <div className="flex-grow">
                  <Card className="bg-card border-white/5 hover:border-accent/20 transition-colors">
                    <CardContent className="p-6">
                      <h3 className="text-xl font-headline font-bold mb-3 flex items-center gap-2">
                        {step.title}
                        {idx === steps.length - 1 && <CheckCircle2 className="w-5 h-5 text-green-500" />}
                      </h3>
                      <p className="text-muted-foreground mb-4">
                        {step.description}
                      </p>
                      <div className="p-4 rounded-lg bg-secondary/30 text-sm italic text-accent/80">
                        Pro Tip: {step.details}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 p-8 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/10 border border-accent/20 text-center">
            <h2 className="text-2xl font-headline font-bold mb-4">Ready to build?</h2>
            <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
              Now that you know the steps, grab the code snippets and start your deployment.
            </p>
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/80">
              <Link href="/code" className="flex items-center gap-2">
                Get the Code <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}

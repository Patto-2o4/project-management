import Navigation from '@/components/Navigation';
import CodeDisplay from '@/components/CodeDisplay';
import { Button } from '@/components/ui/button';
import { ExternalLink, Terminal, Shield } from 'lucide-react';

export default function CodePage() {
  const codeGs = `/**
 * Google Apps Script: Portfolio Headless CMS
 * Purpose: Serves Google Sheet data as a public JSON API
 */

function doGet(e) {
  try {
    const data = getProjectsData();
    const output = ContentService.createTextOutput(JSON.stringify(data));
    output.setMimeType(ContentService.MimeType.JSON);
    
    // Set CORS headers for public access
    return setCorsHeaders(output);
  } catch (error) {
    const errorOutput = ContentService.createTextOutput(JSON.stringify({
      status: "error",
      message: error.toString(),
      code: 500
    }));
    errorOutput.setMimeType(ContentService.MimeType.JSON);
    return setCorsHeaders(errorOutput);
  }
}

function getProjectsData() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName("projects");
  
  if (!sheet) {
    throw new Error("Sheet 'projects' not found. Please create a sheet named 'projects'.");
  }
  
  const range = sheet.getDataRange();
  const values = range.getValues();
  
  if (values.length < 2) return []; // Only headers or empty
  
  const headers = values[0];
  const results = [];
  
  for (let i = 1; i < values.length; i++) {
    const row = values[i];
    const project = {};
    
    headers.forEach((header, index) => {
      let value = row[index];
      
      // LOGIC CHUYỂN ĐỔI DỮ LIỆU
      
      // Case: tools (comma separated string to array)
      if (header === "tools" && typeof value === "string") {
        project[header] = value.split(',').map(item => item.trim()).filter(Boolean);
      } 
      // Case: isFeatured (boolean coercion)
      else if (header === "isFeatured") {
        project[header] = Boolean(value);
      }
      // Case: process_json (JSON string to array/object)
      else if (header === "process_json") {
        try {
          project[header] = value ? JSON.parse(value) : [];
        } catch (e) {
          project[header] = [];
        }
      }
      // Case: technicalSpecs_json (JSON string to object)
      else if (header === "technicalSpecs_json") {
        try {
          project[header] = value ? JSON.parse(value) : {};
        } catch (e) {
          project[header] = {};
        }
      }
      // Default: regular string/number
      else {
        project[header] = value;
      }
    });
    
    results.push(project);
  }
  
  return results;
}

function setCorsHeaders(output) {
  return output
    .addHeader('Access-Control-Allow-Origin', '*')
    .addHeader('Access-Control-Allow-Methods', 'GET, OPTIONS')
    .addHeader('Access-Control-Allow-Headers', 'Content-Type');
}`;

  const manifestJson = `{
  "timeZone": "Asia/Ho_Chi_Minh",
  "dependencies": {},
  "exceptionLogging": "STACKDRIVER",
  "runtimeVersion": "V8",
  "webapp": {
    "executeAs": "USER_DEPLOYING",
    "access": "ANYONE_ANONYMOUS"
  }
}`;

  return (
    <div className="min-h-screen pb-20">
      <Navigation />
      
      <header className="pt-32 pb-12 bg-secondary/20 border-b border-white/5">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-headline font-bold mb-4">Core Implementation</h1>
            <p className="text-lg text-muted-foreground">
              Copy these snippets directly into your Google Apps Script editor to activate your headless CMS.
            </p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <section>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-primary/20 text-accent">
                  <Terminal className="w-5 h-5" />
                </div>
                <h2 className="text-2xl font-headline font-bold">Code.gs</h2>
              </div>
              <CodeDisplay code={codeGs} language="javascript" title="Main Logic" />
              <div className="mt-4 p-4 rounded-lg bg-secondary/50 border border-white/5 text-sm text-muted-foreground">
                <strong>Note:</strong> Ensure your Google Sheet has a tab exactly named <code>projects</code> for this script to work.
              </div>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-primary/20 text-accent">
                  <Shield className="w-5 h-5" />
                </div>
                <h2 className="text-2xl font-headline font-bold">appsscript.json</h2>
              </div>
              <CodeDisplay code={manifestJson} language="json" title="Manifest File" />
              <p className="mt-4 text-sm text-muted-foreground">
                In Apps Script, click the gear icon (Project Settings) and check "Show 'appsscript.json' manifest file in editor" to edit this file.
              </p>
            </section>
          </div>

          <div className="space-y-8">
            <div className="p-6 rounded-xl border border-primary/20 bg-card">
              <h3 className="text-xl font-headline font-bold mb-4">Quick Links</h3>
              <div className="space-y-3">
                <Button asChild className="w-full justify-start bg-primary" variant="default">
                  <a href="https://script.google.com" target="_blank" rel="noopener noreferrer">
                    Open Apps Script <ExternalLink className="ml-auto w-4 h-4" />
                  </a>
                </Button>
                <Button asChild className="w-full justify-start border-accent text-accent" variant="outline">
                  <a href="https://sheets.new" target="_blank" rel="noopener noreferrer">
                    Create New Sheet <ExternalLink className="ml-auto w-4 h-4" />
                  </a>
                </Button>
              </div>
            </div>

            <div className="p-6 rounded-xl border border-white/5 bg-secondary/30">
              <h3 className="text-lg font-headline font-semibold mb-3">Deployment Tip</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                When deploying, always choose <strong>"New Deployment"</strong> and set <strong>"Who has access"</strong> to <strong>"Anyone"</strong>. If you update the code, you must create a new version for the changes to take effect on the public URL.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

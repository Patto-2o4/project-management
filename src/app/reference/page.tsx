import Navigation from '@/components/Navigation';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Info } from 'lucide-react';

export default function ReferencePage() {
  const schema = [
    { field: "id", type: "String/Number", desc: "ID duy nhất của dự án." },
    { field: "title", type: "String", desc: "Tiêu đề hiển thị." },
    { field: "tools", type: "Array<String>", desc: "Mảng được chuyển đổi từ chuỗi phẩy (VD: 'React, TS' -> ['React', 'TS'])." },
    { field: "isFeatured", type: "Boolean", desc: "Giá trị boolean được ép kiểu tự động từ TRUE/FALSE trong Sheet." },
    { field: "process_json", type: "Array/Object", desc: "Dữ liệu JSON được parse an toàn. Mặc định là [] nếu lỗi." },
    { field: "technicalSpecs_json", type: "Object", desc: "Dữ liệu JSON được parse an toàn. Mặc định là {} nếu lỗi." },
    { field: "*", type: "Bất kỳ", desc: "Các cột khác được giữ nguyên giá trị gốc từ Sheet." },
  ];

  return (
    <div className="min-h-screen pb-20">
      <Navigation />
      
      <header className="pt-32 pb-12 bg-secondary/20 border-b border-white/5">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-headline font-bold mb-4">Tài Liệu API</h1>
            <p className="text-lg text-muted-foreground">
              Chi tiết cấu trúc dữ liệu và các module xử lý phía Backend.
            </p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-2xl font-headline font-bold mb-6">Endpoint Overview</h2>
              <div className="p-4 rounded-lg bg-secondary font-code text-sm border border-white/5 flex items-center justify-between overflow-x-auto">
                <div className="flex items-center gap-4 min-w-max">
                  <Badge className="bg-green-500 text-white hover:bg-green-600">GET</Badge>
                  <span className="text-blue-100">https://script.google.com/macros/s/XXXXX/exec</span>
                </div>
              </div>
              <p className="mt-4 text-muted-foreground">
                API công khai hỗ trợ CORS. Bạn có thể sử dụng <code>fetch()</code> hoặc <code>axios</code> từ bất kỳ Frontend nào.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-headline font-bold mb-6">Cấu Trúc Dữ Liệu (Schema)</h2>
              <Table className="border border-white/5">
                <TableHeader className="bg-secondary/50">
                  <TableRow>
                    <TableHead className="font-bold text-accent">Trường Dữ Liệu</TableHead>
                    <TableHead className="font-bold text-accent">Kiểu Dữ Liệu</TableHead>
                    <TableHead className="font-bold text-accent">Mô Tả Xử Lý</TableHead>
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
                <h4 className="font-bold mb-2">Lưu ý về Transformer</h4>
                <p className="text-sm text-muted-foreground">
                  Module <code>Service_DataTransformer.gs</code> sẽ tự động thực hiện các bước làm sạch dữ liệu. Bạn không cần thực hiện <code>JSON.parse</code> hay <code>split(',')</code> ở phía Client.
                </p>
              </div>
            </section>
          </div>

          <aside className="space-y-8">
            <div className="sticky top-24">
              <h3 className="text-lg font-headline font-bold mb-4">Mẫu Phản Hồi JSON</h3>
              <Card className="bg-card border-white/5 shadow-2xl">
                <CardContent className="p-4 font-code text-[12px] overflow-x-auto">
                  <pre className="text-blue-200">
{`[
  {
    "id": "1",
    "title": "Dự án Alpha",
    "tools": ["Next.js", "Tailwind"],
    "isFeatured": true,
    "process_json": [
      {"step": 1, "status": "Done"}
    ],
    "technicalSpecs_json": {
      "db": "Google Sheets"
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

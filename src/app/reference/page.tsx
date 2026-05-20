
"use client"

import Navigation from '@/components/Navigation';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Info, Terminal, Database, Shield } from 'lucide-react';

export default function ReferencePage() {
  const schema = [
    { field: "id", type: "String", desc: "ID duy nhất (UUID hoặc Timestamp)." },
    { field: "title", type: "String", desc: "Tiêu đề công việc (tối đa 255 ký tự)." },
    { field: "description", type: "Markdown", desc: "Mô tả chi tiết hỗ trợ định dạng Markdown." },
    { field: "status", type: "Enum", desc: "'todo' | 'in-progress' | 'done'" },
    { field: "priority", type: "Enum", desc: "'bug' | 'feature' | 'meeting'" },
    { field: "updatedAt", type: "ISO Date", desc: "Thời gian cập nhật cuối cùng." },
    { field: "assignee", type: "Object", desc: "{ name, avatar, email } của người xử lý." },
  ];

  return (
    <div className="min-h-screen pb-20 bg-[#F8F9FA]">
      <Navigation />
      
      <header className="pt-24 pb-12 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Cấu trúc Dữ liệu</h1>
            <p className="text-sm text-slate-500 font-medium mt-1">
              Định nghĩa Schema chuẩn cho giao tiếp giữa Frontend và Google Apps Script.
            </p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-10">
            <section className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Database className="w-5 h-5 text-blue-600" /> Task Object Schema
              </h2>
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="font-bold text-slate-900">Trường</TableHead>
                    <TableHead className="font-bold text-slate-900">Kiểu</TableHead>
                    <TableHead className="font-bold text-slate-900">Mô tả</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {schema.map((item, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-mono text-xs font-bold text-blue-600">{item.field}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-[10px] uppercase font-bold">{item.type}</Badge>
                      </TableCell>
                      <TableCell className="text-sm text-slate-500 font-medium">{item.desc}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </section>

            <section className="bg-slate-900 p-8 rounded-2xl text-white shadow-xl">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Terminal className="w-5 h-5 text-blue-400" /> API Endpoint
              </h2>
              <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 mb-4">
                <code className="text-blue-300 text-sm">POST /exec?action=syncTasks</code>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">
                Tất cả các yêu cầu đều yêu cầu <code>access_token</code> hợp lệ từ Google OAuth2 gửi kèm trong Header <code>Authorization: Bearer</code>.
              </p>
            </section>
          </div>

          <aside className="space-y-6">
            <Card className="rounded-2xl border-none shadow-sm overflow-hidden">
              <div className="bg-blue-600 p-4 text-white font-bold flex items-center gap-2">
                <Shield className="w-4 h-4" /> Bảo mật dữ liệu
              </div>
              <CardContent className="p-6">
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  Hệ thống sử dụng cơ chế <b>Row-level Security</b> giả lập trên Sheet. Mỗi Task đều gắn với ID người dùng để đảm bảo không ai có thể can thiệp vào dữ liệu của người khác.
                </p>
              </CardContent>
            </Card>

            <div className="p-6 rounded-2xl bg-amber-50 border border-amber-100">
              <h4 className="text-xs font-bold uppercase tracking-widest text-amber-600 mb-2 flex items-center gap-2">
                <Info className="w-4 h-4" /> Transformer
              </h4>
              <p className="text-[11px] text-amber-700 font-medium leading-relaxed">
                Dữ liệu thô từ Sheet (chuỗi, số) sẽ được tự động chuyển đổi sang Object JSON bởi <code>Service_Sheet.gs</code> trước khi trả về Frontend.
              </p>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}


import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { GoogleOAuthProvider } from '@react-oauth/google';

export const metadata: Metadata = {
  title: 'Patto Drive v2 | Google Style Task Manager',
  description: 'Quản lý công việc phi tập trung với chi phí $0. Tích hợp Google Drive & Discord.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  /**
   * QUAN TRỌNG: Bạn CẦN thay thế giá trị dưới đây bằng Client ID thực tế của bạn 
   * từ Google Cloud Console (https://console.cloud.google.com/).
   * Nếu giữ nguyên placeholder, bạn sẽ gặp lỗi 401: invalid_client.
   */
  const GOOGLE_CLIENT_ID = "YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com";

  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Source+Code+Pro:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-[#FDFDFD] text-slate-900">
        <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
          {children}
          <Toaster />
        </GoogleOAuthProvider>
      </body>
    </html>
  );
}

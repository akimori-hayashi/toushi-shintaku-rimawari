import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '投資信託 利回り比較・計算ツール',
  description: '複利＋毎月積立のシミュレーションで複数のファンドを比較できます',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="bg-gradient-to-br from-blue-50 via-indigo-50 to-white min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '副業確定申告 税額簡易シミュレーター',
  description: '給与収入と副業収入を入力して、おおよその税額と確定申告の必要性を簡単に確認できます',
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

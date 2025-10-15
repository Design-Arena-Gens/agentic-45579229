import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Energy Management Calendar',
  description: 'Plan tasks around your daily energy levels',
  icons: [{ rel: 'icon', url: '/favicon.ico' }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container py-8">
          <header className="mb-6">
            <h1 className="text-2xl font-semibold tracking-tight">Energy Management Calendar</h1>
            <p className="text-sm text-slate-400">Schedule tasks by matching effort to your energy.</p>
          </header>
          {children}
          <footer className="mt-12 text-xs text-slate-500">Built with Next.js + Tailwind</footer>
        </div>
      </body>
    </html>
  );
}

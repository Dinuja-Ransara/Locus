import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Locus — Spatial Developer Hub',
  description: 'Everything Nearby. Zero Context-Switching. Native AI Agent Orchestration.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body className="antialiased selection:bg-volt selection:text-volt-fg">
        {children}
      </body>
    </html>
  );
}

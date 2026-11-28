'use client';

import React, { useState } from 'react';
import { ThemeMode } from '@locus/shared-types';

export default function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>('dark');

  const toggleTheme = () => {
    const next: ThemeMode = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-canvas text-ink-primary">
      <header className="h-12 border-b border-border bg-surface px-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2.5">
          <img src="/logo-locus.svg" alt="Locus" className="w-6 h-6" />
          <span className="font-semibold tracking-tight text-sm">locus</span>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-elevated text-ink-secondary border border-border">
            SPATIAL WORKSPACE
          </span>
        </div>

        <div className="flex items-center gap-3">
          <kbd className="text-xs font-mono px-2 py-1 rounded bg-elevated text-ink-secondary border border-border">
            Cmd + K Omnibox
          </kbd>
          <button
            onClick={toggleTheme}
            className="text-xs font-medium px-3 py-1.5 rounded-md bg-elevated hover:border-volt border border-border transition-colors"
          >
            {theme === 'dark' ? 'Daylight Studio' : 'Obsidian HUD'}
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-hidden">{children}</main>
    </div>
  );
}

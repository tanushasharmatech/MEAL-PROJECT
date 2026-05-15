"use client";

import { ThemeProvider } from "next-themes";
import React, { ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  // Suppress React 19 "Encountered a script tag" warning in development
  if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
    const origError = console.error;
    console.error = (...args: unknown[]) => {
      if (typeof args[0] === 'string' && args[0].includes('Encountered a script tag')) {
        return;
      }
      origError.apply(console, args);
    };
  }

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      {children}
    </ThemeProvider>
  );
}


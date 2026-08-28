"use client";

import { createContext, useContext, type ReactNode } from "react";

type DesktopContextValue = {
  openWindow: (id: string, title: string, content: ReactNode, width?: number) => void;
};

export const DesktopContext = createContext<DesktopContextValue | null>(null);

export function useDesktop() {
  const ctx = useContext(DesktopContext);
  if (!ctx) {
    throw new Error("useDesktop debe usarse dentro de DesktopContext.Provider");
  }
  return ctx;
}

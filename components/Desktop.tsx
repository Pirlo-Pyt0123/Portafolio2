"use client";

import { useState, type ReactNode } from "react";
import { TrashImgIcon, WindowsImgLogo } from "./icons/UploadedIcons";
import DesktopIcon from "./DesktopIcon";
import Window from "./Window";
import { DesktopContext } from "./DesktopContext";
import { FIXED_WINDOWS, ICONS } from "./apps";

type OpenWindow = {
  id: string;
  title: string;
  width: number;
  content: ReactNode;
  x: number;
  y: number;
  z: number;
};

export default function Desktop() {
  const [windows, setWindows] = useState<OpenWindow[]>([]);
  const [nextZ, setNextZ] = useState(10);
  const [openCount, setOpenCount] = useState(0);

  function openWindow(id: string, title: string, content: ReactNode, width = 380) {
    setWindows((prev) => {
      const existing = prev.find((w) => w.id === id);
      if (existing) {
        return prev.map((w) => (w.id === id ? { ...w, z: nextZ } : w));
      }
      const offset = (openCount % 6) * 28;
      const isMobile =
        typeof window !== "undefined" && window.innerWidth < 640;
      return [
        ...prev,
        {
          id,
          title,
          width,
          content,
          x: isMobile ? 12 : 120 + offset,
          y: isMobile ? 80 : 90 + offset,
          z: nextZ,
        },
      ];
    });
    setOpenCount((c) => c + 1);
    setNextZ((z) => z + 1);
  }

  function openFixed(kind: keyof typeof FIXED_WINDOWS) {
    const w = FIXED_WINDOWS[kind];
    openWindow(kind, w.title, <w.Content />, w.width);
  }

  function closeWindow(id: string) {
    setWindows((prev) => prev.filter((w) => w.id !== id));
  }

  function focusWindow(id: string) {
    setWindows((prev) => {
      const target = prev.find((w) => w.id === id);
      if (!target || target.z === nextZ - 1) return prev;
      return prev.map((w) => (w.id === id ? { ...w, z: nextZ } : w));
    });
    setNextZ((z) => z + 1);
  }

  function moveWindow(id: string, x: number, y: number) {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, x, y } : w)));
  }

  return (
    <DesktopContext.Provider value={{ openWindow }}>
      <div className="desktop-bg relative h-full w-full overflow-hidden">
        {/* Barra de menú */}
        <header className="bg-chrome relative z-40 flex h-14 items-center gap-2 border-b-2 border-[#0a1f1c] px-4">
          <WindowsImgLogo size={26} />
          <span className="font-pixel text-base font-bold text-[#0a1f1c]">
            PIRLO
          </span>
        </header>

        {/* Íconos de escritorio */}
        <div className="absolute top-20 left-3 z-10 flex flex-col gap-4">
          {ICONS.map((item) => (
            <DesktopIcon
              key={item.kind}
              label={item.label}
              Icon={item.Icon}
              onOpen={() => openFixed(item.kind)}
            />
          ))}
        </div>

        {/* Papelera decorativa */}
        <div className="absolute bottom-10 left-3 z-10">
          <DesktopIcon label="Papelera" Icon={TrashImgIcon} onOpen={() => {}} />
        </div>

        {/* Ventanas abiertas */}
        {windows.map((w) => (
          <Window
            key={w.id}
            title={w.title}
            width={w.width}
            x={w.x}
            y={w.y}
            z={w.z}
            onClose={() => closeWindow(w.id)}
            onFocus={() => focusWindow(w.id)}
            onMove={(x, y) => moveWindow(w.id, x, y)}
          >
            {w.content}
          </Window>
        ))}
      </div>
    </DesktopContext.Provider>
  );
}

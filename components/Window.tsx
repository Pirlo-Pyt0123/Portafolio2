"use client";

import { useRef } from "react";
import { FiX } from "react-icons/fi";

export default function Window({
  title,
  x,
  y,
  z,
  width = 420,
  onClose,
  onFocus,
  onMove,
  children,
}: {
  title: string;
  x: number;
  y: number;
  z: number;
  width?: number;
  onClose: () => void;
  onFocus: () => void;
  onMove: (x: number, y: number) => void;
  children: React.ReactNode;
}) {
  const dragRef = useRef<{
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  } | null>(null);

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if ((e.target as HTMLElement).closest("button")) return;
    onFocus();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { startX: e.clientX, startY: e.clientY, originX: x, originY: y };
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    onMove(dragRef.current.originX + dx, dragRef.current.originY + dy);
  }

  function handlePointerUp(e: React.PointerEvent<HTMLDivElement>) {
    dragRef.current = null;
    e.currentTarget.releasePointerCapture(e.pointerId);
  }

  return (
    <div
      className="window-chrome absolute flex max-h-[75vh] w-[calc(100vw-24px)] flex-col sm:max-h-[80vh]"
      style={{ left: x, top: y, width, maxWidth: "calc(100vw - 24px)", zIndex: z }}
      onPointerDownCapture={onFocus}
    >
      <div
        className="win95-titlebar flex h-7 shrink-0 touch-none items-center justify-between gap-2 px-1.5 select-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      >
        <span className="font-pixel truncate text-[11px] font-bold text-white">
          {title}
        </span>
        <button
          type="button"
          aria-label="Cerrar"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className="win95-raised flex h-4 w-4 shrink-0 items-center justify-center text-black"
        >
          <FiX size={10} />
        </button>
      </div>
      <div className="overflow-y-auto p-5 font-mono text-sm text-black">
        {children}
      </div>
    </div>
  );
}

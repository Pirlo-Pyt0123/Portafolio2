"use client";

import { useEffect, useState, type ReactNode } from "react";
import { FiArrowLeft, FiBatteryCharging } from "react-icons/fi";
import { DesktopContext } from "./DesktopContext";
import { FIXED_WINDOWS, ICONS } from "./apps";

type Screen = {
  id: string;
  title: string;
  content: ReactNode;
};

function useClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    function update() {
      setTime(
        new Date().toLocaleTimeString("es-BO", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      );
    }
    update();
    const id = setInterval(update, 1000 * 15);
    return () => clearInterval(id);
  }, []);

  return time;
}

export default function PhoneShell() {
  const [screens, setScreens] = useState<Screen[]>([]);
  const time = useClock();
  const current = screens[screens.length - 1] ?? null;

  function openWindow(id: string, title: string, content: ReactNode) {
    setScreens((prev) => [...prev, { id, title, content }]);
  }

  function goBack() {
    setScreens((prev) => prev.slice(0, -1));
  }

  return (
    <DesktopContext.Provider value={{ openWindow }}>
      <div className="flex h-full w-full items-stretch justify-center bg-[#0d2b26] p-3">
        {/* Cuerpo del teléfono */}
        <div className="flex w-full max-w-sm flex-col rounded-[28px] border-4 border-[#0a3a33] bg-gradient-to-b from-[#5eead4]/30 to-[#0d2b26]/60 p-3 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
          {/* Rejilla del parlante */}
          <div className="mb-3 flex shrink-0 justify-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className="h-1 w-5 rounded-full bg-[#0a3a33]/60" />
            ))}
          </div>

          {/* Pantalla */}
          <div className="win95-sunken flex min-h-0 flex-1 flex-col overflow-hidden rounded-sm">
            {/* Barra de estado, estilo LCD */}
            <div className="flex shrink-0 items-center justify-between bg-[#0a1f1c] px-2 py-1 text-[9px] text-[#5eead4]">
              <span className="font-pixel">●●●○</span>
              <span className="font-pixel">{time ?? "--:--"}</span>
              <FiBatteryCharging size={12} />
            </div>

            {/* Encabezado: PIRLO o la app actual, con Atrás */}
            <div className="win95-titlebar flex shrink-0 items-center gap-2 px-2 py-1.5">
              {current && (
                <button
                  type="button"
                  onClick={goBack}
                  aria-label="Atrás"
                  className="text-white"
                >
                  <FiArrowLeft size={14} />
                </button>
              )}
              <span className="font-pixel truncate text-[10px] font-bold text-white">
                {current ? current.title : "PIRLO"}
              </span>
            </div>

            {/* Contenido: grid de apps o pantalla activa */}
            <div className="min-h-0 flex-1 overflow-y-auto bg-[#c0c0c0] p-4 font-mono text-sm text-black">
              {current ? (
                current.content
              ) : (
                <div className="grid grid-cols-3 gap-x-3 gap-y-5">
                  {ICONS.map((item) => (
                    <button
                      key={item.kind}
                      type="button"
                      onClick={() => {
                        const w = FIXED_WINDOWS[item.kind];
                        openWindow(item.kind, w.title, <w.Content />);
                      }}
                      className="flex flex-col items-center gap-1.5"
                    >
                      <span className="win95-raised flex h-14 w-14 items-center justify-center text-black">
                        <item.Icon size={26} />
                      </span>
                      <span className="font-pixel text-center text-[9px] leading-tight text-[#0a1f1c]">
                        {item.label}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </DesktopContext.Provider>
  );
}

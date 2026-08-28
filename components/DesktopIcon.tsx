"use client";

export default function DesktopIcon({
  label,
  Icon,
  onOpen,
}: {
  label: string;
  Icon: React.ComponentType<{ size?: number }>;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onDoubleClick={onOpen}
      onClick={onOpen}
      className="icon-select flex w-28 flex-col items-center gap-2 rounded p-2 text-center"
    >
      <span className="win95-raised flex h-16 w-16 items-center justify-center text-black">
        <Icon size={30} />
      </span>
      <span className="font-pixel text-xs leading-tight text-foreground [text-shadow:1px_1px_0_rgba(0,0,0,0.6)]">
        {label}
      </span>
    </button>
  );
}

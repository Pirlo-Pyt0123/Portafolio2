"use client";

export default function FileIcon({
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
      onClick={onOpen}
      className="flex w-24 flex-col items-center gap-1.5 rounded p-2 text-center transition-colors hover:bg-[#0a1f1c]/10"
    >
      <span className="win95-raised flex h-12 w-12 items-center justify-center text-black">
        <Icon size={22} />
      </span>
      <span className="font-pixel w-full text-[9px] leading-tight break-words text-[#0a1f1c]">
        {label}
      </span>
    </button>
  );
}

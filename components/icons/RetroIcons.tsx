export function WindowsLogo({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden>
      <rect x="1" y="1" width="8" height="8" fill="#F25022" />
      <rect x="11" y="1" width="8" height="8" fill="#7FBA00" />
      <rect x="1" y="11" width="8" height="8" fill="#00A4EF" />
      <rect x="11" y="11" width="8" height="8" fill="#FFB900" />
    </svg>
  );
}

export function MonitorIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <defs>
        <linearGradient id="monBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#eef2f6" />
          <stop offset="100%" stopColor="#98a5b3" />
        </linearGradient>
        <linearGradient id="monScreen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4c86c7" />
          <stop offset="100%" stopColor="#0c2745" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="20" height="15" rx="2" fill="url(#monBody)" stroke="#5a6b7a" strokeWidth="0.6" />
      <rect x="4" y="4" width="16" height="11" rx="1" fill="url(#monScreen)" />
      <path d="M4 4 L14 4 L4 12 Z" fill="#ffffff" opacity="0.18" />
      <rect x="9" y="17" width="6" height="2.5" fill="#98a5b3" />
      <rect x="6" y="19.4" width="12" height="1.8" rx="0.9" fill="#8a97a6" />
    </svg>
  );
}

export function FolderIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <defs>
        <linearGradient id="folderGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe680" />
          <stop offset="100%" stopColor="#f5a623" />
        </linearGradient>
      </defs>
      <path
        d="M2 6a1.5 1.5 0 0 1 1.5-1.5h5l2 2h10A1.5 1.5 0 0 1 22 8v10.5A1.5 1.5 0 0 1 20.5 20h-17A1.5 1.5 0 0 1 2 18.5Z"
        fill="url(#folderGrad)"
        stroke="#c97e0e"
        strokeWidth="0.6"
      />
      <path d="M3 8h18v1.6H3Z" fill="#ffffff" opacity="0.35" />
    </svg>
  );
}

export function BrowserIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <path d="M12 2a10 10 0 0 1 8.66 5H12Z" fill="#EA4335" />
      <path d="M20.66 7a10 10 0 0 1 0 10L15.5 12Z" fill="#FBBC05" />
      <path d="M20.66 17a10 10 0 0 1-17.32 0H12Z" fill="#34A853" />
      <path d="M3.34 17a10 10 0 0 1 0-10L8.5 12Z" fill="#4285F4" />
      <circle cx="12" cy="12" r="4.2" fill="#fff" />
      <circle cx="12" cy="12" r="3.1" fill="#4285F4" />
      <ellipse cx="9" cy="8.2" rx="4.5" ry="2" fill="#ffffff" opacity="0.3" />
    </svg>
  );
}

export function EnvelopeIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <defs>
        <linearGradient id="envGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#dfe6ee" />
        </linearGradient>
      </defs>
      <rect x="2" y="5" width="20" height="14" rx="1.5" fill="url(#envGrad)" stroke="#7a8896" strokeWidth="0.6" />
      <path d="M2.5 6l9.5 7.2L21.5 6" fill="none" stroke="#4a90d9" strokeWidth="1.3" />
      <path d="M3 6h18v2H3Z" fill="#ffffff" opacity="0.4" />
    </svg>
  );
}

export function DocumentIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <defs>
        <linearGradient id="docGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#dbe4ee" />
        </linearGradient>
      </defs>
      <path
        d="M6 2h8l5 5v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Z"
        fill="url(#docGrad)"
        stroke="#7a8896"
        strokeWidth="0.6"
      />
      <path d="M14 2v5h5Z" fill="#aebccb" />
      <rect x="7" y="11" width="9" height="1.2" fill="#8a97a6" />
      <rect x="7" y="14" width="9" height="1.2" fill="#8a97a6" />
      <rect x="7" y="17" width="6" height="1.2" fill="#8a97a6" />
    </svg>
  );
}

export function TrashIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <defs>
        <linearGradient id="binGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#eef2f6" />
          <stop offset="100%" stopColor="#98a9b8" />
        </linearGradient>
      </defs>
      <path
        d="M6 8h12l-1.2 12.5a1.5 1.5 0 0 1-1.5 1.5H8.7a1.5 1.5 0 0 1-1.5-1.5Z"
        fill="url(#binGrad)"
        stroke="#5a6b7a"
        strokeWidth="0.6"
      />
      <rect x="4" y="5.5" width="16" height="2.2" rx="1" fill="#7c8b9a" />
      <rect x="9" y="3" width="6" height="2" rx="0.6" fill="#7c8b9a" />
      <path d="M9.5 10.5v8M12 10.5v8M14.5 10.5v8" stroke="#4a90d9" strokeWidth="1" opacity="0.7" />
    </svg>
  );
}

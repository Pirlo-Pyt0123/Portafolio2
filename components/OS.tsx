"use client";

import Desktop from "./Desktop";
import PhoneShell from "./PhoneShell";
import { useIsMobile } from "./useIsMobile";

export default function OS() {
  const isMobile = useIsMobile();

  if (isMobile === null) return null;

  return isMobile ? <PhoneShell /> : <Desktop />;
}

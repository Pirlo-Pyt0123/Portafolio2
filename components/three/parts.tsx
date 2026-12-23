import type { ThreeElements } from "@react-three/fiber";
import { useMemo } from "react";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export const PLASTIC = "#c8cec4";
export const PLASTIC_SHADE = "#a2aca2";
export const DARK = "#23221e";

/** Caja de plástico con bordes redondeados. */
export function Box({
  size,
  radius = 0.05,
  color = PLASTIC,
  roughness = 0.55,
  metalness = 0.02,
  children,
  ...props
}: Omit<ThreeElements["mesh"], "geometry"> & {
  size: [number, number, number];
  radius?: number;
  color?: string;
  roughness?: number;
  metalness?: number;
}) {
  const [w, h, d] = size;
  const geometry = useMemo(
    () => new RoundedBoxGeometry(w, h, d, 3, radius),
    [w, h, d, radius],
  );
  return (
    <mesh geometry={geometry} {...props}>
      <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} />
      {children}
    </mesh>
  );
}

/** ¿El clic venía de un botón o enlace de la página, por encima del 3D? */
export function fromPageControl(event: Event) {
  return !!(event.target as Element | null)?.closest?.("a, button");
}

export function setCursor(pointer: boolean) {
  document.body.style.cursor = pointer ? "pointer" : "";
}

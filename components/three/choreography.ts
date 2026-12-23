// Dónde está la computadora en cada paso del scroll.
// x, y son fracciones del área visible; rx, ry en radianes; s es la escala.
import { projects } from "@/data/projects";

export type Pose = { x: number; y: number; rx: number; ry: number; s: number };

const TAU = Math.PI * 2;

/** Centro de la pantalla en coordenadas de la computadora. */
export const SCREEN = { w: 2.72, h: 2.05, y: 1.04, z: 0.8 };

/** Desplazamiento que centra el conjunto (monitor + teclado + mouse). */
export const CENTER: [number, number, number] = [-0.22, 0.05, -0.55];

// Pantallas anchas: la computadora se hace a un lado para dejar el texto.
export const WIDE: Pose[] = [
  { x: 0.245, y: -0.04, rx: 0.2, ry: -0.42, s: 0.92 },
  // Vuelta completa entre "inicio" y "sobre mí".
  { x: -0.225, y: -0.01, rx: 0.16, ry: TAU + 0.5, s: 0.96 },
  ...projects.map((_, i) => ({
    x: i % 2 === 0 ? 0.21 : -0.21,
    y: -0.025,
    rx: 0.19,
    ry: TAU + (i % 2 === 0 ? -0.28 : 0.28),
    s: 1.02,
  })),
  { x: 0, y: -0.075, rx: 0.13, ry: TAU, s: 0.7 },
];

// Pantallas altas (móvil): arriba la computadora, abajo el texto.
export const TALL: Pose[] = WIDE.map((pose, i) => ({
  ...pose,
  x: 0,
  // En el inicio va más abajo y pequeña: arriba se asoma la imagen de fondo.
  y: i === 0 ? -0.022 : i === WIDE.length - 1 ? 0.15 : 0.14,
  s: i === 0 ? 0.68 : pose.s,
}));

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Group, MeshBasicMaterial } from "three";
import { PHOSPHOR, story } from "../story/store";
import { Box, PLASTIC, PLASTIC_SHADE, fromPageControl, setCursor } from "./parts";
import { canvasTexture } from "./textures";

type Key = { id: string; label: string; x: number; z: number; w: number };

const UNIT = 0.285;
const LABELS: Record<string, string> = { BACKSPACE: "←", ENTER: "ENTER", ESC: "ESC", SPACE: "" };

const row = (chars: string) => chars.split("").map((c) => [c, 1] as const);
const ROWS = [
  [...row("1234567890"), ["BACKSPACE", 1.5] as const],
  row("QWERTYUIOP"),
  [...row("ASDFGHJKLÑ"), ["ENTER", 1.5] as const],
  row("ZXCVBNM,.-"),
  [["ESC", 1.5] as const, ["SPACE", 6] as const],
];
const SHIFT = [0, -0.12, 0.08, 0.02, -0.1];

const KEYS: Key[] = ROWS.flatMap((keys, r) => {
  let x = (-keys.reduce((sum, [, w]) => sum + w, 0) * UNIT) / 2 + SHIFT[r];
  return keys.map(([id, w]) => {
    const key = { id, label: LABELS[id] ?? id, x: x + (w * UNIT) / 2, z: -0.45 + r * 0.225, w };
    x += w * UNIT;
    return key;
  });
});

export default function Keyboard({ font, onKey }: { font: string; onKey: (id: string) => void }) {
  const keys = useRef<(Group | null)[]>([]);
  const glows = useRef<(MeshBasicMaterial | null)[]>([]);

  const labels = useMemo(
    () =>
      KEYS.map((key) =>
        key.label
          ? canvasTexture(Math.round(96 * key.w), 96, (ctx) => {
              ctx.font = `${key.label.length > 1 ? 46 : 74}px ${font}`;
              ctx.textAlign = "center";
              ctx.textBaseline = "middle";
              ctx.fillStyle = "#2b2921";
              ctx.fillText(key.label, ctx.canvas.width / 2, 52);
            })
          : null,
      ),
    [font],
  );

  useFrame(() => {
    const now = performance.now();
    KEYS.forEach((key, i) => {
      const group = keys.current[i];
      const glow = glows.current[i];
      if (!group || !glow) return;
      const age = now - (story.pressed.get(key.id) ?? -1e9);
      group.position.y = age < 180 ? -0.05 * Math.sin((age / 180) * Math.PI) : 0;
      glow.opacity = Math.max(0, 1 - age / 500) * 0.8;
      // Apagado no se dibuja: son decenas de planos invisibles menos por cuadro.
      glow.visible = glow.opacity > 0;
    });
  });

  return (
    <group position={[0, -1.34, 2.36]} rotation={[0.08, 0, 0]}>
      <Box size={[3.5, 0.14, 1.28]} radius={0.06} position={[0, -0.04, 0]} />
      {KEYS.map((key, i) => {
        const special = key.id.length > 1 && key.id !== "SPACE";
        const width = key.w * UNIT - 0.035;
        return (
          <group key={key.id} position={[key.x, 0, key.z]}>
            <group ref={(g) => void (keys.current[i] = g)}>
              <Box
                size={[width, 0.1, 0.19]}
                radius={0.025}
                color={key.id === "ESC" ? "#139f66" : special ? PLASTIC_SHADE : "#e4eae1"}
                position={[0, 0.07, 0]}
                onClick={(e) => {
                  if (fromPageControl(e.nativeEvent)) return;
                  e.stopPropagation();
                  onKey(key.id);
                }}
                onPointerOver={(e) => {
                  e.stopPropagation();
                  setCursor(true);
                }}
                onPointerOut={() => setCursor(false)}
              />
              {labels[i] && (
                <mesh position={[0, 0.1215, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                  <planeGeometry args={[0.17 * key.w, 0.17]} />
                  <meshBasicMaterial map={labels[i]} transparent depthWrite={false} />
                </mesh>
              )}
            </group>
            <mesh position={[0, 0.032, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[width + 0.03, 0.22]} />
              <meshBasicMaterial
                ref={(m) => void (glows.current[i] = m)}
                color={PHOSPHOR}
                transparent
                opacity={0}
                depthWrite={false}
              />
            </mesh>
          </group>
        );
      })}
      {/* Franja de color */}
      <Box size={[0.6, 0.02, 0.05]} radius={0.008} color={PLASTIC} position={[-1.35, 0.04, -0.59]} />
    </group>
  );
}

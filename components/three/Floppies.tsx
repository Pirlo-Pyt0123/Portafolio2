import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { Euler, MathUtils, Quaternion, Vector3, type Group } from "three";
import { projects } from "@/data/projects";
import { STEPS, currentStepIndex, story } from "../story/store";
import { Box, DARK } from "./parts";
import { canvasTexture } from "./textures";

// Dónde flota cada disquete mientras no está en la disquetera.
const HOME: [number, number, number][] = [
  [-1.9, 2.25, -0.6],
  [2.15, 2.05, -0.4],
  [2.3, 0.3, 0.4],
  [-2.3, 2.15, -0.5],
  [-2.7, -0.7, 0.2],
  [2.2, 2.9, -1],
];
const FRONT = new Vector3(0.9, -0.98, 2.15);
const INSIDE = new Vector3(0.9, -0.98, 0.98);
const FLAT = new Quaternion().setFromEuler(new Euler(-Math.PI / 2, 0, 0));

const home = new Vector3();
const free = new Quaternion();
const euler = new Euler();

export default function Floppies({ font }: { font: string }) {
  const groups = useRef<(Group | null)[]>([]);
  const progress = useRef(projects.map(() => 0));
  const narrow = useThree((s) => s.size.width / s.size.height < 0.95);

  const labels = useMemo(
    () =>
      projects.map((p) =>
        canvasTexture(320, 208, (ctx) => {
          ctx.fillStyle = "#f6f1e2";
          ctx.fillRect(0, 0, 320, 208);
          ctx.fillStyle = p.accent;
          ctx.fillRect(0, 0, 320, 46);
          ctx.fillStyle = "#1d1c16";
          ctx.font = `700 34px ${font}`;
          ctx.fillText(p.title, 18, 100, 284);
          ctx.fillRect(18, 120, 284, 3);
          ctx.font = `28px ${font}`;
          ctx.fillText(p.year, 18, 168);
        }),
      ),
    [font],
  );

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime;
    const active = STEPS[currentStepIndex()].project;
    const values = progress.current;
    // El siguiente espera a que el anterior haya salido.
    const slotFree = values.every((v, i) => i === active || v < 0.55);

    projects.forEach((_, i) => {
      const group = groups.current[i];
      if (!group) return;
      const target = i === active && slotFree ? 1 : 0;
      const step = Math.min(delta, 0.05) * 1.5;
      values[i] = story.reduced
        ? target
        : MathUtils.clamp(values[i] + Math.sign(target - values[i]) * step, 0, 1);
      if (Math.abs(target - values[i]) < step) values[i] = target;

      const [x, y, z] = HOME[i % HOME.length];
      const bob = story.reduced ? 0 : Math.sin(t * 0.9 + i * 2.1) * 0.13;
      home.set(x * (narrow ? 0.72 : 1), y + bob, z);
      const sway = story.reduced ? 0 : t;
      free.setFromEuler(
        euler.set(
          Math.sin(sway * 0.5 + i) * 0.3,
          Math.sin(sway * 0.35 + i * 2) * 0.7,
          Math.sin(sway * 0.4 + i * 3) * 0.25,
        ),
      );

      const p = values[i];
      group.visible = i < HOME.length || p > 0;
      const approach = MathUtils.smoothstep(Math.min(1, p / 0.68), 0, 1);
      group.position.lerpVectors(home, FRONT, approach);
      // Arco para no atravesar la computadora al acercarse.
      group.position.z += Math.sin(approach * Math.PI) * 0.9;
      if (p > 0.68) group.position.lerp(INSIDE, MathUtils.smoothstep((p - 0.68) / 0.32, 0, 1));
      group.quaternion.slerpQuaternions(free, FLAT, approach);
    });
  });

  return (
    <>
      {projects.map((p, i) => (
        <group key={p.title} ref={(g) => void (groups.current[i] = g)}>
          <Box size={[0.92, 0.92, 0.07]} radius={0.025} color={p.accent} roughness={0.4} />
          <Box size={[0.48, 0.3, 0.082]} radius={0.012} color="#c9ccd1" metalness={0.85} roughness={0.3} position={[0, 0.3, 0]} />
          <Box size={[0.1, 0.2, 0.086]} radius={0.01} color={DARK} position={[0.1, 0.3, 0]} />
          <mesh position={[0, -0.16, 0.037]}>
            <planeGeometry args={[0.74, 0.48]} />
            <meshStandardMaterial map={labels[i]} roughness={0.8} />
          </mesh>
        </group>
      ))}
    </>
  );
}

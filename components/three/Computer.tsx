import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import {
  CatmullRomCurve3,
  ExtrudeGeometry,
  Path,
  Shape,
  TubeGeometry,
  Vector3,
  type MeshBasicMaterial,
} from "three";
import { PHOSPHOR, STEPS, currentStepIndex } from "../story/store";
import Cables from "./Cables";
import { SCREEN } from "./choreography";
import Keyboard from "./Keyboard";
import { Box, DARK, PLASTIC, PLASTIC_SHADE } from "./parts";
import Screen from "./Screen";
import { canvasTexture } from "./textures";

export type Fonts = { screen: string; label: string };

function roundedRect<T extends Path>(path: T, w: number, h: number, r: number, cy = 0): T {
  const x = -w / 2;
  const y = cy - h / 2;
  path.moveTo(x + r, y);
  path.lineTo(x + w - r, y);
  path.quadraticCurveTo(x + w, y, x + w, y + r);
  path.lineTo(x + w, y + h - r);
  path.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  path.lineTo(x + r, y + h);
  path.quadraticCurveTo(x, y + h, x, y + h - r);
  path.lineTo(x, y + r);
  path.quadraticCurveTo(x, y, x + r, y);
  return path;
}

/** Marco frontal del monitor, con el hueco de la pantalla. */
function bezelGeometry() {
  const shape = roundedRect(new Shape(), 3.12, 2.72, 0.2);
  // El hueco va un poco más arriba: queda "barbilla" para el logo.
  shape.holes.push(roundedRect(new Path(), SCREEN.w - 0.04, SCREEN.h - 0.04, 0.14, 0.14));
  return new ExtrudeGeometry(shape, {
    depth: 0.17,
    bevelThickness: 0.05,
    bevelSize: 0.05,
    bevelSegments: 4,
    curveSegments: 12,
  });
}

const cable = () =>
  new TubeGeometry(
    new CatmullRomCurve3(
      [
        [2.28, -1.36, 2.05],
        [2.42, -1.4, 1.35],
        [2.25, -1.4, 0.25],
        [1.95, -1.25, -0.75],
        [1.5, -1.1, -1.2],
      ].map(([x, y, z]) => new Vector3(x, y, z)),
    ),
    60,
    0.028,
    8,
  );

export default function Computer({
  fonts,
  onKey,
}: {
  fonts: Fonts;
  onKey: (id: string) => void;
}) {
  const bezel = useMemo(() => bezelGeometry(), []);
  const mouseCable = useMemo(() => cable(), []);
  const badge = useMemo(
    () =>
      canvasTexture(256, 72, (ctx) => {
        ctx.font = `700 46px ${fonts.label}`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#3d4a42";
        ctx.fillText("N A V I", 128, 38);
      }),
    [fonts.label],
  );
  const shadow = useMemo(
    () =>
      canvasTexture(256, 256, (ctx) => {
        const g = ctx.createRadialGradient(128, 128, 10, 128, 128, 128);
        g.addColorStop(0, "rgba(0,0,0,0.6)");
        g.addColorStop(0.55, "rgba(0,0,0,0.3)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 256, 256);
      }),
    [],
  );

  const drive = useRef<MeshBasicMaterial>(null);

  useFrame(({ clock }) => {
    // La luz de la disquetera parpadea mientras hay un proyecto cargado.
    const reading =
      STEPS[currentStepIndex()].scene === "project" && Math.sin(clock.elapsedTime * 22) > -0.2;
    drive.current?.color.set(reading ? "#1fe394" : "#0f3b2a");
  });

  return (
    <group>
      {/* Sombra de apoyo */}
      <mesh position={[0.2, -1.47, 0.7]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[6.4, 5.2]} />
        <meshBasicMaterial map={shadow} transparent depthWrite={false} />
      </mesh>

      {/* Gabinete horizontal */}
      <Box size={[3.7, 0.75, 2.5]} radius={0.09} position={[0, -1.05, 0]} />
      <Box size={[3.6, 0.025, 0.02]} radius={0.006} color={PLASTIC_SHADE} position={[0, -0.83, 1.25]} />
      {/* Rejillas */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Box
          key={i}
          size={[0.05, 0.28, 0.03]}
          radius={0.012}
          color="#6f7d72"
          position={[-0.72 + i * 0.13, -1.1, 1.245]}
        />
      ))}
      {/* Disquetera */}
      <Box size={[1.22, 0.26, 0.04]} radius={0.015} color={PLASTIC_SHADE} position={[0.9, -0.98, 1.245]} />
      <Box size={[1.02, 0.085, 0.04]} radius={0.015} color={DARK} position={[0.9, -0.98, 1.256]} />
      <Box size={[0.16, 0.07, 0.07]} radius={0.015} color={PLASTIC_SHADE} position={[1.36, -1.2, 1.25]} />
      <mesh position={[0.45, -1.2, 1.27]}>
        <boxGeometry args={[0.11, 0.045, 0.02]} />
        <meshBasicMaterial ref={drive} toneMapped={false} />
      </mesh>
      {/* Botón de encendido y su LED */}
      <Box size={[0.24, 0.24, 0.08]} radius={0.035} color={PLASTIC_SHADE} position={[-1.45, -1.08, 1.26]} />
      <mesh position={[-1.17, -1.08, 1.262]}>
        <circleGeometry args={[0.035, 16]} />
        <meshBasicMaterial color={PHOSPHOR} toneMapped={false} />
      </mesh>

      {/* Cuello */}
      <mesh position={[0, -0.6, 0.1]}>
        <cylinderGeometry args={[0.62, 0.78, 0.18, 32]} />
        <meshStandardMaterial color={PLASTIC_SHADE} roughness={0.6} />
      </mesh>

      {/* Monitor */}
      <group>
        <mesh geometry={bezel} position={[0, 0.9, 0.73]}>
          <meshStandardMaterial color={PLASTIC} roughness={0.5} />
        </mesh>
        <Box size={[3.14, 2.74, 1]} radius={0.16} position={[0, 0.9, 0.2]} />
        <Box size={[2.6, 2.2, 0.62]} radius={0.22} color={PLASTIC_SHADE} position={[0, 0.86, -0.5]} />
        <Box size={[1.8, 1.5, 0.45]} radius={0.2} position={[0, 0.82, -0.9]} />
        {/* Ventilación superior y conectores, visibles al dar la vuelta */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <Box
            key={i}
            size={[1.9, 0.03, 0.05]}
            radius={0.01}
            color="#6f7d72"
            position={[0, 2.26, -0.2 + i * 0.1]}
          />
        ))}
        {[-0.45, 0, 0.45].map((x) => (
          <Box key={x} size={[0.3, 0.14, 0.05]} radius={0.02} color={DARK} position={[x, 0.45, -1.13]} />
        ))}
        {/* Logo y perillas */}
        <mesh position={[0, -0.24, 0.956]}>
          <planeGeometry args={[0.72, 0.2]} />
          <meshBasicMaterial map={badge} transparent depthWrite={false} />
        </mesh>
        {[1.02, 1.28].map((x) => (
          <mesh key={x} position={[x, -0.24, 0.95]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.07, 0.07, 0.08, 20]} />
            <meshStandardMaterial color={PLASTIC_SHADE} roughness={0.5} />
          </mesh>
        ))}

        <Screen font={fonts.screen} />
      </group>
      <pointLight color={PHOSPHOR} position={[0, 0.7, 1.8]} intensity={1.6} distance={4} />

      <Keyboard font={fonts.screen} onKey={onKey} />
      <Cables />

      {/* Mouse */}
      <group position={[2.28, -1.33, 2.36]} rotation={[0, -0.12, 0]}>
        <Box size={[0.44, 0.19, 0.66]} radius={0.09} />
        <Box size={[0.012, 0.02, 0.26]} radius={0.004} color={DARK} position={[0, 0.095, -0.18]} />
        <Box size={[0.36, 0.02, 0.012]} radius={0.004} color={DARK} position={[0, 0.095, -0.04]} />
      </group>
      <mesh geometry={mouseCable}>
        <meshStandardMaterial color={PLASTIC_SHADE} roughness={0.6} />
      </mesh>
    </group>
  );
}

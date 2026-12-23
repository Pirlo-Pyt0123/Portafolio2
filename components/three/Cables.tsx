import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { CatmullRomCurve3, TubeGeometry, Vector3, type Mesh } from "three";
import { PHOSPHOR, story } from "../story/store";

// El cuarto de Lain: cables por todas partes. Salen de la parte de atrás del
// gabinete y se van fuera de la vista.
const CABLES: { color: string; radius: number; speed: number; points: number[][] }[] = [
  {
    color: "#12372c",
    radius: 0.05,
    speed: 0.11,
    points: [[-1.4, -1.15, -1.2], [-2.1, -2.6, -1.3], [-2.9, -3.3, -0.3], [-4, -4.6, -0.8], [-6.5, -5.6, -2], [-12, -7, -3]],
  },
  {
    color: "#139f66",
    radius: 0.03,
    speed: 0.16,
    points: [[-0.8, -1.2, -1.2], [-1.3, -2.4, -1.1], [-2.6, -2.5, 0.2], [-2.9, -4.2, 0], [-3.5, -7, -1], [-4, -11, -1]],
  },
  {
    color: "#0a1311",
    radius: 0.065,
    speed: 0.08,
    points: [[0.2, -1.1, -1.2], [0.5, -2.2, -1.8], [-0.4, -3.1, -1], [0.3, -4.8, -1.4], [-0.5, -7.5, -2], [0, -12, -2]],
  },
  {
    color: "#10605e",
    radius: 0.035,
    speed: 0.13,
    points: [[1.2, -1.2, -1.2], [2.6, -2, -1.5], [2.3, -2.9, -0.4], [3.9, -3.6, -1], [4.5, -7, -1.5], [5, -11, -2]],
  },
  {
    color: "#0d211c",
    radius: 0.045,
    speed: 0.1,
    points: [[1.6, -0.9, -1.2], [2.8, -0.8, -1.8], [3.4, -1.9, -1.4], [5, -1.4, -2.2], [8, -2.6, -3], [15, -3, -3]],
  },
];

export default function Cables() {
  const cables = useMemo(
    () =>
      CABLES.map((cable) => {
        const curve = new CatmullRomCurve3(cable.points.map(([x, y, z]) => new Vector3(x, y, z)));
        return { ...cable, curve, geometry: new TubeGeometry(curve, 160, cable.radius, 8) };
      }),
    [],
  );
  const pulses = useRef<(Mesh | null)[]>([]);

  // Pulsos de datos viajando por el Wired.
  useFrame(({ clock }) => {
    cables.forEach((cable, i) => {
      const pulse = pulses.current[i];
      if (!pulse) return;
      pulse.visible = !story.reduced;
      cable.curve.getPointAt((clock.elapsedTime * cable.speed + i * 0.23) % 1, pulse.position);
    });
  });

  return (
    <group>
      {cables.map((cable, i) => (
        <group key={i}>
          <mesh geometry={cable.geometry}>
            <meshStandardMaterial color={cable.color} roughness={0.45} />
          </mesh>
          <mesh ref={(m) => void (pulses.current[i] = m)}>
            <sphereGeometry args={[cable.radius * 1.35, 12, 12]} />
            <meshBasicMaterial color={PHOSPHOR} toneMapped={false} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

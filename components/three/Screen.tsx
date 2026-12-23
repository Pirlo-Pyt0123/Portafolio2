import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { PlaneGeometry, type MeshBasicMaterial } from "three";
import { projects } from "@/data/projects";
import { PHOSPHOR, STEPS, currentStepIndex, story } from "../story/store";
import { SCREEN } from "./choreography";
import { SCREEN_H, SCREEN_W, drawScreen } from "./screenArt";
import { canvasTexture } from "./textures";

/** Plano ligeramente abombado, como el vidrio de un tubo. */
function curvedPlane() {
  const geometry = new PlaneGeometry(SCREEN.w, SCREEN.h, 32, 24);
  const position = geometry.attributes.position;
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i) / (SCREEN.w / 2);
    const y = position.getY(i) / (SCREEN.h / 2);
    position.setZ(i, 0.07 * (1 - x * x) + 0.05 * (1 - y * y));
  }
  geometry.computeVertexNormals();
  return geometry;
}

export default function Screen({ font }: { font: string }) {
  const geometry = useMemo(() => curvedPlane(), []);
  const texture = useMemo(() => canvasTexture(SCREEN_W, SCREEN_H, () => {}), []);
  const material = useRef<MeshBasicMaterial>(null);
  const scene = useRef({ id: "", since: 0, drawnAt: 0 });
  const images = useRef<(HTMLImageElement | null)[]>([]);
  const lain = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    projects.forEach((p, i) => {
      if (!p.image) return;
      const image = new Image();
      image.onload = () => (images.current[i] = image);
      image.src = p.image;
    });
  }, []);

  useFrame(({ clock }) => {
    const map = material.current?.map;
    if (!map) return;

    const time = clock.elapsedTime;
    const step = STEPS[currentStepIndex()];
    // El arranque de la pantalla vuelve a empezar cuando la intro se quita.
    const id = document.documentElement.dataset.intro === "on" ? "intro" : step.id;
    if (scene.current.id !== id) {
      scene.current.id = id;
      scene.current.since = time;
    }
    // La pantalla se redibuja a 24 fps mientras hay animación; después, más
    // despacio, porque subir la imagen a la tarjeta gráfica cuesta.
    const settled = time - scene.current.since > 4;
    if (time - scene.current.drawnAt < 1 / (settled ? 8 : 24)) return;
    scene.current.drawnAt = time;

    // El retrato solo se descarga si alguien escribe "lain".
    const showLain = performance.now() < story.lainUntil;
    if (showLain && !lain.current) {
      lain.current = new Image();
      lain.current.src = "/lain.webp";
    }

    const canvas = map.image as HTMLCanvasElement;
    drawScreen(canvas.getContext("2d")!, {
      scene: step.scene,
      project: step.project,
      elapsed: time - scene.current.since,
      time,
      color: PHOSPHOR,
      typed: story.typed,
      message: story.message,
      still: story.reduced,
      font,
      image: images.current[step.project] ?? null,
      lain: showLain && lain.current?.complete ? lain.current : null,
    });
    map.needsUpdate = true;
  });

  return (
    <group position={[0, SCREEN.y, SCREEN.z]}>
      <mesh geometry={geometry}>
        <meshBasicMaterial ref={material} map={texture} toneMapped={false} />
      </mesh>
    </group>
  );
}

"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { MathUtils, PMREMGenerator, type Group } from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { STEPS, story } from "../story/store";
import { CENTER, TALL, WIDE } from "./choreography";
import Computer, { type Fonts } from "./Computer";
import Floppies from "./Floppies";

/** Reflejos suaves generados en el momento, sin descargar ningún HDR. */
function Environment() {
  const get = useThree((s) => s.get);
  useEffect(() => {
    const { gl, scene } = get();
    const pmrem = new PMREMGenerator(gl);
    const target = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = target.texture;
    scene.environmentIntensity = 0.32;
    return () => {
      scene.environment = null;
      target.dispose();
      pmrem.dispose();
    };
  }, [get]);
  return null;
}

/** Mueve la computadora según el scroll. */
function Rig({ children }: { children: React.ReactNode }) {
  const group = useRef<Group>(null);
  // Arranca abajo y girada, para que entre con estilo.
  const current = useRef({ x: 0, y: -8, rx: 0.5, ry: -2.6, s: 0.6 });

  useFrame(({ viewport, size, clock }, delta) => {
    const g = group.current;
    if (!g) return;

    const tall = size.width / size.height < 0.95;
    const poses = tall ? TALL : WIDE;
    const step = MathUtils.clamp(story.step, 0, STEPS.length - 1);
    const i = Math.floor(step);
    const a = poses[i];
    const b = poses[Math.min(i + 1, poses.length - 1)];
    const t = step - i;

    const fit = tall
      ? Math.min(
          viewport.width / 5.15,
          (viewport.height * (size.width >= 700 ? 0.42 : 0.34)) / 3.3,
        )
      : Math.min(1, viewport.width / 10.8);
    const target = {
      x: MathUtils.lerp(a.x, b.x, t) * viewport.width,
      y: MathUtils.lerp(a.y, b.y, t) * viewport.height,
      rx: MathUtils.lerp(a.rx, b.rx, t),
      ry: MathUtils.lerp(a.ry, b.ry, t),
      s: MathUtils.lerp(a.s, b.s, t) * fit,
    };

    // En "contacto" la computadora va entre el título y los botones: en
    // pantallas anchas pero bajas se encoge para no pisarlos.
    if (!tall) {
      const near = MathUtils.clamp(step - (STEPS.length - 2), 0, 1);
      const room = MathUtils.clamp((size.height - 240) / 560, 0.55, 1);
      target.s *= MathUtils.lerp(1, room, near);
    }

    if (!story.reduced) {
      const time = clock.elapsedTime;
      target.y += Math.sin(time * 1.1) * 0.05;
      target.ry += story.pointerX * 0.16;
      target.rx += story.pointerY * 0.07;
    }

    const c = current.current;
    for (const key of ["x", "y", "rx", "ry", "s"] as const) {
      // Al volver de una pausa "delta" es enorme: se limita para no saltar de golpe.
      const dt = Math.min(delta, 1 / 20);
      c[key] = story.reduced ? target[key] : MathUtils.damp(c[key], target[key], 4.5, dt);
    }
    g.position.set(c.x, c.y, 0);
    g.rotation.set(c.rx, c.ry, 0);
    g.scale.setScalar(c.s);
  });

  return (
    <group ref={group}>
      <group position={CENTER}>{children}</group>
    </group>
  );
}

export default function Stage({
  fonts,
  onKey,
  onReady,
  paused,
}: {
  /** Con la intro delante no se anima: la computadora entra al terminar. */
  paused: boolean;
  fonts: Fonts;
  onKey: (id: string) => void;
  onReady: () => void;
}) {
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 35 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      // El canvas no bloquea el scroll: los eventos llegan a través del body.
      eventSource={document.body}
      eventPrefix="client"
      onCreated={onReady}
      frameloop={paused ? "demand" : "always"}
    >
      <Environment />
      <hemisphereLight args={["#effff8", "#0c201c", 0.85]} />
      <directionalLight position={[4, 6, 6]} intensity={1.7} color="#f4fff9" />
      <directionalLight position={[-6, 3, -4]} intensity={2.2} color="#1fe394" />
      <Rig>
        <Computer fonts={fonts} onKey={onKey} />
        <Floppies font={fonts.label} />
      </Rig>
    </Canvas>
  );
}

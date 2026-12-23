// Estado compartido entre el DOM y la escena 3D. Es un objeto mutable a
// propósito: la escena lo lee en cada cuadro sin provocar renders de React.
import { REPLAY } from "@/components/intro/shared";
import { projects } from "@/data/projects";

export type Scene = "boot" | "about" | "project" | "contact";

export type Step = {
  id: string;
  label: string;
  scene: Scene;
  project: number;
};

export const STEPS: Step[] = [
  { id: "inicio", label: "Inicio", scene: "boot", project: -1 },
  { id: "sobre-mi", label: "Sobre mí", scene: "about", project: -1 },
  ...projects.map((p, i) => ({
    id: i === 0 ? "proyectos" : `proyecto-${i + 1}`,
    label: p.title,
    scene: "project" as const,
    project: i,
  })),
  { id: "contacto", label: "Contacto", scene: "contact", project: -1 },
];

/** Verde de la pantalla y las luces (igual que --phosphor en story.css). */
export const PHOSPHOR = "#1fe394";

export const story = {
  /** Posición continua en STEPS: 1.5 = a medio camino entre el paso 1 y el 2. */
  step: 0,
  pointerX: 0,
  pointerY: 0,
  typed: "",
  message: [] as string[],
  lastInput: 0,
  /** Hasta cuándo se muestra Lain en la pantalla (comando "lain"). */
  lainUntil: 0,
  reduced: false,
  /** Tecla -> instante en que se pulsó, para animarla. */
  pressed: new Map<string, number>(),
};

export function currentStepIndex() {
  return Math.min(STEPS.length - 1, Math.max(0, Math.round(story.step)));
}

type GoTo = (id: string) => void;

const SECTIONS: Record<string, string> = {
  inicio: "inicio",
  sobre: "sobre-mi",
  proyectos: "proyectos",
  contacto: "contacto",
};

function run(command: string, goTo: GoTo) {
  if (!command) return;
  if (command in SECTIONS) goTo(SECTIONS[command]);
  else if (command === "ayuda") {
    story.message = [
      "Comandos:",
      "  inicio  sobre  proyectos",
      "  contacto  lain  present",
    ];
  } else if (command === "lain") {
    story.lainUntil = performance.now() + 7000;
  } else if (command === "wired") {
    story.message = ["Conectado al Wired.", "Todos están conectados."];
  } else if (command === "present") {
    // Se llama dentro de la pulsación de tecla, así el video puede sonar.
    window.dispatchEvent(new Event(REPLAY));
  } else if (command === "hola") {
    story.message = ["¡Hola! Gracias por pasar."];
  } else {
    story.message = [`"${command}" no existe.`, "Escribe: ayuda"];
  }
}

export function handleKey(key: string, goTo: GoTo) {
  const now = performance.now();
  story.pressed.set(key, now);
  story.lastInput = now;
  story.lainUntil = 0;

  if (key === "ESC") {
    story.typed = "";
    story.message = [];
  } else if (key === "BACKSPACE") {
    story.typed = story.typed.slice(0, -1);
    story.message = [];
  } else if (key === "ENTER") {
    const command = story.typed.trim().toLowerCase();
    story.typed = "";
    story.message = [];
    run(command, goTo);
  } else if (story.typed.length < 22) {
    story.typed += key === "SPACE" ? " " : key.toLowerCase();
    story.message = [];
  }
}

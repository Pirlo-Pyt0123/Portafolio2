"use client";

// Conecta la página (HTML normal, renderizado en el servidor) con la escena 3D:
// scroll, teclado y apariciones.
import dynamic from "next/dynamic";
import {
  Component,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { REPLAY } from "../intro/shared";
import type { Fonts } from "../three/Computer";
import { STEPS, handleKey, story } from "./store";

const Stage = dynamic(() => import("../three/Stage"), { ssr: false });

const LAYERS = { boot: "00", about: "01", project: "02", contact: "03" };

/** ¿Está la intro tapando la página? */
function watchIntro(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-intro"] });
  return () => observer.disconnect();
}
const introOpen = () => document.documentElement.dataset.intro === "on";

/** Si el 3D falla, la página sigue funcionando sin él. */
class Fallback extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const smooth = (t: number) => {
  // Se queda quieto cerca de cada sección y se mueve entre ellas.
  const k = Math.min(1, Math.max(0, (t - 0.12) / 0.76));
  return k * k * (3 - 2 * k);
};

async function loadFonts(): Promise<Fonts> {
  const css = getComputedStyle(document.documentElement);
  const screen = css.getPropertyValue("--font-vt323").trim() || "monospace";
  const label = css.getPropertyValue("--font-body").trim() || "monospace";
  await Promise.allSettled([
    document.fonts.load(`48px ${screen}`, "AÑ¿"),
    document.fonts.load(`700 34px ${label}`),
    document.fonts.load(`28px ${label}`),
  ]);
  return { screen, label };
}

export default function StoryController() {
  const [fonts, setFonts] = useState<Fonts | null>(null);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(0);
  const covered = useSyncExternalStore(watchIntro, introOpen, () => false);

  const root = () => document.getElementById("story");

  const goTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: story.reduced ? "auto" : "smooth" });
  }, []);

  const press = useCallback((key: string) => handleKey(key, goTo), [goTo]);

  // Arranque: estado limpio, fuentes y comprobación de WebGL.
  useEffect(() => {
    let alive = true;
    story.typed = "";
    story.message = [];
    story.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.createElement("canvas").getContext("webgl2")) {
      loadFonts().then((loaded) => alive && setFonts(loaded));
    }
    return () => {
      alive = false;
      document.body.style.cursor = "";
    };
  }, []);

  // Scroll -> paso continuo.
  useEffect(() => {
    const element = root();
    if (!element) return;
    const sections = STEPS.map((s) => document.getElementById(s.id)!);
    let centers: number[] = [];

    const update = () => {
      const middle = window.scrollY + window.innerHeight / 2;
      let i = 0;
      while (i < centers.length - 2 && middle > centers[i + 1]) i++;
      const raw = (middle - centers[i]) / (centers[i + 1] - centers[i]);
      const t = smooth(raw);
      story.step = i + t;
      const next = Math.round(story.step);
      setActive(next);
    };
    const measure = () => {
      centers = sections.map((el) => {
        const box = el.getBoundingClientRect();
        return box.top + window.scrollY + box.height / 2;
      });
      update();
    };

    const resize = new ResizeObserver(measure);
    resize.observe(element);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);

    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && e.target.setAttribute("data-visible", "")),
      { threshold: 0.35 },
    );
    sections.forEach((s) => reveal.observe(s));
    element.classList.add("js-story");

    return () => {
      resize.disconnect();
      reveal.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Un corte de señal corto al pasar de una sección a otra.
  const previous = useRef(0);
  useEffect(() => {
    if (previous.current === active) return;
    previous.current = active;
    const element = root();
    element?.setAttribute("data-glitch", "");
    const id = window.setTimeout(() => element?.removeAttribute("data-glitch"), 340);
    return () => {
      window.clearTimeout(id);
      element?.removeAttribute("data-glitch");
    };
  }, [active]);

  // Marca en el menú de arriba la sección en la que estás.
  useEffect(() => {
    const layer = LAYERS[STEPS[active].scene];
    document.querySelectorAll<HTMLAnchorElement>(".story-nav nav a").forEach((link) => {
      if (link.dataset.layer === layer) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }, [active]);

  // Al cambiar de sección, la pantalla deja la terminal.
  useEffect(() => {
    story.typed = "";
    if (performance.now() - story.lastInput > 1200) story.message = [];
  }, [active]);

  // La terminal se cierra sola si nadie escribe.
  useEffect(() => {
    const id = window.setInterval(() => {
      if (performance.now() - story.lastInput > 9000) {
        story.typed = "";
        story.message = [];
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Teclado, mouse y enlaces especiales.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      // Con la intro delante, el teclado no escribe en la terminal.
      if (document.documentElement.dataset.intro) return;
      const target = e.target as HTMLElement;
      if (target.closest("input, textarea, select, [contenteditable]")) return;
      const onControl = !!target.closest("a, button");

      let key: string | null = null;
      if (/^[a-zñ0-9,.-]$/i.test(e.key)) key = e.key.toUpperCase();
      else if (e.key === " " && !onControl) key = "SPACE";
      else if (e.key === "Enter" && !onControl) key = "ENTER";
      else if (e.key === "Backspace") key = "BACKSPACE";
      else if (e.key === "Escape") key = "ESC";
      if (!key) return;

      // Sin nada escrito, el espacio sigue sirviendo para hacer scroll.
      if (key === "SPACE" && !story.typed) {
        story.pressed.set(key, performance.now());
        return;
      }
      if (key === "SPACE" || key === "BACKSPACE") e.preventDefault();
      press(key);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      story.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      story.pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("[data-intro-replay]")) window.dispatchEvent(new Event(REPLAY));
      const copy = target.closest<HTMLElement>("[data-copy]");
      if (copy) {
        navigator.clipboard?.writeText(copy.dataset.copy!).then(() => {
          const label = copy.textContent;
          copy.textContent = "¡Copiado!";
          window.setTimeout(() => (copy.textContent = label), 1600);
        });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointermove", onPointerMove);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("click", onClick);
    };
  }, [press]);

  return (
    <>
      <div className="story-stage" data-ready={ready || undefined} aria-hidden="true">
        {fonts && (
          <Fallback>
            <Stage paused={covered} fonts={fonts} onKey={press} onReady={() => setReady(true)} />
          </Fallback>
        )}
      </div>

      <div className="story-glitch" aria-hidden="true" />

      <nav className="story-dots" aria-label="Secciones">
        {STEPS.map((step, i) => (
          <a
            key={step.id}
            href={`#${step.id}`}
            aria-label={step.label}
            aria-current={i === active ? "true" : undefined}
          >
            <span aria-hidden="true">
              <em>{step.label.toLowerCase()}</em>
              {LAYERS[step.scene]}
            </span>
          </a>
        ))}
      </nav>

      {ready && (
        <p className="story-hint" data-hidden={active > 0 || undefined}>
          Escribe <kbd>ayuda</kbd> o <kbd>lain</kbd> con tu teclado
        </p>
      )}
    </>
  );
}

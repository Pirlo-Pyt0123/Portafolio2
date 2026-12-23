"use client";

// Intro «present day, present time». El video se armó en AniCraft (ver README).
//
// El estado vive en <html data-intro>: "on" (abierta), "out" (desvaneciéndose) o
// sin atributo. Lo pone un script antes del primer pintado, así no hay parpadeo.
import { useCallback, useEffect, useRef, useState } from "react";
import { REPLAY } from "./shared";

const root = () => document.documentElement;
const setPageInert = (inert: boolean) => {
  const page = document.getElementById("story");
  if (page) page.inert = inert;
};

export default function Intro() {
  const video = useRef<HTMLVideoElement>(null);
  const connect = useRef<HTMLButtonElement>(null);
  const timer = useRef(0);
  const [playing, setPlaying] = useState(false);

  /** Elige la versión horizontal o vertical y empieza a descargarla. */
  const load = useCallback(() => {
    const element = video.current!;
    const file = window.matchMedia("(orientation: portrait)").matches ? "intro-movil" : "intro";
    const src = `/intro/${file}.mp4`;
    if (element.getAttribute("src") !== src) element.src = src;
    return element;
  }, []);

  const close = useCallback(() => {
    if (root().dataset.intro !== "on") return;
    window.clearTimeout(timer.current);
    try {
      sessionStorage.setItem("intro", "1");
    } catch {}
    video.current?.pause();
    root().dataset.intro = "out";
    setPageInert(false);
    timer.current = window.setTimeout(() => {
      delete root().dataset.intro;
      setPlaying(false);
    }, 700);
  }, []);

  // Se llama desde un clic o una tecla: por eso el navegador deja sonar.
  const play = useCallback(() => {
    window.clearTimeout(timer.current);
    const element = load();
    element.currentTime = 0;
    root().dataset.intro = "on";
    setPageInert(true);
    setPlaying(true);
    element.play().catch(close);
    // Si la red se queda colgada, no se deja a nadie encerrado.
    timer.current = window.setTimeout(close, 15000);
  }, [load, close]);

  useEffect(() => {
    root().dataset.introReady = "1";
    if (root().dataset.intro === "on") {
      load();
      setPageInert(true);
      connect.current?.focus();
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener(REPLAY, play);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener(REPLAY, play);
      window.removeEventListener("keydown", onKey);
    };
  }, [load, play, close]);

  return (
    <div className="intro" data-playing={playing || undefined} role="dialog" aria-modal="true" aria-label="Intro">
      <video ref={video} preload="auto" playsInline onEnded={close} onError={close} aria-hidden="true" />
      <div className="intro-gate">
        <p lang="ja" aria-hidden="true">
          接続
        </p>
        <button ref={connect} type="button" className="intro-connect" onClick={play}>
          ▶ conectar al Wired
        </button>
        <p>con sonido · 8 segundos</p>
      </div>
      <button type="button" className="intro-skip" onClick={close}>
        saltar intro
      </button>
    </div>
  );
}

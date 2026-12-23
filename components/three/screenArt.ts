// Todo lo que se ve en la pantalla de la computadora se dibuja aquí, en un
// canvas 2D que luego se usa como textura.
import { profile } from "@/data/profile";
import { projects, type Project } from "@/data/projects";
import type { Scene } from "../story/store";

export const SCREEN_W = 1024;
export const SCREEN_H = 768;

export type ScreenState = {
  scene: Scene;
  project: number;
  /** Segundos desde que empezó la escena. */
  elapsed: number;
  time: number;
  color: string;
  typed: string;
  message: string[];
  still: boolean;
  font: string;
  image: HTMLImageElement | null;
  /** Imagen de Lain mientras dura el comando "lain". */
  lain: HTMLImageElement | null;
};

type Ctx = CanvasRenderingContext2D;

const BG = "#03100b";

function text(
  ctx: Ctx,
  s: ScreenState,
  value: string,
  x: number,
  y: number,
  size: number,
  color = s.color,
  align: CanvasTextAlign = "left",
  maxWidth?: number,
) {
  ctx.font = `${size}px ${s.font}`;
  ctx.textAlign = align;
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = color;
  ctx.fillText(value, x, y, maxWidth);
}

const blink = (s: ScreenState) => s.still || Math.floor(s.time * 2) % 2 === 0;

/** Cuántos caracteres se han "tecleado" ya. */
const typedCount = (s: ScreenState, speed: number) =>
  s.still ? Infinity : Math.floor(s.elapsed * speed);

function progressBar(ctx: Ctx, s: ScreenState, y: number, p: number) {
  const blocks = 24;
  for (let i = 0; i < blocks; i++) {
    ctx.fillStyle = i < p * blocks ? s.color : "rgba(255,255,255,0.1)";
    ctx.fillRect(152 + i * 30, y, 24, 44);
  }
}

/** Texto grande con un desgarro de color cada pocos segundos. */
function glitched(ctx: Ctx, s: ScreenState, value: string, x: number, y: number, size: number) {
  if (!s.still && s.time % 3.7 < 0.14) {
    text(ctx, s, value, x - 12, y, size, "rgba(50,110,255,0.75)");
    text(ctx, s, value, x + 12, y + 4, size, "rgba(9,212,131,0.7)");
  }
  ctx.shadowColor = s.color;
  ctx.shadowBlur = 24;
  text(ctx, s, value, x, y, size);
  ctx.shadowBlur = 0;
}

function boot(ctx: Ctx, s: ScreenState) {
  const lines = [
    "COPLAND OS ENTERPRISE",
    "Tachibana General Laboratories",
    "MEMORIA ................. OK",
    "CONECTANDO AL WIRED ..... OK",
  ];
  let left = typedCount(s, 70);
  lines.forEach((line, i) => {
    if (left <= 0) return;
    text(ctx, s, line.slice(0, left), 70, 100 + i * 54, 46);
    left -= line.length;
  });
  if (left <= 0) return;

  glitched(ctx, s, "PRESENT DAY,", 70, 450, 140);
  glitched(ctx, s, "PRESENT TIME.", 70, 580, 140);
  ctx.font = `140px ${s.font}`;
  ctx.fillStyle = s.color;
  if (blink(s)) ctx.fillRect(86 + ctx.measureText("PRESENT TIME.").width, 560, 50, 18);

  text(ctx, s, "baja para explorar", 70, 690, 52);
  const bob = s.still ? 0 : Math.sin(s.time * 4) * 6;
  ctx.beginPath();
  ctx.moveTo(520, 662 + bob);
  ctx.lineTo(556, 662 + bob);
  ctx.lineTo(538, 688 + bob);
  ctx.fill();
}

function about(ctx: Ctx, s: ScreenState) {
  text(ctx, s, "navi> cat sobre_mi.txt", 56, 90, 48);
  const card = [
    ["nombre", profile.fullName],
    ["alias", profile.name],
    ["rol", "Full Stack"],
    ["ciudad", profile.location],
    ["interés", profile.interest],
  ];
  let left = typedCount(s, 90);
  card.forEach(([label, value], i) => {
    if (left <= 0) return;
    const y = 180 + i * 62;
    text(ctx, s, label.slice(0, left), 56, y, 50);
    left -= label.length;
    if (left > 0) text(ctx, s, value.slice(0, left), 320, y, 50, "#e4fff3", "left", 650);
    left -= value.length;
  });
  if (left <= 0) return;

  let x = 56;
  let y = 540;
  profile.stack
    .flatMap((group) => group.items)
    .forEach((skill, i) => {
      if (!s.still && s.elapsed < 1.2 + i * 0.1) return;
      ctx.font = `38px ${s.font}`;
      const w = ctx.measureText(skill).width + 32;
      if (x + w > 968) {
        x = 56;
        y += 62;
      }
      ctx.fillStyle = s.color;
      ctx.fillRect(x, y - 36, w, 48);
      text(ctx, s, skill, x + 16, y - 1, 38, BG);
      x += w + 14;
    });
}

function rounded(ctx: Ctx, x: number, y: number, w: number, h: number, r: number, fill: string) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

const ease = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);

function mockDashboard(ctx: Ctx, p: Project, t: number) {
  rounded(ctx, 56, 140, 190, 572, 8, "#dfe9e4");
  for (let i = 0; i < 6; i++)
    rounded(ctx, 76, 170 + i * 54, i === 0 ? 150 : 110 + (i % 3) * 14, 22, 11, i === 0 ? p.accent : "#b4c5bc");
  for (let i = 0; i < 3; i++) {
    const x = 270 + i * 236;
    rounded(ctx, x, 140, 214, 130, 12, "#ffffff");
    rounded(ctx, x + 20, 164, 90, 16, 8, "#b4c5bc");
    rounded(ctx, x + 20, 204, 130 * ease(t - i * 0.15), 38, 8, p.accent);
  }
  rounded(ctx, 270, 292, 686, 420, 12, "#ffffff");
  const bars = [0.35, 0.55, 0.45, 0.7, 0.6, 0.85, 0.75, 0.95];
  bars.forEach((v, i) => {
    const h = 340 * v * ease(t - i * 0.07);
    rounded(ctx, 300 + i * 80, 684 - h, 52, h, 6, i === bars.length - 1 ? "#16150f" : p.accent);
  });
}

function mockChat(ctx: Ctx, p: Project, t: number) {
  rounded(ctx, 56, 140, 270, 572, 8, "#dfe9e4");
  for (let i = 0; i < 6; i++) {
    rounded(ctx, 74, 160 + i * 90, 58, 58, 29, i === 0 ? p.accent : "#b4c5bc");
    rounded(ctx, 148, 168 + i * 90, 140, 16, 8, "#778b81");
    rounded(ctx, 148, 196 + i * 90, 100, 14, 7, "#b4c5bc");
  }
  const bubbles = [
    [0, 330],
    [1, 280],
    [0, 420],
    [1, 360],
  ];
  bubbles.forEach(([mine, w], i) => {
    const k = ease((t - i * 0.4) * 2);
    if (k <= 0) return;
    const x = mine ? 956 - w : 350;
    const y = 150 + i * 112 + (1 - k) * 30;
    ctx.globalAlpha = k;
    rounded(ctx, x, y, w, 90, 24, mine ? p.accent : "#ffffff");
    rounded(ctx, x + 26, y + 26, w - 60, 14, 7, mine ? "rgba(255,255,255,0.85)" : "#778b81");
    rounded(ctx, x + 26, y + 54, w - 130, 14, 7, mine ? "rgba(255,255,255,0.55)" : "#b4c5bc");
    ctx.globalAlpha = 1;
  });
  rounded(ctx, 350, 638, 606, 70, 35, "#ffffff");
  rounded(ctx, 890, 645, 56, 56, 28, p.accent);
}

function mockMobile(ctx: Ctx, p: Project, t: number) {
  [0, 1, 2].forEach((n) => {
    const k = ease(t - n * 0.18);
    const x = 100 + n * 290;
    const y = 150 + (1 - k) * 120 + (n === 1 ? -6 : 24);
    ctx.globalAlpha = k;
    rounded(ctx, x, y, 244, 530, 36, "#16150f");
    rounded(ctx, x + 10, y + 10, 224, 510, 28, "#ffffff");
    rounded(ctx, x + 26, y + 34, 192, n === 0 ? 180 : 70, 14, p.accent);
    const start = n === 0 ? 240 : 130;
    for (let i = 0; i < (n === 0 ? 3 : 4); i++) {
      rounded(ctx, x + 26, y + start + i * 84, 62, 62, 14, i === n ? p.accent : "#dfe9e4");
      rounded(ctx, x + 102, y + start + 10 + i * 84, 110, 14, 7, "#778b81");
      rounded(ctx, x + 102, y + start + 36 + i * 84, 76, 12, 6, "#b4c5bc");
    }
    ctx.globalAlpha = 1;
  });
}

function project(ctx: Ctx, s: ScreenState) {
  const p = projects[s.project];
  if (!p) return;

  const loading = 1.1;
  if (!s.still && s.elapsed < loading) {
    text(ctx, s, "CONECTANDO AL WIRED...", 512, 300, 72, s.color, "center");
    progressBar(ctx, s, 360, s.elapsed / loading);
    const file = `${p.title.toLowerCase().replace(/\s+/g, "_")}.exe`;
    text(ctx, s, file, 512, 480, 48, s.color, "center", 900);
    return;
  }

  const t = s.still ? 10 : s.elapsed - loading;
  // La ventana toma la forma de la captura, así se ve entera.
  const box = { x: 32, y: 116, w: 960, h: 620 };
  const h = s.image
    ? Math.min(box.h, Math.round((box.w * s.image.height) / s.image.width))
    : box.h;
  const dy = Math.round((box.h - h) / 2);
  ctx.translate(0, dy);
  rounded(ctx, 32, 32, 960, 84 + h, 14, "#e4fff3");
  rounded(ctx, 32, 32, 960, 84, 14, p.accent);
  ctx.fillRect(32, 90, 960, 26);
  text(ctx, s, p.title, 62, 92, 56, "#ffffff", "left", 740);
  text(ctx, s, p.year, 960, 92, 48, "#ffffff", "right");

  if (s.image) {
    // Solo se recorta (por abajo) una captura más alta que la pantalla.
    const scale = box.w / s.image.width;
    ctx.drawImage(s.image, 0, 0, s.image.width, h / scale, box.x, box.y, box.w, h);
    ctx.translate(0, -dy);
    return;
  }

  if (p.mock === "dashboard") mockDashboard(ctx, p, t);
  else if (p.mock === "chat") mockChat(ctx, p, t);
  else mockMobile(ctx, p, t);

  rounded(ctx, 722, 678, 254, 46, 8, "rgba(22,21,15,0.82)");
  text(ctx, s, "DIBUJO DE EJEMPLO", 849, 711, 32, "#ffffff", "center");
}

function contact(ctx: Ctx, s: ScreenState) {
  const lift = s.still ? 0 : Math.sin(s.time * 2.4) * 10;
  ctx.strokeStyle = s.color;
  ctx.lineWidth = 10;
  ctx.lineJoin = "round";
  ctx.strokeRect(382, 110 + lift, 260, 170);
  ctx.beginPath();
  ctx.moveTo(382, 110 + lift);
  ctx.lineTo(512, 214 + lift);
  ctx.lineTo(642, 110 + lift);
  ctx.stroke();
  ctx.shadowColor = s.color;
  ctx.shadowBlur = 24;
  text(ctx, s, "¿CONECTAMOS?", 512, 470, 160, s.color, "center");
  ctx.shadowBlur = 0;
  text(ctx, s, profile.email, 512, 580, 52, "#e4fff3", "center");
  text(ctx, s, `todos estamos conectados${blink(s) ? "_" : " "}`, 512, 680, 52, s.color, "center");
}

function terminal(ctx: Ctx, s: ScreenState) {
  text(ctx, s, "NAVI  terminal", 56, 90, 48);
  ctx.fillRect(56, 112, 912, 4);
  s.message.forEach((line, i) => text(ctx, s, line, 56, 210 + i * 70, 60, "#e4fff3"));
  const y = 250 + s.message.length * 70;
  const prompt = `navi> ${s.typed}`;
  text(ctx, s, prompt, 56, y, 60);
  if (blink(s)) ctx.fillRect(62 + ctx.measureText(prompt).width, y - 40, 28, 48);
  text(ctx, s, "ENTER ejecuta · ESC cierra", 56, 706, 40, "rgba(255,255,255,0.45)");
}

function lain(ctx: Ctx, s: ScreenState, image: HTMLImageElement) {
  // La imagen es cuadrada: se ajusta al ancho y se sube para centrar los ojos.
  ctx.drawImage(image, 0, -110, SCREEN_W, SCREEN_W);
  ctx.shadowColor = "#000000";
  ctx.shadowBlur = 16;
  text(ctx, s, "let's all love lain", 512, 710, 80, "#e4fff3", "center");
  ctx.shadowBlur = 0;
}

/** Líneas de barrido y viñeta de un monitor CRT. */
function crt(ctx: Ctx, s: ScreenState) {
  ctx.fillStyle = "rgba(0,0,0,0.11)";
  for (let y = 0; y < SCREEN_H; y += 6) ctx.fillRect(0, y, SCREEN_W, 2);
  if (!s.still) {
    const y = ((s.time * 130) % (SCREEN_H + 240)) - 120;
    const band = ctx.createLinearGradient(0, y, 0, y + 120);
    band.addColorStop(0, "rgba(255,255,255,0)");
    band.addColorStop(0.5, "rgba(255,255,255,0.05)");
    band.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = band;
    ctx.fillRect(0, y, SCREEN_W, 120);
  }
  // Reflejo diagonal del vidrio.
  const glare = ctx.createLinearGradient(0, 0, 520, 560);
  glare.addColorStop(0, "rgba(255,255,255,0.09)");
  glare.addColorStop(0.45, "rgba(255,255,255,0.02)");
  glare.addColorStop(0.46, "rgba(255,255,255,0)");
  ctx.fillStyle = glare;
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
  const vignette = ctx.createRadialGradient(512, 384, 300, 512, 384, 700);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,0,0,0.6)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
}

export function drawScreen(ctx: Ctx, s: ScreenState) {
  ctx.save();
  ctx.fillStyle = BG;
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
  const glow = ctx.createRadialGradient(512, 384, 0, 512, 384, 600);
  glow.addColorStop(0, `${s.color}22`);
  glow.addColorStop(1, `${s.color}00`);
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
  ctx.fillStyle = s.color;

  if (s.lain) lain(ctx, s, s.lain);
  else if (s.typed || s.message.length) terminal(ctx, s);
  else if (s.scene === "boot") boot(ctx, s);
  else if (s.scene === "about") about(ctx, s);
  else if (s.scene === "project") project(ctx, s);
  else contact(ctx, s);

  crt(ctx, s);
  ctx.restore();
}

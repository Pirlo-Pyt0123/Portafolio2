/**
 * TUS PROYECTOS
 * Para agregar uno, copia un bloque { ... } y cambia los datos. No hay que
 * tocar nada más: la sección, el disquete, los colores y la pantalla se crean
 * solos. Las capturas van en public/proyectos/ (unos 1200 px de ancho; se ven enteras).
 */
type ProjectEntry = {
  title: string;
  year: string;
  /** Dos o tres frases: qué problema resuelve y qué hiciste. */
  description: string;
  tags: string[];
  /** Demo o repositorio. Si se deja vacío no aparece el botón. */
  href?: string;
  /** Captura, p. ej. "/proyectos/mi-app.png". */
  image?: string;
  /** Dibujo de relleno mientras no haya captura. */
  mock?: "dashboard" | "chat" | "mobile";
};

const ENTRIES: ProjectEntry[] = [
  {
    title: "DentArt",
    year: "2026",
    description:
      "Sistema para una clínica dental: reserva de citas, historial clínico, odontograma, pagos y laboratorio, con vistas para el personal, los dentistas y los pacientes.",
    tags: ["Next.js", "TypeScript", "NestJS", "Socket.IO"],
    href: "https://dentart-phi.vercel.app",
    image: "/proyectos/dentart.webp",
  },
  {
    title: "Mi Hogar",
    year: "2026",
    description:
      "Plataforma para una inmobiliaria: web pública con los terrenos disponibles y un panel para gestionar lotes, ventas, planes de pago y comisiones.",
    tags: ["React", "TypeScript", "NestJS", "PostgreSQL"],
    href: "https://mh-vision-web.vercel.app",
    image: "/proyectos/mi-hogar.webp",
  },
  {
    title: "Galaga Remastered",
    year: "2024",
    description:
      "Shooter espacial en 3D inspirado en Galaga: recorres la galaxia para recuperar los trece fragmentos de la gema Terra-Bley antes que los ArcoBox.",
    tags: ["Unreal Engine", "C++", "Blueprints"],
    href: "https://github.com/Atzelcer/_GALAGA_REMASTERED_",
    image: "/proyectos/galaga-remastered.webp",
  },
];

// Colores de la paleta; se van repitiendo.
const COLORS = [
  { accent: "#139f66" },
  { accent: "#1d6f93" },
  { accent: "#10766a" },
];
const MOCKS = ["dashboard", "chat", "mobile"] as const;

export type Project = ProjectEntry & {
  accent: string;
  mock: (typeof MOCKS)[number];
};

export const projects: Project[] = ENTRIES.map((entry, i) => ({
  ...entry,
  ...COLORS[i % COLORS.length],
  mock: entry.mock ?? MOCKS[i % MOCKS.length],
}));

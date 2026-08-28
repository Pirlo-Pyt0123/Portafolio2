// TODO: Reemplaza estos proyectos por los tuyos reales.
export type Project = {
  title: string;
  description: string;
  tags: string[];
  href?: string;
  year: string;
};

export const projects: Project[] = [
  {
    title: "Proyecto Uno",
    description:
      "Descripción breve del proyecto: qué problema resuelve y qué tecnologías usaste.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    href: "#",
    year: "2026",
  },
  {
    title: "Proyecto Dos",
    description:
      "Descripción breve del proyecto: qué problema resuelve y qué tecnologías usaste.",
    tags: ["React", "Node.js", "PostgreSQL"],
    href: "#",
    year: "2025",
  },
  {
    title: "Proyecto Tres",
    description:
      "Descripción breve del proyecto: qué problema resuelve y qué tecnologías usaste.",
    tags: ["Flutter", "Firebase"],
    href: "#",
    year: "2025",
  },
];

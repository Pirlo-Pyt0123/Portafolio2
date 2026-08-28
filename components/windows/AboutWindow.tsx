import {
  SiFlutter,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTypescript,
} from "react-icons/si";

// TODO: Reemplaza estas habilidades por tu stack real.
const SKILLS = [
  { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  { name: "React", Icon: SiReact, color: "#0f3a33" },
  { name: "Next.js", Icon: SiNextdotjs, color: "#0f3a33" },
  { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
  { name: "Python", Icon: SiPython, color: "#3776AB" },
  { name: "Flutter", Icon: SiFlutter, color: "#02569B" },
  { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
];

export default function AboutWindow() {
  return (
    <div>
      <p className="leading-relaxed">
        Reemplaza este párrafo con tu propia historia: a qué te dedicas, qué
        te interesa, y qué tipo de proyectos te gusta construir. Un par de
        frases directas suelen funcionar mejor que un párrafo largo.
      </p>

      <h3 className="font-pixel mt-6 text-[11px] text-[#0f3a33] uppercase">
        Stack
      </h3>
      <div className="mt-3 flex flex-wrap gap-2">
        {SKILLS.map(({ name, Icon, color }) => (
          <span
            key={name}
            className="flex items-center gap-1.5 border border-[#0a1f1c]/30 bg-white px-2 py-1 text-xs"
          >
            <Icon size={14} color={color} />
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}

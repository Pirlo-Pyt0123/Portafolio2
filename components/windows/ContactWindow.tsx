const EMAIL = "elmerve77@gmail.com";
// TODO: Reemplaza estas redes por las tuyas.
const SOCIALS = [
  { label: "GitHub", href: "https://github.com/tu-usuario" },
  { label: "LinkedIn", href: "https://linkedin.com/in/tu-usuario" },
];

export default function ContactWindow() {
  return (
    <div>
      <p className="leading-relaxed">
        Escríbeme directamente o descarga mi CV para conocer más sobre mi
        experiencia.
      </p>

      <div className="mt-5 flex flex-wrap gap-3">
        <a href={`mailto:${EMAIL}`} className="win95-raised px-4 py-2 text-xs text-black">
          {EMAIL}
        </a>
        <a href="/cv-placeholder.pdf" download className="win95-raised px-4 py-2 text-xs text-black">
          Descargar CV
        </a>
      </div>

      <div className="mt-6 flex gap-5 border-t border-[#0a1f1c]/20 pt-4">
        {SOCIALS.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm underline decoration-dotted underline-offset-4 hover:text-[#0f3a33]"
          >
            {social.label}
          </a>
        ))}
      </div>
    </div>
  );
}

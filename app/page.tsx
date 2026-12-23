import type { CSSProperties } from "react";
import InlineScript from "@/components/intro/InlineScript";
import Intro from "@/components/intro/Intro";
import { INTRO_SCRIPT } from "@/components/intro/shared";
import StoryController from "@/components/story/StoryController";
import { STEPS } from "@/components/story/store";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

/** Retraso escalonado de la animación de entrada. */
const reveal = (i: number) => ({ "data-reveal": true, style: { "--d": i } as CSSProperties });

const NAV = [
  { id: "inicio", layer: "00", label: "wired" },
  { id: "sobre-mi", layer: "01", label: "sobre mí" },
  { id: "proyectos", layer: "02", label: "proyectos" },
  { id: "contacto", layer: "03", label: "contacto" },
];

export default function Home() {
  const socials = profile.socials.filter((s) => s.href);
  const [hero, about] = STEPS;

  return (
    <>
      <InlineScript html={INTRO_SCRIPT} />
      <Intro />
      <div id="story" className="story">
        <StoryController />

        <header className="story-nav">
          <nav aria-label="Principal">
            {NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                data-layer={item.layer}
                title={item.id === "inicio" ? "Inicio" : undefined}
              >
                <i aria-hidden="true">{item.layer}</i>
                {item.label}
              </a>
            ))}
          </nav>
        </header>

        <main>
          <section id={hero.id} className="story-section" data-side="left">
            <div className="story-lain" aria-hidden="true" />
            <div className="story-copy">
              <p className="story-kicker" {...reveal(0)}>
                Layer:00 · Portafolio <span lang="ja" aria-hidden="true">玲音</span>
              </p>
              <h1 {...reveal(1)}>
                hola, soy <em>{profile.name.toLowerCase()}.</em>
              </h1>
              <p className="story-lead" {...reveal(2)}>
                {profile.role}. {profile.tagline}
              </p>
              <div className="story-actions" {...reveal(3)}>
                <a href="#proyectos" className="btn btn-solid">
                  Ver proyectos
                </a>
                <a href="#contacto" className="btn">
                  Contáctame
                </a>
              </div>
            </div>
          </section>

          <section id={about.id} className="story-section" data-side="right">
            <div className="story-copy">
              <p className="story-kicker" {...reveal(0)}>
                Layer:01 · Sobre mí <span lang="ja" aria-hidden="true">私は誰</span>
              </p>
              <h2 {...reveal(1)}>¿quién está al otro lado?</h2>
              <p className="story-lead" {...reveal(2)}>
                {profile.about.lead}
              </p>
              <p className="story-text" {...reveal(3)}>
                {profile.about.body}
              </p>
              <dl className="story-stack" {...reveal(4)}>
                {profile.stack.map(({ area, items }) => (
                  <div key={area}>
                    <dt>{area}</dt>
                    <dd>{items.join(" · ")}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {projects.map((project, i) => (
            <section
              key={project.title}
              id={STEPS[i + 2].id}
              className="story-section"
              data-side={i % 2 === 0 ? "left" : "right"}
            >
              <article className="story-copy">
                <p className="story-kicker" {...reveal(0)}>
                  Layer:02 · Proyecto {i + 1} de {projects.length} · {project.year}{" "}
                  <span lang="ja" aria-hidden="true">
                    作品
                  </span>
                </p>
                <h2 {...reveal(1)}>{project.title}</h2>
                <p className="story-lead" {...reveal(2)}>
                  {project.description}
                </p>
                <ul className="story-tags" aria-label="Tecnologías" {...reveal(3)}>
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                {project.href && (
                  <div className="story-actions" {...reveal(4)}>
                    <a className="btn btn-solid" href={project.href} target="_blank" rel="noopener noreferrer">
                      Ver proyecto ↗
                    </a>
                  </div>
                )}
              </article>
            </section>
          ))}

          <section id="contacto" className="story-section" data-side="center">
            <div className="story-copy story-copy-top">
              <p className="story-kicker" {...reveal(0)}>
                Layer:03 · Contacto <span lang="ja" aria-hidden="true">接続</span>
              </p>
              <h2 className="story-huge" {...reveal(1)}>
                ¿conectamos?
              </h2>
            </div>
            <div className="story-copy story-copy-bottom">
              <div className="story-actions" {...reveal(2)}>
                <a href={`mailto:${profile.email}`} className="btn btn-solid">
                  Escríbeme
                </a>
                <button type="button" className="btn" data-copy={profile.email}>
                  Copiar correo
                </button>
                {profile.cv && (
                  <a href={profile.cv} download className="btn">
                    Descargar CV
                  </a>
                )}
              </div>
              <p className="story-footer" {...reveal(3)}>
                <span>{profile.email}</span>
                {socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label} ↗
                  </a>
                ))}
                <button type="button" className="story-replay" data-intro-replay title="Ver la intro" lang="en">
                  close the world, open the nExt
                </button>
              </p>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}

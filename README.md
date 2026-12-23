# Portafolio de Pirlo

Una computadora retro en 3D que acompaña el scroll, con estética de *Serial Experiments Lain*.
Next.js · React Three Fiber.

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # versión final
```

## Cambiar el contenido

| Qué | Dónde |
|---|---|
| Nombre, "Sobre mí", stack, correo, enlaces, CV | `data/profile.ts` |
| Proyectos | `data/projects.ts` |
| Capturas de los proyectos | `public/proyectos/` |
| Imagen de fondo del inicio | `public/lain.webp` |

## Agregar un proyecto

1. Guarda la captura en `public/proyectos/` (unos 1200 px de ancho; se muestra entera).
2. Copia un bloque en `data/projects.ts` y cambia `title`, `year`, `description`, `tags`, `href` e `image`.

La sección, el disquete y los colores se crean solos.

## Secretos

Escribe en la página: `ayuda`, `lain`, `wired` o `present` (repite la intro).

## La intro

`public/intro/intro.mp4` (horizontal) e `intro-movil.mp4` (vertical). Sale una vez por
visita; no sale si se entra a una sección (`/#proyectos`) o con «reducir movimiento».
Se arma con AniCraft: `~/Videos/anicraft/intro-lain/crear_intro.py`.

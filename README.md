# raulgonzalez.dev

Portfolio personal de Raúl González Casis. Hecho con [Astro](https://astro.build), TypeScript y [GSAP](https://gsap.com).

## Comandos

| Comando           | Qué hace                                     |
| ----------------- | -------------------------------------------- |
| `npm install`     | Instala las dependencias                     |
| `npm run dev`     | Servidor de desarrollo en `localhost:4321`   |
| `npm run build`   | Genera la web estática en `dist/`            |
| `npm run preview` | Sirve `dist/` para revisarla antes de subir  |
| `npx astro check` | Comprueba tipos y errores                    |

Añade `?motion` a la URL para ver las animaciones aunque el sistema tenga activado «reducir movimiento».

## Dónde se edita cada cosa

- **Textos (ES / EN):** `src/i18n/es.ts` y `src/i18n/en.ts`
- **Tecnologías y logos:** `src/data/tech.ts` (logos de Devicon; los que faltan en `src/icons/`)
- **Fotos:** `src/assets/` (Astro las optimiza al compilar). Para añadir una foto a un estudio, ponla en `src/assets/` y escribe su nombre en `photo` dentro de `education`.
- **Retrato de partículas:** `public/img/retrato.png` (luminancia + máscara en el canal alfa)
- **Animaciones:** `src/scripts/main.ts` y `src/scripts/particles.ts`
- **Secciones:** `src/components/`
- **Cabeceras de seguridad y redirecciones (Cloudflare Pages):** `public/_headers` y `public/_redirects`.
  Si cambias el script en línea de `src/layouts/Base.astro`, actualiza su hash en la CSP.

## Publicar en Cloudflare Pages

- Comando de build: `npm run build`
- Carpeta de salida: `dist`
- Cuando se compre el dominio, cambia `site` en `astro.config.mjs`.

## Pendiente

- Fotos de estudios (Jesuitas, Los Boscos, PRL)
- Proyectos del DAM (sustituir los dos marcadores en `src/i18n/*.ts`)

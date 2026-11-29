# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Proyecto

Landing page de una sola página para **Power Meals**, un servicio de meal prep saludable en Tecate, B.C. Todo el contenido visible está en español. No hay backend ni base de datos: los pedidos se hacen por WhatsApp/redes sociales y el contenido editable vive en Google Sheets.

Publicado en **Netlify** (https://powermeals.netlify.app/) — no en Vercel. Cada push a `main` despliega a producción, así que corre lint y build antes de hacer push.

`Notas Power Meals.txt` contiene los requisitos del negocio. Ya están hechos: editar menús sin tocar código (Google Sheets) y que los pedidos lleguen a WhatsApp (formulario). Falta: aceptar pagos en la página. Revísalo antes de planear funcionalidad nueva.

## Comandos

```bash
npm run dev      # servidor de desarrollo (Turbopack) en http://localhost:3000
npm run build    # build de producción; también corre el chequeo de TypeScript
npm run start    # sirve el build de producción
npm run lint     # ESLint (flat config en eslint.config.mjs, reglas de eslint-config-next 16)
npx tsc --noEmit # solo chequeo de tipos
```

No hay tests configurados. `README.md` explica (para quien administra el negocio) cómo editar la hoja de Google.

## Arquitectura

- **Next.js 16 (App Router) + React 19 + TypeScript estricto + Tailwind CSS v4.** Alias de imports: `@/*` → `src/*`.
- `src/app/layout.tsx` envuelve todo con `components/Navigation` (barra fija, por eso `body` tiene `pt-16`) y `components/Footer`.
- `src/app/page.tsx` es la única página: importa y apila las secciones en orden (Hero → AboutUs → Benefits → Plans → Gallery → Menu → Services → Order → Contact).
- Las secciones viven en `src/components/sections/<Seccion>.tsx`; `Navigation` y `Footer` en `src/components/`. No crees `page.tsx` para componentes: dentro de `src/app/` cada `page.tsx` se publica como ruta.
- **Navegación por anclas:** los enlaces de Navigation (escritorio y móvil) y Footer salen de `NAV_LINKS` en `src/lib/site.ts`. Ids de sección: `#about`, `#benefits`, `#plans`, `#gallery`, `#menu`, `#services`, `#pedido`, `#contact`. Al agregar/renombrar una sección, actualiza su `id` y `NAV_LINKS`.
- **Contenido desde Google Sheets:** el menú, precios, opciones del plan y textos de `Config` se leen de una hoja de Google compartida como "cualquiera con el enlace → Lector" vía `/export?format=csv&gid=N` (`SHEET_URL` en `src/lib/site.ts`; pestañas Menu=gid 0, Precios=1, Opciones=2, Config=3). `src/lib/content.ts` la lee con `fetch` + `revalidate: 900` y papaparse; si está vacía o falla usa `src/data/fallback.ts`. `Menu` y `Plans` son componentes de servidor async; el selector de semanas está en `MenuWeeks` (cliente). El formulario de pedido (`Order` + `OrderForm`, id `#pedido`) arma el mensaje y abre `whatsappLink(mensaje)`; no guarda nada en servidor. Los botones "Haz tu pedido" llevan a `#pedido`.
- **Datos de contacto centralizados** en `src/lib/site.ts` (WhatsApp, email, redes, `whatsappLink()`, `NAV_LINKS`). Los beneficios siguen fijos en `benefitsData` de `Benefits.tsx`.
- **Estilos:** utilidades de Tailwind en línea. Los colores de marca se definen en el bloque `@theme` de `src/app/globals.css` (`brand-green` #15803d, `brand-light`, `brand-dark` → clases como `bg-brand-green`); usa siempre estos tokens para botones y acentos. Ahí mismo están el `scroll-padding-top` de la barra fija y el contorno `:focus-visible`.
- **Iconos:** `lucide-react` (Hero, Navigation, Services) y `react-icons/fa` (Contact, Footer).
- Imágenes en `public/`, renderizadas con `next/image` (con `sizes`). Las de Beneficios son WebP; las fotos de la galería están en `galleryData` de `Gallery.tsx`.
- **SEO:** metadata y Open Graph en `layout.tsx` (`metadataBase` = `SITE_URL`), `opengraph-image.jpg` + `.alt.txt`, `robots.ts`, `sitemap.ts` y JSON-LD `FoodEstablishment` en `page.tsx`. Si hay dominio propio, cambia `SITE_URL` en `src/lib/site.ts`.
- **Pagos:** pendientes de decidir (opción recomendada: Mercado Pago Checkout Pro con una ruta `app/api/`). Hoy el pago se acuerda por WhatsApp.

## Estilo de código

El dueño del proyecto mantiene el código y quiere entenderlo con facilidad. Todo cambio debe seguir el estilo existente:
- Componentes como `export default function Nombre(){ return( <> ... </> ); }`, con `'use client'` solo si hay estado o eventos.
- Clases de Tailwind directo en el JSX; sin librerías de UI, CSS-in-JS ni utilidades tipo `cn()`/`clsx`.
- Datos como constantes simples al inicio del archivo (p. ej. `benefitsData`, `galleryData`) recorridas con `.map()`.
- Comentarios cortos en español en el JSX (`{/* Logo */}`); componentes con nombre en inglés, textos y datos en español.
- Nada de abstracciones de más: código directo y legible aunque se repita un poco. Modifica el código existente en lugar de reescribirlo.

## Skills del proyecto

Hay skills instaladas a nivel de proyecto en `.agents/skills/` (enlazadas desde `.claude/skills/`, versionadas con `skills-lock.json`): `frontend-design`, `web-design-guidelines`, `vercel-react-best-practices`, `vercel-composition-patterns`, `deploy-to-vercel`, `writing-guidelines`. Se gestionan con `npx skills add|remove`.

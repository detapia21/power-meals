# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Proyecto

Landing page de una sola página para **Power Meals**, un servicio de meal prep saludable en Tecate, B.C. Todo el contenido visible está en español. No hay backend, base de datos ni formularios: los pedidos se hacen por WhatsApp/redes sociales.

`Notas Power Meals.txt` contiene los requisitos del negocio (secciones planeadas y peticiones pendientes: editar menús desde una herramienta externa sin tocar código, aceptar pagos en la página y que los pedidos lleguen a WhatsApp). Revísalo antes de planear funcionalidad nueva.

## Comandos

```bash
npm run dev      # servidor de desarrollo (Turbopack) en http://localhost:3000
npm run build    # build de producción; también corre el chequeo de TypeScript
npm run start    # sirve el build de producción
npx tsc --noEmit # solo chequeo de tipos
```

- No hay tests configurados.
- `npm run lint` está roto: ejecuta `next lint`, que se eliminó en Next.js 16. Para lint usa `npx eslint .` (o corrige el script). `eslint-config-next` sigue en 15.4.2 mientras `next` está en 16.x.

## Arquitectura

- **Next.js 16 (App Router) + React 19 + TypeScript estricto + Tailwind CSS v4.** Alias de imports: `@/*` → `src/*`.
- `src/app/layout.tsx` envuelve todo con `components/Navigation` (barra fija, por eso `body` tiene `pt-16`) y `components/Footer`.
- `src/app/page.tsx` es la única página real: importa y apila las secciones en orden (Hero → AboutUs → Benefits → Plans → Menu → Services → Contact).
- **Peculiaridad importante:** cada sección vive en `src/app/<Seccion>/page.tsx`, así que Next.js además las publica como rutas sueltas (`/Menu`, `/Plans`, etc.). Los componentes nuevos deben ir en `src/app/components/` (o `src/components/`), no como `page.tsx`.
- **Navegación por anclas:** Navigation y Footer enlazan a ids de sección (`#about`, `#benefits`, `#plans`, `#menu`, `#services`, `#contact`). Al agregar/renombrar una sección, actualiza el `id` y los enlaces en ambos componentes (el menú móvil de Navigation duplica la lista del menú de escritorio).
- **Contenido fijo en el código:** los datos del menú mensual están en la constante `MENU_DATA` de `Menu/page.tsx`; los beneficios en `benefitsData` de `Benefits/page.tsx`. Los enlaces de WhatsApp, Instagram y Facebook están repetidos en `Contact`, `Footer`, `Plans` y `Services` (no hay configuración central), así que cualquier cambio de contacto debe hacerse en todos.
- **Estilos:** utilidades de Tailwind en línea. Los colores de marca se definen en el bloque `@theme` de `src/app/globals.css` (`brand-green`, `brand-light`, `brand-dark` → clases como `bg-brand-green`). Algunos componentes usan directamente `green-600` de Tailwind en lugar de los tokens de marca. Los archivos `.css` junto a los componentes y `page.module.css` están vacíos.
- **Iconos:** `lucide-react` (Services) y `react-icons/fa` (Contact, Footer).
- Imágenes en `public/`, renderizadas con `next/image`.

## Skills del proyecto

Hay skills instaladas a nivel de proyecto en `.agents/skills/` (enlazadas desde `.claude/skills/`, versionadas con `skills-lock.json`): `frontend-design`, `web-design-guidelines`, `vercel-react-best-practices`, `vercel-composition-patterns`, `deploy-to-vercel`, `writing-guidelines`. Se gestionan con `npx skills add|remove`.

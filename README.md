# Power Meals

Página web de **Power Meals**, meal prep saludable en Tecate, B.C.

- Sitio publicado: https://powermeals.netlify.app/
- Hecho con Next.js 16, React 19, TypeScript y Tailwind CSS 4.
- Publicado en Netlify: cada `git push` a `main` actualiza el sitio en menos de un minuto.

## Editar el menú y los precios (sin tocar código)

El menú, los precios y las opciones del plan se editan en la hoja de Google
**[Power Meals – Contenido del sitio](https://docs.google.com/spreadsheets/d/1lMcO8uSl8vJ11G5XbBE9oF-dRuvjPK04kSCNf2Ha2so/)**.
Los cambios aparecen en el sitio en **unos 15 minutos**.

| Pestaña | Qué controla | Columnas |
| --- | --- | --- |
| **Menu** | Sección "Menú de …": una fila por platillo. Las semanas salen en el orden de la hoja. | `semana`, `fechas`, `dia`, `platillo`, `descripcion` |
| **Precios** | Tarjetas de precios en "Plan Semanal" y opciones del formulario de pedido. El precio puede ser un número (`850`) o un texto (`A Cotizar`). | `plan`, `precio`, `descripcion` |
| **Opciones** | Tarjetas de Proteínas, Carbohidratos y Vegetales: una fila por opción. | `categoria`, `porcion`, `opcion` |
| **Config** | Textos sueltos: `mes_menu` (título del menú), `nota_menu` (nota al pie), `cierre_pedidos` (aviso del formulario). | `clave`, `valor` |

Reglas para no romper nada:

- La hoja debe seguir compartida como **"Cualquier persona con el enlace → Lector"**.
- No borres ni cambies de orden las pestañas, ni cambies los títulos de la primera fila.
- En **Config** solo cambia la columna `valor`.
- Las filas a las que les falte el dato principal (platillo, precio, categoría) se ignoran.

Si la hoja no se puede leer, el sitio muestra los datos de respaldo de `src/data/fallback.ts`, así que nunca se queda vacío.
Si cambias mucho el contenido de la hoja, conviene actualizar también ese archivo.

## Pedidos

El formulario "Haz tu pedido" (`#pedido`) no guarda nada en un servidor: arma un mensaje con el pedido
y abre WhatsApp al **665 177 8000** con el texto ya escrito. El pago se confirma por WhatsApp
(transferencia o efectivo). Los pagos en línea están pendientes de decidir.

## Cambiar datos de contacto

WhatsApp, correo, Instagram, Facebook, el mensaje de WhatsApp y los enlaces del menú de navegación
están en **`src/lib/site.ts`**. Al cambiarlos ahí se actualizan en todo el sitio.

## Correr el proyecto en tu computadora

```bash
npm install      # solo la primera vez
npm run dev      # abre http://localhost:3000 (se actualiza al guardar)
```

Antes de hacer push a `main`:

```bash
npm run lint     # revisa el código
npm run build    # confirma que el sitio compila (también revisa los tipos)
npm run start    # opcional: sirve el build para revisarlo como en producción
```

## Estructura

```
src/
  app/
    layout.tsx          # estructura general, título y datos para Google/redes
    page.tsx            # la página: junta todas las secciones en orden
    globals.css         # colores de marca (brand-green, brand-light, brand-dark)
    opengraph-image.jpg # imagen que aparece al compartir el enlace
  components/
    Navigation.tsx      # barra de arriba
    Footer.tsx          # pie de página
    sections/           # una sección por archivo (Hero, AboutUs, Benefits, Plans,
                        # Gallery, Menu, Services, Order, Contact)
  lib/
    site.ts             # datos de contacto y enlace de la hoja
    content.ts          # lee la hoja de Google
  data/
    fallback.ts         # datos de respaldo si la hoja falla
public/                 # imágenes (logo, fotos de platillos, beneficios)
```

Para agregar una foto a la galería: guárdala en `public/` y agrega una línea en `galleryData` de
`src/components/sections/Gallery.tsx`.

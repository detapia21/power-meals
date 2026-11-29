# Pendientes de Power Meals

Última actualización: 28 de noviembre de 2026.

## 1. Comentarios de los clientes
- [ ] Anotar aquí lo que digan de los cambios (sitio: https://powermeals.netlify.app/).
- [ ] Juntar todos los ajustes y subirlos en **un solo push** (cada push gasta 15 de los 300 créditos del mes en Netlify).

## 2. Hoja de Google (no requiere tocar código)
- [ ] Poner el menú del mes actual en la pestaña **Menu** (sigue el de octubre).
- [ ] Cambiar `mes_menu` en la pestaña **Config**.
- [ ] Revisar que las opciones de Carbohidratos y Vegetales sean las reales.
- [ ] Comprobar que, al cambiar algo en la hoja, el sitio publicado se actualiza solo en ~15 minutos.
      Si no se actualiza, revisar la regeneración (ISR) en Netlify.

## 3. Netlify
- [ ] Revisar en Netlify → Billing / Usage qué plan tiene la cuenta (créditos o plan anterior) y cuántos créditos se llevan este mes.
- [ ] Usar `[skip ci]` en el mensaje de los commits que solo cambian documentación.

## 4. Pruebas en celular
- [ ] Llenar el formulario "Haz tu pedido" desde un celular y confirmar que abre WhatsApp con el mensaje (sin enviarlo).
- [ ] Revisar el menú móvil, la galería y las tarjetas de precios en pantalla chica.
- [ ] Compartir el enlace por WhatsApp/Facebook y revisar la vista previa (imagen y texto).
      Si Facebook muestra datos viejos: https://developers.facebook.com/tools/debug/

## 5. Decisiones pendientes
- [ ] **Pagos en línea (Fase 6):** opción recomendada Mercado Pago Checkout Pro. Requiere cuenta de Mercado Pago del negocio.
- [ ] **Dominio propio** (p. ej. powermeals.mx): si se compra, cambiar `SITE_URL` en `src/lib/site.ts`.
- [ ] **Foto para el Hero:** cuando haya una buena foto de platillos, puede reemplazar el logo.
- [ ] Más fotos para la galería (`galleryData` en `src/components/sections/Gallery.tsx`).
- [ ] ¿Quitar la skill `deploy-to-vercel`? No se usa porque el sitio está en Netlify.

## 6. Mantenimiento
- [ ] `npm install` reportó 13 vulnerabilidades en dependencias: revisar con `npm audit` (sin forzar `npm audit fix --force`).
- [ ] El paso 2 de "¿Cómo obtener tus meal preps?" dice "Contáctanos por DM o WhatsApp"; se podría mencionar el formulario.

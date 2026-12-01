# Sobremesa — cocina colombiana sin afán

Web conceptual de restaurante para el portafolio de DILNIC Studio. Su dirección de arte toma como referencia la plantilla Mello de Webflow (composición, ritmo y movimiento), con una identidad propia.

## Ejecutar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # versión de producción
```

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · GSAP con ScrollTrigger y SplitText · lucide-react. Las fuentes son locales y se cargan con `next/font/local`: Lilita One, Onest y Caveat.

## Dónde cambiar cada cosa

| Qué | Dónde |
|---|---|
| Dirección, teléfono, WhatsApp, correo, redes, horario (**datos de ejemplo**) | `src/datos/restaurante.ts` → `contacto`, `horario` |
| Platos, carta y precios (**de ejemplo**) | `src/datos/restaurante.ts` → `destacados`, `carta`, `antojos` |
| Momentos del día, zonas del local, reglas de la cocina | `src/datos/restaurante.ts` |
| Rutas y textos alternativos de las imágenes | `src/datos/imagenes.ts` |
| Archivos de imagen | `public/imagenes/` (ver `IMAGENES.md`) |
| Colores y tipografías | `src/app/globals.css` (`@theme`) y `src/app/layout.tsx` |

## Estructura

```
src/
  app/            layout, página y estilos globales
  datos/          contenido centralizado (restaurante e imágenes)
  lib/gsap.ts     registro de plugins + prefers-reduced-motion
  components/
    base/         Movimiento (Palabras, Aparecer, Brotar, Marquee), Doodles, Piezas
    secciones/    Encabezado, Hero, Franja, Destacados, Carta, Antojos, Reloj,
                  Manifiesto, Lugar, Reglas, Visita, Pie
```

La reserva abre una conversación de WhatsApp con un mensaje prellenado. No hay backend ni se simula ninguna confirmación.

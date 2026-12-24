# Óptima Ingeniería Estructural — Sitio Web Modular

Arquitectura estática 100% HTML, CSS y JS puros, organizada por bloques independientes y ensamblada con `armar.js` (cero frameworks pesados).

## Estructura del repositorio

- `estilos/` → Diseño global (`tokens.css`, `global.css`, `componentes.css`, `animaciones.css`) y `plantillas/` para familias de subpáginas.
- `js/` → Interactividad global (`navegacion.js`, `interacciones.js`, `formularios.js`).
- `imagenes/` → Carpeta única de imágenes espejada por sección (ver `GUIA-DE-IMAGENES.md`).
- `bloques/` → Piezas HTML independientes. Editas aquí = cambio local en una sola sección.
- `paginas/` → URLs públicas del sitio. Solo listan qué bloques ensamblar.

## Regla de fondos de pantalla por sección

Cada `<section class="bloque" data-tema="claro|oscuro">` soporta una foto de fondo opcional:
- **Sin foto:** no pongas `style="--fondo-img: ..."` y la sección quedará automáticamente en **blanco puro (`#FFFFFF`)** o **negro puro (`#000000`)**.
- **Con foto:** sube la imagen en su carpeta dentro de `imagenes/` y agrega al `<section>`:
  `style="--fondo-img: url('/imagenes/inicio/00-hero/fondo.webp');"`

## Cómo compilar y ver en local

```bash
npm run build
npx serve dist
```

## Publicación en Cloudflare Pages

1. Conecta este repositorio de GitHub a Cloudflare Pages.
2. **Build command:** `npm run build`
3. **Build output directory:** `dist`

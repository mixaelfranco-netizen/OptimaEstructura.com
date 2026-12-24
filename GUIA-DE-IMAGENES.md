# Guía de Imágenes — Óptima Ingeniería Estructural

Todas las imágenes viven en una sola carpeta raíz: `imagenes/`.
Cuando subas una foto, usa de preferencia formato `.webp` (ligero y rápido para SEO) con el nombre sugerido abajo.

## 1. Marca (`imagenes/marca/`)
- `logo-claro.svg` (o `logo-claro.webp`) → Logo para fondo blanco.
- `logo-oscuro.svg` (o `logo-oscuro.webp`) → Logo para fondo negro.
- `favicon.svg` → Ícono de pestaña del navegador.
*(Si subes `.webp` en lugar de `.svg`, solo actualiza la extensión en `bloques/globales/header.html`.)*

## 2. Inicio (`imagenes/inicio/`)
Para activar una foto de fondo en cualquier sección, agrega `style="--fondo-img: url('...');"` en el `<section>` correspondiente (viene indicado en un comentario arriba de cada sección):

| Carpeta | Nombre sugerido | Bloque HTML que la usa |
| :--- | :--- | :--- |
| `imagenes/inicio/00-hero/` | `fondo.webp` | `bloques/inicio/00-hero.html` |
| `imagenes/inicio/01-criterio-estructural/` | `fondo.webp` | `bloques/inicio/01-criterio-estructural.html` |
| `imagenes/inicio/02-servicios/` | `fondo.webp` | `bloques/inicio/02-servicios.html` |
| `imagenes/inicio/03-bim/` | `fondo.webp` | `bloques/inicio/03-bim.html` |
| `imagenes/inicio/03-bim/modelos/` | `modelo-01.webp` … `modelo-05.webp` | `bloques/inicio/03-bim.html` |
| `imagenes/inicio/03-bim/logos/` | `revit.svg`, `navisworks.svg`, `autodesk.svg`, `cype.svg`, `openbim.svg`, `bentley.svg` | `bloques/inicio/03-bim.html` y `bloques/bim/flujo-software.html` |
| `imagenes/inicio/04-proyectos/` | `fondo.webp` | `bloques/inicio/04-proyectos.html` |
| `imagenes/inicio/04-proyectos/portadas/` | `obra-01.webp` … `obra-04.webp` | `bloques/inicio/04-proyectos.html` |
| `imagenes/inicio/05-blog/` | `fondo.webp` | `bloques/inicio/05-blog.html` |
| `imagenes/inicio/06-contacto/` | `fondo.webp` | `bloques/inicio/06-contacto.html` |

## 3. Subpáginas
- **Servicios:** `imagenes/servicios/fondo.webp` y subcarpetas `diseno-estructural/`, `residencias/`, `naves-y-acero/`, `sismica-y-viento/`, `supervision/`, `ampliaciones/` (`fondo.webp`, `detalle-01.webp`, `detalle-02.webp`).
- **BIM:** `imagenes/bim/fondo.webp` y renders en `imagenes/bim/`.
- **Proyectos:** una subcarpeta por obra dentro de `imagenes/proyectos/[nombre-obra]/` (`portada.webp`, `foto-01.webp`, `foto-02.webp`).
- **Blog:** una subcarpeta por artículo dentro de `imagenes/blog/[nombre-articulo]/` (`portada.webp`, `figura-01.webp`).
- **Bolsa de trabajo:** `imagenes/bolsa-de-trabajo/fondo.webp` (opcional).
- **Contacto:** `imagenes/contacto/fondo.webp` (opcional).

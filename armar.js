const fs = require('fs');
const path = require('path');

const RAIZ = __dirname;
const DIR_PAGINAS = path.join(RAIZ, 'paginas');
const DIR_SALIDA = path.join(RAIZ, 'dist');
const CARPETAS_ESTATICAS = ['estilos', 'js', 'imagenes'];

/**
 * Reemplaza directivas <!-- @incluir: ruta/al/bloque.html --> de forma recursiva.
 */
function resolverInclusiones(html, archivoActual) {
  const patron = /<!--\s*@incluir:\s*([^\s]+)\s*-->/g;
  return html.replace(patron, (_, rutaRelativa) => {
    const rutaBloque = path.join(RAIZ, rutaRelativa);
    if (!fs.existsSync(rutaBloque)) {
      console.warn(`[AVISO] No se encontró el bloque: ${rutaRelativa} (en ${archivoActual})`);
      return `<!-- Bloque no encontrado: ${rutaRelativa} -->`;
    }
    const contenido = fs.readFileSync(rutaBloque, 'utf8');
    return resolverInclusiones(contenido, rutaRelativa);
  });
}

/**
 * Recorre paginas/ manteniendo la estructura exacta de URLs (/servicios/, /bim/, etc.).
 */
function procesarPaginas(dirOrigen, dirDestino) {
  if (!fs.existsSync(dirOrigen)) return;
  fs.mkdirSync(dirDestino, { recursive: true });

  for (const item of fs.readdirSync(dirOrigen, { withFileTypes: true })) {
    const origen = path.join(dirOrigen, item.name);
    const destino = path.join(dirDestino, item.name);

    if (item.isDirectory()) {
      procesarPaginas(origen, destino);
    } else if (item.name.endsWith('.html')) {
      const crudo = fs.readFileSync(origen, 'utf8');
      const ensamblado = resolverInclusiones(crudo, path.relative(RAIZ, origen));
      fs.writeFileSync(destino, ensamblado, 'utf8');
      console.log(`✓ ${path.relative(DIR_SALIDA, destino)}`);
    } else {
      fs.copyFileSync(origen, destino);
    }
  }
}

// 1. Limpia dist/
fs.rmSync(DIR_SALIDA, { recursive: true, force: true });
fs.mkdirSync(DIR_SALIDA, { recursive: true });

// 2. Copia estilos/, js/ e imagenes/ (omitiendo archivos .gitkeep)
for (const carpeta of CARPETAS_ESTATICAS) {
  const origen = path.join(RAIZ, carpeta);
  if (fs.existsSync(origen)) {
    fs.cpSync(origen, path.join(DIR_SALIDA, carpeta), {
      recursive: true,
      filter: (src) => path.basename(src) !== '.gitkeep'
    });
  }
}

// 3. Ensambla todas las páginas HTML
procesarPaginas(DIR_PAGINAS, DIR_SALIDA);
console.log('\nSitio armado correctamente en /dist');

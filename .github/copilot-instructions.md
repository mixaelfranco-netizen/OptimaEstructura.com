# Instrucciones de arquitectura — Óptima Ingeniería Estructural

Respeta estrictamente la arquitectura y filosofía actual del repositorio en cualquier cambio:

## 1. Filosofía técnica (cero sobrecarga)
- Este es un sitio estático modular escrito en **HTML, CSS y JavaScript puro (vanilla)**.
- **No instales dependencias npm**, librerías externas, frameworks ni preprocesadores (nada de React, Tailwind, Bootstrap, jQuery, Sass ni bundlers adicionales).
- Mantén el ensamblador actual `armar.js` y el script `npm run build` sin cambiar la arquitectura de compilación ni el flujo de despliegue en Cloudflare.

## 2. Estructura de carpetas
- **HTML modular:** edita únicamente los bloques correspondientes dentro de `bloques/` (globales y por sección) y las plantillas/páginas existentes; no dupliques código global en páginas individuales.
- **Estilos:** reutiliza siempre las variables CSS existentes en `estilos/tokens.css` y conserva la separación en `estilos/componentes.css` y hojas actuales. No agregues estilos inline innecesarios si pueden vivir en CSS.
- **JavaScript:** mantén scripts ligeros, claros y encapsulados dentro de `js/`.
- **Imágenes y marca:** respeta la organización por sección dentro de `imagenes/` y **nunca modifiques, simplifiques ni reemplaces los SVG de `imagenes/marca/`** salvo instrucción explícita.
- **Salida compilada:** no subas ni modifiques manualmente archivos dentro de `dist/`.

## 3. Estética y criterio de edición
- Conserva la línea visual corporativa minimalista, tipografía limpia y el comportamiento claro/oscuro del sitio.
- Haz **cambios quirúrgicos**: modifica solo los archivos estrictamente necesarios para la tarea solicitada, sin refactorizar ni renombrar código no relacionado.

## 4. Verificación obligatoria antes de entregar el PR
- Ejecuta `npm run build` y confirma que todas las rutas en `/dist` se generen sin errores.
- En la descripción del Pull Request, lista brevemente los archivos modificados y por qué se tocó cada uno.
 

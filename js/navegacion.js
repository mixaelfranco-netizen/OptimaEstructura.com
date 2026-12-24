(() => {
  const header = document.getElementById('site-header');
  const nav = document.getElementById('header-nav');
  const btnMovil = document.getElementById('btn-menu-movil');
  const navLateral = document.getElementById('nav-lateral');
  const bloques = Array.from(document.querySelectorAll('main > .bloque[data-tema]'));

  // 1. Menú móvil
  if (btnMovil && nav) {
    btnMovil.addEventListener('click', () => {
      const abierto = nav.classList.toggle('abierto');
      btnMovil.setAttribute('aria-expanded', String(abierto));
      btnMovil.textContent = abierto ? 'Cerrar' : 'Menú';
    });

    nav.querySelectorAll('a').forEach((enlace) => {
      enlace.addEventListener('click', () => {
        nav.classList.remove('abierto');
        btnMovil.setAttribute('aria-expanded', 'false');
        btnMovil.textContent = 'Menú';
      });
    });
  }

  // 2. Marcar ruta actual en el menú superior
  const rutaActual = window.location.pathname;
  if (nav) {
    nav.querySelectorAll('a').forEach((a) => {
      const href = a.getAttribute('href');
      if (href && href !== '/' && rutaActual.startsWith(href)) {
        a.setAttribute('aria-current', 'page');
      }
    });
  }

  // 3. Adaptar tema claro/oscuro del header y los puntos laterales según el scroll
  const actualizarTema = () => {
    const referenciaY = (header ? header.offsetHeight : 78) + 24;
    let bloqueActivo = bloques[0];

    for (const bloque of bloques) {
      const rect = bloque.getBoundingClientRect();
      if (rect.top <= referenciaY && rect.bottom > referenciaY) {
        bloqueActivo = bloque;
        break;
      }
    }

    if (!bloqueActivo) return;
    const esOscuro = bloqueActivo.dataset.tema === 'oscuro';
    header?.classList.toggle('en-oscuro', esOscuro);
    navLateral?.classList.toggle('en-oscuro', esOscuro);

    // Actualizar punto activo en navegación lateral (Inicio)
    if (navLateral && bloqueActivo.id) {
      navLateral.querySelectorAll('a').forEach((link) => {
        link.classList.toggle('activo', link.dataset.seccion === bloqueActivo.id);
      });
    }
  };

  window.addEventListener('scroll', actualizarTema, { passive: true });
  window.addEventListener('resize', actualizarTema);
  actualizarTema();
})();

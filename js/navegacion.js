(() => {
  const header = document.getElementById('site-header');
  const nav = document.getElementById('header-nav');
  const btnMovil = document.getElementById('btn-menu-movil');
  const menuMovil = document.getElementById('menu-movil');
  const btnCerrar = document.getElementById('btn-cerrar-menu');
  const navLateral = document.getElementById('nav-lateral');
  const bloques = Array.from(document.querySelectorAll('main > .bloque[data-tema]'));

  // 1. Menú móvil a pantalla completa
  const setMenuAbierto = (abierto) => {
    if (!menuMovil || !btnMovil) return;
    menuMovil.classList.toggle('abierto', abierto);
    menuMovil.setAttribute('aria-hidden', String(!abierto));
    btnMovil.setAttribute('aria-expanded', String(abierto));
    document.body.classList.toggle('menu-abierto', abierto);
  };

  if (btnMovil && menuMovil) {
    btnMovil.addEventListener('click', () => {
      const estaAbierto = menuMovil.classList.contains('abierto');
      setMenuAbierto(!estaAbierto);
    });

    btnCerrar?.addEventListener('click', () => setMenuAbierto(false));

    menuMovil.querySelectorAll('a').forEach((enlace) => {
      enlace.addEventListener('click', () => setMenuAbierto(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuMovil.classList.contains('abierto')) {
        setMenuAbierto(false);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 960 && menuMovil.classList.contains('abierto')) {
        setMenuAbierto(false);
      }
    });
  }

  // 2. Marcar ruta actual en el menú de escritorio y en el menú móvil
  const rutaActual = window.location.pathname;
  const marcarActivos = (contenedor) => {
    if (!contenedor) return;
    contenedor.querySelectorAll('a').forEach((a) => {
      const href = a.getAttribute('href');
      if (!href) return;
      const coincide = href === '/'
        ? rutaActual === '/' || rutaActual === '/index.html'
        : rutaActual.startsWith(href);
      if (coincide) {
        a.setAttribute('aria-current', 'page');
      }
    });
  };

  marcarActivos(nav);
  marcarActivos(menuMovil?.querySelector('.menu-movil-nav'));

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

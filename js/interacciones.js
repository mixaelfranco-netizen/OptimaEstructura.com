(() => {
  // 1. Efecto spotlight Gemini × Óptima en tarjetas de servicios
  document.querySelectorAll('.svc-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  // 2. Losa tipo mesh isométrica con flexión dinámica (Servicio 01)
  document.querySelectorAll('.mesh-svg').forEach((svg) => {
    const N = 6;
    const ns = 'http://www.w3.org/2000/svg';
    const card = svg.closest('.svc-card');
    let hovered = false;

    card?.addEventListener('mouseenter', () => { hovered = true; });
    card?.addEventListener('mouseleave', () => { hovered = false; });

    const lines = [];
    for (let i = 0; i <= N; i++) {
      for (let j = 0; j < N; j++) {
        const el1 = document.createElementNS(ns, 'line');
        el1.setAttribute('stroke-width', '1.25');
        svg.appendChild(el1);
        lines.push({ u1: i / N, v1: j / N, u2: i / N, v2: (j + 1) / N, el: el1 });

        const el2 = document.createElementNS(ns, 'line');
        el2.setAttribute('stroke-width', '1.25');
        svg.appendChild(el2);
        lines.push({ u1: j / N, v1: i / N, u2: (j + 1) / N, v2: i / N, el: el2 });
      }
    }

    const project = (u, v, amp) => {
      const def = Math.sin(Math.PI * u) * Math.sin(Math.PI * v);
      const z = def * amp;
      const x = 114 + (u - v) * 84;
      const y = 26 + (u + v) * 42 + z;
      return { x, y, def };
    };

    const lerpColor = (t) => {
      const r = Math.round(0 + (225 - 0) * t);
      const g = Math.round(87 + (6 - 87) * t);
      const b = Math.round(255 + (19 - 255) * t);
      return `rgb(${r},${g},${b})`;
    };

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let t = 0;

    const draw = () => {
      const targetAmp = hovered ? 24 : 15;
      const amp = reduced ? 16 : 6 + (Math.sin(t) * 0.5 + 0.5) * targetAmp;

      for (const seg of lines) {
        const p1 = project(seg.u1, seg.v1, amp);
        const p2 = project(seg.u2, seg.v2, amp);
        seg.el.setAttribute('x1', p1.x.toFixed(1));
        seg.el.setAttribute('y1', p1.y.toFixed(1));
        seg.el.setAttribute('x2', p2.x.toFixed(1));
        seg.el.setAttribute('y2', p2.y.toFixed(1));
        const heat = Math.min(1, ((p1.def + p2.def) * 0.5) * (amp / 22));
        seg.el.setAttribute('stroke', lerpColor(heat));
      }

      if (!reduced) {
        t += hovered ? 0.055 : 0.025;
        requestAnimationFrame(draw);
      }
    };
    draw();
  });

  // 3. Visor interactivo BIM (Inicio)
  const bimBtns = Array.from(document.querySelectorAll('.bim-btn'));
  const bimTitulo = document.getElementById('bim-visor-titulo');
  const bimContador = document.getElementById('bim-visor-contador');
  const btnPrev = document.getElementById('bim-prev');
  const btnNext = document.getElementById('bim-next');

  if (bimBtns.length) {
    let indice = 0;
    const seleccionar = (nuevo) => {
      indice = (nuevo + bimBtns.length) % bimBtns.length;
      bimBtns.forEach((btn, i) => btn.classList.toggle('activo', i === indice));
      const activo = bimBtns[indice];
      if (bimTitulo) bimTitulo.textContent = activo.dataset.modelo || '';
      if (bimContador) bimContador.textContent = `0${indice + 1} / 0${bimBtns.length}`;
    };

    bimBtns.forEach((btn, i) => btn.addEventListener('click', () => seleccionar(i)));
    btnPrev?.addEventListener('click', () => seleccionar(indice - 1));
    btnNext?.addEventListener('click', () => seleccionar(indice + 1));
  }

  // 4. Filtros de categoría (Proyectos y Blog)
  document.querySelectorAll('[data-filtros]').forEach((barra) => {
    const objetivo = document.querySelector(barra.dataset.filtros);
    if (!objetivo) return;
    const botones = Array.from(barra.querySelectorAll('.filtro-btn'));
    const tarjetas = Array.from(objetivo.querySelectorAll('[data-categoria]'));

    botones.forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.dataset.filtro;
        botones.forEach((b) => b.classList.toggle('activo', b === btn));
        tarjetas.forEach((card) => {
          const coincide = cat === 'todos' || card.dataset.categoria === cat;
          card.style.display = coincide ? '' : 'none';
        });
      });
    });
  });

  // 5. Barra de progreso de lectura (Artículos del blog)
  const barraLectura = document.getElementById('barra-lectura');
  if (barraLectura) {
    const actualizarProgreso = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      barraLectura.style.width = `${pct}%`;
    };
    window.addEventListener('scroll', actualizarProgreso, { passive: true });
    actualizarProgreso();
  }
})();

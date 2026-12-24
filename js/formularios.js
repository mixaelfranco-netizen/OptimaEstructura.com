(() => {
  // Manejo unificado de formularios (Contacto y Bolsa de Trabajo) con Web3Forms
  document.querySelectorAll('form[data-web3forms]').forEach((form) => {
    const estado = form.querySelector('.form-estado');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const accessKey = form.querySelector('input[name="access_key"]')?.value || '';

      if (!accessKey || accessKey.includes('TU_LLAVE')) {
        if (estado) {
          estado.textContent = 'Configura tu clave de Web3Forms en este formulario para activar el envío.';
        }
        return;
      }

      if (estado) estado.textContent = 'Enviando solicitud...';

      try {
        const respuesta = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: new FormData(form)
        });
        const datos = await respuesta.json();

        if (datos.success) {
          if (estado) estado.textContent = 'Recibido correctamente. Nuestro equipo te contactará a la brevedad.';
          form.reset();
        } else {
          if (estado) estado.textContent = 'No se pudo enviar. Intenta de nuevo o escríbenos por WhatsApp.';
        }
      } catch {
        if (estado) estado.textContent = 'Error de conexión. Intenta nuevamente.';
      }
    });
  });
})();

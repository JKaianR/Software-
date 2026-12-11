// Modal de confirmación para limpiar el formulario

const dialogo = document.querySelector('#confirmacion');
const formulario = document.querySelector('#producto');

document.querySelector('#limpiar').onclick = () => {
  dialogo.returnValue = 'cancelar';
  dialogo.showModal();
};
dialogo.addEventListener('close', () => {
  if (dialogo.returnValue === 'confirmar') formulario.reset();
});

// app.js: ejecutar después de cargar el HTML.
// Almacena los registros y valida el envío del formulario
const registros = [];
const form = document.querySelector('#producto');
const estado = document.querySelector('#estado');
form.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const datos = Object.fromEntries(new FormData(form));
  if (!datos.nombre.trim()) {
    estado.textContent = 'Escriba un nombre válido.';
    return;
  }
  registros.push(datos);
  estado.textContent = `Registro guardado: ${datos.nombre}`;
});

// Acciones de botones según data-accion
document.querySelectorAll('[data-accion]').forEach(boton => {
  boton.addEventListener('click', () => {
    switch (boton.dataset.accion) {
      case 'nuevo':
        document.querySelector('#limpiar').click(); break;
      case 'guardar': form.requestSubmit(); break;
      case 'ayuda': alert('Complete los campos y pulse Guardar.');
    }
  });
});

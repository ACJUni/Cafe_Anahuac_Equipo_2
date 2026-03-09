// =====================
// RELOJ EN TIEMPO REAL
// =====================
function actualizarReloj() {
  const ahora = new Date();

  const dias = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
  const meses = ['enero','febrero','marzo','abril','mayo','junio',
                 'julio','agosto','septiembre','octubre','noviembre','diciembre'];

  const diaSemana = dias[ahora.getDay()];
  const dia = ahora.getDate();
  const mes = meses[ahora.getMonth()];
  const año = ahora.getFullYear();

  let horas = ahora.getHours();
  let minutos = ahora.getMinutes();
  let segundos = ahora.getSeconds();
  const ampm = horas >= 12 ? 'PM' : 'AM';

  horas = horas % 12 || 12;
  minutos = minutos < 10 ? '0' + minutos : minutos;
  segundos = segundos < 10 ? '0' + segundos : segundos;

  const texto = `${diaSemana}, ${dia} de ${mes} de ${año} — ${horas}:${minutos}:${segundos} ${ampm}`;
  const reloj = document.getElementById('reloj');
  if (reloj) reloj.textContent = texto;
}

setInterval(actualizarReloj, 1000);
actualizarReloj();

// =====================
// BXSLIDER
// =====================
$(document).ready(function () {
  if ($('.bxslider').length) {
    $('.bxslider').bxSlider({
      auto: true,
      speed: 800,
      pause: 3000,
      mode: 'fade',
      captions: false
    });
  }
});

// =====================
// IR ARRIBA
// =====================
function irArriba() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// =====================
// FORMULARIO CONTACTO
// =====================
function validarFormulario() {
  const nombre    = document.getElementById('nombre').value.trim();
  const email     = document.getElementById('email').value.trim();
  const telefono  = document.getElementById('telefono').value.trim();
  const asunto    = document.getElementById('asunto').value;
  const mensaje   = document.getElementById('mensaje').value.trim();
  const resultado = document.getElementById('mensaje-resultado');

  resultado.style.display = 'none';
  resultado.className = '';

  if (nombre === '' || email === '' || asunto === '' || mensaje === '') {
    mostrarMensaje('⚠️ Por favor llena todos los campos obligatorios (*).', 'error');
    return;
  }

  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexEmail.test(email)) {
    mostrarMensaje('⚠️ El correo electrónico no tiene un formato válido.', 'error');
    return;
  }

  if (telefono !== '') {
    const regexTel = /^\d{10}$/;
    if (!regexTel.test(telefono)) {
      mostrarMensaje('⚠️ El teléfono debe tener exactamente 10 dígitos numéricos.', 'error');
      return;
    }
  }

  if (mensaje.length < 10) {
    mostrarMensaje('⚠️ El mensaje debe tener al menos 10 caracteres.', 'error');
    return;
  }

  mostrarMensaje(
    `✅ ¡Gracias, ${nombre}! Tu mensaje ha sido enviado correctamente. Te contactaremos pronto a ${email}.`,
    'exito'
  );

  document.getElementById('nombre').value   = '';
  document.getElementById('email').value    = '';
  document.getElementById('telefono').value = '';
  document.getElementById('asunto').value   = '';
  document.getElementById('mensaje').value  = '';
}

function mostrarMensaje(texto, tipo) {
  const div = document.getElementById('mensaje-resultado');
  div.textContent = texto;
  div.className = tipo;
  div.style.display = 'block';
  div.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
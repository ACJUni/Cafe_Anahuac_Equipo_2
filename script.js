// RELOJ EN TIEMPO REAL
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
  document.getElementById('reloj').textContent = texto;
}

setInterval(actualizarReloj, 1000);
actualizarReloj();

// BXSLIDER
$(document).ready(function () {
  $('.bxslider').bxSlider({
    auto: true,
    speed: 800,
    pause: 3000,
    mode: 'fade',
    captions: false
  });
});

// IR ARRIBA
function irArriba() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
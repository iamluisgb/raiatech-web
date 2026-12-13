// Solo para la portada (index.html).
// 1. Visual del producto (#demo): sin JS o con prefers-reduced-motion se queda quieto en
//    «Esperando aprobación». Con movimiento, al verse repite el circuito (entra la factura, se
//    ilumina el nodo, aparece la propuesta, se aprueba y la traza se completa) con un botón de
//    pausa. Se para solo si la persona toca la traza.
// 2. Formulario #piloto: no hay servidor, así que prepara el correo a hola@raiatech.com con los
//    campos y abre el programa de correo. Sin JS queda el enlace de correo de al lado.
(function () {
  var demo = document.getElementById('demo');
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (demo && !quieto && 'IntersectionObserver' in window) {
    var pasos = demo.querySelectorAll('#demo-traza li');
    var estado = document.getElementById('demo-estado');
    var nodo = document.getElementById('nodo-factura');
    var aprobar = document.getElementById('demo-aprobar');
    var timers = [], parado = false, visible = false, enMarcha = false;

    function marca(n) { for (var i = 0; i < pasos.length; i++) { pasos[i].className = i < n ? 'hecho' : 'espera'; } }
    function pon(texto, bien) { estado.textContent = texto; estado.className = bien ? 'estado bien' : 'estado'; }
    function luz(si) { nodo.setAttribute('class', si ? 'nodo ac' : 'nodo'); }
    // [ms, pasos dados, estado, nodo encendido, propuesta visible, aprobar pulsado]
    var guion = [
      [0, 0, 'Esperando aprobación', false, false, false],
      [500, 1, null, false, false, false],
      [1000, 2, null, false, false, false],
      [1500, 3, null, true, false, false],
      [2100, 4, 'Esperando aprobación', true, true, false],
      [3400, 5, 'Aprobada', true, true, true],
      [4100, 6, 'Escrita', true, true, false],
      [4800, 7, 'Verificada', true, true, false]
    ];
    var VUELTA = 7600;
    function vuelta() {
      guion.forEach(function (g) {
        timers.push(setTimeout(function () {
          marca(g[1]); luz(g[3]);
          demo.classList.toggle('antes', !g[4]);
          aprobar.classList.toggle('pulsado', g[5]);
          if (g[2]) pon(g[2], g[2] === 'Verificada');
        }, g[0]));
      });
      timers.push(setTimeout(vuelta, VUELTA));
    }
    function arranca() { if (enMarcha || parado || !visible) return; enMarcha = true; vuelta(); }
    function para() {
      timers.forEach(clearTimeout); timers = []; enMarcha = false;
      // Al parar, se queda el final del circuito completo y legible.
      marca(7); luz(true); demo.classList.remove('antes'); aprobar.classList.remove('pulsado'); pon('Verificada', true);
    }

    var pie = demo.querySelector('.demo-pie');
    var boton = document.createElement('button');
    boton.type = 'button'; boton.className = 'pausa';
    function etiqueta() { boton.textContent = parado ? 'Reproducir' : 'Pausar'; boton.setAttribute('aria-label', parado ? 'Reproducir la animación del ejemplo' : 'Pausar la animación del ejemplo'); }
    etiqueta();
    boton.addEventListener('click', function () { parado = !parado; etiqueta(); if (parado) para(); else arranca(); });
    pie.appendChild(boton);
    demo.querySelector('#demo-traza').addEventListener('click', function () { if (!parado) { parado = true; etiqueta(); para(); } });

    new IntersectionObserver(function (es) {
      visible = es[0].isIntersecting;
      if (visible) arranca(); else if (enMarcha) { timers.forEach(clearTimeout); timers = []; enMarcha = false; }
    }, { threshold: 0.35 }).observe(demo);
  }

  var form = document.getElementById('piloto');
  if (form) {
    var aviso = document.getElementById('piloto-estado');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        var mal = form.querySelector(':invalid');
        aviso.textContent = 'Falta tu nombre, un correo válido o la tarea que se repite.';
        if (mal) mal.focus();
        return;
      }
      var v = function (n) { return form.elements[n].value.trim(); };
      var cuerpo = 'Nombre: ' + v('nombre') + '\nEmpresa: ' + v('empresa') + '\nCorreo: ' + v('correo') +
        '\nCuántos somos: ' + v('cuantos') + '\n\n¿Qué tarea se repite?\n' + v('tarea') + '\n';
      var asunto = 'Solicitud de piloto' + (v('empresa') ? ' · ' + v('empresa') : '');
      location.href = 'mailto:hola@raiatech.com?subject=' + encodeURIComponent(asunto) + '&body=' + encodeURIComponent(cuerpo);
      aviso.textContent = 'Se ha abierto tu correo con el mensaje listo: envíalo y te contestamos en 48 horas. Si no se abre, escríbenos a hola@raiatech.com.';
    });
  }
})();

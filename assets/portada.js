// Solo para la portada (index.html).
// 1. Visual del producto (#demo): el HTML trae el paso 4 (la propuesta espera aprobación), que es lo que
//    se ve sin JS o con prefers-reduced-motion. Con movimiento, al verse repite el circuito sincronizado
//    entre grafo, tarjeta y traza (llega el correo → se ilumina el camino → propuesta → aprobada → escrita
//    → verificada), con un botón de pausa que lo congela donde está. Se para si la persona toca la traza.
//    Cada pieza con data-desde/data-hasta recibe .on cuando el paso cae en su tramo.
// 2. Formulario #piloto: no hay servidor, así que prepara el correo a hola@raiatech.com con los
//    campos y abre el programa de correo. Sin JS queda el enlace de correo de al lado.
// 3. Circuito de #como: el HTML trae las figuras completas (sin JS o con prefers-reduced-motion no se
//    mueve nada). Con movimiento, la animación es CSS (.anima) y .quieta la congela fuera de la vista
//    o con el botón de pausa.
(function () {
  var demo = document.getElementById('demo');
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (demo && !quieto && 'IntersectionObserver' in window) {
    var pasos = demo.querySelectorAll('#demo-traza li');
    var partes = demo.querySelectorAll('[data-desde]');
    var estado = document.getElementById('demo-estado');
    var aprobar = document.getElementById('demo-aprobar');
    var ESTADO = { 5: ['Aprobada', ''], 6: ['Escrita', ''], 7: ['Verificada', ' bien'] };
    // [ms desde el inicio de la vuelta, paso]; el paso -1 es la pulsación de Aprobar.
    var guion = [[0, 0], [500, 1], [1200, 2], [1900, 3], [2700, 4], [4300, -1], [4700, 5], [5600, 6], [6500, 7]];
    var VUELTA = 9200;
    var timers = [], parado = false, visible = false, enMarcha = false, sig = 0;

    function aplica(n) {
      demo.setAttribute('data-paso', n);
      for (var i = 0; i < partes.length; i++) {
        var d = +partes[i].getAttribute('data-desde'), h = partes[i].getAttribute('data-hasta');
        partes[i].classList.toggle('on', n >= d && n < (h === null ? 99 : +h));
      }
      for (var j = 0; j < pasos.length; j++) pasos[j].className = j < n ? (j === n - 1 && n < 7 ? 'hecho actual' : 'hecho') : 'espera';
      var e = ESTADO[n] || ['Esperando aprobación', ' toca'];
      estado.textContent = e[0]; estado.className = 'estado suave' + e[1];
      aprobar.classList.remove('pulsado');
    }
    function limpia() { timers.forEach(clearTimeout); timers = []; enMarcha = false; }
    function vuelta(i0) {
      var t0 = guion[i0][0];
      for (var i = i0; i < guion.length; i++) (function (i) {
        timers.push(setTimeout(function () {
          sig = i + 1;
          if (guion[i][1] < 0) aprobar.classList.add('pulsado'); else aplica(guion[i][1]);
        }, guion[i][0] - t0));
      })(i);
      timers.push(setTimeout(function () { sig = 0; vuelta(0); }, VUELTA - t0));
    }
    function arranca() {
      if (enMarcha || parado || !visible) return;
      enMarcha = true; demo.classList.add('anima'); demo.classList.remove('pausada');
      vuelta(sig < guion.length ? sig : 0);
    }
    function congela() { limpia(); demo.classList.add('pausada'); }

    var pie = demo.querySelector('.demo-pie');
    var boton = document.createElement('button');
    boton.type = 'button'; boton.className = 'pausa';
    function etiqueta() { boton.textContent = parado ? 'Reproducir' : 'Pausar'; boton.setAttribute('aria-label', parado ? 'Reproducir la animación del ejemplo' : 'Pausar la animación del ejemplo'); }
    etiqueta();
    boton.addEventListener('click', function () { parado = !parado; etiqueta(); if (parado) congela(); else arranca(); });
    pie.appendChild(boton);
    demo.querySelector('#demo-traza').addEventListener('click', function () { if (!parado) { parado = true; etiqueta(); congela(); } });

    new IntersectionObserver(function (es) {
      visible = es[0].isIntersecting;
      if (visible) arranca(); else if (enMarcha) congela();
    }, { threshold: 0.3 }).observe(demo);
  }

  var circuito = document.getElementById('circuito');
  if (circuito && !quieto && 'IntersectionObserver' in window) {
    var cParado = false, cVisible = false;
    var cBoton = document.createElement('button');
    cBoton.type = 'button'; cBoton.className = 'pausa';
    var cPinta = function () {
      circuito.classList.toggle('quieta', cParado || !cVisible);
      cBoton.textContent = cParado ? 'Reproducir' : 'Pausar';
      cBoton.setAttribute('aria-label', cParado ? 'Reproducir la animación del circuito' : 'Pausar la animación del circuito');
    };
    cBoton.addEventListener('click', function () { cParado = !cParado; cPinta(); });
    circuito.insertAdjacentElement('afterend', cBoton);
    new IntersectionObserver(function (es) {
      cVisible = es[es.length - 1].isIntersecting;
      if (cVisible) circuito.classList.add('anima');
      cPinta();
    }, { threshold: 0.15 }).observe(circuito);
    cPinta();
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

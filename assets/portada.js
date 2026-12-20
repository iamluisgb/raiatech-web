// Solo para la portada (index.html).
// 1. Visual del producto (#demo): el HTML trae el paso 4 (la propuesta espera aprobación), que es lo que
//    se ve sin JS o con prefers-reduced-motion. Con movimiento, al verse repite el circuito sincronizado
//    entre grafo, tarjeta y traza (llega el correo → se ilumina el camino → propuesta → aprobada → escrita
//    → verificada), con un botón de pausa que lo congela donde está. Se para si la persona toca la traza.
//    Cada pieza con data-desde/data-hasta recibe .on cuando el paso cae en su tramo.
// 2. Formulario #piloto: no hay servidor, así que prepara el correo a hola@raiatech.com con los
//    campos y abre el programa de correo. Sin JS queda el enlace de correo de al lado.
// 3. Circuito de #como: el HTML trae las figuras completas (sin JS o con prefers-reduced-motion no se
//    mueve nada). Con movimiento, una secuencia en bucle cuenta los cuatro pasos en orden y la vuelta a 01.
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
  if (circuito && !quieto && 'IntersectionObserver' in window && circuito.animate) {
    // Cada figura tiene su pista, en segundos desde que le toca: empieza y acaba en la figura completa.
    // En escritorio las cuatro pistas van seguidas en una vuelta de VUELTA_C s (INICIO marca la entrada de
    // cada una); en una columna no caben juntas, así que cada figura repite la suya (SOLA s) mientras se ve.
    var VUELTA_C = 14, INICIO = [0.2, 3.2, 5.4, 10.1], SOLA = [6, 5, 8, 6.4];
    var columna = matchMedia('(max-width: 860px)');
    var figuras = circuito.querySelectorAll('.pasos>li'), lineaVuelta = circuito.querySelector('.vuelta');
    var SUAVE = 'cubic-bezier(.4,0,.2,1)';
    var grupos = [], cParado = false, pulsoVuelta = null;

    function pistas(k, anota) {
      var li = figuras[k];
      var una = function (s) { return li.querySelector(s); };
      var cada = function (s, f) { Array.prototype.forEach.call(li.querySelectorAll(s), f); };
      // Señal que recorre un trazo (pathLength=100) de t a t+d.
      var senal = function (el, t, d, largo) {
        var l = largo || 16, dash = l + ' 300';
        anota(el, [[t, { opacity: 0, strokeDasharray: dash, strokeDashoffset: l }], [t + 0.1, { opacity: 1, strokeDasharray: dash, strokeDashoffset: l }],
          [t + d - 0.1, { opacity: 1, strokeDasharray: dash, strokeDashoffset: l - 100 }], [t + d, { opacity: 0, strokeDasharray: dash, strokeDashoffset: l - 100 }]]);
      };
      var traza = function (el, t, d, borra) {
        var x = '101 101';
        anota(el, [[0, { opacity: 1, strokeDasharray: x, strokeDashoffset: 0 }], [borra, { opacity: 0, strokeDasharray: x, strokeDashoffset: 0 }],
          [borra + 0.01, { opacity: 0, strokeDasharray: x, strokeDashoffset: 101 }], [t, { opacity: 0, strokeDasharray: x, strokeDashoffset: 101 }],
          [t + 0.01, { opacity: 1, strokeDasharray: x, strokeDashoffset: 101 }], [t + d, { opacity: 1, strokeDasharray: x, strokeDashoffset: 0 }]]);
      };
      if (k === 0) {
        // 01: los puntos bajan, cada uno marca su nodo y los nodos se unen. Luego llegan puntos nuevos arriba.
        var orden = [3, 0, 5, 2, 4, 1, 6], cae = [];
        orden.forEach(function (n, i) { cae[n] = 0.5 + i * 0.13; });
        cada('.cae', function (el, i) {
          var abajo = 'translateY(' + el.dataset.h + 'px)', t = cae[i];
          anota(el, [[t, { opacity: 1, transform: 'translateY(0px)' }], [t + 0.9, { opacity: 1, transform: abajo }], [2.9, { opacity: 1, transform: abajo }],
            [3.3, { opacity: 0, transform: abajo }], [3.31, { opacity: 0, transform: 'translateY(-8px)' }], [3.5 + i * 0.06, { opacity: 0, transform: 'translateY(-8px)' }], [4.1 + i * 0.06, { opacity: 1, transform: 'translateY(0px)' }]]);
        });
        cada('.nodo', function (el, i) { anota(el, [[0, { opacity: 1 }], [0.4, { opacity: 0.25 }], [cae[i] + 0.7, { opacity: 0.25 }], [cae[i] + 1, { opacity: 1 }]]); });
        cada('.une', function (el, i) { traza(el, 1.9 + i * 0.06, 0.5, 0.4); });
        senal(una('.flecha .pulso'), 2.8, 0.7, 30);
      } else if (k === 1) {
        // 02: cada entrada manda su señal y, al juntarse, aparece la propuesta.
        cada('.entrada', function (el, i) {
          var t = 0.3 + i * 0.3;
          anota(el, [[t, { transform: 'translateY(0px)' }], [t + 0.35, { transform: 'translateY(-5px)' }], [t + 0.9, { transform: 'translateY(0px)' }]]);
        });
        cada('.fig .pulso', function (el, i) { senal(el, 0.5 + i * 0.3, 0.9, 18); });
        anota(una('.propuesta'), [[0, { opacity: 1, transform: 'translateY(0px)' }], [0.35, { opacity: 0.22, transform: 'translateY(0px)' }], [0.36, { opacity: 0.22, transform: 'translateY(6px)' }],
          [1.3, { opacity: 0.22, transform: 'translateY(6px)' }], [2, { opacity: 1, transform: 'translateY(0px)' }]]);
        senal(una('.flecha .pulso'), 2, 0.7, 30);
      } else if (k === 2) {
        // 03: la propuesta llega, se para y espera con la puerta apagada; la persona aprueba y sigue por detrás.
        var fuera = 'translate(-34px,17px)', quieta = 'translate(0px,0px)', paso = 'translate(122px,-61px)';
        var APRUEBA = 3.6;
        var sigue = [[APRUEBA + 0.5, quieta], [APRUEBA + 1.6, paso]];
        anota(una('.llega'), [[0, { opacity: 1, transform: quieta }], [0.35, { opacity: 0, transform: quieta }], [0.36, { opacity: 0, transform: fuera }],
          [0.5, { opacity: 0, transform: fuera }], [0.8, { opacity: 1, transform: 'translate(-24px,12px)' }], [1.5, { opacity: 1, transform: quieta }],
          [sigue[0][0], { opacity: 1, transform: quieta }, 'cubic-bezier(.4,0,.6,1)'], [sigue[1][0], { opacity: 1, transform: paso }],
          [5.3, { opacity: 0, transform: paso }], [5.31, { opacity: 0, transform: quieta }], [5.6, { opacity: 0, transform: quieta }], [6.2, { opacity: 1, transform: quieta }]]);
        anota(una('.sale'), [[sigue[0][0] - 0.02, { opacity: 0, transform: quieta }], [sigue[0][0], { opacity: 1, transform: quieta }, 'cubic-bezier(.4,0,.6,1)'],
          [sigue[1][0], { opacity: 1, transform: paso }], [sigue[1][0] + 0.1, { opacity: 0, transform: paso }], [5.31, { opacity: 0, transform: quieta }]]);
        anota(una('.abierta'), [[0, { opacity: 1 }], [0.5, { opacity: 0 }], [APRUEBA, { opacity: 0 }], [APRUEBA + 0.4, { opacity: 1 }]]);
        anota(una('.persona'), [[0, { opacity: 1 }], [0.5, { opacity: 0.22 }], [1.5, { opacity: 0.22 }], [2, { opacity: 0.6 }], [2.5, { opacity: 0.22 }], [3, { opacity: 0.6 }], [3.5, { opacity: 0.22 }], [APRUEBA + 0.3, { opacity: 1 }]]);
        anota(una('.visto'), [[APRUEBA + 0.1, { opacity: 0 }], [APRUEBA + 0.4, { opacity: 1 }], [5.8, { opacity: 1 }], [6.3, { opacity: 0 }]]);
        senal(una('.flecha .pulso'), 4.7, 0.6, 30);
      } else {
        // 04: las capas se apilan de abajo arriba, sale la marca y el recorrido vuelve a 01.
        cada('.capa', function (el, i) {
          if (!i) return;
          var t = 0.5 + (i - 1) * 0.24;
          anota(el, [[0, { opacity: 1, transform: 'translateY(0px)' }], [0.4, { opacity: 0.28, transform: 'translateY(0px)' }], [0.41, { opacity: 0.28, transform: 'translateY(-14px)' }],
            [t, { opacity: 0.28, transform: 'translateY(-14px)' }], [t + 0.45, { opacity: 1, transform: 'translateY(0px)' }]]);
        });
        traza(una('.ok'), 1.9, 0.4, 0.35);
        if (pulsoVuelta) senal(pulsoVuelta, 2.2, 1.1, columna.matches ? 8 : 12);
      }
    }

    // La vuelta es un borde fluido: se le pone encima un trazo con sus mismas medidas para la señal.
    function trazaVuelta() {
      var w = lineaVuelta.offsetWidth, h = lineaVuelta.offsetHeight, r = columna.matches ? 18 : 14;
      var d = columna.matches
        ? 'M0 ' + h + 'H' + (w - r) + 'A' + r + ' ' + r + ' 0 0 0 ' + w + ' ' + (h - r) + 'V' + r + 'A' + r + ' ' + r + ' 0 0 0 ' + (w - r) + ' 0H0'
        : 'M' + w + ' 0V' + (h - r) + 'A' + r + ' ' + r + ' 0 0 1 ' + (w - r) + ' ' + h + 'H' + r + 'A' + r + ' ' + r + ' 0 0 1 0 ' + (h - r) + 'V0';
      if (!pulsoVuelta) {
        var ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg');
        pulsoVuelta = document.createElementNS(ns, 'path');
        pulsoVuelta.setAttribute('class', 'pulso'); pulsoVuelta.setAttribute('pathLength', '100');
        svg.appendChild(pulsoVuelta); lineaVuelta.appendChild(svg);
      }
      pulsoVuelta.setAttribute('d', d);
    }

    function corre(g) {
      g.anims.forEach(function (a) { if (g.visible && !cParado) a.play(); else a.pause(); });
    }
    // Un grupo arranca cuando se ve bastante y, al salir del todo, vuelve al principio (figura completa).
    function grupo(mira, umbral) {
      var g = { anims: [], visible: false };
      g.ojo = new IntersectionObserver(function (es) {
        var e = es[es.length - 1];
        if (!e.isIntersecting) { g.visible = false; g.anims.forEach(function (a) { a.pause(); a.currentTime = 0; }); }
        else if (e.intersectionRatio >= umbral) { g.visible = true; corre(g); }
      }, { threshold: [0, umbral] });
      g.ojo.observe(mira);
      grupos.push(g);
      return g;
    }
    function anima(g, el, pista, inicio, total) {
      var kf = pista.map(function (p) {
        var f = { offset: (inicio + p[0]) / total, easing: p[2] || SUAVE };
        for (var c in p[1]) f[c] = p[1][c];
        return f;
      });
      var borde = function (p, offset) { var f = { offset: offset }; for (var c in p[1]) f[c] = p[1][c]; return f; };
      kf.unshift(borde(pista[0], 0)); kf.push(borde(pista[pista.length - 1], 1));
      var a = el.animate(kf, { duration: total * 1000, iterations: Infinity });
      a.pause(); g.anims.push(a);
    }
    function monta() {
      grupos.forEach(function (g) { g.ojo.disconnect(); g.anims.forEach(function (a) { a.cancel(); }); });
      grupos = [];
      trazaVuelta();
      var junto = columna.matches ? null : grupo(circuito, 0.35);
      for (var k = 0; k < figuras.length; k++) (function (k) {
        var g = junto || grupo(figuras[k].querySelector('.fig'), 0.9);
        pistas(k, function (el, pista) { anima(g, el, pista, junto ? INICIO[k] : 0.4, junto ? VUELTA_C : SOLA[k]); });
      })(k);
    }

    var cBoton = document.createElement('button');
    cBoton.type = 'button'; cBoton.className = 'pausa';
    var cPinta = function () {
      cBoton.textContent = cParado ? 'Reproducir' : 'Pausar';
      cBoton.setAttribute('aria-label', cParado ? 'Reproducir la animación del circuito' : 'Pausar la animación del circuito');
    };
    cBoton.addEventListener('click', function () { cParado = !cParado; cPinta(); grupos.forEach(corre); });
    cPinta();
    circuito.insertAdjacentElement('afterend', cBoton);
    monta();
    columna.addEventListener('change', monta);
    new ResizeObserver(trazaVuelta).observe(lineaVuelta);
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

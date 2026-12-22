// Solo para la portada (index.html).
// 1. Formulario #piloto: manda los campos a /api/contacto (_workers/formulario), que los envía por correo.
//    Si falla, ofrece el mismo mensaje por mailto.
// 2. Circuito de #como: un solo dibujo que cambia con el paso que se lee (el que cruza la línea de lectura, o el que
//    se señala). Al entrar, cada figura cuenta su paso una vez y se queda quieta; con prefers-reduced-motion, solo cambia.
(function () {
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var circuito = document.getElementById('circuito');
  if (circuito && !circuito.classList.contains('relato')) { // huella.js lleva la versión completa
    var DURA = [4.6, 2.6, 6.4, 2.5], RITMO = 1.35; // segundos de cada pista y velocidad
    var figuras = circuito.querySelectorAll('.pasos>li');
    var SUAVE = 'cubic-bezier(.4,0,.2,1)';
    var figs = Array.prototype.map.call(figuras, function (li) { return li.querySelector('.fig'); });

    function pistas(k, anota) {
      var fig = figs[k];
      var una = function (s) { return fig.querySelector(s); };
      var cada = function (s, f) { Array.prototype.forEach.call(fig.querySelectorAll(s), f); };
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
      } else if (k === 1) {
        // 02: cada entrada manda su señal y, al juntarse, aparece la propuesta.
        cada('.entrada', function (el, i) {
          var t = 0.3 + i * 0.3;
          anota(el, [[t, { transform: 'translateY(0px)' }], [t + 0.35, { transform: 'translateY(-5px)' }], [t + 0.9, { transform: 'translateY(0px)' }]]);
        });
        cada('.pulso', function (el, i) { senal(el, 0.5 + i * 0.3, 0.9, 18); });
        anota(una('.propuesta'), [[0, { opacity: 1, transform: 'translateY(0px)' }], [0.35, { opacity: 0.22, transform: 'translateY(0px)' }], [0.36, { opacity: 0.22, transform: 'translateY(6px)' }],
          [1.3, { opacity: 0.22, transform: 'translateY(6px)' }], [2, { opacity: 1, transform: 'translateY(0px)' }]]);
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
      } else {
        // 04: las capas se apilan de abajo arriba, y sale la marca.
        cada('.capa', function (el, i) {
          if (!i) return;
          var t = 0.5 + (i - 1) * 0.24;
          anota(el, [[0, { opacity: 1, transform: 'translateY(0px)' }], [0.4, { opacity: 0.28, transform: 'translateY(0px)' }], [0.41, { opacity: 0.28, transform: 'translateY(-14px)' }],
            [t, { opacity: 0.28, transform: 'translateY(-14px)' }], [t + 0.45, { opacity: 1, transform: 'translateY(0px)' }]]);
        });
        traza(una('.ok'), 1.9, 0.4, 0.35);
      }
    }

    var activo = -1, anims = [];
    function anima(el, pista, total) {
      var copia = function (p, offset) { var f = { offset: offset, easing: p[2] || SUAVE }; for (var c in p[1]) f[c] = p[1][c]; return f; };
      var kf = pista.map(function (p) { return copia(p, p[0] / total); });
      if (kf[0].offset > 0) kf.unshift(copia(pista[0], 0));
      if (kf[kf.length - 1].offset < 1) kf.push(copia(pista[pista.length - 1], 1));
      var a = el.animate(kf, { duration: total * 1000 });
      a.playbackRate = RITMO; anims.push(a);
    }
    function pon(k, cuenta) {
      if (k === activo) return;
      activo = k;
      anims.forEach(function (a) { a.cancel(); }); anims = [];
      figs.forEach(function (f, i) { f.classList.toggle('activa', i === k); figuras[i].classList.toggle('activo', i === k); });
      if (cuenta && !quieto && figs[k].animate) pistas(k, function (el, pista) { anima(el, pista, DURA[k]); });
    }
    var fija = document.createElement('div'), escena = document.createElement('div');
    fija.className = 'escena-fija'; escena.className = 'escena'; escena.setAttribute('aria-hidden', 'true');
    figs.forEach(function (f) { escena.appendChild(f); });
    fija.appendChild(escena); circuito.insertBefore(fija, circuito.firstChild);
    circuito.classList.add('una');
    pon(0, false);
    // Paso que se lee. En una columna, el último que se ha acercado al dibujo fijo. En dos, el bloque
    // entero cabe en pantalla: los cuatro pasos se reparten mientras su borde superior sube del 45 % al -5 %.
    var columna = matchMedia('(max-width: 860px)');
    var pedido = false, primera = true;
    function lee() {
      pedido = false;
      var caja = circuito.getBoundingClientRect(), linea = fija.getBoundingClientRect().bottom + 130, k = 0;
      if (caja.bottom < 0 || caja.top > innerHeight) return;
      if (primera) { primera = false; activo = -1; }
      if (columna.matches) { for (var i = 1; i < figuras.length; i++) if (figuras[i].getBoundingClientRect().top < linea) k = i; }
      else k = Math.max(0, Math.min(3, Math.floor((0.45 - caja.top / innerHeight) / 0.125)));
      pon(k, true);
    }
    addEventListener('scroll', function () { if (!pedido) { pedido = true; requestAnimationFrame(lee); } }, { passive: true });
    addEventListener('resize', lee);
    lee();
    Array.prototype.forEach.call(figuras, function (li, i) {
      li.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') pon(i, true); });
    });
  }

  var form = document.getElementById('piloto');
  if (form) {
    var aviso = document.getElementById('piloto-estado'), boton = form.querySelector('button[type=submit]');
    var v = function (n) { return form.elements[n].value.trim(); };
    var di = function (texto, fallo) { aviso.textContent = texto; aviso.classList.toggle('fallo', !!fallo); };
    // Si el envío falla, nadie pierde lo escrito: un enlace abre el correo con el mensaje ya puesto.
    var falla = function () {
      di('No se ha podido enviar. ', true);
      var a = document.createElement('a');
      a.href = 'mailto:hola@raiatech.com?subject=' + encodeURIComponent('Una tarea que se repite') +
        '&body=' + encodeURIComponent(v('tarea') + '\n\n' + v('nombre') + '\n' + v('correo'));
      a.textContent = 'Envíalo desde tu correo';
      aviso.appendChild(a);
    };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (boton.disabled) return;
      var mal = form.querySelector(':invalid');
      if (mal || !v('nombre') || !v('tarea')) {
        di('Falta tu nombre, un correo válido o la tarea que se repite.', true);
        if (mal) mal.focus();
        return;
      }
      boton.disabled = true;
      di('Enviando…');
      var corte = new AbortController(), reloj = setTimeout(function () { corte.abort(); }, 15000);
      fetch(form.getAttribute('action'), {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: corte.signal,
        body: JSON.stringify({ nombre: v('nombre'), correo: v('correo'), tarea: v('tarea'), web: v('web') })
      }).then(function (r) {
        if (!r.ok) throw new Error(r.status);
        form.reset();
        di('Recibido. Te contestamos en 48 horas.');
        if (window.umami) umami.track('contacto-enviado');
      }).catch(falla).then(function () { clearTimeout(reloj); boton.disabled = false; });
    });
  }
})();

/* Tareas, el caso: la decisión de quien visita la página monta las piezas que siguen. Sin JS se lee el camino de reclamar. */
(()=>{
  const caso=document.getElementById('caso'),pie=document.getElementById('caso-pie');
  if(!caso)return;
  const mandos=caso.querySelector('.decidir'),hueco=caso.querySelector('.hueco'),finales=[...caso.querySelectorAll('[data-si]')];
  const cierre={reclamar:'Ejemplo ilustrativo. No pagas nada hasta que llegue la factura corregida.',aceptar:'Ejemplo ilustrativo. Queda escrito que faltaban dos cajas y quién aceptó pagarlas.'};
  finales.forEach(p=>p.hidden=true);hueco.hidden=false;mandos.hidden=false;pie.setAttribute('role','status');
  mandos.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b||b.getAttribute('aria-pressed')==='true')return;
    mandos.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
    hueco.hidden=true;pie.textContent=cierre[b.dataset.d];
    finales.forEach(p=>{p.getAnimations().forEach(a=>a.cancel());p.hidden=p.dataset.si!==b.dataset.d});
    if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    const lado=matchMedia('(min-width:1201px)').matches?'translateX(48px)':'translateY(32px)';
    finales.filter(p=>!p.hidden).forEach((p,i)=>p.animate([{opacity:0,transform:lado},{opacity:1,transform:'none'}],{duration:560,delay:i*160,easing:'cubic-bezier(.2,.9,.25,1.04)',fill:'backwards'}));
  });
})();

/* Tareas: los bloques se sueltan de la rejilla y encajan en el orden del trabajo elegido. Sin JS se ven los ocho. */
(()=>{
  const caja=document.getElementById('piezas'),barra=document.querySelector('.montar');
  if(!caja||!barra)return;
  const trabajos={
    pedido:[
      ['leer','Saca el cliente, los artículos y las cantidades del correo.'],
      ['cotejar','Mira la tarifa de ese cliente y lo que queda en el almacén.'],
      ['persona','Confirma el pedido o lo cambia.'],
      ['apuntar','Lo da de alta en tu programa.'],
      ['redactar','Prepara la confirmación para el cliente.']],
    cobro:[
      ['cotejar','Cruza las facturas con los cobros y encuentra las vencidas.'],
      ['buscar','Reúne lo hablado antes con ese cliente.'],
      ['redactar','Prepara el aviso.'],
      ['persona','Lo lee, lo cambia si quiere y da el visto bueno.'],
      ['seguir','Si en una semana no hay pago, vuelve a avisarte.']],
    parte:[
      ['leer','Una nota de voz se convierte en labor, parcela, personas y horas. Si falta un dato, lo pregunta.'],
      ['cotejar','Compara el producto, la dosis y el plazo con el registro oficial. Si algo no cuadra, avisa.'],
      ['persona','Corrige o confirma. Sin eso no se guarda.'],
      ['apuntar','Queda en el cuaderno, con quién lo dictó y quién lo confirmó.'],
      ['resumir','Suma el coste de cada parcela.']]};
  const piezas=[...caja.children],texto=new Map(piezas.map(p=>[p,p.querySelector('.que').textContent]));
  const quieto=matchMedia('(prefers-reduced-motion:reduce)');
  const poner=clave=>{
    const t=trabajos[clave],antes=new Map(piezas.filter(p=>!p.hidden).map(p=>[p,p.getBoundingClientRect()]));
    piezas.forEach(p=>p.getAnimations().forEach(a=>a.cancel()));
    caja.classList.toggle('montada',!!t);
    piezas.forEach(p=>{p.hidden=t?true:p.dataset.b==='persona';p.classList.remove('ultima');p.querySelector('.que').textContent=texto.get(p);if(!t)caja.append(p)});
    if(t){
      caja.style.setProperty('--n',t.length);
      const usadas=t.map(([b,q])=>{const p=piezas.find(x=>x.dataset.b===b);p.hidden=false;p.querySelector('.que').textContent=q;return p});
      usadas.at(-1).classList.add('ultima');
      caja.prepend(...usadas);
    }
    barra.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===clave));
    if(quieto.matches)return;
    [...caja.children].filter(p=>!p.hidden).forEach((p,i)=>{
      const a=antes.get(p),d=p.getBoundingClientRect();
      p.animate(a?[{transform:`translate(${a.left-d.left}px,${a.top-d.top}px)`},{transform:'none'}]:[{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],
        {duration:620,delay:i*45,easing:'cubic-bezier(.2,.9,.25,1.04)',fill:'backwards'});
    });
  };
  barra.hidden=false;
  barra.addEventListener('click',e=>{const b=e.target.closest('button');if(b)poner(b.dataset.f)});
})();

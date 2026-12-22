// «Cómo funciona» (#circuito) contado con una sola nube de granos que cambia de forma al bajar (WebGL, sin librerías ni imágenes):
// polvo → modelo de la empresa → propuesta → huella que aprueba quien visita → curvas de Puerto Roque, una por decisión.
// Si no hay WebGL o se pide menos movimiento, no hace nada y portada.js pone la versión de un dibujo por paso.
// HUELLA sale de _render/huella.mjs: mapa sintético de 200×256, un bit por píxel.
(function () {
  var HUELLA = 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoP9/zAQAAAAAAAAAAAAAAAAAAAAAAABk2v///78pAAAAAAAAAAAAAAAAAAAAAAAA0v//////PwAAAAAAAAAAAAAAAAAAAAAAkPn///////8GAAAAAAAAAAAAAAAAAAAAAOD///8DAAAAAAAAAAAAAAAAAAAAAAAAAAD8HwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz//w8AAAAAAAAAAAAAAAAAAAAAAAD8////////BwAAAAAAAAAAAAAAAAAAAPj//////////38AAAAAAAAAAAAAAAAAAPz/////////////BwAAAAAAAAAAAAAAAMD/////////fwD//xsAAAAAAAAAAAAAAADQ////DwAAAAAAAP8nAAAAAAAAAAAAAAAA/v//DwAAAAAAAADgnwAAAAAAAAAAAAAAAPwHAAAAAAAAAAAAAD4AAAAAAAAAAAAAAAA8AAAAAAAAAAAAAADwAQAAAAAAAAAAAACAAgAAAID//////x8AgAEAAAAAAAAAAAAAcAAAAAD/////////BwAAAAAAAAAAAAAAAAgAAAD8/////////38AAAAAAAAAAAAAAAAAwP//////////////AwAAAAAAAAAAAAAAAPz/////AAAAAAD8/x8AAAAAAAAAAAAAAID/////BwAAAAAAAP//AAAAAAAAAAAAAADw/8D/PwAAAAAAAADw/wcAAAAAAAAAAAAA/h/A/wMAAAAAAAAAAP8fAAAAAAAAAAAAgP8D8D8AAADw//8PAAD4/wAAAAAAAAAAAOB/APwHAOD//////x8A4P8DAAAAAAAAAADQD4D/AQD8////////AQD/FwAAAAAAAAAA6AHwfwCA/////////x8A+B8AAAAAAAAAABAA/A8A+P//////////AOA/AAAAAAAAAAAAgP8DgP///x8AAAD+/weAHwAAAAAAAAAAAPB/APj///8AAAAAgP8fAHwAAAAAAAAAAAD+HwD///8fAAAAAAD8/wBwAQAAAAAAAADA/wPA////AwAAAAAAwP8DwAAAAAAAAAAA+H8A+P//DwAAAAAAAAD/HwACAAAAAAAAAP8fAP//AAAAwP///wcA+H8AAgAAAAAAAED/A+D/BwAAAP7/////AMD/AQAAAAAAAADAfwD4/wAAAPD//////wcA/wcAAAAAAAAA0B8A/w8AAAD///////8/APwfAAAAAAAAAOADwP8BAAD+////AAD//wHgfwAAAAAAAABgAPh/AAD///8HAAAA4P8HgP8BAAAAAAAAEAD+DwD4//8/AAAAAAD+PwD+BwAAAAAAAADA/wGA////AQAAAAAA+P8A8B8AAAAAAAAA8H8A+P//DwAAAPAfAMD/B8B/AAAAAAAAAPwfAP//HwAAwP///wMA/h8APwAAAAAAAAD/A8D/fwAAgP////8/APj/AHwAAAAAAACA/wD4/wMAAPz//////wHA/wNgAAAAAAAA4D8A/j8AAOD///8//P8HAP4fAAAAAAAAAPAfwP8HAAD///8AAAD/PwDwfwAAAAAAAAD4B/D/AAD4/38AAAAA+P8AgP8BAAAAAAAA+AP8HwDg//8DAAAAAMD/DwD+BwAAAAAAAPwA/gcA/v8fAAAAAAAA/v8A8D8AAAAAAAB+gP8A4P//AQAA8P8fAPj/B8D/AAAAAAAAP+A/APz/HwAA/////wHg/z8A/wMAAAAAgB/wD4D//wAA/P////8PwP//AfwHAAAAAMAH+Afg/w8AwP///4//PwAf/gfwBwAAAADAA/4B/P8AAPz///8A8P8AHvAfwA8AAAAA0AF/AP8fAMD//wMAAID/A3zAfwAPAAAAAOCAP8D/AwD8/wMAAAAA/Af4AP8BDAAAAAAw4B/gfwDA/z8AAAD+APAf8AP8BwAAAAAAGPAH+A8A+P8DAAAA/gfAP+AP8B8AAAAAAAj4A/4DAP8/AAAAAPg/AP/AH8A/AAAAAAAA/AH/AMD/BwD4/wfg/wD+AX8A/wAAAAAAAH+APwD4/wDA//8/AP8D+AP+Af4DAAAAAIA/4B+A/x8A/P///wD4D+AP+Af4BwAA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AAAAAAAA/h8A/P8fAACA//8D/AcAAAAAAAAAAAAAAPj/AOD///////9/AP8BAAAAAAAAAAAAAADA/wcA////////D4A/AAAAAAAAAAAAAAAAAP4/APD/////fwDABwAAAAAAAAAAAAAAwADg/wEA/P//HwAAwAAAAAAAAAAAAAAAAMAHAP8HAAAAAAAAADAAAAAAAAAAAAAAAADAPwDwHwAAAAAAAIB/gAUAAAAAAAAAAAAAAP8BgH8AAAAAAAD+//8AAAAAAAAAAAAAAAD/HwD+BwAAAP7/////AAAAAAAAAAAAAAAA+P8B/P///////////wAAAAAAAAAAAAAAAMD//////////////z8AAAAAAAAAAAAAAAAA/P//////////AwAAAAAAAAAAAAAAAAAAAMD//////wMAAAAAAAAAAAAAAAAAAAAAAAAA+P//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAIAAAAAAAAAAPj/AwAAAAAAAAAAAAAAAAA+AAAAAP7/////fwMAAAAAAAAAAAAAAAAA+AcAAPj///////8AAAAAAAAAAAAAAAAAAPj/DwD+//////9/AAAAAAAAAAAAAAAAAADg//////////8HAAAAAAAAAAAAAAAAAAAAoP///wcAAAAAAAAAAAAAAAAAAAAAAAAAAAD8//8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//9/AAAAMAAAAAAAAAAAAAAAAAAAAAAAAMD//////78AAAAAAAAAAAAAAAAAAAAAAAAA/P////8DAAAAAAAAAAAAAAAAAAAAAAAAAMD/////AwAAAAAAAAAAAAAAAAAAAAAAAgAAAP7/PwAAAAAAAAAAAAAAAAAAAAAAAIwDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANwPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACW7X8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKAVXgUAAAAAAAAAAAAAAAAAAAAAAAAAAACABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==';
  var caja = document.getElementById('circuito');
  if (!caja || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var lienzo = document.createElement('canvas');
  var gl = lienzo.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true });
  if (!gl) return;

  var movil = matchMedia('(max-width: 860px)'), N = movil.matches ? 22000 : 36000;
  var semilla = 5, az = function () { return (semilla = (semilla * 16807) % 2147483647) / 2147483647; };
  var gauss = function () { return (az() + az() + az() - 1.5) / 1.5; };

  // --- formas: cada una da N puntos (x, y, z en −1…1) y cuánto lleva de acento -----------------
  function polvo(p) {
    var a = az() * 6.283, r = 0.5 + 1.9 * Math.sqrt(az());
    p[0] = Math.cos(a) * r * 1.25; p[1] = Math.sin(a) * r * 0.85; p[2] = gauss();
  }
  // Modelo: nodos y uniones. Cuatro nodos llevan nombre.
  var NODOS = [[-.62, .5, .1, .15], [.56, .58, -.25, .13], [0, .06, .1, .21], [-.7, -.42, -.3, .12], [.66, -.36, .3, .16], [.02, -.78, -.15, .11], [.1, .86, .3, .08], [-.98, .06, .15, .07], [.98, .14, -.2, .08], [-.3, -.72, .4, .07], [.5, -.86, .1, .07], [-.24, .5, -.5, .07]];
  var UNE = [[0, 2], [1, 2], [3, 2], [4, 2], [5, 2], [0, 6], [6, 1], [0, 7], [7, 3], [1, 8], [8, 4], [3, 9], [9, 5], [5, 10], [10, 4], [11, 2], [11, 0], [11, 6]];
  function modelo(p) {
    if (az() < 0.62) {
      var k = 0, t = az() * 1.53, i; // área de cada nodo
      for (i = 0; i < NODOS.length; i++) { t -= NODOS[i][3] * 1.14; if (t < 0) { k = i; break; } }
      var n = NODOS[k], u = az() * 2 - 1, a = az() * 6.283, s = Math.sqrt(1 - u * u);
      p[0] = n[0] + n[3] * s * Math.cos(a); p[1] = n[1] + n[3] * u; p[2] = n[2] + n[3] * s * Math.sin(a);
    } else {
      var e = UNE[az() * UNE.length | 0], q = az(), A = NODOS[e[0]], B = NODOS[e[1]];
      for (var j = 0; j < 3; j++) p[j] = A[j] + (B[j] - A[j]) * q + gauss() * 0.006;
    }
  }
  // Propuesta: una hoja con sus renglones; el total, en acento.
  var RENGLON = [[-.5, .7, .1, .05], [-.5, .5, .5, .02], [-.5, .36, .34, .02], [-.5, .1, .5, .013], [-.5, -.04, .5, .013], [-.5, -.18, .5, .013], [.12, -.52, .5, .06]];
  function hoja(p) {
    var t = az(), acento = 0;
    p[2] = gauss() * 0.008;
    if (t < 0.24) { // borde
      var q = az() * 5.0;
      if (q < 1.4) { p[0] = -.7 + q; p[1] = .95; } else if (q < 2.8) { p[0] = -.7 + q - 1.4; p[1] = -.95; } else { p[0] = q < 3.9 ? -.7 : .7; p[1] = -.95 + az() * 1.9; }
    } else if (t < 0.5) { p[0] = -.7 + az() * 1.4; p[1] = -.95 + az() * 1.9; p[2] = -.03 - az() * .02; p[3] = 0; p[4] = 1; return; } // papel, muy tenue
    else {
      var r = RENGLON[t > 0.84 ? 6 : az() * 6 | 0]; acento = t > 0.84 ? 1 : 0;
      p[0] = r[0] + az() * (r[2] - r[0]); p[1] = r[1] + (az() * 2 - 1) * r[3];
    }
    p[3] = acento;
  }
  // Huella
  var bits = atob(HUELLA), cresta = [];
  for (var b = 0; b < 200 * 256; b++) if (bits.charCodeAt(b >> 3) >> (b & 7) & 1) cresta.push(b);
  function huella(p) {
    var c = cresta[az() * cresta.length | 0];
    p[0] = ((c % 200) + az() - 100) / 128; p[1] = (122 - ((c / 200 | 0) + az())) / 128; p[2] = 0; p[3] = 1;
  }
  // Puerto Roque en curvas: perfil de la peña (de la foto) que se aplana hacia los lados y hacia delante.
  var PERFIL = [[-1.6, .1], [-1.2, .15], [-.9, .2], [-.68, .29], [-.52, .37], [-.42, .47], [-.35, .52], [-.29, .66], [-.24, .7], [-.2, .84], [-.16, .87], [-.12, .97], [-.05, 1], [.02, .985], [.06, .92], [.14, .9], [.19, .8], [.27, .77], [.33, .68], [.44, .655], [.56, .62], [.66, .52], [.74, .5], [.82, .38], [1, .3], [1.25, .22], [1.6, .14]];
  function perfil(x) {
    for (var i = 1; i < PERFIL.length; i++) if (x <= PERFIL[i][0]) { var A = PERFIL[i - 1], B = PERFIL[i], t = (x - A[0]) / (B[0] - A[0]); return A[1] + (B[1] - A[1]) * t; }
    return .1;
  }
  var ruido = function (x, k) { return Math.sin(x * 11 + k * .9) * .4 + Math.sin(x * 27 + k * 1.7) * .3 + Math.sin(x * 58 + k * 2.9) * .2 + Math.sin(x * 117 + k * 4.1) * .1; };
  var FILAS = 38, MIA = 17, relieve = [];
  (function () { // de delante atrás, tapando lo que queda detrás
    var M = 900, tope = new Float32Array(M).fill(-9);
    for (var f = 0; f < FILAS; f++) {
      var z = f / (FILAS - 1), delante = z < .72 ? Math.pow(Math.max(0, 1 - (.72 - z) / .74), 1.55) : Math.exp(-Math.pow((z - .72) / .13, 2));
      for (var i = 0; i < M; i++) {
        var x = (i / (M - 1) - .5) * 3.1, h = perfil(x * (1 + (.72 - z) * .3) + (.72 - z) * .22), borde = 1 - Math.pow(Math.abs(x) / 1.55, 4);
        var y = -.84 + z * .62 + h * delante * 1.2 * borde + ruido(x, f) * .06 * (.12 + h * h * delante) * borde + (z > .8 ? .1 * Math.exp(-Math.pow((x + .95) / .35, 2)) : 0);
        if (y > tope[i]) { tope[i] = y; relieve.push([x, y, f]); }
      }
    }
  })();
  var mias = relieve.filter(function (r) { return r[2] === MIA; });
  function pena(p) {
    var m = az() < 0.075, r = m ? mias[az() * mias.length | 0] : relieve[az() * relieve.length | 0];
    p[0] = r[0] + gauss() * .003; p[1] = r[1] + gauss() * (m ? .008 : .004); p[2] = .3 - r[2] / FILAS * .6; p[3] = r[2] === MIA ? 1 : 0; p[5] = Math.min(1, (1.55 - Math.abs(r[0])) / .5);
  }

  var FORMAS = [polvo, modelo, hoja, huella, pena], ACENTO = new Float32Array(N * 4), TENUE = new Float32Array(N * 2), AZAR = new Float32Array(N * 4);
  var datos = FORMAS.map(function (f, k) {
    var d = new Float32Array(N * 3), p = [];
    for (var i = 0; i < N; i++) {
      p[3] = p[4] = 0; f(p);
      d[i * 3] = p[0]; d[i * 3 + 1] = p[1]; d[i * 3 + 2] = p[2];
      if (k) ACENTO[i * 4 + k - 1] = p[3];
      if (k === 2) TENUE[i * 2] = p[4];
      if (k === 4) TENUE[i * 2 + 1] = p[5];
    }
    return d;
  });
  for (var i = 0; i < N * 4; i++) AZAR[i] = az();

  var VS = 'attribute vec3 a0,a1,a2,a3,a4;attribute vec4 ac,az;attribute vec2 te;uniform float p,t,ap,dpr,gr;uniform vec2 res,cen,rot;uniform float uni;uniform vec2 dedo;varying float vA,vO;' +
    'float s(float k){float f=clamp((p-k)*1.7-az.x*.7,0.,1.);return f*f*(3.-2.*f);}' +
    'void main(){float s0=s(0.),s1=s(1.),s2=s(2.),s3=s(3.);' +
    'vec3 q=a0+vec3(sin(t*.11+az.y*6.3),cos(t*.13+az.z*6.3),sin(t*.09+az.w*6.3))*.07;' +
    'q=mix(q,a1,s0);q=mix(q,a2,s1);q=mix(q,a3,s2);q=mix(q,a4,s3);' +
    'float v=4.*(s0*(1.-s0)+s1*(1.-s1)+s2*(1.-s2)+s3*(1.-s3));' +
    'q+=v*(vec3(sin(q.y*3.+az.y*6.3),cos(q.x*3.+az.z*6.3),az.w-.5))*.16;' +
    'float en=s2*(1.-s3);float r=length(q.xy);q.z+=en*.05*sin(r*9.-t*2.2)*(1.-ap);' +
    'vec2 d=q.xy-dedo;q.xy+=normalize(d+.0001)*.05*exp(-dot(d,d)*18.)*(1.-en);' +
    'float cy=cos(rot.x),sy=sin(rot.x),cx=cos(rot.y),sx=sin(rot.y);q=vec3(q.x*cy+q.z*sy,q.y,q.z*cy-q.x*sy);q=vec3(q.x,q.y*cx-q.z*sx,q.y*sx+q.z*cx);' +
    'float e=1./(1.-q.z*.22);vec2 px=cen+q.xy*vec2(1.,-1.)*uni*e;gl_Position=vec4(px/res*2.-1.,0.,1.);gl_Position.y*=-1.;' +
    'float llena=smoothstep(0.,.18,ap*1.35-r);' +
    'vA=mix(0.,ac.x,s0);vA=mix(vA,ac.y,s1);vA=mix(vA,llena,s2);vA=mix(vA,ac.w*step(.5,ap),s3);' +
    'vO=mix(.34+.4*az.y,.62+q.z*.55,s0);vO=mix(vO,mix(.95,.14,te.x),s1);vO=mix(vO,mix(.6,.95,llena),s2);vO=mix(vO,mix(.72,mix(.16,1.,ap),ac.w)*te.y,s3);' +
    'gl_PointSize=dpr*gr*e*(.75+.6*az.z)*(1.+.35*vA*s3);}';
  var FS = 'precision mediump float;varying float vA,vO;uniform vec3 c0,c1;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.3,d)*clamp(vO,0.,1.);gl_FragColor=vec4(mix(c0,c1,clamp(vA,0.,1.))*a,a);}';
  function sombra(tipo, src) { var s = gl.createShader(tipo); gl.shaderSource(s, src); gl.compileShader(s); return s; }
  var prog = gl.createProgram();
  gl.attachShader(prog, sombra(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sombra(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);
  function atributo(n, d, k) { var l = gl.getAttribLocation(prog, n); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, k, gl.FLOAT, false, 0, 0); }
  datos.forEach(function (d, k) { atributo('a' + k, d, 3); });
  atributo('ac', ACENTO, 4); atributo('az', AZAR, 4); atributo('te', TENUE, 2);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  var U = {}; ['p', 't', 'ap', 'dpr', 'gr', 'res', 'cen', 'rot', 'uni', 'dedo', 'c0', 'c1'].forEach(function (n) { U[n] = gl.getUniformLocation(prog, n); });

  // --- página ------------------------------------------------------------------------------------
  document.documentElement.classList.add('con-huella');
  caja.classList.add('relato');
  var fijo = document.createElement('div'), lista = caja.querySelector('.pasos'), pasos = lista.children;
  fijo.className = 'fijo'; lienzo.setAttribute('aria-hidden', 'true');
  fijo.appendChild(lienzo); fijo.appendChild(lista); caja.appendChild(fijo);
  function crea(tag, clase, texto, padre) { var e = document.createElement(tag); e.className = clase; e.textContent = texto; padre.appendChild(e); return e; }
  var etiquetas = [['quién decide', 2], ['clientes', 0], ['precios', 1], ['pedidos', 4], ['excepciones', 3]].map(function (x) { var e = crea('span', 'rotulo', x[0], fijo); e.setAttribute('aria-hidden', 'true'); return [e, NODOS[x[1]]]; });
  var sello = crea('span', 'rotulo sello', '', fijo); sello.setAttribute('aria-hidden', 'true');
  var boton = crea('button', 'btn aprobar', 'Aprobar', pasos[2].querySelector('.paso')); boton.type = 'button';
  var dedoBoton = crea('button', 'dedo', '', fijo); dedoBoton.type = 'button'; dedoBoton.tabIndex = -1; dedoBoton.setAttribute('aria-hidden', 'true');
  var dicho = crea('p', 'dicho', '', pasos[2].querySelector('.paso')); dicho.setAttribute('role', 'status');
  var ultimo = pasos[3].querySelector('p'), aprobado = false, ap = 0;
  sello.textContent = 'Falta tu aprobación';
  var pista = crea('span', 'rotulo pista', movil.matches ? 'Pon el dedo' : 'Haz clic en la huella', fijo); pista.setAttribute('aria-hidden', 'true');
  function aprueba() {
    if (aprobado) return;
    aprobado = true;
    var h = new Date(), hora = h.getHours() + ':' + ('0' + h.getMinutes()).slice(-2);
    dicho.textContent = 'Aprobado por ti a las ' + hora + '. Sigue bajando.';
    sello.textContent = 'Aprobado por ti, ' + hora;
    caja.classList.add('aprobado');
    if (navigator.vibrate) navigator.vibrate(18);
    if (window.umami) umami.track('huella-aprobada');
    pide();
  }
  boton.addEventListener('click', aprueba); dedoBoton.addEventListener('click', aprueba);

  var an, al, dpr, cx, cy, uni;
  function mide() {
    an = fijo.clientWidth; al = fijo.clientHeight; dpr = Math.min(devicePixelRatio || 1, 2);
    lienzo.width = an * dpr; lienzo.height = al * dpr; gl.viewport(0, 0, lienzo.width, lienzo.height);
    if (movil.matches) { var arriba = 0; for (var i = 0; i < 4; i++) arriba = Math.max(arriba, pasos[i].offsetHeight); arriba += 84; cx = an / 2; cy = arriba + (al - arriba - 34) * .5; uni = Math.min(an * .43, (al - arriba - 34) * .47); }
    else { cx = an * .69; cy = al * .53; uni = Math.min(an * .25, al * .38); }
    dedoBoton.style.cssText = 'left:' + (cx - uni * .72) + 'px;top:' + (cy - uni * .95) + 'px;width:' + uni * 1.44 + 'px;height:' + uni * 1.9 + 'px';
    pide();
  }
  function tono(v) { var c = document.createElement('canvas').getContext('2d'); c.fillStyle = getComputedStyle(document.documentElement).getPropertyValue(v).trim(); c.fillRect(0, 0, 1, 1); var d = c.getImageData(0, 0, 1, 1).data; return [d[0] / 255, d[1] / 255, d[2] / 255]; }
  function pinta() { gl.uniform3fv(U.c0, tono('--on-surface')); gl.uniform3fv(U.c1, tono('--acento')); pide(); }

  // Del sitio de la página a la forma: 0-1 al entrar; luego, tramos quietos y tramos de cambio.
  var TRAMO = [[0, 1], [.13, 1], [.29, 2], [.43, 2], [.58, 3], [.76, 3], [.91, 4], [1, 4]];
  function meta() {
    var r = caja.getBoundingClientRect(), s = -r.top / (r.height - al);
    if (s <= 0) return Math.max(0, Math.min(1, 1.12 - r.top / (al * .8)));
    for (var i = 1; i < TRAMO.length; i++) if (s <= TRAMO[i][0]) { var A = TRAMO[i - 1], B = TRAMO[i]; return A[1] + (B[1] - A[1]) * (s - A[0]) / (B[0] - A[0]); }
    return 4;
  }
  // Giro de cada forma (guiñada, cabeceo), de 0 a 4.
  var GIRO = [[0, 0], [.35, .12], [-.42, .16], [0, 0], [0, 0]];
  var P = -1, activo = -1, visible = false, pedido = 0, antes = 0, raton = [9, 9], suave = [0, 0], punto = [0, 0];
  function pide() { if (!pedido && visible) pedido = requestAnimationFrame(cuadro); }
  function cuadro(ms) {
    pedido = 0; if (!visible) return;
    var dt = Math.min(.05, (ms - antes) / 1000 || .016), t = ms / 1000; antes = ms;
    var m = meta(); P = P < 0 ? m : P + (m - P) * (1 - Math.exp(-dt * 7));
    ap += ((aprobado ? 1 : 0) - ap) * (1 - Math.exp(-dt * 2.6)); if (aprobado && ap > .995) ap = 1;
    suave[0] += (punto[0] - suave[0]) * dt * 4; suave[1] += (punto[1] - suave[1]) * dt * 4;
    var i = Math.min(3, Math.floor(P)), f = P - i; f = f * f * (3 - 2 * f);
    var gy = GIRO[i][0] + (GIRO[i + 1][0] - GIRO[i][0]) * f, gx = GIRO[i][1] + (GIRO[i + 1][1] - GIRO[i][1]) * f;
    var libre = Math.max(0, 1 - Math.abs(P - 1)) * .22; // el modelo se mece; lo demás, apenas
    gy += Math.sin(t * .35) * libre + suave[0] * .1; gx += Math.sin(t * .27) * libre * .4 + suave[1] * .06;
    gl.uniform1f(U.p, P); gl.uniform1f(U.t, t % 1000); gl.uniform1f(U.ap, ap); gl.uniform1f(U.dpr, dpr); gl.uniform1f(U.uni, uni * dpr);
    gl.uniform1f(U.gr, (movil.matches ? 1.45 : 1.95) * Math.max(.8, Math.min(1.25, uni / (movil.matches ? 165 : 340))));
    gl.uniform2f(U.res, lienzo.width, lienzo.height); gl.uniform2f(U.cen, cx * dpr, cy * dpr); gl.uniform2f(U.rot, gy, gx); gl.uniform2f(U.dedo, raton[0], raton[1]);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.POINTS, 0, N);
    var k = Math.max(0, Math.min(3, Math.round(P) - 1));
    if (k !== activo) { activo = k; for (var j = 0; j < 4; j++) pasos[j].classList.toggle('activo', j === k); }
    var pos = function (e, q, o) {
      var x = q[0] * Math.cos(gy) + q[2] * Math.sin(gy), z = q[2] * Math.cos(gy) - q[0] * Math.sin(gy), y = q[1] * Math.cos(gx) - z * Math.sin(gx); z = q[1] * Math.sin(gx) + z * Math.cos(gx);
      var s = 1 / (1 - z * .22); e.style.opacity = o; e.style.transform = 'translate(' + (cx + x * uni * s) + 'px,' + (cy - y * uni * s) + 'px)';
    };
    var o1 = Math.max(0, 1 - Math.abs(P - 1) * 4);
    etiquetas.forEach(function (x) { pos(x[0], [x[1][0], x[1][1] - x[1][3] - .045, x[1][2]], o1); });
    pos(pista, [0, -1.08, 0], aprobado ? 0 : Math.max(0, 1 - Math.abs(P - 3) * 5));
    pos(sello, [SX, SELLO, .03], Math.max(0, (P - 3.75) * 4));
    dedoBoton.style.display = !aprobado && Math.abs(P - 3) < .3 ? '' : 'none';
    pide();
  }
  var SX = movil.matches ? -.42 : -.72, SELLO = (function () { var y = -9; mias.forEach(function (r) { if (Math.abs(r[0] - SX) < .02) y = Math.max(y, r[1]); }); return (y < -8 ? -.4 : y); })();
  fijo.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    var r = fijo.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    raton = [(x - cx) / uni, (cy - y) / uni]; punto = [(x / an - .5) * 2, (y / al - .5) * 2];
  });
  fijo.addEventListener('pointerleave', function () { raton = [9, 9]; punto = [0, 0]; });
  new IntersectionObserver(function (e) { visible = e[e.length - 1].isIntersecting; antes = performance.now(); pide(); }).observe(caja);
  new ResizeObserver(mide).observe(fijo);
  new MutationObserver(pinta).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  lienzo.addEventListener('webglcontextlost', function () { visible = false; });
  mide(); pinta();
})();

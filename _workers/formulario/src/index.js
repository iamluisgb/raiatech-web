// POST /api/contacto con JSON {nombre, correo, tarea, web}. Manda un correo con Reply-To de quien
// escribe. `web` es la trampa para bots: va oculta y una persona la deja vacía.
const CORREO_RE = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]{2,}$/;
const MAX_CUERPO = 16384;

const json = (cuerpo, status) => new Response(JSON.stringify(cuerpo), {
  status,
  headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' },
});
const campo = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export default {
  async fetch(request, env) {
    if (request.method !== 'POST') return json({ ok: false, error: 'método' }, 405);
    if (request.headers.get('Origin') !== new URL(request.url).origin) return json({ ok: false, error: 'origen' }, 403);

    const { success } = await env.ENVIOS.limit({ key: request.headers.get('CF-Connecting-IP') || 'sin-ip' });
    if (!success) return json({ ok: false, error: 'demasiados envíos' }, 429);

    let datos;
    try {
      const texto = await request.text();
      if (texto.length > MAX_CUERPO) return json({ ok: false, error: 'tamaño' }, 413);
      datos = JSON.parse(texto);
    } catch {
      return json({ ok: false, error: 'json' }, 400);
    }
    if (!datos || typeof datos !== 'object') return json({ ok: false, error: 'json' }, 400);
    // El bot recibe un «ok» y no se manda nada.
    if (datos.web) return json({ ok: true }, 200);

    // Sin saltos de línea en lo que acaba en una cabecera.
    const nombre = campo(datos.nombre, 100).replace(/[\r\n]+/g, ' ');
    const correo = campo(datos.correo, 200);
    const tarea = campo(datos.tarea, 4000);
    if (!nombre || !tarea || !CORREO_RE.test(correo)) return json({ ok: false, error: 'campos' }, 400);

    try {
      await env.CORREO.send({
        to: env.DESTINO,
        from: { email: env.REMITENTE, name: 'Web de Raiatech' },
        replyTo: correo,
        subject: `Raiatech · ${nombre} cuenta una tarea`,
        text: `${tarea}\n\n${nombre}\n${correo}`,
      });
    } catch (e) {
      console.error('envío fallido', e && e.message);
      return json({ ok: false, error: 'envío' }, 502);
    }
    return json({ ok: true }, 200);
  },
};

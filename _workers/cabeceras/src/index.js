// Cabeceras de seguridad y caché para raiatech.com (GitHub Pages detrás).
// Los scripts en línea solo se ejecutan con el nonce de esta respuesta, que el Worker pone a cada
// <script> con HTMLRewriter. Nada de onclick en el HTML: usa addEventListener en un .js.
const csp = (nonce) => [
  "default-src 'self'",
  `script-src 'self' 'nonce-${nonce}'`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data:",
  "connect-src 'self' https://cloud.umami.is",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  'upgrade-insecure-requests',
].join('; ');

const SEGURIDAD = {
  'Strict-Transport-Security': 'max-age=31536000',
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
};

// raiatech.css y site.js no llevan versión en la URL: un día de caché, para que un cambio se vea pronto.
function cache(p) {
  if (/\.(webp|png|jpe?g|svg|avif|gif|ico|woff2?)$/.test(p)) return 'public, max-age=2592000';
  if (/\.(css|js)$/.test(p)) return 'public, max-age=86400';
  return null;
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const md = /\.md$/i.test(url.pathname);
    // Anexo agent-ready: el gemelo también se pide como /x/index.md; se sirve /x.md.
    let pedir = request;
    if (md && url.pathname !== '/index.md' && /\/index\.md$/i.test(url.pathname)) {
      pedir = new Request(new URL(url.pathname.replace(/\/index\.md$/i, '.md') + url.search, url.origin).toString(), request);
    }
    const res = request.method === 'GET'
      ? await fetch(pedir, { cf: { cacheEverything: true, cacheTtl: 300 } })
      : await fetch(pedir);
    let r = new Response(res.body, res);
    for (const [k, v] of Object.entries(SEGURIDAD)) r.headers.set(k, v);
    if (md) {
      // Los .md son para que los lean los agentes, no para que los indexen los buscadores.
      r.headers.set('Content-Type', 'text/markdown; charset=utf-8');
      r.headers.set('X-Robots-Tag', 'noindex');
      if (res.ok) r.headers.set('Cache-Control', 'public, max-age=300');
      return r;
    }
    const nonce = btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16))));
    if ((res.headers.get('content-type') || '').startsWith('text/html')) {
      r = new HTMLRewriter().on('script', { element(e) { e.setAttribute('nonce', nonce); } }).transform(r);
    }
    // En un 304 no va CSP: el navegador mezclaría otro nonce con el HTML que ya tiene.
    if (res.status !== 304) r.headers.set('Content-Security-Policy', csp(nonce));
    const cc = res.ok ? cache(url.pathname) : null;
    if (cc) r.headers.set('Cache-Control', cc);
    return r;
  },
};

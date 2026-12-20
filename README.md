# raiatech-web

Web de Raiatech (raiatech.com): agentes de IA para pymes (portada) y servicios técnicos (/servicios). Estática, sin build.

```
index.html              portada: el producto (modelo, agentes, tareas, seguridad, cómo empezar) y contacto
servicios.html          servicios técnicos: auditorías, ingeniero por jornadas, formación, pruebas y dudas
assets/site.js          tema claro/oscuro, menú de móvil y firma del pie (todas las páginas)
assets/portada.js       solo portada: animación del visual del producto, circuito de «Cómo funciona» y formulario de piloto
assets/raiatech.css     design system compartido (tokens y componentes); reglas en AGENTS.md
patterns.html           muestra de componentes (noindex)
auditoria-ejemplo.html  informe real de fnfanalytics.com: primera versión (11-jul-2026) frente a la de hoy (noindex)
aviso-legal.html, privacidad.html, terminos.html
webs/                   kit para negocios locales: sin enlazar desde la portada y noindex (origen: experimentos/raiatech-webs)
CNAME                   dominio para GitHub Pages
```

Reglas: no nombrar clientes ni publicar fichas de auditoría de terceros sin permiso.

En local: `python3 -m http.server 8000` (los enlaces sin extensión, como `servicios` o `metodo`, solo resuelven en GitHub Pages; en local abre `servicios.html`).

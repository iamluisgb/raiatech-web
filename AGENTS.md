# AGENTS.md · raiatech-web

Web estática de Raiatech (raiatech.com), sin build. Despliega GitHub Pages desde `main`.

Desde dic-2026 la portada vende el producto (agentes de IA para pymes sobre un modelo de la empresa) y los servicios técnicos de siempre viven en `servicios.html` (enlazado como `servicios`, igual que `metodo`).

## Design system

- **Una sola fuente de estilo: `assets/raiatech.css`.** Tokens de color (oscuro por defecto, claro con `prefers-color-scheme:light`; `data-theme` en `<html>` manda sobre el sistema), base, cabecera, logo, pie, botones, tarjetas, notas por área (`.score`), estados (`.estado`) y páginas de texto (`.doc`). Toda página nueva la carga; en el `<style>` de cada página solo va lo exclusivo de esa página.
- **Nunca colores sueltos** en las páginas: usa los tokens (`var(--acento)`, `var(--on-surface)`…). Si hace falta un color nuevo, se añade como token en los dos temas.
- **`patterns.html`** (noindex) enseña todos los componentes. Tras tocar `raiatech.css`, ábrela en claro y en oscuro.
- **Tema claro/oscuro: `assets/site.js`** pone el botón `.tema` en la cabecera, guarda la elección en `localStorage` («tema») y sigue al sistema mientras no eliges. Toda página con `raiatech.css` lleva en el `<head>`, antes de la hoja, el script de una línea que fija `data-theme` (cópialo de `index.html`) y carga `assets/site.js` con `defer`. Nunca escribas `@media (prefers-color-scheme…)` en una página: usa `:root[data-theme=…]`.
- **Lenguaje de la portada** (inspirado en rat-labs.org, nov-2026): etiquetas de sección numeradas (`<p class="label"><span class="n">01</span> / Servicios</p>`), cabeceras de sección con texto a la izquierda y un dibujo de línea (`.dibujo`) a la derecha, y tarjetas solo donde hay un objeto que se compra o se abre (servicios, productos, dudas). Listas y cifras van en columnas con una línea arriba (`.col`, `.dato`, `.pasos li`). Los dibujos usan el trazo del ramiforme y el acento en un solo detalle; no inventes datos en ellos.
- **Páginas por secciones** (`<main class="seccionada">`, portada y `servicios`): `raiatech.css` da a `h1`, `h2` y `section` el tamaño, la línea de arriba y el espaciado, y tiene los bloques comunes (`.cabeza`, `.pasos`, `.col`, `.dato`/`.cifra`, `.faq`, `.cierre`, `.yo`, `.entradilla`, `.grid2/3/4`, `.cols`). No los copies al `<style>` de la página.
- **Portada (producto), secciones e id:** hero `#producto` (antetítulo, H1 en dos líneas con la segunda en acento, `.entradilla`, botones y el visual `#demo`) · 01 `#problema` · 02 `#como` Cómo funciona · 03 `#modelo` · 04 `#tareas` · 05 `#seguridad` Auditable por diseño · 06 `#base` (con la tabla `.comparar`, que en móvil se apila) · 07 `#pruebas` Prueba · 08 `#empezar` · 09 `#yo` Fundador (`/webs` enlaza a `../#yo`) · 10 `#preguntas` · 11 `#contacto` (formulario). Navegación de todas las páginas: Producto · Cómo funciona · Tareas · Seguridad · Servicios · Preguntas y la llamada «Solicita un piloto» a `./#contacto`.
- **Visual del producto** (`figure.demo`, en `patterns.html`): modelo (`svg.grafo`, `g.nodo`, `.nodo.ac`, `.permiso`), tarjeta del agente (`.agente`: versión, `.estado`, `dl.campos`, `ul.checks` con `li.aviso`, `.decide`) y traza (`ol.traza`, `li.hecho`/`li.espera`, pasos con `details`). Hecho en HTML/CSS, sin imágenes. Datos inventados: siempre con el pie `.ilustrativo` «Ejemplo ilustrativo · empresa y datos inventados» y nombres que no puedan confundirse con una empresa real («Proveedor Ejemplo S.L.»). Estados de la tarjeta: Esperando aprobación, Aprobada, Corregida, Rechazada, Escrita (neutros, `.estado`), Verificada (`.estado.bien`), No cuadra (`.estado.malo`). `assets/portada.js` lo anima solo al verse, con botón de pausa, y lo deja quieto con `prefers-reduced-motion` o sin JS.
- **Fase de una tarea** (`.fase.lista` «Disponible para piloto», `.fase.pruebas` «En pruebas», `.fase.luego` «Próximamente»): dice qué está construido, no si algo va bien; nunca verde ni carmín. Cada fase lleva su explicación visible (leyenda) además del `title`. Cambia la fase en la web el mismo día que cambie en el producto y actualiza la fecha «Estado a …».
- **Formulario** (`.formulario`, `.estado-form`): no hay servidor y la CSP solo deja `form-action 'self'`, así que `portada.js` prepara un `mailto:` con los campos. Junto al formulario va siempre el correo a la vista.
- **Firma del pie:** `svg.firma` con el path del símbolo; `site.js` la dibuja al verse (desactivado con `prefers-reduced-motion`).
- La cabecera y el pie compartidos se aplican a `body>header` y `body>footer`; un `header` dentro de otro bloque (como el del informe) no los hereda.
- **Cabecera** (disposición inspirada en trysynara.com, dic-2026): flota sobre el fondo, sin línea inferior, y es más ancha que el contenido (1280 px). Logo a la izquierda, enlaces en una píldora centrada (`<nav id="secciones" aria-label="Secciones">`, borde fino y `--surface`), y a la derecha `<div class="acciones">` con la llamada a la acción `<a class="btn cta">` y el menú `<a class="menu" href="#secciones" aria-controls="secciones" aria-label="Abrir menú">` (copia el marcado de `index.html`); `site.js` pone el botón `.tema` delante. Por debajo de 860 px la píldora es un desplegable: `site.js` le da a `.menu` papel de botón con `aria-expanded`, lleva el foco al primer enlace al abrir con teclado, y Escape, un clic fuera o elegir un enlace lo cierran; sin JS abre con `:target`. En móvil la llamada a la acción va con borde, sin relleno. Las páginas internas enlazan a las secciones de la portada (`./#servicios`…). Enlaces a 14 px, color `--on-bg`; el hover es solo fondo `--surface-2` (el acento sobre `--surface-2` en oscuro no llega a 4,5).

## Paleta «Earth» (materiales del abrigo de Puerto Roque)

| Token | Claro | Oscuro | Uso |
|---|---|---|---|
| `--bg` | `#fbfaf6` | `#252722` (carbón) | Fondo |
| `--surface` / `--surface-2` | `#ffffff` / `#f1ece2` | `#2e302b` / `#383a34` | Tarjetas / superficies secundarias |
| `--on-bg` / `--on-surface` | `#252722` / `#6b6459` | `#f2efe7` (caliza) / `#d6c4a9` (arenisca) | Texto / texto secundario |
| `--acento` | `#a3432b` (hematita) | `#dc8b58` | Texto de acento, enlaces, etiquetas |
| `--electric` / `--on-electric` | `#a3432b` / blanco | `#d17a43` / carbón | Botón principal |
| `--ocre` | `#a3432b` | `#d17a43` | Logo |
| `--bien` / `--mejorable` / `--malo` | `#00744a` / `#8a5a12` / `#b3123a` | `#3ddc97` / `#e3b25f` / `#ff7a9a` | **Solo estados**, nunca decoración |

Reglas:
- El ocre `#d17a43` **nunca como texto en claro** (contraste 2,8). La hematita **nunca sobre carbón** (2,4).
- Texto normal con contraste ≥ 4,5:1 en los dos temas; compruébalo al añadir combinaciones.
- Verde y carmín solo significan «bien» y «mal», siempre con su etiqueta de texto.
- Sin barras de acento laterales (`border-left` de color) para marcar estado. Sin retícula de fondo.
- Tipografía: Space Grotesk (titulares), Inter (texto), JetBrains Mono (datos y etiquetas).
- Logo: silueta del ramiforme calcada del calco del panel 4 de Puerto Roque (diciembre 2026; un solo path, `fill-rule="evenodd"`, `viewBox="70 72 114 354"`): `images/raiatech-simbolo.svg`, también inline en la cabecera (`.simbolo`, 10×30 px) y en la firma del pie, + «raia**tech**». `favicon.svg` y `apple-touch-icon.png` (ocre sobre carbón, 180×180) usan la misma silueta.

## Contenido

- Portada: sin precios ni cifras de cuota (diagnóstico «1 semana», piloto «3-4 semanas · precio cerrado por escrito»), sin nombrar a competidores (tampoco a Palantir) y sin prometer lo que no esté construido: lo no construido va como «Próximamente» o no va. El copy de origen está marcado con `[NO PROBADO]`/`[DECIDE LUIS]`; esas marcas nunca llegan a la web.
- No nombrar clientes ni publicar fichas de auditoría de terceros sin permiso. En la consultoría (`servicios`), sin precios publicados ni mención a Fundae hasta que Luis lo decida. /webs sí publica su precio (490 €, decidido el 9-nov-2026).
- La voz y las fichas de contenido viven en `projects/content-engine` (`brands/raiatech.md`).

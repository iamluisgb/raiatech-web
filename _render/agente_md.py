#!/usr/bin/env python3
"""Genera los gemelos .md de raiatech.com a partir del HTML (capa agent-ready).

Uso: python3 _render/agente_md.py   (desde cualquier sitio; escribe <pagina>.md al lado)
Si cambias una pagina, vuelve a pasarlo y comprueba que el .md sigue teniendo los mismos
numeros (los tokens de datos que cuenta el anexo agent-ready, AR-08).
"""
import re, html as H, unicodedata
from html.parser import HTMLParser
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
PAGES = {'index': 'index.html', 'servicios': 'servicios.html', 'metodo': 'metodo.html',
         'privacidad': 'privacidad.html', 'terminos': 'terminos.html', 'aviso-legal': 'aviso-legal.html'}

class MD(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.out = []; self.skip = 0; self.href = None
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in ('script', 'style', 'svg', 'noscript', 'template'):
            self.skip += 1; return
        if self.skip: return
        if tag in ('h1', 'h2', 'h3', 'h4'):
            self.out.append('\n\n' + '#' * int(tag[1]) + ' ')
        elif tag == 'p': self.out.append('\n\n')
        elif tag == 'li': self.out.append('\n- ')
        elif tag == 'br': self.out.append('\n')
        elif tag in ('ul', 'ol', 'table', 'footer', 'header', 'nav', 'main', 'section', 'div'):
            self.out.append('\n')
        elif tag == 'a': self.out.append('['); self.href = a.get('href', '')
        elif tag in ('strong', 'b'): self.out.append('**')
        elif tag in ('em', 'i'): self.out.append('*')
        elif tag in ('td', 'th'): self.out.append(' | ')
    def handle_endtag(self, tag):
        if tag in ('script', 'style', 'svg', 'noscript', 'template'):
            self.skip = max(0, self.skip - 1); return
        if self.skip: return
        if tag == 'a' and self.href is not None:
            h = self.href
            if h.startswith('mailto:'): h = h.split('?')[0]   # sin query: los %20/%C3 no son datos de la página
            self.out.append(']' + ('(' + h + ')' if h and not h.startswith('#') else ''))
            self.href = None
        elif tag in ('strong', 'b'): self.out.append('**')
        elif tag in ('em', 'i'): self.out.append('*')
    def handle_data(self, data):
        if self.skip: return
        t = re.sub(r'\s+', ' ', data)
        if not t.strip(): return
        self.out.append(t)

def texto_visible(html):
    h = re.sub(r'<!--[\s\S]*?-->', ' ', html)
    h = re.sub(r'<(script|style|noscript|svg|template)\b[\s\S]*?</\1>', ' ', h, flags=re.I)
    h = re.sub(r'<[^>]+>', ' ', h)
    return re.sub(r'\s+', ' ', H.unescape(h)).strip()

def norm(s):
    s = unicodedata.normalize('NFD', str(s).lower())
    s = ''.join(c for c in s if unicodedata.category(c) != 'Mn')
    return re.sub(r'\s+', ' ', s).strip()

TOKEN = re.compile(r'\d[\d.,]*\s?(?:€|euros?|%|h\b|:\d{2})?|\+?34\d{9}|\b[6-9]\d{8}\b|[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}', re.I)

def a_md(html):
    p = MD(); p.feed(html)
    t = ''.join(p.out)
    t = re.sub(r'[ \t]+', ' ', t)
    t = re.sub(r'\n{3,}', '\n\n', t)
    lines = [l.rstrip() for l in t.split('\n')]
    return '\n'.join(lines).strip() + '\n'

for name, f in PAGES.items():
    html = (REPO / f).read_text(encoding='utf-8')
    md = a_md(html)
    (REPO / f'{name}.md').write_text(md, encoding='utf-8')
    vis = texto_visible(html)
    nm = norm(md)
    faltan = sorted({t for t in TOKEN.findall(vis) if norm(t) not in nm})
    print(f'{name}.md {len(md):6d} B  tok_faltan={len(faltan)} {"".join(faltan[:12])}')

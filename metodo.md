Cómo puntúo · Raiatech

[raiatech](./)
[Cómo funciona](./#como)[Tareas](./#tareas)[Seguridad](./#seguridad)[Servicios](servicios)[Preguntas](./#preguntas)
[Cuéntanos una tarea](./#contacto)[]

# Cómo puntúo

Método v1 · diciembre de 2026. Es el que usan los informes del paquete «Tu web o tu app».

Cómo se pone la nota de una auditoría del paquete **«Tu web o tu app»**. La idea es que dos personas que midan la misma web el mismo día saquen la misma nota: cada área la da una herramienta o una norma de referencia, no la opinión del auditor. Lo que sí es criterio propio, los pesos, está escrito y razonado abajo.

## 1. Marco

- **Modelo de calidad: ISO/IEC 25010:2023**, el modelo oficial de calidad de un producto software. Tiene nueve características: idoneidad funcional, eficiencia de desempeño, compatibilidad, capacidad de interacción (antes «usabilidad»), fiabilidad, seguridad, mantenibilidad, flexibilidad (antes «portabilidad») y protección. De ellas salen las áreas. [ISO](https://www.iso.org/standard/78176.html) · lista de características en [arc42](https://quality.arc42.org/standards/iso-25010) (la norma es de pago).
- **Proceso de evaluación: ISO/IEC 25040:2024**: definir, diseñar, planificar, ejecutar y concluir la evaluación. La norma no fija métodos de prueba: deja que la evaluación elija sus medidas y sus pesos, y pide que queden escritos. Este documento es eso. [ISO](https://www.iso.org/standard/83467.html)
- **Precedente para puntuar una web con criterios, pesos y una nota agregada: WebQEM.** Olsina, L. y Rossi, G. (2002), «Measuring Web Application Quality with WebQEM», *IEEE MultiMedia* 9(4), 20-29. DOI [10.1109/MMUL.2002.1041945](https://doi.org/10.1109/MMUL.2002.1041945).

## 2. Las seis áreas

Cada área se puntúa de 0 a 10.

 | Área | Característica ISO/IEC 25010 | Cómo se mide | Fuente | **Desempeño** | Eficiencia de desempeño | Nota de rendimiento de Lighthouse en móvil (4G lenta y CPU ×4 simuladas), ÷ 10. Mediana de 3 pasadas | [Lighthouse](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring) · umbrales de Core Web Vitals: LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1 en el percentil 75 ([web.dev](https://web.dev/articles/defining-core-web-vitals-thresholds)) | **Accesibilidad** | Capacidad de interacción (inclusividad) | Nota de accesibilidad de Lighthouse, ÷ 10. Es la media ponderada de las pruebas de axe-core según su impacto | [Lighthouse](https://developer.chrome.com/docs/lighthouse/accessibility/scoring) · WCAG 2.2, que es también la norma [ISO/IEC 40500:2025](https://www.w3.org/WAI/news/2025-10-21/wcag22-iso) | **Seguridad** | Seguridad | Puntuación de MDN HTTP Observatory ÷ 10 (por encima de 100 cuenta como 100). Revisa CSP, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, cookies, redirección a HTTPS e integridad de los scripts externos | [Mozilla](https://developer.mozilla.org/en-US/observatory/docs/tests_and_scoring): base 100, penalizaciones y bonificaciones solo a partir de 90; A+ desde 100, A desde 90 | **Visibilidad en buscadores** | No está en ISO 25010: es requisito de negocio | Nota de SEO de Lighthouse, ÷ 10 | [Lighthouse SEO](https://developer.chrome.com/docs/lighthouse/seo) · [Google Search Essentials](https://developers.google.com/search/docs/essentials) | **Buenas prácticas** | Fiabilidad y compatibilidad | Nota de buenas prácticas de Lighthouse (errores de consola, HTTPS, API obsoletas…), ÷ 10 | [Lighthouse](https://developer.chrome.com/docs/lighthouse/best-practices) | **Cumplimiento legal** | No está en ISO 25010: es requisito legal en España | Comprobaciones de la tabla de abajo: cumplidas ÷ aplicables × 10 | LSSI, RGPD y AEPD

### Comprobaciones de cumplimiento

Un navegador abre la portada sin aceptar nada y mira lo que se puede comprobar desde fuera.

 | Comprobación | Vale 1 si… | Norma | Identificación del titular | La portada o sus páginas legales (aviso legal, términos, privacidad) dan NIF y domicilio. Si solo da uno de los dos, vale 0,5. No se aplica a prestadores establecidos fuera de España | [LSSI art. 10.1 a) y e)](https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758) | Política de privacidad | Hay un enlace a la política de privacidad | RGPD art. 13 | Consentimiento previo | Antes de consentir no se guarda ninguna cookie no técnica (_ga, _fbp, _hj…) ni se envían datos de medición o publicidad (Google Analytics, Meta, LinkedIn, Hotjar, Clarity…). Cargar la librería sin guardar ni enviar nada, como hace Tag Manager con el modo de consentimiento, no cuenta | [LSSI art. 22.2](https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758) (Directiva 2002/58/CE art. 5.3 fuera de España) | Rechazar al mismo nivel | Si el banner tiene «Aceptar», tiene también «Rechazar» en la primera capa. Sin banner con «Aceptar», o fuera de España, no se aplica | [Guía de cookies de la AEPD, julio de 2023](https://www.aepd.es/prensa-y-comunicacion/notas-de-prensa/aepd-actualiza-guia-cookies-para-adaptarla-a-nuevas-directrices-cepd), exigible desde el 11-ene-2024 | Formularios | Los formularios que piden correo o teléfono informan de la privacidad. Sin formularios, no se aplica | RGPD art. 13

## 3. Nota global y pesos

La nota global es la **media ponderada** de las áreas, sobre 10, con un decimal. Los pesos dependen del perfil de la web, como propone WebQEM: no pesa lo mismo la seguridad en una web que explica que en una donde se paga o se entra con contraseña.

 | Área | Informativa | Transaccional (login, pagos o datos de clientes) | Desempeño | 20 % | 15 % | Accesibilidad | 20 % | 15 % | Seguridad | 15 % | 30 % | Visibilidad en buscadores | 20 % | 10 % | Buenas prácticas | 10 % | 10 % | Cumplimiento legal | 15 % | 20 %

Por qué así: en una web informativa lo que más cuesta dinero es que no la encuentren, que tarde o que no se pueda usar, y por eso desempeño, accesibilidad y visibilidad en buscadores suman el 60 %. En una transaccional, un fallo de seguridad o de datos personales es lo más caro, y seguridad y cumplimiento suman el 50 %. Los pesos son una decisión de este método y se revisarán con la experiencia; cada informe dice con qué versión y perfil se hizo.

## 4. Límites, dichos claramente

- **La accesibilidad automática no es una auditoría WCAG.** Lighthouse solo cubre las pruebas que se pueden automatizar. Un 10 aquí no significa que la web cumpla WCAG 2.2 AA: eso pide revisión manual, que va aparte.
- **Lighthouse varía entre pasadas.** Por eso se usa la mediana de 3, como recomienda su [documentación](https://github.com/GoogleChrome/lighthouse/blob/main/docs/variability.md) (la de 5 es aún más estable). Una pasada suelta puede moverse unos puntos.
- **El Observatory mide cabeceras y configuración, no vulnerabilidades del código.** Una revisión de seguridad a fondo sigue [OWASP ASVS 5.0](https://github.com/OWASP/ASVS) y es otro paquete.
- **El cumplimiento se comprueba desde fuera.** Detecta lo visible (enlaces, NIF, cookies antes de consentir, el banner), no si el contenido de los textos legales es correcto. Eso es trabajo de un abogado.
- **Solo cubre el paquete «Tu web o tu app».** Los paquetes «Fiabilidad de tu servicio» y «Tu sistema con IA» siguen con la rúbrica anterior (notas por área a criterio, sobre 4) hasta su método propio. Sus referencias serán Google SRE y los marcos Well-Architected para fiabilidad, y [OWASP Top 10 para LLM](https://genai.owasp.org/resource/owasp-top-10-for-llm-applications-2025/), NIST AI RMF, ISO/IEC 42001 y el art. 50 del AI Act para IA.

## Historial

- **v1 · 1-dic-2026.** Primera versión. Sustituye a la rúbrica a criterio sobre 4 por área.

© 2026 Raiatech · España
[Aviso legal](aviso-legal.html)[Privacidad](privacidad.html)[Términos](terminos.html)[hola@raiatech.com](mailto:hola@raiatech.com)

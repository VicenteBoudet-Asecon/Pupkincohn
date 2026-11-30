# Pupkin Cohn — sitio web

Sitio estático (HTML + CSS + JavaScript, sin dependencias ni paso de compilación) para **pupkincohn.com**.
Bilingüe español / inglés con selector **ES | EN**.

**Demo en línea:** https://vicenteboudet-asecon.github.io/Pupkincohn/ (contenido de ejemplo; ver «Pendientes antes de publicar»).

## Estructura

```
index.html                 Un solo archivo con todas las pestañas (el español es el texto original)
assets/
  css/styles.css           Sistema de diseño y estilos
  js/main.js               Comportamiento: pestañas, idioma, menú, acordeón, formulario…
  js/lang-en.js            Traducciones al inglés (+ textos que solo usa JavaScript)
  fonts/                   Jost (variable), alojada localmente
  img/                     Logo vectorial, favicon, imagen para redes (og-image.png) y fotos del hero/firma
Logo/                      Originales de marca (.ai / .png). Solo en el equipo local: no se publica en GitHub
robots.txt, sitemap.xml
```

## Pestañas

El sitio no es una página larga: cada sección es una **pestaña** y se muestra una a la vez.

| Pestaña | Dirección | Contenido |
|---|---|---|
| Inicio | `#inicio` | Hero con mensajes rotativos, accesos rápidos a las áreas, tarjetas-resumen de las demás pestañas, «A quiénes asesoramos» y llamado a contacto |
| La firma | `#firma` | Presentación y pilares |
| Áreas de práctica | `#areas` | Acordeón de las seis áreas |
| Enfoque | `#enfoque` | Método en cuatro etapas |
| Equipo | `#equipo` | Organigrama |
| Contacto | `#contacto` | Datos y formulario |

La pestaña abierta vive en la URL (`…/#equipo`), así que se puede enlazar, recargar y usar el botón Atrás. Si falta o no existe el `#`, se abre Inicio.

- **Agregar una pestaña:** en `index.html`, cree `<section class="section view" id="nueva">…</section>`; agregue `'nueva'` a la lista de rutas del `<script>` del `<head>` y a `ROUTES` en `assets/js/main.js`; agregue su regla `.js[data-route="nueva"] #nueva` junto a las demás en `styles.css` (bloque «Tabs»); y un enlace `<a href="#nueva">` en el menú.
- Sin JavaScript, todas las pestañas se muestran una debajo de otra, como una página larga normal.

## Cómo editar textos

Cada texto traducible tiene un atributo `data-i18n="clave"` en `index.html`.

1. Cambie el texto en **español** directamente en `index.html`.
2. Cambie su equivalente en **inglés** en `assets/js/lang-en.js` (misma clave).

Para agregar un texto nuevo: añada `data-i18n="mi.clave"` al elemento y la clave `'mi.clave'` al diccionario inglés.
Para traducir un atributo (p. ej. `aria-label`, `placeholder`, `content`): `data-i18n-attr="aria-label:mi.clave"`.

El idioma inicial se decide así: `?lang=en` en la URL → idioma elegido antes por la persona → idioma del navegador.

## Pendientes antes de publicar

Buscar `TODO` en `index.html`. Hoy el sitio contiene contenido de ejemplo que **debe revisarse o reemplazarse**:

- **Fotografías** (`assets/img/hero-*.jpg` y `firma-*.jpg`): son fotos de uso libre de [Pexels](https://www.pexels.com/) puestas como marcador de posición (fotos *Low-Angle Photo of Glass Buildings*, de Brett Sayles, y *Blue Glass Building*, de Erik Petkov). La licencia de Pexels permite uso comercial sin atribución, pero conviene reemplazarlas por fotografías propias del estudio (oficina, equipo). Mantenga los mismos nombres de archivo o cambie las rutas en `index.html`.
- **Mensajes del hero**: son tres y rotan solos cada 7 s (con botón de pausa; no rotan si la persona pidió menos movimiento). Se editan en `index.html` (`hero.title`, `hero.s2.t`, `hero.s3.t` y sus textos).
- **Equipo** (sección 04): ya están los nombres y cargos en forma de organigrama (socios → dirección → abogados senior → abogados junior). Faltan fotografías y reseñas: hoy cada persona se muestra con sus iniciales; para poner una foto, reemplace el `<span>` de iniciales dentro de su `.avatar` por `<img src="assets/img/equipo/nombre.jpg" alt="">`.
- **Datos de contacto**: se asumió `contacto@pupkincohn.com`; falta confirmar el correo y agregar teléfono y dirección.
- **Descripciones de áreas de práctica** y textos de la firma: son una propuesta redactada a partir del giro (estudio legal tributario); deben ser validados por los socios.
- **Formulario de contacto**: sin servidor, abre el correo del visitante con el mensaje prellenado. Para recibirlo directo, indique un servicio en `FORM_ENDPOINT` (inicio de `assets/js/main.js`), por ejemplo Formspree.
- **Política de privacidad / aviso legal**: el formulario recoge datos personales; se recomienda publicar una política de privacidad y enlazarla en el pie de página.

## Probar localmente

```bash
python -m http.server 8000
# abrir http://localhost:8000
```

## Publicar

Es un sitio estático: sirve cualquier hosting (Netlify, Vercel, Cloudflare Pages, GitHub Pages, cPanel…).
Suba el contenido de esta carpeta (sin `Logo/` si no desea exponer los originales) a la raíz del dominio.

## Marca y estilo

- Diseño claro y limpio: fondo blanco y gris azulado suave, con el azul corporativo **#3B6FAB** (tomado del logo) como único acento.
- Una sola tipografía, **Jost** (sans geométrica, cercana a la del logotipo), en ancho normal y pesos regulares. No usa cursivas: el énfasis es el color azul.
- Esquinas casi rectas, en línea con el rectángulo del monograma PKCN.
- El hero admite fácilmente una fotografía a ancho completo (como en bovemontero.com) cuando existan imágenes propias del estudio.

# Jorge Lorenzo Álvarez · Academic website

Web académica estática para **https://jlorenzoalvarez.github.io/**.
Diseño original inspirado en la claridad y organización de las webs académicas
como al-folio. HTML, CSS y JavaScript sin dependencias, instalación ni compilación.

## Ver la web en tu ordenador

Abre esta carpeta en Visual Studio Code. En **Terminal → Nueva terminal**, ejecuta:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Abre **http://127.0.0.1:8000** en el navegador. Para detener el servidor, pulsa
`Ctrl + C` en la terminal. También puedes abrir `index.html` directamente, aunque
el servidor local reproduce mejor el comportamiento de GitHub Pages.

## Comparar las paletas de colores

- Verde original: abre `index.html`.
- Azul tinta y marfil: abre `preview-style2.html`.

La vista azul conserva la paleta al navegar por todas las secciones, abrir
subpáginas o recargar. Los enlaces internos añaden `?palette=blue`; también puedes
abrir cualquier página directamente con ese parámetro, como
`research.html?palette=blue`. La selección no se guarda como preferencia global:
puedes comparar el verde y el azul en pestañas independientes. Para abrir
explícitamente el verde, usa `index.html?palette=green`.

`style2.css` importa el diseño de `style.css` y cambia únicamente la paleta.
El archivo `assets/js/palette.js` aplica la variante y conserva la selección en
los enlaces internos a páginas; los archivos PDF y enlaces externos no se modifican.

Los enlaces a webs externas se abren en una pestaña nueva, tanto en los HTML
como en el contenido generado desde `content.js`. La regla se aplica también
al cambiar los filtros. Los enlaces internos y los de correo mantienen su
comportamiento habitual.

## Organización de la web

El menú principal contiene **About · Research · Teaching · Materials · CV**.

- **About**: biografía, foto, noticias y publicaciones seleccionadas (cuando haya artículos destacados).
- **Research**: líneas y proyectos de investigación; navegación interna a
  **Publications** (artículos y preprints) y **Contributions** (charlas, pósteres,
  seminarios y congresos).
- **Teaching**: clases, cursos y materiales docentes.
- **Materials**: código, diapositivas, pósteres, notas y otros recursos para la comunidad.
- **CV**: trayectoria académica, con resúmenes de docencia y contribuciones.

Publications y Contributions son páginas propias accesibles desde Research.
En ambas, Research permanece resaltada en el menú principal y la navegación
interna permite volver a Overview o pasar de una lista a la otra. Contributions
se guarda en `talks.html` y sus datos siguen en `talks` y `talksIntro` de `content.js`.

## Dónde editar

| Archivo | Qué modifica |
| --- | --- |
| `assets/js/content.js` | Nombre, biografía, afiliación, enlaces, foto, investigación, artículos, novedades y CV. |
| `assets/css/style.css` | Colores, tipografía, tamaños y distribución. Las variables de color están al principio. |
| `index.html` | Estructura de la página de presentación. |
| `research.html` | Estructura de investigación. |
| `publications.html` | Lista de publicaciones, dentro de Research. |
| `teaching.html` | Clases, cursos y materiales docentes. |
| `talks.html` | Contributions: charlas, pósteres y congresos, dentro de Research. |
| `materials.html` | Recursos para compartir, con filtros por tipo. |
| `cv.html` | Estructura del CV. |
| `404.html` | Página para direcciones que no existen. |
| `assets/images/` | Fotos e ilustraciones. |
| `assets/documents/` | CV en PDF u otros documentos. |

**Para empezar, edita únicamente `assets/js/content.js`.** Guarda y recarga el
navegador. Si conserva una versión anterior, pulsa `Ctrl + F5`.

El contenido está en inglés; puedes cambiar los textos en `content.js` y los
rótulos de navegación en los HTML. Si cambias toda la web a español, cambia también
`<html lang="en">` por `<html lang="es">` en cada página.

El archivo de contenido usa JavaScript: conserva las comillas, comas, corchetes
y llaves. Los textos se insertan como texto normal, no como HTML. Escribe `\n`
dentro de una cadena para separar párrafos en descripciones largas.

En `bio`, cada párrafo puede ser texto o una lista que combine texto con enlaces
como `{ label: "my CV", url: "cv.html" }`. No es necesario escribir HTML.

En `research`, cada tema tiene `title`, `description`, `keywords` y `diagram`.
Los esquemas disponibles son `gibbs` (preparación de estados de Gibbs), `recovery`
(correlaciones y recuperación local) y `thermalization` (cadena de espines acoplada
a un baño térmico). Son esquemas conceptuales en SVG, con etiquetas legibles y
colores que siguen la paleta y el modo claro u oscuro de la web.

### Foto, correo y perfiles

En `content.js`:

```js
email: "tu-correo-profesional",
scholar: "https://scholar.google.com/citations?user=TU_IDENTIFICADOR",
orcid: "https://orcid.org/TU_IDENTIFICADOR",
photo: "assets/images/profile.jpg",
photoAlt: "Portrait of Jorge Lorenzo Álvarez",
cvPdf: "assets/documents/cv.pdf",
```

Guarda la foto y el PDF en esas rutas antes de activar sus enlaces. Los campos
vacíos (`""`) ocultan los enlaces correspondientes. Hasta que añadas una foto se
muestra una ilustración vectorial abstracta original, sin representar a una persona.
Si una foto configurada no carga, se recupera la ilustración.

### Publicaciones

La lista `publications: []` está vacía intencionadamente. Añade objetos siguiendo
esta estructura y sustituye todos los textos de ejemplo por información real:

```js
publications: [
  {
    title: "Título real del artículo",
    authors: ["Jorge Lorenzo Álvarez", "Nombre de otro autor"],
    year: 2026,
    venue: "Nombre de la revista o Preprint",
    abstract: "Resumen real del artículo.",
    selected: true,
    links: {
      arXiv: "https://arxiv.org/abs/IDENTIFICADOR",
      DOI: "https://doi.org/IDENTIFICADOR",
      PDF: "assets/documents/articulo.pdf",
      Code: "https://github.com/USUARIO/REPOSITORIO"
    },
    bibtex: `@article{clave,
  title = {Título real del artículo},
  author = {Lorenzo Álvarez, Jorge},
  year = {2026}
}`
  }
],
```

Puedes omitir `abstract`, `bibtex`, `venue`, enlaces y cualquier dato opcional.
La página agrupa los artículos por año y activa búsqueda y filtro al añadir el
primer artículo. `selected: true` hace que el artículo aparezca también en Inicio
(hasta tres). No incluyas enlaces de ejemplo sin sustituirlos por los reales.

### Docencia: Teaching

Edita `teachingIntro` y el array `teaching` de `content.js`. Cada entrada puede
representar una asignatura, una clase o una colaboración docente. Las entradas
se agrupan por curso académico (`period`). Los cursos académicos conservan el
orden de su primera aparición en la lista; coloca primero la docencia actual.
Las asignaturas aparecen en una lista, con el título en negrita, la institución
en la misma línea y los detalles de docencia como subviñetas.
El campo opcional `url` enlaza el nombre de la asignatura a su guía docente.

```js
teachingIntro: "Texto de presentación de tu docencia.",
teaching: [
  {
    title: "Título real de la clase o curso",
    course: "Nombre de la asignatura, si es diferente del título",
    institution: "Institución donde impartes la clase",
    role: "Lecturer",
    period: "Curso académico o fechas reales",
    description: "Breve descripción del contenido o de tu participación.",
    links: {
      Syllabus: "assets/documents/programa.pdf",
      Slides: "assets/documents/transparencias.pdf",
      Materials: "https://ENLACE_REAL"
    }
  }
],
```

Solo `title` es necesario. Puedes omitir el resto de campos o dejar cadenas vacías.
Los nombres de los enlaces (`Syllabus`, `Slides`, `Materials`) son libres. Guarda
los documentos antes de enlazarlos. La lista vacía muestra un estado sin cursos.

### Congresos, charlas y pósteres: Contributions

Edita `talksIntro` y el array `talks`. Esta página reúne contribuciones orales,
charlas invitadas, pósteres y seminarios. `Research` presenta tus líneas y proyectos;
`Contributions` registra dónde y cómo los has presentado. Si una contribución tiene un
artículo en actas, el artículo puede figurar en `publications` y la presentación
en `talks`, con los enlaces correspondientes.

```js
talks: [
  {
    title: "Título real de la contribución",
    event: "Nombre real del congreso, escuela o seminario",
    type: "Contributed talk",
    date: "AAAA-MM-DD",
    location: "Ciudad, país, o Online",
    description: "Descripción opcional de la contribución.",
    links: {
      Event: "https://ENLACE_REAL",
      Slides: "assets/documents/charla.pdf",
      Poster: "assets/documents/poster.pdf",
      Video: "https://ENLACE_REAL"
    }
  }
],
```

Sustituye `AAAA-MM-DD` por una fecha real (año-mes-día). Las entradas se ordenan
de la más reciente a la más antigua; las que no tienen fecha quedan al final.
La página permite filtrar por **All Contributions**, **Talks** o **Poster Sessions**,
con el mismo diseño de filtros que Materials. `type` es texto libre: si contiene
`Poster` (por ejemplo, `Poster presentation` o `Poster session`), la entrada aparece
al filtrar por Poster Sessions; el resto aparece en Talks, incluidos `Invited talk`,
`Contributed talk` y `Seminar`. El tipo se muestra en una etiqueta enmarcada.
Los filtros conservan el orden por fecha. Una categoría sin entradas muestra una
breve nota. Omite los enlaces que no correspondan. Solo `title` es necesario.

### Recursos compartidos: Materials

Edita `materialsIntro` y la lista `materials` de `content.js`. Cada entrada es un
recurso que quieras compartir: código, diapositivas, pósteres, apuntes, tutoriales
o cualquier otro material. Los filtros se crean automáticamente a partir de `type`.
Puedes usar las categorías que necesites; si omites `type`, aparece como `Other`.

```js
materials: [
  {
    title: "Título real del recurso",
    type: "Code",
    year: 2026,
    context: "Proyecto, clase o congreso relacionado (opcional)",
    description: "Qué contiene el recurso y para qué puede servir.",
    links: {
      GitHub: "https://github.com/USUARIO/REPOSITORIO",
      Documentation: "https://ENLACE_REAL"
    }
  },
  {
    title: "Título real de unas diapositivas",
    type: "Slides",
    description: "Breve descripción del contenido.",
    links: {
      PDF: "assets/documents/diapositivas.pdf"
    }
  }
],
```

Solo `title` es obligatorio. Los recursos conservan el orden de la lista. Los
enlaces pueden apuntar a archivos del sitio (`assets/documents/`) o a recursos
externos, como GitHub. Sustituye los ejemplos por tus datos y guarda los archivos
antes de enlazarlos. No se incluyen materiales de ejemplo en la web publicada.

Para mostrar una miniatura junto al recurso, añade `preview` con la ruta de una
imagen, por ejemplo `assets/images/quarc-2026-poster-preview.jpg`, y sus dimensiones
en `previewWidth` y `previewHeight`. `previewAlt` permite personalizar el texto
alternativo. La miniatura abre el primer enlace válido de `links`. En pantallas
pequeñas se coloca encima del texto. Si omites `preview`, se muestra solo el texto.

Una misma presentación puede enlazarse desde su contribución en `talks`, desde
una clase en `teaching` y desde `materials`, usando la misma ruta: no necesitas
duplicar el archivo. Materials facilita encontrar el recurso; Contributions y
Teaching explican el evento o la clase asociados.

### CV

El array `cv` contiene secciones con un título y una lista de entradas:

```js
{
  title: "Education",
  entries: [
    {
      title: "Nombre de la titulación",
      subtitle: "Universidad o institución",
      date: "Año de inicio – Año de fin",
      description: "Descripción opcional.",
      url: ""
    }
  ]
}
```

Las secciones sin entradas no se muestran. Puedes añadir, quitar o reordenar
secciones. Las secciones tituladas exactamente `Teaching` y `Contributions`
se completan automáticamente con tus listas `teaching` y `talks` cuando sus
`entries` están vacíos. Si escribes entradas propias en el CV, se usan esas en
su lugar: así puedes ofrecer un resumen distinto sin modificar las páginas
detalladas. El CV también dispone de estilos para **Imprimir → Guardar como PDF**.

### Novedades

La sección **News** aparece en **About**, debajo de tu presentación y antes de
las líneas de investigación. Mientras la lista esté vacía, muestra «No news to
share yet.». Al añadir una noticia, ese aviso se sustituye por tus anuncios.

Puedes anunciar nuevos papers, charlas, recursos o cualquier novedad de interés.
Edita la lista `news` de `assets/js/content.js`:

```js
news: [
  { date: "2026-10-15", text: "Texto de una novedad real.", url: "" }
],
```

Se ordenan por fecha y aparecen las cinco más recientes. La fecha usa `AAAA-MM-DD`.
`url` es opcional: puede ser un enlace a un paper, un evento o un archivo local;
si lo dejas vacío, la noticia se muestra como texto. Para integrar varios enlaces
en una noticia, `text` puede ser una lista de texto y objetos `{ label, url }`,
igual que los párrafos de `bio`. El póster de QUARC de la noticia del 30 de
septiembre de 2026 está en `assets/documents/quarc-2026-poster.pdf` y se enlaza
desde News y Materials. El póster de ITCE-11 de la noticia del 5 de octubre está
en `assets/documents/itce-11-2026-poster.pdf` y también se enlaza desde ambas secciones.

## Publicar en GitHub Pages

Este repositorio se llama `jlorenzoalvarez.github.io`, por lo que la dirección
del sitio será **https://jlorenzoalvarez.github.io/**.

1. Revisa los cambios en VS Code y crea un **commit**.
2. Haz **Push** a tu repositorio en GitHub.
3. En GitHub, abre **Settings → Pages**.
4. En **Build and deployment → Source**, selecciona **Deploy from a branch**.
5. Selecciona la rama que contiene los archivos de la web (normalmente `main`)
   y la carpeta **/ (root)**. Guarda.
6. Espera a que termine el despliegue de Pages y abre el enlace que GitHub muestra.

Después, cada nuevo push a esa rama actualizará la web. El archivo `.nojekyll`
permite publicar estos archivos estáticos directamente, sin Jekyll ni Ruby.
No necesitas añadir GitHub Actions ni instalar al-folio.

## Detalles

- Cinco secciones en el menú principal: About, Research, Teaching, Materials y CV.
- Research contiene las líneas de investigación y enlaces a Publications y Contributions.
- Navegación para móviles, tema claro/oscuro y preferencia guardada.
- Sin fuentes externas, analítica, cookies de seguimiento ni dependencias de terceros.
- Navegación por teclado, enlace para saltar al contenido y respeto por movimiento reducido.
- Los enlaces opcionales se ocultan hasta que añades sus datos.
- No se incluyen artículos, cargos, títulos ni fechas académicas inventados.
- El HTML incluye contenido básico para funcionar sin JavaScript. Al cambiar los
  datos de perfil, actualiza también los textos de respaldo y las etiquetas `title`
  y `meta` en los HTML si quieres que los cambios sean visibles sin JavaScript y
  en servicios que no lo ejecutan. El navegador actualiza automáticamente esos
  campos con `content.js` cuando JavaScript está activo.
- Si cambias de dominio, actualiza `robots.txt` y `sitemap.xml`. La página `404.html`
  usa rutas desde la raíz, adecuadas al dominio personal `usuario.github.io`.

Referencias de publicación:
https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

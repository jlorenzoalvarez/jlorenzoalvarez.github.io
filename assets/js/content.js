/*
 * EDITA TU WEB AQUÍ. No necesitas instalar paquetes ni compilar nada.
 * Guarda el archivo y recarga la página para ver los cambios.
 * Hay ejemplos de publicaciones y entradas del CV en README.md.
 * Los campos opcionales vacíos no se muestran en la web.
 */
window.SITE_CONTENT = {
  name: "Jorge Lorenzo Álvarez",
  givenName: "Jorge",
  familyName: "Lorenzo Álvarez",
  affiliation: "Instituto de Física Teórica · IFT – CSIC",
  affiliationUrl: "https://www.ift.uam-csic.es/en/",
  tagline: "Quantum information & many-body physics",
  // Cada elemento crea un párrafo. El contenido es texto, no HTML.
  bio: [
    "I am a PhD student at the Instituto de Física Teórica (IFT – CSIC), supported by an FPI predoctoral contract with CSIC. I work under the supervision of Álvaro M. Alhambra.",
    "I obtained my Master's degree in Theoretical Physics at Universidad Autónoma de Madrid (UAM), with support from a JAE Intro grant. I completed my undergraduate studies at Universidad de La Laguna (ULL).",
    "My research lies at the intersection of quantum information and many-body physics. My interests include open quantum systems, Gibbs state preparation, thermalization, and quantum algorithms and complexity."
  ],
  email: "",
  github: "https://github.com/jlorenzoalvarez",
  scholar: "",
  orcid: "",
  // Ejemplo: "assets/images/profile.jpg". Vacío muestra una ilustración abstracta.
  photo: "",
  photoAlt: "Portrait of Jorge Lorenzo Álvarez",
  // Ejemplo: "assets/documents/cv.pdf". Vacío oculta el botón de descarga.
  cvPdf: "",
  researchIntro: "My research lies at the intersection of quantum information and many-body physics. My interests include open quantum systems, Gibbs state preparation, thermalization, and quantum algorithms and complexity.",
  research: [
    {
      title: "Quantum algorithms",
      description: "Quantum algorithms and complexity, including the preparation of Gibbs states.",
      diagram: "circuit",
      keywords: ["Quantum algorithms", "Complexity", "Gibbs state preparation"]
    },
    {
      title: "Quantum information",
      description: "Quantum information at the intersection with many-body physics.",
      diagram: "correlations",
      keywords: ["Quantum information", "Many-body physics"]
    },
    {
      title: "Open quantum systems",
      description: "Open quantum dynamics and thermalization in quantum many-body systems.",
      diagram: "dynamics",
      keywords: ["Open quantum systems", "Thermalization"]
    }
  ],
  // Añade aquí tus artículos. La lista vacía muestra un estado sin publicaciones.
  // Campos: title, authors, year, venue, abstract, selected, links, bibtex.
  publications: [],
  // Docencia: una entrada por clase, curso o colaboración docente.
  // Campos: title, course, institution, role, period, description, links.
  teachingIntro: "Courses, lectures and teaching materials.",
  teaching: [],
  // Contributions (congresos y charlas): usa date con formato AAAA-MM-DD para ordenar por fecha.
  // Campos: title, event, type, date, location, description, links.
  talksIntro: "Conference contributions, talks, posters and seminars.",
  talks: [],
  // Recursos para compartir: código, diapositivas, pósteres, notas, etc.
  // Campos: title, type, year, context, description, links. Solo title es obligatorio.
  // type es libre: Code, Slides, Poster, Notes, Tutorial, Other...
  materialsIntro: "Code, slides, posters, notes and other resources to explore and reuse.",
  materials: [],
  // News en About: nuevos papers, charlas y otras novedades.
  // Cada noticia: { date: "AAAA-MM-DD", text: "Tu anuncio", url: "https://..." }
  // url es opcional; vacío muestra texto sin enlace. Se muestran las 5 más recientes.
  news: [],
  // Las secciones sin entradas se ocultan. Cambia títulos o añade secciones.
  cv: [
    {
      title: "Affiliation",
      entries: [
        { title: "Instituto de Física Teórica (IFT – CSIC)", subtitle: "", date: "", description: "", url: "https://www.ift.uam-csic.es/en/" }
      ]
    },
    { title: "Education", entries: [] },
    { title: "Research experience", entries: [] },
    { title: "Teaching", entries: [] },
    { title: "Contributions", entries: [] },
    { title: "Awards & grants", entries: [] }
  ]
};

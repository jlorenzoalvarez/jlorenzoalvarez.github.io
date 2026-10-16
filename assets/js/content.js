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
  // Cada elemento crea un párrafo: texto o una lista de texto y enlaces { label, url }.
  bio: [
    [
      "I am a PhD student at the ",
      {
        "label": "Instituto de Física Teórica (IFT – CSIC)",
        "url": "https://www.ift.uam-csic.es/en/"
      },
      ", supported by an FPI predoctoral contract with CSIC. I obtained my Master's degree in Theoretical Physics at Universidad Autónoma de Madrid (UAM), with support from a JAE Intro grant. I completed my undergraduate studies at Universidad de La Laguna (ULL)."
    ],
    "My research lies at the intersection of quantum information and many-body physics under the supervision of Álvaro M. Alhambra. My interests include open quantum systems, Gibbs state preparation, thermalization, and quantum algorithms and complexity.",
    [
      "You can contact me at ",
      {
        "label": "jorge.lorenzo@ift.csic.es",
        "url": "mailto:jorge.lorenzo@ift.csic.es"
      },
      " and find out more about my career in ",
      {
        "label": "my CV",
        "url": "cv.html"
      },
      "."
    ]
  ],
  email: "jorge.lorenzo@ift.csic.es",
  github: "https://github.com/jlorenzoalvarez",
  scholar: "",
  orcid: "",
  // Ejemplo: "assets/images/profile.jpg". Vacío muestra una ilustración abstracta.
  photo: "assets/images/profile.jpg",
  photoAlt: "Portrait of Jorge Lorenzo Álvarez",
  // Ejemplo: "assets/documents/cv.pdf". Vacío oculta el botón de descarga.
  cvPdf: "",
  researchIntro: "My research lies at the intersection of quantum information and many-body physics. My interests include open quantum systems, Gibbs state preparation, thermalization, and quantum algorithms and complexity.",
  research: [
    {
      title: "Quantum algorithms",
      description: "I study quantum algorithms for preparing Gibbs states and simulating many-body systems at finite temperature. I am particularly interested in how locality and temperature can be used to design efficient methods, and in establishing rigorous bounds on their runtime, resource requirements and approximation error. This connects algorithm design with the computational complexity of quantum thermal equilibrium.",
      diagram: "gibbs",
      keywords: ["Quantum algorithms", "Complexity", "Gibbs state preparation"]
    },
    {
      title: "Quantum information",
      description: "I explore how quantum information theory can help us understand the structure of many-body states at thermal equilibrium. My interests include the decay of correlations, mutual and conditional mutual information, and the reconstruction of Gibbs states through local recovery maps. These questions connect the information-theoretic structure of thermal states with their preparation and simulation.",
      diagram: "recovery",
      keywords: ["Quantum information", "Many-body physics"]
    },
    {
      title: "Open quantum systems",
      description: "I work on a mathematically rigorous understanding of thermalization in open quantum many-body systems. I am interested in how coupling to an environment drives a system towards thermal equilibrium, and how locality and the structure of Lindblad dynamics influence this process. My aim is to identify conditions for convergence to thermal states and obtain quantitative bounds on thermalization times.",
      diagram: "thermalization",
      keywords: ["Open quantum systems", "Thermalization"]
    }
  ],
  // Añade aquí tus artículos. La lista vacía muestra un estado sin publicaciones.
  // Campos: title, authors, year, venue, abstract, selected, links, bibtex.
  publications: [],
  // Docencia: una entrada por clase, curso o colaboración docente.
  // Campos: title, url, course, institution, role, period, description, links.
  teachingIntro: "Courses, lectures and teaching materials.",
  teaching: [
    {
      "title": "Basic Physics III",
      "url": "https://secretaria-virtual.uam.es/doa/consultaPublica/look%5Bconpub%5DMostrarPubGuiaDocAs?entradaPublica=true&idiomaPais=es.ES&_anoAcademico=2025&_codAsignatura=16387",
      "institution": "Autónoma University of Madrid (UAM)",
      "period": "2026–2027",
      "description": "Problem sessions for the BSc in Physics."
    }
  ],
  // Contributions (congresos y charlas): usa date con formato AAAA-MM-DD para ordenar por fecha.
  // Campos: title, event, type, date, location, description, links.
  talksIntro: "Conference contributions, talks, posters and seminars.",
  talks: [
    {
      "title": "Local vs. global Lindblad equations",
      "event": "ITCE-11",
      "type": "Poster presentation",
      "date": "2026-10-05",
      "description": "Quasilocal thermalization in a boundary-driven spin chain.",
      "links": {
        "Poster (PDF)": "assets/documents/itce-11-2026-poster.pdf",
        "Event": "https://itce-11.hbar.es/"
      }
    },
    {
      "title": "Quantum Many-Body Systems: Theory and Algorithms",
      "event": "Quantum Optics for Quantum Technologies workshop",
      "type": "Poster presentation",
      "date": "2026-09-30",
      "description": "Overview of the group's research directions.",
      "links": {
        "Poster (PDF)": "assets/documents/quarc-2026-poster.pdf",
        "Event": "https://quarc.csic.es/events/quantum-optics-for-quantum-technologies-workshop/"
      }
    }
  ],
  // Recursos para compartir: código, diapositivas, pósteres, notas, etc.
  // Campos: title, type, year, context, description, links. Solo title es obligatorio.
  // Miniatura opcional: preview, previewAlt, previewWidth y previewHeight.
  // type es libre: Code, Slides, Poster, Notes, Tutorial, Other...
  materialsIntro: "Code, slides, posters, notes and other resources to explore and reuse.",
  materials: [
    {
      "title": "Local vs. global Lindblad equations",
      "type": "Poster",
      "year": 2026,
      "context": "ITCE-11",
      "description": "Quasilocal thermalization in a boundary-driven spin chain.",
      "links": {
        "View PDF": "assets/documents/itce-11-2026-poster.pdf"
      },
      "preview": "assets/images/itce-11-2026-poster-preview.jpg",
      "previewWidth": 640,
      "previewHeight": 905
    },
    {
      "title": "Quantum Many-Body Systems: Theory and Algorithms",
      "type": "Poster",
      "year": 2026,
      "context": "Quantum Optics for Quantum Technologies workshop · QUARC",
      "description": "Overview of the group's research directions.",
      "links": {
        "View PDF": "assets/documents/quarc-2026-poster.pdf"
      },
      "preview": "assets/images/quarc-2026-poster-preview.jpg",
      "previewWidth": 640,
      "previewHeight": 903
    }
  ],
  // News en About: nuevos papers, charlas y otras novedades.
  // Cada noticia: { date: "AAAA-MM-DD", text: "Tu anuncio", url: "https://..." }
  // text también admite una lista de texto y enlaces { label, url }, como bio.
  // url es opcional para noticias de texto simple. Se muestran las 5 más recientes.
  news: [
    {
      "date": "2026-10-05",
      "text": [
        "I presented a poster on my work on local and global descriptions of Lindbladians at ",
        {
          "label": "ITCE-11",
          "url": "https://itce-11.hbar.es/"
        },
        ". ",
        {
          "label": "View the poster (PDF)",
          "url": "assets/documents/itce-11-2026-poster.pdf"
        },
        "."
      ]
    },
    {
      "date": "2026-09-30",
      "text": [
        "We presented a poster about our group's research at the ",
        {
          "label": "Quantum Optics for Quantum Technologies workshop",
          "url": "https://quarc.csic.es/events/quantum-optics-for-quantum-technologies-workshop/"
        },
        ". ",
        {
          "label": "View the poster (PDF)",
          "url": "assets/documents/quarc-2026-poster.pdf"
        },
        "."
      ]
    },
    {
      "date": "2026-09-01",
      "text": "New webpage!"
    }
  ],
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

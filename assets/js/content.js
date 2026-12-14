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
      ", supported by an FPI predoctoral contract with CSIC. I obtained my Master's degree in Theoretical Physics at Universidad Autónoma de Madrid (UAM), with support from a JAE Intro grant, and my BSc in Physics at Universidad de La Laguna (ULL)."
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
  photo: "assets/images/profile.jpg?v=0dbca8fb223e",
  photoAlt: "Jorge Lorenzo Álvarez in front of a chalkboard",
  // Ejemplo: "assets/documents/cv.pdf". Vacío oculta el botón de descarga.
  cvPdf: "assets/documents/cv.pdf?v=d646f49d264b",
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
      "title": "Quantum Many-Body Systems: Theory and Algorithms",
      "event": "Quantum Optics for Quantum Technologies workshop",
      "type": "Poster presentation",
      "date": "2026-09-30",
      "location": "Madrid, Spain",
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
        {
          title: "Instituto de Física Teórica (IFT – UAM/CSIC)",
          subtitle: "Predoctoral researcher · Madrid, Spain",
          date: "Mar 2025 – present",
          url: "https://www.ift.uam-csic.es/en/"
        }
      ]
    },
    {
      title: "Education",
      entries: [
        {
          title: "PhD in Theoretical Physics",
          subtitle: "Universidad Autónoma de Madrid (UAM)",
          date: "Mar 2025 – present",
          description: "Thesis — Quantum algorithms for thermal equilibrium.\nSupervisor: Álvaro M. Alhambra. Expected completion: February 2029."
        },
        {
          title: "MSc in Theoretical Physics",
          subtitle: "Universidad Autónoma de Madrid (UAM)",
          date: "Sep 2023 – Sep 2024",
          description: "Thesis — Quantum backreaction in cosmological models via AdS/CFT.\nSupervised by Juan F. Pedraza and Ayan K. Patra."
        },
        {
          title: "BSc in Physics",
          subtitle: "Universidad de La Laguna (ULL)",
          date: "Sep 2018 – Jul 2022",
          description: "Thesis — Spectral converting nanoparticles: production, structural and spectroscopic study.\nSupervised by Ángel Carlos Yanes Hernández and Francisco Javier del Castillo Vargas."
        },
        {
          title: "Professional Music Studies",
          subtitle: "Conservatorio Profesional de Música de Canarias (CPMC)",
          date: "Sep 2012 – Jun 2018",
          description: "Trumpet, with a concentration in performance."
        }
      ]
    },
    {
      title: "Research experience",
      entries: [
        {
          title: "Predoctoral researcher",
          subtitle: "Instituto de Física Teórica (IFT – UAM/CSIC) · Madrid, Spain",
          date: "Mar 2025 – present",
          description: "Development and complexity analysis of quantum algorithms for preparing Gibbs states at different temperatures. Supervised by Álvaro M. Alhambra."
        },
        {
          title: "JAE Intro research fellow",
          subtitle: "Instituto de Física Teórica (IFT – UAM/CSIC) · Madrid, Spain",
          date: "Oct 2023 – May 2024",
          description: "Studied quantum backreaction in AdS/CFT braneworld models, including branes with Kasner and Friedmann–Robertson–Walker geometries. Supervised by Juan F. Pedraza."
        },
        {
          title: "Research intern",
          subtitle: "Institut Laue-Langevin (ILL) · Grenoble, France",
          date: "Sep 2022",
          description: "Designed a cryostat for neutron transmission experiments on candidate very cold neutron moderator materials for the European Spallation Source, as part of the HighNESS project. The work included CAD, 3D printing and data analysis."
        },
        {
          title: "Research intern",
          subtitle: "Instituto de Astrofísica de Canarias (IACTec) · Tenerife, Spain",
          date: "Mar – May 2022",
          description: "Built an experimental free-space-to-fiber optical coupling setup. Processed data and simulated free-space satellite links for optical and quantum communications. Supervised by Jorge Socas Martín and Joan Torras Estruch."
        },
        {
          title: "Undergraduate research fellow",
          subtitle: "Universidad de La Laguna (ULL) · Tenerife, Spain",
          date: "Oct 2021 – Jun 2022",
          description: "Synthesized rare-earth-doped nanoparticles and studied their spectral properties and energy-transfer upconversion, including potential applications in pollution treatment, green hydrogen and biomedicine. Supervised by Ángel Carlos Yanes Hernández and Francisco Javier del Castillo Vargas."
        }
      ]
    },
    { title: "Teaching", entries: [] },
    {
      title: "Contributions",
      entries: [
        {
          title: "Poster presentation at ITCE-11",
          subtitle: "Información y Tecnologías Cuánticas en España · Murcia, Spain",
          date: "Oct 2026"
        },
        {
          title: "Quantum Many-Body Systems: Theory and Algorithms",
          subtitle: "Poster presentation · Quantum Optics for Quantum Technologies workshop · Madrid, Spain",
          date: "2026",
          url: "talks.html"
        }
      ]
    },
    {
      title: "Awards & grants",
      entries: [
        {
          title: "FPI predoctoral contract",
          subtitle: "Consejo Superior de Investigaciones Científicas (CSIC)",
          date: "Since Mar 2025"
        },
        {
          title: "JAE Intro research grant",
          subtitle: "Consejo Superior de Investigaciones Científicas (CSIC)",
          date: "Oct 2023 – May 2024"
        },
        {
          title: "Top student award · Introduction to Python for Finance",
          subtitle: "Universidad Autónoma de Madrid (UAM)",
          date: "Oct – Nov 2023",
          description: "Final grade: 9.2/10."
        },
        {
          title: "University department collaboration grant",
          subtitle: "Spanish Ministry of Education",
          date: "Oct 2021 – Jun 2022"
        },
        {
          title: "Extraordinary Baccalaureate Award",
          subtitle: "IES Canarias Cabrera Pinto",
          date: "Jul 2018"
        },
        {
          title: "Summer Science Campus · Academic excellence award",
          subtitle: "Universitat Politècnica de València (UPV)",
          date: "Jul 2017",
          description: "Awarded by the Spanish Ministry of Education and the Spanish Foundation for Science and Technology (FECYT). Project: Un viaje fantástico con los pies en la física."
        }
      ]
    },
    {
      title: "Workshops & conferences attended",
      entries: [
        { title: "Non-Equilibrium Dynamics of Open Quantum Systems (NEDOQS)", subtitle: "Lausanne, Switzerland", date: "Jul 2026" },
        { title: "European Workshop on Open Quantum Systems (EWOQS)", subtitle: "Cartagena, Spain", date: "Jun 2026" },
        { title: "Quantum Information Processing (QIP)", subtitle: "Riga, Latvia", date: "Jan 2026" },
        { title: "Arnold Sommerfeld School", subtitle: "Munich, Germany", date: "Oct 2025" },
        { title: "Entangle This VI", subtitle: "Madrid, Spain", date: "Sep 2025" },
        { title: "Quantum Technologies for Young Researchers (QTYR)", subtitle: "Madrid, Spain", date: "Jun 2025" },
        { title: "Información Cuántica en España (ICE-9)", subtitle: "Universidad de La Laguna (ULL)", date: "Nov 2024" },
        { title: "Congreso de Estudiantes de Física (COEFIS)", subtitle: "Universidad de La Laguna (ULL)", date: "Apr 2023 · May 2022 · Apr 2021 · Mar 2019" }
      ]
    },
    {
      title: "Additional training",
      entries: [
        { title: "Quantum Computing and Quantum Information", subtitle: "Course taught by Aram Harrow (MIT) · Madrid, Spain", date: "Apr 2026" },
        { title: "Analytical Methods in Tensor Networks", subtitle: "Course taught by José Garre Rubio (IFT) · Madrid, Spain", date: "Oct 2025" },
        { title: "Machine Learning Onramp", subtitle: "MathWorks", date: "Jun 2023" },
        { title: "Introduction to Statistical Methods with MATLAB", subtitle: "MathWorks", date: "Jun 2023" },
        { title: "International Student Summer Programme", subtitle: "European Photon & Neutron Science Campus (ILL/ESRF) · Grenoble, France", date: "Sep 2022" }
      ]
    },
    {
      title: "Languages",
      entries: [
        { title: "English", subtitle: "Advanced (C1)" },
        { title: "German", subtitle: "Basic (A2)" }
      ]
    }
  ]
};

export const personalInfo = {
  name: "Gustavo Alonso Tafur Bustos",
  role: "Estudiante de Ingeniería de Sistemas e Informática (10mo Ciclo)",
  location: "Villa El Salvador, Lima, Perú",
  phone: "+51 989388640",
  email: "gust1004avo@gmail.com",
  linkedin: "https://www.linkedin.com/in/gustavo-alonso-tafur-bustos-925541355",
  about: "Estudiante del décimo ciclo de la carrera de Ingeniería de Sistemas, en búsqueda activa de trabajo. Persona ordenada, asertiva, disciplinada y responsable, motivada a aportar soluciones innovadoras y factibles con un sólido desempeño técnico y analítico.",
  whatsapp: 'https://wa.me/51989388640',
 cv: '/cv-gustavo-tafur.pdf'

};
export const skills = [
  {
    id: 'dev',
    code: 'LAYER // 01',
    domain: 'Desarrollo & Bases de Datos',
    layer: 'Ingeniería de Software',
    description: 'Construcción de lógica de negocio, sistemas transaccionales y modelado relacional.',
    items: [
      { name: 'Java', detail: 'POO · Aplicaciones de Gestión & QR', level: 'Avanzado' },
      { name: 'Python', detail: 'Automatización & Análisis de Datos', level: 'Intermedio' },
      { name: 'Oracle DB & SQL', detail: 'Modelado · Consultas & Persistencia', level: 'Intermedio' },
      { name: 'React & JS', detail: 'Interfaces Interactivas & Componentes', level: 'En progreso' },
    ],
  },
  {
    id: 'itsm',
    code: 'LAYER // 02',
    domain: 'Gestión & Gobierno TI',
    layer: 'Gobierno & Arquitectura',
    description: 'Estandarización de servicios tecnológicos, niveles de servicio y continuidad operativa.',
    items: [
      { name: 'ITIL 4', detail: 'Gestión de Incidentes, Cambios & SLA', level: 'Aplicado' },
      { name: 'ISO / IEC 20000', detail: 'Calidad y Catálogo de Servicios TI', level: 'Aplicado' },
      { name: 'Continuidad (BIA)', detail: 'Análisis de Impacto & RTO / FODA', level: 'Aplicado' },
    ],
  },
  {
    id: 'arch',
    code: 'LAYER // 03',
    domain: 'Arquitectura & Procesos',
    layer: 'Gobierno & Arquitectura',
    description: 'Alineamiento entre procesos de negocio e infraestructura tecnológica.',
    items: [
      { name: 'ArchiMate', detail: 'Modelado de Arquitectura Empresarial', level: 'Aplicado' },
      { name: 'Bizagi (BPMN)', detail: 'Diagramación y Optimización de Flujos', level: 'Aplicado' },
    ],
  },
  {
    id: 'agile',
    code: 'LAYER // 04',
    domain: 'Metodologías & Idiomas',
    layer: 'Agilidad & Comunicación',
    description: 'Control de versiones colaborativo, entrega iterativa y comunicación técnica.',
    items: [
      { name: 'Scrum', detail: 'Gestión Ágil & Entrega Incremental', level: 'Aplicado' },
      { name: 'GIT', detail: 'Control de Versiones & Flujo de Ramas', level: 'Intermedio' },
      { name: 'Inglés Avanzado', detail: 'Certificación ICPNA · Lectura Técnica', level: 'Certificado' },
    ],
  },
];

export const projects = [
  {
    id: 1,
    code: 'SYS // 01',
    category: 'Desarrollo',
    title: 'Sistema de Practitienda',
    summary:
      'Sistema logístico desarrollado en Java enfocado en la gestión integral de compras, ventas, actualización de stock, creación de usuarios y emisión de boletas.',
    problem:
      'Control manual de inventarios y ventas en registros dispersos, lo que generaba desfase de stock, demoras en la atención y errores al emitir comprobantes.',
    solution:
      'Arquitectura de escritorio en Java con control de roles de usuario, registro transaccional de compras/ventas, descuento automático de inventario y generación de boletas.',
    impact:
      'Automatizó la actualización de stock en tiempo real y eliminó inconsistencias en el cuadre diario de caja e inventario.',
    technologies: ['Java', 'Logística', 'SQL', 'POO'],
    github: null,
    demo: null,
  },
  {
    id: 2,
    code: 'SYS // 02',
    category: 'Desarrollo',
    title: 'Sistema de Asistencia Estudiantil',
    summary:
      'Plataforma orientada a instituciones educativas desarrollada en Java que utiliza lectura de códigos QR para el registro automatizado de asistencia, faltas y tardanzas.',
    problem:
      'Toma de asistencia manual mediante listas físicas en aula, consumiendo tiempo lectivo y dificultando la consolidación rápida de tardanzas e inasistencias.',
    solution:
      'Aplicación desarrollada en Java con escaneo instantáneo de credenciales QR por estudiante, validación automática de horarios y generación de reportes de puntualidad.',
    impact:
      'Redujo el registro de ingreso a segundos por alumno y centralizó el historial de asistencias para seguimiento académico inmediato.',
    technologies: ['Java', 'Códigos QR', 'Base de Datos'],
    github: null,
    demo: null,
  },
  {
    id: 3,
    code: 'ITSM // 03',
    category: 'Gestión TI',
    title: 'Gestión de Servicio de TI',
    summary:
      'Análisis a nivel micro y macro de los servicios de TI de una entidad bancaria, aplicando prácticas de ITIL 4, ISO 20000 y un catálogo de servicios web.',
    problem:
      'Falta de visibilidad integral en la interdependencia de servicios tecnológicos bancarios y procesos de soporte sin estandarización formal de niveles de servicio.',
    solution:
      'Modelado de arquitectura empresarial y flujos operativos con ArchiMate y Bizagi, estructurando un catálogo de servicios web alineado a ITIL 4 e ISO/IEC 20000.',
    impact:
      'Estandarizó los flujos de atención crítica y estableció trazabilidad clara entre procesos de negocio e infraestructura TI.',
    technologies: ['ITIL 4', 'ISO 20000', 'Archimate', 'Bizagi'],
    github: null,
    demo: null,
  },
  {
    id: 4,
    code: 'BCM // 04',
    category: 'Gestión TI',
    title: 'Análisis de Continuidad de Negocio',
    summary:
      'Evaluación estratégica (FODA) y Análisis de Impacto al Negocio (BIA) para una empresa del sector Retail, identificando tiempos de recuperación y procesos críticos.',
    problem:
      'Exposición operativa ante interrupciones imprevistas al no contar con priorización de procesos críticos ni tiempos objetivos de recuperación definidos.',
    solution:
      'Diagnóstico estratégico FODA y ejecución de matriz BIA para clasificar procesos esenciales, evaluar amenazas y definir métricas de recuperación (RTO/RPO).',
    impact:
      'Permitió priorizar los recursos de contingencia en los procesos de mayor impacto financiero y elevar el nivel de madurez operativa.',
    technologies: ['BIA', 'FODA', 'Gestión de Continuidad'],
    github: null,
    demo: null,
  },
];

export const education = [
  {
    institution: "Universidad Tecnológica del Perú",
    degree: "Ingeniería de Sistemas e Informática | 10mo Ciclo",
    period: "2019 - Actualidad",
    location: "Lima, Perú"
  },
  {
    institution: "ICPNA",
    degree: "Inglés a nivel Avanzado",
    period: "2026 - Actualidad",
    location: "Lima, Perú"
  }
];


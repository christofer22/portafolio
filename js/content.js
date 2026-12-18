// Todo el texto del sitio, en español (es) e inglés (en).
// Para cambiar un texto, edítalo aquí. Para agregar tu foto o una captura,
// pon el archivo en assets/img/ y escribe su ruta en PHOTO o en "shot".
window.PHOTO = "assets/img/foto.webp";

// Clave de Web3Forms para el formulario de contacto (ver README). Vacía = formulario apagado.
window.FORM_KEY = "c16cb09d-d844-44ba-afb7-0bbdd14244d0";

window.LINKS = {
  email: "christoferrivas9@gmail.com",
  linkedin: "https://www.linkedin.com/in/christofer-rivas/",
  github: "https://github.com/christofer22",
  cv: { es: "assets/cv/CV_Christofer_Rivas_ES.pdf", en: "assets/cv/CV_Christofer_Rivas_EN.pdf" }
};

window.CONTENT = {
  es: {
    nav: ["Sobre mí", "Proyectos", "Experiencia", "Formación"],
    contact: "Contacto",
    heroTitle: "Convierto datos operativos en decisiones y procesos que se mueven solos.",
    heroLead: "Ingeniero civil industrial y analista de operaciones de negocio. Monitoreo KPI, armo tableros en Power BI y construyo automatizaciones con IA en n8n.",
    heroBtn1: "Ver proyectos",
    heroBtn2: "Descargar CV",
    heroNote: "✓ Disponible para trabajo remoto y por contrato",
    sceneLabel: "Un flujo de automatización: ofertas pasan por un modelo de IA y una base de datos y terminan en un tablero cuyas barras crecen.",
    sceneNodes: ["ofertas", "IA", "Postgres", "tablero"],
    aboutTitle: "Sobre mí",
    aboutMeta: "Chile · Remoto · Español nativo, inglés B2",
    photoSlot: "Aquí va tu foto",
    about: [
      "Pasé más de dos años en operaciones de salud en Isapre Banmédica, usando datos para monitorear KPI, bajar errores en reembolsos y apoyar negociaciones con prestadores.",
      "Hoy combino SQL, Python y Power BI con flujos de IA en n8n que puntúan oportunidades con un LLM, validan el resultado en código y guardan todo en PostgreSQL."
    ],
    stats: [
      ["31% → 7%", "errores en reembolsos en unos 11 meses"],
      ["~8%", "menos gasto regional tras un benchmark de 27 clínicas"],
      ["+10%", "productividad del equipo con la receta electrónica en línea"],
      ["~5 min", "por postulación, antes 30 a 60, con mi flujo en n8n"]
    ],
    skillsTitle: "Herramientas",
    skills: [
      ["Análisis de datos", ["SQL", "PostgreSQL", "Power BI", "Excel avanzado", "Google Sheets", "Python", "R"]],
      ["Análisis de negocio", ["Reportes de KPI", "Optimización de costos", "Análisis operativo", "Benchmarking"]],
      ["Automatización e IA", ["n8n", "OpenAI API", "Apify", "Web scraping"]]
    ],
    projTitle: "Proyectos",
    projGit: "Ver GitHub",
    shotSlot: "Aquí irá la captura del tablero",
    formTitle: "Escríbeme",
    formLead: "¿Tienes una vacante, un proyecto de datos o una automatización en mente? Cuéntame y te respondo a tu correo.",
    fName: "Nombre",
    fEmail: "Correo",
    fType: "Motivo",
    fTypes: ["Oferta de trabajo", "Proyecto o servicio", "Otra consulta"],
    fMsg: "Mensaje",
    fSend: "Enviar mensaje",
    fSending: "Enviando…",
    fOk: "¡Gracias! Tu mensaje llegó. Te responderé pronto.",
    fErr: "No se pudo enviar. Escríbeme directo a christoferrivas9@gmail.com.",
    fOff: "El formulario se activa al publicar el sitio. Mientras tanto, escríbeme a christoferrivas9@gmail.com.",
    fSubject: "Nueva consulta desde tu portafolio",
    projects: [
      { t: "AI Job Intelligence Workflow", d: "Extrae unas 30 ofertas de LinkedIn por ejecución, puntúa las 20 mejores con un LLM en habilidades, herramientas, experiencia y formación, valida los puntajes en código y genera hasta 10 CV adaptados para cargos sobre 70 puntos.", r: "Bajó el tiempo por postulación de 30 a 60 minutos a unos 5.",
        links: [["Repositorio", "https://github.com/christofer22/AI-Job-Intelligence-Workflow"]],
        shot: "assets/img/n8n.webp",
        demo: { name: "n8n · job_intelligence", flow: ["Apify", "Prefiltro", "LLM", "Validar", "PostgreSQL", "Google Docs"], rows: [["Habilidades", 84], ["Herramientas", 78], ["Experiencia", 71], ["Formación", 66]], note: "El flujo completo en n8n: extracción, análisis con IA y CV adaptados" } },
      { t: "Industria del cobre en Chile", d: "Precios reales del cobre entre 2000 y 2023 y la participación privada frente a la estatal en la producción, con datos de Cochilco.", r: "Cerca de 77% de la producción es privada y 23% estatal.",
        links: [["Ver tablero", "https://app.powerbi.com/view?r=eyJrIjoiODIzZTA4M2ItN2ZhOC00MDE3LWJmM2MtNDIyN2I5NWQ0ZTMzIiwidCI6IjFmNWE5OTE0LWE3MWUtNDRkNi1hMzllLTUyODdhYTcyMjkyZiIsImMiOjR9&pageName=ReportSectionb47d8d180a46264698c0"]],
        shot: "assets/img/cobre.webp",
        demo: { name: "Power BI · cobre_chile", rows: [["Privada", 77], ["Estatal", 23, 1]], note: "Portada del tablero en Power BI" } },
      { t: "Restaurantes en Miami", d: "Análisis de más de 655 restaurantes de Miami para la competencia DataGames.", r: "Quedé en el top 6 de dashboards de la competencia.",
        links: [["Ver tablero", "https://app.powerbi.com/view?r=eyJrIjoiYzNmNTU4NTMtZTAxZi00Y2Q3LWFmYjktMzI4MTg2Yzc2MGQxIiwidCI6IjE4YzQ0ODRlLWFmYjctNGFjYS04NDM1LWZmYzQwOGY0YjE3NiJ9"]],
        shot: "assets/img/miami.webp",
        demo: { name: "Power BI · miami_restaurants", big: "655+", bigl: "restaurantes analizados", note: "Portada del tablero en Power BI" } },
      { t: "S&P 500 en Python", d: "Datos de un día de 497 empresas del índice, obtenidos con web scraping, con la variación diaria, semanal, mensual y anual, y un tablero interactivo hecho en Python.", r: "Notebook con limpieza de datos, análisis de variaciones y gráficos.",
        links: [["Repositorio", "https://github.com/christofer22/Proyecto-S-P500"]],
        shot: "assets/img/sp500.webp",
        demo: { name: "notebook · sp500.ipynb", flow: ["Scraping", "pandas", "Análisis", "Panel"], big: "497", bigl: "empresas del índice", note: "Tablero interactivo hecho en Python con Panel" } }
    ],
    expTitle: "Experiencia",
    jobs: [
      { f: "ene. 2026 – nov. 2026", r: "Estudio de inglés y experiencia laboral", w: "NZLC y varios empleadores · Nueva Zelanda", b: ["Terminé el estudio de inglés en NZLC, Auckland (ene.–ago. 2026), con certificado de nivel B2.", "Trabajé en mudanzas, un food truck, housekeeping y construcción, y por último en el campo (raleo).", "Construí el flujo de análisis de ofertas de empleo con IA en n8n."] },
      { f: "jun. 2024 – oct. 2025", r: "Analista de Datos de Operaciones", w: "Isapre Banmédica · Santiago", b: ["Diseñé y mantuve reportes diarios de monitoreo de derivaciones GES.", "Con el proveedor Recemed, la receta electrónica pasó a emitirse en línea: +10% de productividad.", "Monitoreé los KPI regulatorios GOP; los incumplimientos bajaron a casi cero."] },
      { f: "jul. 2023 – jun. 2024", r: "Analista de Operaciones de Negocio", w: "Isapre Banmédica · Rancagua", b: ["Construí un tablero de errores en reembolsos: bajaron de 31% a 7% en unos 11 meses.", "Benchmark de costos de 27 clínicas que apoyó una baja de cerca de 8% en gastos regionales."] },
      { f: "2022", r: "Experiencia anterior", w: "Universidad de Tarapacá · Proyecto Norte · Constructora GHG", b: ["Ayudante de cátedra de Ciencia de Datos Aplicada y Estrategia de Negocios.", "Evaluador de proyectos de faena y analista de inventario y procesos."] }
    ],
    eduTitle: "Formación",
    edu: [
      ["Ingeniería Civil Industrial", "Universidad de Tarapacá · 2017–2023"],
      ["Diplomado en Estadística", "Pontificia Universidad Católica de Chile · 2024"],
      ["Diplomado en Business Intelligence y Cloud Computing", "Pontificia Universidad Católica de Chile · 2023–2024"],
      ["Diplomado en Finanzas Corporativas (Gestión de Riesgos)", "Universidad Adolfo Ibáñez · 2024"]
    ],
    certs: "Microsoft Excel Expert (Office 2019) · Power BI · R · Business Analytics · Beca de investigación FONDECYT",
    ctaTitle: "¿Conversamos?",
    ctaText: "Busco roles remotos en operaciones de negocio, BI o análisis de datos, y también tomo proyectos de tableros y automatización. Escríbeme o descarga mi CV.",
    cvEs: "CV en español",
    cvEn: "CV en inglés",
    top: "Volver arriba ↑",
    langBtn: "EN",
    langLabel: "Switch to English"
  },
  en: {
    nav: ["About", "Projects", "Experience", "Education"],
    contact: "Contact",
    heroTitle: "I turn operational data into decisions and processes that run on their own.",
    heroLead: "Industrial civil engineer and business operations analyst. I monitor KPIs, build Power BI dashboards and create AI automations in n8n.",
    heroBtn1: "See projects",
    heroBtn2: "Download CV",
    heroNote: "✓ Open to remote work and contracts",
    sceneLabel: "An automation flow: job postings go through an AI model and a database and end in a dashboard whose bars grow.",
    sceneNodes: ["postings", "AI", "Postgres", "dashboard"],
    aboutTitle: "About me",
    aboutMeta: "Chile · Remote · Native Spanish, English B2",
    photoSlot: "Your photo goes here",
    about: [
      "I spent over two years in healthcare operations at Banmédica, using data to monitor KPIs, cut reimbursement errors and support provider negotiations.",
      "Today I combine SQL, Python and Power BI with AI workflows in n8n that score opportunities with an LLM, validate the output in code and store everything in PostgreSQL."
    ],
    stats: [
      ["31% → 7%", "reimbursement errors in about 11 months"],
      ["~8%", "lower regional spend after a 27-clinic benchmark"],
      ["+10%", "team productivity with online e-prescriptions"],
      ["~5 min", "per application, down from 30 to 60, with my n8n workflow"]
    ],
    skillsTitle: "Tools",
    skills: [
      ["Data analysis", ["SQL", "PostgreSQL", "Power BI", "Advanced Excel", "Google Sheets", "Python", "R"]],
      ["Business analysis", ["KPI reporting", "Cost optimization", "Operational analysis", "Benchmarking"]],
      ["Automation & AI", ["n8n", "OpenAI API", "Apify", "Web scraping"]]
    ],
    projTitle: "Projects",
    projGit: "See GitHub",
    shotSlot: "Dashboard screenshot goes here",
    formTitle: "Write to me",
    formLead: "Have a role, a data project or an automation in mind? Tell me about it and I'll reply to your email.",
    fName: "Name",
    fEmail: "Email",
    fType: "Reason",
    fTypes: ["Job opportunity", "Project or service", "Other question"],
    fMsg: "Message",
    fSend: "Send message",
    fSending: "Sending…",
    fOk: "Thanks! Your message arrived. I'll reply soon.",
    fErr: "It couldn't be sent. Write to me directly at christoferrivas9@gmail.com.",
    fOff: "The form turns on once the site is published. Meanwhile, write to me at christoferrivas9@gmail.com.",
    fSubject: "New message from your portfolio",
    projects: [
      { t: "AI Job Intelligence Workflow", d: "Scrapes about 30 LinkedIn postings per run, scores the top 20 with an LLM on skills, tools, experience and education, validates the scores in code and generates up to 10 tailored CVs for roles above 70.", r: "Cut time per application from 30 to 60 minutes to about 5.",
        links: [["Repository", "https://github.com/christofer22/AI-Job-Intelligence-Workflow"]],
        shot: "assets/img/n8n.webp",
        demo: { name: "n8n · job_intelligence", flow: ["Apify", "Prefilter", "LLM", "Validate", "PostgreSQL", "Google Docs"], rows: [["Skills", 84], ["Tools", 78], ["Experience", 71], ["Education", 66]], note: "The full n8n workflow: extraction, AI analysis and tailored CVs" } },
      { t: "Copper industry in Chile", d: "Real copper prices from 2000 to 2023 and the private versus state share of production, using Cochilco data.", r: "About 77% of production is private and 23% state-owned.",
        links: [["View dashboard", "https://app.powerbi.com/view?r=eyJrIjoiODIzZTA4M2ItN2ZhOC00MDE3LWJmM2MtNDIyN2I5NWQ0ZTMzIiwidCI6IjFmNWE5OTE0LWE3MWUtNDRkNi1hMzllLTUyODdhYTcyMjkyZiIsImMiOjR9&pageName=ReportSectionb47d8d180a46264698c0"]],
        shot: "assets/img/cobre.webp",
        demo: { name: "Power BI · copper_chile", rows: [["Private", 77], ["State", 23, 1]], note: "Cover page of the Power BI dashboard" } },
      { t: "Miami restaurants", d: "Analysis of more than 655 Miami restaurants for the DataGames competition.", r: "Placed in the top 6 dashboards of the competition.",
        links: [["View dashboard", "https://app.powerbi.com/view?r=eyJrIjoiYzNmNTU4NTMtZTAxZi00Y2Q3LWFmYjktMzI4MTg2Yzc2MGQxIiwidCI6IjE4YzQ0ODRlLWFmYjctNGFjYS04NDM1LWZmYzQwOGY0YjE3NiJ9"]],
        shot: "assets/img/miami.webp",
        demo: { name: "Power BI · miami_restaurants", big: "655+", bigl: "restaurants analyzed", note: "Cover page of the Power BI dashboard" } },
      { t: "S&P 500 in Python", d: "One-day data on 497 index companies, collected by web scraping, with daily, weekly, monthly and yearly change, and an interactive dashboard built in Python.", r: "Notebook with data cleaning, change analysis and charts.",
        links: [["Repository", "https://github.com/christofer22/Proyecto-S-P500"]],
        shot: "assets/img/sp500.webp",
        demo: { name: "notebook · sp500.ipynb", flow: ["Scraping", "pandas", "Analysis", "Panel"], big: "497", bigl: "index companies", note: "Interactive dashboard built in Python with Panel" } }
    ],
    expTitle: "Experience",
    jobs: [
      { f: "Jan 2026 – Nov 2026", r: "English studies & work experience", w: "NZLC & various employers · New Zealand", b: ["Completed English studies at NZLC, Auckland (Jan–Aug 2026), with a B2 certificate.", "Worked in removals, a food truck, housekeeping and construction, and lastly on a farm (thinning).", "Built an AI job-intelligence workflow in n8n."] },
      { f: "Jun 2024 – Oct 2025", r: "Operations Data Analyst", w: "Banmédica · Santiago, Chile", b: ["Designed and maintained daily monitoring reports for GES referrals.", "Worked with Recemed to move e-prescriptions online: +10% team productivity.", "Monitored GOP regulatory KPIs; non-compliance fell to near zero."] },
      { f: "Jul 2023 – Jun 2024", r: "Business Operations Analyst", w: "Banmédica · Rancagua, Chile", b: ["Built a reimbursement-error dashboard: errors fell from 31% to 7% in about 11 months.", "Cost benchmark of 27 clinics that supported a reduction of about 8% in regional spend."] },
      { f: "2022", r: "Earlier experience", w: "Universidad de Tarapacá · Proyecto Norte · Constructora GHG", b: ["Teaching assistant in Applied Data Science & Business Strategy.", "Site project evaluator and inventory & process analyst."] }
    ],
    eduTitle: "Education",
    edu: [
      ["Industrial Civil Engineering", "Universidad de Tarapacá · 2017–2023"],
      ["Postgraduate Diploma in Statistics", "Pontificia Universidad Católica de Chile · 2024"],
      ["Postgraduate Diploma in Business Intelligence & Cloud Computing", "Pontificia Universidad Católica de Chile · 2023–2024"],
      ["Postgraduate Diploma in Corporate Finance (Risk Management)", "Universidad Adolfo Ibáñez · 2024"]
    ],
    certs: "Microsoft Excel Expert (Office 2019) · Power BI · R · Business Analytics · FONDECYT research scholarship",
    ctaTitle: "Let's talk",
    ctaText: "I'm looking for remote roles in business operations, BI or data analysis, and I also take on dashboard and automation projects. Write to me or download my CV.",
    cvEs: "CV in Spanish",
    cvEn: "CV in English",
    top: "Back to top ↑",
    langBtn: "ES",
    langLabel: "Cambiar a español"
  }
};

const portfolioConfig = {
  contact: {
    github: "https://github.com/Winan03",
    linkedin: "",
    email: "",
    cv: ""
  },
  projects: [
    {
      title: "PrismaAssistant",
      type: "Pipeline RSL con IA",
      category: ["ai", "web"],
      accent: "#0f766e",
      summary:
        "Sistema para automatizar Revisiones Sistematicas de Literatura: busqueda academica, filtrado PRISMA, descarga de PDFs, screening con LLMs, recuperacion semantica y generacion de reportes.",
      tech: {
        "Lenguaje": "Python 3",
        "Backend": "FastAPI, Uvicorn, Jinja2",
        "IA / ML": "LLMs locales y cloud, RAG, embeddings, sentence-transformers, transformers, Ollama",
        "Vector DB / datos": "ChromaDB, Milvus, MongoDB, pandas",
        "PDF / documentos": "pdfplumber, pypdfium2, reportlab, fpdf2",
        "APIs externas": "Semantic Scholar, PubMed, OpenAlex, Europe PMC, Crossref/Unpaywall en flujo de PDF",
        "Concurrencia": "ThreadPoolExecutor con max_workers=4 en busqueda/descarga",
        "Frontend": "HTML, CSS, JavaScript, templates Jinja2"
      },
      applied: [
        "Expansion de consulta y busqueda multi-fuente para literatura cientifica.",
        "Deduplicacion, filtros por metadatos y filtros de presencia conceptual antes de indexar.",
        "Indexacion vectorial y recuperacion de texto completo para analisis por columnas.",
        "Carga manual de PDF como contingencia cuando no existe descarga automatica."
      ],
      results: [
        "Busqueda inicial configurada hasta 10,000 resultados.",
        "4 fuentes academicas principales: Semantic Scholar, PubMed, OpenAlex y Europe PMC.",
        "9 pruebas dentro del proyecto.",
        "Evaluacion interna de screening con recall, noise y score Top-100."
      ],
      links: { repo: "", demo: "" }
    },
    {
      title: "AmpyraTech / SafyraShield",
      type: "Monitoreo IoT electrico",
      category: ["iot", "web"],
      accent: "#345f9f",
      summary:
        "Plataforma para monitorear consumo electrico en laboratorio, registrar lecturas IoT, controlar umbrales, detectar alertas y consultar historicos por sensor.",
      tech: {
        "Lenguaje": "Python 3, JavaScript",
        "Backend": "FastAPI, Uvicorn, Pydantic, Jinja2",
        "Base de datos": "Firebase Realtime Database",
        "Autenticacion": "Firebase Auth, JWT, OAuth2PasswordBearer, roles admin/auditor",
        "Frontend": "HTML, CSS, JavaScript, templates Jinja2",
        "Reportes": "CSV, Excel con openpyxl",
        "IoT": "Endpoint protegido con token X-Safyra-Iot-Token",
        "Testing": "pytest"
      },
      applied: [
        "Ingestion de lecturas de corriente, potencia, voltaje y circuito.",
        "Alertas por sobrecarga y consumo fuera de horario segun agenda.",
        "Control de acceso por roles para datos actuales, historicos, alertas y agenda.",
        "Exportacion de historicos para auditoria operativa."
      ],
      results: [
        "22 endpoints de API entre datos, alertas, agenda, auth y administracion.",
        "10 pruebas automatizadas en el repositorio.",
        "Exportacion en CSV y Excel.",
        "Cooldown de alertas configurable, por defecto 300 segundos."
      ],
      links: { repo: "", demo: "" }
    },
    {
      title: "VozInterview",
      type: "Asistente IA desktop/web",
      category: ["ai", "web"],
      accent: "#bf4f36",
      summary:
        "Asistente de entrevistas con backend en tiempo real, aplicacion desktop Electron, frontend React, overlay de pantalla, analisis de imagenes y transcripcion.",
      tech: {
        "Lenguaje": "Python 3, JavaScript/JSX",
        "Backend": "FastAPI, Uvicorn, WebSocket",
        "Frontend": "React 18, Vite, Tailwind CSS",
        "Desktop": "Electron 28, electron-builder",
        "Base de datos": "PostgreSQL, SQLAlchemy async, asyncpg",
        "Auth / pagos": "JWT, passlib/bcrypt, Stripe",
        "IA / audio": "Hugging Face, OpenAI client, SpeechRecognition, pydub, PyPDF2",
        "Testing": "Scripts test_api.py y test_models.py"
      },
      applied: [
        "Comunicacion REST + WebSocket para respuestas en tiempo real.",
        "Modo desktop con overlay, captura de pantalla y flujo de autenticacion.",
        "Analisis de imagenes y generacion de respuestas para ejercicios.",
        "Landing, dashboard, pagos y descarga de instalador premium."
      ],
      results: [
        "15 endpoints/rutas backend revisadas.",
        "2 scripts de prueba en backend.",
        "Aplicacion empaquetable para Windows con Electron Builder.",
        "Arquitectura separada: backend, frontend React, Electron y landing publica."
      ],
      links: { repo: "", demo: "" }
    },
    {
      title: "Housing Predictor",
      type: "Prediccion de precios",
      category: ["ai", "web"],
      accent: "#5f7f3f",
      summary:
        "Aplicacion de machine learning para estimar precios de vivienda, comparar modelos, monitorear predicciones y exponer resultados mediante una interfaz Flask.",
      tech: {
        "Lenguaje": "Python 3",
        "Backend": "Flask, Jinja2",
        "ML": "scikit-learn, XGBoost, LightGBM, CatBoost",
        "Datos": "pandas, numpy, scipy, joblib",
        "Visualizacion": "matplotlib, seaborn, plotly, graphviz",
        "Monitoreo": "Drift, logging, reportes, health checks",
        "Frontend": "HTML, CSS, JavaScript",
        "Deploy": "gunicorn, dotenv"
      },
      applied: [
        "Entrenamiento y comparacion de modelos de regresion.",
        "Ingenieria de caracteristicas: interacciones, transformaciones y seleccion de features.",
        "Monitoreo de predicciones, drift, feedback de usuario y logs.",
        "API de prediccion, chatbot FAQ, metricas y graficos de comparacion."
      ],
      results: [
        "10 modelos entrenados en metadata.pkl.",
        "Mejor R2 test verificado: 0.9205 con Support Vector Regression.",
        "RMSE 2.5953, MAE 1.9251 y MAPE 9.92% para el mejor modelo por R2.",
        "24 features registradas en metadata.pkl."
      ],
      links: { repo: "", demo: "" }
    },
    {
      title: "Predictor Clima Vuelos",
      type: "Clasificacion de retrasos",
      category: ["ai", "web"],
      accent: "#c49024",
      summary:
        "Sistema para predecir riesgo de retraso de vuelos usando variables climaticas, guardar historial por usuario, generar explicaciones y enviar notificaciones.",
      tech: {
        "Lenguaje": "Python 3",
        "Backend": "Flask, Flask-CORS",
        "ML": "scikit-learn, joblib",
        "Datos": "pandas, numpy",
        "Base de datos": "Firebase Realtime Database",
        "Servicios": "Email service, explicacion de predicciones, clima por ciudad",
        "Frontend": "HTML, CSS, JavaScript",
        "Deploy": "gunicorn, boto3, dotenv"
      },
      applied: [
        "Clasificacion supervisada para estimar retraso/no retraso.",
        "Preparacion de features combinando clima de origen, destino y datos del vuelo.",
        "Persistencia de predicciones, estadisticas, tickets y vuelos programados.",
        "Explicaciones de prediccion y recomendaciones operativas."
      ],
      results: [
        "Modelo seleccionado: RandomForest.",
        "AUC 0.9840 y Accuracy 93.89% en reporte_modelo.txt.",
        "CV Score 0.9849 (+/- 0.0042).",
        "16 rutas Flask revisadas."
      ],
      links: { repo: "", demo: "" }
    },
    {
      title: "Emotion Classifier API",
      type: "Clasificacion de audio",
      category: ["ai", "web"],
      accent: "#6f5b2e",
      summary:
        "API web para clasificar emociones desde audio convirtiendo la senal en mel-espectrogramas y ejecutando inferencia con un modelo TensorFlow Lite.",
      tech: {
        "Lenguaje": "Python 3",
        "Backend": "Flask, Flask-CORS, gunicorn",
        "ML": "TensorFlow Lite, scikit-learn",
        "Audio": "librosa, soundfile",
        "Imagen": "OpenCV headless, Pillow, matplotlib",
        "Datos": "numpy, joblib",
        "Frontend": "HTML, CSS, JavaScript",
        "Modelo": "emotion_vgg16.tflite"
      },
      applied: [
        "Validacion de audio por archivo o base64.",
        "Conversion a mel-espectrograma 128x128 antes de inferencia.",
        "Control de memoria, limpieza de temporales y health check del modelo.",
        "Respuesta JSON con emocion, confianza, probabilidades y espectrograma."
      ],
      results: [
        "15 clases de emocion verificadas en label_encoder.pkl.",
        "Modelo TensorFlow Lite de 15.3 MB.",
        "Limite de audio validado: 10 MB.",
        "4 rutas Flask: home, predict, health y test-pipeline."
      ],
      links: { repo: "", demo: "" }
    },
    {
      title: "AeroFlash",
      type: "Reservas de vuelos",
      category: ["web"],
      accent: "#254c66",
      summary:
        "Aplicacion web para busqueda, reserva y administracion de vuelos, con generacion de tickets, seleccion de asientos y panel administrativo.",
      tech: {
        "Lenguaje": "Python 3, JavaScript",
        "Backend": "Flask, Flask-CORS, Flask-Session",
        "Base de datos": "Firebase",
        "Email": "Servicio mailer para envio de ticket",
        "Frontend": "HTML, CSS, JavaScript, Jinja2",
        "Auth": "Sesion de administrador",
        "Deploy": "gunicorn, dotenv",
        "APIs": "Endpoints JSON para vuelos, reservas, tickets y dashboard"
      },
      applied: [
        "CRUD de vuelos y reservas.",
        "Generacion de codigo unico de ticket.",
        "Actualizacion de disponibilidad de asientos.",
        "Dashboard administrativo con estadisticas de reservas e ingresos."
      ],
      results: [
        "21 rutas Flask revisadas.",
        "Endpoints para busqueda, reserva, ticket, disponibilidad y dashboard.",
        "Confirmacion por email al crear reserva.",
        "Panel admin protegido por sesion."
      ],
      links: { repo: "", demo: "" }
    },
    {
      title: "Monitor de Camaras USB/IP",
      type: "Preview de camaras",
      category: ["iot"],
      accent: "#7b4a33",
      summary:
        "Aplicacion local para Windows que permite visualizar camaras USB/IP, controlar audio local, tomar snapshots y empaquetar el sistema como ejecutable.",
      tech: {
        "Lenguaje": "Python 3",
        "Vision": "OpenCV",
        "Audio": "sounddevice",
        "GUI": "Tkinter / ttk",
        "Persistencia": "JSON en LocalAppData",
        "Build": "PyInstaller",
        "Sistema": "Windows",
        "Entradas": "USB, RTSP, RTSPS, HTTP, HTTPS"
      },
      applied: [
        "Deteccion de camaras USB por indice.",
        "Registro manual de camaras IP por URL.",
        "Preview de video de baja latencia con controles basicos.",
        "Snapshot, timestamp alternable y mute de audio."
      ],
      results: [
        "Ejecutable Windows generado para distribucion local.",
        "Snapshots guardados localmente.",
        "Soporte para fuentes USB e IP.",
        "Configuracion persistente en camera_sources.json."
      ],
      links: { repo: "", demo: "" }
    },
    {
      title: "Animal Classifier",
      type: "Clasificacion de imagenes",
      category: ["ai", "web"],
      accent: "#7a5c9a",
      summary:
        "Aplicacion web para subir imagenes y clasificar animales con un modelo entrenado, preprocesamiento de imagenes y pagina de resultados.",
      tech: {
        "Lenguaje": "Python 3",
        "Backend": "Flask, Werkzeug",
        "ML": "TensorFlow/Keras, scikit-learn",
        "Imagen": "Pillow, numpy",
        "Modelo": "modelo_animales.h5",
        "Frontend": "HTML, CSS, JavaScript, Jinja2",
        "Deploy": "gunicorn",
        "Seguridad": "secure_filename y validacion de extensiones"
      },
      applied: [
        "Carga segura de imagenes desde formulario.",
        "Preprocesamiento antes de inferencia.",
        "Calculo de clase predicha, confianza y top de probabilidades.",
        "Render de resultados con nivel de confianza."
      ],
      results: [
        "10 clases verificadas: arana, ardilla, caballo, elefante, gallina, gato, mariposa, oveja, perro y vaca.",
        "Modelo Keras H5 de 10.1 MB.",
        "2 rutas Flask: index y upload.",
        "Devuelve top 3 de predicciones."
      ],
      links: { repo: "", demo: "" }
    },
    {
      title: "Contenedor Inteligente",
      type: "Web app IoT",
      category: ["iot", "web"],
      accent: "#587043",
      summary:
        "Base web en Laravel para un sistema de contenedor inteligente, preparada para integrar vistas, consumo de datos y logica de gestion.",
      tech: {
        "Lenguaje": "PHP 8.2, JavaScript",
        "Backend": "Laravel 12",
        "Frontend": "Vite, Tailwind CSS, Axios",
        "Firebase": "kreait/firebase-php",
        "Testing": "PHPUnit",
        "Tooling": "Laravel Pint, Laravel Sail, Laravel Pail",
        "Arquitectura": "MVC Laravel",
        "Build": "Composer, npm, Vite"
      },
      applied: [
        "Estructura MVC para aplicacion web.",
        "Assets modernos con Vite y Tailwind.",
        "Preparacion para integracion con Firebase.",
        "Base extensible para dashboard o gestion IoT."
      ],
      results: [
        "Laravel 12 con PHP 8.2.",
        "Firebase PHP SDK configurado como dependencia.",
        "Vite + Tailwind 4 en frontend.",
        "Script de desarrollo con server, queue, logs y Vite."
      ],
      links: { repo: "", demo: "" }
    }
  ]
};

const projectGrid = document.querySelector("#projectGrid");
const contactLinks = document.querySelector("#contactLinks");
const filterButtons = document.querySelectorAll(".filter-button");

function renderList(items) {
  return items.map((item) => `<li>${item}</li>`).join("");
}

function renderTechTable(tech) {
  return Object.entries(tech)
    .map(
      ([label, value]) => `
        <div class="tech-row">
          <dt>${label}</dt>
          <dd>${value}</dd>
        </div>
      `
    )
    .join("");
}

function buildProjectCard(project) {
  const card = document.createElement("article");
  card.className = "project-card";
  card.dataset.categories = project.category.join(" ");
  card.style.setProperty("--accent", project.accent);

  const tags = project.category.map((item) => `<span class="tag">${item}</span>`).join("");
  const repoLink = project.links.repo
    ? `<a class="small-link" href="${project.links.repo}" target="_blank" rel="noreferrer">Repositorio</a>`
    : "";
  const demoLink = project.links.demo
    ? `<a class="small-link" href="${project.links.demo}" target="_blank" rel="noreferrer">Demo</a>`
    : "";
  const footer = repoLink || demoLink ? `<div class="project-footer">${repoLink}${demoLink}</div>` : "";

  card.innerHTML = `
    <div class="project-side">
      <span class="project-type">${project.type}</span>
      <h3>${project.title}</h3>
      <p>${project.summary}</p>
      <div class="project-meta">${tags}</div>
    </div>
    <div class="project-main">
      <section class="project-block">
        <h4>Tecnologias especificas</h4>
        <dl class="tech-table">${renderTechTable(project.tech)}</dl>
      </section>
      <section class="project-block split-block">
        <div>
          <h4>Que aplique</h4>
          <ul class="clean-list">${renderList(project.applied)}</ul>
        </div>
        <div>
          <h4>Resultados / metricas</h4>
          <ul class="clean-list result-list">${renderList(project.results)}</ul>
        </div>
      </section>
      ${footer}
    </div>
  `;

  return card;
}

function renderProjects(filter = "all") {
  const fragment = document.createDocumentFragment();
  const selectedProjects = portfolioConfig.projects.filter((project) =>
    filter === "all" ? true : project.category.includes(filter)
  );

  projectGrid.replaceChildren();
  selectedProjects.forEach((project) => fragment.appendChild(buildProjectCard(project)));
  projectGrid.appendChild(fragment);
}

function renderContactLinks() {
  const links = [
    { label: "GitHub", href: portfolioConfig.contact.github },
    { label: "LinkedIn", href: portfolioConfig.contact.linkedin },
    { label: "Correo", href: portfolioConfig.contact.email ? `mailto:${portfolioConfig.contact.email}` : "" },
    { label: "CV", href: portfolioConfig.contact.cv }
  ].filter((item) => item.href);

  if (!links.length) {
    contactLinks.hidden = true;
    return;
  }

  const fragment = document.createDocumentFragment();
  links.forEach((item) => {
    const anchor = document.createElement("a");
    anchor.className = "small-link";
    anchor.href = item.href;
    anchor.textContent = item.label;
    anchor.target = item.href.startsWith("mailto:") ? "_self" : "_blank";
    anchor.rel = "noreferrer";
    fragment.appendChild(anchor);
  });
  contactLinks.replaceChildren(fragment);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-selected", "true");
    renderProjects(button.dataset.filter);
  });
});

renderProjects();
renderContactLinks();

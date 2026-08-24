import { createClient } from "@libsql/client";
import fs from "fs";
import path from "path";

const client = createClient({
  url: "file:local.db",
});

const projects = [
  {
    id: "PrismaAssistant-main",
    title: "PRISMA Assistant (Tesis)",
    type: "Pipeline RSL con IA Avanzada",
    summary: "Asistente inteligente desarrollado como Proyecto de Tesis para automatizar revisiones sistemáticas de literatura (SLR) siguiendo el protocolo PRISMA. Implementa una arquitectura RAG compleja para extraer, filtrar y cruzar millones de papers científicos.",
    stack: JSON.stringify(["Python", "FastAPI", "LlamaIndex", "MongoDB", "ChromaDB", "HuggingFace"]),
    image_url: "",
    category: "ai",
    applied: JSON.stringify([
      "Pipeline NLP para expansión de consulta multi-fuente",
      "Indexación vectorial (ChromaDB)",
      "Screening automático de papers con filtros de presencia conceptual"
    ]),
    results: JSON.stringify([
      "Sustentación de tesis exitosa",
      "Reducción del 80% en tiempo de screening",
      "Procesamiento de +10,000 papers científicos en minutos"
    ])
  },
  {
    id: "emoclassifier-api-web-main",
    title: "Emotion Classifier API Web",
    type: "Clasificación de audio",
    summary: "API web para clasificar emociones desde audio convirtiendo la señal en mel-espectrogramas y ejecutando inferencia con un modelo TensorFlow Lite.",
    stack: JSON.stringify(["Python 3", "Flask", "TensorFlow Lite", "librosa", "OpenCV", "scikit-learn"]),
    image_url: "",
    category: "ai",
    applied: JSON.stringify(["Validación de audio por archivo o base64", "Conversión a mel-espectrograma", "Respuesta JSON con emoción y confianza"]),
    results: JSON.stringify(["15 clases de emoción verificadas", "Modelo TensorFlow Lite optimizado"])
  },
  {
    id: "housing-predictor-master",
    title: "Housing Predictor",
    type: "Predicción de precios",
    summary: "Aplicación de machine learning para estimar precios de vivienda, comparar modelos y monitorear predicciones mediante una interfaz Flask.",
    stack: JSON.stringify(["Python", "Flask", "CatBoost", "LightGBM", "XGBoost", "scikit-learn", "Pandas"]),
    image_url: "",
    category: "ai",
    applied: JSON.stringify(["Entrenamiento y comparación de modelos de regresión", "Ingeniería de características", "Monitoreo de drift"]),
    results: JSON.stringify(["Mejor R2 test verificado: 0.9205", "RMSE 2.5953, MAE 1.9251"])
  },
  {
    id: "InterviewAI-main",
    title: "VozInterview",
    type: "Asistente IA desktop/web",
    summary: "Asistente de entrevistas con backend en tiempo real, aplicación desktop Electron, overlay de pantalla, análisis de imágenes y transcripción.",
    stack: JSON.stringify(["Python", "FastAPI", "React", "Electron", "Hugging Face", "PostgreSQL"]),
    image_url: "",
    category: "ai",
    applied: JSON.stringify(["Comunicación REST + WebSocket", "Modo desktop con overlay", "Análisis de imágenes"]),
    results: JSON.stringify(["Aplicación empaquetable para Windows", "Arquitectura separada backend/frontend"])
  },
  {
    id: "KokoTalk",
    title: "KokoTalk",
    type: "Asesor de Inglés Conversacional",
    summary: "Aplicación web para practicar inglés hablado mediante conversación de voz en tiempo real con un tutor de IA usando un pipeline STT → LLM → TTS por WebSocket.",
    stack: JSON.stringify(["WebSockets", "IA (STT/LLM/TTS)", "Pipeline de voz en tiempo real"]),
    image_url: "",
    category: "ai",
    applied: JSON.stringify(["Streaming por WebSocket", "Latencia < 1.5s de punta a punta", "Corrección diferida"]),
    results: JSON.stringify(["Conversación fluida en tiempo real"])
  },
  {
    id: "predictor-clima-vuelos-master",
    title: "Predictor Clima Vuelos",
    type: "Clasificación de retrasos",
    summary: "Sistema para predecir riesgo de retraso de vuelos usando variables climáticas, guardar historial, y enviar notificaciones.",
    stack: JSON.stringify(["Python", "Flask", "scikit-learn", "Pandas", "Firebase", "Boto3"]),
    image_url: "",
    category: "ai",
    applied: JSON.stringify(["Clasificación supervisada", "Preparación de features climáticas", "Explicaciones de predicción"]),
    results: JSON.stringify(["Modelo seleccionado: RandomForest", "AUC 0.9840 y Accuracy 93.89%"])
  },
  {
    id: "RiskCommit",
    title: "RiskCommit",
    type: "Just-In-Time Defect Prediction",
    summary: "Predicción de commits propensos a introducir bugs antes de llegar a producción, mediante una API asíncrona.",
    stack: JSON.stringify(["Python", "FastAPI", "Machine Learning", "Modelos Predictivos"]),
    image_url: "",
    category: "ai",
    applied: JSON.stringify(["Entrenado sobre 12 repositorios", "Evaluación cross-repo y cross-language"]),
    results: JSON.stringify(["ROC-AUC: 0.845", "PR-AUC: 0.537 (2.75x sobre el baseline)"])
  },
  {
    id: "SISTEMA_RAG",
    title: "Verbatim RAG",
    type: "Búsqueda Semántica Extractiva",
    summary: "RAG extractivo y grafo de conocimiento. 100% local, offline, sin LLM generativo, recuperando de forma literal la cita exacta.",
    stack: JSON.stringify(["Python", "FastAPI", "fastembed", "ONNX", "NetworkX", "PyPDF"]),
    image_url: "",
    category: "ai",
    applied: JSON.stringify(["RAG 100% offline sin LLM generativo", "Recuperación literal de citas"]),
    results: JSON.stringify(["Respuestas fidedignas para dominio legal/financiero"])
  },
  {
    id: "Unloss",
    title: "Unloss",
    type: "Recuperación de QR/Texto",
    summary: "Recupera el contenido funcional de códigos QR y texto degradados por apps de mensajería, verificando la decodificación esperada.",
    stack: JSON.stringify(["Python", "FastAPI", "OpenCV", "Tesseract", "RapidOCR"]),
    image_url: "",
    category: "web",
    applied: JSON.stringify(["Procesamiento de imágenes degradadas", "Validación contra contenido original"]),
    results: JSON.stringify(["Decodificación funcional garantizada"])
  },
  {
    id: "AeroFlash-app-master",
    title: "AeroFlash",
    type: "Reservas de vuelos",
    summary: "Aplicación web para búsqueda, reserva y administración de vuelos, con panel administrativo y notificaciones por email.",
    stack: JSON.stringify(["Python", "Flask", "Firebase", "Requests", "Dotenv"]),
    image_url: "",
    category: "web",
    applied: JSON.stringify(["CRUD de vuelos y reservas", "Generación de ticket", "Panel admin protegido por sesión"]),
    results: JSON.stringify(["21 rutas Flask revisadas", "Confirmación por email"])
  },
  {
    id: "AmpyraTech-main",
    title: "AmpyraTech / SafyraShield",
    type: "Monitoreo IoT eléctrico",
    summary: "Plataforma para monitorear consumo eléctrico en laboratorio, registrar lecturas IoT, controlar umbrales y detectar alertas.",
    stack: JSON.stringify(["Python", "FastAPI", "Firebase", "Jinja2", "Passlib"]),
    image_url: "",
    category: "iot",
    applied: JSON.stringify(["Ingestión de lecturas IoT", "Control de acceso por roles", "Alertas por sobrecarga"]),
    results: JSON.stringify(["22 endpoints de API", "Exportación de históricos a CSV/Excel"])
  },
  {
    id: "Astrin",
    title: "Astrin (AGCT)",
    type: "Modelo NLP / Transformers",
    summary: "AST-Gated Code Transformer. Compuerta neuronal supervisada por AST que modula la atención de un Transformer para análisis de código.",
    stack: JSON.stringify(["Python", "Qwen2.5-Coder", "Transformers", "Machine Learning"]),
    image_url: "",
    category: "ai",
    applied: JSON.stringify(["Poda de atención supervisada por AST", "Bypass determinista para tokens críticos"]),
    results: JSON.stringify(["MiHN score 0.53", "Separación de tokens críticos vs transitorios"])
  },
  {
    id: "CAMARA_NPL",
    title: "Monitor de Cámaras (CAMARA_NPL)",
    type: "Monitor de Cámaras USB/IP",
    summary: "Aplicación local para Windows que permite visualizar cámaras USB/IP, controlar audio local y tomar snapshots.",
    stack: JSON.stringify(["Python", "OpenCV", "Tkinter", "sounddevice", "PyInstaller"]),
    image_url: "",
    category: "iot",
    applied: JSON.stringify(["Video local de baja latencia con OpenCV", "Captura de audio con sounddevice"]),
    results: JSON.stringify(["Ejecutable Windows generado con PyInstaller", "Configuración persistente local"])
  },
  {
    id: "animal_classifier-main",
    title: "Animal Classifier",
    type: "Clasificación de imágenes",
    summary: "Aplicación web para subir imágenes y clasificar animales con un modelo entrenado y preprocesamiento de imágenes.",
    stack: JSON.stringify(["Python", "Flask", "TensorFlow", "Keras", "scikit-learn"]),
    image_url: "",
    category: "ai",
    applied: JSON.stringify(["Carga segura de imágenes", "Preprocesamiento y clasificación", "Cálculo de probabilidad"]),
    results: JSON.stringify(["10 clases verificadas", "Top 3 de predicciones mostradas"])
  },
  {
    id: "contenedor-inteligente-master",
    title: "Contenedor Inteligente",
    type: "Web app IoT",
    summary: "Base web en Laravel para un sistema de contenedor inteligente, preparada para integrar vistas, consumo de datos y lógica de gestión.",
    stack: JSON.stringify(["PHP", "Laravel", "Tailwind CSS", "Vite", "Axios"]),
    image_url: "",
    category: "iot",
    applied: JSON.stringify(["Arquitectura MVC de Laravel", "Integración con Firebase (PHP SDK)"]),
    results: JSON.stringify(["Entorno de desarrollo configurado con Vite y Tailwind 4"])
  }
];

async function seed() {
  await client.execute(`
    CREATE TABLE IF NOT EXISTS projects (
      id TEXT PRIMARY KEY,
      title TEXT,
      type TEXT,
      summary TEXT,
      stack TEXT,
      image_url TEXT,
      category TEXT,
      applied TEXT,
      results TEXT
    );
  `);

  await client.execute("DELETE FROM projects");

  const stmt = "INSERT INTO projects (id, title, type, summary, stack, image_url, category, applied, results) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
  
  for (const p of projects) {
    await client.execute({
      sql: stmt,
      args: [p.id, p.title, p.type, p.summary, p.stack, p.image_url, p.category, p.applied, p.results]
    });
  }
  
  console.log("Database seeded successfully!");
}

seed().catch(console.error);

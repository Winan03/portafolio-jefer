---
name: arquitectura-software-solid
description: Reglas de arquitectura de software, principios SOLID, programación orientada a objetos (POO) y estructura de carpetas para el portafolio personal de Jeff. Úsalo SIEMPRE que se cree, modifique o revise código de este proyecto — al agregar una feature, al decidir dónde va un archivo nuevo, al modelar datos de un proyecto, o al construir el panel de administración oculto para subir proyectos. También aplica cuando el usuario pida "que no sea espagueti", pida revisar buenas prácticas, o pregunte cómo estructurar algo técnicamente en este portafolio.
---

# Arquitectura de software para el portafolio

Este skill existe para que el agente NO improvise arquitectura sobre la marcha. El objetivo no es "código bonito" en abstracto: es que cada proyecto del portafolio se pueda agregar, editar o quitar sin tocar la lógica del sitio, y que el código sea legible seis meses después.

## Regla de oro

Antes de escribir código, pregúntate: **¿esta pieza cambia por una sola razón?** Si un componente/archivo cambia por más de un motivo (ej. "cambia si cambio el diseño Y cambia si cambio cómo se traen los datos"), sepáralo. Esa es la esencia de SRP y evita el 80% del código espagueti.

## Principios SOLID aplicados a este proyecto (no en abstracto)

- **S — Single Responsibility**: un componente de UI (`ProjectCard`) NUNCA hace fetch de datos ni transforma datos crudos. Eso vive en un `service`/`repository`. El componente solo recibe props ya listas y renderiza.
- **O — Open/Closed**: el listado de proyectos debe poder crecer (nuevo proyecto, nuevo tipo de media, nuevo tag) sin editar el componente que renderiza la lista. Esto se logra con datos (JSON/DB), no con un `if` nuevo por cada proyecto agregado a mano en el código.
- **L — Liskov Substitution**: si defines una interfaz/tipo `ProyectoRenderable`, cualquier variante (proyecto con imágenes, proyecto con video, proyecto con demo embebida) debe poder usarse donde se espera esa interfaz, sin romper el componente que la consume.
- **I — Interface Segregation**: no fuerces a un componente a recibir 15 props cuando solo usa 3. Divide tipos grandes en tipos más pequeños y específicos por caso de uso.
- **D — Dependency Inversion**: los componentes de UI dependen de una abstracción (`ProjectRepository.getAll()`), no directamente de `fetch('/api/projects')` con la URL hardcodeada dentro del componente. Así, si mañana cambias de API REST a una base de datos local, solo tocas el repositorio, no cada componente.

## Dónde usar POO y polimorfismo (con criterio, no por moda)

React/Next.js es mayormente funcional — no fuerces clases donde no aportan. Los lugares donde SÍ vale la pena aplicar OOP/polimorfismo real en este proyecto:

- **Modelado de tipos de contenido**: si un proyecto puede tener distintos "bloques" (galería de imágenes, video, embed de demo, bloque de texto), modela esto como una interfaz común `ContentBlock` con variantes (`ImageBlock`, `VideoBlock`, `EmbedBlock`, `TextBlock`) y un componente `BlockRenderer` que hace polimorfismo real: recibe cualquier bloque y renderiza según su tipo, sin un switch gigante repetido en cada pantalla.
- **Capa de acceso a datos**: define una interfaz `ContentRepository` con métodos como `getAllProjects()`, `getProjectBySlug()`, `saveProject()`. Ahora mismo puede implementarse contra un archivo JSON o una base de datos simple (ver sección de admin más abajo); mañana puede cambiar de implementación sin que el resto del código lo note.

Evita: crear jerarquías de clases profundas "porque sí", o convertir componentes React en clases — eso sí sería sobre-ingeniería.

## Estructura de carpetas recomendada (organización por dominio, no por tipo de archivo)

```
src/
├── app/                        # rutas (Next.js App Router) o páginas
│   ├── (public)/                # rutas públicas del portafolio
│   └── dev/                     # ruta oculta de administración (ver abajo)
├── features/
│   ├── projects/
│   │   ├── components/          # ProjectCard, ProjectCarousel, BlockRenderer
│   │   ├── hooks/                # useProjects, useProjectForm
│   │   ├── services/             # ProjectRepository (interfaz + implementación)
│   │   └── types/                # Project, ContentBlock y sus variantes
│   ├── theme/                    # lógica de modo claro/oscuro
│   └── accessibility/            # lógica del panel de accesibilidad
├── shared/
│   ├── ui/                       # componentes genéricos reutilizables (Button, Modal)
│   └── lib/                      # utilidades puras, sin dependencias de UI
└── config/                       # constantes, variables de entorno tipadas
```

No organices por tipo de archivo (`/components`, `/hooks`, `/services` todos al mismo nivel mezclando features distintas) — eso escala mal. Organiza por **feature/dominio**: todo lo relacionado a "proyectos" vive junto.

## Decisiones de rendimiento y latencia (con justificación, no por defecto)

Para cada pieza de datos, decide explícitamente:

- **Contenido que casi no cambia** (bio, sobre mí, proyectos ya publicados y estables) → generación estática (SSG) o ISR con revalidación cada X horas. Evita golpear una API en cada visita si el dato no cambia seguido.
- **Contenido que el propio Jeff edita seguido desde el panel dev** → puede seguir siendo estático pero con revalidación bajo demanda (`revalidatePath`/webhook) disparada justo cuando se guarda un proyecto nuevo, en vez de esperar el intervalo de ISR o hacer fetch en cada carga de visitante.
- **Imágenes del carrusel** → usar el componente de imagen optimizada del framework (lazy loading + tamaños responsivos), nunca `<img>` plano con imágenes sin comprimir.
- Antes de agregar una llamada a API en el cliente, pregúntate si el dato pudo haberse resuelto en el servidor en build/request time. Cliente = último recurso, no default.

## Panel de administración oculto ("modo dev") para subir proyectos

Esto es una decisión de arquitectura, no un detalle menor — trátalo como tal:

- **Ruta**: una ruta no listada en la navegación (ej. `/dev` o algo menos obvio elegido por Jeff) protegida con autenticación simple (contraseña/token, no necesita ser un sistema de usuarios completo para un portafolio personal de una sola persona).
- **Formulario**: campos para título, descripción (texto enriquecido básico está bien, no hace falta un editor complejo), tags/tecnologías, y carga de imágenes múltiples para el carrusel.
- **Persistencia**: para un proyecto de este tamaño, evita meter una base de datos pesada de entrada. Opciones razonables, de más simple a más robusta:
  1. Archivo JSON/MDX en el propio repo, editado vía commit automático desde el panel (simple, versionado gratis con git, pero requiere que el panel tenga permisos de escritura al repo o dispare un build).
  2. Una base de datos ligera (SQLite, o un servicio como Supabase/PlanetScale en el tier gratuito) si quiere evitar redeploys por cada proyecto nuevo.
  Decide con Jeff según si prefiere simplicidad (opción 1) o edición instantánea sin esperar un redeploy (opción 2) — no asumas, pregunta si no está claro en el contexto de la conversación.
- **Imágenes**: no las guardes como base64 en la base de datos. Súbelas a un storage de objetos (ej. Cloudinary, Supabase Storage, S3) y guarda solo la URL.
- Esta ruta admin **nunca** debe requerir tocar el código fuente ni redeploy manual para publicar un proyecto nuevo — ese es el requisito que la justifica.

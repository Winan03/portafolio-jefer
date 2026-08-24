---
name: frontend-calidad-visual
description: Reglas de dirección visual, animaciones y librerías para que el portafolio personal de Jeff se vea original y de alta calidad, no genérico. Úsalo SIEMPRE que se diseñe o construya UI, elija colores/tipografía, o se implemente el carrusel de proyectos o cualquier animación 2D/3D. Combinar con el skill frontend-design del sistema para dirección estética general.
---

# Calidad visual y animaciones

El objetivo explícito de Jeff es que el portafolio NO se vea como una plantilla genérica de "portfolio template #47". Antes de escribir CSS o elegir componentes, define una dirección visual concreta (paleta, tipografía, un elemento distintivo recurrente) y sé consistente con ella en todo el sitio — no mezcles estilos de distintos templates.

## Librerías recomendadas según el efecto buscado

- **Framer Motion** — la opción por defecto para React/Next.js: transiciones de página, entrada de elementos al hacer scroll, micro-interacciones en botones y cards. Buena relación esfuerzo/resultado, se integra bien con componentes existentes.
- **GSAP** — cuando se necesitan timelines de animación más complejos y coreografiados (varias animaciones sincronizadas en secuencia), o efectos de scroll más elaborados (`ScrollTrigger`). Más potente que Framer Motion pero con más curva de aprendizaje.
- **Three.js / React Three Fiber** — solo si de verdad se quiere un elemento 3D real e interactivo (ej. un objeto 3D representativo en el hero, o una visualización de los proyectos en el espacio). Es la opción de más esfuerzo — úsala si el resultado justifica el costo de implementación y de rendimiento (los assets 3D pesan y consumen GPU del visitante).
- **Lottie** — para animaciones 2D vectoriales prediseñadas (en After Effects u otra herramienta) importadas como JSON. Barato en rendimiento y se ve muy pulido para iconografía animada o ilustraciones pequeñas.

No es necesario usar las cuatro — elegir 1-2 según el efecto buscado evita sobrecargar el bundle y el rendimiento.

## El carrusel de proyectos

Es el componente más visible del sitio, dale intención de diseño:

- Transición fluida entre proyectos (Framer Motion `AnimatePresence` es una buena opción para esto en React).
- Debe funcionar con: flechas, gestos de swipe en móvil, Y teclado (ver skill de accesibilidad) — no solo con mouse.
- Control de pausa si autoavanza (requisito de accesibilidad, no opcional).
- Imágenes optimizadas y con lazy loading — un carrusel lento por imágenes pesadas mata la primera impresión.

## Rendimiento de las animaciones

- Anima `transform` y `opacity` (aceleradas por GPU), evita animar propiedades que fuerzan re-layout (`width`, `height`, `top`, `left`) salvo que sea imprescindible.
- Respeta `prefers-reduced-motion` (ver skill de accesibilidad) — cada animación decorativa debe tener una versión reducida o nula.
- Si usas Three.js, controla el frame rate y libera recursos (geometrías, texturas) al desmontar el componente para no dejar fugas de memoria al navegar entre secciones.

## Checklist rápido antes de dar por terminada una sección visual

- ¿Se ve distinta a un template genérico, o podría confundirse con cualquier portfolio de internet?
- ¿La animación tiene un propósito (guiar la atención, dar feedback) o es decoración sin razón?
- ¿Funciona igual de bien en modo claro y oscuro?
- ¿Pasa el checklist de accesibilidad del skill correspondiente?

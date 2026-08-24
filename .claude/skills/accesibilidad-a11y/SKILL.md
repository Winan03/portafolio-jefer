---
name: accesibilidad-a11y
description: Reglas de accesibilidad web (estándar WCAG) para el portafolio personal de Jeff, incluyendo el botón/panel de accesibilidad para personas con discapacidad visual u otras. Úsalo SIEMPRE que se construya cualquier componente de UI en este proyecto, al implementar el botón de accesibilidad, o cuando el usuario mencione tamaño de letra, contraste, personas con discapacidad, o "problemas de vista".
---

# Accesibilidad (WCAG) para el portafolio

El estándar de referencia es **WCAG (Web Content Accessibility Guidelines)**, nivel **AA** como mínimo — es el nivel que se pide en la práctica en la mayoría de sitios profesionales (AAA es más estricto y rara vez necesario para un portafolio personal).

## Reglas base que aplican a TODO componente nuevo

- **Contraste de color**: mínimo 4.5:1 entre texto y fondo para texto normal, 3:1 para texto grande (≥18pt o ≥14pt bold). Verificar esto en ambos temas (claro y oscuro).
- **Navegación por teclado**: todo elemento interactivo (botones, links, el carrusel de proyectos, el toggle de tema) debe ser alcanzable con Tab y operable con Enter/Espacio. Nunca quitar el `outline` de foco sin reemplazarlo por un estilo de foco visible propio.
- **Texto alternativo**: toda imagen de proyecto lleva `alt` descriptivo (no "imagen1.png"). Las imágenes puramente decorativas llevan `alt=""`.
- **Semántica HTML antes que ARIA**: usa `<button>`, `<nav>`, `<main>`, encabezados en orden jerárquico (`h1` → `h2` → `h3`, sin saltos). Solo agrega atributos ARIA cuando la semántica nativa no alcanza.
- **`prefers-reduced-motion`**: si el sitio usa animaciones vistosas (Framer Motion, GSAP, Three.js), debe respetar esta media query y ofrecer una versión con animaciones reducidas o desactivadas para quien lo necesite.

## El botón/panel de accesibilidad

Esto es lo que Jeff pidió explícitamente — un control visible (ej. ícono flotante) que abre un panel con, como mínimo:

- **Tamaño de texto ajustable**: botones +/- que escalan la tipografía del sitio. Técnicamente, esto se logra bien si toda la tipografía del proyecto está en `rem` (relativo a la raíz) y no en `px` fijos — así un solo cambio en `font-size` del `<html>` reescala todo el sitio de forma consistente. Rango típico: 100% a 200% sin romper el layout (evitar overflow o textos cortados).
- **Alto contraste**: un modo que fuerza colores de contraste más alto que el tema normal, independiente de si está en claro u oscuro.
- **Reducir animaciones**: toggle manual además del respeto automático a `prefers-reduced-motion`, por si el sistema operativo del visitante no lo tiene configurado pero igual lo necesita.
- Persistir la preferencia elegida (localStorage) para que no tenga que reconfigurar en cada visita.

## Qué evitar

- No uses solo color para transmitir información (ej. "rojo = proyecto no terminado") sin un texto o ícono que lo acompañe — personas con daltonismo no lo perciben.
- No pongas texto dentro de imágenes cuando pueda ser texto real y seleccionable.
- No hagas que el carrusel de proyectos autoavance sin control de pausa — es un problema de accesibilidad conocido (WCAG 2.2.2).

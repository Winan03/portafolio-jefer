---
name: tema-claro-oscuro
description: Reglas para implementar el toggle de modo claro/oscuro en el portafolio personal de Jeff, incluyendo la justificación de ahorro energético del modo oscuro. Úsalo SIEMPRE que se implemente theming, colores, o el selector de tema, y cuando el usuario mencione modo oscuro, modo claro, o ahorro de batería/energía.
---

# Modo claro / oscuro

Jeff quiere que el usuario pueda elegir explícitamente entre claro y oscuro — no forzar uno solo. Su razonamiento (correcto en pantallas OLED/AMOLED) es que el modo oscuro reduce consumo de batería y calentamiento porque los píxeles negros están apagados o casi apagados. Documenta esta razón si el agente explica la decisión, no la trates solo como estética.

## Comportamiento esperado

1. **Default inteligente**: al entrar por primera vez, usar `prefers-color-scheme` del sistema operativo del visitante como valor inicial (no forzar siempre oscuro ni siempre claro).
2. **Toggle manual**: un control visible que sobreescribe el default del sistema.
3. **Persistencia**: guardar la elección en `localStorage` para que se respete en visitas futuras.
4. **Sin flash de contenido sin estilo (FOUC)**: aplicar el tema antes de que el contenido se pinte (script inline que lee `localStorage`/`prefers-color-scheme` y setea una clase o atributo en `<html>` antes de la hidratación), para evitar el parpadeo de "carga en claro y luego cambia a oscuro".

## Implementación técnica

- Definir los colores como **variables CSS** (custom properties), no hardcodeados en cada componente — así el toggle solo cambia el valor de las variables en `:root`/`[data-theme]`, sin tocar componentes individuales.
- Verificar que TODOS los estados de color (texto, fondo, bordes, sombras, estados hover/focus) tengan su versión para ambos temas — es común olvidar sombras o bordes sutiles y que se vean mal en oscuro.
- Revisar contraste (ver skill de accesibilidad) en ambos temas, no solo en uno.
- Si se usa Tailwind: usar su modo `dark:` con la estrategia `class` (no `media`), para que el toggle manual controle explícitamente la clase en `<html>` en vez de depender solo del sistema operativo.

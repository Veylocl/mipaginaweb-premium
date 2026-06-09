---
name: Veylo — Diseño Web Premium
description: Sitio corporativo de agencia de diseño web chilena. Landing page premium con portfolio, servicios, blog y pricing.
colors:
  primary: "#059669"
  primary-light: "#10b981"
  primary-dark: "#047857"
  highlight: "#34d399"
  surface-bg: "#08060a"
  surface-bg-2: "#0e0b14"
  surface-bg-3: "#16111f"
  text-primary: "#f0edf5"
  text-soft: "#c8c2d4"
  text-muted: "#857d93"
  glass: "rgba(255,255,255,0.04)"
  glass-hover: "rgba(255,255,255,0.08)"
  line: "rgba(240,237,245,0.08)"
  whatsapp: "#168545"
  surface-bg-light: "#f5f3f8"
  surface-bg-2-light: "#eeebf3"
  surface-bg-3-light: "#e4e0ec"
  text-primary-light: "#1a1625"
  text-soft-light: "#4a4359"
  text-muted-light: "#7a738a"
  glass-light: "rgba(0,0,0,0.03)"
  glass-hover-light: "rgba(0,0,0,0.06)"
  line-light: "rgba(0,0,0,0.08)"
typography:
  display:
    fontFamily: "'Plus Jakarta Sans','Inter',system-ui,sans-serif"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.04em"
  body:
    fontFamily: "'Inter',system-ui,-apple-system,sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  md: "16px"
  sm: "10px"
  xs: "6px"
spacing:
  section: "6rem"
  inner: "3rem"
  card: "2rem"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#fff"
    rounded: "{rounded.sm}"
    padding: "0.75rem 1.75rem"
  button-primary-hover:
    backgroundColor: "{colors.primary-dark}"
    rounded: "{rounded.sm}"
    boxShadow: "0 12px 40px rgba(5,150,105,0.3)"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.text-soft}"
    rounded: "{rounded.sm}"
    border: "1px solid {colors.line}"
  button-whatsapp:
    backgroundColor: "{colors.whatsapp}"
    textColor: "#fff"
    rounded: "{rounded.sm}"
    padding: "0.75rem 1.75rem"
---

# Design System: Veylo — Diseño Web Premium

## 1. Overview

**Creative North Star: "El Estudio Premium"**

Veylo es un estudio de diseño web chileno que comunica calidad a través de su propio sitio. La estética es oscura, sobria y cuidada — como entrar a un estudio de arquitectura donde cada material fue elegido a mano. El fondo negro profundo (#08060a) es el lienzo; el verde esmeralda (#059669) es el acento que guía la mirada sin gritar.

Este sistema rechaza el ruido visual: sin gradientes de texto, sin glassmorphism decorativo, sin barras laterales de color. Todo se siente intencional, alineado, premium. La personalidad es moderno, creativo y cercano — profesional pero no frío, chileno pero no genérico.

**Key Characteristics:**
- Fondo oscuro como lienzo principal con modo claro opcional
- Un solo acento verde esmeralda, usado con medida
- Bordes redondeados generosos (16px en contenedores principales)
- Transiciones suaves con easing cúbico (ease-out exponencial)
- Efectos glass (backdrop-filter) solo en overlays y badges, no como default
- Sin sombras por defecto — solo en hover de elementos interactivos

## 2. Colors

La paleta gira en torno a un verde esmeralda serio (#059669) sobre un fondo negro profundo. Un solo acento cromático; el resto es neutral tintado hacia el frío.

### Primary
- **Verde Esmeralda** (#059669 / oklch(55% 0.15 165)): Acento principal. Botones primarios, links, hover states, scroll progress bar, glowing orbs del hero.
- **Verde Claro** (#10b981): Acento secundario. Variant hover de botones, segundo tono en gradientes.
- **Verde Oscuro** (#047857): Hover state de botón primario.
- **Verde Resalte** (#34d399): Badges, highlights, step indicators, confetti.

### Neutral (Dark)
- **Negro Estudio** (#08060a): Fondo principal del sitio.
- **Carbón** (#0e0b14): Superficies secundarias (cards, secciones).
- **Carbón Claro** (#16111f): Superficies terciarias.
- **Texto Principal** (#f0edf5): Blanco con leve tinte violeta.
- **Texto Suave** (#c8c2d4): Secundario, metadatos.
- **Texto Mudo** (#857d93): Placeholder, labels tenues.

### Neutral (Light)
- **Hueso** (#f5f3f8): Fondo modo claro.
- **Hueso Medio** (#eeebf3): Superficies secundarias.
- **Hueso Oscuro** (#e4e0ec): Superficies terciarias.

### Named Rules
**The One Voice Rule.** El acento verde esmeralda es el único color cromático. Sin secundarios, sin terciarios. Si necesitas otro color, usa un neutral. La rareza del verde es su poder.

## 3. Typography

**Display Font:** Plus Jakarta Sans (con Inter y system-ui como fallback)
**Body Font:** Inter (con system-ui y -apple-system como fallback)

**Character:** Una sans-serif técnica (Inter) para legibilidad, combinada con una display bold (Plus Jakarta Sans) para títulos con peso. La pareja es profesional sin ser corporativa — moderna pero asentada.

### Hierarchy
- **Display** (800, clamp(2.8rem, 8vw, 5.5rem), 1.05, -0.04em): Hero title. Versión responsiva fluida. Solo en hero.
- **Headline** (700, clamp(2rem, 4vw, 3rem), 1.05, -0.02em): Section headings.
- **Title** (650, 1.25rem–1.5rem, 1.2, -0.01em): Card titles, feature names.
- **Body** (400, 16px, 1.6): Main body text. Máximo 75ch.
- **Label** (500–600, 0.8rem–0.9rem, 1.4, normal): Badges, buttons, tags.

### Named Rules
**The Display-Only Rule.** Plus Jakarta Sans se usa exclusivamente para títulos. Todo el texto de lectura continua usa Inter.

## 4. Elevation

El sistema usa sombras sutiles solo como respuesta a interacción. En reposo, las superficies son planas — la profundidad se comunica mediante capas tonales (bg → bg-2 → bg-3), no mediante sombras.

### Shadow Vocabulary
- **Hover Glow** (`box-shadow: 0 12px 40px rgba(5,150,105,0.3)`): Botón primario en hover. Sutil glow verde.
- **Device Shadow** (`drop-shadow(0 0 40px rgba(5,150,105,0.1)) drop-shadow(0 40px 70px rgba(0,0,0,0.5))`): Mockups de dispositivos. Sombras múltiples para profundidad dramática.
- **Card Hover** (ninguna; las cards elevan con background más claro o glass): Sin sombras en cards.

### Named Rules
**The Flat-by-Default Rule.** Superficies planas en reposo. Las sombras aparecen solo como respuesta a hover o estado activo.

## 5. Components

### Buttons
- **Shape:** Bordes suavemente redondeados (10px radius).
- **Primary:** Fondo verde esmeralda (#059669), texto blanco, padding 0.75rem 1.75rem. En hover: fondo verde oscuro (#047857), translateY(-3px), glow verde.
- **Ghost:** Sin fondo, borde sutil (1px solid line), texto suave. En hover: fondo glass, texto principal.
- **WhatsApp:** Fondo verde WhatsApp (#168545), texto blanco. Misma interacción que primary.

### Cards / Containers
- **Corner Style:** Generoso (16px radius) para contenedores principales.
- **Background:** bg-2 (#0e0b14) o bg-3 (#16111f) para diferenciación tonal.
- **Shadow Strategy:** Sin sombra en reposo.
- **Border:** line sutil (1px solid rgba(240,237,245,0.08)) en cards de testimoniales y portfolio.
- **Internal Padding:** 2rem consistente.

### Inputs / Fields
- **Style:** Fondo glass, borde line, radius-sm (10px).
- **Focus:** Borde verde esmeralda con box-shadow verde sutil.

### Navigation
- **Style:** Fixed top bar con logo display + links. Mobile hamburger con overlay fullscreen.
- **Typography:** Nav links en Inter 0.875rem, weight 500, color ink-mute → ink en hover.
- **Mobile:** Fondo oscuro semi-translúcido (backdrop-filter blur), links en display 1.5rem.
- **CTA:** Botón verde esmeralda como nav-cta, diferenciado visualmente.

### Hero Stats
- **Style:** Tres números display en grid, con labels small. Sin iconos.
  
### Testimonial Cards
- **Style:** bg-3 o glass sutil, border line, estrellas en verde resalte (#34d399). Avatar circular pequeño.

### Plan Badges
- **Style:** Badge verde resalte con glow para destacar el plan recomendado en pricing.

## 6. Do's and Don'ts

### Do:
- **Do** usar el verde esmeralda (#059669) como único acento cromático en la interfaz.
- **Do** mantener fondos oscuros como default, con modo claro como alternativa respetada.
- **Do** usar transiciones ease-out exponenciales (cubic-bezier(0.16, 1, 0.3, 1)) para todas las interacciones.
- **Do** usar capas tonales (bg → bg-2 → bg-3) para jerarquía visual en lugar de sombras.
- **Do** limitar el acento verde a menos del 15% de la superficie de cada pantalla.

### Don't:
- **Don't** usar gradient text (background-clip: text con gradiente). Un color sólido es más limpio.
- **Don't** usar glassmorphism como default para contenedores. Reservar para overlays y badges.
- **Don't** usar barras laterales de color (border-left > 1px como acento) en cards o listas.
- **Don't** usar sombras exageradas o múltiples niveles de elevación.
- **Don't** usar el verde en exceso — su rareza es su poder.
- **Don't** emular el look de "agencia WordPress genérica": sin carruseles automáticos, sin iconos genéricos de stock, sin fondos con patrones repetitivos.

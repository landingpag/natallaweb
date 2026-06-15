# Natalla Construcción — Design System

## Marca & Paleta

| Elemento | Valor | Uso |
|----------|-------|-----|
| **Primario** | #ffb000 | Acentos, CTAs, énfasis |
| **Oscuro** | #000000 | Textos, fondos de contraste |
| **Neutral** | #ffffff | Fondos, espacios blancos |
| **Secundario** | #1a1a1a | Grises corporativos (opcional) |

**Filosofía**: Lujo corporativo. Dorado transmite solidez + poder. Negro transmite seriedad. Blanco = claridad.

---

## Tipografía

### Display (H1, H2, Taglines)
- **Fuente**: Sora (Google Fonts, variable)
- **Pesos**: 600, 700
- **Tamaño**: 
  - Desktop H1: 56–72px
  - Mobile H1: 32–40px
  - H2: 40–48px / 28–32px
- **Línea**: 1.2 (tight, corporativo)

### Body (Párrafos, descripciones)
- **Fuente**: Inter (Google Fonts, variable)
- **Peso**: 400, 500
- **Tamaño**: 16px base (mobile 14px)
- **Línea**: 1.6 (legible)
- **Color**: #000000 (texto), #1a1a1a (secundario)

### Data (Números, especificaciones)
- **Fuente**: IBM Plex Mono
- **Peso**: 500
- **Tamaño**: 14px
- **Uso**: Presupuestos, dimensiones, años, cantidad de proyectos

---

## Espaciado (8pt Grid)

```
Margin/Padding: 8, 16, 24, 32, 48, 64, 80, 96px
Espacios clave:
- Section padding vertical: 80–96px
- Component gap: 16–24px
- Touch target min: 44×44px
```

---

## Estructura de Páginas

### 1. **HERO** (Landing)
- Fondo blanco/dorado gradient sutil
- Tagline + valor único
- Video hero (fondo) con overlay
- CTA flotante
- Animación: Fade-in al load + parallax sutil

### 2. **SOBRE NATALLA**
- Números clave (30+ años? 150+ proyectos? 11M+ en obras)
- Tres pilares: Solidez | Escala | Innovación
- Fondo alternado (blanco/gris claro)
- Iconografía custom

### 3. **CAPACIDAD** (No proyectos, sino expertise)
- Grid 3 columnas:
  - Obra Residencial (lujo, apartamentos)
  - Obra Comercial (oficinas, tiendas)
  - Obra Pesada (infraestructura)
- Descripción + número de proyectos en cada categoría
- Animación: Hover scale + dorado underline

### 4. **PROCESO**
- Timeline visual: 4–5 fases
- Evaluación → Diseño → Ejecución → Entrega → Garantía
- Iconografía coherente
- Animación: Scroll-triggered reveal step-by-step

### 5. **TESTIMONIOS**
- 3–4 clientes reales (inversionistas, contratistas)
- Card con foto, nombre, rol, quote
- Fondo negro + texto dorado
- Animación: Fade-in on scroll

### 6. **CTA FINAL**
- Formulario contacto (nombre, email, teléfono, tipo de proyecto)
- Información de oficina + ubicación
- WhatsApp flotante
- Animación: Subtle pulse CTA

### 7. **FOOTER**
- Links importantes
- Redes sociales
- Copyright

---

## Animaciones (Premium pero optimizadas)

### Entrada de página
- Fade-in: 400ms ease-out
- Stagger items: 100–150ms

### Scroll-triggered
- Elementos entran desde abajo (translate Y: -20px → 0)
- Duration: 600ms, easing: ease-out
- Intersection Observer (performance)

### Hover (Desktop)
- Dorado underline: 200ms ease-out
- Scale: 1.02 (cards)
- Opacity: 0.9 → 1

### Mobile
- Tap feedback: ripple/opacity change
- Reduced motion: respeta prefers-reduced-motion
- No parallax agresivo (performance)

---

## Performance (Para conexión Mérida)

- ✅ WebP + fallback JPG para imágenes
- ✅ Lazy loading en imágenes below-fold
- ✅ CSS crítico inline
- ✅ JS diferido / async
- ✅ Video hero optimizado (mp4 comprimido)
- ✅ No animation si prefers-reduced-motion

---

## Accesibilidad

- ✅ Color contrast 4.5:1 (WCAG AA)
- ✅ Focus states visibles
- ✅ Alt text en imágenes
- ✅ Semantic HTML
- ✅ Keyboard navigation completa
- ✅ ARIA labels donde sea necesario

---

## Grid de Breakpoints

```
Mobile:  320px
Tablet:  768px
Desktop: 1024px
HD:      1440px

Mobile-first approach.
```

---

## Próximos Pasos

1. ✅ Crear index.html (estructura base)
2. ✅ Crear styles.css (variables, layout, componentes)
3. ✅ Crear main.js (animaciones, interactividad)
4. ✅ Optimizar imágenes/videos
5. ✅ Validar checklist (una vez lo compartas)
6. ✅ Deploy en GitHub Pages

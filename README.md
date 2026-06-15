# Natalla Construcción — Website Premium

Website corporativo de lujo para constructora con expertise en obra mixta (residencial, comercial, obra pesada).

## 🎨 Características Premium

✅ **Diseño Distintivo**
- Paleta dorada + negro + blanco (corporativo lujo)
- Tipografía moderna: Sora (display) + Inter (body)
- Branding coherente y memorable

✅ **Animaciones Premium**
- Scroll-triggered animations (Intersection Observer)
- Transiciones suaves (150-600ms)
- Parallax sutil en hero
- Micro-interacciones en botones y tarjetas

✅ **Performance Optimizado**
- Lazy loading de imágenes
- CSS crítico optimizado
- Mobile-first responsive
- Optimizado para conexión lenta (Mérida)

✅ **Accesibilidad (WCAG AA)**
- Contraste 4.5:1 (WCAG AA)
- Focus states visibles
- Keyboard navigation completa
- Semantic HTML
- Respeta `prefers-reduced-motion`

✅ **Conversión**
- Formulario de contacto funcional
- WhatsApp flotante
- CTAs claros y visibles
- Timeline visual de proceso

---

## 📁 Estructura de Carpetas

```
natalla-construccion-landing/
├── index.html                 # Página principal
├── css/
│   └── styles.css            # Estilos completos (variables, animaciones)
├── js/
│   └── main.js               # Lógica (menu, formulario, animaciones)
├── assets/
│   ├── images/               # Imágenes optimizadas (logo, clientes)
│   ├── videos/               # Video hero comprimido
│   ├── icons/                # SVGs (opcional, ya incluidos en HTML)
│   └── fonts/                # Fuentes locales (opcional)
├── pages/                    # Páginas adicionales (futuro)
├── DESIGN_SYSTEM.md          # Especificaciones de diseño
└── README.md                 # Este archivo
```

---

## 🚀 Cómo Usar

## Publicar en GitHub Pages sin 404

Sube el contenido de esta carpeta, no la carpeta padre. En la raíz del repositorio deben verse directamente:

```text
index.html
css/
js/
assets/
.nojekyll
```

En GitHub:

1. Entra al repositorio.
2. Ve a `Settings` > `Pages`.
3. En `Build and deployment`, selecciona `Deploy from a branch`.
4. Elige `main` y carpeta `/root`.
5. Guarda y espera 1 a 3 minutos.

La URL queda normalmente así:

```text
https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/
```

Si el repositorio se llama `TU-USUARIO.github.io`, la URL queda:

```text
https://TU-USUARIO.github.io/
```

Un error 404 casi siempre significa que GitHub Pages está apuntando a una rama/carpeta donde no existe `index.html`, o que estás abriendo una URL con un nombre de repositorio distinto.

Esta version esta preparada para la subida web de GitHub: no incluye videos `.MOV` pesados, porque GitHub rechaza archivos individuales mayores a 25 MB. El hero usa una imagen ligera para evitar ese error.

### 1. **Agregar tu Logo**
```
assets/images/logo.svg
```
Reemplaza `logo.svg` con tu logo. Asegúrate que sea SVG o PNG de alta resolución.

### 2. **Agregar Imágenes**
```
assets/images/
├── client-1.jpg    (testimonios)
├── client-2.jpg
├── client-3.jpg
└── client-4.jpg
```
Las imágenes de clientes deben ser cuadradas (ej: 200x200px, 72dpi mínimo).

### 3. **Agregar Video Hero**
```
assets/videos/hero.mp4
```
- Duración: 10-20 segundos (looped)
- Resolución: 1920x1080 mínimo
- Tamaño: < 5MB (comprimido con `ffmpeg`)
- Formato: MP4 H.264

**Comprimir video:**
```bash
ffmpeg -i video.mp4 -vcodec libx264 -crf 23 -acodec aac hero.mp4
```

### 4. **Personalizar Contenido**
Edita `index.html`:
- Números (años, proyectos, inversión)
- Descripciones de capacidad
- Testimonios (nombre, rol, quote)
- Números de teléfono/WhatsApp
- Ubicación

### 5. **Personalizar Colores (Opcional)**
Si necesitas cambiar la paleta, edita `css/styles.css`:
```css
:root {
    --color-primary: #ffb000;  /* Dorado */
    --color-dark: #000000;     /* Negro */
    --color-light: #ffffff;    /* Blanco */
}
```

---

## 📱 Responsive Breakpoints

```
Mobile:  320px - 767px
Tablet:  768px - 1023px
Desktop: 1024px+
```

Testea en:
- iPhone SE (375px)
- iPad (768px)
- Desktop (1440px+)

---

## 🔧 Desarrollo

### Requirements
- Node.js (opcional, si usas herramientas de build)
- Python 3 (para server local)
- Git

### Local Server (Testing)
```bash
# Con Python 3
python3 -m http.server 8000

# Luego abre: http://localhost:8000
```

### Editar CSS
- Variables CSS en top de `css/styles.css`
- Componentes organizados por sección (HEADER, HERO, ABOUT, etc.)
- Animaciones en `@keyframes` al final

### Editar JavaScript
- Menu toggle: `// Mobile Menu Toggle`
- Scroll animations: `// Scroll Animations`
- Form: `// Form Validation & Submission`
- Parallax: `// Parallax Sutil en Hero`

---

## 🚢 Deploy en GitHub Pages

### 1. **Crear Repositorio**
```bash
cd /Users/marin/Desktop/natalla\ construccion\ landing
git init
git add .
git commit -m "Initial commit: Website Natalla Construcción"
```

### 2. **Push a GitHub**
```bash
git remote add origin https://github.com/tuusuario/natalla-construccion.git
git branch -M main
git push -u origin main
```

### 3. **Habilitar GitHub Pages**
- Ve a Repository → Settings → Pages
- Selecciona: "Deploy from a branch"
- Branch: `main` / Folder: `/ (root)`
- Guardar

Tu sitio estará en:
```
https://tuusuario.github.io/natalla-construccion/
```

---

## 📊 Performance Checklist

- [ ] Imágenes optimizadas (< 500KB cada una)
- [ ] Video comprimido (< 5MB)
- [ ] Lighthouse score > 90
- [ ] Mobile experience OK (test en real device)
- [ ] Formulario funcional
- [ ] Links internos sin errores 404
- [ ] Meta tags completos

Verifica con Google PageSpeed Insights:
```
https://pagespeed.web.dev/
```

---

## 🔍 SEO Básico

Ya incluido en `index.html`:
- `<meta description>`
- `<meta theme-color>`
- Semantic HTML (`<section>`, `<header>`, `<footer>`)
- Alt text en imágenes
- Heading hierarchy (h1 → h6)

**Para mejorar:**
1. Agrega structured data (Schema.org):
   ```html
   <script type="application/ld+json">
   { "organization": { "name": "Natalla Construcción", ... } }
   </script>
   ```

2. Crea `sitemap.xml` y `robots.txt`

3. Registra en Google Search Console

---

## 🎯 Analítica (Opcional)

Agrega Google Analytics en `<head>`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

---

## 🐛 Troubleshooting

| Problema | Solución |
|----------|----------|
| Logo no aparece | Verifica ruta: `assets/images/logo.svg` existe |
| Video no reproduce | Usa formato MP4 H.264, < 5MB |
| Animaciones no fluyen | Activa hardware acceleration en navegador |
| Formulario no envía | Aún necesita conexión con servidor/API |
| Menu móvil no abre | Verifica JavaScript en console |

---

## 📝 Notas Importantes

1. **Formulario de Contacto**: Actualmente es funcional en UI. Para guardar datos, conecta a un backend (Firebase, Formspree, etc.)

2. **Imágenes de Clientes**: Incluye placeholders grises. Reemplaza con fotos reales.

3. **Números**: Actualiza "30+ años", "150+ proyectos", "11M+" con datos reales.

4. **WhatsApp**: Cambia `+52 999 XXXXXXX` por tu número real.

5. **Optimización**: Usa herramientas como:
   - TinyPNG para imágenes
   - FFmpeg para videos
   - Google PageSpeed Insights para performance

---

## 📧 Contacto & Soporte

Para dudas o mejoras:
- GitHub Issues (si usar repo)
- Email directo

---

**Versión**: 1.0  
**Último Update**: 2025  
**Status**: Production Ready

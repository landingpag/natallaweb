# Natalla Construcción — Premium Website Checklist

Verificación de estándares para website de clase mundial. Basado en mejores prácticas 2025.

---

## ✅ Diseño Visual

- [ ] **Logo y Branding**
  - Logo en alta resolución (SVG preferible)
  - Paleta de colores consistente (#ffb000, #000000, #ffffff)
  - Tipografía distintiva (Sora display, Inter body)
  - Brand guidelines documentadas (DESIGN_SYSTEM.md)

- [ ] **Jerarquía Visual**
  - Contraste 4.5:1 mínimo (WCAG AA)
  - Escala tipográfica coherente (H1-H6)
  - Espaciado consistente (8px grid)
  - Elementos de énfasis (color dorado estratégicamente)

- [ ] **Responsive Design**
  - Mobile (320px) ✓
  - Tablet (768px) ✓
  - Desktop (1024px+) ✓
  - Tested en dispositivos reales
  - No horizontal scroll en móvil

- [ ] **Dark Mode** (Opcional)
  - Testimonios section en fondo oscuro
  - Contraste verificado en modo oscuro
  - Colores adaptados por tema

---

## ✅ Performance

- [ ] **Carga de Página**
  - [ ] Lighthouse Score > 90
  - [ ] Time to First Contentful Paint < 2.5s
  - [ ] Cumulative Layout Shift < 0.1

- [ ] **Optimización de Imágenes**
  - [ ] Formato WebP con fallback JPG
  - [ ] Responsive images (srcset)
  - [ ] Lazy loading en below-the-fold
  - [ ] Tamaño < 500KB por imagen

- [ ] **Optimización de Video**
  - [ ] Formato MP4 H.264
  - [ ] Comprimido (< 5MB)
  - [ ] Autoplay muted loop
  - [ ] Fallback para conexión lenta

- [ ] **CSS & JavaScript**
  - [ ] CSS crítico inline (< 14KB)
  - [ ] JavaScript diferido (defer/async)
  - [ ] No render-blocking scripts
  - [ ] Minificado en producción

- [ ] **Fuentes**
  - [ ] Google Fonts optimizado (variable fonts si es posible)
  - [ ] font-display: swap (evita FOIT)
  - [ ] Preload solo fuentes críticas

---

## ✅ Accesibilidad (WCAG 2.1 AA)

- [ ] **Color & Contraste**
  - [ ] Texto normal 4.5:1 mínimo
  - [ ] Texto grande 3:1 mínimo
  - [ ] No información por color solo
  - [ ] Dark mode contraste verificado

- [ ] **Navegación Keyboard**
  - [ ] Tab order lógico
  - [ ] Focus states visibles
  - [ ] Skip to main content link (opcional)
  - [ ] Trap modal (si aplica)

- [ ] **Semántica HTML**
  - [ ] Heading hierarchy correcto (h1 → h6)
  - [ ] Landmark regions (`<header>`, `<nav>`, `<main>`, `<footer>`)
  - [ ] Semantic buttons (`<button>` no divs)
  - [ ] Form labels asociados

- [ ] **Screen Readers**
  - [ ] Alt text descriptivo en imágenes
  - [ ] aria-label en icon-only buttons
  - [ ] aria-hidden en elementos decorativos
  - [ ] Form error messages anunciados

- [ ] **Motion & Animation**
  - [ ] prefers-reduced-motion respetado
  - [ ] Duración 150-600ms (no infinita)
  - [ ] No animación automática > 5s
  - [ ] Pausable si es crítica

---

## ✅ Conversión & UX

- [ ] **Propuesta de Valor Clara**
  - [ ] Hero section con promesa principal
  - [ ] Número/stats que validen solidez
  - [ ] Diferenciadores claros (3 pilares)

- [ ] **Call-to-Actions (CTAs)**
  - [ ] Primario (Cuéntame Tu Proyecto)
  - [ ] Secundario (WhatsApp flotante)
  - [ ] Contraste y tamaño adecuado (44×44px mínimo)
  - [ ] Texto accionable (verbos claros)

- [ ] **Formulario de Contacto**
  - [ ] Campos requeridos claramente marcados
  - [ ] Validación en tiempo real (opcional)
  - [ ] Error messages cerca del campo
  - [ ] Success message después de envío
  - [ ] Campos sensatos: nombre, email, teléfono, tipo, mensaje

- [ ] **Social Proof**
  - [ ] Testimonios con foto + nombre + rol
  - [ ] Números: 30+ años, 150+ proyectos, 11M+
  - [ ] Menciones: inversionistas, contratistas, familias

- [ ] **Trust Signals**
  - [ ] Logo profesional
  - [ ] Información de contacto visible
  - [ ] Proceso transparente (5 fases)
  - [ ] Garantía mencionada
  - [ ] Años de experiencia destacados

---

## ✅ SEO & Meta

- [ ] **Head Tags**
  - [ ] `<title>` único y descriptivo (< 60 chars)
  - [ ] `<meta description>` (120-160 chars)
  - [ ] `<meta viewport>` (responsive)
  - [ ] `<meta theme-color>` para browser

- [ ] **Structured Data** (Schema.org)
  - [ ] Organization schema
  - [ ] LocalBusiness schema (opcional)
  - [ ] Service schema (construcción)

- [ ] **Open Graph (Social)**
  - [ ] og:title, og:description
  - [ ] og:image (1200×630px)
  - [ ] og:url, og:type
  - [ ] twitter:card (opcional)

- [ ] **Robots & Sitemap**
  - [ ] robots.txt (permite crawl)
  - [ ] sitemap.xml (si > 50 páginas)
  - [ ] Canonical tags (si hay duplicados)

- [ ] **Links & Navigation**
  - [ ] Links internos útiles
  - [ ] No broken links (404s)
  - [ ] Anchor text descriptivo
  - [ ] Deep linking a secciones

---

## ✅ Seguridad & Compliance

- [ ] **HTTPS** (SSL/TLS)
  - [ ] Certificado válido
  - [ ] Renovación automática
  - [ ] Redirect HTTP → HTTPS

- [ ] **Form Security**
  - [ ] No almacena passwords en plain text
  - [ ] CSRF tokens (si aplica)
  - [ ] Rate limiting en form submission
  - [ ] Validación server-side

- [ ] **Privacy**
  - [ ] Privacy policy (si recibe datos)
  - [ ] Compliant con GDPR/CCPA (si aplica)
  - [ ] Cookie notice (si usa analytics)

- [ ] **Content**
  - [ ] No content plagiado
  - [ ] Imágenes con permisos de uso
  - [ ] Links sin malware
  - [ ] No spam o misleading content

---

## ✅ Analytics & Monitoring

- [ ] **Tracking** (Opcional pero recomendado)
  - [ ] Google Analytics 4 instalado
  - [ ] Google Search Console conectado
  - [ ] Conversion goals defined
  - [ ] Privacy-compliant (consentimiento)

- [ ] **Monitoring**
  - [ ] Uptime monitoring (pingdom, etc.)
  - [ ] Error tracking (Sentry, etc.)
  - [ ] Performance monitoring (web vitals)

---

## ✅ Deployment & Hosting

- [ ] **GitHub Pages** (Tu Opción)
  - [ ] Repository público
  - [ ] Build settings correctos
  - [ ] CNAME configurado (si dominio custom)
  - [ ] CI/CD pipeline (opcional)

- [ ] **Domain** (Opcional)
  - [ ] Domain registrado (namecheap, godaddy)
  - [ ] CNAME pointing a GitHub Pages
  - [ ] SSL automático (Let's Encrypt)
  - [ ] Renovación automática

- [ ] **Backups**
  - [ ] Repository es el backup
  - [ ] Commits históricos preservados
  - [ ] Assets versioned

---

## ✅ Browser & Device Compatibility

- [ ] **Browsers**
  - [ ] Chrome (latest)
  - [ ] Firefox (latest)
  - [ ] Safari (latest)
  - [ ] Edge (latest)

- [ ] **Devices**
  - [ ] iPhone SE (375px) ✓
  - [ ] Android (375px) ✓
  - [ ] iPad (768px) ✓
  - [ ] Desktop 1440px ✓
  - [ ] Landscape orientation ✓

- [ ] **Connection Speeds**
  - [ ] 4G: OK ✓
  - [ ] 3G: Degraded but functional
  - [ ] Slow connection: Min viable experience

---

## ✅ Content Quality

- [ ] **Copy Writing**
  - [ ] Tono corporativo consistente
  - [ ] No errors ortográficos/gramaticales
  - [ ] Verbos activos en CTAs
  - [ ] Beneficios > características

- [ ] **Visuals**
  - [ ] Imágenes profesionales
  - [ ] Iconografía consistente
  - [ ] Color palette cohesivo
  - [ ] No broken images/icons

- [ ] **Información**
  - [ ] Números actualizados (años, proyectos)
  - [ ] Datos de contacto correctos
  - [ ] Links funcionan
  - [ ] Video funciona en loop

---

## ✅ Pre-Launch Checklist

Última verificación antes de publicar:

- [ ] Tested en dispositivos reales (no solo browser)
- [ ] Lighthouse > 90 en todas categorías
- [ ] No console errors
- [ ] Formulario test enviado correctamente
- [ ] WhatsApp link funciona
- [ ] Imágenes optimizadas
- [ ] Video cargado y plays
- [ ] SEO title/description correcto
- [ ] Open Graph image correcto (1200×630)
- [ ] Analytics tracking OK
- [ ] DNS propagating
- [ ] SSL certificate valid
- [ ] Git repository cleaned
- [ ] README actualizado
- [ ] .gitignore configurado

---

## ✅ Post-Launch

- [ ] Monitorear analytics primeros 7 días
- [ ] Verificar Google Search Console
- [ ] Check Lighthouse score weekly
- [ ] Monitor form submissions
- [ ] Update proyecto cuando sea necesario
- [ ] Mantener backups

---

**Checklist Status**: In Progress  
**Última Actualización**: [Hoy]  
**Completado**: [X] / 150+ items

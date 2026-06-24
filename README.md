# 1decien - Suplementos para Rendimiento Masculino

> **Eslogan:** "Sé del 1% que alcanza su 100%"

## 📋 Resumen del Proyecto

**1decien** es una marca de suplementos masculinos con un enfoque científico y un protocolo de 6 semanas. El sitio está construido con **Astro + React** y usa **Supabase** para autenticación.

### 🧪 Productos (3 Suplementos)

| Producto | Color | Función |
|----------|-------|---------|
| **FORCÉ** | Rojo `#EF4444` | Energía y potencia (L-Arginina, Ginseng, Maca) |
| **RESIST** | Verde `#4ADE80` | Flujo sanguíneo y resistencia (L-Citrulina, Shilajit) |
| **CALM** | Cyan `#22D3EE` | Control de estrés y enfoque (Ashwagandha KSM-66, L-Teanina) |

### 📦 Paquetes de Venta

1. **Paquete Control** (RESIST + CALM) - $49.99/mes
2. **Paquete Total** (FORCÉ + RESIST + CALM) - $89.99/mes ⭐ Destacado
3. **Paquete Potencia** (FORCÉ + CALM) - $59.99/mes

Cada paquete incluye:
- ✓ Acceso al protocolo de 6 semanas en Skool
- ✓ Comunidad privada de soporte
- ✓ Envío discreto

---

## 🗂️ Estructura de Páginas

```
src/pages/
├── index.astro          # Homepage con hero, botellas animadas, FAQ
├── comprar.astro        # Tienda con tarjetas de producto
├── comunidad.astro      # Journal científico + info de comunidad
├── protocolos.astro     # Quiz/evaluación + info del protocolo 6 semanas
├── panel.astro          # Dashboard de usuario (auth requerida)
├── legal/
│   ├── privacidad.astro
│   ├── terminos.astro
│   └── reembolsos.astro
└── journal/             # Artículos científicos
    ├── force-funciona.astro
    ├── calm-funciona.astro
    ├── resist-funciona.astro
    ├── mito-pastilla-magica.astro
    ├── rutina-1-porciento.astro
    ├── cuanto-tarda-hacer-efecto.astro
    ├── anatomia-force-resist.astro
    └── hardware-vs-software.astro
```

---

## 🎨 Componentes Clave

### React Components (`src/components/`)
- **Header.jsx** - Navegación principal
- **Footer.jsx** - Footer con eslogan y links
- **Shop.jsx** - Tarjetas de producto en `/comprar` (FUENTE DE VERDAD para datos de producto)
- **ProductModal.jsx** - Modal que aparece al clicar botellas
- **FAQAndCTA.jsx** - Sección FAQ + CTA con botellas clicables
- **PanelDashboard.jsx** - Dashboard del panel de usuario

### Astro Components
- **SEO.astro** - Meta tags para Open Graph, Twitter, WhatsApp
- **BottomNav.astro** - Navegación móvil inferior
- **JournalSidebar.jsx** - Sidebar en artículos del journal

### Layouts
- **Layout.astro** - Layout general con Header/Footer
- **ArticleLayout.astro** - Layout para artículos del journal

---

## 🔧 Tecnologías

- **Framework:** Astro 4.x + React
- **Auth:** Supabase
- **Estilos:** CSS global (`src/styles/global.css`)
- **Comunidad/Lecciones:** Skool (externo)
- **Fuentes:** Bebas Neue (títulos), Montserrat (cuerpo)
- **Iconos:** Material Symbols Outlined

---

## 🎯 SEO Implementado

- Títulos con formato: `[Descripción] | 1decien`
- Meta descriptions optimizadas
- Open Graph completo (Facebook, WhatsApp, LinkedIn)
- Twitter Cards
- Imagen OG: `/img/og-1decien.jpg` (1200x630px) - **PENDIENTE CREAR**
- Canonical URLs
- Sitemap

---

## ✅ Etapa 2 - Completado

- [x] Páginas legales (privacidad, términos, reembolsos)
- [x] Panel de usuario con integración a Skool
- [x] Tarjetas de producto unificadas en todos los modales
- [x] Colores en nombres de suplementos (FORCÉ=rojo, RESIST=verde, CALM=cyan)
- [x] Botones "Conocer más" en tarjetas → artículos del journal
- [x] Descripciones extendidas con beneficios incluidos
- [x] SEO y meta tags optimizados
- [x] Footer actualizado con eslogan
- [x] Artículos del journal con fechas 2025

---

## 🔲 Pendiente (Etapa 3)

- [ ] Crear imagen OG `/img/og-1decien.jpg` (1200x630px)
- [ ] Integración de pagos (Stripe)
- [ ] Email marketing (templates en `/email-templates/`)
- [ ] Conectar botones "Comprar Ahora" a pasarela de pago

---

## 🚀 Comandos

```bash
npm run dev      # Desarrollo local (localhost:4321)
npm run build    # Build de producción
npm run preview  # Preview del build
```

---

## 📁 Archivos Importantes

| Archivo | Descripción |
|---------|-------------|
| `src/styles/global.css` | Todos los estilos CSS (~4000 líneas) |
| `src/components/SEO.astro` | Meta tags para redes sociales |
| `src/components/Shop.jsx` | Tarjetas de producto (fuente de verdad) |
| `src/pages/index.astro` | Homepage con productData duplicado (sincronizar con Shop.jsx) |
| `astro.config.mjs` | Configuración de Astro |

---

## 🎨 Paleta de Colores

```css
--color-cyan: #00d8c3;      /* Acento principal */
--color-force: #EF4444;     /* FORCÉ - Rojo */
--color-resist: #4ADE80;    /* RESIST - Verde */
--color-calm: #22D3EE;      /* CALM - Cyan */
--color-bg: #1d1d1b;        /* Fondo oscuro */
--color-text-gray: #a3a3a3; /* Texto secundario */
```

---

## ⚠️ Notas Importantes

1. **Datos de producto duplicados:** `Shop.jsx`, `ProductModal.jsx` e `index.astro` tienen los mismos datos de producto. Si cambias uno, cambia los otros.

2. **Lecciones en Skool:** El protocolo de 6 semanas NO está en el sitio. El panel redirige a Skool.

3. **Botellas clicables:** En el hero de index.astro las botellas abren modales de producto.

---

*Última actualización: Diciembre 2025*

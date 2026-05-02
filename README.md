# 🏁 ApexRig

> Tu guía definitiva de simracing en español: calculadoras, recomendador, comparador y blog.

🌐 **[apexrig.vercel.app](https://apexrig.vercel.app)**

---

## ¿Qué es ApexRig?

ApexRig es un sitio web informativo y de afiliación de Amazon enfocado en **simracing**. Combina herramientas interactivas con contenido editorial para ayudar a pilotos virtuales (desde principiantes a profesionales) a construir el setup perfecto.

### Características principales

- 📐 **Calculadora FOV** — Field of View óptimo según distancia al monitor, ancho, aspect ratio, y configuración (single / triple monitor) con diagrama SVG en vivo.
- 🎯 **Recomendador de equipamiento** — Quiz interactivo de 3 pasos que sugiere productos según nivel, presupuesto y tipo de simracing.
- ⚖️ **Comparador VS** — Selecciona dos productos de la misma categoría y compara sus specs lado a lado con marcador del ganador por característica.
- 📚 **Blog** — Artículos en español e inglés sobre setup, configuración, comparativas y mantenimiento. Filtros por idioma y categoría.
- 📖 **Guía para principiantes** — Roadmap de qué comprar primero, presupuestos por nivel y errores típicos a evitar.

### Diseño

Tema único **Sport** con estética motorsport: fibra de carbono CSS pura (sin assets), paleta cian/rojo racing, animaciones suaves con `IntersectionObserver` y experiencia full responsive móvil/tablet/desktop.

---

## 🛠 Stack

- **[Astro 6](https://astro.build/)** — generador estático con SSG
- **[Tailwind CSS v4](https://tailwindcss.com/)** — utility-first CSS
- **[Alpine.js](https://alpinejs.dev/)** — reactividad cliente para calculadora, comparador y filtros del blog
- **TypeScript** — tipado del catálogo de productos y artículos
- **Vercel** — hosting + deploy continuo desde GitHub

---

## 🚀 Desarrollo local

Requisitos: Node.js 22.12+

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo (http://localhost:4321)
npm run dev

# Build de producción
npm run build

# Preview del build
npm run preview
```

---

## 📁 Estructura del proyecto

```
apexrig/
├── public/                  # Assets estáticos (imágenes, sitemap, robots.txt, favicon)
│   ├── products/            # Imágenes de productos extraídas de Amazon
│   ├── sitemap.xml          # Sitemap para Google
│   └── robots.txt
├── src/
│   ├── layouts/
│   │   └── Layout.astro     # Layout base con header, footer, meta tags, GA4
│   ├── pages/
│   │   ├── index.astro              # Home
│   │   ├── calculadora-fov.astro    # Herramienta FOV
│   │   ├── recomendador.astro       # Quiz recomendador
│   │   ├── comparador.astro         # Comparador VS
│   │   ├── guia-principiantes.astro # Guía
│   │   ├── blog.astro               # Listado del blog
│   │   ├── blog/[id].astro          # Detalle de artículo (rutas dinámicas)
│   │   ├── sobre-nosotros.astro
│   │   ├── contacto.astro
│   │   ├── divulgacion.astro        # Disclosure afiliados
│   │   ├── privacidad.astro
│   │   ├── terminos.astro
│   │   └── cookies.astro
│   ├── styles/
│   │   └── global.css       # Tailwind + tokens del tema sport + animaciones
│   └── utils/
│       ├── products.ts      # Catálogo (21 productos con ASINs reales)
│       └── articles.ts      # Artículos del blog
├── scripts/scraper/         # Docker + Playwright para scrapear imágenes de Amazon
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

---

## 🌐 Deploy

El sitio se despliega automáticamente en Vercel cada `git push` a la rama `main`.

**URL de producción:** https://apexrig.vercel.app

Para deploy manual:
```bash
vercel --prod
```

---

## 📊 Analíticas

- **Google Analytics 4** integrado (ID: `G-RTH8LN4EZK`) en el `<head>` del layout
- **Vercel Analytics** opcional desde el dashboard del proyecto
- **Google Search Console** verificado mediante archivo HTML

---

## 💰 Programa de afiliados

ApexRig participa en **Amazon Associates EU** (tag: `domotica038-21`). Todos los enlaces a Amazon en el sitio incluyen este parámetro. Más detalles en [`/divulgacion`](https://apexrig.vercel.app/divulgacion).

---

## 🤖 Scraper de imágenes

`scripts/scraper/` contiene un setup de Docker + Playwright para extraer imágenes de producto desde amazon.es. Útil para mantener el catálogo sin dependencias externas.

```bash
cd scripts/scraper
docker compose up --build
```

Las imágenes se guardan en `public/products/{ASIN}.jpg`.

---

## 📝 Licencia

Código privado. Contenido editorial © ApexRig.

---

## 📬 Contacto

- 📧 [apexrig2026@gmail.com](mailto:apexrig2026@gmail.com)
- 🌐 [apexrig.vercel.app](https://apexrig.vercel.app)

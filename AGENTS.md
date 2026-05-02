# AGENTS.md - SimRacing Amazon Affiliates

## Stack Tecnológico
- **Framework:** Astro (estático)
- **Estilos:** Tailwind CSS
- **Interactividad:** Alpine.js (ligero, ideal para estático)
- **Hosting:** Cloudflare Pages o Vercel (tier gratuito)

## Estructura del Proyecto

```
amazon-affiliates-we/
├── src/
│   ├── components/        # Componentes reutilizables
│   ├── pages/            # Páginas de Astro
│   ├── layouts/          # Plantillas
│   ├── styles/           # CSS global
│   └── utils/            # Funciones helper (productos, recomendaciones)
├── public/               # Assets estáticos
└── astro.config.mjs
```

## Token de Afiliado
- **Tag:** domotica038-21
- **Productos:** Inicialmente hardcoded, migrar a Amazon Creators API cuando tengas 10 ventas

## Páginas del Proyecto

1. **Home** - Landing con introducción al hobby y productos destacados
2. **Calculadora FOV** - Herramienta interactiva principal
3. **Guía Principiantes** - Cómo empezar en simracing
   - ¿Qué comprar primero?
   - Presupuesto por nivel
   - Errores a evitar
4. **Recomendador** - Quiz interactivo → productos según preferencias
   - Nivel: Principiante / Intermedio / Pro
   - Presupuesto: <300€ / 300-800€ / 800-1500€ / 1500€+
   - Tipo: Carreras / Rally / FAA / Mixto
5. **Comparador** - Comparar productos por categoría
6. **Calculadora Presupuesto** - Por nivel
7. **Blog/Artículos** - Contenido SEO (español + inglés)
8. **Contacto**

## Sistema de Recomendaciones

- Basado en preferencias del usuario (quiz)
- Múltiples recomendaciones por selección
- Actualización dinámica si cambia preferencias
- Productos varían según: nivel, presupuesto, tipo de simracing

## Productos a Monetizar

- Volantes (Logitech, Thrustmaster, Fanatec, Simucube)
- Pedales (Load Cell, estándares)
- Cockpits (Next Level Racing, GT Omega, Playseat)
- Sillas gaming/oficina
- Monitores y soportes
- Accesorios (fuelles, tapetes, cables)
- Gadgets comodidad (alfombrillas térmicas, suportes lumbar, ventiladores USB, LED, reposacabezas)

## Contenido SEO

Crear artículos en español e inglés:
- Guía completa simracing
- Diferencias entre niveles de equipamiento
- Errores comunes al empezar
- Mantenimiento de equipamiento
- Glosario de términos

## Comandos de Desarrollo

```bash
npm create astro@latest
npm run dev      # Desarrollo
npm run build    # Producción
npm run preview  # Vista previa build
```

## Notas Importantes

- Sitio 100% estático - sin backend
- Productos hardcoded hasta tener 10 ventas con Amazon Associates
- Diseño: estilo tecnológico, oscuro, profesional
- Monetización discreta en footer y contexto de herramientas
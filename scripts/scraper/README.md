# Amazon image scraper

Descarga imágenes de producto desde amazon.es usando Playwright en Docker. No instala nada en el sistema base.

## Requisitos

- Docker Desktop instalado y corriendo

## Uso

Desde `scripts/scraper/`:

```bash
docker compose up --build
```

La primera vez tarda ~2 min (descarga imagen Playwright ~1.5 GB). Las siguientes son rápidas.

Las imágenes se guardan en `public/products/{ASIN}.jpg`. Cada producto se procesa con un delay de 1.5 s para no abusar de Amazon.

## Salida esperada

```
[B07W7KFFFF] OK   B07W7KFFFF.jpg (45.2 KB)
[B01HRYFODO] OK   B01HRYFODO.jpg (38.7 KB)
...
=== Done: 21/21 images saved to public/products/ ===
```

## Si algún ASIN falla

Revisa el resumen final. Causas habituales:
- ASIN ya no existe (404)
- Amazon mostró CAPTCHA (raro, reintenta)
- Producto sin imagen principal estándar

## Limpiar

```bash
docker compose down --rmi local
```

# PAUSA · Carta digital y salón

Demo de carta digital para **PAUSA Coffee & Bakery** (Río Gallegos), con panel de mesas, cobros, descuentos y cierre de caja.

## Stack

- React 19 + Vite 7
- Tailwind CSS 4
- Motion (`motion/react`)
- Datos de demostración en `localStorage` (sin backend todavía)

## Desarrollo

```bash
npm install
npm run dev
```

Abrir `http://localhost:5173`. Vite también expone la app en la red local para probar desde un celular en la misma WiFi.

## Build de producción

```bash
npm run build
npm run preview
```

El resultado queda en `dist/`.

## Deploy en Cloudflare Pages

| Configuración | Valor |
|---|---|
| Framework preset | Vite |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node version | `22` |

La app es una SPA. Para habilitar fallback de rutas se incluye `public/_redirects` (si se agregan rutas).

## Estructura

```text
src/
├── components/       # Carta pública: hero con video, favoritos, productos, fichas
├── data/menu.js      # Productos y precios reales de la carta de PAUSA
├── mesas/            # Salón, comandas, descuentos, caja y cierres
└── App.jsx           # Selector carta / salón
public/
├── img/              # Fotos reales de PAUSA
└── video/            # Video del hero (Pexels, Anna Pou)
```

## Importante para producción

La demo guarda mesas y caja en `localStorage`, por lo que los datos viven solo en ese navegador. Para operación multiusuario se necesita una API con autenticación y base de datos (prevista: PHP + MariaDB en VPS).

## Créditos

- Fotos del local: Instagram de PAUSA Coffee & Bakery.
- Video del hero: [A Person Pouring Matcha Drink](https://www.pexels.com/video/a-person-pouring-matcha-drink-8295303/), Anna Pou / Pexels.
- Patrón de animación de scroll adaptado de [Hero Scrub](https://21st.dev/@jean.duthil13/components/hero-scrub), Jean Duthil / 21st.

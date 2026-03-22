# Nexpo Landing

Landing page para Nexpo - Gestión de Eventos Digitalizada.

Carpeta: `nexpo-landing`

## Estructura

- **Hero**: Nav con logo, enlaces, selector de idioma (ES), Login/Registrarse. Headline "Gestión De Eventos, Digitalizada" y CTA Empezar.
- **App screens**: 3 mockups de la app (QR Check-in, Schedule, Speakers) con efecto de scroll interactivo.
- **Logos**: SONY, BIODERMA, BBVA, ExxonMobil.

## Desarrollo

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Reemplazar imágenes

Las 3 pantallas de la app son placeholders. Para usar capturas reales:

1. Añade las imágenes en `public/` (ej: `app-qr.png`, `app-schedule.png`, `app-speakers.png`)
2. Sustituye el contenido de `.screen-content` por `<img src="/app-qr.png" alt="..." />` en cada phone-frame

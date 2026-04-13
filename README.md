# PM Wedding Studio — Sitio web de fotografía de bodas

Sitio web profesional para un estudio de fotografía y videografía de bodas en Connecticut, diseñado para convertir visitantes en consultas reales.

---

## El problema que resuelve

Los fotógrafos de bodas de alta gama pierden clientes porque su presencia online no transmite el nivel de sus servicios. Un Instagram lleno de trabajo increíble no es suficiente cuando el cliente busca confianza antes de invertir $2,000–$3,000 en fotos de su día más importante.

Este sitio reemplaza esa fricción: presenta el trabajo, explica las colecciones con precio incluido, y permite contactar al fotógrafo desde el mismo lugar donde el cliente se enamora de su estilo.

---

## Qué hace

| Funcionalidad | Beneficio real para el cliente |
|---|---|
| Galería de portafolio por eventos | Ve ejemplos reales de bodas completas, no fotos sueltas |
| Tres colecciones con precios | Sabe exactamente cuánto cuesta antes de escribir |
| Formulario de consulta integrado | Puede preguntar sin salir del sitio ni enviar un email genérico |
| Navegación responsive (móvil y desktop) | Funciona en el teléfono donde la mayoría busca |
| WhatsApp flotante | Contacto inmediato para quienes prefieren el chat |
| Página "Sobre mí" con foto del fotógrafo | Genera confianza antes de comprometerse |

---

## Stack

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06B6D4?style=flat&logo=tailwindcss&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn/ui-latest-000000?style=flat)
![EmailJS](https://img.shields.io/badge/EmailJS-4-orange?style=flat)

---

## Capturas

| Vista | Imagen |
|---|---|
| Hero — portada con imagen a pantalla completa | ![Hero](docs/screenshots/hero.png) |
| Portafolio — galería por eventos | ![Portfolio](docs/screenshots/portfolio.png) |
| Colecciones con precios | ![Investment](docs/screenshots/investment.png) |
| Formulario de contacto | ![Contact](docs/screenshots/contact.png) |
| Vista móvil | ![Mobile](docs/screenshots/mobile.png) |

> Las capturas deben tomarse con el proyecto corriendo localmente (`npm run dev`).
> Ver instrucciones en [PASO 7 — Screenshots](#paso-7--screenshots-pendientes) al final de este README.

---

## Estado del proyecto

- [x] Sitio completo desplegable en producción
- [x] Hero section con imagen de portada y CTA principal
- [x] Portafolio con galería de múltiples eventos (29+ imágenes por evento)
- [x] Tres colecciones de inversión con precios y detalle completo
- [x] Página "Sobre mí" con foto, firma y bio del fotógrafo
- [x] Formulario de consulta con integración EmailJS
- [x] Anti-spam: honeypot, timing check y rate limit local
- [x] WhatsApp flotante para contacto rápido
- [x] Diseño responsive (mobile-first)
- [x] Navegación con scroll suave y scroll-to-section desde otras páginas
- [x] SEO básico: meta tags, Open Graph, Twitter Card

---

## Setup técnico

<details>
<summary>Instrucciones para correr el proyecto localmente</summary>

### Requisitos

- Node.js 18+ o Bun
- Cuenta en [EmailJS](https://www.emailjs.com/) para el formulario de contacto

### Instalación

```bash
# Clonar el repo
git clone https://github.com/FelipeQuirola/pm-wedding-studio.git
cd pm-wedding-studio

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con tus credenciales de EmailJS

# Iniciar servidor de desarrollo
npm run dev
```

### Variables de entorno

Copiar `.env.example` a `.env` y completar:

```
VITE_EMAILJS_SERVICE_ID=    # Tu Service ID de EmailJS
VITE_EMAILJS_TEMPLATE_ID=   # Tu Template ID de EmailJS
VITE_EMAILJS_PUBLIC_KEY=    # Tu Public Key de EmailJS
VITE_RECAPTCHA_SITE_KEY=    # Opcional: Site Key de reCAPTCHA v2
```

### Build para producción

```bash
npm run build
# Output en /dist — desplegable en Vercel, Netlify, o cualquier CDN estático
```

</details>

---

## Licencia

Copyright © 2026. Todos los derechos reservados.

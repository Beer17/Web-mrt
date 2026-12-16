# MRT School — Web Multi-Pantalla

Sitio web completo para **MRT School — Motor Racing Team**, escuela especializada en manejo seguro de motocicletas en **Cancún, Quintana Roo**.

---

## 📋 Estructura del proyecto

```
web manejo/
├── index.html              ← LANDING PRINCIPAL orientada a campañas y conversión (home)
├── terminos.html           ← TÉRMINOS Y CONDICIONES (página legal completa)
├── privacidad.html         ← AVISO DE PRIVACIDAD (preexistente)
├── styles.css              ← Estilos globales compartidos (branding MRT School)
├── script.js               ← JavaScript global (menú móvil, WhatsApp, reveal scroll)
├── sitemap.xml             ← Sitemap para SEO
├── robots.txt              ← Directivas para buscadores
├── favicon.svg             ← Icono de la pestaña
├── assets/
│   └── mrt-school-logo.png ← Logo de MRT School
├── README.md               ← Este archivo
│
├── cursos/                 ← Catálogo y detalle de programas
│   ├── index.html          ← Catálogo de todos los programas
│   ├── basico.html         ← Curso básico desde cero
│   ├── defensivo.html      ← Manejo defensivo e inteligente
│   ├── clinicas.html       ← Clínicas técnicas y eventos
│   └── empresas.html       ← Capacitación vial B2B
│
├── nosotros/               ← Sobre MRT School
│   └── index.html          ← Historia, misión, equipo, reconocimientos
│
├── contacto/               ← Contacto extendido
│   └── index.html          ← Formulario, WhatsApp, horario, ubicación, FAQ
│
├── blog/                   ← Blog de seguridad vial
│   ├── index.html          ← Listado de artículos
│   ├── articulo-1.html     ← 10 errores de motociclistas nuevos en Cancún
│   ├── articulo-2.html     ← Reglamento vial de Quintana Roo 2025
│   └── articulo-3.html     ← Mantenimiento básico DIY para tu moto
│
├── galeria/                ← Galería de fotos y testimonios
│   └── index.html          ← Grid de imágenes + lightbox + testimonios
│
└── alumno/                 ← Portal de alumnos (demo frontend)
    ├── index.html          ← Dashboard alumno
    ├── login.html          ← Acceso de alumno
    ├── materiales.html     ← Materiales de clase descargables
    ├── certificados.html   ← Constancias de participación
    └── agenda.html         ← Próximas clases y reprogramación
```

---

## 📞 Contacto (actualizado)

- **Teléfono / WhatsApp:** `+529213114056`
- **Enlaces WhatsApp:** `https://wa.me/529213114056`
- **Ubicación (actual):** Smz. 22, Mz. 19, Calle Jazmines No. 18, Cancún, Quintana Roo

> ⚠️ **Nota:** Si necesitas cambiar la dirección física, edita las direcciones en los archivos HTML (busca `Smz. 22, Mz. 19, Calle Jazmines No. 18`) y el JSON-LD de cada página.

---

## 🌐 URLs del sitio (Vercel)

Dominio: **https://web-mrt.vercel.app/**

| Página | URL |
|--------|-----|
| **Landing principal (campañas)** | https://web-mrt.vercel.app/ |
| Términos y Condiciones | https://web-mrt.vercel.app/terminos.html |
| Aviso de Privacidad | https://web-mrt.vercel.app/privacidad.html |
| Catálogo de cursos | https://web-mrt.vercel.app/cursos/index.html |
| Curso básico desde cero | https://web-mrt.vercel.app/cursos/basico.html |
| Manejo defensivo | https://web-mrt.vercel.app/cursos/defensivo.html |
| Clínicas y eventos | https://web-mrt.vercel.app/cursos/clinicas.html |
| Capacitación empresas | https://web-mrt.vercel.app/cursos/empresas.html |
| Sobre nosotros | https://web-mrt.vercel.app/nosotros/index.html |
| Contacto extendido | https://web-mrt.vercel.app/contacto/index.html |
| Blog principal | https://web-mrt.vercel.app/blog/index.html |
| Galería y testimonios | https://web-mrt.vercel.app/galeria/index.html |
| Alumno: Login | https://web-mrt.vercel.app/alumno/login.html |

> **Nota:** El **index.html** es la landing principal y home del sitio. Se eliminó `index2.html` para evitar contenido duplicado y consolidar toda la autoridad de SEO en una sola URL.

---

## 🎨 Branding preservado

- **Colores:** Rojo MRT (`#f21824`), azul (`#1938e8`), cyan (`#00a8f4`), fondo oscuro (`#0b0d10`)
- **Tipografías:** Poppins (títulos) + Inter (cuerpo), desde Google Fonts
- **Logo:** `./assets/mrt-school-logo.png`
- **Iconos:** SVG inline (symbols) reutilizados en todas las páginas
- **Estilos:** `styles.css` compartido; no se modificó el CSS original, solo se agregaron componentes nuevos al final

---

## 🔍 SEO (enfocado en Cancún)

Cada página incluye:
- `<title>` y `meta description` únicos con palabras clave locales (Cancún, Quintana Roo, manejo de moto, cursos)
- Open Graph (`og:title`, `og:description`, `og:image`)
- JSON-LD `schema.org` (`DrivingSchool`, `LocalBusiness`, `Course`, `BlogPosting`) con dirección y `areaServed: Cancún`
- Teléfono con `tel:` y WhatsApp con `wa.me`
- `sitemap.xml` y `robots.txt` en la raíz

Páginas del área alumno marcadas como `noindex, nofollow` (contenido privado/demo).

---

## 📊 Mejoras para campañas y conversión

La landing principal (`index.html`) está optimizada para recibir tráfico de campañas pagadas (Meta Ads, Google Ads, TikTok):

- **Captura de UTM:** los parámetros `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `gclid` y `fbclid` se leen de la URL y se envían ocultos con cada solicitud de WhatsApp para saber de qué campaña proviene el lead.
- **Píxeles / analítica:** bloques comentados en `<head>` listos para Google Analytics 4 (gtag) y Meta Pixel. Solo descomenta y pega tus IDs.
- **Banner de cookies:** cumple con privacidad (aceptar / solo necesarias) y guarda la elección en sesión.
- **Esquema `Course`:** JSON-LD estructurado para cada programa (mejora visibilidad en buscadores).
- **Twitter Cards:** meta tags de Twitter para previsualizaciones al compartir.
- **Testimonios reales:** sección de voces de alumnos tomada de la galería para generar confianza.
- **Promoción con urgencia:** sección de descuento de lanzamiento con CTA directo a WhatsApp.
- **Modal de éxito:** al enviar el formulario de agenda, se abre WhatsApp y se muestra un mensaje de confirmación.
- **Validación inline:** errores de campo en tiempo real antes de enviar.

---

## 🚀 Cómo usar

Es un sitio **estático 100% frontend**. No requiere backend ni servidor especial:

1. Abre `index.html` en cualquier navegador → es la **landing principal** (home + conversión)
2. Navega por el menú superior a todas las secciones

Los formularios (reserva de clase y contacto) abren **WhatsApp** con el mensaje precargado para que el usuario lo envíe manualmente.

---

## 📱 Páginas incluidas

| Área | Páginas |
|------|---------|
| **Home / Landing** | `index.html` (landing principal orientada a campañas) |
| **Legal** | `terminos.html`, `privacidad.html` |
| **Cursos** | `cursos/index.html`, `basico.html`, `defensivo.html`, `clinicas.html`, `empresas.html` |
| **Nosotros** | `nosotros/index.html` |
| **Contacto** | `contacto/index.html` |
| **Blog** | `blog/index.html` + 3 artículos |
| **Galería** | `galeria/index.html` |
| **Alumno** | `alumno/` (login, dashboard, materiales, certificados, agenda) |

---

## ⚡ Para subir a GitHub

```bash
git init
git add .
git commit -m "MRT School - Web multi-pantalla completa"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git
git push -u origin main
```

Sustituye `TU-USUARIO` y `TU-REPOSITORIO` por tus datos de GitHub.

---

## 📅 Demo

Proyecto preparado para presentación. Sitio estático, listo para desplegar en GitHub Pages, Netlify, Vercel o cualquier hosting estático.

**MRT School — Aprende a rodar con control, técnica y seguridad en Cancún.**

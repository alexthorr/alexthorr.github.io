# Publicación del sitio Bioquímica FM en `https://alexthorr.github.io/`

## 1. Botones de WhatsApp ya configurados en `config.js`
Ya quedaron activos tu número y tu Comunidad de WhatsApp:

- **WhatsApp inscripciones y dudas:** `https://wa.me/528715834513` (con mensajes prellenados por botón).
- **Comunidad gratuita de WhatsApp:** `https://chat.whatsapp.com/Lwe2mREF8SSLphsebGJ4B6`.

Si más adelante necesitas cambiar el número, el enlace de la comunidad o las fechas para una segunda edición, solo edita `config.js` y el texto de fechas en `bioquimica-estructural/index.html`.

---

## 2. Subir el sitio a GitHub Pages (`https://alexthorr.github.io/`)

Sube el **contenido** de esta carpeta (`sitio_github_pages/`) a la raíz de tu repositorio `alexthorr/alexthorr.github.io` en GitHub (en la rama `main`):

- `index.html` → quedará en `https://alexthorr.github.io/` (úsalo como enlace único en TikTok, Instagram, YouTube y LinkedIn).
- `config.js` → configuración central de WhatsApp y datos.
- `assets/` → estilos y renders reales de PyMOL.
- `bioquimica-estructural/index.html` → quedará en `https://alexthorr.github.io/bioquimica-estructural/` (página de venta del Taller Intensivo de 16 h).
- `docking-molecular/index.html` → quedará en `https://alexthorr.github.io/docking-molecular/` (lista de espera del Curso de Docking).
- `recursos/index.html` y `recursos/hiv1-pr/index.html` → quedarán en `https://alexthorr.github.io/recursos/` y `https://alexthorr.github.io/recursos/hiv1-pr/`.

### Opción rápida desde GitHub Web (sin consola)
1. Entra a `https://github.com/alexthorr/alexthorr.github.io`.
2. Haz clic en **Add file → Upload files** (o usa GitHub Desktop).
3. Arrastra todo lo que está dentro de `sitio_github_pages/` (no la carpeta padre, sino sus archivos/subcarpetas internas).
4. Haz clic en **Commit changes**. En 1–2 minutos quedará publicado en `https://alexthorr.github.io/`.

---

## 3. Cómo agregar futuras fichas de episodios
Para cada nuevo episodio de YouTube:
1. Crea una carpeta dentro de `recursos/` (ej. `recursos/ndm1/`).
2. Copia ahí la `ficha_interactiva_*.html` renombrada como `index.html`.
3. Añade una tarjeta nueva en `recursos/index.html` apuntando a `./ndm1/`.

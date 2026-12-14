# PhD Alejandro Hernández Herrera — Portafolio Computacional (`alexthorr.github.io`)

Sitio web estático bilingüe (**ES / EN**) para **GitHub Pages** con:
- **Visor 3D molecular interactivo (`3Dmol.js`)** cargando los 4 complejos QC-verificados de la polimerasa **NS5-RdRp de DENV-3** con diterpenos líder de *Salvia ballotiflora* (`5I3Q + C2`, `6XD0 + C5`, `6XD1 + C10`, `2J7U + C2`).
- **Caso de estudio BALLOTIFLORA** con tabla cuantitativa interactiva (Top 3 líderes vs. serie completa `C1–C11`) y galería de **5 figuras científicas en español e inglés** con vista ampliada (*lightbox*).
- **Servicios de investigación computacional**, **ruta de cursos aplicados**, **divulgación científica** y **constructor rápido de cotizaciones/solicitudes**.

## Estructura

```text
alexthorr.github.io/
├── index.html          # Página principal bilingüe
├── css/styles.css      # Diseño editorial científico responsive
├── js/
│   ├── data.js         # Datos verificados (BALLOTIFLORA) y textos ES/EN
│   └── app.js          # Lógica del visor 3Dmol.js, tabla, lightbox e idioma
├── assets/
│   ├── img/            # Figuras de publicación optimizadas (WebP, ES/EN)
│   └── pdb/            # 4 complejos proteína-ligando verificados (.pdb)
└── .nojekyll           # Despliegue directo en GitHub Pages
```

## Vista previa local

```bash
python3 -m http.server 8000
# Abre http://localhost:8000 en tu navegador
```

## Publicar o actualizar en GitHub Pages

```bash
git add .
git commit -m "Actualización del portafolio"
git push origin main
```

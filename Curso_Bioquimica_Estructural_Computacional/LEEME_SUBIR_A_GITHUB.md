# Cómo subir la página del Taller a `https://alexthorr.github.io/` sin tocar tu portada actual

Esta carpeta está diseñada para proteger tu sitio actual en `https://alexthorr.github.io/#top`: **no incluye ningún `index.html` ni carpeta `assets/` para la raíz**, por lo que no sobrescribe nada existente.

## Qué debes subir
Sube **únicamente la carpeta `bioquimica-estructural`** (completa, con todo su contenido interno) a la raíz de tu repositorio `alexthorr/alexthorr.github.io` en la rama `main`:

```text
alexthorr.github.io/                  (tu repositorio actual — NO tocar tu index.html)
└── bioquimica-estructural/           <-- ARRASTRA ESTA CARPETA AQUÍ
    ├── index.html                    (página de venta del Taller de 16 h)
    ├── config.js                     (WhatsApp 528715834513 + Comunidad ya activos)
    ├── styles.css                    (estilos propios aislados)
    ├── img/                          (4 renders reales PyMOL 300 dpi)
    └── ficha-ejemplo-hiv1/
        └── index.html                (ficha interactiva gratuita del Episodio 1)
```

## Paso a paso en GitHub Web (1 minuto)
1. Abre tu repositorio: `https://github.com/alexthorr/alexthorr.github.io`
2. Haz clic en **Add file → Upload files** (o haz el commit desde GitHub Desktop / Git).
3. Arrastra la carpeta completa **`bioquimica-estructural`** desde esta ubicación:
   `C:\Users\julia\PROYECTOS_SYNC\02_Cursos_Material\Curso_Bioquimica_Estructural_Computacional`
4. Haz clic en **Commit changes**.

## Enlaces finales que quedarán activos (en 1–2 minutos)
- **Página de venta del taller:** `https://alexthorr.github.io/bioquimica-estructural/`
- **Muestra gratuita (ficha interactiva VIH-1):** `https://alexthorr.github.io/bioquimica-estructural/ficha-ejemplo-hiv1/`
- **Tu portada actual:** `https://alexthorr.github.io/#top` *(queda intacta)*.

> **Tip opcional:** cuando ya esté publicada, puedes agregar un botón o enlace en tu portada actual `https://alexthorr.github.io/` apuntando a `./bioquimica-estructural/`.

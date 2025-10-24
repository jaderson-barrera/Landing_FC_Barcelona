# Landing_FC_Barcelona

Esta carpeta contiene una landing page de ejemplo del FC Barcelona (demo, no oficial) creada con HTML, CSS y JavaScript puro.

Archivos principales:

- `index.html` — estructura de la landing (header, hero, secciones y footer).
- `styles.css` — estilos personalizados, responsive y paleta blaugrana.
- `script.js` — interacciones: toggle del menú móvil, validación de la newsletter y año dinámico.
- `assets/crest.svg` — escudo genérico y estilizado (NO es el escudo oficial).
 - `assets/crest.svg` — escudo genérico y estilizado (NO es el escudo oficial).
 - opcional: `assets/crest.png` — si colocas una imagen con este nombre en `assets/`, el HTML la cargará como escudo (si no existe, se usará el SVG de fallback).

Cómo ver la landing localmente:

1. Abrir `index.html` directamente en el navegador (doble clic).  
2. O servir la carpeta con un servidor local (recomendado):

```powershell
cd C:\Users\ASUS\OneDrive\Escritorio\landing
python -m http.server 8000
# luego abrir http://localhost:8000
```

Notas:

- El escudo en `assets/crest.svg` es una ilustración genérica de ejemplo. No incluye el escudo oficial por temas de derechos.
- Si tienes permiso para usar el escudo oficial, reemplaza `assets/crest.svg` por el archivo oficial (mismo nombre) o cambia la ruta en `index.html`.
	- Si prefieres usar una imagen ráster, guarda tu archivo como `assets/crest.png` (recomendado ~96x96 o 128x128 px) y el HTML la usará automáticamente.

Mejoras posibles (puedo implementarlas si quieres):

- Añadir transiciones (deslizar) al menú móvil y animaciones suaves.
- Reemplazar los avisos de jugador por fichas con fotos (sube las imágenes).
- Conectar el formulario a un servicio real de newsletter (mock o API).



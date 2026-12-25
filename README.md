# Revival of the Beast · Wiki

Sitio estático en español e inglés. Busca objetos, personajes y ubicaciones
por nombre o ID, en la categoría Todos los objetos (incluidos los IDs internos). Las fichas de almas muestran las probabilidades base del
catálogo publicado. Los eventos activos se consultan en el servidor de juego.

## Publicar en GitHub Pages

1. Copia **todo el contenido de esta carpeta**, incluido `.nojekyll`, a la
   raíz del repositorio de la Wiki.
2. En GitHub, abre **Settings → Pages**. En **Source**, selecciona **Deploy
   from a branch**, elige la rama donde subiste los archivos y selecciona
   **/ (root)**.
3. Abre la URL de Pages e intenta buscar una entrada. Las direcciones
   `wiki-es/` y `wiki-en/` abren directamente la categoría de almas.

## Probar en tu equipo

Ejecuta `python3 -m http.server 8000` desde esta carpeta y abre
`http://localhost:8000/`. Puedes abrir también `/en/`.

Los recursos se sirven desde `data/`. El sitio puede vivir en la raíz de
un dominio o en una ruta como `/nombre-del-repo/`.

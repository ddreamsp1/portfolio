# Portfolio · Product Builder

Página estática con una tarjeta por proyecto y una mini preview (captura) de cada app.
Las capturas las genera una GitHub Action con Playwright, así que no gastan cuota de ningún hosting.

## Estructura

```
index.html                      Página (HTML + CSS + JS en un solo archivo)
projects.json                   Lista de proyectos: lo único que hay que editar
previews/<id>.png               Capturas (las genera la Action)
scripts/capture.mjs             Script de capturas con Playwright
.github/workflows/previews.yml  Action: captura y guarda las imágenes
```

## Añadir o editar un proyecto

Edita `projects.json`. Cada proyecto lleva:

| Campo       | Para qué sirve                                                        |
|-------------|-----------------------------------------------------------------------|
| `id`        | Nombre de la captura (`previews/<id>.png`). Sin espacios.             |
| `title`     | Nombre visible.                                                       |
| `summary`   | Una o dos frases.                                                     |
| `url`       | Página de inicio de la app. Si está vacío, sale "Demo próximamente". |
| `repo`      | Enlace al código.                                                     |
| `tags`      | Etiquetas libres.                                                     |
| `builtWith` | Herramientas o modelos de IA usados (se resaltan en naranja).         |
| `status`    | Texto libre. "Publicado" sale en verde; cualquier otro, en ámbar.     |

Al guardar el cambio en `main`, la Action hace las capturas nuevas sola.

## Publicarlo en GitHub Pages (una vez)

1. Crea un repo público (por ejemplo `portfolio`) y sube estos archivos.
2. **Settings → Pages → Build and deployment**: *Deploy from a branch*, rama `main`, carpeta `/ (root)`.
3. **Settings → Actions → General → Workflow permissions**: marca *Read and write permissions* (para que la Action pueda guardar las capturas).
4. **Actions → Actualizar capturas → Run workflow** para generar las primeras capturas.

La web queda en `https://<tu-usuario>.github.io/portfolio/`.

## Cuándo se actualizan las capturas

- Al cambiar `projects.json` en `main`.
- Cada lunes (por si las apps han cambiado).
- A mano, con *Run workflow*.

Si una app no carga, se mantiene la captura anterior.

## Probarlo en local (opcional)

```
npm install
npx playwright install chromium
npm run capture
python3 -m http.server     # y abre http://localhost:8000
```

## Licencia

[MIT](./LICENSE).

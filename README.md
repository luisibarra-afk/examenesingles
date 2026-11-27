# Exámenes de Inglés · CBTis 179

## Inglés I · Segundo Parcial (1° semestre, Ciberseguridad)

- `index.html`: examen de 20 reactivos de opción múltiple, autocalificable.
- `apps-script/Code.gs`: receptor que guarda cada envío en Google Sheets.

Contenidos (propósitos formativos 2–5): imperativos, expresiones de clase, demostrativos, artículos, adjetivos, muebles, verbo *to be* (negativo/interrogativo), preguntas yes/no, adjetivos posesivos, deletreo/correo, profesiones, preguntas *wh-*, orden de palabras, preposiciones de tiempo, la hora y lugares de la comunidad.

Clave balanceada: 5 A, 5 B, 5 C, 5 D. `BDACABDCBACDACBDCADB`

Calificación = aciertos ÷ 2 (escala 0–10, un decimal).

## Conexión con Google Sheets

1. Crear una hoja de cálculo nueva en Google Drive.
2. **Extensiones > Apps Script**. Borrar el contenido y pegar `apps-script/Code.gs`. Guardar.
3. **Implementar > Nueva implementación > Aplicación web**.
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier usuario**
4. Autorizar permisos y copiar la URL que termina en `/exec`.
5. En `index.html`, reemplazar `PEGA_AQUI_LA_URL_DEL_WEB_APP` por esa URL y subir el cambio.

La hoja `INGLES_I_P2` se crea sola con el primer envío.

Columnas: Fecha y hora · Nombre (paterno materno nombres) · Aciertos · Calificación · Minutos · Salidas de pestaña · P1 (clave B) … P20 (clave B) · Observación.

Cada celda P marca `✓ letra` (verde) o `✗ letra` (rojo) con la opción que eligió el alumno. Si la hoja `INGLES_I_P2` ya existía con otro formato, el script la renombra a `INGLES_I_P2_anterior_…` y crea una nueva.

La columna **Observación** marca: envío duplicado, calificación del navegador distinta a la del servidor y tiempo menor a 3 minutos.

Si se modifica `Code.gs` después, usar **Implementar > Administrar implementaciones > Editar > Versión nueva** para conservar la misma URL.

## Publicación (GitHub Pages)

Settings > Pages > Branch `main` / root. URL: `https://luisibarra-afk.github.io/examenesingles/`

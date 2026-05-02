# Cárnicos y Abarrotes La Tradición

Sitio web estático para una empresa local de cárnicos y abarrotes, desarrollado como parte del **Taller práctico de GitHub** (Ingeniería Web). El proyecto demuestra el flujo completo de trabajo con Git y GitHub: repositorio → commits → ramas → pull requests → publicación con GitHub Pages.

> **Demo en línea:** https://munertux.github.io/ing_web_taller/

## Tabla de contenido

1. [Descripción](#descripción)
2. [Estructura del proyecto](#estructura-del-proyecto)
3. [Páginas del sitio](#páginas-del-sitio)
4. [Cómo ejecutar localmente](#cómo-ejecutar-localmente)
5. [Flujo de trabajo con Git](#flujo-de-trabajo-con-git)
6. [Publicación con GitHub Pages](#publicación-con-github-pages)
7. [Comandos Git de referencia](#comandos-git-de-referencia)
8. [Entregables del taller](#entregables-del-taller)

## Descripción

**La Tradición** es un comercio local con presencia desde 1985. Este sitio web cumple tres objetivos:

- Mostrar el catálogo de productos (cárnicos, embutidos y abarrotes).
- Brindar canales de contacto y compra.
- Comunicar la imagen corporativa a través de una galería visual.

El sitio es estático (HTML, CSS y JavaScript puro), no requiere build ni dependencias externas, y está optimizado para GitHub Pages.

## Estructura del proyecto

```
ing_web_taller/
├── index.html          # Página de inicio con presentación y llamados a la acción
├── productos.html      # Catálogo con filtros por categoría
├── contacto.html       # Formulario de contacto e información de la tienda
├── galeria.html        # Galería de imagen corporativa
├── css/
│   └── styles.css      # Hoja de estilos única para todas las páginas
├── js/
│   ├── catalog.js      # Filtro dinámico del catálogo
│   └── contacto.js     # Validación del formulario de contacto
├── img/                # Carpeta para imágenes (placeholders por ahora)
└── README.md           # Documentación del proyecto
```

## Páginas del sitio

| Página           | Archivo          | Funcionalidad principal                                          |
| ---------------- | ---------------- | ---------------------------------------------------------------- |
| Inicio           | `index.html`     | Hero, valores diferenciales y CTA hacia productos / contacto     |
| Catálogo         | `productos.html` | 12 productos con filtros por categoría (res, cerdo, pollo, etc.) |
| Galería          | `galeria.html`   | Cuadrícula responsiva con la imagen corporativa de la tienda     |
| Contacto         | `contacto.html`  | Formulario validado con datos de dirección, horario y teléfonos  |

## Cómo ejecutar localmente

El proyecto no tiene proceso de build. Basta con abrir `index.html` en un navegador, o servirlo con cualquier servidor estático:

```bash
# Opción 1: abrirlo directamente
xdg-open index.html

# Opción 2: servidor estático con Python
python3 -m http.server 8000
# luego visita http://localhost:8000
```

## Flujo de trabajo con Git

Durante el taller se siguió el flujo profesional propuesto en la guía:

1. **Configurar identidad** (una sola vez):

    ```bash
    git config --global user.name "Tu Nombre"
    git config --global user.email "tu@email.com"
    ```

2. **Clonar el repositorio**:

    ```bash
    git clone https://github.com/munertux/ing_web_taller.git
    cd ing_web_taller
    ```

3. **Crear una rama por feature** (ejemplos del taller):

    | Equipo | Branch              | Sección              |
    | ------ | ------------------- | -------------------- |
    | A      | `feature/catalogo`  | Catálogo de productos |
    | B      | `feature/contacto`  | Página de contacto    |
    | C      | `feature/galeria`   | Galería de imagen     |

    ```bash
    git checkout -b feature/catalogo
    ```

4. **Registrar cambios y subirlos**:

    ```bash
    git add .
    git commit -m "Agrega sección catálogo de productos"
    git push origin feature/catalogo
    ```

5. **Abrir un Pull Request** desde GitHub, asignar revisores y, tras la revisión, hacer *merge* a `main`.

## Publicación con GitHub Pages

1. Entrar al repositorio en GitHub → pestaña **Settings**.
2. En el menú lateral elegir **Pages**.
3. En *Source* seleccionar la rama `main` y la carpeta `/root`.
4. Guardar y esperar ~1 minuto a que GitHub genere la URL pública.
5. Cada `git push` a `main` actualiza el sitio automáticamente.

URL resultante: `https://<usuario>.github.io/ing_web_taller`.

## Comandos Git de referencia

| Comando                       | Qué hace                                              |
| ----------------------------- | ----------------------------------------------------- |
| `git clone <url>`             | Descarga el repositorio remoto                        |
| `git status`                  | Muestra archivos con cambios pendientes               |
| `git add .`                   | Agrega los cambios al *staging*                       |
| `git commit -m "mensaje"`     | Guarda los cambios con un mensaje descriptivo         |
| `git push origin main`        | Sube los commits al remoto                            |
| `git pull`                    | Descarga y fusiona los últimos cambios                |
| `git checkout -b nombre`      | Crea y cambia a una nueva rama                        |
| `git branch`                  | Lista las ramas del repositorio                       |
| `git merge nombre`            | Fusiona una rama en la actual                         |
| `git log --oneline`           | Historial de commits en formato corto                 |

## Entregables del taller

- [x] Repositorio con la estructura del proyecto y los archivos del sitio.
- [x] Documentación del proyecto en este `README.md`.
- [x] Sitio listo para publicarse con GitHub Pages.
- [x] Enlace al repositorio compartido con el facilitador.

---

Proyecto desarrollado para la asignatura **Ingeniería Web** — Taller práctico de GitHub.

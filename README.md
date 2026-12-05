# Sistema de Rescate y Adopción Animal

Proyecto académico de Desarrollo de Sistemas Informáticos. Incluye un Design System (UI Kit) para mantener una interfaz coherente, accesible y adaptable.

## Archivos principales

- `index.html`: página de inicio y demostración visual de los componentes.
- `reportar.html`: formulario para registrar un reporte de rescate.
- `rescates.html`: página de consulta de reportes.
- `style.css`: variables, estilos globales y componentes reutilizables.

## Cómo ejecutar

1. Descarga o clona el repositorio.
2. Mantén `index.html`, `reportar.html`, `rescates.html` y `style.css` en la misma carpeta.
3. Abre `index.html` en un navegador moderno.
4. Usa la navegación superior para entrar al formulario o al listado.

No se requiere instalar dependencias para visualizar las páginas estáticas.

## Design System

### Paleta corporativa

| Variable | Color | Uso |
| --- | --- | --- |
| `--color-primary` | `#176B57` | Identidad principal y acciones prioritarias |
| `--color-secondary` | `#64748B` | Acciones secundarias |
| `--color-success` | `#198754` | Confirmaciones y estados positivos |
| `--color-error` | `#DC3545` | Errores y acciones de peligro |
| `--color-warning` | `#FFC107` | Advertencias y prioridad media |
| `--color-background` | `#F3F7F5` | Fondo general |

Las variables se declaran en `:root`, por lo que pueden cambiarse en un solo lugar para actualizar la apariencia global.

### Botones

```html
<button class="btn btn-primary" type="button">Guardar</button>
<button class="btn btn-secondary" type="button">Cancelar</button>
<button class="btn btn-danger" type="button">Eliminar</button>
```

Los botones tienen estados `:hover`, `:active` y un indicador visible de teclado mediante `:focus-visible`.

### Formularios

```html
<div class="form-group">
    <label for="animal">Nombre del animal</label>
    <input id="animal" name="animal" type="text" placeholder="Nombre">
</div>

<div class="form-group">
    <label for="especie">Especie</label>
    <select id="especie" name="especie">
        <option value="">Seleccione</option>
        <option value="perro">Perro</option>
        <option value="gato">Gato</option>
    </select>
</div>
```

Los campos incluyen bordes, padding, estados `:hover` y `:focus`, y etiquetas asociadas mediante `for` e `id`.

### Tarjetas

```html
<div class="card-container">
    <article class="card">
        <h3>Animal rescatado</h3>
        <p>Información del caso.</p>
    </article>
</div>
```

La clase `.card-container` distribuye las tarjetas en una cuadrícula adaptable. Cada `.card` utiliza fondo blanco, bordes redondeados y sombra.

### Badges y alertas

```html
<span class="badge badge-high">Prioridad alta</span>
<span class="badge badge-medium">Prioridad media</span>
<span class="badge badge-low">Prioridad baja</span>
<span class="badge badge-status">En seguimiento</span>

<div class="alert alert-success" role="status">
    Registro completado.
</div>
```

También están disponibles `.alert-error` y `.alert-warning`.

## Accesibilidad y diseño adaptable

- Se aplica `box-sizing: border-box` globalmente.
- Los controles mantienen etiquetas y foco visible.
- Los colores y estados se expresan también mediante texto, no solo por color.
- Las tablas disponen de contenedor con desplazamiento horizontal cuando es necesario.
- Las cuadrículas y navegación se adaptan a pantallas pequeñas.
- Se respeta la preferencia del sistema para reducir movimiento.

## Git y GitHub

Flujo de trabajo previsto para la actividad:

```bash
git switch develop
git pull origin develop
git switch -c feature/ui-kit

git add index.html style.css README.md
git commit -m "feat(ui-kit): mejora estilos y documenta componentes"

git push -u origin feature/ui-kit
```

Después de revisar los cambios y publicarlos, fusiona la rama `feature/ui-kit` hacia `develop` mediante un Pull Request en GitHub o con el procedimiento acordado por el equipo.

> La publicación remota y la fusión deben realizarse con acceso autorizado al repositorio.

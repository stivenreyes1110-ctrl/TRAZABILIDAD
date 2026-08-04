# Contexto de interfaz frontend — Mesa de Ayuda

## Objetivo

Este documento describe únicamente la estructura y las convenciones visuales del frontend de la Mesa de Ayuda. Debe utilizarse como contexto para integrar módulos nuevos o adaptar interfaces existentes manteniendo el mismo diseño inspirado en Magic UI.

No modificar contratos de API, reglas de negocio ni estructura del backend al aplicar estas pautas.

## Tecnologías

- React.
- Vite.
- Tailwind CSS.
- CSS compartido para efectos inspirados en Magic UI.
- `lucide-react` y `react-icons` para iconografía.
- Recharts para gráficas del módulo de Indicadores.

El frontend está ubicado en:

```text
fd mesa de ayuda/
└── src/
    ├── components/
    ├── modulos/
    ├── index.css
    ├── App.jsx
    └── slider.jsx
```

## Estructura de los módulos

Cada módulo conserva un componente principal y una única carpeta `componentes`. No se crean carpetas individuales por componente.

```text
src/modulos/
├── solicitudSoporte/
│   ├── SolicitudSoporte.jsx
│   └── componentes/
│       ├── EncabezadoSolicitud.jsx
│       ├── TarjetasSolicitud.jsx
│       ├── TablaSolicitud.jsx
│       └── ModalSolicitud.jsx
├── gestionTickets/
│   ├── GestionTickets.jsx
│   └── componentes/
├── administracionTickets/
│   ├── AdministracionTickets.jsx
│   └── componentes/
├── inventario/
│   ├── Inventario.jsx
│   └── componentes/
│       ├── EncabezadoInventario.jsx
│       ├── TarjetasInventario.jsx
│       ├── TablaInventario.jsx
│       ├── ModalActivo.jsx
│       └── ModalHojaVidaEquipo.jsx
├── mantenimientos/
│   ├── Mantenimientos.jsx
│   └── componentes/
├── cronograma/
│   └── CronogramaInventarios.jsx
├── indicadores/
│   └── Indicadores.jsx
└── responsabilidades/
    ├── ResponsabilidadesArea.jsx
    └── componentes/
```

El componente principal organiza estado, composición y comunicación entre componentes. Los componentes visuales deben dividirse por responsabilidad: encabezado, tarjetas, tabla, modal, calendario o gráfica.

## Fuente visual de referencia

Los módulos de referencia principales son:

1. `solicitudSoporte`
2. `gestionTickets`
3. `inventario`

Para una integración nueva se recomienda tomar:

- Encabezado: `EncabezadoSolicitud.jsx` o `EncabezadoInventario.jsx`.
- Tarjetas: `TarjetasSolicitud.jsx`, `TarjetasInventario.jsx` o `TarjetasMantenimientos.jsx`.
- Tabla: `TablaSolicitud.jsx` o `TablaInventario.jsx`.
- Modal: `ModalSolicitud.jsx` o `ModalActivo.jsx`.

## Clases Magic UI compartidas

Las clases están definidas en `src/index.css`.

### `support-hero`

Se utiliza en encabezados principales. Proporciona fondo degradado, profundidad y decoración.

```jsx
<header className="support-hero relative overflow-hidden rounded-[28px] border border-blue-100 p-6 shadow-sm">
  <div className="support-orb support-orb-one" />
  <div className="support-orb support-orb-two" />
  <div className="relative z-10">
    {/* Contenido */}
  </div>
</header>
```

Reglas:

- El contenido siempre debe tener `relative z-10`.
- Los orbes son decorativos y no deben recibir eventos.
- Usar títulos en `text-[#0b2756]`.
- El texto secundario usa `text-slate-500`.

### `support-magic-card`

Es la tarjeta estándar de indicadores. Incluye elevación, brillo decorativo y animación al pasar el cursor.

```jsx
<article className="support-magic-card group">
  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-600" />
  <div className="flex items-start justify-between gap-4">
    <div>
      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
        Indicador
      </p>
      <p className="mt-3 text-4xl font-black tracking-tight text-[#0b2756]">
        {total}
      </p>
      <p className="mt-2 text-xs text-slate-400">Descripción</p>
    </div>
    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 transition duration-300 group-hover:scale-110 group-hover:-rotate-3">
      <Icono size={22} />
    </div>
  </div>
</article>
```

Paleta recomendada:

| Uso | Degradado superior | Ícono |
|---|---|---|
| Total/general | `from-blue-500 to-indigo-600` | `bg-blue-50 text-blue-700` |
| Pendiente | `from-amber-500 to-orange-600` | `bg-amber-50 text-amber-700` |
| En proceso | `from-cyan-500 to-blue-600` | `bg-cyan-50 text-cyan-700` |
| Completado | `from-emerald-500 to-teal-600` | `bg-emerald-50 text-emerald-700` |
| Agrupación especial | `from-violet-500 to-indigo-600` | `bg-violet-50 text-violet-700` |

### `support-animated-table`

Debe agregarse al contenedor exterior de las tablas. Anima filas y botones de acción.

```jsx
<section className="support-animated-table overflow-hidden rounded-[24px] border border-blue-100 bg-white shadow-sm">
  <header className="border-b border-blue-100 bg-gradient-to-r from-white to-blue-50/60 px-4 py-4 lg:px-5">
    {/* Buscador, filtros y paginación */}
  </header>

  <div className="max-h-[58vh] overflow-auto">
    <table className="w-full min-w-[1100px] table-fixed text-left text-xs">
      <thead className="sticky top-0 z-20 border-b border-blue-100 bg-[#f6faff] text-[10px] font-bold uppercase tracking-wider text-slate-500">
        {/* Columnas */}
      </thead>
      <tbody className="divide-y divide-slate-100">
        {/* Filas */}
      </tbody>
    </table>
  </div>
</section>
```

Comportamiento incluido:

- Elevación suave de filas.
- Fondo azul tenue en `hover`.
- Indicador lateral azul.
- Elevación y escala de botones de acción.
- Encabezado fijo durante el desplazamiento.

### `support-primary-button`

Botón principal para crear o guardar.

```jsx
<button type="button" className="support-primary-button group">
  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 transition group-hover:rotate-90">
    <Plus />
  </span>
  <span className="text-sm font-bold">Nuevo registro</span>
</button>
```

### `support-modal` y `support-modal-header`

Patrón de modal:

```jsx
<div className="fixed inset-0 z-50 flex items-center justify-center bg-[#061c3d]/65 p-4 backdrop-blur-md">
  <section className="support-modal w-full max-w-3xl overflow-hidden rounded-[28px] border border-white/70 bg-white shadow-2xl">
    <header className="support-modal-header flex items-center justify-between px-6 py-5 text-white">
      {/* Título y cierre */}
    </header>
    <div className="bg-[#f8fbff] p-6">
      {/* Formulario */}
    </div>
  </section>
</div>
```

## Tipografía

La fuente normal del sistema es:

```css
--font-din: 'Segoe UI', Arial, sans-serif;
```

La negrilla se reserva para jerarquía:

- `font-black`: títulos principales, cifras y estados importantes.
- `font-bold`: subtítulos, etiquetas cortas y acciones.
- `font-semibold`: información secundaria que necesita énfasis.
- Peso normal: descripciones, contenido de celdas y texto general.

No aplicar `font-bold` al contenedor completo del módulo.

## Paginación

La paginación debe estar dentro del encabezado de la tabla, alineada a la derecha del buscador o filtros.

```jsx
<div className="flex shrink-0 items-center overflow-hidden rounded-xl border border-blue-100 bg-white shadow-sm">
  <button className="flex h-9 w-9 items-center justify-center text-blue-700 hover:bg-blue-50 disabled:opacity-30">
    <HiOutlineChevronLeft />
  </button>
  <span className="border-x border-blue-100 px-3 text-xs font-semibold text-slate-600">
    {pagina} / {totalPaginas}
  </span>
  <button className="flex h-9 w-9 items-center justify-center text-blue-700 hover:bg-blue-50 disabled:opacity-30">
    <HiOutlineChevronRight />
  </button>
</div>
```

No colocar la paginación como un bloque separado debajo de la tabla.

## Estados visuales

- Cargando: tarjeta blanca con borde azul tenue y texto centrado.
- Vacío: ícono grande en azul claro, título y explicación breve.
- Error: `border-red-200 bg-red-50 text-red-700`.
- Deshabilitado: `disabled:opacity-30` o `disabled:opacity-50`.
- Foco: `focus:border-blue-400 focus:ring-4 focus:ring-blue-100`.

## Cronogramas

Los calendarios usan:

- Resumen superior en tarjetas Magic UI.
- Contenedor `rounded-[24px]`.
- Cuadrícula con divisiones `gap-px bg-blue-100 p-px`.
- Día con `hover:bg-blue-50/40 hover:shadow-lg`.
- Evento con elevación:

```text
transition duration-300
hover:-translate-y-0.5
hover:border-blue-300
hover:bg-white
hover:shadow-md
```

## Gráficas

Las gráficas de Indicadores deben permanecer dentro de superficies blancas con:

```text
rounded-3xl border border-blue-100 bg-white p-6 shadow-sm
```

Usar la misma paleta de las tarjetas para barras, sectores y leyendas.

## Reglas para un agente integrador

1. Inspeccionar primero un módulo de referencia.
2. Mantener la carpeta `componentes` plana.
3. Reutilizar las clases `support-*` antes de crear CSS nuevo.
4. Conservar eventos, propiedades y lógica de datos existentes.
5. No cambiar endpoints durante un trabajo exclusivamente visual.
6. Usar colores por significado, no de forma aleatoria.
7. Mantener diseños responsivos con `grid`, `flex`, puntos `md` y `xl`.
8. Evitar negrilla generalizada.
9. Integrar paginación y filtros en el encabezado de la tabla.
10. Ejecutar `npm run build` después de los cambios.

## Criterios de aceptación visual

- El módulo entra con animación suave.
- El encabezado utiliza `support-hero` cuando corresponde.
- Las tarjetas tienen degradado superior e ícono animado.
- Las tablas usan `support-animated-table`.
- La paginación está integrada.
- Las acciones tienen respuesta visual.
- Las cifras y estados son legibles sin saturar la tipografía.
- El resultado es consistente con Solicitudes, Gestión e Inventario.


# Contexto de arquitectura backend — Mesa de Ayuda

## Objetivo

Este documento describe la estructura actual del backend de la Mesa de Ayuda y las convenciones que debe seguir un agente al integrar o reestructurar endpoints.

El backend utiliza Node.js, Express, CORS, SQL Server mediante `mssql`, JWT y archivos estáticos mediante `path`.

## Ubicación y estructura general

```text
bk mesa de ayuda/
├── config/
│   └── db.js
├── database/
├── endpoint/
├── middleware/
│   └── validar.token.js
├── modulos/
├── uploads/
├── index.js
├── package.json
└── .env
```

Existen dos tipos de organización:

1. Módulos funcionales de negocio dentro de `modulos`.
2. Endpoints compartidos o heredados dentro de `endpoint`.

Las antiguas carpetas globales `rutas`, `controlador` y `servicios` fueron eliminadas. No deben recrearse.

## Módulos de negocio

```text
modulos/
├── solicitudSoporte/
├── gestionTickets/
├── administracionTickets/
├── inventario/
├── mantenimientos/
├── cronograma/
└── responsabilidades/
```

Cada acción del módulo debe tener su propia carpeta.

Ejemplo de Inventario:

```text
modulos/inventario/
├── consulta/
│   ├── consulta.ruta.js
│   ├── consulta.controlador.js
│   └── consulta.servicio.js
├── conteo/
│   ├── conteo.ruta.js
│   ├── conteo.controlador.js
│   └── conteo.servicio.js
├── insertar/
│   ├── insertar.ruta.js
│   ├── insertar.controlador.js
│   └── insertar.servicio.js
├── actualizar/
│   ├── actualizar.ruta.js
│   ├── actualizar.controlador.js
│   └── actualizar.servicio.js
├── eliminar/
│   ├── eliminar.ruta.js
│   ├── eliminar.controlador.js
│   └── eliminar.servicio.js
└── inventario.rutas.js
```

Cuando el módulo necesita código compartido puede usar:

```text
compartido/
middlewares/
utilidades/
validaciones/
```

No colocar rutas, controladores o servicios de un módulo dentro de carpetas globales.

## Carpeta `endpoint`

Los endpoints transversales se agrupan por responsabilidad:

```text
endpoint/
├── areas/
│   ├── areas.ruta.js
│   ├── areas.controlador.js
│   └── areas.servicio.js
├── conteos/
│   ├── conteos.ruta.js
│   ├── conteos.controlador.js
│   └── conteos.servicio.js
├── incidentes/
├── login/
├── mesas/
├── sedes/
└── usuarios/
```

Cada carpeta mantiene juntos ruta, controlador y servicio para reducir desplazamientos durante el mantenimiento.

Si una responsabilidad crece y contiene varias operaciones complejas, debe dividirse en subcarpetas por acción siguiendo el patrón de los módulos.

## Responsabilidad de cada capa

### Ruta

- Declara método HTTP y URL.
- Aplica `validarToken` cuando el endpoint no es público.
- Invoca un controlador.
- No contiene consultas SQL.
- No contiene reglas de negocio.

```js
const { Router } = require('express');
const validarToken = require('../../../middleware/validar.token');
const controlador = require('./consulta.controlador');

const rutas = Router();
rutas.use(validarToken);
rutas.get('/datos', controlador.consultar);

module.exports = rutas;
```

### Controlador

- Lee parámetros, query, body y usuario autenticado.
- Valida campos obligatorios.
- Construye el contexto de seguridad.
- Invoca el servicio.
- Define el código HTTP y el formato de respuesta.

```js
const servicio = require('./consulta.servicio');

const consultar = async (req, res) => {
  try {
    const idMesa = Number(req.usuario.idMesa);
    const datos = await servicio.consultar({
      idMesa,
      pagina: Number(req.query.pagina) || 1
    });
    return res.json(datos);
  } catch (error) {
    return res.status(500).json({
      mensaje: 'Error al consultar los datos'
    });
  }
};

module.exports = { consultar };
```

### Servicio

- Accede a SQL Server.
- Recibe datos ya normalizados.
- Aplica filtros de seguridad en las consultas.
- Retorna datos; no usa `req` ni `res` en código nuevo.

```js
const sql = require('mssql');
const { conexion } = require('../../../config/db');

const consultar = async ({ idMesa }) => {
  const pool = await conexion();
  const resultado = await pool.request()
    .input('IDMESA', sql.Int, idMesa)
    .query(`
      SELECT *
      FROM TABLA
      WHERE IDMESA = @IDMESA
    `);

  return resultado.recordset;
};

module.exports = { consultar };
```

## Registro de rutas

`index.js` es el punto central. Actualmente monta:

```text
/api                         usuarios, mesas, áreas, incidentes, sedes, conteos y login
/api/solicitudes-soporte     Solicitudes
/api/gestion-tickets         Gestión
/api/administracion-tickets  Administración
/api/inventario              Inventario
/api/mantenimientos          Mantenimientos
/api/conteos                 Conteos de mantenimientos
/api/cronograma              Cronograma
/api/responsabilidades       Responsabilidades
/uploads                     Archivos estáticos
```

Al crear un módulo:

1. Crear su agregador `<modulo>.rutas.js`.
2. Importar las rutas de cada acción.
3. Registrar una sola vez el agregador en `index.js`.

## Seguridad por mesa

La mesa activa debe obtenerse siempre del token:

```js
const idMesa = Number(req.usuario.idMesa);
```

No confiar en:

- `req.body.IDMESA`
- `req.query.mesa`
- `req.params.mesa`

Si una ruta antigua conserva el parámetro por compatibilidad, el controlador debe reemplazarlo o compararlo con el valor del token.

Toda consulta relacionada con datos de una mesa debe incluir:

```sql
WHERE IDMESA = @IDMESA
```

Cuando la tabla no tiene `IDMESA`, se debe validar mediante una relación segura:

```sql
FROM MANTENIMIENTOSMESA mantenimiento
INNER JOIN INVENTARIOSMESA activo
  ON activo.ID = mantenimiento.IDACTIVO
WHERE activo.IDMESA = @IDMESA
```

La misma condición se aplica a:

- Consultas.
- Conteos.
- Inserciones.
- Actualizaciones.
- Cambios de estado.
- Eliminaciones.
- Cronogramas.
- Resúmenes.

## Inserciones seguras

No aceptar una mesa enviada por el cliente. En operaciones relacionadas con otra entidad se debe comprobar pertenencia.

```sql
INSERT INTO TABLA (...)
SELECT ...
WHERE EXISTS (
  SELECT 1
  FROM INVENTARIOSMESA
  WHERE ID = @IDACTIVO
    AND IDMESA = @IDMESA
)
```

## Actualizaciones y eliminaciones seguras

Una actualización o eliminación debe incluir el alcance por mesa.

```sql
UPDATE TICKETSMESA
SET ESTADO = @ESTADO
WHERE ID = @ID
  AND IDMESA = @IDMESA;
```

Si la entidad depende de un activo:

```sql
DELETE mantenimiento
FROM MANTENIMIENTOSMESA mantenimiento
INNER JOIN INVENTARIOSMESA activo
  ON activo.ID = mantenimiento.IDACTIVO
WHERE mantenimiento.ID = @ID
  AND activo.IDMESA = @IDMESA;
```

## Paginación y conteos

La consulta paginada y su contador deben usar exactamente los mismos filtros.

Respuesta recomendada:

```json
{
  "datos": [],
  "total": 0,
  "pagina": 1,
  "limite": 10,
  "totalPaginas": 1
}
```

Los indicadores globales no deben calcularse sobre la página visible. Deben tener una consulta SQL de resumen filtrada por `IDMESA`.

## Convenciones SQL

- Usar consultas parametrizadas mediante `.input`.
- Usar `sql.Int`, `sql.VarChar`, `sql.DateTime` y tipos explícitos.
- No concatenar valores del usuario en SQL.
- Utilizar alias descriptivos.
- Retornar `recordset`, `recordsets` o `rowsAffected` según corresponda.
- Aplicar `LTRIM`, `RTRIM` y `UPPER` cuando los estados históricos puedan contener diferencias de formato.

## Respuestas HTTP

- `200`: consulta o actualización correcta.
- `201`: creación correcta.
- `400`: validación o relación inválida.
- `401`: autenticación inválida.
- `403`: intento de acceder a otra mesa.
- `404`: registro inexistente dentro de la mesa.
- `500`: error interno sin exponer detalles sensibles.

Formato sugerido:

```json
{
  "ok": false,
  "mensaje": "Descripción clara del error"
}
```

## Reglas para un agente integrador

1. No recrear `rutas`, `controlador` ni `servicios` en la raíz.
2. Crear una carpeta por acción dentro del módulo.
3. Mantener juntos ruta, controlador y servicio.
4. Obtener `idMesa` desde `req.usuario`.
5. Aplicar el filtro de mesa también en conteos y mutaciones.
6. No cambiar URLs públicas sin actualizar todos sus consumidores.
7. Mantener middleware JWT en endpoints privados.
8. Evitar que el servicio dependa de objetos Express.
9. Conservar cambios ajenos presentes en el repositorio.
10. Validar sintaxis con `node --check`.
11. Verificar imports cargando los agregadores de rutas.
12. Reiniciar el proceso backend después de cambios estructurales.

## Lista de comprobación

- [ ] La acción tiene carpeta propia.
- [ ] La carpeta contiene ruta, controlador y servicio.
- [ ] La ruta usa autenticación cuando corresponde.
- [ ] El controlador obtiene la mesa del token.
- [ ] El servicio utiliza consultas parametrizadas.
- [ ] Consultas y conteos filtran por la misma mesa.
- [ ] Actualizaciones y eliminaciones no afectan otras mesas.
- [ ] El agregador del módulo importa la nueva ruta.
- [ ] `index.js` monta el agregador correcto.
- [ ] No existen imports hacia carpetas eliminadas.
- [ ] Todos los archivos pasan `node --check`.


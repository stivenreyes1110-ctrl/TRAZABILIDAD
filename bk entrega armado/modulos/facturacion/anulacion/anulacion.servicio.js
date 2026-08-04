const sql = require('mssql');
const { conexion } = require('../../../config/db');

const anular = async ({ radicados, observaciones, estado }) => {
    const pool = await conexion();
    const request = pool.request();

    request.input('estado', sql.VarChar, estado);
    request.input('observaciones', sql.VarChar, observaciones);

    radicados.forEach((radicado, index) => {
        request.input(`radicado${index}`, sql.VarChar, radicado);
    });

    const parametros = radicados
        .map((_, index) => `@radicado${index}`)
        .join(',');

    const consulta = `
            UPDATE ENTREGAFACTURA
            SET
                ESTADO = @estado,
                OBSERVACIONES = @observaciones,
                FECHA_ANULACION = GETDATE()
            WHERE SFANUMFAC IN (${parametros})
            AND FECHA_ANULACION IS NULL
            AND FECHA_ENVIO IS NOT NULL;
        `;

    return request.query(consulta);
};

module.exports = { anular };

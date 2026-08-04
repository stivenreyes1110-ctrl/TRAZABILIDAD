const sql = require('mssql');
const { conexion } = require('../../../config/db');

const entregar = async ({ numra, radicado }) => {
    numra = numra
        .split(',')
        .map(x => `'${x.trim()}'`)
        .join(',');
    console.log('numra recibida en backend:', numra);
    const pool = await conexion();

    const fecha = new Date()
    fecha.toLocaleString();
    console.log('fecha local:', fecha.toLocaleString());
    await pool.request()
        .input('numra', sql.VarChar, numra)
        .input('fecha', sql.DateTime, fecha)
        .input('radicado', sql.VarChar, radicado)
        .query(`
INSERT INTO dbo.ENTREGAFACTURA 
    (SLNFACTUR_OID, SFANUMFAC, ESTADO, FECHA_ENVIO, RADICADO)
SELECT 
    S.OID,
    S.SFANUMFAC,
    'ENVIADO',
    @fecha,
    @radicado
FROM dbo.SLNFACTUR S
WHERE S.SFANUMFAC IN (${numra})
AND NOT EXISTS (
    SELECT 1
    FROM dbo.ENTREGAFACTURA E
    WHERE E.SFANUMFAC = S.SFANUMFAC
);
        `)
    console.log(sql.query);
};

module.exports = { entregar };

const sql = require('mssql');
const { conexion } = require('../../../config/db');

const logs = (page, limit, inputRadicado, inputFactura, inputDia, vista, cambioQuery, numIngreso, conteo, numPaquete, inputModalRadicado) => {
    console.log('inputFactura recibida:', JSON.stringify(inputFactura));
    console.log('inputDia recibida:', JSON.stringify(inputDia));
    console.log('page recibido: ', JSON.stringify(page))
    console.log('limite recibido: ', JSON.stringify(limit))
    console.log('Radicado recibido: ', JSON.stringify(inputRadicado))
    console.log('vista: ', JSON.stringify(vista));
    console.log('cambioQuery', JSON.stringify(cambioQuery));
    console.log('numIngreso', JSON.stringify(numIngreso));
    console.log('conteo', JSON.stringify(conteo))
    console.log('numPaquete', JSON.stringify(numPaquete))
    console.log('inputModalRadicado', JSON.stringify(inputModalRadicado))
};

const consultar = async ({
    page, limit, inputFactura, inputDia, estadoRips, inputRadicado, vista, cambioQuery,
    numIngreso, conteo, numPaquete: paqueteRecibido, inputModalRadicado
}) => {
    const offset = (page - 1) * limit;
    let numPaquete = paqueteRecibido;
    let query;
    let count;
    const pool = await conexion();
    const request = pool.request();

    logs(page, limit, inputRadicado, inputFactura, inputDia, vista, cambioQuery, numIngreso, conteo, numPaquete, inputModalRadicado);
    if (cambioQuery === "2") {
        query = ''
        query = `
            SELECT 
				ENTREGAFACTURA.ESTADO,
                ENTREGAFACTURA.FECHA_ENVIO,
                ENTREGAFACTURA.RADICADO AS RADICADOO,
				 ENTREGAFACTURA.FECHA_ANULACION AS LAANULACION,
                ENTREGAFACTURA.OBSERVACIONES AS OBSERVA,
                SLNFACTUR.SFANUMFAC AS FACTURA,
                SLNFACTUR.SFATOTFAC AS VALOR_TOTAL,
                SLNFACTUR.SFAVALPAC AS VALOR_PACIENTE,
                SFAFECFAC AS FECHA_FACTURA,
                CRNRADFACC.CRFOBSERV AS OBSERVACIONES,
                GENDETCON.GDENOMBRE AS PLAN_BENEFICIOS,
                CRNRADFACD.CRFFECRAD AS FECHA_RADICADO,
                CRNRADFACD.CRFRADENT AS RADICADO,
                CASE 
                    WHEN CRNRADFACC.CRFESTADO IS NULL THEN 'NO_REGISTRADO'
                    WHEN CRNRADFACC.CRFESTADO = 0 THEN 'REGISTRADO'
                    WHEN CRNRADFACC.CRFESTADO = 1 THEN 'CONFIRMADO'
                    WHEN CRNRADFACC.CRFESTADO = 2 THEN 'RADICADO ENTIDAD'
                    WHEN CRNRADFACC.CRFESTADO = 3 THEN 'ANULADO'
                    WHEN CRNRADFACC.CRFESTADO = -1 THEN 'NO_REGISTRADO'
                END AS ESTADO_RADICADO,
				CASE GERESTADO
					WHEN 0 THEN 'REGISTRADO'
					WHEN 1 THEN 'VALIDO'
					WHEN 2 THEN 'RECHAZADO'
					WHEN 3 THEN 'INVALIDO'
					WHEN 4 THEN 'DEROGADO'
				END AS ESTADO_RIPS, 
				GENRIPSMS.GEROBSERV AS OBSERVACION
            FROM  ENTREGAFACTURA
            INNER JOIN SLNFACTUR ON ENTREGAFACTURA.SLNFACTUR_OID = SLNFACTUR.OID
            LEFT JOIN CRNRADFACD ON CRNRADFACD.SLNFACTUR = SLNFACTUR.OID
            LEFT JOIN CRNRADFACC ON CRNRADFACD.CRNRADFACC = CRNRADFACC.OID
            INNER JOIN GENDETCON ON SLNFACTUR.GENDETCON = GENDETCON.OID
			INNER JOIN GENFACELE ON SLNFACTUR.OID = GENFACELE.SLNFACTUR
			INNER JOIN GENRIPSMS ON GENFACELE.OID = GENRIPSMS.GENFACELE
            WHERE SLNFACTUR.SFAFECFAC >= '2013-01-01'
            AND SLNFACTUR.SFAFECFAC <  '2027-01-01' 
        `;
    } else if (cambioQuery === "3") {
        query = ''
        query = `
            SELECT 
            AINCONSEC, 
            SFANUMFAC AS 'FACTURA', CASE SFADOCANU
            WHEN 0 THEN 'ACTIVA'
            WHEN 1 THEN 'ANULADA'
            END AS 'FACTURA_ACTIVA'
            FROM ADNINGRESO
            INNER JOIN SLNFACTUR ON ADNINGRESO.OID = SLNFACTUR.ADNINGRESO
            WHERE AINCONSEC = @numIngreso
            --WHERE SFAFECFAC BETWEEN '2025-10-01' AND '2027-01-01'SFADOCANU = 1  
            --WHERE SFANUMFAC IN ()
            ORDER BY SFAFECFAC DESC`;
        request.input('numIngreso', sql.VarChar, numIngreso.trim())
    }
    else if (cambioQuery === "4") {
        numPaquete = numPaquete
            .split(',')
            .map(x => `'${x.trim()}'`)
            .join(',');

        console.log("numPaquete en backend", numPaquete);
        query = ''
        query = `
SELECT 
    SLNFACTUR.SFANUMFAC AS FACTURA,
    SLNFACTUR.SFATOTFAC AS VALOR_TOTAL,
    SLNFACTUR.SFAVALPAC AS VALOR_PACIENTE,
    SFAFECFAC AS FECHA_FACTURA,
    CRNRADFACC.CRFOBSERV AS OBSERVACIONES,
    GENDETCON.GDENOMBRE AS PLAN_BENEFICIOS,
    CRNRADFACD.CRFFECRAD AS FECHA_RADICADO,
    CRNRADFACD.CRFRADENT AS RADICADO,
    CASE 
        WHEN CRNRADFACC.CRFESTADO IS NULL THEN 'NO_REGISTRADO'
        WHEN CRNRADFACC.CRFESTADO = 0 THEN 'REGISTRADO'
        WHEN CRNRADFACC.CRFESTADO = 1 THEN 'CONFIRMADO'
        WHEN CRNRADFACC.CRFESTADO = 2 THEN 'RADICADO ENTIDAD'
        WHEN CRNRADFACC.CRFESTADO = 3 THEN 'ANULADO'
        WHEN CRNRADFACC.CRFESTADO = -1 THEN 'NO_REGISTRADO'
    END AS ESTADO_RADICADO
FROM SLNFACTUR
LEFT JOIN CRNRADFACD 
    ON CRNRADFACD.SLNFACTUR = SLNFACTUR.OID
LEFT JOIN CRNRADFACC 
    ON CRNRADFACD.CRNRADFACC = CRNRADFACC.OID
INNER JOIN GENDETCON 
    ON SLNFACTUR.GENDETCON = GENDETCON.OID
WHERE SLNFACTUR.SFAFECFAC >= '2025-01-01'
  AND SLNFACTUR.SFAFECFAC < '2027-01-01'
  AND SFATIPDOC != 0
  AND SLNFACTUR.SFANUMFAC IN (${numPaquete})`;
        request.input('numPaquete', sql.VarChar, numPaquete)
    }

    else {
        query = ''
        query = `
SELECT 
    SLNFACTUR.SFANUMFAC AS FACTURA,
    SLNFACTUR.SFATOTFAC AS VALOR_TOTAL,
    SLNFACTUR.SFAVALPAC AS VALOR_PACIENTE,
    SFAFECFAC AS FECHA_FACTURA,
    CRNRADFACC.CRFOBSERV AS OBSERVACIONES,
    GENDETCON.GDENOMBRE AS PLAN_BENEFICIOS,
    CRNRADFACD.CRFFECRAD AS FECHA_RADICADO,
    CRNRADFACD.CRFRADENT AS RADICADO,
    CASE 
        WHEN CRNRADFACC.CRFESTADO IS NULL THEN 'NO_REGISTRADO'
        WHEN CRNRADFACC.CRFESTADO = 0 THEN 'REGISTRADO'
        WHEN CRNRADFACC.CRFESTADO = 1 THEN 'CONFIRMADO'
        WHEN CRNRADFACC.CRFESTADO = 2 THEN 'RADICADO ENTIDAD'
        WHEN CRNRADFACC.CRFESTADO = 3 THEN 'ANULADO'
        WHEN CRNRADFACC.CRFESTADO = -1 THEN 'NO_REGISTRADO'
    END AS ESTADO_RADICADO,
	CASE GERESTADO
	WHEN 0 THEN 'REGISTRADO'
	WHEN 1 THEN 'VALIDO'
	WHEN 2 THEN 'RECHAZADO'
	WHEN 3 THEN 'INVALIDO'
	WHEN 4 THEN 'DEROGADO'
END AS ESTADO_RIPS, 
GENRIPSMS.GEROBSERV AS OBSERVACION_RIPS
FROM SLNFACTUR
LEFT JOIN CRNRADFACD ON CRNRADFACD.SLNFACTUR = SLNFACTUR.OID
LEFT JOIN CRNRADFACC ON CRNRADFACD.CRNRADFACC = CRNRADFACC.OID
INNER JOIN GENDETCON ON SLNFACTUR.GENDETCON = GENDETCON.OID
INNER JOIN GENFACELE ON SLNFACTUR.OID = GENFACELE.SLNFACTUR
INNER JOIN GENRIPSMS ON GENFACELE.OID = GENRIPSMS.GENFACELE
WHERE SLNFACTUR.SFAFECFAC >= '2025-01-01'
  AND SLNFACTUR.SFAFECFAC <  '2027-01-01'
  AND SFATIPDOC != 0`;

    }

    if (conteo === "true") {
        count = `
SELECT COUNT(*) AS TOTAL_REGISTROS
FROM SLNFACTUR
LEFT JOIN CRNRADFACD 
    ON CRNRADFACD.SLNFACTUR = SLNFACTUR.OID
LEFT JOIN CRNRADFACC 
    ON CRNRADFACD.CRNRADFACC = CRNRADFACC.OID
INNER JOIN GENDETCON 
    ON SLNFACTUR.GENDETCON = GENDETCON.OID
WHERE SLNFACTUR.SFAFECFAC >= '2025-01-01'
  AND SLNFACTUR.SFAFECFAC <  '2027-01-01'
  AND CRNRADFACD.CRNRADFACC = @inputRadicado`;

    }

    if (inputFactura && inputFactura.trim() !== '') {
        query += ` AND SLNFACTUR.SFANUMFAC LIKE @inputFactura `;
        request.input('inputFactura', sql.VarChar, `%${inputFactura.trim()}%`);
    }

    if (inputDia && inputDia.trim() !== '') {
        query += ` AND CAST(SLNFACTUR.SFAFECFAC AS DATE) = @inputDia `;
        request.input('inputDia', sql.Date, inputDia.trim());
    }

    if (estadoRips !== undefined && estadoRips !== '') {
        query += ` AND GERESTADO = @estadoRips `;
        request.input('estadoRips', sql.Int, Number(estadoRips));
    }

    if (inputRadicado && inputRadicado.trim() !== '') {
        query += ` AND CRNRADFACD.CRFRADENT  = @inputRadicado `;
        request.input('inputRadicado', inputRadicado);
    }

    if (vista && vista.trim() !== '') {
        query += ` AND CRNRADFACC.CRFESTADO = @vista`;
        request.input('vista', vista);
    }

    // FILTRO POR ESTADO
    /* if (estado && estado.trim() !== '') {
         query += `
             AND CASE 
                 WHEN CRNRADFACC.CRFESTADO IS NULL THEN 'NO_REGISTRADO'
                 WHEN CRNRADFACC.CRFESTADO = 0 THEN 'REGISTRADO'
                 WHEN CRNRADFACC.CRFESTADO = 1 THEN 'CONFIRMADO'
                 WHEN CRNRADFACC.CRFESTADO = 2 THEN 'RADICADO ENTIDAD'
                 WHEN CRNRADFACC.CRFESTADO = 3 THEN 'ANULADO'
                 WHEN CRNRADFACC.CRFESTADO = -1 THEN 'NO_REGISTRADO'
             END = @estado
         `;
         request.input('estado', sql.VarChar, estado.trim());
     }*/

    if (cambioQuery == "3") {

    } else if (cambioQuery === "2") {
        query += `
            ORDER BY FECHA_ENVIO DESC
            OFFSET @offset ROWS
            FETCH NEXT @limit ROWS ONLY
        `;
    } else {

        query += `
            ORDER BY SFAFECFAC DESC
            OFFSET @offset ROWS
            FETCH NEXT @limit ROWS ONLY
        `;

    }

    request.input('offset', sql.Int, offset);
    request.input('limit', sql.Int, limit);

    console.log('QUERY FINAL:', query);
    console.log('PAGE:', page);
    console.log('LIMIT:', limit);
    console.log('OFFSET:', offset);

    const resultadoConsulta = await request.query(query);
    let total = null;
    if (count) {
        const resultadoConteo = await request.query(count);
        console.log('RESULTADO CONSULTA 2:', resultadoConteo);
        total = resultadoConteo.recordset && resultadoConteo.recordset.length > 0
            ? parseInt(resultadoConteo.recordset[0].TOTAL_REGISTROS, 10)
            : 0;
    }

    return {
        page,
        limit,
        totalRegistrosPagina: resultadoConsulta.recordset.length,
        data: resultadoConsulta.recordset,
        total
    };
};

module.exports = { consultar };

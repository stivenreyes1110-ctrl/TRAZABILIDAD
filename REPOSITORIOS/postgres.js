app.get('/api/radicacion', async (req, res) => {
    try {

        const { estado } = req.query;

        app.get('/api/Facturas', async (req, res) => {
            try { //DATOS ENVIADOS DEL FRONTEND //VISTAS FACTURACION RADICACION const { estado } = req.query; //PAGINADO const page = parseInt(req.query.page) || 1; const limit = parseInt(req.query.limit) || 10; const offset = (page - 1) * limit; //FILTROS POR NUMERO Y FECHA const numFactura = req.query.numFactura; const diaEntrega = req.query.diaEntrega; //LOGS INPUTS console.log('numfactura recibida:', JSON.stringify(numFactura)); console.log('diaEntrega recibida:', JSON.stringify(diaEntrega)); //CONSULTA TABLA UX let query = SELECT SLNFACTUR.SFANUMFAC AS FACTURA, SFAFECFAC AS FECHA_FACTURA, CRNRADFACC.CRFOBSERV AS OBSERVACIONES, GENDETCON.GDENOMBRE AS PLAN_BENEFICIOS, CRNRADFACD.CRFFECRAD AS RADICADO, CRNRADFACD.CRNRADFACC AS FECHA_RADICADO, CASE WHEN CRNRADFACC.CRFESTADO IS NULL THEN 'NO_REGISTRADO' WHEN CRNRADFACC.CRFESTADO = 0 THEN 'REGISTRADO' WHEN CRNRADFACC.CRFESTADO = 1 THEN 'CONFIRMADO' WHEN CRNRADFACC.CRFESTADO = 2 THEN 'RADICADO ENTIDAD' WHEN CRNRADFACC.CRFESTADO = 3 THEN 'ANULADO' WHEN CRNRADFACC.CRFESTADO = -1 THEN 'NO_REGISTRADO' END AS ESTADO_RADICADO FROM SLNFACTUR LEFT JOIN CRNRADFACD ON CRNRADFACD.SLNFACTUR = SLNFACTUR.OID LEFT JOIN CRNRADFACC ON CRNRADFACD.CRNRADFACC = CRNRADFACC.OID INNER JOIN GENDETCON ON SLNFACTUR.GENDETCON = GENDETCON.OID ; //ARRAY CON PARAMETROS TOMADOS DEL FRONT let valores = []; //VISTAS FACTURACION RADICACION //FILTROS POR NUMERO Y FECHA if (numFactura && numFactura.trim() !== '') { query += WHERE numfactura ILIKE $1 ; valores.push(%${numFactura.trim()}%); } else if (diaEntrega && diaEntrega.trim() !== '') { query += WHERE fecharadicado = $1 ; valores.push(diaEntrega.trim()); } query += ORDER BY id OFFSET $${valores.length + 2} ROWS FETCH NEXT $${valores.length + 1} ROWS ONLY; //PAGINADO valores.push(limit); valores.push(offset); //LOGS DE FILTROS console.log('QUERY:', query); console.log('VALORES:', valores); //CONEXION Y CONSULTA A LA BASE DE DATOS const consultar = await sql.query(query, valores); res.json(consultar.rows); } catch (error) { console.log( 'Error en la consulta a la base de datos, comunicarse con el administrador', error.message ); res.status(500).json({ error: 'Error en la consulta a la base de datos, comunicarse con el administrador' }); } });

                //PAGINADO

                const page = parseInt(req.query.page) || 1;
                const limit = parseInt(req.query.limit) || 10;
                const offset = (page - 1) * limit;
                const numFactura = req.query.numFactura;
                const diaEntrega = req.query.diaEntrega;

                let query = `SELECT numfactura,
        estadofactura,
        TO_CHAR(fechafactura , 'DD-MM-YYYY') AS fechafactura,
        valor,observacion,
        entidad,radicado,
        TO_CHAR(fecharadicado , 'DD-MM-YYYY') AS fecharadicado,
        estadoentrega 
        FROM  ENVIOFACTURAS  WHERE ESTADOENTREGA = 'ENTREGADO'`

                let valores = [];
                if (numFactura && numFactura.trim() !== '') {
                    query += ` AND  numfactura ILIKE $1 `;
                    valores.push(`%${numFactura.trim()}%`);
                } else if (diaEntrega && diaEntrega.trim() !== '') {
                    query += `AND fecharadicado = $1 `;
                    valores.push(diaEntrega.trim());
                }
                query += ` LIMIT $${valores.length + 1} OFFSET $${valores.length + 2}`;


                //PAGINADO

                valores.push(limit);
                valores.push(offset);


                //LOGS DE FILTROS

                console.log('QUERY:', query);
                console.log('VALORES:', valores);

                //CONEXION Y CONSULTA A LA BASE DE DATOS

                const consultar = await pool.query(query, valores);
                res.json(consultar.rows);


            } catch (error) {
                console.error('Error en /api/radicacion:', error);
                res.status(500).json({
                    error: 'Error al consultar'
                })
            }
        })

        app.get('/api/Facturas', async (req, res) => {
            try {
                // DATOS ENVIADOS DEL FRONTEND
                const { estado } = req.query;

                // PAGINADO
                const page = parseInt(req.query.page) || 1;
                const limit = parseInt(req.query.limit) || 10;
                const offset = (page - 1) * limit;

                // FILTROS POR NUMERO Y FECHA
                const numFactura = req.query.numFactura;
                const diaEntrega = req.query.diaEntrega;

                // LOGS INPUTS
                console.log('numfactura recibida:', JSON.stringify(numFactura));
                console.log('diaEntrega recibida:', JSON.stringify(diaEntrega));
                console.log('estado recibido:', JSON.stringify(estado));

                // CONSULTA BASE
                let query = `
            SELECT 
                SLNFACTUR.SFANUMFAC AS FACTURA,
                SLNFACTUR.SFAFECFAC AS FECHA_FACTURA,
                CRNRADFACC.CRFOBSERV AS OBSERVACIONES,
                GENDETCON.GDENOMBRE AS PLAN_BENEFICIOS,
                CRNRADFACD.CRFFECRAD AS RADICADO,
                CRNRADFACD.CRNRADFACC AS FECHA_RADICADO,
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
            WHERE 1 = 1
        `;

                // REQUEST DE SQL SERVER
                const request = new sql.Request();

                // FILTRO POR NUMERO DE FACTURA
                if (numFactura && numFactura.trim() !== '') {
                    query += ` AND SLNFACTUR.SFANUMFAC LIKE @numFactura `;
                    request.input('numFactura', sql.VarChar, `%${numFactura.trim()}%`);
                }

                // FILTRO POR FECHA
                if (diaEntrega && diaEntrega.trim() !== '') {
                    query += ` AND CAST(CRNRADFACD.CRFFECRAD AS DATE) = @diaEntrega `;
                    request.input('diaEntrega', sql.Date, diaEntrega.trim());
                }

                // FILTRO POR ESTADO
                if (estado && estado.trim() !== '') {
                    query += ` AND (
                CASE 
                    WHEN CRNRADFACC.CRFESTADO IS NULL THEN 'NO_REGISTRADO'
                    WHEN CRNRADFACC.CRFESTADO = 0 THEN 'REGISTRADO'
                    WHEN CRNRADFACC.CRFESTADO = 1 THEN 'CONFIRMADO'
                    WHEN CRNRADFACC.CRFESTADO = 2 THEN 'RADICADO ENTIDAD'
                    WHEN CRNRADFACC.CRFESTADO = 3 THEN 'ANULADO'
                    WHEN CRNRADFACC.CRFESTADO = -1 THEN 'NO_REGISTRADO'
                END
            ) = @estado `;
                    request.input('estado', sql.VarChar, estado.trim());
                }

                // PAGINADO
                query += `
            ORDER BY SLNFACTUR.OID
            OFFSET @offset ROWS
            FETCH NEXT @limit ROWS ONLY
        `;

                request.input('offset', sql.Int, offset);
                request.input('limit', sql.Int, limit);

                // LOGS
                console.log('QUERY:', query);
                console.log('page:', page);
                console.log('limit:', limit);
                console.log('offset:', offset);

                // CONSULTA
                const consultar = await request.query(query);

                res.json(consultar.recordset);

            } catch (error) {
                console.log(
                    'Error en la consulta a la base de datos, comunicarse con el administrador',
                    error.message
                );

                res.status(500).json({
                    error: 'Error en la consulta a la base de datos, comunicarse con el administrador'
                });
            }
        });

        //ENDPOIN ACTUALIZACION DE ESTADO

        app.put('/api/:facturaSeleccionada', async (req, res) => {

            //PARAMETROS OBTENIDOS DEL FRONT

            const { facturaSeleccionada } = req.params;
            const { estado, clave } = req.body;

            //VALIDACION DE ERRORES

            try {

                //ACCESO A LA ACTUALIZACION DE ESTADO

                if (clave !== '123') {
                    return res.status(401).json({ mensaje: 'clave incorrecta' })
                }

                //QUERY DE ACTUALIZACION

                const query = `
        UPDATE ENVIOFACTURAS 
        SET estadoentrega= $1,
        fecharadicado = NOW()
        WHERE numfactura = $2
      `;

                //LOG DE CONSULTA  

                console.log('QUERY:', query);

                //EJECUCION DE LA CONSULTA

                await pool.query(query, [estado, facturaSeleccionada]);
                res.json({ mensaje: 'Registro actualizado' })

            } catch (error) {
                console.error(error)
                res.status(500).json({ mensaje: 'Error al actualizar' })
            }
        })


        app.listen(4858, '0.0.0.0', () => {
            console.log('Servidor corriendo en 0.0.0.0:3000');
        });




        async function PruebaConexion() {
            try {
                const cliente = await pool.connect();
                console.log('Conexion exitosa a la base de datos');
                cliente.release();
            } catch (error) {
                console.error('Error con la conexion con la base de datos,Revisar:Datos de conexion(user,password,host,database,port) y si esta exportado correctamente', error.message);
            }
        }
    }}
)

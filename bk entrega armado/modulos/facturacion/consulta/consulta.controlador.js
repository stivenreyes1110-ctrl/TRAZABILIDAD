const servicio = require('./consulta.servicio');

const consultar = async (req, res) => {
    try {
        const resultado = await servicio.consultar({
            page: parseInt(req.query.page) || 1,
            limit: parseInt(req.query.limit) || 1,
            inputFactura: req.query.inputFactura,
            inputDia: req.query.inputDia,
            estadoRips: req.query.estadoRips,
            inputRadicado: req.query.inputRadicado,
            vista: req.query.vista,
            cambioQuery: req.query.cambioQuery,
            numIngreso: req.query.numIngreso,
            conteo: req.query.conteo,
            numPaquete: req.query.numPaquete,
            inputModalRadicado: req.query.inputModalRadicado
        });

        return res.json(resultado);
    } catch (error) {
        console.error(
            'Error en la consulta a la base de datos, comunicarse con el administrador:',
            error.message
        );
        return res.status(500).json({
            error: 'Error en la consulta a la base de datos, comunicarse con el administrador'
        });
    }
};

module.exports = { consultar };

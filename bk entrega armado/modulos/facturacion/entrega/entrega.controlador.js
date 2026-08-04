const servicio = require('./entrega.servicio');

const entregar = async (req, res) => {
    try {
        await servicio.entregar({
            numra: req.params.numra,
            radicado: req.body.radicado
        });
        return res.status(200).json({
            ok: true,
            mensaje: 'Factura actualizada'
        });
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

module.exports = { entregar };

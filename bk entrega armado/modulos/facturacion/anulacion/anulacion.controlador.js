const servicio = require('./anulacion.servicio');

const anular = async (req, res) => {
    try {
        const radicados = req.params.radicado
            .split(',')
            .map(x => x.trim())
            .filter(x => x !== "");
        const { observaciones, clave, estado } = req.body;

        if (radicados.length === 0 || !observaciones || !clave || !estado) {
            return res.status(400).json({ error: "Todos los campos son obligatorios" });
        }
        if (clave !== 'RADICACION2026') {
            return res.status(401).json({ error: "Clave incorrecta" });
        }

        const resultado = await servicio.anular({ radicados, observaciones, estado });
        return res.status(200).json({
            mensaje: "Facturas anuladas correctamente",
            filasAfectadas: resultado.rowsAffected
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Error al anular las facturas" });
    }
};

module.exports = { anular };

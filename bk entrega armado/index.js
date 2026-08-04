const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const { conexion } = require('./config/db');
const facturacionRutas = require('./modulos/facturacion/facturacion.rutas');

const app = express();
const PORT = 3001;

app.use(cors({
    origin: [
        'http://localhost:3001',
        'http://localhost:5173',
        'http://128.0.18.50:5173',
        'http://128.0.18.50:3001'
    ]
}));
app.use(express.json());

const frontendDist = path.join(__dirname, '..', 'fd entrega armado', 'dist');
if (fs.existsSync(frontendDist)) {
    app.use(express.static(frontendDist));
}
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api', facturacionRutas);

const iniciarServidor = async () => {
    try {
        await conexion();
        console.log('Conectado a SQL Server');
        app.listen(PORT, '0.0.0.0', () => {
            console.log(`Servidor corriendo en 0.0.0.0:${PORT}`);
        });
    } catch (error) {
        console.error('Error conectando a SQL Server:', error.message);
    }
};

iniciarServidor();

module.exports = app;

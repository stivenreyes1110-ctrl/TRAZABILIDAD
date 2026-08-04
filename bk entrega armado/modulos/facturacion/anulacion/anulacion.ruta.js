const { Router } = require('express');
const controlador = require('./anulacion.controlador');

const rutas = Router();
rutas.post('/anular/:radicado', controlador.anular);

module.exports = rutas;

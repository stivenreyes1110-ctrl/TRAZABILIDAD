const { Router } = require('express');
const controlador = require('./entrega.controlador');

const rutas = Router();
rutas.put('/:numra', controlador.entregar);

module.exports = rutas;

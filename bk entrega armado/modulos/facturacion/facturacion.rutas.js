const { Router } = require('express');
const consultaRutas = require('./consulta/consulta.ruta');
const entregaRutas = require('./entrega/entrega.ruta');
const anulacionRutas = require('./anulacion/anulacion.ruta');

const rutas = Router();
rutas.use(consultaRutas);
rutas.use(anulacionRutas);
rutas.use(entregaRutas);

module.exports = rutas;

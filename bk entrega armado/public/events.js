import { variables } from './app.js';

export function cargueEventos(cargaFacturas, limitePorPagina, inputFactura) {
    document.getElementById('mostrarGlobal').addEventListener('click', function () {
        variables.vista = null;
        variables.cambioQuery = null;
        limitePorPagina = 23;
        variables.paginaActual = 1;
        document.getElementById('numeroPagina').textContent = `Pagina ${variables.paginaActual}`;
        document.getElementById('inputFactura').value = '';
        document.getElementById('inputDia').value = '';
        document.getElementById('inputRadicado').value = '';
        document.getElementById('ingreso').value = '';
        document.getElementById('envioFacturas').value = '';
        /*
                
                document.getElementById('buscarRadicados').value = '';
        */
        document.getElementById('contador').textContent = 0;
        cargaFacturas();
    })

    document.getElementById('enviados').addEventListener('click', function (e) {
        variables.cambioQuery = 2;
        variables.vista = null;
        limitePorPagina = 23;
        variables.paginaActual = 1;
        document.getElementById('inputFactura').value = '';
        document.getElementById('inputDia').value = '';
        document.getElementById('inputRadicado').value = '';
        document.getElementById('ingreso').value = '';
        document.getElementById('envioFacturas').value = '';
        document.getElementById("numeroPagina").textContent = `Pagina ${variables.paginaActual}`;
        cargaFacturas();
    })

    document.getElementById('devoluciones').addEventListener('click', function (e) {
        document.getElementById('inputFactura').value = '';
        document.getElementById('inputDia').value = '';
        document.getElementById('inputRadicado').value = '';
        document.getElementById('ingreso').value = '';
        document.getElementById('envioFacturas').value = '';
        variables.vista = 3
        variables.paginaActual = 1;
        variables.cambioQuery = null;
        document.getElementById('contador').textContent = 0;
        document.getElementById("numeroPagina").textContent = `Pagina ${variables.paginaActual}`;
        cargaFacturas();
    })

    document.getElementById("confirmadas").addEventListener("click", async function () {
        variables.paginaActual = 1;
        variables.vista = 1;
        variables.cambioQuery = null;
        document.getElementById('inputFactura').value = '';
        document.getElementById('inputDia').value = '';
        document.getElementById('inputRadicado').value = '';
        document.getElementById('ingreso').value = '';
        document.getElementById('envioFacturas').value = '';
        document.getElementById("numeroPagina").textContent = `Pagina ${variables.paginaActual}`;
        document.getElementById('contador').textContent = 0;
        cargaFacturas();
    })
    document.getElementById('anulacionPack').addEventListener('click', function () {
        document.getElementById('inputFactura').value = '';
        document.getElementById('inputDia').value = '';
        document.getElementById('inputRadicado').value = '';
        document.getElementById('ingreso').value = '';
        document.getElementById('envioFacturas').value = '';
    });

}
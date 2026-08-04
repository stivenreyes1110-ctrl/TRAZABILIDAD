import { variables } from "./app.js";

export async function busquedaFormulario(inputFactura, inputDia, inputRadicado) {
    document.getElementById('formFactura').addEventListener('submit', function (e) {
        e.preventDefault();
        variables.paginaActual = 1;
        inputFactura = document.getElementById('inputFactura').value.trim();
        document.getElementById('numeroPagina').textContent = `Pagina ${variables.paginaActual}`;
        window.cargaFacturas();
    })

    document.getElementById('formDia').addEventListener('submit', function (e) {
        e.preventDefault();
        variables.paginaActual = 1;
        inputDia = document.getElementById('inputDia').value.trim();
        document.getElementById('numeroPagina').textContent = `Pagina ${variables.paginaActual}`;
        window.cargaFacturas();
    })

    document.getElementById('formRadi').addEventListener('submit', function (e) {
        e.preventDefault();
        variables.paginaActual = 1;
        inputRadicado = document.getElementById('inputRadicado').value.trim();
        document.getElementById('numeroPagina').textContent = `Pagina ${variables.paginaActual}`;
        window.cargaFacturas();
        /*conteo();*/
    })
    document.getElementById('formAnuladas').addEventListener('submit', function (e) {
        e.preventDefault();
        variables.cambioQuery = 3
        window.cargaFacturas();
    });

}
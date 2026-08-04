import { variables } from './app.js';

export async function pagination( cargaFacturas) {
    document.getElementById('btnAnterior').addEventListener('click', function () {
        if (variables.paginaActual > 1) {
            variables.paginaActual--;
            document.getElementById('numeroPagina').textContent = `Pagina ${variables.paginaActual}`;
            cargaFacturas();
        }
    })
    
    document.getElementById('btnSiguiente').addEventListener('click', function () {
        variables.paginaActual++;
        document.getElementById('numeroPagina').textContent = `Pagina ${variables.paginaActual}`;
        cargaFacturas();
    })
}
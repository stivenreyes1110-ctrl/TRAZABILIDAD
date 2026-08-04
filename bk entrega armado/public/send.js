 import { variables } from './app.js';
 
 export async function sendData(cargaFacturas,comas,inputModalRadicado) {
    document.getElementById('formMasivo').addEventListener('submit', function (e) {
    e.preventDefault();
    variables.vista = null;
    comas = document.getElementById('envioFacturas').value.trim();
    variables.numPaquete = comas.split(',').map(x => x.trim());
    variables.cambioQuery = 4;
    console.log("Envio masivo de facturas",     variables.numPaquete);
    cargaFacturas();
});
}
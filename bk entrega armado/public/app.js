//--------------------------VARIABLE GLOBALES APP.JS--------------------------------
//VARIABLES PAGINADO

//IMPORTACIONES FUNCIONES
import { cargueEventos } from "./events.js";
import { busquedaFormulario } from "./forms.js";
import { pagination } from "./pagination.js";
import { sendData } from "./send.js";

//VARIABLES DE CARGUE DE REGISTROS FACTURAS

export let variables = {
    cambioQuery: null,
    vista: null,
    numPaquete: null,
    paginaActual: 1
}
//FUNCION PRINCIPAL 1) CARGA DE FACTURAS
const API_BASE = 'http://128.0.18.50:3001';
let limitePorPagina = 10;
let urlF = `${API_BASE}/api/Facturas?page=${variables.paginaActual}&limit=${limitePorPagina}`;


//FUNCION PRINCIPAL 2) CARGA DE EVENTOS
const tablaCompleto = document.getElementById('tablaCompleta');
const tablabody = document.getElementById('tabla-body');

//FUNCION PRINCIPAL 3) CAPTURA DE VALORES DE INPUTS Y LOGS
let inputFactura = document.getElementById('inputFactura').value.trim();
let inputDia = document.getElementById('inputDia').value.trim();
let inputRadicado = document.getElementById('inputRadicado').value.trim();
let inputModalRadicado = document.getElementById('modal_radicado')?.value.trim() || '';
let anulaciones = document.getElementById('inputUptObservacion')?.value.trim() || '';

let comas = document.getElementById('envioFacturas').value.trim();







//--------------------------VARIABLE MENU APP.JS--------------------------------
let botonGlobalFacturas = document.getElementById('mostrarGlobal')


let estado = null;

let numPaquete;
let facturaSeleccionada = null;
let numRadicacion = null
let contador = null;
let numra;

let numIngreso = document.getElementById('ingreso').value.trim();
const paginacion = document.getElementById('paginacion')
const modal = document.getElementById('miModal')





const formFactura = document.getElementById('formFactura')



//VARIABLES ENDPOINT

//CONST

//------------------------------------FUNCIONES--------------------------------------

//CARGAR FACTURAS

window.cargaFacturas = async function cargaFacturas() {
    botonGlobalFacturas.disabled = false;
    urlF = `${API_BASE}/api/Facturas?page=${variables.paginaActual}&limit=${limitePorPagina}`;
    try {
        tablabody.innerHTML = `
            <tr>
                <td colspan="12" class="text-center">Cargando facturas...</td>
            </tr>
        `;

        cambioUrlf();
        const response = await fetch(urlF);
        const datos = await response.json();
        consoleLogQuery(urlF, variables.vista, variables.cambioQuery, datos)
        console.log('URL de la solicitud:', urlF);
        console.log('Prueba:', inputFactura);

        const lista = datos.data;
        console.log('Lista de facturas:', lista);
        tablabody.innerHTML = '';
        if (!Array.isArray(lista) || lista.length === 0) {
            tablabody.innerHTML = `
                <tr>
                    <td colspan="12" class="text-center">No se encontraron facturas</td>
                </tr>
            `;
            if (!lista || lista.length < limitePorPagina) {
                document.getElementById('btnSiguiente').disabled = true;
            }
            return;
        } else {
            document.getElementById('btnSiguiente').disabled = false;
        }

        Tabla(lista, variables.vista, variables.cambioQuery);
        /*generacionTabla(lista, variables.vista, variables.cambioQuery);*/
    } catch (error) {
        console.error('Error al cargar facturas:', error);
        tablabody.innerHTML = `
            <tr>
                <td colspan="12" class="text-center text-danger">
                    Error al cargar las facturas
                </td>
            </tr>
        `;
    }
}
async function Tabla(lista, vista, cambioQuery) {
    limitePorPagina = 10;
    tablaCompleto.innerHTML = '';
    if (variables.cambioQuery === 3) {
        tablaCompleto.innerHTML += `
                <tr>
                    <th>Factura Estado</th>
                    <th>Factura</th>
                </tr>
            `;
    } else {
        tablaCompleto.innerHTML += `                       
                            <tr>
                                <th>Factura</th>
                                <th>Fecha Factura</th>
                                <th>Valor</th>
                                <th>Observaciones</th>
                                <th>Entidad</th>
                                <th>Radicado</th>
                                <th>Fecha Radicado</th>
                                <th>Estado</th>
                                <th>EstadoEntrega</th>
                                <th>Fecha Entrega A Radicacion</th>
                                <th>Observaciones Radicacion</th>
                                <th>Fecha Anulacion</th>
                                <th>Estado RIPS</th>
                            </tr>

                        `;
    }

    tablabody.innerHTML = '';
    lista.forEach(factura => {
        if (variables.cambioQuery === 3) {
            tablabody.innerHTML += `
                <tr>
                    <td>${factura.FACTURA_ACTIVA ?? ''}</td>
                    <td>${factura.FACTURA ?? ''}</td>
                </tr>
            `;
        } else {
            tablabody.innerHTML += `
                <tr>
                    <td>${factura.FACTURA ?? ''}</td>
                    <td>${factura.FECHA_FACTURA}</td>
                    <td>${factura.VALOR_TOTAL ?? ''}</td>
                    <td>${factura.OBSERVACIONES ?? ''}</td>
                    <td>${factura.PLAN_BENEFICIOS ?? ''}</td>
                    <td>${factura.RADICADO ?? factura.RADICADOO ?? '🕸'}</td>
                    <td>${factura.FECHA_RADICADO ?? '🕸'}</td>
                    <td>${factura.ESTADO_RADICADO ?? '🕸'}</td> 
                    <td>${factura.ESTADO ?? '🕸'}</td>
                    <td>${factura.FECHA_ENVIO ? new Date(factura.FECHA_ENVIO).toLocaleString() : '🕸'}</td>
                    <td>${factura.OBSERVA ?? '🕸'}</td> 
                    <td>
  ${
    factura.LAANULACION
      ? new Date(factura.LAANULACION).toLocaleString('es-CO', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit'
        })
      : 'AUN NO HAY ANULACION'
  }
</td>
<td>${factura.ESTADO_RIPS ?? '🕸'}</td>
                </tr>
            `;
        }

        /*   if (variables.vista === 3) {
   
           }else if (variables.cambioQuery === 3) {
               tablabody.innerHTML += `
                   <tr>
                       <td>${factura.FACTURA_ACTIVA ?? ''}</td>
                       <td>${factura.FACTURA ?? ''}</td>
                       <td>NO</td>
                       <td>NO</td>
                       <td>NO</td>
                       <td>NO</td>
                       <td>NO</td>
                       <td>NO</td>
                       <td>NO</td>
                       <td>NO</td>
                       <td>NO</td>
                       <td>NO</td>
                   </tr>
               `;*/

    });
}

async function invocacionElement(params) {
    inputFactura = document.getElementById('inputFactura').value.trim();
    inputDia = document.getElementById('inputDia').value.trim();
    inputRadicado = document.getElementById('inputRadicado').value.trim();
    numIngreso = document.getElementById('ingreso').value.trim();
    comas = document.getElementById('envioFacturas').value.trim();
    inputModalRadicado = document.getElementById('modal_radicado')?.value.trim() || '';

    comas = document.getElementById('envioFacturas').value.trim();
    numPaquete = comas.split(',').map(x => x.trim());
    /*comas = document.getElementById('envioFacturas').value;
    */

}
async function consoleLogQuery(urlF, vista, cambioQuery, datos) {
    invocacionElement();
    console.log('variables.cambioQuery: ', variables.cambioQuery);
    console.log('variables.cambioQuery: ', variables.paginaActual);
    console.log('URL de la solicitud:', urlF);
    console.log('Prueba:', inputFactura);
    console.log('Fecha:', inputDia);
    console.log('inputRadicado: ', inputRadicado)
    console.log('variables.vista: ', variables.vista)
    console.log('Ingreso: ', numIngreso)
    console.log('Respuesta backend:', datos.data);
}
async function cambioUrlf() {

    invocacionElement();


    if (inputFactura !== '') {
        urlF += `&inputFactura=${encodeURIComponent(inputFactura)}`;
    }

    if (inputDia !== '') {
        urlF += `&inputDia=${encodeURIComponent(inputDia)}`;
    }

    if (inputRadicado !== '') {
        urlF += `&inputRadicado=${encodeURIComponent(inputRadicado)}`;
    }

    if (numIngreso !== '') {
        urlF += `&numIngreso=${encodeURIComponent(numIngreso)}&cambioQuery=${encodeURIComponent(variables.cambioQuery)}`
    }
    if (inputModalRadicado !== '') {
        urlF += `&inputModalRadicado=${encodeURIComponent(inputModalRadicado)}`
    }


    //MENU

    if (variables.cambioQuery === 2) {
        urlF += `&cambioQuery=${encodeURIComponent(variables.cambioQuery)}`
    }
    if (variables.vista === 1) {
        urlF += `&vista=${encodeURIComponent(variables.vista)}`;
    }
    if (variables.vista === 3) {
        urlF += `&vista=${encodeURIComponent(variables.vista)}`;
    }





    //CAMBIO DE variables.vistaS MENU

    if (variables.cambioQuery === 4) {
        urlF += `&cambioQuery=${encodeURIComponent(variables.cambioQuery)}&numPaquete=${encodeURIComponent(numPaquete)}`
    }

}

document.getElementById("envio").addEventListener("click", async function () {

    inputModalRadicado = document.getElementById('modal_radicado')?.value.trim() || '';
    const clave = document.getElementById("contraseña").value.trim();

    console.log('inputModalRadicado: ', inputModalRadicado)
    numra = document.getElementById('envioFacturas').value.trim();
    console.log('numra:', numra);
    if (!numra) {
        alert("No hay ninguna factura seleccionada");
        return;
    }

    if (clave === '') {
        alert('Debes llenar el campo contraseña para hacer el envío');
        return;
    }

    if (clave !== 'FACTURACION2026') {
        alert('La contraseña es incorrecta');
        return;
    }

    const datos = {
        estado: "ENTREGADO",
        clave: clave,
        radicado: inputModalRadicado
    };

    try {
        const orden = await fetch(`${API_BASE}/api/${numra}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(datos)
        });

        const respuesta = await orden.json();

        if (!orden.ok) {
            alert('Error al actualizar el registro');
            console.log(respuesta);
            return;
        }

        alert('Registro actualizado correctamente');
        console.log(respuesta);

        document.getElementById("contraseña").value = '';

        cargaFacturas();

    } catch (error) {
        console.error("Error en la petición:", error);
        alert("Ocurrió un error al enviar los datos");
    }
});

document.getElementById('anulacionForm').addEventListener('submit', async function (e) {
    e.preventDefault();
    inputModalRadicado = document.getElementById('inputUptRadicado')?.value.trim() || '';
    let dividir = inputModalRadicado.split(',').map(x => x.trim());
    const observacion = document.getElementById('inputUptObservacion')?.value.trim() || '';
    const clave = document.getElementById("contraseñaRadicacion").value.trim();

    console.log('inputModalRadicado: ', dividir)
    console.log('observacion: ', observacion)

    if (!inputModalRadicado || !observacion || !clave) {
        alert("Llena todos los campos para hacer el envío");
        return;
    }

    if (clave !== 'RADICACION2026') {
        alert("La contraseña es incorrecta");
        return;
    }

    const datos = {
        estado: "ANULADO",
        clave: clave,
        observaciones: observacion
    };
    try {
        const orden = await fetch(urlF.replace('/api/Facturas', `/api/anular/${dividir.join(',')}`), {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(datos)
        });
        const resultado = await orden.json();
        if (orden.ok) {
            alert("Registro actualizado correctamente");
            console.log(resultado);
            document.getElementById("contraseñaRadicacion").value = '';
            document.getElementById("inputUptRadicado").value = '';
            document.getElementById("inputUptObservacion").value = '';

            cargaFacturas();
        } else {
            alert("Error al actualizar el registro");
            console.log(resultado);
        }

    } catch (error) {
        console.error("Error en la petición:", error);
        alert("Ocurrió un error al enviar los datos");
    }
})


window.cargaFacturas();

function InicioBelenes() {
    window.cargaFacturas();
    sendData(window.cargaFacturas);
    cargueEventos(window.cargaFacturas, variables.paginaActual, variables.vista, variables.cambioQuery);
    busquedaFormulario(variables.paginaActual, inputFactura, inputDia);
    pagination(window.cargaFacturas);
}
InicioBelenes();











































































































//--------------------------------EVENTOS CRUD----------------------------------------




/*

async function generacionTabla(lista, variables.vista, variables.cambioQuery) {

    lista.forEach(factura => {



        //VARIABLE

        let boton = "N/N"


        //

        if (variables.vista === 3) {

            boton = `<button class="btn btn-danger btn-sm" data-bs-toggle="modal" data-bs-target="#miModal" onClick="actualizarModal('${factura.FECHA_RADICADO}','${factura.PLAN_BENEFICIOS}')" >Enviar</button>`
            tablabody.innerHTML += `
                <tr>
                    <td>${factura.FACTURA_ACTIVA ?? ''}</td>
                    <td>${factura.FACTURA ?? ''}</td>
                    <td>${factura.FECHA_FACTURA}</td>
                    <td>${factura.VALOR_TOTAL ?? ''}</td>
                    <td>${factura.OBSERVACIONES ?? ''}</td>
                    <td>${factura.PLAN_BENEFICIOS ?? ''}</td>
                    <td>${factura.FECHA_RADICADO ?? ''}</td>
                    <td>${factura.RADICADO}</td>
                    <td>${factura.ESTADO_RADICADO.toLocaleString() ?? ''}</td>
                    <td>${factura.ESTADO ?? ''}</td>
                    <td></td>
                    <td>${boton ?? ''}</td>
                </tr>
            `;





async function ajusteDatoHora() {
    let fechaSimple = '';
    let fechaSimple2 = '';
    let fechaSimple3 = '';
    if (factura.RADICADO) {
        const fechaTexto = String(factura.RADICADO);

        // si viene tipo 2026-03-17T00:00:00.000Z
        const soloFecha = fechaTexto.split('T')[0];
        const partes = soloFecha.split('-');

        if (partes.length === 3) {
            const radicacion = new Date(partes[0], partes[1] - 1, partes[2]);
            radicacion.setDate(radicacion.getDate() + 10);
            const dia = String(radicacion.getDate()).padStart(2, '0');
            const mes = String(radicacion.getMonth() + 1).padStart(2, '0');
            const anio = radicacion.getFullYear();

            fechaSimple = `${dia}-${mes}-${anio}`;
        }
    }
}


async function actualizarModal(inputFactura, beneficios) {
    console.log('logsecundario', contador)
    //ACTUALIZACION DE CONTENIDO DEL MODAL POR FACTURA
    console.log(entregaRadicacion.value.trim())
    if (inputFact !== '') {
        numra = inputFact;
        document.getElementById('buscarRadicados').value = numra;
        conteo()

        document.getElementById('modal_inputFactura').textContent = numra;
        document.getElementById('modal_beneficios').textContent = contador;


    } else {
        facturaSeleccionada = inputFactura;
    }


    //NUMERO DE FACTURA A ACTUALIZAR



    //LOG VERIFICACION

    console.log(facturaSeleccionada)
}

async function conteo() {

    urlF = `${API_BASE}/api/Facturas?page=${variables.paginaActual}&limit=${limitePorPagina}`;
    const radicados = document.getElementById('buscarRadicados').value.trim();
    urlF += `&radicados=${encodeURIComponent(radicados)}&conteo=true`;
    console.log(urlF)


    try {
        console.log(urlF)
        const response = await fetch(urlF)
        const datos = await response.json()
        console.log(datos.total)
        document.getElementById('contador').textContent = datos.total
        contador = datos.total
        console.log('contador', contador)
    } catch (error) {

    }

}

async function actualizarPaquete() {
    try {
        const dato = "ENVIADO A RADICACION"
        /* const orden = await fetch(`${API_BASE}/api/${facturaSeleccionada}`,{
             method : "PUT",
             headers:{
                 "Content-Type": "application/json"
             },
             body: JSON.stringify(dato)

         });
         alert("Se ha actualizado correctamente el paquete");
    } catch (error) {

    }
}*/

//--------------------------------EVENTOS MENU----------------------------------------
/*






*/
//------------------------------EVENTOS PAGINADO--------------------------------------



/*

document.getElementById("envio").addEventListener("click", async function () {
    const clave = document.getElementById("contraseña").value.trim();

    numra = document.getElementById('envioFacturas').value.trim();
    console.log('numra:', numra);
    if (!numra) {
        alert("No hay ninguna factura seleccionada");
        return;
    }

    if (clave === '') {
        alert('Debes llenar el campo contraseña para hacer el envío');
        return;
    }

    if (clave !== '123') {
        alert('La contraseña es incorrecta');
        return;
    }

    const datos = {
        estado: "ENTREGADO",
        clave: clave
    };

    try {
        const orden = await fetch(`${API_BASE}/api/${numra}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(datos)
        });

        const respuesta = await orden.json();

        if (!orden.ok) {
            alert('Error al actualizar el registro');
            console.log(respuesta);
            return;
        }

        alert('Registro actualizado correctamente');
        console.log(respuesta);

        document.getElementById("contraseña").value = '';

        cargaFacturas();

    } catch (error) {
        console.error("Error en la petición:", error);
        alert("Ocurrió un error al enviar los datos");
    }
});
*/
//--------------------------------EVENTOS INPUTS---------------------------------------
/*




document.getElementById('formRadicado').addEventListener('submit', function (e) {
    e.preventDefault()
    numRadicacion = document.getElementById('buscarRadicados').value.trim();

    console.log("numero radicado: ", numRadicacion)

    actualizarPaquete();
    actualizarModal();

})


*/

//---------------------------CARGUE AUTOMATICO REGISTROS-----------------------------------





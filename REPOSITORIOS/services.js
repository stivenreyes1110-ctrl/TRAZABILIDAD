async function cargarVista() {
    if (vista === "facturacion") {
        cargaFacturas()
    } else {
        cargaRadicacion()
    }
}


async function actualizarModal(numfactura, estadofactura, valor, entidad) {

    //ACTUALIZACION DE CONTENIDO DEL MODAL POR FACTURA

    document.getElementById('modal_numfactura').textContent = numfactura;
    document.getElementById('modal_entidad').textContent = entidad;
    document.getElementById('modal_estadofactura').textContent = estadofactura;
    document.getElementById('modal_valor').textContent = valor;

    //NUMERO DE FACTURA A ACTUALIZAR

    facturaSeleccionada = numfactura;

    //LOG VERIFICACION

    console.log(facturaSeleccionada)
}

async function cargaFacturas() {
    document.getElementById('mostrarAll').disabled = false;
    //VARIABLES
    let urlF = `${API_BASE}/api/Facturas?page=${paginaActual}&limit=${limitePorPagina}`;
    const tablabody = document.getElementById('tabla-body');
    const numFactura = document.getElementById('buscarFactura').value.trim();
    const diaEntrega = document.getElementById('diaEntrega').value.trim();

    //FUNCION

    try {

        //CELDA DE  CARGUE DE FACTURAS

        tablabody.innerHTML = `
            < tr >
                <td colspan="12" class="text-center">Cargando facturas...</td>
            </tr > `;

        //CONDICIONAL SELECCION DE DATOS

        if (numFactura !== '') {
            urlF += `&numFactura=${encodeURIComponent(numFactura)}`;
        }
        else if (diaEntrega !== '') {
            urlF += `&diaEntrega=${encodeURIComponent(diaEntrega)}`;
        }

        //LOGS DE LA INPUTS

        console.log('URL de la solicitud:', urlF);
        console.log('', numFactura);


        //SOLICITUD A EL BACKEND REQ

        const facturas = await fetch(urlF);
        const datos = await facturas.json();

        //LIMPIAR TABLA

        tablabody.innerHTML = '';

        if (!Array.isArray(datos) || datos.length === 0) {
            tablabody.innerHTML = `
            <tr>
                <td colspan="12" class="text-center">No se encontraron facturas</td>
            </tr>
        `;
            return;
        }

        //FOREACH POR REGISTRO DE LA BASE DE DATOS

        datos.forEach(factura => {
            const hoy = new Date();
            console.log(hoy)
            const fecha = factura.fecharadicado
            const division = fecha.split('-')
            const radicacion = new Date(division[2], division[1] - 1, division[0])
            radicacion.setDate(radicacion.getDate() + 10);
            const dia = String(radicacion.getDate()).padStart(2, '0');
            const mes = String(radicacion.getMonth() + 1).padStart(2, '0');
            const año = radicacion.getFullYear();

            const fechaSimple = `${dia}-${mes}-${año}`;

            console.log(fechaSimple);



            tablabody.innerHTML += `
                <tr>
                    <td>${factura.numfactura}</td>
                    <td>${factura.estadofactura}</td>
                    <td>${factura.fechafactura}</td>
                    <td>${factura.valor}</td>
                    <td>${factura.observacion}</td>
                    <td>${factura.entidad}</td>
                    <td>${factura.radicado}</td>
                    <td>${factura.fecharadicado}</td>
                    <td>${factura.estadoentrega}</td>
                    <td>${fechaSimple}</td>
                    <td><button onclick="actualizarModal('${factura.numfactura}','${factura.estadofactura}','${factura.valor}','${factura.entidad}')" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#miModal">Envio a Radicacion</button></td>
                <tr>`;
  



        });
    } catch (error) {
        console.error('Error en el cargue de facturas', error)
        tablabody.innerHTML = `
                    <tr>
                <td colspan="12" class="text-center">No se encontraron facturas</td>
            </tr>
        `
    }
}

async function cargaRadicacion() {

    document.getElementById('mostrarAll').disabled = true;
    //VARIABLES



    let urlR = `${API_BASE}/api/Radicacion?page=${paginaActual}&limit=${limitePorPagina}`;
    const tablabody = document.getElementById('tabla-body');
    const numFactura = document.getElementById('buscarFactura').value.trim();
    const diaEntrega = document.getElementById('diaEntrega').value.trim();

    //FUNCION

    try {

        //CELDA DE  CARGUE DE FACTURAS

        tablabody.innerHTML = `
            < tr >
                <td colspan="12" class="text-center">Cargando facturas...</td>
            </tr > `;

        //CONDICIONAL SELECCION DE DATOS

        if (numFactura !== '') {
            urlR += `&numFactura=${encodeURIComponent(numFactura)}`;
        }
        else if (diaEntrega !== '') {
            urlR += `&diaEntrega=${encodeURIComponent(diaEntrega)}`;
        }

        //LOGS DE LA INPUTS

        console.log('URL de la solicitud:', urlR);
        console.log('', numFactura);


        //SOLICITUD A EL BACKEND REQ

        const facturas = await fetch(urlR);
        const datos = await facturas.json();

        //LIMPIAR TABLA

        tablabody.innerHTML = '';

        if (!Array.isArray(datos) || datos.length === 0) {
            tablabody.innerHTML = `
            <tr>
                <td colspan="12" class="text-center">No se encontraron facturas</td>
            </tr>
        `;
            return;
        }

        //FOREACH POR REGISTRO DE LA BASE DE DATOS

        datos.forEach(factura => {
            const hoy = new Date();
            console.log(hoy)
            const fecha = factura.fecharadicado
            const division = fecha.split('-')
            const radicacion = new Date(division[2], division[1] - 1, division[0])
            radicacion.setDate(radicacion.getDate() + 10);
            const dia = String(radicacion.getDate()).padStart(2, '0');
            const mes = String(radicacion.getMonth() + 1).padStart(2, '0');
            const año = radicacion.getFullYear();

            const fechaSimple = `${dia}-${mes}-${año}`;

            console.log(fechaSimple);



            tablabody.innerHTML += `
                <tr>
                    <td>${factura.numfactura}</td>
                    <td>${factura.estadofactura}</td>
                    <td>${factura.fechafactura}</td>
                    <td>${factura.valor}</td>
                    <td>${factura.observacion}</td>
                    <td>${factura.entidad}</td>
                    <td>${factura.radicado}</td>
                    <td>${factura.fecharadicado}</td>
                    <td>${factura.estadoentrega}</td>
                    <td>${fechaSimple}</td>
                    <td>✔</td>
                <tr>`;




        });
    } catch (error) {
        console.error('Error en el cargue de facturas', error)
        tablabody.innerHTML = `
                    <tr>
                <td colspan="12" class="text-center">No se encontraron facturas</td>
            </tr>
        `
    }
}
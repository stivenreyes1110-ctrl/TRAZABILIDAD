document.getElementById('busquedaDia').addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('diaEntrega').value;
    paginaActual = 1;
    document.getElementById('numeroPagina').textContent = `Pagina ${paginaActual}`;
    cargaFacturas();

})

document.getElementById('formBusqueda').addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('buscarFactura').value;
    paginaActual = 1;
    document.getElementById('numeroPagina').textContent = `Pagina ${paginaActual}`;
    cargaFacturas();

})
document.getElementById('mostrarAll').addEventListener('click', function () {
    document.getElementById('buscarFactura').value = '';
    cargaFacturas();
})

//ACTUALIZACION DE ENVIO

document.getElementById("envio").addEventListener("click", async function () {
    const clave = document.getElementById("contraseña").value.trim();
    console.log(facturaSeleccionada)
    if (!facturaSeleccionada) {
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
        const orden = await fetch(`${API_BASE}/api/${facturaSeleccionada}`, {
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

document.getElementById("radicas").addEventListener("click", async function () {
    cargaRadicacion();
    paginaActual = 1;
    vista = 'radicacion'
})
document.getElementById("factus").addEventListener("click", async function () {
    cargaFacturas();
    paginaActual = 1;
    vista = 'facturacion'
})

document.getElementById('btnAnterior').addEventListener('click', function () {
    if (paginaActual > 1) {
        paginaActual--;
        document.getElementById('numeroPagina').textContent = `Pagina ${paginaActual}`;
        cargarVista();
    }

})

document.getElementById('btnSiguiente').addEventListener('click', function () {
    paginaActual++;
    document.getElementById('numeroPagina').textContent = `Pagina ${paginaActual}`;
    cargarVista();
})

import { useCallback, useEffect, useMemo, useState } from 'react';
import Sidebar from './componentes/Sidebar';
import EncabezadoFacturacion from './componentes/EncabezadoFacturacion';
import TablaFacturacion from './componentes/TablaFacturacion';
import { ModalAnulacion, ModalEnvio } from './componentes/ModalesFacturacion';

const LIMITE = 10;
const filtrosApiIniciales = { factura: '', radicado: '', fecha: '', estadoRips: '' };
const filtrosLocalesIniciales = {
  VALOR_TOTAL: '', PLAN_BENEFICIOS: '', FECHA_RADICADO: '',
  ESTADO_RADICADO: '', ESTADO: '', FECHA_ENVIO: '', OBSERVA: '', LAANULACION: '',
};

export default function Facturacion() {
  const [vista, setVista] = useState('generales');
  const [pagina, setPagina] = useState(1);
  const [filtrosApi, setFiltrosApi] = useState(filtrosApiIniciales);
  const [consultaApi, setConsultaApi] = useState(filtrosApiIniciales);
  const [filtrosLocales, setFiltrosLocales] = useState(filtrosLocalesIniciales);
  const [estadoPagina, setEstadoPagina] = useState('todos');
  const [registros, setRegistros] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [modal, setModal] = useState(null);
  const [procesando, setProcesando] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const [colapsado, setColapsado] = useState(false);

  const query = useMemo(() => {
    const params = new URLSearchParams({ page: pagina, limit: LIMITE });
    if (consultaApi.factura) params.set('inputFactura', consultaApi.factura);
    if (consultaApi.radicado) params.set('inputRadicado', consultaApi.radicado);
    if (consultaApi.fecha) params.set('inputDia', consultaApi.fecha);
    if (consultaApi.estadoRips !== '') params.set('estadoRips', consultaApi.estadoRips);
    if (vista === 'radicacion') params.set('cambioQuery', '2');
    if (vista === 'generales' && estadoPagina === 'confirmadas') params.set('vista', '1');
    if (vista === 'generales' && estadoPagina === 'devoluciones') params.set('vista', '3');
    return params.toString();
  }, [consultaApi, pagina, vista, estadoPagina]);

  const cargar = useCallback(async () => {
    setCargando(true); setError('');
    try {
      const respuesta = await fetch(`/api/Facturas?${query}`);
      const datos = await respuesta.json();
      if (!respuesta.ok) throw new Error(datos.error || 'No fue posible consultar las facturas.');
      setRegistros(Array.isArray(datos.data) ? datos.data : []);
    } catch (e) {
      setRegistros([]); setError(e.message);
    } finally { setCargando(false); }
  }, [query]);

  useEffect(() => { cargar(); }, [cargar]);

  const cambiarVista = (nueva) => {
    setVista(nueva); setPagina(1); setEstadoPagina('todos');
    setFiltrosApi(filtrosApiIniciales); setConsultaApi(filtrosApiIniciales);
    setFiltrosLocales(filtrosLocalesIniciales);
  };
  const buscarApi = (e) => {
    e?.preventDefault(); setPagina(1); setConsultaApi(filtrosApi);
  };
  const limpiarFiltros = () => {
    setPagina(1); setFiltrosApi(filtrosApiIniciales); setConsultaApi(filtrosApiIniciales);
    setFiltrosLocales(filtrosLocalesIniciales); setEstadoPagina('todos');
  };
  const cambiarEstado = (estado) => {
    setPagina(1);
    setEstadoPagina(estado);
  };
  const notificar = (texto) => { setMensaje(texto); setTimeout(() => setMensaje(''), 3500); };

  const enviar = async ({ facturas, radicado, clave }) => {
    if (clave !== 'FACTURACION2026') return notificar('La contraseña de facturación es incorrecta.');
    setProcesando(true);
    try {
      const respuesta = await fetch(`/api/${encodeURIComponent(facturas)}`, {
        method: 'PUT', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ estado: 'ENTREGADO', clave, radicado }),
      });
      if (!respuesta.ok) throw new Error('No fue posible registrar la entrega.');
      setModal(null); notificar('Entrega registrada correctamente.'); cargar();
    } catch (e) { notificar(e.message); } finally { setProcesando(false); }
  };

  const anular = async ({ facturas, observaciones, clave }) => {
    setProcesando(true);
    try {
      const respuesta = await fetch(`/api/anular/${encodeURIComponent(facturas)}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ estado: 'ANULADO', observaciones, clave }),
      });
      const datos = await respuesta.json();
      if (!respuesta.ok) throw new Error(datos.error || 'No fue posible anular las facturas.');
      setModal(null); notificar('Facturas anuladas correctamente.'); cargar();
    } catch (e) { notificar(e.message); } finally { setProcesando(false); }
  };

  return <div className={`app-shell ${colapsado ? 'menu-collapsed' : ''}`}>
    <Sidebar vista={vista} onVista={cambiarVista} colapsado={colapsado} onColapsar={() => setColapsado((v) => !v)} />
    <main className="main-content">
      <EncabezadoFacturacion
        actualizado={new Date().toLocaleString('es-CO', { dateStyle: 'short', timeStyle: 'short' })}
        vista={vista} onEnvio={() => setModal('envio')} onAnular={() => setModal('anular')}
      />
      <TablaFacturacion
        registros={registros} cargando={cargando} error={error} pagina={pagina}
        onPagina={setPagina} puedeSiguiente={registros.length === LIMITE} vista={vista}
        filtrosApi={filtrosApi} onFiltroApi={(campo, valor) => setFiltrosApi((actual) => ({ ...actual, [campo]: valor }))}
        onBuscarApi={buscarApi} filtrosLocales={filtrosLocales}
        onFiltroLocal={(campo, valor) => setFiltrosLocales((actual) => ({ ...actual, [campo]: valor }))}
        estadoPagina={estadoPagina} onEstadoPagina={cambiarEstado} onLimpiar={limpiarFiltros}
      />
    </main>
    <ModalEnvio abierto={modal === 'envio'} onCerrar={() => setModal(null)} onEnviar={enviar} enviando={procesando} />
    <ModalAnulacion abierto={modal === 'anular'} onCerrar={() => setModal(null)} onAnular={anular} enviando={procesando} />
    {mensaje && <div className="toast-message" role="status" aria-live="polite">{mensaje}</div>}
  </div>;
}

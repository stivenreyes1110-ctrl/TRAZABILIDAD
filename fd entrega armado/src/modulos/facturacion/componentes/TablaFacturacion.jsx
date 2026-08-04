import { ChevronLeft, ChevronRight, FilterX, Search } from 'lucide-react';
import { useMemo } from 'react';

const columnas = [
  { key: 'FACTURA', label: 'Factura', api: 'factura' },
  { key: 'FECHA_FACTURA', label: 'Fecha factura', api: 'fecha', control: 'date' },
  { key: 'VALOR_TOTAL', label: 'Valor' },
  { key: 'PLAN_BENEFICIOS', label: 'Entidad' },
  { key: 'RADICADO', alterna: 'RADICADOO', label: 'Radicado', api: 'radicado' },
  { key: 'FECHA_RADICADO', label: 'Fecha radicado' },
  { key: 'ESTADO_RADICADO', label: 'Estado radicado' },
  { key: 'ESTADO', label: 'Entrega' },
  { key: 'FECHA_ENVIO', label: 'Fecha entrega' },
  { key: 'OBSERVA', alterna: 'OBSERVACIONES', label: 'Observación' },
  { key: 'LAANULACION', label: 'Anulación' },
  {
    key: 'ESTADO_RIPS', label: 'Estado RIPS', api: 'estadoRips', control: 'select',
    opciones: [
      ['', 'Todos'], ['0', 'Registrado'], ['1', 'Válido'], ['2', 'Rechazado'],
      ['3', 'Inválido'], ['4', 'Derogado'],
    ],
  },
];

const fecha = (valor) => valor ? new Date(valor).toLocaleString('es-CO', { dateStyle: 'short', timeStyle: 'short' }) : '—';
const moneda = (valor) => Number(valor || 0).toLocaleString('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });
const estadoClase = (valor = '') => `status status-${String(valor).toLowerCase().replaceAll(' ', '-')}`;
const texto = (valor) => String(valor ?? '').toLocaleLowerCase('es-CO');

export default function TablaFacturacion({
  registros, cargando, error, pagina, onPagina, puedeSiguiente, vista,
  filtrosApi, onFiltroApi, onBuscarApi, filtrosLocales, onFiltroLocal,
  estadoPagina, onEstadoPagina, onLimpiar,
}) {
  const visibles = useMemo(() => registros.filter((item) => {
    const coincideEstado = estadoPagina === 'todos'
      || (estadoPagina === 'confirmadas' && texto(item.ESTADO_RADICADO).includes('confirmado'))
      || (estadoPagina === 'devoluciones' && (texto(item.ESTADO_RADICADO).includes('anulado') || texto(item.ESTADO).includes('anulado')));
    if (!coincideEstado) return false;
    return columnas.every(({ key, alterna, api }) => {
      if (api) return true;
      const filtro = texto(filtrosLocales[key]);
      return !filtro || texto(item[key] ?? item[alterna]).includes(filtro);
    });
  }), [registros, filtrosLocales, estadoPagina]);

  const valorFiltro = (columna) => columna.api
    ? filtrosApi[columna.api]
    : filtrosLocales[columna.key] || '';

  const cambiarFiltro = (columna, valor) => {
    if (columna.api) onFiltroApi(columna.api, valor);
    else onFiltroLocal(columna.key, valor);
  };

  return (
    <section className="support-animated-table">
      <header className="table-toolbar">
        <div>
          <h2>{vista === 'radicacion' ? 'Entregas a radicación' : 'Facturas registradas'}</h2>
          <p>{visibles.length} de {registros.length} registros visibles en esta página.</p>
        </div>
        {vista === 'generales' && <div className="status-tabs" aria-label="Filtrar estado de la página">
          <button className={estadoPagina === 'todos' ? 'active' : ''} onClick={() => onEstadoPagina('todos')}>Todas</button>
          <button className={estadoPagina === 'confirmadas' ? 'active' : ''} onClick={() => onEstadoPagina('confirmadas')}>Confirmadas</button>
          <button className={estadoPagina === 'devoluciones' ? 'active' : ''} onClick={() => onEstadoPagina('devoluciones')}>Devoluciones</button>
        </div>}
        <button className="clear-filters" onClick={onLimpiar}><FilterX size={15} /> Limpiar</button>
        <div className="pagination">
          <button onClick={() => onPagina(pagina - 1)} disabled={pagina === 1} aria-label="Página anterior"><ChevronLeft /></button>
          <span>{pagina}</span>
          <button onClick={() => onPagina(pagina + 1)} disabled={!puedeSiguiente} aria-label="Página siguiente"><ChevronRight /></button>
        </div>
      </header>
      <form className="api-filter-bar" onSubmit={onBuscarApi}>
        <Search size={15} />
        <span>Factura, fecha, radicado y Estado RIPS consultan toda la base de datos.</span>
        <button type="submit">Aplicar consulta</button>
      </form>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>{columnas.map(({ key, label }) => <th key={key}>{label}</th>)}</tr>
            <tr className="column-filters">
              {columnas.map((columna) => <th key={columna.key}>
                {columna.control === 'select' ? <select
                  value={valorFiltro(columna)}
                  onChange={(e) => cambiarFiltro(columna, e.target.value)}
                  aria-label={`Filtrar por ${columna.label}`}
                >
                  {columna.opciones.map(([valor, etiqueta]) => <option key={valor} value={valor}>{etiqueta}</option>)}
                </select> : <input
                  type={columna.control || 'text'}
                  value={valorFiltro(columna)}
                  onChange={(e) => cambiarFiltro(columna, e.target.value)}
                  onKeyDown={(e) => columna.api && e.key === 'Enter' && onBuscarApi(e)}
                  placeholder={columna.api ? `Consultar ${columna.label.toLowerCase()}` : 'Filtrar página'}
                  aria-label={`Filtrar por ${columna.label}`}
                />}
              </th>)}
            </tr>
          </thead>
          <tbody>
            {cargando && <tr><td colSpan={columnas.length} className="table-state"><span className="spinner" /> Consultando facturas…</td></tr>}
            {!cargando && error && <tr><td colSpan={columnas.length} className="table-state error">{error}</td></tr>}
            {!cargando && !error && !visibles.length && <tr><td colSpan={columnas.length} className="table-state">No hay registros que coincidan con los filtros actuales.</td></tr>}
            {!cargando && !error && visibles.map((item, index) => <tr key={`${item.FACTURA}-${index}`}>
              <td className="primary-cell">{item.FACTURA || '—'}</td>
              <td>{fecha(item.FECHA_FACTURA)}</td>
              <td className="value-cell">{moneda(item.VALOR_TOTAL)}</td>
              <td>{item.PLAN_BENEFICIOS || '—'}</td>
              <td>{item.RADICADO || item.RADICADOO || '—'}</td>
              <td>{fecha(item.FECHA_RADICADO)}</td>
              <td><span className={estadoClase(item.ESTADO_RADICADO)}>{item.ESTADO_RADICADO || 'No registrado'}</span></td>
              <td><span className={estadoClase(item.ESTADO)}>{item.ESTADO || 'Pendiente'}</span></td>
              <td>{fecha(item.FECHA_ENVIO)}</td>
              <td>{item.OBSERVA || item.OBSERVACIONES || '—'}</td>
              <td>{fecha(item.LAANULACION)}</td>
              <td><span className={estadoClase(item.ESTADO_RIPS)}>{item.ESTADO_RIPS || '—'}</span></td>
            </tr>)}
          </tbody>
        </table>
      </div>
    </section>
  );
}

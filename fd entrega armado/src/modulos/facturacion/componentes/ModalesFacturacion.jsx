import { AlertTriangle, Send, X } from 'lucide-react';

export function ModalEnvio({ abierto, onCerrar, onEnviar, enviando }) {
  const enviar = (e) => {
    e.preventDefault();
    const datos = new FormData(e.currentTarget);
    onEnviar({ facturas: datos.get('facturas'), radicado: datos.get('radicado'), clave: datos.get('clave') });
  };
  if (!abierto) return null;
  return <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onCerrar()} onKeyDown={(e) => e.key === 'Escape' && onCerrar()}>
    <section className="support-modal" role="dialog" aria-modal="true" aria-labelledby="titulo-envio">
      <header className="support-modal-header"><div><span>Confirmación institucional</span><h2 id="titulo-envio">Preparar entrega de facturas</h2></div><button onClick={onCerrar} aria-label="Cerrar"><X /></button></header>
      <form onSubmit={enviar}>
        <div className="modal-body">
          <label>Facturas separadas por comas<textarea name="facturas" required autoFocus placeholder="NSB0001, NSB0002, NSB0003" /></label>
          <label>Número de radicado<input name="radicado" required placeholder="Ingresa el radicado" /></label>
          <label>Contraseña de autorización<input name="clave" type="password" required placeholder="••••••••••" /></label>
        </div>
        <footer><button type="button" className="secondary-button" onClick={onCerrar}>Cancelar</button><button className="support-primary-button" disabled={enviando}><Send size={16} /> {enviando ? 'Enviando…' : 'Confirmar envío'}</button></footer>
      </form>
    </section>
  </div>;
}

export function ModalAnulacion({ abierto, onCerrar, onAnular, enviando }) {
  const enviar = (e) => {
    e.preventDefault();
    const datos = new FormData(e.currentTarget);
    onAnular({ facturas: datos.get('facturas'), observaciones: datos.get('observaciones'), clave: datos.get('clave') });
  };
  if (!abierto) return null;
  return <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onCerrar()} onKeyDown={(e) => e.key === 'Escape' && onCerrar()}>
    <section className="support-modal danger-modal" role="dialog" aria-modal="true" aria-labelledby="titulo-anulacion">
      <header className="support-modal-header"><div><span>Acción restringida</span><h2 id="titulo-anulacion">Anular paquete radicado</h2></div><button onClick={onCerrar} aria-label="Cerrar"><X /></button></header>
      <form onSubmit={enviar}>
        <div className="modal-body">
          <p className="warning"><AlertTriangle /> Esta operación registra la fecha y el motivo de anulación.</p>
          <label>Facturas por anular<textarea name="facturas" required autoFocus placeholder="Facturas separadas por comas" /></label>
          <label>Motivo<input name="observaciones" required placeholder="Ej. Falta de soportes" /></label>
          <label>Contraseña de autorización<input name="clave" type="password" required placeholder="••••••••••" /></label>
        </div>
        <footer><button type="button" className="secondary-button" onClick={onCerrar}>Cancelar</button><button className="danger-button" disabled={enviando}>{enviando ? 'Anulando…' : 'Anular facturas'}</button></footer>
      </form>
    </section>
  </div>;
}

import { Activity, CircleX, ReceiptText, Send } from 'lucide-react';

export default function EncabezadoFacturacion({ actualizado, vista, onEnvio, onAnular }) {
  const esRadicacion = vista === 'radicacion';
  return (
    <header className="support-hero">
      <div className="support-orb support-orb-one" />
      <div className="support-orb support-orb-two" />
      <div className="hero-content">
        <div className="hero-icon"><ReceiptText /></div>
        <div className="hero-copy">
          <span className="eyebrow">{esRadicacion ? 'Centro de radicación' : 'Centro de facturación'}</span>
          <h1>{esRadicacion ? 'Entrega a radicación' : 'Facturas generales'}</h1>
          <p>{esRadicacion ? 'Consulta, verifica y registra la entrega institucional de facturas.' : 'Consulta y filtra las facturas registradas en el sistema institucional.'}</p>
          <span className="service-status"><Activity size={12} /> Servicio disponible · {actualizado}</span>
        </div>
        {esRadicacion && <div className="hero-actions">
          <button className="hero-danger-button" onClick={onAnular}><CircleX size={17} /> Anular paquete</button>
          <button className="support-primary-button" onClick={onEnvio}>
            <span><Send size={18} /></span>
            <div>Preparar envío<small>Entrega masiva</small></div>
          </button>
        </div>}
      </div>
    </header>
  );
}

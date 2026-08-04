import {
  Building2, ChevronLeft, LogOut, PackageCheck, ReceiptText,
} from 'lucide-react';

const opciones = [
  { id: 'generales', label: 'Facturas generales', icono: ReceiptText },
  { id: 'radicacion', label: 'Radicación', icono: PackageCheck },
];

export default function Sidebar({ vista, onVista, colapsado, onColapsar }) {
  return (
    <aside className={`sidebar ${colapsado ? 'sidebar-collapsed' : ''}`}>
      <div className="brand">
        <img src="/logo-belen.png" alt="" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
        <span className="brand-symbol"><Building2 size={27} /></span>
        <div><strong>CLÍNICA BELÉN</strong><small>DE FUSAGASUGÁ</small></div>
        <button className="collapse-button" onClick={onColapsar} aria-label="Contraer menú"><ChevronLeft /></button>
      </div>
      <div className="user-card">
        <span className="avatar">FA</span>
        <div><strong>ÁREA DE FACTURACIÓN</strong><small>Gestión institucional</small></div>
      </div>
      <p className="sidebar-label">Módulo</p>
      <nav>
        {opciones.map(({ id, label, icono: Icono }) => (
          <button key={id} className={vista === id ? 'active' : ''} onClick={() => onVista(id)} aria-label={label} title={label}>
            <Icono size={18} /><span>{label}</span>
          </button>
        ))}
      </nav>
      <button className="logout" disabled title="Disponible al integrar autenticación"><LogOut size={17} /><span>Cerrar sesión</span></button>
    </aside>
  );
}

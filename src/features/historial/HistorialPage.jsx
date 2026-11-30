import { useState } from 'react';
import Pantalla from '../../components/ui/Pantalla.jsx';
import Ventana from '../../components/ui/Ventana.jsx';
import CopiaSeguridad from '../../components/datos/CopiaSeguridad.jsx';
import DiaAnterior from './DiaAnterior.jsx';
import HoyDetalle from './HoyDetalle.jsx';
import { useHistorial } from './useHistorial.js';

/** Hoy con todo su detalle; los días anteriores, resumidos por orden de importancia */
export default function HistorialPage() {
  const [limite, setLimite] = useState(7);
  const { hoy, anteriores, hayMas } = useHistorial(limite);

  return (
    <Pantalla antetitulo="Historial" titulo="Tu diario de" destacado="tomates" entradilla="Hoy, sesión a sesión. Los días anteriores, resumidos: primero Memorizar, que es lo que entrena tu memoria.">
      <Ventana titulo="Hoy, sesión a sesión" color="coral" ancha>
        <HoyDetalle tomates={hoy.tomates} />
      </Ventana>
      <Ventana titulo="Días anteriores" color="violeta">
        {anteriores.length === 0 && <p className="nota">Aquí aparecerá el resumen de cada día que estudies.</p>}
        <ul className="lista-limpia">
          {anteriores.map((d) => (
            <DiaAnterior key={d.clave} dia={d.dia} tomates={d.tomates} />
          ))}
        </ul>
        {hayMas && (
          <button type="button" className="boton boton--secundario boton--peque" onClick={() => setLimite((l) => l + 7)}>
            Ver 7 días más
          </button>
        )}
      </Ventana>
      <Ventana titulo="Copia de seguridad" color="azul">
        <CopiaSeguridad />
      </Ventana>
    </Pantalla>
  );
}

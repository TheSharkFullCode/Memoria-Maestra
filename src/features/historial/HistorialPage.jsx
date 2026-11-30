import { useState } from 'react';
import { Link } from 'react-router-dom';
import Escena from '../../components/ui/Escena.jsx';
import Pantalla from '../../components/ui/Pantalla.jsx';
import Pieza from '../../components/ui/Pieza.jsx';
import Ventana from '../../components/ui/Ventana.jsx';
import CopiaSeguridad from '../../components/datos/CopiaSeguridad.jsx';
import DiaHistorial from './DiaHistorial.jsx';
import { useHistorial } from './useHistorial.js';

/** Todas tus sesiones, día a día, con lo que recordaste al cerrar cada tomate */
export default function HistorialPage() {
  const [limite, setLimite] = useState(7);
  const { dias, hayMas } = useHistorial(limite);

  return (
    <Pantalla antetitulo="Historial" titulo="Tu diario de" destacado="tomates" entradilla="Cada sesión guardada: cuándo, a qué modo fue cada minuto y qué recordaste.">
      <Ventana titulo="Día a día" color="coral">
        {dias.length === 0 && (
          <p className="nota">
            <Pieza nombre="tomate-pomodoro" tam="sm" decorativa /> Aún no hay tomates. <Link to="/">Empieza el primero en Hoy</Link>.
          </p>
        )}
        {dias.map((d) => (
          <DiaHistorial key={d.clave} dia={d.dia} tomates={d.tomates} />
        ))}
        {hayMas && (
          <button type="button" className="boton boton--secundario" onClick={() => setLimite((l) => l + 14)}>
            Ver más días
          </button>
        )}
      </Ventana>
      <Ventana titulo="Copia de seguridad" color="azul">
        <Escena nombre="escritorio-estudio" />
        <CopiaSeguridad />
      </Ventana>
    </Pantalla>
  );
}

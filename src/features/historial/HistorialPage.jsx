import { useState } from 'react';
import Pantalla from '../../components/ui/Pantalla.jsx';
import Ventana from '../../components/ui/Ventana.jsx';
import CopiaSeguridad from '../../components/datos/CopiaSeguridad.jsx';
import DiaHistorial from './DiaHistorial.jsx';
import { useHistorial } from './useHistorial.js';
import styles from './DiaHistorial.module.css';

/** Tu diario: cada día con sus asignaturas (horario cumplido o no), lo que apuntaste, la conexión y las sesiones */
export default function HistorialPage() {
  const [limite, setLimite] = useState(7);
  const { hoy, anteriores, hayMas, sesiones, ahora } = useHistorial(limite);

  return (
    <Pantalla antetitulo="Historial" titulo="Tu diario de" destacado="deberes" entradilla="Cada día con su nota: el anillo es tu horario cumplido y cada tomate de color es una asignatura. Abre «Ver qué hiciste» para el detalle.">
      <Ventana titulo="Hoy" color="coral" ancha>
        <DiaHistorial dia={hoy.dia} tomates={hoy.tomates} sesiones={sesiones} ahora={ahora} hoy />
      </Ventana>
      <Ventana titulo="Días anteriores" color="violeta" ancha>
        {anteriores.length === 0 && <p className="nota">Aquí aparecerá cada día que estudies.</p>}
        <ul className={styles.rejilla}>
          {anteriores.map((d) => (
            <DiaHistorial key={d.clave} dia={d.dia} tomates={d.tomates} sesiones={sesiones} ahora={ahora} />
          ))}
        </ul>
        {hayMas && (
          <button type="button" className="boton boton--secundario boton--peque" onClick={() => setLimite((l) => l + 7)}>
            Ver 7 días más
          </button>
        )}
      </Ventana>
      <Ventana titulo="Copia de seguridad y nube" color="azul">
        <CopiaSeguridad />
      </Ventana>
    </Pantalla>
  );
}

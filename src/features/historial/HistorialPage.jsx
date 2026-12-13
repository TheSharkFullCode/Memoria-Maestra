import { useState } from 'react';
import CopiaSeguridad from '../../components/datos/CopiaSeguridad.jsx';
import Pantalla from '../../components/ui/Pantalla.jsx';
import Ventana from '../../components/ui/Ventana.jsx';
import Constancia from './Constancia.jsx';
import EntradaDia from './EntradaDia.jsx';
import { useHistorial } from './useHistorial.js';
import styles from './Diario.module.css';

/** Tu diario: la constancia de 4 semanas y, día a día, cuánto, a qué hora, en qué asignatura y qué apuntaste */
export default function HistorialPage() {
  const [limite, setLimite] = useState(7);
  const { hoy, entradas, hayMas, constancia } = useHistorial(limite);

  return (
    <Pantalla antetitulo="Historial" titulo="Tu diario de" destacado="estudio" entradilla="Una fila por día: cómo fue, cuánto foco, a qué hora y en qué asignatura. Pulsa un día con 📝 para ver lo que apuntaste.">
      <Constancia datos={constancia} />
      <Ventana titulo="Día a día" color="violeta" ancha>
        <ol className={styles.diario}>
          <li className={styles.cabecera} aria-hidden="true">
            <span>Día</span><span>Cómo fue</span><span>Foco</span>
            <span className={styles.horas}><span>6 h</span><span>12 h</span><span>18 h</span><span>24 h</span></span>
            <span>Asignaturas</span><span>Notas</span>
          </li>
          <EntradaDia dia={hoy} hoy />
          {entradas.map((e) =>
            e.tipo === 'hueco' ? (
              <li key={e.clave} className={styles.hueco}>{e.dias} {e.dias === 1 ? 'día' : 'días'} sin foco</li>
            ) : (
              <EntradaDia key={e.clave} dia={e} />
            ),
          )}
        </ol>
        {hayMas ? (
          <button type="button" className="boton boton--secundario boton--peque" onClick={() => setLimite((l) => l + 7)}>
            Ver 7 días más
          </button>
        ) : null}
      </Ventana>
      <Ventana titulo="Copia de seguridad y nube" color="azul">
        <CopiaSeguridad />
      </Ventana>
    </Pantalla>
  );
}

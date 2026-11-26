import { useState } from 'react';
import { buscarModo } from '../../hooks/useContenido.js';
import { useRegistro } from '../../hooks/useRegistro.js';
import { aMinutos, formatearHora, formatearMinutos } from '../../utils/tiempo.js';
import styles from './FilaTomate.module.css';

/** Un tomate del historial: horas, estado, minutos por modo, materia y lo que recordaste */
export default function FilaTomate({ tomate }) {
  const { borrarTomate } = useRegistro();
  const [confirmar, setConfirmar] = useState(false);

  return (
    <li className={styles.fila}>
      <div className={styles.cabeza}>
        <strong>{formatearHora(tomate.inicio)} – {formatearHora(tomate.fin)}</strong>
        <span className="nota">{tomate.completo ? '🍅 Completo' : '⏸ Parado antes de tiempo'}</span>
        {tomate.materia && <span className={styles.materia}>{tomate.materia}</span>}
      </div>
      <div className={styles.tramos}>
        {tomate.tramos.map((tramo) => {
          const modo = buscarModo(tramo.modo);
          return (
            <span key={tramo.inicio} className={styles.tramo} data-color={modo.color}>
              {modo.nombre} · {formatearMinutos(aMinutos(tramo.fin - tramo.inicio))}
            </span>
          );
        })}
      </div>
      {tomate.nota && <p className={styles.nota}>📝 {tomate.nota}</p>}
      <button type="button" className={styles.borrar} onClick={() => (confirmar ? borrarTomate(tomate.id) : setConfirmar(true))}>
        {confirmar ? '¿Seguro? Pulsa otra vez para borrar' : 'Borrar'}
      </button>
    </li>
  );
}

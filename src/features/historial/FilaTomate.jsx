import { useState } from 'react';
import { buscarAsignatura, useModos } from '../../hooks/useContenido.js';
import { useRegistro } from '../../hooks/useRegistro.js';
import { reparto } from '../../utils/historial.js';
import { formatearHora } from '../../utils/tiempo.js';
import RepartoModos from './RepartoModos.jsx';
import styles from './FilaTomate.module.css';

/** Una sesión: horas, si fue completa, a qué modo fue cada minuto y lo que recordaste */
export default function FilaTomate({ tomate }) {
  const { borrarTomate } = useRegistro();
  const modos = useModos();
  const [confirmar, setConfirmar] = useState(false);

  return (
    <li className={`${styles.fila} ${tomate.completo ? styles.completo : ''}`}>
      <div className={styles.cabeza}>
        <strong>
          {formatearHora(tomate.inicio)} – {formatearHora(tomate.fin)}
        </strong>
        <span className={styles.estado}>{tomate.completo ? '🍅 Completo' : '⏸ A medias'}</span>
      </div>
      {(tomate.asignatura || tomate.materia) && (
        <span className={styles.materia}>{[buscarAsignatura(tomate.asignatura)?.corto, tomate.materia].filter(Boolean).join(' · ')}</span>
      )}
      <RepartoModos reparto={reparto([tomate], modos)} conBarra={false} />
      {tomate.nota && <p className={styles.nota}>📝 {tomate.nota}</p>}
      <button type="button" className={styles.borrar} onClick={() => (confirmar ? borrarTomate(tomate.id) : setConfirmar(true))}>
        {confirmar ? '¿Seguro? Pulsa otra vez' : 'Borrar'}
      </button>
    </li>
  );
}

import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useMarca } from '../../hooks/useContenido.js';
import { usePomodoro } from '../../hooks/usePomodoro.js';
import { useRestante } from '../../hooks/useRestante.js';
import { formatearReloj } from '../../utils/tiempo.js';
import Pieza from '../ui/Pieza.jsx';
import styles from './MiniTomate.module.css';

/** El tomate en marcha, visible desde cualquier página. También pone el tiempo en la pestaña */
export default function MiniTomate() {
  const { estado } = usePomodoro();
  const { restante } = useRestante(estado);
  const { nombre } = useMarca();
  const enMarcha = estado.fase !== 'parado';
  const icono = estado.fase === 'descanso' ? '☕' : '🍅';
  const reloj = formatearReloj(restante);

  useEffect(() => {
    document.title = enMarcha ? `${icono} ${reloj} · ${nombre}` : nombre;
  }, [enMarcha, icono, reloj, nombre]);

  if (!enMarcha) return null;
  return (
    <Link to="/" className={styles.mini} data-color={estado.fase === 'descanso' ? 'menta' : 'coral'}>
      <Pieza nombre={estado.fase === 'descanso' ? 'taza' : 'tomate-pomodoro'} tam="sm" decorativa />
      <span className={styles.reloj}>{estado.pausado ? 'Pausa' : reloj}</span>
    </Link>
  );
}

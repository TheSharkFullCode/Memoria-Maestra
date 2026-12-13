import Pieza from '../../components/ui/Pieza.jsx';
import { useNiveles } from '../../hooks/useContenido.js';
import styles from './CaminoNiveles.module.css';

/** Los 5 niveles como un camino: los ganados encendidos, el tuyo resaltado con su avance y los que faltan apagados con 🔒 */
export default function CaminoNiveles({ puntos, actual }) {
  const niveles = useNiveles();

  return (
    <ol className={styles.camino} aria-label="Camino de niveles">
      {niveles.map((n, i) => {
        const numero = i + 1;
        const estado = numero < actual ? 'ganado' : numero === actual ? 'actual' : 'bloqueado';
        const siguiente = niveles[i + 1];
        const avance = estado === 'actual' && siguiente ? ((puntos - n.desde) / (siguiente.desde - n.desde)) * 100 : estado === 'ganado' || !siguiente ? 100 : 0;
        return (
          <li key={n.nombre} className={styles.paso} data-estado={estado} style={{ '--avance': `${avance}%` }}>
            <span className={styles.icono}>
              <Pieza nombre={n.pieza} tam="sm" decorativa />
              {estado === 'bloqueado' ? <span className={styles.candado} aria-hidden="true">🔒</span> : null}
            </span>
            <span className={styles.nombre}>{n.nombre}</span>
            <span className={styles.desde}>{estado === 'ganado' ? '✓ conseguido' : `${n.desde} pts`}</span>
            <span className="sr-only">{estado === 'ganado' ? 'conseguido' : estado === 'actual' ? 'tu nivel' : 'por conseguir'}</span>
          </li>
        );
      })}
    </ol>
  );
}

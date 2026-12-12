import Pieza from '../../components/ui/Pieza.jsx';
import { contarCopas, copaMasCerca } from '../../utils/copas.js';
import { formatearDecimal, formatearMinutos } from '../../utils/tiempo.js';
import CopaModo from './CopaModo.jsx';
import styles from './Vitrina.module.css';

/**
 * Tus copas ACUMULADAS (las que ya tienes): cada tomate suma para siempre y una copa ganada no se pierde.
 * Las que aún no tienes salen como reto al lado de «Tu semana en números».
 */
export default function Vitrina({ copas }) {
  const ganadas = contarCopas(copas);
  const cerca = copaMasCerca(copas);

  return (
    <div className={styles.vitrina}>
      <p className={styles.titulo}>
        <Pieza nombre="trofeo" tam="sm" decorativa /> <strong>{ganadas}</strong> {ganadas === 1 ? 'copa ganada' : 'copas ganadas'} para siempre
      </p>
      {cerca && (
        <p className={styles.cerca} data-color={cerca.modo.color}>
          🎯 La más cerca: <strong>{cerca.siguiente.medalla} {cerca.siguiente.nombre} en {cerca.modo.nombre}</strong>. Te faltan{' '}
          {formatearDecimal(cerca.falta)} tomates ({formatearMinutos(cerca.faltaMinutos)} de foco en ese modo).
        </p>
      )}
      <ul className={styles.copas}>
        {copas.filter((c) => c.actual).map((c) => (
          <CopaModo key={c.modo.id} copa={c} />
        ))}
      </ul>
      <p className="nota">Niveles: 🥉 5 · 🥈 15 · 🥇 30 · 💎 60 · 👑 100 tomates acumulados por modo. Cuenta todo, también los tomates a medias.</p>
    </div>
  );
}

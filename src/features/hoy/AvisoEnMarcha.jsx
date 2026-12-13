import styles from './HorarioHoy.module.css';

/** Con un tomate en marcha: a qué bloque del horario va a contar, o cómo apuntarlo a uno si no cuenta para ninguno */
export default function AvisoEnMarcha({ bloque }) {
  return (
    <p className={styles.enMarcha} role="status">
      🍅 {bloque
        ? `Tomate en marcha: contará para ${bloque.materia?.corto ?? 'este bloque'} de las ${bloque.inicio}.`
        : 'Tomate en marcha sin bloque del horario. Pulsa «Contar aquí» en el bloque al que corresponde.'}
    </p>
  );
}

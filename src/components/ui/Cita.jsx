import styles from './Cita.module.css';

/** Una frase de Brian Tracy con su fuente */
export default function Cita({ frase }) {
  return (
    <figure className={styles.cita}>
      <blockquote className="lema">«{frase.texto}»</blockquote>
      <figcaption className="nota">
        — Brian Tracy{frase.fuente !== 'atribuida' ? `, ${frase.fuente}` : ' (atribuida)'}
      </figcaption>
    </figure>
  );
}

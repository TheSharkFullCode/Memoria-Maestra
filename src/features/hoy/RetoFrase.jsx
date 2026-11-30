import { useState } from 'react';
import Cita from '../../components/ui/Cita.jsx';
import PruebaFrase from './PruebaFrase.jsx';
import styles from './RetoFrase.module.css';

const PASOS = ['Léela en voz alta', 'Escríbela sin mirar', '¡Reto cumplido!'];

/** Los 3 pasos del reto: leer, escribir de memoria y superarlo */
export default function RetoFrase({ frase, memorizada, alCumplir }) {
  const [fase, setFase] = useState(0);
  const cumplir = () => {
    setFase(2);
    alCumplir();
  };

  return (
    <div className={styles.reto} data-fase={fase}>
      <ol className={styles.pasos}>
        {PASOS.map((paso, i) => (
          <li key={paso} className={i < fase || fase === 2 ? styles.hecho : i === fase ? styles.actual : ''}>
            <span>{i < fase || fase === 2 ? '✓' : i + 1}</span> {paso}
          </li>
        ))}
      </ol>
      {fase === 1 ? (
        <PruebaFrase frase={frase} alCumplir={cumplir} alVolver={() => setFase(0)} />
      ) : (
        <Cita frase={frase} />
      )}
      {fase === 0 && (
        <button type="button" className="boton boton--primario boton--peque" onClick={() => setFase(1)}>
          🧠 Ya la leí: ponme a prueba
        </button>
      )}
      {fase === 0 && memorizada && <p className={styles.ya}>⭐ Ya la memorizaste antes. ¡Repásala!</p>}
      {fase === 2 && <p className={styles.cumplido}>🏆 ¡Reto cumplido! Esta frase ya es tuya.</p>}
    </div>
  );
}

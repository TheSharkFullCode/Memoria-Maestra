import { useState } from 'react';
import { FRASES } from '../data/frases.js';
import { DIA_MS } from '../utils/fechas.js';

/** La frase de Brian Tracy del día (cambia sola cada día) y un botón para ver otra */
export function useFrase() {
  const [indice, setIndice] = useState(() => Math.floor(Date.now() / DIA_MS) % FRASES.length);
  const otra = () => setIndice((i) => (i + 1) % FRASES.length);
  return { frase: FRASES[indice], otra };
}

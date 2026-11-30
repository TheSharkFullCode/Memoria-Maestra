import { useMemo } from 'react';
import { CLAVES } from '../data/config.js';
import { FRASES } from '../data/frases.js';
import { apuntar, bloqueFrase, contarRetos, faltaParaCambio, fraseQueToca, yaMemorizada } from '../utils/reto-frase.js';
import { useAhora } from './useAhora.js';
import { useLocalStorage } from './useLocalStorage.js';

/** El reto de la frase: cambia sola cada 3 horas, puedes pedir otra y apunta las que memorizas */
export function useFrase() {
  const ahora = useAhora(30_000);
  const [elegida, setElegida] = useLocalStorage(CLAVES.frase, {});
  const [retos, setRetos] = useLocalStorage(CLAVES.retos, {});

  return useMemo(() => {
    const frase = fraseQueToca(FRASES, ahora, elegida);
    const bloque = bloqueFrase(ahora);
    return {
      frase,
      cambiaEn: faltaParaCambio(ahora),
      memorizada: yaMemorizada(retos, frase.texto),
      cuenta: contarRetos(retos, ahora),
      otra: () => setElegida((e) => ({ bloque, extra: (e.bloque === bloque ? e.extra : 0) + 1 })),
      cumplir: () => setRetos((r) => apuntar(r, frase.texto, Date.now())),
    };
  }, [ahora, elegida, retos, setElegida, setRetos]);
}

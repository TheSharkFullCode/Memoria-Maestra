import { useEffect, useState } from 'react';

/** La hora actual (timestamp), que se actualiza sola cada «intervalo» milisegundos */
export function useAhora(intervalo = 1000) {
  const [ahora, setAhora] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setAhora(Date.now()), intervalo);
    return () => clearInterval(id);
  }, [intervalo]);

  return ahora;
}

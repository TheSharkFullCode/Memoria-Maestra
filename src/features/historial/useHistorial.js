import { useMemo } from 'react';
import { useRegistro } from '../../hooks/useRegistro.js';
import { claveDia } from '../../utils/fechas.js';

/** Los tomates agrupados por día, del más reciente al más antiguo: [{ clave, dia, tomates }] */
export function useHistorial(limiteDias) {
  const { tomates } = useRegistro();

  return useMemo(() => {
    const grupos = new Map();
    for (const tomate of [...tomates].sort((a, b) => b.inicio - a.inicio)) {
      const clave = claveDia(tomate.inicio);
      if (!grupos.has(clave)) grupos.set(clave, { clave, dia: new Date(tomate.inicio), tomates: [] });
      grupos.get(clave).tomates.push(tomate);
    }
    const todos = [...grupos.values()];
    return { dias: todos.slice(0, limiteDias), hayMas: todos.length > limiteDias };
  }, [tomates, limiteDias]);
}

import { useMemo } from 'react';
import { useAhora } from '../../hooks/useAhora.js';
import { useAsignaturas } from '../../hooks/useContenido.js';
import { useRegistro } from '../../hooks/useRegistro.js';
import { inicioDia, sumarDias } from '../../utils/fechas.js';
import { fichasDelTema, GENERAL, pestanasTemas } from '../../utils/fichas-temas.js';

/** Las fichas del tema elegido, las pestañas de temas y los temas para crear fichas */
export function useFichasTema(tema) {
  const { fichas } = useRegistro();
  const asignaturas = useAsignaturas();
  const ahora = useAhora(60_000);

  return useMemo(() => {
    const finHoy = sumarDias(inicioDia(ahora), 1);
    return {
      fichas: fichasDelTema(fichas, tema),
      pestanas: pestanasTemas(asignaturas, fichas, finHoy),
      temas: [...asignaturas, GENERAL],
      finHoy,
    };
  }, [fichas, asignaturas, tema, ahora]);
}

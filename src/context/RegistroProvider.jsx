import { useMemo } from 'react';
import { useConexion } from '../hooks/useConexion.js';
import { useFichas } from '../hooks/useFichas.js';
import { useHistorico } from '../hooks/useHistorico.js';
import { useHorarioGuardado } from '../hooks/useHorarioGuardado.js';
import { useMisFrases } from '../hooks/useMisFrases.js';
import { useObjetivos } from '../hooks/useObjetivos.js';
import { useRitualDiario } from '../hooks/useRitualDiario.js';
import { useTomates } from '../hooks/useTomates.js';
import { RegistroContext } from './contextos.js';

/** Une los ocho almacenes de datos en un solo contexto (inversión de dependencias) */
export default function RegistroProvider({ children }) {
  const tomates = useTomates();
  const conexion = useConexion();
  const objetivos = useObjetivos();
  const fichas = useFichas();
  const ritual = useRitualDiario();
  const frases = useMisFrases();
  const historico = useHistorico();
  const horario = useHorarioGuardado();

  const valor = useMemo(
    () => ({ ...tomates, ...conexion, ...objetivos, ...fichas, ...ritual, ...frases, ...historico, ...horario }),
    [tomates, conexion, objetivos, fichas, ritual, frases, historico, horario],
  );

  return <RegistroContext.Provider value={valor}>{children}</RegistroContext.Provider>;
}

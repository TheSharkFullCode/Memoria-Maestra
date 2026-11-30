import { useMemo } from 'react';
import { useConexion } from '../hooks/useConexion.js';
import { useFichas } from '../hooks/useFichas.js';
import { useObjetivos } from '../hooks/useObjetivos.js';
import { useRitualDiario } from '../hooks/useRitualDiario.js';
import { useTomates } from '../hooks/useTomates.js';
import { RegistroContext } from './contextos.js';

/** Une los cinco almacenes de datos en un solo contexto (inversión de dependencias) */
export default function RegistroProvider({ children }) {
  const tomates = useTomates();
  const conexion = useConexion();
  const objetivos = useObjetivos();
  const fichas = useFichas();
  const ritual = useRitualDiario();

  const valor = useMemo(
    () => ({ ...tomates, ...conexion, ...objetivos, ...fichas, ...ritual }),
    [tomates, conexion, objetivos, fichas, ritual],
  );

  return <RegistroContext.Provider value={valor}>{children}</RegistroContext.Provider>;
}

import { useContext } from 'react';
import { RegistroContext } from '../context/contextos.js';

/** Acceso a los datos guardados desde cualquier componente */
export function useRegistro() {
  const registro = useContext(RegistroContext);
  if (!registro) throw new Error('useRegistro necesita estar dentro de <RegistroProvider>');
  return registro;
}

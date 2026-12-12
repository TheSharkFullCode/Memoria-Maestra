import { useContext } from 'react';
import { NubeContext } from '../context/contextos.js';

/** Cómo está la nube: { fase, email, guardado, salir } (null si la web va sin nube) */
export const useEstadoNube = () => useContext(NubeContext);

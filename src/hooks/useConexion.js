import { useMemo } from 'react';
import { CLAVES } from '../data/config.js';
import { useLocalStorage } from './useLocalStorage.js';

const VACIA = { activa: null, sesiones: [] };

/** El cronómetro general de conexión: mide el tiempo que estás sentado, sin más */
export function useConexion() {
  const [conexion, setConexion] = useLocalStorage(CLAVES.conexion, VACIA);

  return useMemo(() => {
    const iniciar = () => {
      const ahora = Date.now();
      setConexion((c) => (c.activa ? c : { ...c, activa: ahora }));
    };
    const parar = () => {
      const ahora = Date.now();
      setConexion((c) => (c.activa ? { activa: null, sesiones: [...c.sesiones, { inicio: c.activa, fin: ahora }] } : c));
    };
    const sesiones = conexion.activa ? [...conexion.sesiones, { inicio: conexion.activa, fin: null }] : conexion.sesiones;
    return { activa: conexion.activa, sesiones, iniciarConexion: iniciar, pararConexion: parar, restaurarConexion: setConexion };
  }, [conexion, setConexion]);
}

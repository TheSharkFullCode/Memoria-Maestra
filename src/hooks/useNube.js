import { useEffect, useMemo, useState } from 'react';
import { cerrarSesion, entrar } from '../utils/nube-api.js';
import { activarCola, desactivarCola } from '../utils/nube-cola.js';
import { guardarSesion, leerSesion } from '../utils/nube-sesion.js';
import { sincronizarTodo } from '../utils/nube-sincronizar.js';

const traducir = (m) => (/invalid login/i.test(m) ? 'Email o contraseña incorrectos.' : m);
const sinPermiso = (e) => e.estado === 400 || e.estado === 401;

/**
 * La puerta a la nube: 'entrar' (login) → 'sincronizando' → 'lista'.
 * 'local' = seguir sin nube; 'error' = no se pudo sincronizar (se puede reintentar).
 */
export function useNube() {
  const [fase, setFase] = useState(() => (leerSesion() ? 'sincronizando' : 'entrar'));
  const [error, setError] = useState('');
  const [guardado, setGuardado] = useState('guardado');

  useEffect(() => {
    if (fase !== 'sincronizando') return;
    sincronizarTodo()
      .then(() => (activarCola(setGuardado), setFase('lista')))
      .catch((e) => {
        setError(traducir(e.message));
        if (sinPermiso(e)) guardarSesion(null);
        setFase(sinPermiso(e) ? 'entrar' : 'error');
      });
  }, [fase]);

  return useMemo(() => {
    const alEntrar = async (email, password) => {
      setError('');
      try {
        guardarSesion(await entrar(email.trim(), password));
        setFase('sincronizando');
      } catch (e) {
        setError(traducir(e.message));
      }
    };
    const salir = () => {
      cerrarSesion(leerSesion() ?? {});
      guardarSesion(null);
      desactivarCola();
      setFase('entrar');
    };
    const email = leerSesion()?.email ?? '';
    return { fase, error, guardado, email, entrar: alEntrar, salir, reintentar: () => setFase('sincronizando'), usarLocal: () => setFase('local') };
  }, [fase, error, guardado]);
}

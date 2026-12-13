import { useEffect, useEffectEvent, useMemo } from 'react';
import { CLAVES } from '../data/config.js';
import { crearId } from '../utils/almacen.js';
import { ESTADO_INICIAL, cambiarModo, elegirAsignatura, empezarFoco, pausar, reanudar } from '../utils/pomodoro.js';
import { contarEn } from '../utils/pomodoro-asignar.js';
import { terminarDescanso, terminarFoco } from '../utils/pomodoro-fin.js';
import { sonarAviso } from '../utils/sonido.js';
import { useLocalStorage } from './useLocalStorage.js';

/** El corazón del Pomodoro: guarda el estado, vigila el final de cada fase y expone las acciones */
export function usePomodoroMotor({ guardarTomate, iniciarConexion }) {
  const [estado, setEstado] = useLocalStorage(CLAVES.pomodoro, ESTADO_INICIAL);
  const corriendo = estado.fase !== 'parado' && !estado.pausado;

  const vencer = useEffectEvent(() => {
    if (estado.fase !== 'foco') setEstado(terminarDescanso(estado));
    else {
      const { estado: siguiente, guardar } = terminarFoco(estado);
      guardarTomate(guardar);
      setEstado(siguiente);
    }
    sonarAviso();
  });

  useEffect(() => {
    if (!corriendo) return undefined;
    const id = setInterval(() => Date.now() >= estado.finEn && vencer(), 500);
    return () => clearInterval(id);
  }, [corriendo, estado.finEn]);

  const acciones = useMemo(() => {
    const con = (transicion) => (...args) => setEstado((e) => transicion(e, ...args));
    return {
      empezar: () => {
        const [ahora, id] = [Date.now(), crearId()];
        iniciarConexion();
        setEstado((e) => empezarFoco(e, ahora, id));
      },
      pausar: () => con(pausar)(Date.now()), reanudar: () => con(reanudar)(Date.now()),
      elegirModo: (modo) => con(cambiarModo)(modo, Date.now()),
      elegirMateria: (materia) => setEstado((e) => ({ ...e, materia })),
      elegirAsignatura: (asignatura, modo) => con(elegirAsignatura)(asignatura, modo, Date.now()),
      saltarDescanso: () => setEstado(terminarDescanso),
      cerrarNota: () => setEstado((e) => ({ ...e, pendienteNota: null })),
      contarEn: (asignatura) => con(contarEn)(asignatura),
    };
  }, [setEstado, iniciarConexion]);

  return { estado, acciones, setEstado };
}

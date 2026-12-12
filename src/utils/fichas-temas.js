/* Fichas separadas por temas (una por asignatura + General), para no mezclarlas. Funciones puras. */
import { fichasDeHoy } from './leitner.js';

export const TODAS = 'todas';
export const GENERAL = { id: 'general', corto: 'General', color: 'violeta' };

/** El tema de una ficha (las fichas de antes de la v2 no tenían tema: van a General) */
export const temaDe = (ficha) => ficha.tema || GENERAL.id;

/** Las fichas de un tema ('todas' = sin filtrar) */
export const fichasDelTema = (fichas, tema) => (tema === TODAS ? fichas : fichas.filter((f) => temaDe(f) === tema));

/** Las pestañas: Todas + cada asignatura + General, con cuántas fichas tocan hoy en cada una */
export function pestanasTemas(asignaturas, fichas, finHoy) {
  const temas = [{ id: TODAS, corto: 'Todas' }, ...asignaturas, GENERAL];
  return temas.map((t) => {
    const hoy = fichasDeHoy(fichasDelTema(fichas, t.id), finHoy).length;
    return { id: t.id, texto: hoy > 0 ? `${t.corto} · ${hoy}` : t.corto };
  });
}

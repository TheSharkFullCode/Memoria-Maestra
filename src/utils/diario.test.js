import { describe, expect, it } from 'vitest';
import { asignaturasDelDia, entradasDiario, tomateEnCurso } from './diario.js';
import { lineaDia } from './linea-dia.js';

const MIN = 60_000;
const tomate = (dia, minutos, asignatura = 'a', hora = 18, extra = {}) => {
  const inicio = +new Date(2026, 11, dia, hora);
  const fin = inicio + minutos * MIN;
  return { id: `${dia}-${hora}-${asignatura}`, inicio, fin, completo: minutos >= 25, asignatura, tramos: [{ modo: 'codigo', inicio, fin }], ...extra };
};
const AHORA = +new Date(2026, 11, 13, 12); // domingo

describe('diario', () => {
  const dia = (n) => ({ clave: `d${n}`, dia: new Date(2026, 11, n), tomates: [] });

  it('mete un hueco con los días sin foco entre dos días con estudio (también desde hoy)', () => {
    const r = entradasDiario([dia(9), dia(8), dia(4)], AHORA);
    expect(r.map((e) => (e.tipo === 'hueco' ? `hueco ${e.dias}` : e.clave))).toEqual(['hueco 3', 'd9', 'd8', 'hueco 3', 'd4']);
  });

  it('suma los minutos de cada asignatura del día (las que no existen van a «Otras cosas»)', () => {
    const lista = [{ id: 'a', corto: 'A' }, { id: 'b', corto: 'B' }];
    const r = asignaturasDelDia([tomate(7, 25, 'a'), tomate(7, 20, 'a', 20), tomate(7, 10, '')], lista);
    expect(r.map((f) => [f.asignatura?.id ?? null, f.minutos])).toEqual([['a', 45], [null, 10]]);
  });

  it('pinta cada tomate en la línea del día (de 6:00 a 24:00) en %', () => {
    const [s] = lineaDia([tomate(7, 54, 'a', 15)], new Date(2026, 11, 7));
    expect(s.desde).toBeCloseTo(50);
    expect(s.ancho).toBeCloseTo(5);
  });
  it('la línea pinta cada tramo por separado: la pausa queda en blanco', () => {
    const inicio = +new Date(2026, 11, 7, 15);
    const t = { id: 'p', asignatura: 'a', tramos: [{ modo: 'codigo', inicio, fin: inicio + 10 * MIN }, { modo: 'codigo', inicio: inicio + 30 * MIN, fin: inicio + 45 * MIN }] };
    expect(lineaDia([t], new Date(2026, 11, 7)).map((s) => Math.round(s.ancho * 1080) / 100)).toEqual([10, 15]);
  });

  it('el tomate en marcha se mide hasta ahora sin cambiar el original', () => {
    const inicio = +new Date(2026, 11, 13, 10);
    const enMarcha = { id: 'x', inicio, tramos: [{ modo: 'codigo', inicio, fin: null }] };
    const t = tomateEnCurso(enMarcha, inicio + 10 * MIN);
    expect(asignaturasDelDia([t], [])[0].minutos).toBe(10);
    expect(enMarcha.tramos[0].fin).toBeNull();
  });
});
